"""Extrae del sitio (site/index.html) los textos ES/EN de las 30 cartas a paginas/datos.json. Necesita Playwright.
También saca lo que la página Acerca comparte con la web, a paginas/acerca/web.json: la cabecera, el menú, el pie, las cifras y las series.
Así, si cambia el menú o el pie de la web, la página Acerca lo recoge al volver a pasar extraer.py y generar.py."""
import json, pathlib, threading, functools, http.server
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent; S = R / 'site'; K = "const PR_ICO='"
T = S / '_gen.html'; T.write_text((S / 'index.html').read_text().replace(K, 'window.__G={MTS,prData,STILL,CLN,T,get L(){return L},get N(){return N},ffSeries,ARW,fmtD,D10};\n' + K))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(S))); threading.Thread(target=srv.serve_forever, daemon=True).start()
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); o = {}; w = {}
        for l in ('es', 'en'):
            c = b.new_context(viewport={'width': 1200, 'height': 900}); c.add_init_script("for(const k of ['ck','pwa','tour'])localStorage.setItem('ma-'+k,'1');localStorage.setItem('ma-lang','%s')" % l)
            g = c.new_page(); g.goto(f'http://127.0.0.1:{srv.server_port}/_gen.html'); g.wait_for_timeout(3500)
            g.evaluate("l=>MTP.carga(l).then(()=>1)", l)
            o[l] = g.evaluate("()=>{const G=window.__G;return G.MTS.map(m=>({id:m.id,cl:m.cl,cln:document.documentElement.lang==='en'?G.T(G.CLN[m.cl]):G.CLN[m.cl],still:G.STILL[m.id],d:G.prData(m)}))}")
            # la parte de la web que lleva la página Acerca
            g.evaluate("location.hash='metodos'"); g.wait_for_timeout(900)
            w[l] = g.evaluate('''()=>{const G=window.__G,$=i=>document.getElementById(i),q=s=>document.querySelector(s),menu={};
              for(const k of ['exp','pro']){q(`#m-h [data-mtab="${k}"]`).click();menu[k]=q('#mnu-b').innerHTML}
              const pie=q('#v-about .foot').cloneNode(true);pie.querySelectorAll('.ft-note').forEach(x=>x.remove());
              return {cabecera:q('header.top').outerHTML,menu,credito:q('#m-h .mnu-cr').innerHTML,pie:pie.innerHTML,capas:G.L.length,paises:Object.keys(G.N).length,fuentes:[...new Set(G.L.map(l=>l.src))],
                hilos:G.ffSeries().map(s=>({id:s.m.id,n:s.m.n,cl:s.m.cl,c:s.c,v:s.n.map(x=>+x.toFixed(3)),o:s.off,d:`${G.ARW(s.o.dir)} ${G.fmtD(s.o).replace(/<[^>]+>/g,'')} ${G.D10(s.o)}`}))}}''')
        b.close()
    assert all(len(o[l]) == 30 for l in o)
    json.dump(o, open(R / 'paginas/datos.json', 'w'), ensure_ascii=False, indent=1)
    json.dump(w, open(R / 'paginas/acerca/web.json', 'w'), ensure_ascii=False, indent=1)
finally: T.unlink()

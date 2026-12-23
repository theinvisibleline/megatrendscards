"""Extrae del sitio (site/index.html) los textos ES/EN de las 30 cartas a paginas/datos.json. Necesita Playwright."""
import json, pathlib, threading, functools, http.server
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent; S = R / 'site'; K = "const PR_ICO='"
T = S / '_gen.html'; T.write_text((S / 'index.html').read_text().replace(K, 'window.__G={MTS,prData,STILL,CLN,T};\n' + K))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=str(S))); threading.Thread(target=srv.serve_forever, daemon=True).start()
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); o = {}
        for l in ('es', 'en'):
            c = b.new_context(); c.add_init_script("for(const k of ['ck','pwa','tour'])localStorage.setItem('ma-'+k,'1');localStorage.setItem('ma-lang','%s')" % l)
            g = c.new_page(); g.goto(f'http://127.0.0.1:{srv.server_port}/_gen.html'); g.wait_for_timeout(3500)
            o[l] = g.evaluate("()=>{const G=window.__G;return G.MTS.map(m=>({id:m.id,cl:m.cl,cln:document.documentElement.lang==='en'?G.T(G.CLN[m.cl]):G.CLN[m.cl],still:G.STILL[m.id],d:G.prData(m)}))}")
        b.close()
    assert all(len(o[l]) == 30 for l in o)
    json.dump(o, open(R / 'paginas/datos.json', 'w'), ensure_ascii=False, indent=1)
finally: T.unlink()

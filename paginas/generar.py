"""Genera las páginas fijas de Megatrends Cards: /es/mtNN-…/ y /en/mtNN-…/ (22-12-2026).
Los textos salen de datos.json, extraído del propio sitio con extraer.py; las referencias, de data/sources/.
También genera /es/acerca/ y /en/about/ (acerca.py, con sus textos en paginas/acerca/es.html y en.html).
Uso: python paginas/extraer.py && python paginas/generar.py   (necesita Pillow, PyYAML y Playwright)
     python paginas/generar.py --sin-imagenes   (solo páginas y mapa del sitio; no necesita Chrome)"""
import json, re, html, unicodedata, datetime, pathlib, sys
import yaml
from PIL import Image, ImageChops
import acerca
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / 'proyecciones')); import piezas
R = pathlib.Path(__file__).resolve().parent.parent; S = R / 'site'; B = 'https://megatrends.cards'
D = json.load(open(R / 'paginas/datos.json')); HOY = datetime.date.today().isoformat()
e = lambda t: html.escape(str(t), quote=True)
def slug(t): return re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFD', t).encode('ascii', 'ignore').decode().lower()).strip('-')
# las direcciones no cambian aunque cambie el título (ya están en Google y en enlaces compartidos)
FIJAS = {('en', 'MT14'): 'virtualization-and-ubiquity', ('es', 'MT20'): 'el-hombre-y-el-espacio'}
RUTA = {l: {x['id']: f"/{l}/{x['id'].lower()}-{FIJAS.get((l, x['id'])) or slug(x['d']['title'])}/" for x in D[l]} for l in D}
TX = {
 'es': dict(un='Creado por', ap=', con el apoyo de ', lic='CC BY 4.0', open='Abrir la carta interactiva', pdf='Descargar en PDF', src='Fuentes', all='Las 30 megatendencias', otra='English', q='La pregunta', cl='Del mismo clúster', mt='Megatendencia', prev='Anterior', next='Siguiente',
   roles=dict(data='Dato', measurement='Medición', debate='Debate', scenario='Escenario'), more='Ver todas las fuentes', priv='Privacidad', ix_t='Megatrends Cards: el mundo que viene, en 30 cartas', ix_d='30 megatendencias, del envejecimiento a la IA, con datos y fuentes. Y actividades para explorarlas en tu empresa, en la universidad o por tu cuenta.', ls_d='Lista de las 30 megatendencias, en seis clústeres: planeta, demografía, sociedad, tecnología, economía y política. Cada una con su definición, su pregunta y sus fuentes.', home='Ir a la baraja', ac='Acerca'),
 'en': dict(un='Created by', ap='. Supported by the ', lic='CC&nbsp;BY&nbsp;4.0', open='Open the interactive card', pdf='Download the PDF', src='Sources', all='The 30 megatrends', otra='Español', q='The question', cl='From the same cluster', mt='Megatrend', prev='Previous', next='Next',
   roles=dict(data='Data', measurement='Measurement', debate='Debate', scenario='Scenario'), more='See all sources', priv='Privacy', ix_t='Megatrends Cards: the world ahead, in 30 cards', ix_d='30 megatrends, from ageing to AI, with data and sources. Plus activities to explore them at your company, at university or on your own.', ls_d='A list of the 30 megatrends, in six clusters: planet, demography, society, technology, economy and politics. Each with its definition, its question and its sources.', home='Go to the deck', ac='About')}
CSS = """@font-face{font-family:G;src:url(/fonts/Geist-Light.woff2) format("woff2");font-weight:300;font-display:swap}
@font-face{font-family:G;src:url(/fonts/Geist-Regular.woff2) format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:G;src:url(/fonts/Geist-Medium.woff2) format("woff2");font-weight:500;font-display:swap}
@font-face{font-family:P;src:url(/fonts/GeistPixel-Square.woff2) format("woff2");font-display:swap}
@font-face{font-family:RF;src:url(/fonts/RF-Regular-logo.woff2) format("woff2");font-display:block}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:#fff;color:#0a0a0a;font:400 17px/1.55 G,system-ui,sans-serif}
a{color:inherit}a:focus-visible{outline:2px solid #0a0a0a;outline-offset:3px;border-radius:4px}
.w{max-width:1080px;margin:0 auto;padding:0 20px}
header .w{display:flex;align-items:center;justify-content:space-between;height:64px}
.lg{display:flex;align-items:center;gap:12px;text-decoration:none;font:400 12px/1 RF,sans-serif;letter-spacing:.2em}
.lg svg{width:24px;height:33px;border-radius:5px;box-shadow:inset 0 0 0 1.4px #0a0a0a;flex:none}
.px{font:400 12px/1.4 P,monospace;letter-spacing:.12em;text-transform:uppercase;color:#5f646b}
.lan{text-decoration:none;padding:12px 0;color:#0a0a0a}
.k{display:flex;align-items:center;gap:9px;margin:0 0 14px}.k i{width:9px;height:9px;border-radius:50%;background:var(--c)}
h1{font-weight:300;font-size:clamp(38px,6vw,64px);line-height:1.04;letter-spacing:-.025em;margin:0 0 16px;text-wrap:balance}
.def{font-size:20px;line-height:1.42;margin:0 0 26px;max-width:34em}
.top{display:grid;gap:28px;padding-top:20px}
.im{background:#f3f3f0;border-radius:20px;overflow:hidden;aspect-ratio:1}.im img{display:block;width:100%;height:100%;object-fit:cover;mix-blend-mode:multiply}
.v b{display:block;font-weight:300;font-size:clamp(46px,8vw,72px);line-height:1;letter-spacing:-.03em}.v small{font-size:.42em;letter-spacing:-.01em;white-space:nowrap}.v{margin:0 0 28px}.v span{display:block;margin-top:12px;color:#5f646b;font-size:15px;line-height:1.45}
.bt{display:flex;flex-wrap:wrap;gap:10px}.bt a{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:999px;text-decoration:none;font-weight:500;font-size:16px;border:1px solid #0a0a0a}.bt a:first-child{background:#0a0a0a;color:#fff}
.q{border-top:1px solid #dcdcd8;border-bottom:1px solid #dcdcd8;padding:30px 0;margin:44px 0 8px}.q p:last-child{font-weight:300;font-size:clamp(26px,4vw,38px);line-height:1.18;letter-spacing:-.015em;margin:0;text-wrap:balance}.q .px{margin:0 0 12px}
.g{display:grid;gap:0 56px}h2{font-weight:500;font-size:20px;line-height:1.3;margin:34px 0 8px}.g p{margin:0}.g ul{margin:0;padding-left:20px}.g li{margin:0 0 6px}
.rf{border-top:1px solid #dcdcd8;margin-top:48px}.rf ol{list-style:none;margin:0;padding:0}.rf li{padding:14px 0;border-bottom:1px solid #ececE8;font-size:15px;line-height:1.5}.rf li .px{display:block;margin-bottom:3px}.rf li em{font-style:normal;color:#5f646b;display:block}.rf .s{margin:0 0 10px;color:#5f646b;font-size:15px}
.nx{display:grid;gap:0;margin-top:44px}.nx a,.ix a{display:flex;align-items:center;gap:14px;min-height:56px;border-bottom:1px solid #dcdcd8;text-decoration:none;font-size:18px}.nx a .px,.ix a .px{min-width:52px}.ix h2{margin:38px 0 4px}
.pn{display:flex;justify-content:space-between;gap:20px;margin-top:26px;font-size:15px}.pn a{padding:12px 0}
footer{margin-top:48px;border-top:1px solid #dcdcd8;padding:18px 0 28px;color:#5f646b;font-size:14px;line-height:18px}footer .w{display:flex;flex-wrap:wrap;gap:0 24px}footer .w>*{padding:3px 0}footer span a{color:#0a0a0a;text-decoration:none}
@media(min-width:820px){.top{grid-template-columns:1fr 1fr;gap:56px;align-items:center;padding-top:36px}.im{order:2}.g{grid-template-columns:1fr 1fr}.ix{display:grid;grid-template-columns:1fr 1fr;gap:0 56px}}"""
CSS += (R / 'proyecciones/estilo.css').read_text() + '.fut{margin-top:44px}'
LOGO = '<svg viewBox="0 0 100 140" aria-hidden="true"><g transform="translate(0 20)" font-family="RF" fill="currentColor" font-size="45"><text x="9.35" y="44">M</text><text x="53.75" y="44">T</text><text x="9.35" y="88.4">C</text></g></svg>'
def marco(l, titulo, desc, ruta, alt, img, cuerpo, ld, color='#0a0a0a', tipo='article', og=None, acerca_=False):
    ot, od = og or (titulo, desc)   # og: texto al compartir, si es distinto del de Google
    o = 'en' if l == 'es' else 'es'; en = alt['en']; es = alt['es']
    # Acerca trae su propia cabecera, menú y pie, los de la web (acerca.py)
    tema = ' data-theme="dia" data-font="a" data-card="a" data-ft="A"' if acerca_ else ''   # los de la web, que usa su hoja de estilo
    hoja = 'acerca.css?v=5' if acerca_ else 'paginas.css?v=3'
    centro = '<body>\n' + cuerpo if acerca_ else f'''<body style="--c:{color}">
<header><div class="w"><a class="lg" href="/" aria-label="Megatrends Cards">{LOGO}<span>MEGATRENDS CARDS</span></a><a class="px lan" href="{alt[o]}" hreflang="{o}" lang="{o}">{TX[l]['otra']}</a></div></header>
<main class="w">
{cuerpo}
</main>
<footer><div class="w"><span>Megatrends Cards · {TX[l]['un']} <a href="https://albusstudio.com/" target="_blank" rel="noopener">Albus Studio</a>{TX[l]['ap']}<a href="https://dff.foundation" target="_blank" rel="noopener">Dohrnii Family Foundation</a> · {TX[l]['lic']}</span><a href="{acerca.RUTAS[l]}">{TX[l]['ac']}</a><a href="/{l}/">{TX[l]['all']}</a><a href="/#privacidad">{TX[l]['priv']}</a></div></footer>'''
    return f'''<!doctype html>
<html lang="{l}"{tema}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(titulo)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{B}{ruta}">
<link rel="alternate" hreflang="es" href="{B}{es}">
<link rel="alternate" hreflang="en" href="{B}{en}">
<link rel="alternate" hreflang="x-default" href="{B}{en}">
<meta property="og:type" content="{tipo}">
<meta property="og:site_name" content="Megatrends Cards">
<meta property="og:locale" content="{'es_ES' if l=='es' else 'en_US'}">
<meta property="og:title" content="{e(ot)}">
<meta property="og:description" content="{e(od)}">
<meta property="og:url" content="{B}{ruta}">
<meta property="og:image" content="{B}{img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="96x96" href="/icons/favicon-96.png">
<link rel="stylesheet" href="/{hoja}">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False).replace('</', '<\\/')}</script>
</head>
{centro}
<script>(function(){{var h=/^#escucha(-\\d+)?$/.exec(location.hash),m=/\\/(mt\\d\\d)-/.exec(location.pathname);if(h&&m){{try{{localStorage.setItem('ma-lang','{l}')}}catch(x){{}}location.replace('/#escucha-'+m[1]+(h[1]||''))}}}})()</script>
<script>document.addEventListener('click',function(e){{if(e.target.closest('a[href="/"],a[href^="/#"],a[href^="/fuentes/"],a.lg'))try{{localStorage.setItem('ma-lang','{l}')}}catch(x){{}}}})</script>
<script src="/cuenta.js?v=2" defer></script>{'<script src="/proyecciones/base.js?v=1" defer></script>' if 'class="mtp"' in cuerpo else ''}
</body>
</html>
'''
ORG = {'@type': 'Organization', '@id': 'https://albusstudio.com/#org', 'name': 'Albus Studio', 'url': 'https://albusstudio.com/'}   # el mismo que en la portada
# la fecha de una página solo se mueve si cambia su contenido (lo que va dentro de <main>), no el pie ni la cabecera
ANTES = dict(re.findall(r'<loc>' + re.escape(B) + r'([^<]*)</loc><lastmod>([\d-]+)<', (S / 'sitemap.xml').read_text())) if (S / 'sitemap.xml').exists() else {}
def fecha(ruta, cuerpo):
    p = S / ruta.strip('/') / 'index.html'
    if ruta in ANTES and not (p.exists() and cuerpo in p.read_text()): ANTES[ruta] = HOY
    return ANTES.setdefault(ruta, HOY)
def cifra(v):
    m = re.match(r'([\d.,\s]*\d)(\s*(?:%|°C))?\s*(.*)', v)
    return e(m[1] + (m[2] or '')) + (f' <small>{e(m[3])}</small>' if m[3] else '')
def desc_de(d, l):
    p = [x.strip() for x in d['valSub'].split(' · ')] if d['valSub'] else []
    t = d['def'].strip()
    if d['val'] and len(p) >= 2:
        # sin repetir la unidad: «(log₁₀ FLOP): 26,7 log₁₀ FLOP», «Índice…: 0,745 índice 0–1»
        rot = p[-1].replace(' (log₁₀ FLOP)', '')
        val = re.sub(r' (índice|index) 0–1$', '', d['val'])
        x = f"{t} {rot}: {val} ({(p[-2][0].lower() + p[-2][1:] if p[-2].startswith(('Mundo', 'World')) else p[-2]).replace(' ', ', ')})."
        if len(x) <= 175: t = x
    return t
def recorte(x):
    im = Image.open(S / (x['still']['f'] + '.jpg')).convert('RGB'); W, H = im.size
    x0, y0, x1, y1 = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).convert('L').point(lambda v: 255 if v > 28 else 0).getbbox()
    if x['id'] == 'MT27': y0, y1 = 120, 1250     # el tubo sigue hasta abajo: se corta en la bolsa
    lado = int(max(x1 - x0, y1 - y0) * 1.12)
    if x['id'] == 'MT23': lado = int(lado * 1.12)   # los dos huecos se ven enteros también en la imagen para compartir
    cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
    a, b = cx - lado // 2, 0 if x['id'] == 'MT06' else cy - lado // 2
    f = Image.new('RGB', (lado, lado), 'white'); f.paste(im, (-a, -b))   # fondo blanco si el objeto es más alto que ancho
    return f.resize((900, 900), Image.LANCZOS)
def main(imagenes=True):
    (S / 'img/f').mkdir(exist_ok=True); (S / 'paginas.css').write_text(CSS)
    if imagenes:
     for x in D['es']: recorte(x).save(S / f"img/f/{x['id'].lower()}.jpg", quality=84, progressive=True)
    for l in ('es', 'en'):
        t = TX[l]; L = D[l]
        for i, x in enumerate(L):
            d, id_, n = x['d'], x['id'], x['id'].lower(); alt = {k: RUTA[k][id_] for k in RUTA}; al = x['still']['alt'][0 if l == 'es' else 1]
            refs = yaml.safe_load(open(R / f'data/sources/{id_}.yaml'))['references']
            sec = lambda p: f'<section><h2>{e(p[0])}</h2>' + (f"<ul>{''.join(f'<li>{e(q)}</li>' for q in p[1])}</ul>" if isinstance(p[1], list) else f'<p>{e(p[1])}</p>') + '</section>'
            rf = ''.join(f'''<li><span class="px">{e(t['roles'].get(r['role'], r['role']))}</span>{e(r['author'])} ({r['year']}). {f'<a href="{e(r["url"])}" target="_blank" rel="noopener">{e(r["title"])}</a>' if r.get('url') else e(r['title'])}{('' if r['title'][-1] in '.?!' else '.') + ' ' + e(r['venue']) if r.get('venue') else ''}{'' if str(r.get('venue') or r['title'])[-1] in '.?!' else '.'}{'<em>' + e(r['finding_' + l]) + '</em>' if r.get('finding_' + l) else ''}</li>''' for r in refs)
            her = ''.join(f'<a href="{RUTA[l][y["id"]]}"><span class="px">{y["id"]}</span>{e(y["d"]["title"])}</a>' for y in L if y['cl'] == x['cl'] and y is not x)
            a, z = L[i - 1], L[(i + 1) % 30]
            c = f'''<article>
<div class="top"><div class="im"><img src="/img/f/{n}.jpg" width="900" height="900" alt="{e(al)}" fetchpriority="high"></div>
<div><p class="px k"><i></i>{id_} · {e(x['cln'])}</p><h1>{e(d['title'])}</h1><p class="def">{e(d['def'])}</p>
{f'<p class="v"><b>{cifra(d["val"])}</b><span>{e(d["valSub"])}</span></p>' if d['val'] else ''}<div class="bt"><a href="/#ficha-{n}">{t['open']}</a><a href="/pdf/{l}/{id_}.pdf" data-prt>{t['pdf']}</a></div></div></div>
<section class="fut">{piezas.pieza(id_, l)}</section>
{f'<div class="q"><p class="px">{t["q"]}</p><p>{e(d["q"])}</p></div>' if d['q'] else ''}
<div class="g"><div>{''.join(map(sec, [p for p in d['left'] if p[0] not in ('Hacia dónde va', 'Where it is heading')]))}</div><div>{''.join(map(sec, d['right']))}</div></div>
<section class="rf"><h2>{t['src']}</h2><p class="s">{e(d['src'])}</p><ol>{rf}</ol><p><a href="/fuentes/#{id_}">{t['more']}</a></p></section>
</article>
<nav class="nx" aria-label="{t['cl']}"><p class="px">{t['cl']}</p>{her}</nav>
<nav class="pn"><a href="{RUTA[l][a['id']]}">← {e(a['d']['title'])}</a><a href="{RUTA[l][z['id']]}">{e(z['d']['title'])} →</a></nav>'''
            de = desc_de(d, l); og = f'/img/og/{l}/{n}.jpg'
            ld = {'@context': 'https://schema.org', '@graph': [
                {'@type': 'Article', '@id': B + alt[l] + '#a', 'headline': d['title'], 'description': d['def'], 'inLanguage': l, 'url': B + alt[l], 'mainEntityOfPage': B + alt[l], 'image': [B + og, f'{B}/img/f/{n}.jpg'], 'articleSection': x['cln'], 'datePublished': '2026-12-22', 'dateModified': fecha(alt[l], c), 'author': ORG, 'publisher': ORG, 'license': 'https://creativecommons.org/licenses/by/4.0/', 'isPartOf': {'@id': B + '/#website'}, 'citation': [r.get('url') or r['title'] for r in refs]},
                {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Megatrends Cards', 'item': B + '/'}, {'@type': 'ListItem', 'position': 2, 'name': t['all'], 'item': f'{B}/{l}/'}, {'@type': 'ListItem', 'position': 3, 'name': d['title'], 'item': B + alt[l]}]}]}
            p = S / alt[l].strip('/'); p.mkdir(parents=True, exist_ok=True)
            (p / 'index.html').write_text(marco(l, f"{d['title']} · {t['mt']} {id_} | Megatrends Cards", de, alt[l], alt, og, c, ld, d['col']))
        cl = {}
        for x in L: cl.setdefault(x['cl'], []).append(x)
        lista = ''.join(f'<section><h2 class="k" style="--c:{v[0]["d"]["col"]}"><i></i>{e(v[0]["cln"])}</h2><div class="nx" style="margin-top:0;align-content:start">' + ''.join(f'<a href="{RUTA[l][y["id"]]}"><span class="px">{y["id"]}</span>{e(y["d"]["title"])}</a>' for y in v) + '</div></section>' for _, v in sorted(cl.items()))
        c = f'<h1 style="margin-top:36px">{t["all"]}</h1><p class="def">{t["ls_d"]}</p><div class="bt" data-nosnippet><a href="/">{t["home"]}</a></div><div class="ix">{lista}</div>'
        ld = {'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': t['all'], 'description': t['ls_d'], 'inLanguage': l, 'url': f'{B}/{l}/', 'mainEntity': {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': x['d']['title'], 'url': B + RUTA[l][x['id']]} for i, x in enumerate(L)]}}
        fecha(f'/{l}/', c); (S / l).mkdir(exist_ok=True); (S / l / 'index.html').write_text(marco(l, f"{t['all']} | Megatrends Cards", t['ls_d'], f'/{l}/', {'es': '/es/', 'en': '/en/'}, '/icons/og-image' + ('-en' if l == 'en' else '') + '.jpg?v=2', c, ld, tipo='website', og=(t['ix_t'], t['ix_d'])))
        # Acerca: la fecha mira solo sus textos, no el menú ni el pie
        c = acerca.cuerpo(l); ru = acerca.RUTAS[l]; fecha(ru, c); p = S / ru.strip('/'); p.mkdir(parents=True, exist_ok=True)
        (p / 'index.html').write_text(marco(l, *acerca.META[l], ru, acerca.RUTAS, '/icons/og-image' + ('-en' if l == 'en' else '') + '.jpg?v=2', acerca.armazon(l, c), acerca.ld(l), tipo='website', acerca_=True))
    # mapa del sitio
    u = [('/', None, '/icons/og-image.jpg'), ('/fuentes/', None, None)] + [(f'/{l}/', {'es': '/es/', 'en': '/en/'}, None) for l in ('es', 'en')] + [(r, acerca.RUTAS, None) for r in acerca.RUTAS.values()]
    u += [(RUTA[l][x['id']], {k: RUTA[k][x['id']] for k in RUTA}, f"/img/f/{x['id'].lower()}.jpg") for l in ('es', 'en') for x in D[l]]
    m = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
    for r, al, im in u:
        m += f'  <url><loc>{B}{r}</loc><lastmod>{HOY if r == '/' else ANTES.get(r, HOY)}</lastmod>' + ''.join(f'<xhtml:link rel="alternate" hreflang="{k}" href="{B}{v}"/>' for k, v in (al or {}).items()) + (f'<image:image><image:loc>{B}{im}</image:loc></image:image>' if im else '') + '</url>\n'
    (S / 'sitemap.xml').write_text(m + '</urlset>\n')
    json.dump({x['id']: [RUTA['es'][x['id']], RUTA['en'][x['id']]] for x in D['es']}, open(R / 'paginas/rutas.json', 'w'), indent=0)
    if imagenes: imagenes_og()
def imagenes_og():
    import base64
    from playwright.sync_api import sync_playwright
    b64 = lambda p: base64.b64encode((S / p).read_bytes()).decode()
    F = ''.join(f"@font-face{{font-family:{n};src:url(data:font/woff2;base64,{b64('fonts/' + f)});}}" for n, f in (('G', 'Geist-Light.woff2'), ('P', 'GeistPixel-Square.woff2'), ('RF', 'RF-Regular-logo.woff2')))
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); g = b.new_page(viewport={'width': 1200, 'height': 630})
        for l in ('es', 'en'):
            (S / f'img/og/{l}').mkdir(parents=True, exist_ok=True)
            for x in D[l]:
                d = x['d']; n = x['id'].lower(); T = d['title']; pal = max(map(len, T.split())); fs = 84 if len(T) <= 16 and pal <= 13 else 68 if pal <= 14 else 58
                g.set_content(f'''<style>{F}*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;background:#f3f3f0;font-family:G;color:#0a0a0a;position:relative;overflow:hidden}}
.a{{position:absolute;left:64px;top:60px;bottom:60px;width:560px;display:flex;flex-direction:column}}.k{{font:24px P;letter-spacing:.1em;text-transform:uppercase;color:#5f646b;display:flex;align-items:center;gap:14px}}.k i{{width:16px;height:16px;border-radius:50%;background:{d['col']}}}
h1{{font-weight:300;font-size:{fs}px;line-height:1.03;letter-spacing:-.025em;margin-top:28px;text-wrap:balance}}.v{{font-size:60px;letter-spacing:-.02em;margin-top:auto;line-height:1}}.s{{font-size:23px;line-height:1.35;color:#5f646b;margin:14px 0 34px}}.m{{font:20px RF;letter-spacing:.2em;{'' if d['val'] else 'margin-top:auto'}}}
img{{position:absolute;right:0;top:0;width:560px;height:630px;object-fit:cover;mix-blend-mode:multiply}}</style><img src="data:image/jpeg;base64,{b64(f'img/f/{n}.jpg')}"><div class="a"><div class="k"><i></i>{x['id']} · {e(x['cln'])}</div><h1>{e(T)}</h1>{f'<div class="v">{e(d["val"])}</div><div class="s">{e(" · ".join(d["valSub"].split(" · ")[-2:]))}</div>' if d['val'] else ''}<div class="m">MEGATRENDS CARDS</div></div>''')
                g.evaluate('document.fonts.ready.then(()=>1)'); g.screenshot(path=str(S / f'img/og/{l}/{n}.jpg'), type='jpeg', quality=84)
        b.close()
if __name__ == '__main__': main('--sin-imagenes' not in sys.argv)

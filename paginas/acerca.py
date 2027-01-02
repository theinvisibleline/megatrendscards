"""Página Acerca: /es/acerca/ y /en/about/ (02-01-2027). Es la única: la web ya no la dibuja, enlaza aquí.
Los textos se editan en paginas/acerca/es.html y en.html. Las cifras que cambian salen de los datos, entre {{llaves}}.
El menú, el pie y las series de los hilos salen de web.json, que saca extraer.py. El aspecto está en site/acerca.css y lo que se mueve, en site/acerca.js.
La llama generar.py; no se ejecuta sola."""
import re, html, json, pathlib
import yaml
R = pathlib.Path(__file__).resolve().parent.parent; B = 'https://megatrends.cards'
RUTAS = {'es': '/es/acerca/', 'en': '/en/about/'}
META = {
 'es': ('Qué es Megatrends Cards, de Albus Studio', '30 cartas abiertas sobre megatendencias, con datos, fuentes y una pregunta en cada una. Qué son, cómo usarlas en clase o en un taller y quién las hace.'),
 'en': ('What is Megatrends Cards, by Albus Studio', '30 open cards on megatrends, each with data, sources and a question. What they are, how to use them in a class or workshop, and who makes them.')}
TX = {
 'es': dict(idi='Idioma', menu='Menú', abrir='Abrir el menú', cerrar='Cerrar el menú', buscar='Buscar', sec='Secciones del menú', otra='English', fo='Fuentes originales', wb='Vía Banco Mundial (WDI)', owid='Vía Our World in Data', datos='Datos', hilos='Las 30 megatendencias como hilos de datos desde 2000', pes=('Explorar', 'Proyecto', 'Actividades')),
 'en': dict(idi='Language', menu='Menu', abrir='Open the menu', cerrar='Close the menu', buscar='Search', sec='Menu sections', otra='Español', fo='Original sources', wb='Via the World Bank (WDI)', owid='Via Our World in Data', datos='Data', hilos='The 30 megatrends as threads of data since 2000', pes=('Explore', 'Project', 'Activities'))}
AUTOR, ESTUDIO, OBRA = B + '/#david-martan', 'https://albusstudio.com/#org', B + '/#mtc'
X = '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M1 1l14 14M15 1L1 15"/></svg>'
LUPA = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="7.8" cy="7.8" r="6"/><path d="M12.3 12.3L17 17"/></svg>'
e = lambda t: html.escape(str(t), quote=True)
WEB = json.load(open(R / 'paginas/acerca/web.json'))
def enlaces(t, l):
    """Los enlaces de la web (#capas…) pasan a la portada; los de Acerca y Referencias, a esta misma página."""
    t = re.sub(r' aria-current="[^"]*"', '', t); t = re.sub(r'=""', '', t)
    t = t.replace('href="#metodos/referencias"', f'href="{RUTAS[l]}#referencias"').replace('href="#about"', f'href="{RUTAS[l]}"')
    t = re.sub(r'href="#(?=[a-z])', 'href="/#', t).replace('href="/#inicio"', 'href="/"')
    return t.replace(f'href="{RUTAS[l]}"', f'href="{RUTAS[l]}" aria-current="page"')
def armazon(l, cuerpo):
    w, t, o = WEB[l], TX[l], 'en' if l == 'es' else 'es'
    marca = re.search(r'<a class="word".*?</a>', w['cabecera'], re.S)[0]
    top = f'<header class="top"><div class="wrap">{enlaces(marca, l)}<button type="button" class="burger" id="burger" aria-label="{t["abrir"]}" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button></div></header>'
    def idioma(h):   # en la web son botones; aquí, enlaces a la misma página en el otro idioma
        return re.sub(r'<button type="button" data-setlang="(\w\w)" lang="\w\w" aria-pressed="\w+">(.*?)</button>', lambda m: f'<a href="{RUTAS[m[1]]}" hreflang="{m[1]}" lang="{m[1]}"{" aria-current=true" if m[1] == l else " data-otra"}>{m[2]}</a>', h)
    menu = f'''<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="{t['menu']}"><div class="mpanel"><div id="m-h" data-t="pro"><div class="mnu-top"><a href="/" class="mnu-w" aria-label="Megatrends Cards">MEGATRENDS CARDS</a><span><button type="button" class="mnu-x" data-mhx aria-label="{t['cerrar']}">{X}</button></span></div>
<div class="mnu-row"><div class="mnu-tabs" role="tablist" aria-label="{t['sec']}">{''.join(f'<button type="button" role="tab" id="mt-{k}" aria-controls="mp-{k}" aria-selected="{str(k == "pro").lower()}" data-mtab="{k}">{n}</button>' for k, n in zip(('exp', 'pro'), t['pes']))}<a href="/#play">{t['pes'][2]}</a></div><a class="mnu-ib" href="/#buscar" aria-label="{t['buscar']}">{LUPA}</a></div>
{''.join(f'<div class="mnu-b" id="mp-{k}" role="tabpanel" aria-labelledby="mt-{k}"{"" if k == "pro" else " hidden"}>{enlaces(w["menu"][k], l)}</div>' for k in ('exp', 'pro'))}<div class="mnu-pie"><p class="mnu-cr">{enlaces(w['credito'], l)}</p><div class="mnu-idi"><span>{t['idi']}</span>{idioma(re.search(r'<div class="ft-lan".*?</div>', w['pie'], re.S)[0])}</div></div></div></div></div>'''
    pie = idioma(enlaces(w['pie'], l))
    pie = re.sub(r'<button type="button" data-ck="1">(.*?)</button>', r'<a href="/#privacidad">\1</a>', pie)
    pie = pie.replace(' data-mtcp', '').replace(f'href="{B}/{l}/"', f'href="/{l}/"')
    return f'{top}\n{menu}\n<main id="v-about" data-ab="a" data-mode=""><div class="wrap"><div id="ab-body">\n{cuerpo}</div></div>\n<footer class="wrap foot">{pie}</footer></main>\n<script type="application/json" id="hilos">{json.dumps(w["hilos"], ensure_ascii=False, separators=(",", ":"))}</script>\n<script src="/acerca.js?v=3"></script>\n<script src="/novedades.js?v=1"></script>'
def hilos(l):
    """Los mismos hilos que mueve acerca.js, quietos, para quien no ejecuta nada."""
    o = ''
    for s in WEB[l]['hilos']:
        n = len(s['v']) - 1
        o += f'<polyline stroke="{s["c"]}" points="' + ' '.join(f'{i / n * 1000:.0f},{300 * (.9 - (v + s["o"]) * .8):.0f}' for i, v in enumerate(s['v'])) + '"/>'
    return f'<svg class="abf-q" viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none" role="img" aria-label="{TX[l]["hilos"]}">{o}</svg>'
def fuentes(l):
    wb, ow, d = [], [], ['NASA GISTEMP v4', 'NOAA GML']
    for s in WEB[l]['fuentes']:
        r = re.sub(r' · promedio.*$', '', s)
        if m := re.match(r'^(.*?) v[ií]a (?:the )?(?:Banco Mundial|World Bank) \(WDI\)$', r): wb.append(m[1])
        elif m := re.match(r'^(.*?) v[ií]a (?:Our World in Data|OWID)$', r): ow.append(m[1])
        else: d.append(r)
    j = lambda a: ' · '.join(e(x) for x in dict.fromkeys(a)); t = TX[l]
    return f'{t["fo"]}: {j(d)}. {t["wb"]}: {j(wb)}. {t["owid"]}: {j(ow)}.'
def cuerpo(l):
    t = (R / f'paginas/acerca/{l}.html').read_text(); w = WEB[l]; h = w['hilos'][0]
    refs = [r for p in sorted((R / 'data/sources').glob('MT*.yaml')) for r in yaml.safe_load(open(p))['references']]
    import datetime
    v = {'referencias': len(refs), 'capas': w['capas'], 'paises': w['paises'], 'años': f'2000–{datetime.date.today().year - 1}', 'hilos': hilos(l),
         'ahora': f'<i style="background:{h["c"]}"></i><b>{e(h["n"])}</b><span>{e(h["d"])}</span>',
         'datos': f'{TX[l]["datos"]}: NASA GISTEMP v4 · NOAA, Mauna Loa · ' + ' · '.join(e(x) for x in w['fuentes']) + '.', 'fuentes': fuentes(l)}
    for k, x in v.items(): t = t.replace('{{' + k + '}}', str(x))
    falta = re.findall(r'\{\{.*?\}\}', t); assert not falta, falta
    return t
def ld(l):
    t, d = META[l]; u = B + RUTAS[l]; yo, est = {'@id': AUTOR}, {'@id': ESTUDIO}
    return {'@context': 'https://schema.org', '@graph': [
        {'@type': 'AboutPage', '@id': u + '#p', 'url': u, 'name': t, 'description': d, 'inLanguage': l, 'isPartOf': {'@id': B + '/#website'}, 'mainEntity': {'@id': OBRA}, 'author': yo, 'publisher': est},
        {'@type': 'CreativeWork', '@id': OBRA, 'name': 'Megatrends Cards', 'alternateName': 'MTC', 'url': B + '/', 'inLanguage': ['es', 'en'], 'version': 'Atlas 1', 'datePublished': '2026-12-21', 'isAccessibleForFree': True, 'creator': yo, 'publisher': est, 'sameAs': ['https://github.com/theinvisibleline/megatrendscards']},
        {'@type': 'Person', '@id': AUTOR, 'name': 'David Martán', 'worksFor': est},
        {'@type': 'Organization', '@id': ESTUDIO, 'name': 'Albus Studio', 'url': 'https://albusstudio.com/'}]}

#!/usr/bin/env python3
"""Arma el MTC Player: une player/*.js, la plantilla y los datos en site/mp/.

  python3 scripts/build_player.py

Fuentes: player/ (código, plantilla, estilos), player/datos_es.json y player/datos_en.json
(guiones exactos, segundo de cada palabra y volumen de la voz medidos en los 60 audios)."""
import json, os, re
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); P = R + '/player/'; S = R + '/site/mp/'
os.makedirs(S, exist_ok=True)
ORDEN = ['mp-motor', 'mp-01-animaciones', 'mp-02-capsulas', 'mp-03-palabras', 'mp-04-bodegones', 'mp-05-indicadores', 'mp-06-indicadores-vista', 'mp-07-iconos',
         'mp-08-indicadores-datos', 'mp-09-color', 'mp-10-idioma', 'mp-11-player', 'mp-12-escritorio', 'mp-app']
lee = lambda f: open(P + f, encoding='utf8').read()
plant = re.sub(r'>\s*\n\s*<', '><', lee('mp-plantilla.html')).strip()
CAJA = ('<div id="mp-hueco"><div id="mp-marco"></div></div><div id="mp-esc" hidden></div>'
        '<div id="mp-hoja" role="dialog" aria-label="Tarjeta de datos" data-t="aria" hidden><img id="mp-foto" alt="Tarjeta de datos" data-t="alt"><p data-t="1">Mantén pulsada la imagen para guardarla</p><button id="mp-cie" data-t="1">Cerrar</button></div>'
        '<template id="mp-plantilla">' + plant + '</template>')
PUENTE = '''/* Megatrends Cards · MTC Player. Archivo armado por scripts/build_player.py: no editar aquí */
(function () { var h = document.getElementById('mtc-mp'); if (!h) { h = document.createElement('div'); h.id = 'mtc-mp'; h.hidden = true; h.tabIndex = -1; h.setAttribute('role', 'dialog'); h.setAttribute('aria-modal', 'true'); h.setAttribute('aria-label', 'MTC Player'); h.setAttribute('data-nt', ''); document.body.appendChild(h); } h.innerHTML = %s; })();
''' % json.dumps(CAJA, ensure_ascii=False).replace('</', '<\\/')
js = [PUENTE]
for f in ORDEN:
    js.append(lee(f + '.js'))
    if f == 'mp-01-animaciones':
        js.append('(function (S) { MTC.au = S.au; MTC.archivo = S.archivo; MTC.suena6 = S.suena; MTC.cuenta = S.cuenta; MTC.enlace = S.enlace; MTC.fuentes = S.fuentes; MTC.alMenu = S.menu; var a = document.createElement("audio"), si = !!(a.webkitShowPlaybackTargetPicker || (a.remote && a.remote.prompt)); MTC.hayAlt = function () { return si; }; })(window.MTC_SITIO);\n')
open(S + 'mp.js', 'w', encoding='utf8').write('\n'.join(js))
open(S + 'mp.css', 'w', encoding='utf8').write(lee('mp-player.css'))
for l in ('es', 'en'):
    d = json.load(open(P + f'datos_{l}.json', encoding='utf8'))
    open(S + f'mp-{l}.js', 'w', encoding='utf8').write(
        'window.MTC_DATOS=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')) +
        ';(function(D){for(var n in D.tt){var a=D.tt[n],x=0;D.tt[n]=a.map(function(v){x+=v;return x/100})}D.img=Array.from({length:30},function(_,i){return"mp/c"+("0"+(i+1)).slice(-2)+".jpg"+(i==22?"?v=2":"")});window.MP_IMG={};window.MP_RUTA=function(h){return h}})(MTC_DATOS);\n')
print({f: os.path.getsize(S + f) for f in sorted(os.listdir(S)) if not f.endswith('jpg')})

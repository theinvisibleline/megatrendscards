"""La proyección dentro de la carta: gráfica, texto, fuente y nota especulativa, en español e inglés.
ficha(id, lengua): lo que entra en la gráfica principal de la ficha y debajo. pieza(id, lengua): el bloque de las páginas fijas. Textos en datos.json; series en series/; el dato de las demás cartas sale de site/index.html (WSX) y site/data.json.
Modos: linea = la fuente publica un valor cada año (trazos). puntos = años sueltos, sin unir. otra = mide algo distinto: la cifra se escribe, no se dibuja. nada = sin dato fiable.
Nunca se une la línea de una fuente con el dato de otra, ni se calculan años intermedios."""
import csv, json, html, pathlib, re
A = pathlib.Path(__file__).resolve().parent; S = A.parent / 'site'; e = html.escape
# la cifra y su unidad van con un espacio que no se parte: «49,2 %» nunca queda con el % solo en otra línea
junta = lambda s: re.sub(r'(?<=\d) (?=%|°C|ppm\b|t\b|millones|mil\b|million|billion|años|years|puntos|points)', '\u00a0', s)
INK, MUT, LIN, GR = '#0a0a0a', '#5f646b', '#dfe1e5', '#f4f4f2'
D = json.load(open(A / 'datos.json'))['cartas']
def rd(f, a0=2000, a1=2100): return {int(r['year']): float(r['value']) for r in csv.DictReader(open(A / 'series' / f)) if r['value'] and a0 <= int(r['year']) <= a1}
_t = (S / 'index.html').read_text(); WS = json.JSONDecoder().raw_decode(_t[_t.index('const WSX=') + 10:])[0]
_l = json.load(open(S / 'data.json'))['layers']; LY = {l['mt']: l for l in (_l if isinstance(_l, list) else list(_l.values()))[::-1]}
# color del dato y del trazo futuro: los claros se oscurecen para que se vean sobre el gris (contraste de 3,2 o más)
CL = {'C01': ('#00C46A', '#009c54'), 'C02': ('#FF1F8E', '#FF1F8E'), 'C03': ('#FFB800', '#ad7d00'), 'C04': ('#1F6BFF', '#1F6BFF'), 'C05': ('#00B8D4', '#0093a9'), 'C06': ('#FF5A00', '#ef5400')}
W_ = dict(P=('Proyección', 'Projection'), X=('Extrapolación', 'Extrapolation'), C=('Escenario', 'Scenario'), F=('Futuro', 'Future'), D=('Dato', 'Data'))
def num(v, d, l):
    s = f'{abs(v):,.{d}f}'
    if l == 0: s = s.replace(',', '§').replace('.', ',').replace('§', '.')
    return ('−' if v < 0 else '') + s
def ser(i, src='w'): return {2000 + k: x for k, x in enumerate(WS[i]['v'] if src == 'w' else LY[i]['s']) if x is not None}
def cut(s, y): return {k: v for k, v in s.items() if k <= y}, {k: v for k, v in s.items() if k > y}
def tx(x, y, s, size=12, fill=MUT, a='start', w=400): return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" font-weight="{w}" fill="{fill}" text-anchor="{a}">{s}</text>'
def chart(gid, l, past, fut, mode, cl, dec, lab='P', marks=(), txt={}, lp='up', W=350, H=224, msg=(), aria='', raros=False):
    c, cf = CL[cl]; fs = 12; n = lambda v: num(v, dec, l)
    P = sorted(past.items()); Q = sorted(fut.items()); y0, cu = P[0][0], P[-1][0]; x1 = Q[-1][0] if Q else cu
    pl = 4; pr = 48; pt = 30; pb = 26; b = H - pb; R = W - pr; F = [v for _, v in P + Q]; mn, mx = min(F), max(F); pad = (mx - mn or abs(mx) * .1) * .14; lo = mn - pad if mn < 0 else max(0, mn - pad); hi = mx + pad
    box = mode in ('otra', 'nada')
    if box:
        xe = pl + (W - pl) * .6; X = (lambda y: pl + (y - y0) / (cu - y0) * (xe - pl)) if cu > y0 else (lambda y: xe)
    else: X = lambda y: pl + (y - y0) / (x1 - y0) * (R - pl)
    Y = lambda v: pt + (1 - (v - lo) / (hi - lo)) * (b - pt); xc = X(cu); yn = P[-1][1]; gr = xc if box else R
    f2 = lambda y, v: txt.get(y, n(v)); wd = W_['D'][l], W_[lab][l]
    o = [f'<svg class="mtp-s" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img" aria-label="{e(aria)}" data-x="{";".join(f"{y}:{X(y):.1f}:{Y(v):.1f}:{f2(y, v)}:{int(y > cu)}" for y, v in P + Q)}">',
         f'<defs><linearGradient id="{gid}" gradientUnits="userSpaceOnUse" x1="0" y1="{min(Y(v) for _, v in P):.1f}" x2="0" y2="{b}"><stop offset="0" stop-color="{c}" stop-opacity=".35"/><stop offset="1" stop-color="{c}" stop-opacity="0"/></linearGradient></defs>',
         f'<rect x="{xc:.1f}" y="0" width="{(W if box else R) - xc:.1f}" height="{b}" fill="{GR}"/>']
    for k in (0, .5, 1):
        v = lo + (hi - lo) * k; y = Y(v); o.append(f'<line x1="{pl}" x2="{gr:.1f}" y1="{y:.1f}" y2="{y:.1f}" stroke="{LIN}" stroke-dasharray="2 4"/>')
        if not box and abs(y - Y(Q[-1][1])) > 17: o.append(tx(R + 8, y + 4, n(v), fs))
    d = ' '.join(f'{"L" if i else "M"}{X(y):.1f} {Y(v):.1f}' for i, (y, v) in enumerate(P))
    if len(P) > 1: o.append(f'<path d="{d} L{xc:.1f} {b} L{X(y0):.1f} {b}Z" fill="url(#{gid})"/><path d="{d}" fill="none" stroke="{c}" stroke-width="2" stroke-linejoin="round"/>')
    if raros: o += [f'<circle cx="{X(y):.1f}" cy="{Y(v):.1f}" r="3" fill="{c}"/>' for y, v in P[:-1]]
    if box and len(P) > 1:
        v0 = P[0][1]; near = [(y, v) for y, v in P if X(y) < pl + 36]; near += [P[1]] if len(near) < 2 else []; py = [Y(v) for _, v in near]
        up = sum(v for _, v in near) / len(near) < v0 or max(py) + 15 > b - 2; up = up and min(py) - 8 > 26; o.append(tx(pl, min(py) - 8 if up else max(py) + 15, n(v0), fs))
    o.append(f'<line x1="{xc:.1f}" x2="{xc:.1f}" y1="0" y2="{b}" stroke="{INK}"/>' + tx(xc - 7, 13, wd[0], fs, INK, 'end', 500) + tx(xc + 6, 13, wd[1], fs, INK, 'start', 500))
    if mode == 'linea': o.append(f'<path d="M{xc:.1f} {Y(yn):.1f} ' + ' '.join(f'L{X(y):.1f} {Y(v):.1f}' for y, v in Q) + f'" fill="none" stroke="{cf}" stroke-width="2.2" stroke-dasharray="5 4" stroke-linejoin="round"/>')
    for y, v in Q:
        if mode == 'puntos' or y in marks or y == x1: o.append(f'<circle cx="{X(y):.1f}" cy="{Y(v):.1f}" r="4" fill="#fff" stroke="{cf}" stroke-width="2"/>')
        if y in marks: o.append(tx(X(y) + (2 if v >= yn else -2), Y(v) + (20 if v >= yn else -11), f2(y, v), fs, INK, 'start' if v >= yn else 'middle'))
    if Q:
        y, v = Q[-1]; yy = Y(v); o.append(f'<rect x="{R + 5:.1f}" y="{yy - 10:.1f}" width="{pr - 6}" height="20" rx="3" fill="#fff" stroke="{cf}" stroke-width="1.4"/>' + tx(R + 10, yy + 4.2, f2(y, v), fs, INK, 'start', 500))
    yl = Y(yn); lx, ly = {None: (0, 0), 'up': (xc - 8, yl - 11), 'dn': (xc - 8, yl + 22), 'lf': (xc - 28, yl + 6)}[lp]
    o.append((tx(lx, ly, n(yn), 14, INK, 'end', 500) if lp else '') + f'<circle cx="{xc:.1f}" cy="{yl:.1f}" r="4" fill="{c}"/>')
    for i, (s, big) in enumerate(msg):
        o.append(tx(xc + 12, (74 if big else 66) + sum(30 if m[1] else 17 for m in msg[:i]), s, 24 if big else 13, INK, 'start', 300 if big else 400))
    for y in ([y0] if y0 < cu else []) + [cu] + ([x1] if Q else []):
        o.append(tx(min(X(y), X(x1) - 38) if Q and y == cu else X(y), H - 6, str(y), fs, MUT, 'start' if y == y0 and y0 < cu else 'end' if (Q and y == x1) else ('end' if Q and X(x1) - xc < 62 else 'middle')))
    o.append(f'<g class="x" style="display:none"><line y1="0" y2="{b}" stroke="{INK}" stroke-opacity=".45"/><circle r="4" fill="{INK}"/></g></svg>'); return ''.join(o)
NF = ((('No se encontró', 0), ('dato fiable de', 0), ('proyección', 0)), (('No reliable', 0), ('projection', 0), ('was found', 0)))
pc = ('%', '%')
# id: modo, dato, futuro, decimales, unidad, qué mide, fuente del dato, opciones
E_ = {
 'MT07': ('linea', *cut(rd('MT07_2000_2050_bancomundial.csv'), 2025), 1, pc, ('Población de 65 años o más', 'Population aged 65 and over'), None, dict(marks=(2030, 2040))),
 'MT10': ('linea', *cut(rd('MT10_2000_2050_bancomundial.csv'), 2025), 1, pc, ('Población urbana (%)', 'Urban population (%)'), None, dict(marks=(2030, 2040))),
 'MT13': ('linea', *cut(rd('MT13_empleo_poblacion_mundo_oit.csv'), 2025), 1, pc, ('Relación empleo-población', 'Employment-to-population ratio'), None, {}),
 'MT21': ('linea', {**{y: v for y, v in ser('MT21').items() if y < 2015}, **rd('MT21_asia_pacifico_ppa_fmi.csv', a1=2025)}, rd('MT21_asia_pacifico_ppa_fmi.csv', a0=2026), 1, pc, ('Participación de Asia y el Pacífico en el PIB mundial (PPA)', 'Asia and Pacific share of world GDP (PPP)'), None, {}),
 'MT24': ('linea', {**{y: v for y, v in ser('MT24', 'l').items() if y < 2015}, **cut(rd('MT24_pobreza_mundo_bancomundial.csv', a1=2030), 2024)[0]}, cut(rd('MT24_pobreza_mundo_bancomundial.csv', a1=2030), 2024)[1], 1, pc, ('Población en pobreza extrema (%)', 'Population in extreme poverty (%)'), None, dict(lp='lf')),
 'MT02': ('puntos', ser('MT02'), {2027: 37, 2031: 43}, 1, pc, ('Renovables en la generación eléctrica', 'Renewables in electricity generation'), ('Ember y Energy Institute vía Our World in Data', 'Ember and Energy Institute via Our World in Data'), dict(marks=(2027,), txt={2027: '37', 2031: '43'})),
 'MT09': ('puntos', rd('MT09_2000_2050_bancomundial.csv', a1=2023), rd('MT09_2000_2050_bancomundial.csv', a0=2030), 1, ('años', 'years'), ('Esperanza de vida al nacer', 'Life expectancy at birth'), None, dict(marks=(2030, 2040))),
 'MT03': ('puntos', ser('MT03', 'l'), {2030: 77}, 0, pc, ('Agua potable gestionada de forma segura', 'Safely managed drinking water'), ('OMS/UNICEF JMP vía Banco Mundial (WDI)', 'WHO/UNICEF JMP via World Bank (WDI)'), dict(lab='X')),
 'MT04': ('puntos', ser('MT04'), {2030: 6.0}, 1, pc, ('Prevalencia de subalimentación', 'Prevalence of undernourishment'), ('FAO, SOFI 2026', 'FAO, SOFI 2026'), dict(lp='dn', txt={2030: '6'})),
 'MT05': ('puntos', ser('MT05'), {2027: 432.2}, 1, ('ppm', 'ppm'), ('CO₂ en la atmósfera (Mauna Loa)', 'Atmospheric CO₂ (Mauna Loa)'), ('NOAA GML', 'NOAA GML'), {}),
 'MT17': ('puntos', ser('MT17'), {2030: 29.0}, 1, ('log₁₀ FLOP', 'log₁₀ FLOP'), ('Cómputo de entrenamiento del mayor modelo registrado (log₁₀ FLOP)', 'Training compute of the largest recorded model (log₁₀ FLOP)'), ('Epoch AI vía Our World in Data', 'Epoch AI via Our World in Data'), dict(lab='X', txt={2030: '29'})),
 'MT22': ('otra', ser('MT22'), {}, 0, ('% del PIB', '% of GDP'), ('Deuda mundial pública y privada no financiera', 'Global public and private non-financial debt'), ('FMI, Global Debt Database (2025)', 'IMF, Global Debt Database (2025)'), dict(lab='F', raros=True, lp='dn', hdr=('Solo de la deuda pública', 'Public debt only'), msg=((('No hay proyección', 0), ('de la deuda total', 0)), (('No projection', 0), ('for total debt', 0))))),
 'MT01': ('otra', ser('MT01'), {}, 2, ('°C', '°C'), ('Anomalía de temperatura global vs 1951–1980', 'Global temperature anomaly vs 1951–1980'), ('NASA GISTEMP v4', 'NASA GISTEMP v4'), dict(lp=None, big=('1,70', '1.70', '°C'), msg=((('1,70 °C', 1), ('en 2027, pero', 0), ('sobre 1850–1900', 0)), (('1.70 °C', 1), ('in 2027, but', 0), ('above 1850–1900', 0))))),
 'MT15': ('otra', ser('MT15'), {}, 1, ('t', 't'), ('Huella material por persona', 'Material footprint per person'), ('PNUMA (ODS 12.2.1) vía Our World in Data', 'UNEP (SDG 12.2.1) via Our World in Data'), dict(lab='C', big=('+29', '+29', '%'), msg=((('+29 %', 1), ('en 2060 frente', 0), ('a 2020', 0)), (('+29%', 1), ('in 2060 compared', 0), ('with 2020', 0))))),
 'MT27': ('otra', ser('MT27'), {}, 2, ('% del INB', '% of GNI'), ('Ayuda oficial dada por los donantes del CAD', 'Official aid given by DAC donors'), ('OCDE CAD vía Our World in Data; 2025: OCDE, datos finales', 'OECD DAC via Our World in Data; 2025: OECD, final data'), dict(lp='lf', big=('0,21', '0.21', '%'), msg=((('0,21 %', 1), ('en 2028, en', 0), ('ayuda neta', 0)), (('0.21%', 1), ('in 2028, as', 0), ('net aid', 0))))),
}
def nada(i, unidad, mide, fuente, src='w', dec=None, **k):
    o = WS[i] if src == 'w' else LY[i]; E_[i] = ('nada', ser(i, src), {}, int(o['dec']) if dec is None else dec, unidad, mide, fuente, dict(lab='F', msg=NF, **k))
nada('MT06', ('índice 0–1', 'index 0–1'), ('Índice de la Lista Roja', 'Red List Index'), ('BirdLife International y UICN (ODS 15.5.1), base de datos de la ONU', 'BirdLife International and IUCN (SDG 15.5.1), UN database'), lp='lf')
nada('MT08', pc, ('Mujeres en parlamentos (todas las cámaras)', 'Women in parliaments (all chambers)'), ('Unión Interparlamentaria (UIP)', 'Inter-Parliamentary Union (IPU)'), raros=True)
nada('MT11', ('% de la población', '% of population'), ('Migrantes internacionales (% de la población)', 'International migrants (% of population)'), ('ONU DESA vía Banco Mundial (WDI)', 'UN DESA via World Bank (WDI)'), 'l', raros=True)
nada('MT12', ('% bruto', '% gross'), ('Matrícula en educación superior', 'Enrolment in higher education'), ('UNESCO UIS vía Banco Mundial (WDI)', 'UNESCO UIS via World Bank (WDI)'))
nada('MT14', pc, ('Usuarios de internet', 'Internet users'), ('UIT', 'ITU'))
nada('MT18', ('por 100 hab.', 'per 100 people'), ('Banda ancha fija', 'Fixed broadband'), ('UIT vía Banco Mundial (WDI)', 'ITU via World Bank (WDI)'))
nada('MT19', ('% del PIB', '% of GDP'), ('Gasto en investigación y desarrollo (% del PIB)', 'Research and development expenditure (% of GDP)'), ('UNESCO UIS vía Banco Mundial (WDI)', 'UNESCO UIS via World Bank (WDI)'), 'l', 1)
nada('MT20', ('objetos al año', 'objects a year'), ('Objetos lanzados al espacio', 'Objects launched into space'), ('UNOOSA vía Our World in Data', 'UNOOSA via Our World in Data'))
nada('MT23', pc, ('Riqueza del 10 % con más patrimonio', 'Wealth share of the top 10%'), ('World Inequality Lab, World Inequality Report 2026',) * 2, lp='dn')
nada('MT25', ('% del PIB', '% of GDP'), ('Comercio de bienes y servicios como porcentaje del PIB mundial', 'Trade in goods and services as a percentage of world GDP'), ('Banco Mundial y OCDE (WDI)', 'World Bank and OECD (WDI)'), 'l', lp=None)
nada('MT26', pc, ('Población que vive en democracias', 'Population living in democracies'), ('V-Dem (Regímenes del mundo) vía Our World in Data', 'V-Dem (Regimes of the World) via Our World in Data'), lp=None)
nada('MT28', ('cortes al año', 'shutdowns a year'), ('Cortes de internet documentados', 'Documented internet shutdowns'), ('Access Now / #KeepItOn (informe 2025)', 'Access Now / #KeepItOn (2025 report)'), raros=True)
nada('MT29', ('personas', 'people'), ('Muertes en combate en conflictos con participación estatal', 'Battle deaths in state-based conflicts'), ('UCDP vía Our World in Data', 'UCDP via Our World in Data'), lp=None)
nada('MT30', pc, ('Confianza en el gobierno nacional', 'Trust in national government'), ('OCDE, Encuesta de confianza 2025', 'OECD, Trust Survey 2025'), lp='dn')
assert set(E_) | {'MT16'} == set(D) and len(D) == 30
T = [('Hacia dónde va', 'Where it is heading'), ('Sin dato fiable', 'No reliable data'), ('otra medida', 'another measure')]
def titulo(l): return T[0][l]
def sub(i, l):
    """Línea corta que acompaña al título."""
    if D[i]['grupo'] == 'sin': return ('No se encontró dato fiable de proyección', 'No reliable projection was found')[l]
    m, _, f, *_r, o = E_[i]; w = W_[o.get('lab', 'P')][l]
    if 'hdr' in o: return ('Solo hay proyección de la deuda pública', 'Only public debt has a projection')[l]
    if m == 'otra': return w + (', con otra medida', ', with another measure')[l]
    return w + (' hasta ', ' to ')[l] + str(max(f))
# marca de la especulación, pedida por David el 2-1-2027: recuadro redondeado y punteado con la inicial, E en español y S en inglés.
# Dibujada, no escrita: son los contornos de Geist centrados por su caja en (16, 16), para que ningún navegador los mueva. Decorativa: el lector de pantalla lee solo el título.
# El punteado (1,969 y desfase 1,3606) cabe 28 veces justas en el borde y queda simétrico en los cuatro lados.
LETRA = {'E': 'M12.16 22V10H19.7V11.42H13.62V15.29H19.5V16.68H13.62V20.58H19.84V22Z', 'S': 'M16.27 22.27Q14.88 22.27 13.85 21.75Q12.82 21.22 12.22 20.3Q11.62 19.38 11.52 18.16L13.04 18.06Q13.23 19.4 14.05 20.12Q14.87 20.85 16.3 20.85Q17.55 20.85 18.26 20.37Q18.96 19.89 18.96 18.96Q18.96 18.4 18.7 17.97Q18.43 17.54 17.7 17.17Q16.96 16.81 15.53 16.46Q14.14 16.1 13.32 15.68Q12.5 15.26 12.14 14.65Q11.77 14.04 11.77 13.14Q11.77 12.13 12.26 11.36Q12.74 10.59 13.63 10.16Q14.53 9.73 15.76 9.73Q17.08 9.73 18.03 10.23Q18.97 10.73 19.53 11.59Q20.09 12.45 20.23 13.55L18.7 13.65Q18.55 12.55 17.82 11.85Q17.08 11.15 15.73 11.15Q14.61 11.15 13.96 11.68Q13.3 12.21 13.3 13.08Q13.3 13.63 13.56 14Q13.82 14.36 14.5 14.64Q15.17 14.92 16.44 15.24Q17.94 15.61 18.83 16.13Q19.72 16.64 20.1 17.32Q20.48 17.99 20.48 18.86Q20.48 19.9 19.94 20.67Q19.4 21.44 18.45 21.86Q17.5 22.27 16.27 22.27Z'}
def marca(x): return f'<i class="mtp-i" data-l="{x}" aria-hidden="true"><svg viewBox="0 0 32 32" width="32" height="32" fill="none" focusable="false"><rect x=".5" y=".5" width="31" height="31" rx="8" stroke="currentColor" stroke-dasharray="1.969" stroke-dashoffset="1.3606"/><path d="{LETRA[x]}" fill="currentColor"/></svg></i>'
MARCA = marca('E'), marca('S')
def nota(c, l):
    s = c['especulacion']; k = ('es', 'en')[l]; li = ''.join(f'<li><b>{p["letra"]}</b>{e(p["texto"][k])}</li>' for p in s['premisas'])
    t = (('Especulación', 'No es un dato ni una proyección', 'Ninguna fuente lo proyecta. Es una lectura nuestra a partir de tres premisas publicadas.', 'Si tomamos A, B y C, ', 'Plausibilidad: '),
         ('Speculation', 'Neither data nor a projection', 'No source projects this. It is our own reading of three published premises.', 'Taking A, B and C together, ', 'Plausibility: '))[l]
    return f'<details class="mtp-n"><summary>{MARCA[l]}<div><b>{t[0]}</b><span>{t[1]}</span></div></summary><div><p>{t[2]}</p><ol>{li}</ol><p>{t[3]}<b>{e(s["conclusion"][k])}</b>.</p><p>{t[4]}<b>{e(s["plausibilidad"][k])}</b>. {e(s["razon"][k])}</p></div></details>'
def fuentes(i, l):
    """La línea de fuentes de la gráfica."""
    m, *_x, sd, o = E_[i]; lab = W_[o.get('lab', 'P')][l]; fu = e(D[i]['fuente'][('es', 'en')[l]])
    if i == 'MT09': return ('Dato y puntos: Banco Mundial, con datos de la ONU, julio de 2026. La OMS da la misma cifra para 2023.', 'Data and points: World Bank, based on UN data, July 2026. The WHO gives the same figure for 2023.')[l]
    if i == 'MT22': return (f'Dato: {e(sd[0])}. Proyección de la deuda pública: {fu}.', f'Data: {e(sd[1])}. Public debt projection: {fu}.')[l]
    if i == 'MT24': return (f'Hasta 2014: Banco Mundial PIP (WDI). Desde 2015: {fu}.', f'Up to 2014: World Bank PIP (WDI). From 2015: {fu}.')[l]
    if sd is None: return f'{("Toda la línea", "Whole line")[l]}: {fu}.'
    return f'{W_["D"][l]}: {e(sd[l])}.' + ('' if m == 'nada' else f' {lab}: {fu}.')
SINCIFRA = ("No hay cifra mundial de hoy ni dato fiable de proyección, así que no hay gráfica.", "There is no world figure for today and no reliable projection, so there is no chart.")
def ficha(i, lengua):
    """(HTML de la tarjeta de la gráfica, HTML de debajo, datos de la gráfica para base.js)"""
    l = ('es', 'en').index(lengua); c = D[i]
    bajo = (f'<div class="mtp-v">{SINCIFRA[l]}</div>' if i == 'MT16' else '') + f'<p class="mtp-k">{T[0][l]}</p><p class="mtp-t">{e(c["texto"][lengua])}</p>' + (nota(c, l) if c['grupo'] == 'sin' else '')
    if i == 'MT16': return '', junta(bajo), None
    m, p, f, d, u, mide, sd, o = E_[i]; cy = max(p); val = num(p[cy], d, l); lab = W_[o.get('lab', 'P')][l]; co, cf = CL[c['cluster']]; uno = len(p) == 1
    g = dict(p=[[y, round(v, 4)] for y, v in sorted(p.items())], f=[[y, round(v, 4)] for y, v in sorted(f.items())], m=m, dec=d, u=u[l], c=co, cf=cf, marks=list(o.get('marks', ())), txt=o.get('txt') or {}, lab=[W_['D'][l], lab], msg=o['msg'][l] if 'msg' in o else [], raros=o.get('raros', False), en=l == 1,
             aria=e(f'{mide[l]}: {val} {u[l]} {("en", "in")[l]} {cy}; ' + (f'{lab.lower()} {("de", "of")[l]} {num(f[max(f)], d, l)} {("en", "in")[l]} {max(f)}' if f else ('sin línea hacia el futuro', 'no line into the future')[l])))
    fin = f'<div class="mtp-pv"><b>{o.get("txt", {}).get(max(f)) or num(f[max(f)], d, l)}<small>{e(u[l])}</small></b><span>{lab} · {max(f)}</span></div>' if f else ''
    bt = '' if o.get('raros') or uno else f'<div class="mtp-rg" role="group" aria-label="{("Periodo", "Period")[l]}">' + ''.join(f'<button type="button" data-r="{a}" aria-pressed="{str(a == "all").lower()}">{b[l]}</button>' for a, b in (('5', ('5 años', '5 yrs')), ('10', ('10 años', '10 yrs')), ('all', (f'Desde {min(p)}', f'Since {min(p)}')))) + '</div>'
    alto = f'<div class="mtp-vs"><div><b>{val}<small>{e(u[l])}</small></b><span class="mtp-ch">{("Sin serie comparable", "No comparable series")[l]} · {cy}</span></div>{fin}</div>{bt}<div class="mtp-g"></div><p class="mtp-r" aria-live="polite">&#160;</p><p class="mtp-f">{mide[l]}. {fuentes(i, l)}</p>'
    return junta(alto), junta(bajo), g
def pieza(i, lengua): return junta(_pieza(i, lengua))
def _pieza(i, lengua):
    l = ('es', 'en').index(lengua); c = D[i]; ap = f'<h2 class="mtp-k">{T[0][l]}</h2><p class="mtp-t">{e(c["texto"][lengua])}</p>'; nt = nota(c, l) if c['grupo'] == 'sin' else ''; fu = e(c['fuente'][lengua])
    if i == 'MT16':
        return f'<div class="mtp"><div class="mtp-v">{SINCIFRA[l]}</div><div>{ap}{nt}</div></div>'
    m, p, f, d, u, mide, sd, o = E_[i]; o = dict(o); hdr = o.pop('hdr', None); big = o.pop('big', None); cy = max(p); lab = W_[o.get('lab', 'P')][l]; val = num(p[cy], d, l)
    if 'msg' in o: o['msg'] = o['msg'][l]
    if f: y = max(f); r = f'<div><b>{o.get("txt", {}).get(y) or num(f[y], d, l)}<small>{u[l]}</small></b><span>{lab} · {y}</span></div>'
    elif hdr: r = f'<div><b class="mtp-no">—</b><span>{hdr[l]}</span></div>'
    elif m == 'otra': r = f'<div><b>{big[l]}<small>{big[2]}</small></b><span>{lab} · {T[2][l]}</span></div>'
    else: r = f'<div><b class="mtp-no">—</b><span>{T[1][l]}</span></div>'
    fin = f'{lab.lower()} {("de", "of")[l]} {num(f[max(f)], d, l)} {("en", "in")[l]} {max(f)}' if f else ('sin línea hacia el futuro', 'no line into the future')[l]
    g = chart(f'p{i[2:]}{lengua}', l, p, f, m, c['cluster'], d, aria=f'{mide[l]}: {val} {u[l]} {("en", "in")[l]} {cy}; {fin}', **o)
    sr = fuentes(i, l)
    return f'<div class="mtp"><div><div class="mtp-h"><div><b>{val}<small>{e(u[l])}</small></b><span>{W_["D"][l]} · {cy}</span></div>{r}</div>{g}<p class="mtp-r" aria-live="polite">&#160;</p><p class="mtp-m">{mide[l]}</p></div><div>{ap}<p class="mtp-f">{sr}</p>{nt}</div></div>'

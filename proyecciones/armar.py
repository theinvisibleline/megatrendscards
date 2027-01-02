#!/usr/bin/env python3
"""Escribe site/proyecciones/ (es.js, en.js, base.js, estilo.css) con la proyección de las 30 cartas.
Uso: python3 proyecciones/armar.py   (sin dependencias; después, python3 paginas/generar.py --sin-imagenes)"""
import json, pathlib, piezas as z
O = z.S / 'proyecciones'; O.mkdir(exist_ok=True)
for k, l in enumerate(('es', 'en')):
    pdf = json.load(open(z.A / 'datos.json'))['pdf'][l]   # la letra del PDF no tiene el ⁹
    d = {i: [z.junta(z.D[i]['texto'][l].replace(*pdf)), *z.ficha(i, l)] for i in sorted(z.D)}
    (O / f'{l}.js').write_text('window.MTP_D=window.MTP_D||{};MTP_D.' + l + '=' + json.dumps(d, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/') + ';\n')
for f in ('base.js', 'estilo.css'): (O / f).write_text((z.A / f).read_text())
print({f.name: f.stat().st_size for f in sorted(O.iterdir())})

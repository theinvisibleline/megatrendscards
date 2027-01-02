"""Genera la página de fuentes (docs/index.html) y la exportación JSON.

- docs/index.html       página pública en GitHub Pages: fuentes por clúster y megatendencia
- docs/megatrends.json  todo el contenido en un solo archivo, para el sitio y otras herramientas

Uso: python scripts/build_site.py
"""
import csv
import html
import json
from datetime import date
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
DOCS = ROOT / "docs"
REPO_URL = "https://github.com/theinvisibleline/megatrendscards"
RAW_URL = "https://raw.githubusercontent.com/theinvisibleline/megatrendscards/main"

ROLE_ORDER = ["data", "measurement", "debate", "scenario"]


def load():
    clusters = yaml.safe_load((DATA / "clusters.yaml").read_text())["clusters"]
    indicators = yaml.safe_load((DATA / "indicators.yaml").read_text())
    mts = {}
    for p in sorted((DATA / "megatrends").glob("MT*.yaml")):
        card = yaml.safe_load(p.read_text())
        src = yaml.safe_load((DATA / "sources" / p.name).read_text())
        card["sources"] = src
        card["series"] = indicators.get(card["id"], {})
        mts[card["id"]] = card
    return clusters, mts


def fichas():
    """Cifra vigente de cada ficha (paginas/datos.json, extraído del sitio)."""
    p = ROOT / "paginas" / "datos.json"
    if not p.exists():
        return {}
    d = json.loads(p.read_text())
    return {f"MT{i + 1:02d}": {l: {"value": d[l][i]["d"]["val"], "detail": d[l][i]["d"]["valSub"]} for l in ("es", "en")}
            for i in range(30)}


FICHAS = fichas()


def world_series(mt):
    p = DATA / "series" / f"{mt}_world.csv"
    if not p.exists():
        return []
    with open(p) as f:
        rows = [(int(r["year"]), float(r["value"])) for r in csv.DictReader(f)]
    return [r for r in rows if r[0] >= 2000]


def sparkline(rows, color, log=False):
    import math
    if len(rows) < 2:
        return ""
    xs = [r[0] for r in rows]
    ys = [math.log10(r[1]) if log and r[1] > 0 else r[1] for r in rows]
    w, h, pad = 240, 56, 4
    x0, x1 = min(xs), max(xs)
    y0, y1 = min(ys), max(ys)
    if y1 == y0:
        y1 = y0 + 1
    pts = " ".join(
        f"{pad + (x - x0) / (x1 - x0) * (w - 2 * pad):.1f},{h - pad - (y - y0) / (y1 - y0) * (h - 2 * pad):.1f}"
        for x, y in zip(xs, ys))
    lx, ly = pts.split(" ")[-1].split(",")
    return (f'<svg class="spark" viewBox="0 0 {w} {h}" role="img" aria-label="{x0}–{x1}">'
            f'<polyline points="{pts}" fill="none" stroke="#0A0A0A" stroke-width="1.6"/>'
            f'<circle cx="{lx}" cy="{ly}" r="3.5" fill="{color}" stroke="#0A0A0A" stroke-width="1"/></svg>')


def fmt(v):
    if abs(v) >= 1e6:
        return f"{v:.2e}"
    if abs(v) >= 100:
        return f"{v:,.0f}"
    return f"{v:,.2f}".rstrip("0").rstrip(".")


def build_payload(clusters, mts):
    out = {"generated": date.today().isoformat(), "license": "CC BY 4.0",
           "credit": "Megatrends Cards · Albus Studio", "clusters": []}
    for c in clusters:
        cc = dict(c)
        cc["megatrends"] = []
        for mt in c["megatrends"]:
            card = dict(mts[mt])
            card.pop("editorial_notes_es", None)
            card["figure"] = FICHAS.get(mt)
            cc["megatrends"].append(card)
        out["clusters"].append(cc)
    return out


def esc(s):
    return html.escape(str(s or ""), quote=True)


def card_html(card, color):
    mt = card["id"]
    s = card["sources"]
    refs = sorted(s["references"], key=lambda r: (ROLE_ORDER.index(r["role"]), -r["year"]))
    li = []
    for r in refs:
        mark = '<span class="ok" title="DOI verified against Crossref">✓</span>' if r.get("verified") else \
               '<span class="pend" data-i18n-title="pending">○</span>'
        doi = f'<a href="{esc(r["url"])}" target="_blank" rel="noopener">{esc(r.get("doi") or r["url"])}</a>'
        venue = f' <i>{esc(r["venue"])}</i>.' if r.get("venue") else ""
        li.append(
            f'<li><span class="role" data-role="{r["role"]}"></span>'
            f'<span class="ref">{mark} {esc(r["author"])} ({r["year"]}). {esc(r["title"])}{"" if str(r["title"])[-1] in ".?!" else "."}{venue} {doi}'
            f'<span class="find"><span class="en" lang="en">{esc(r.get("finding_en", ""))}</span><span class="es" lang="es">{esc(r.get("finding_es", ""))}</span></span></span></li>')
    series = card["series"]
    rows = world_series(mt)
    is_log = series.get("world", {}).get("unit", "").startswith("FLOP")
    spark = sparkline(rows, color, log=is_log)
    fig = FICHAS.get(mt)
    latest = "".join(f'<span class="latest {l}" lang="{l}"><b>{esc(fig[l]["value"])}</b> {esc(fig[l]["detail"])}</span>' for l in ("en", "es")) if fig else ""
    data_li = []
    for kind in ("world", "country", "secondary"):
        sp = series.get(kind)
        if not sp:
            continue
        label = f'<span data-i18n="{kind}"></span>'
        if sp["provider"] == "manual":
            body = f'{esc(sp["source"])} — <span class="note">{esc(sp.get("note", ""))}</span>'
        else:
            csvf = DATA / "series" / f"{mt}_{kind}.csv"
            link = f' · <a href="{RAW_URL}/data/series/{mt}_{kind}.csv">CSV</a>' if csvf.exists() else \
                   ''
            code = f' <code>{esc(sp.get("code", ""))}</code>' if sp["provider"] in ("wdi", "owid") else ""
            rel = f' <span class="rel" data-i18n="{sp.get("relation", "")}"></span>' if sp.get("relation") else ""
            body = f'{esc(sp["source"])}{code}{rel}{link}'
        data_li.append(f"<li>{label}: {body}</li>")
    upd = "".join(
        f'<li><time>{esc(u["date"])}</time> <span class="en" lang="en">{esc(u["text_en"])}</span><span class="es" lang="es">{esc(u["text_es"])}</span>'
        + (f' <a href="{esc(u["url"])}" target="_blank" rel="noopener">↗</a>' if u.get("url") else "")
        + "</li>" for u in s.get("updates", []))
    def bi(key):
        v = card[key]
        return f'<span class="en">{esc(v["en"])}</span><span class="es">{esc(v["es"])}</span>'
    ind = card["indicator"]
    return f'''
<article class="mt" id="{mt}" style="--c:{color}">
  <header>
    <p class="num">{mt}</p>
    <h3>{bi("name")}</h3>
    <p class="q">{bi("question")}</p>
  </header>
  <dl>
    <dt data-i18n="indicator"></dt>
    <dd><span class="en">{esc(ind["en"]["name"])} — {esc(ind["en"]["source"])}</span><span class="es">{esc(ind["es"]["name"])} — {esc(ind["es"]["source"])}</span></dd>
    <dt data-i18n="limitation"></dt><dd>{bi("limitation")}</dd>
  </dl>
  <div class="trend">{spark}{latest}</div>
  <h4 data-i18n="data"></h4>
  <ul class="data">{"".join(data_li)}</ul>
  <h4><span data-i18n="evidence"></span> <span class="count">{len(refs)}</span></h4>
  <ul class="refs">{"".join(li)}</ul>
  {f'<h4 data-i18n="updates"></h4><ul class="upd">{upd}</ul>' if upd else ""}
  <p class="links"><a href="{REPO_URL}/blob/main/data/megatrends/{mt}.yaml" data-i18n="card_file"></a> · <a href="{REPO_URL}/blob/main/data/sources/{mt}.yaml" data-i18n="sources_file"></a></p>
</article>'''


I18N = {
    "en": {"title": "Megatrends Cards · Sources", "lead": "Every figure on the cards, and where it comes from. 30 megatrends in 6 clusters, with their indicators, data series and the research behind them.",
           "indicator": "Indicator", "limitation": "Limitation", "data": "Data", "evidence": "Evidence", "updates": "Data updates",
           "world": "Global series", "country": "Country map", "secondary": "Secondary layer", "direct": "direct", "proxy": "approximation",
           "pending": "DOI not yet verified", "card_file": "Card text", "sources_file": "Sources file",
           "nrefs": "references", "back": "← Back to the cards", "data_role": "Data", "measurement_role": "Measurement", "debate_role": "Debate", "scenario_role": "Scenario",
           "roles": "Data quantifies the trend · Measurement defines or assesses the indicator · Debate questions its validity · Scenario is a conditional projection, not a forecast.",
           "verified": "✓ DOI checked against Crossref", "license": "Open data under CC BY 4.0. Credit: “Megatrends Cards · <a href='https://albusstudio.com/' target='_blank' rel='noopener'>Albus Studio</a>”.", "updated": "Updated", "all": "All"},
    "es": {"title": "Megatrends Cards · Fuentes", "lead": "Cada cifra de las cartas y de dónde sale. 30 megatendencias en 6 clústeres, con sus indicadores, series de datos y la investigación que las respalda.",
           "indicator": "Indicador", "limitation": "Limitación", "data": "Datos", "evidence": "Evidencia", "updates": "Actualizaciones de datos",
           "world": "Serie mundial", "country": "Mapa por país", "secondary": "Capa secundaria", "direct": "directa", "proxy": "aproximación",
           "pending": "DOI aún sin verificar", "card_file": "Texto de la carta", "sources_file": "Archivo de fuentes",
           "nrefs": "referencias", "back": "← Volver a las cartas", "data_role": "Dato", "measurement_role": "Medición", "debate_role": "Debate", "scenario_role": "Escenario",
           "roles": "Dato cuantifica la tendencia · Medición define o evalúa el indicador · Debate discute su validez · Escenario es una proyección condicional, no un pronóstico.",
           "verified": "✓ DOI comprobado en Crossref", "license": "Datos abiertos bajo CC BY 4.0. Crédito: «Megatrends Cards · <a href='https://albusstudio.com/' target='_blank' rel='noopener'>Albus Studio</a>».", "updated": "Actualizado", "all": "Todos"},
}

# misma cabecera que las páginas fijas (paginas/generar.py)
LOGO = '<svg viewBox="0 0 100 140" aria-hidden="true"><g transform="translate(0 20)" font-family="RF" fill="currentColor" font-size="45"><text x="9.35" y="44">M</text><text x="53.75" y="44">T</text><text x="9.35" y="88.4">C</text></g></svg>'

CSS = """
@font-face{font-family:G;src:url(/fonts/Geist-Regular.woff2) format("woff2");font-weight:400;font-display:swap}
@font-face{font-family:G;src:url(/fonts/Geist-Medium.woff2) format("woff2");font-weight:500 700;font-display:swap}
@font-face{font-family:P;src:url(/fonts/GeistPixel-Square.woff2) format("woff2");font-display:swap}
@font-face{font-family:RF;src:url(/fonts/RF-Regular-logo.woff2) format("woff2");font-display:block}
:root{--bg:#ECECEC;--ink:#0A0A0A;--mute:#5b5b5b;--line:#cfcfcf;--card:#fff}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 G,system-ui,sans-serif}
a{color:inherit;text-underline-offset:2px}
.wrap{max-width:1080px;margin:0 auto;padding:20px 16px 64px}
header.hd .w{max-width:1080px;margin:0 auto;padding:0 20px;display:flex;align-items:center;justify-content:space-between;height:64px}
.lg{display:flex;align-items:center;gap:12px;text-decoration:none;font:400 12px/1 RF,sans-serif;letter-spacing:.2em}
.lg svg{width:24px;height:33px;border-radius:5px;box-shadow:inset 0 0 0 1.4px var(--ink);flex:none}
.lan{border:0;background:none;padding:12px 0;font:400 12px/1.4 P,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--ink);cursor:pointer}
.back{display:inline-block;padding:10px 0;font-size:15px;text-decoration:none}
a:focus-visible,button:focus-visible{outline:2px solid var(--ink);outline-offset:3px;border-radius:4px}
h1{font-size:clamp(28px,6vw,44px);line-height:1.05;margin:28px 0 10px;letter-spacing:-.02em}
.lead{max-width:640px;color:var(--mute);margin:0 0 8px}
.meta{font-size:12px;color:var(--mute)}
nav.cl{position:sticky;top:0;z-index:5;background:var(--bg);display:flex;gap:6px;overflow-x:auto;padding:12px 0;margin:16px 0 8px;border-bottom:1px solid var(--line);scrollbar-width:none}
nav.cl a{white-space:nowrap;text-decoration:none;font:500 13px G,sans-serif;padding:6px 12px;border-radius:99px;border:1px solid var(--ink)}
nav.cl a i{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--c);margin-right:6px;border:1px solid var(--ink)}
section.cluster{margin-top:36px;scroll-margin-top:64px}
section.cluster>h2{display:flex;align-items:center;gap:10px;font-size:22px;margin:0 0 4px}
section.cluster>h2 i{width:16px;height:16px;border-radius:50%;background:var(--c);border:1.5px solid var(--ink)}
section.cluster>p{color:var(--mute);margin:0 0 14px;max-width:640px}
.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fill,minmax(320px,1fr))}
.mt{background:var(--card);border-radius:10px;padding:16px;border-top:6px solid var(--c);scroll-margin-top:64px}
.num{margin:0;font:700 12px G,sans-serif;letter-spacing:.08em}
.mt h3{margin:2px 0 4px;font-size:20px;line-height:1.15}
.q{margin:0 0 10px;color:var(--mute);font-style:italic}
dl{margin:0;font-size:13px}dt{font-weight:700;font-size:11px;text-transform:uppercase;letter-spacing:.06em;margin-top:8px}dd{margin:2px 0 0}
.trend{display:flex;align-items:center;gap:10px;margin:12px 0 4px;min-height:8px}
.spark{width:140px;height:34px;flex:none}
.latest{font-size:13px}.latest b{font-weight:500}
h4{font-size:11px;text-transform:uppercase;letter-spacing:.06em;margin:14px 0 6px}
.count{display:inline-block;min-width:18px;text-align:center;background:var(--ink);color:#fff;border-radius:99px;font-size:10px;padding:1px 5px}
ul{list-style:none;padding:0;margin:0;font-size:13px}
.data li{padding:3px 0;border-top:1px solid #eee}
code{font:12px G,sans-serif;background:#f1f1f1;padding:0 4px;border-radius:3px}
.rel{font-size:11px;color:var(--mute)}.note{color:var(--mute)}
.refs li{display:grid;grid-template-columns:96px 1fr;gap:8px;padding:7px 0;border-top:1px solid #eee}
.role{font:400 10px P,sans-serif;text-transform:uppercase;letter-spacing:.03em;padding-top:3px;overflow-wrap:anywhere}
.role[data-role=data]{color:var(--ink)}.role[data-role=scenario]{color:var(--mute)}
.ref a{word-break:break-all}
.find{display:block;color:var(--mute);margin-top:2px}
.ok{color:var(--ink);font-weight:700}.pend{color:#a0a0a0}
.upd li{padding:4px 0;border-top:1px solid #eee;color:var(--mute)}time{font-weight:700;color:var(--ink);margin-right:4px}
.links{font-size:12px;margin:12px 0 0}
footer{margin-top:36px;font-size:12px;color:var(--mute);border-top:1px solid var(--line);padding-top:14px;line-height:18px}footer p{margin:0 0 4px}footer p[data-i18n] a{color:var(--ink);text-decoration:none}
body[data-lang=en] .es,body[data-lang=es] .en{display:none}
"""

JS = """
const T=%s;
function setLang(l){document.body.dataset.lang=l;document.documentElement.lang=l;
 document.querySelectorAll('[data-i18n]').forEach(e=>{e.innerHTML=T[l][e.dataset.i18n]||''});
 document.querySelectorAll('[data-i18n-title]').forEach(e=>{e.title=T[l][e.dataset.i18nTitle]||''});
 document.querySelectorAll('.role').forEach(e=>{e.textContent=T[l][e.dataset.role+'_role']||e.dataset.role});
 {const b=document.querySelector('.lan'),o=l==='es'?'en':'es';b.dataset.l=o;b.lang=o;b.textContent=o==='es'?'Español':'English'}
 document.title=T[l].title;try{localStorage.setItem('ma-lang',l)}catch(e){}}
let l=(navigator.language||'').startsWith('es')?'es':'en';try{const v=localStorage.getItem('ma-lang');if(v==='es'||v==='en')l=v}catch(e){}
document.querySelector('.lan').onclick=e=>setLang(e.currentTarget.dataset.l);setLang(l);
"""


DESC = "Los datos abiertos detrás de Megatrends Cards: 30 megatendencias en 6 clústeres, con sus indicadores, fuentes y evidencia."


def build_html(clusters, mts):
    nrefs = sum(len(m["sources"]["references"]) for m in mts.values())
    nver = sum(1 for m in mts.values() for r in m["sources"]["references"] if r.get("verified"))
    nav = "".join(
        f'<a href="#{c["id"]}" style="--c:{c["color"]["day"]}"><i></i><span class="en">{esc(c["name"]["en"])}</span><span class="es">{esc(c["name"]["es"])}</span></a>'
        for c in clusters)
    secs = []
    for c in clusters:
        cards = "".join(card_html(mts[mt], c["color"]["day"]) for mt in c["megatrends"])
        secs.append(
            f'<section class="cluster" id="{c["id"]}" style="--c:{c["color"]["day"]}">'
            f'<h2><i></i>{c["id"]} · <span class="en">{esc(c["name"]["en"])}</span><span class="es">{esc(c["name"]["es"])}</span></h2>'
            f'<p><span class="en">{esc(c["description"]["en"])}</span><span class="es">{esc(c["description"]["es"])}</span></p>'
            f'<div class="grid">{cards}</div></section>')
    today = date.today().isoformat()
    return f'''<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Megatrends Cards · Fuentes</title>
<meta name="description" content="{DESC}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Megatrends Cards">
<meta property="og:title" content="Megatrends Cards · Fuentes">
<meta property="og:description" content="{DESC}">
<meta property="og:url" content="https://megatrends.cards/fuentes/">
<meta property="og:image" content="https://megatrends.cards/icons/og-image.jpg?v=2">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ECECEC">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="96x96" href="/icons/favicon-96.png">
<link rel="canonical" href="https://megatrends.cards/fuentes/">
<style>{CSS}</style></head>
<body data-lang="es"><header class="hd"><div class="w"><a class="lg" href="/" aria-label="Megatrends Cards">{LOGO}<span>MEGATRENDS CARDS</span></a><button type="button" class="lan"></button></div></header>
<div class="wrap"><a class="back" href="/" data-i18n="back"></a>
<h1 data-i18n="title"></h1>
<p class="lead" data-i18n="lead"></p>
<p class="meta">{nrefs} <span data-i18n="nrefs"></span> · <span data-i18n="verified"></span>: {nver}/{nrefs} · <span data-i18n="updated"></span> {today} · <a href="{REPO_URL}">GitHub</a> · <a href="megatrends.json">JSON</a></p>
<p class="meta" data-i18n="roles"></p>
<nav class="cl">{nav}</nav>
{"".join(secs)}
<footer><p data-i18n="license"></p><p><a class="es" href="/es/acerca/">Acerca de Megatrends Cards</a><a class="en" href="/en/about/">About Megatrends Cards</a></p><p><a href="{REPO_URL}">{REPO_URL}</a></p></footer>
</div><script>{JS % json.dumps(I18N, ensure_ascii=False)}</script></body></html>'''


def main():
    clusters, mts = load()
    DOCS.mkdir(exist_ok=True)
    (DOCS / "index.html").write_text(build_html(clusters, mts))
    (DOCS / "megatrends.json").write_text(
        json.dumps(build_payload(clusters, mts), ensure_ascii=False, indent=1))
    (DOCS / ".nojekyll").write_text("")
    print("docs/index.html y docs/megatrends.json generados")


if __name__ == "__main__":
    main()

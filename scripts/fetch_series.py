"""Descarga las series de data/indicators.yaml y las guarda en data/series/.

- <MT>_world.csv:   year,value
- <MT>_country.csv: iso3,entity,year,value  (todos los años desde 2000)

Las series `manual` no se descargan: sus cifras viven en el texto de la carta.
Si una descarga falla, se conserva el archivo anterior y el fallo se anota en
reports/fetch_report.md. Nada se borra.

Uso: python scripts/fetch_series.py [MT01 MT02 ...]
"""
import csv
import io
import json
import sys
import time
import urllib.request
from datetime import date
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "data" / "series"
UA = {"User-Agent": "megatrendscards/1.0 (contact@megatrends.cards)"}
START = 2000
# Agregados del Banco Mundial que no son países (se excluyen de la capa por país).
WB_AGGREGATES_HINT = "aggregates"


def get(url, tries=3):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers=UA)
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read().decode("utf-8-sig")
        except Exception:
            if i == tries - 1:
                raise
            time.sleep(3 * (i + 1))


_wb_regions = None


def wb_aggregate_codes():
    global _wb_regions
    if _wb_regions is None:
        data = json.loads(get("https://api.worldbank.org/v2/country?format=json&per_page=400"))[1]
        _wb_regions = {c["id"] for c in data if c["region"]["value"] == "Aggregates"}
    return _wb_regions


def wdi(code):
    url = (f"https://api.worldbank.org/v2/country/all/indicator/{code}"
           f"?format=json&per_page=20000&date={START}:{date.today().year}")
    payload = json.loads(get(url))
    rows = payload[1] or []
    world, country = [], []
    aggs = wb_aggregate_codes()
    for r in rows:
        if r["value"] is None:
            continue
        iso3 = r["countryiso3code"]
        rec = (iso3, r["country"]["value"], int(r["date"]), r["value"])
        if iso3 == "WLD":
            world.append(rec[2:])
        elif iso3 and iso3 not in aggs:
            country.append(rec)
    return sorted(world), sorted(country)


def owid(slug, entity=None):
    text = get(f"https://ourworldindata.org/grapher/{slug}.csv?v=1&csvType=full&useColumnShortNames=true")
    rd = csv.reader(io.StringIO(text))
    head = [h.lower() for h in next(rd)]
    ie = head.index("entity")
    ic = head.index("code") if "code" in head else None
    iy = head.index("year") if "year" in head else head.index("day")
    skip = {ie, iy} | ({ic} if ic is not None else set())
    vcol = next(i for i, h in enumerate(head) if i not in skip)
    world, country, other = [], [], []
    for row in rd:
        ent, yr, val = row[ie], row[iy], row[vcol]
        code = row[ic] if ic is not None else ""
        if not val:
            continue
        try:
            y = int(yr[:4])
            v = float(val)
        except ValueError:
            continue
        if ent == (entity or "World"):
            world.append((y, v))
        elif len(code) == 3 and not code.startswith("OWID"):
            country.append((code, ent, y, v))
        else:
            other.append((code, ent, y, v))
    return sorted(world), sorted(country), other


def gistemp(url):
    lines = get(url).splitlines()[1:]
    rows = []
    for r in csv.DictReader(lines):
        try:
            rows.append((int(r["Year"]), float(r["J-D"])))
        except (ValueError, KeyError):
            continue
    return rows


def noaa(url):
    rows = []
    for line in get(url).splitlines():
        if line.startswith("#") or line.startswith("year"):
            continue
        p = line.split(",")
        try:
            rows.append((int(p[0]), float(p[1])))
        except (ValueError, IndexError):
            continue
    return rows


def write(path, header, rows):
    with open(path, "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(header)
        w.writerows(rows)


def fetch(spec, kind):
    p = spec["provider"]
    if p == "wdi":
        world, country = wdi(spec["code"])
        return world if kind == "world" else country
    if p == "owid":
        world, country, other = owid(spec["code"], spec.get("entity"))
        if kind == "world" and not world and other:
            # Datos por modelo (MT17): máximo acumulado por año.
            best, run = {}, None
            for _, _, y, v in sorted(other, key=lambda r: r[2]):
                best[y] = max(best.get(y, v), v)
            world = []
            for y in sorted(best):
                run = best[y] if run is None else max(run, best[y])
                world.append((y, run))
        return world if kind == "world" else [r for r in country if r[2] >= START]
    if p == "url":
        return gistemp(spec["code"]) if "gistemp" in spec["code"] else noaa(spec["code"])
    return None


def main():
    only = set(sys.argv[1:])
    cat = yaml.safe_load((ROOT / "data" / "indicators.yaml").read_text())
    OUT.mkdir(parents=True, exist_ok=True)
    report = [f"# Descarga de series · {date.today().isoformat()}", "",
              "| MT | Serie | Fuente | Filas | Último año | Estado |", "|---|---|---|---|---|---|"]
    for mt, specs in cat.items():
        if only and mt not in only:
            continue
        for kind in ("world", "country", "secondary"):
            spec = specs.get(kind)
            if not spec:
                continue
            src = f"{spec['provider']} {spec.get('code', '')}".strip()
            if spec["provider"] == "manual":
                report.append(f"| {mt} | {kind} | {spec['source']} | — | — | manual |")
                continue
            try:
                rows = fetch(spec, "country" if kind == "secondary" else kind)
            except Exception as e:  # noqa: BLE001
                report.append(f"| {mt} | {kind} | {src} | — | — | error: {type(e).__name__} |")
                continue
            if not rows:
                report.append(f"| {mt} | {kind} | {src} | 0 | — | vacío, se conserva el anterior |")
                continue
            if kind == "world":
                write(OUT / f"{mt}_world.csv", ["year", "value"], rows)
                last = rows[-1][0]
            else:
                write(OUT / f"{mt}_{kind}.csv", ["iso3", "entity", "year", "value"], rows)
                last = max(r[2] for r in rows)
            report.append(f"| {mt} | {kind} | {src} | {len(rows)} | {last} | ok |")
    (ROOT / "reports").mkdir(exist_ok=True)
    (ROOT / "reports" / "fetch_report.md").write_text("\n".join(report) + "\n")
    print("\n".join(report))


if __name__ == "__main__":
    main()

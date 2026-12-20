"""Comprueba cada DOI de data/sources contra Crossref y marca `verified`.

Una referencia queda verificada si el DOI existe y el año y el título
coinciden con lo registrado. Las diferencias se escriben en
reports/doi_check.md para revisión humana; no se corrige nada solo.

Uso: python scripts/check_dois.py [--write]
"""
import difflib
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
MAILTO = "contact@megatrends.cards"


def norm(s):
    return re.sub(r"[^a-z0-9 ]", "", s.lower())


def crossref(doi, tries=6):
    url = "https://api.crossref.org/works/" + urllib.parse.quote(doi, safe="/")
    req = urllib.request.Request(url, headers={"User-Agent": f"megatrendscards/1.0 (mailto:{MAILTO})"})
    for i in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)["message"]
        except urllib.error.HTTPError as e:
            if e.code == 404:
                return None
            if e.code == 429:
                time.sleep(5 * (i + 1))
                continue
            raise
    return "sin respuesta"


def years_of(msg):
    """Todos los años que Crossref registra (en línea, impreso, emitido)."""
    out = set()
    for key in ("published-print", "published-online", "issued", "created"):
        parts = msg.get(key, {}).get("date-parts", [[None]])
        if parts and parts[0] and parts[0][0]:
            out.add(parts[0][0])
    return out


def datacite(doi):
    """DOIs de arXiv y Zenodo están en DataCite, no en Crossref."""
    url = "https://api.datacite.org/dois/" + urllib.parse.quote(doi, safe="/")
    try:
        with urllib.request.urlopen(url, timeout=30) as r:
            a = json.load(r)["data"]["attributes"]
    except urllib.error.HTTPError as e:
        return None if e.code == 404 else "sin respuesta"
    except urllib.error.URLError:
        return "sin respuesta"
    return {"title": [t["title"] for t in a.get("titles", [])][:1],
            "issued": {"date-parts": [[a.get("publicationYear")]]}}


def main():
    write = "--write" in sys.argv
    lines = ["# Verificación de DOIs", "", "| MT | DOI | Resultado | Nota |", "|---|---|---|---|"]
    counts = {"ok": 0, "revisar": 0, "no existe": 0, "sin DOI": 0, "sin respuesta": 0}
    for path in sorted((ROOT / "data" / "sources").glob("MT*.yaml")):
        doc = yaml.safe_load(path.read_text())
        for ref in doc["references"]:
            doi = ref.get("doi")
            if not doi:
                counts["sin DOI"] += 1
                lines.append(f"| {doc['id']} | — | sin DOI | {ref['url']} |")
                continue
            msg = crossref(doi)
            time.sleep(1.0)
            if msg == "sin respuesta":
                counts["sin respuesta"] += 1
                lines.append(f"| {doc['id']} | {doi} | sin respuesta | volver a probar |")
                continue
            if msg is None:
                msg = datacite(doi)
            if msg == "sin respuesta":
                counts["sin respuesta"] += 1
                lines.append(f"| {doc['id']} | {doi} | sin respuesta | volver a probar |")
                continue
            if msg is None:
                counts["no existe"] += 1
                ref["verified"] = False
                lines.append(f"| {doc['id']} | {doi} | no existe | |")
                continue
            title = (msg.get("title") or [""])[0]
            a, b = norm(title), norm(ref["title"])
            ratio = difflib.SequenceMatcher(None, a, b).ratio()
            notes = []
            if ratio < 0.85 and not (a and (b.startswith(a) or a.startswith(b))):
                notes.append(f"título registrado: {title}")
            ys = years_of(msg)
            if ys and min(abs(y - ref["year"]) for y in ys) > 1:
                notes.append(f"año registrado: {sorted(ys)}")
            ok = not notes
            ref["verified"] = ok
            counts["ok" if ok else "revisar"] += 1
            if not ok:
                lines.append(f"| {doc['id']} | {doi} | revisar | {'; '.join(notes)} |")
        if write:
            path.write_text(yaml.safe_dump(doc, allow_unicode=True, sort_keys=False, width=100))
    lines[1] = "Resultado: " + ", ".join(f"{k}: {v}" for k, v in counts.items()) + "."
    (ROOT / "reports").mkdir(exist_ok=True)
    (ROOT / "reports" / "doi_check.md").write_text("\n".join(lines) + "\n")
    print(lines[1])


if __name__ == "__main__":
    main()

"""Lleva a data/sources/ las notas de evidencia de las fichas (site/content.js, C.PAP) y comprueba que coincidan.

La ficha es el original: si cambia una nota allí, se corre este script y las páginas fijas y /fuentes/ la heredan.
Uso: python scripts/sync_notes.py          corrige finding_es y finding_en
     python scripts/sync_notes.py --check  solo compara; sale con 1 si hay diferencias
"""
import json, re, subprocess, sys
from pathlib import Path
import yaml
ROOT = Path(__file__).resolve().parent.parent
JS = "global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));const C=window.__MAC;process.stdout.write(JSON.stringify({p:C.PAP,r:C.REFS}))"
norm = lambda s: re.sub(r"\s+", " ", s or "").strip()


def main():
    check = "--check" in sys.argv
    c = json.loads(subprocess.run(["node", "-e", JS, str(ROOT / "site/content.js")], capture_output=True, text=True, check=True).stdout)
    n = bad = 0
    for f in sorted((ROOT / "data/sources").glob("MT*.yaml")):
        txt = f.read_text(); d = yaml.safe_load(txt); cards = c["p"][f.stem][2]; dirty = False
        for r in d["references"]:
            n += 1
            hit = [x for x in cards if norm(c["r"][x[0]]["t"]).lower() == norm(r["title"]).lower()
                   or (r.get("doi") and c["r"][x[0]]["u"].lower().endswith(r["doi"].lower()))]
            if len(hit) != 1:
                bad += 1; print(f"✗ {f.stem}: {len(hit)} notas para «{r['title'][:60]}»"); continue
            es, en = norm(hit[0][2]), norm(hit[0][3])
            if (norm(r.get("finding_es")), norm(r.get("finding_en"))) != (es, en):
                bad += check; dirty = True
                if check: print(f"✗ {f.stem}: nota distinta en «{r['title'][:60]}»")
                items = [(k, v) for k, v in r.items() if k not in ("finding_es", "finding_en")]
                i = next((j + 1 for j, (k, _) in enumerate(items) if k == "url"), len(items))
                items[i:i] = [("finding_es", es), ("finding_en", en)]; r.clear(); r.update(items)
        if dirty and not check:
            f.write_text(yaml.safe_dump(d, allow_unicode=True, sort_keys=False, width=100))
    print(f"{n} notas, {bad} sin resolver")
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()

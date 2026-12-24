"""Comprueba que los datos estén completos y sean coherentes.

- 6 clústeres con 5 megatendencias cada uno, sin repetir ni faltar (MT01–MT30).
- Cada carta tiene todos los campos en inglés y en español.
- Cada megatendencia tiene archivo de fuentes con al menos una referencia.
- Cada referencia tiene rol válido, autor, año, título y enlace.
- Cada megatendencia aparece en data/indicators.yaml.

Sale con código 1 si algo falla. Uso: python scripts/validate.py
"""
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
TEXT_FIELDS = ["name", "question", "image", "highlight", "definition", "context", "why_it_matters",
               "what_it_measures", "how_to_read", "limitation", "situation"]
LIST_FIELDS = ["accelerators", "brakes", "open_questions"]
ROLES = {"data", "measurement", "debate", "scenario"}


def main():
    errors = []
    clusters = yaml.safe_load((DATA / "clusters.yaml").read_text())["clusters"]
    indicators = yaml.safe_load((DATA / "indicators.yaml").read_text())
    seen = []
    if len(clusters) != 6:
        errors.append(f"Hay {len(clusters)} clústeres; deben ser 6.")
    for c in clusters:
        if len(c["megatrends"]) != 5:
            errors.append(f"{c['id']} tiene {len(c['megatrends'])} megatendencias; deben ser 5.")
        seen += c["megatrends"]
    expected = [f"MT{i:02d}" for i in range(1, 31)]
    if sorted(seen) != expected:
        errors.append(f"Los clústeres no cubren MT01–MT30 exactamente una vez: {sorted(seen)}")
    cluster_of = {mt: c["id"] for c in clusters for mt in c["megatrends"]}

    for mt in expected:
        p = DATA / "megatrends" / f"{mt}.yaml"
        if not p.exists():
            errors.append(f"Falta {p.relative_to(ROOT)}")
            continue
        card = yaml.safe_load(p.read_text())
        if card.get("cluster") != cluster_of.get(mt):
            errors.append(f"{mt}: cluster {card.get('cluster')} no coincide con clusters.yaml ({cluster_of.get(mt)})")
        for f in TEXT_FIELDS:
            for lang in ("en", "es"):
                if not (card.get(f) or {}).get(lang, "").strip():
                    errors.append(f"{mt}: falta {f}.{lang}")
        for f in LIST_FIELDS:
            for lang in ("en", "es"):
                if not (card.get(f) or {}).get(lang):
                    errors.append(f"{mt}: lista vacía {f}.{lang}")
            if len(card[f]["en"]) != len(card[f]["es"]):
                errors.append(f"{mt}: {f} tiene {len(card[f]['en'])} puntos en inglés y {len(card[f]['es'])} en español")
        for lang in ("en", "es"):
            if not card.get("indicator", {}).get(lang, {}).get("name"):
                errors.append(f"{mt}: falta indicator.{lang}.name")

        s = DATA / "sources" / f"{mt}.yaml"
        if not s.exists():
            errors.append(f"Falta {s.relative_to(ROOT)}")
            continue
        src = yaml.safe_load(s.read_text())
        if not src.get("references"):
            errors.append(f"{mt}: sin referencias")
        for i, r in enumerate(src.get("references", []), 1):
            for k in ("role", "author", "year", "title", "url", "finding_es", "finding_en"):
                if not r.get(k):
                    errors.append(f"{mt} ref {i}: falta {k}")
            if r.get("role") not in ROLES:
                errors.append(f"{mt} ref {i}: rol desconocido {r.get('role')}")
        if mt not in indicators:
            errors.append(f"{mt}: no está en indicators.yaml")

    if errors:
        print("\n".join(f"✗ {e}" for e in errors))
        sys.exit(1)
    n = sum(len(yaml.safe_load((DATA / "sources" / f"{mt}.yaml").read_text())["references"]) for mt in expected)
    print(f"✓ 6 clústeres, 30 megatendencias, {n} referencias. Todo en orden.")


if __name__ == "__main__":
    main()

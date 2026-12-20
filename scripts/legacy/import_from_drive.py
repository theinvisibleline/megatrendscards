"""Convierte los textos v2 y los docs de fuentes en los YAML del repositorio.

Uso: python3 parse_sources.py RAW_DIR REPO_DIR
"""
import re
import sys
from pathlib import Path

import yaml

RAW = Path(sys.argv[1])
REPO = Path(sys.argv[2])

CLUSTERS = [
    {
        "id": "C01", "slug": "planet-earth",
        "name": {"en": "Planet Earth", "es": "Planeta Tierra"},
        "description": {
            "en": "The system that sustains us: climate, water, food, air and the life around us.",
            "es": "El sistema que nos sostiene: clima, agua, alimento, aire y la vida que nos rodea.",
        },
        "color": {"day": "#00C46A", "night": "#2BFF88"},
        "megatrends": ["MT01", "MT03", "MT04", "MT05", "MT06"],
    },
    {
        "id": "C02", "slug": "demography",
        "name": {"en": "Demography", "es": "Demografía"},
        "description": {
            "en": "How many we are, how long we live, where we live and how we move.",
            "es": "Cuántos somos, cuánto vivimos, dónde vivimos y cómo nos movemos.",
        },
        "color": {"day": "#FF1F8E", "night": "#FF3EA5"},
        "megatrends": ["MT07", "MT08", "MT09", "MT10", "MT11"],
    },
    {
        "id": "C03", "slug": "society",
        "name": {"en": "Society", "es": "Sociedad"},
        "description": {
            "en": "How we learn, work, consume and live together.",
            "es": "Cómo aprendemos, trabajamos, consumimos y convivimos.",
        },
        "color": {"day": "#FFB800", "night": "#FFE14D"},
        "megatrends": ["MT12", "MT13", "MT14", "MT15", "MT16"],
    },
    {
        "id": "C04", "slug": "technology",
        "name": {"en": "Technology", "es": "Tecnología"},
        "description": {
            "en": "The tools that expand what we can do, from clean energy to AI, and what can be done to us.",
            "es": "Las herramientas que amplían lo que podemos hacer, de la energía limpia a la IA, y lo que se puede hacer con nosotros.",
        },
        "color": {"day": "#1F6BFF", "night": "#4D9BFF"},
        "megatrends": ["MT02", "MT17", "MT18", "MT19", "MT20"],
    },
    {
        "id": "C05", "slug": "economy",
        "name": {"en": "Economy", "es": "Economía"},
        "description": {
            "en": "Who produces, who gains and how fragile the system is.",
            "es": "Quién produce, quién gana y qué tan frágil es el sistema.",
        },
        "color": {"day": "#00B8D4", "night": "#00F0FF"},
        "megatrends": ["MT21", "MT22", "MT23", "MT24", "MT25"],
    },
    {
        "id": "C06", "slug": "politics",
        "name": {"en": "Politics", "es": "Política"},
        "description": {
            "en": "Who decides, how we cooperate and how we fight.",
            "es": "Quién decide, cómo se coopera y cómo se pelea.",
        },
        "color": {"day": "#FF5A00", "night": "#FF7A2E"},
        "megatrends": ["MT26", "MT27", "MT28", "MT29", "MT30"],
    },
]
CLUSTER_OF = {mt: c["id"] for c in CLUSTERS for mt in c["megatrends"]}

FIELDS_ES = {
    "Pregunta de la carta": "question", "La imagen": "image", "Párrafo destacado": "highlight",
    "Definición": "definition", "Indicador": "indicator", "Contexto": "context",
    "Por qué importa": "why_it_matters", "Qué mide": "what_it_measures",
    "Cómo leerlo": "how_to_read", "Limitación": "limitation", "Situación": "situation",
    "Acelera": "accelerators", "Frena": "brakes", "Preguntas abiertas": "open_questions",
    "Cambios respecto al sitio publicado": "editorial_notes",
}
FIELDS_EN = {
    "Card question": "question", "The image": "image", "Highlight": "highlight",
    "Definition": "definition", "Indicator": "indicator", "Context": "context",
    "Why it matters": "why_it_matters", "What it measures": "what_it_measures",
    "How to read it": "how_to_read", "Limitation": "limitation", "Situation": "situation",
    "Accelerators": "accelerators", "Brakes": "brakes", "Open questions": "open_questions",
}
LISTS = {"accelerators", "brakes", "open_questions", "editorial_notes"}


def clean(s):
    s = s.replace("\\", "").strip()
    s = re.sub(r"\*\*(.+?)\*\*", r"\1", s)
    return s


def parse_cards(text, fields):
    cards = {}
    for block in re.split(r"\n(?=## )", text):
        m = re.match(r"## \**(MT\d\d) · (.+?)\**\s*\n", block)
        if not m:
            continue
        mt, name = m.group(1), clean(m.group(2))
        card = {"name": name}
        cur = None
        for line in block.split("\n")[1:]:
            fm = re.match(r"\*\*(.+?):\*\*\s*(.*)", line.strip())
            if fm and fm.group(1) in fields:
                cur = fields[fm.group(1)]
                val = clean(fm.group(2))
                card[cur] = [] if cur in LISTS else val
                continue
            lm = re.match(r"\s*[-*]\s+(.*)", line)
            if lm and cur in LISTS:
                card[cur].append(clean(lm.group(1)))
            elif line.strip() and cur and cur not in LISTS:
                card[cur] += " " + clean(line)
        cards[mt] = card
    return cards


def split_indicator(s):
    if " — " in s:
        name, src = s.split(" — ", 1)
        return {"name": name.strip(), "source": src.strip()}
    return {"name": s.strip(), "source": ""}


ROLE = {"Dato": "data", "Medición": "measurement", "Debate": "debate", "Escenario": "scenario"}
REF_RE = re.compile(
    r"^\d+\.\s+\[(?P<role>\w+)\]\s+(?P<author>.+?)\s\((?P<year>\d{4})\)\.\s+(?P<rest>.+)$"
)


def parse_ref(line):
    line = line.replace("\\[", "[").replace("\\]", "]").replace("\\~", "~").replace("\\!", "!")
    m = REF_RE.match(line.strip())
    if not m:
        return None
    rest = m.group("rest")
    um = re.search(r"<(https?://[^>]+)>", rest)
    url = um.group(1) if um else ""
    finding = rest[um.end():].strip() if um else ""
    head = rest[: um.start()].strip() if um else rest
    jm = re.search(r"\*(.+?)\*\.\s*$", head)
    journal = jm.group(1).strip() if jm else ""
    title = head[: jm.start()].strip() if jm else head
    title = title.rstrip(".").strip()
    doi = ""
    dm = re.search(r"doi\.org/(.+)$", url)
    if dm:
        doi = dm.group(1)
    ref = {
        "role": ROLE.get(m.group("role"), m.group("role").lower()),
        "author": m.group("author").strip(),
        "year": int(m.group("year")),
        "title": title,
    }
    if journal:
        ref["venue"] = journal
    if doi:
        ref["doi"] = doi
    ref["url"] = url
    ref["finding_es"] = finding
    ref["verified"] = False
    return ref


def parse_sources(path):
    text = path.read_text()
    header = text.split("\n## ")[0]
    um = re.search(r"\[(.+?)\]\((https://app\.undermind\.ai[^)]+)\)", header)
    undermind = um.group(2) if um else ""
    out = {}
    updates = []
    for block in re.split(r"\n(?=## )", text)[1:]:
        m = re.match(r"## \**(MT\d\d) · (.+?)\**\s*\n", block)
        mt = m.group(1)
        d = {"undermind": undermind, "atlas_data": [], "references": [], "updates": []}
        im = re.search(r"\*\*Indicador del marco:\*\*\s*(.+)", block)
        d["framework_indicator_2026_12_18"] = clean(im.group(1)) if im else ""
        nm = re.search(r"\*\*Qué no mide este dato:\*\*\s*(.+)", block)
        d["not_measured_es"] = clean(nm.group(1)) if nm else ""
        dm = re.search(r"\*\*Datos en el Atlas:\*\*(.+?)\*\*Qué no mide", block, re.S)
        if dm:
            for line in dm.group(1).split("\n"):
                lm = re.match(r"\s*-\s+(.*)", line)
                if lm:
                    d["atlas_data"].append(clean(lm.group(1)))
        ev = block.split("**Evidencia:**", 1)[1] if "**Evidencia:**" in block else ""
        in_updates = False
        for line in ev.split("\n"):
            s = line.strip()
            if not s:
                continue
            if "Actualización 18 dic" in s:
                in_updates = True
                continue
            if in_updates:
                body = re.sub(r"^\d+\.\s*", "", s).strip()
                if not body:
                    continue
                if body.startswith("http"):
                    if updates:
                        updates[-1]["url"] = body
                else:
                    um2 = re.match(r"(MT\d\d)\s", body)
                    updates.append({"mt": um2.group(1) if um2 else mt,
                                    "date": "2026-12-18", "text_es": clean(body), "url": ""})
                continue
            ref = parse_ref(s)
            if ref:
                d["references"].append(ref)
        out[mt] = d
    for u in updates:
        mt = u.pop("mt")
        out.setdefault(mt, {"references": [], "atlas_data": [], "updates": []})
        out[mt]["updates"].append(u)
    return out


def main():
    text = (RAW / "textos_v2.md").read_text()
    es_part, en_part = text.split("# **Part 2 · English**")
    es = parse_cards(es_part, FIELDS_ES)
    en = parse_cards(en_part, FIELDS_EN)
    sources = {}
    for i in range(1, 7):
        sources.update(parse_sources(RAW / f"fuentes_C0{i}.md"))

    data = REPO / "data"
    (data / "megatrends").mkdir(parents=True, exist_ok=True)
    (data / "sources").mkdir(parents=True, exist_ok=True)

    with open(data / "clusters.yaml", "w") as f:
        yaml.safe_dump({"framework": "DESTEP", "clusters": CLUSTERS}, f,
                       allow_unicode=True, sort_keys=False, width=100)

    for mt in sorted(es):
        c = CLUSTER_OF[mt]
        order = next(cl["megatrends"].index(mt) + 1 for cl in CLUSTERS if cl["id"] == c)
        card = {"id": mt, "cluster": c, "order_in_cluster": order,
                "status": "approved", "approved": "2026-12-19",
                "name": {"en": en[mt]["name"], "es": es[mt]["name"]}}
        for key in ["question", "image", "highlight", "definition"]:
            card[key] = {"en": en[mt].get(key, ""), "es": es[mt].get(key, "")}
        card["indicator"] = {"en": split_indicator(en[mt]["indicator"]),
                             "es": split_indicator(es[mt]["indicator"])}
        for key in ["context", "why_it_matters", "what_it_measures", "how_to_read",
                    "limitation", "situation", "accelerators", "brakes", "open_questions"]:
            card[key] = {"en": en[mt].get(key, ""), "es": es[mt].get(key, "")}
        card["editorial_notes_es"] = es[mt].get("editorial_notes", [])
        with open(data / "megatrends" / f"{mt}.yaml", "w") as f:
            yaml.safe_dump(card, f, allow_unicode=True, sort_keys=False, width=100)

        s = sources.get(mt, {})
        src = {"id": mt, "cluster": c, "undermind_search": s.get("undermind", ""),
               "framework_indicator_2026_12_18": s.get("framework_indicator_2026_12_18", ""),
               "atlas_data_es": s.get("atlas_data", []),
               "not_measured_es": s.get("not_measured_es", ""),
               "updates": s.get("updates", []),
               "references": s.get("references", [])}
        with open(data / "sources" / f"{mt}.yaml", "w") as f:
            yaml.safe_dump(src, f, allow_unicode=True, sort_keys=False, width=100)

    n = sum(len(s.get("references", [])) for s in sources.values())
    print(f"{len(es)} ES, {len(en)} EN, {n} referencias")


if __name__ == "__main__":
    main()

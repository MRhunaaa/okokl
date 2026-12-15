"""Is a new episode really new?   python novelty.py brief.json [--add]
Compares a brief with every published film in catalog.json. Word matching only: a PASS still needs a look at the pictures."""
import json, re, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parent
STOP = set("a an the of in on at to for and or with his her their is are who that this it from by as into dan yang di ke dari dengan untuk ini itu man woman kid boy girl big small old young one two".split())
words = lambda s: {w[:-1] if len(w) > 3 and w.endswith("s") and not w.endswith("ss") else w for w in re.findall(r"[a-z0-9]+", s.lower())} - STOP
def near(a, b, share):  # shared words as a part of the shorter text
    A, B = words(a), words(b); return bool(A and B) and len(A & B) / min(len(A), len(B)) >= share
def compare(brief, film):
    hit = []
    for c in brief["characters"]:
        for o in film["characters"]:
            if c["name"].strip().lower() == o["name"].strip().lower(): hit.append(f"character name '{c['name']}'")
            if near(c["look"], o["look"], .5): hit.append(f"character look: '{c['look']}' ~ '{o['look']}'")
    for key, share in (("places", .5), ("props", .75), ("gags", .5)):
        hit += [f"{key}: '{a}' ~ '{b}'" for a in brief[key] for b in film[key] if near(a, b, share)]
    for key, share in (("theme", .5), ("premise", .5)):
        if near(brief[key], film[key], share): hit.append(f"{key}: '{brief[key]}' ~ '{film[key]}'")
    return hit
def validate(b):
    for k in ("title", "theme", "premise"):
        if not str(b.get(k, "")).strip(): raise SystemExit(f"FAIL  brief needs '{k}'")
    for k in ("characters", "places", "props", "gags"):
        if not b.get(k): raise SystemExit(f"FAIL  brief needs at least one entry in '{k}'")
def main(path, add=False):
    brief = json.loads(Path(path).read_text(encoding="utf8")); validate(brief)
    cat = json.loads((ROOT / "catalog.json").read_text(encoding="utf8")); bad = 0
    for film in cat:
        for h in compare(brief, film): bad += 1; print(f"SAME AS '{film['title']}'  {h}")
    if bad: print(f"FAIL  {bad} overlap(s). Change them before drawing anything."); return 1
    print(f"PASS  no word overlap with {len(cat)} films. Now compare the pictures by eye.")
    if add: cat.append(brief); (ROOT / "catalog.json").write_text(json.dumps(cat, indent=1, ensure_ascii=False) + "\n", encoding="utf8"); print("added to catalog.json")
    return 0
if __name__ == "__main__":
    if len(sys.argv) < 2: raise SystemExit(__doc__)
    raise SystemExit(main(sys.argv[1], "--add" in sys.argv))

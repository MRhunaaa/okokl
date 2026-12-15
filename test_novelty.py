"""python -m unittest test_novelty -v"""
import json, unittest
from pathlib import Path
import novelty
ROOT = Path(__file__).resolve().parent
CAT = json.loads((ROOT / "catalog.json").read_text(encoding="utf8"))
class Novelty(unittest.TestCase):
    def test_example_passes(self): self.assertEqual(novelty.main(ROOT / "brief.example.json"), 0)
    def test_every_old_film_is_rejected(self):
        for old in CAT: novelty.validate(old); self.assertTrue(novelty.compare(old, old))
    def test_reused_pieces_are_caught(self):
        new = json.loads((ROOT / "brief.example.json").read_text(encoding="utf8")); dad = CAT[-1]
        for key, value in (("places", "a returns counter in a store"), ("gags", "he is grilling the couch")):
            b = json.loads(json.dumps(new)); b[key].append(value); self.assertTrue(novelty.compare(b, dad), value)
        for c in ({"name": "max", "look": "robot"}, {"name": "Leo", "look": "freckles, red spiky hair, green overalls"}):
            b = json.loads(json.dumps(new)); b["characters"].append(c); self.assertTrue(novelty.compare(b, dad), c)
if __name__ == "__main__": unittest.main()

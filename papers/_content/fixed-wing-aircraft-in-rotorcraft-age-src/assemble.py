"""
TOOL:    assemble.py
FAMILY:  technical-papers / fixed-wing-aircraft-in-rotorcraft-age
VERSION: 1.0.0
DATE:    2026-12-08
CHAT:    Technical paper on the relevance of fixed-wing aircraft in the age of rotorcraft
CHANGES: 1.0.0 - join p1/p2/p3, turn {r:key} citations into IEEE numbers in order of first citation,
                 write the reference list from refs.txt into paper.md
"""
__version__ = "1.0.0"
import re
from pathlib import Path

SRC = Path(__file__).resolve().parent
txt = "".join((SRC / f).read_text() for f in ("p1.md", "p2.md", "p3.md"))
refs = dict(ln.split("|", 1) for ln in (SRC / "refs.txt").read_text().splitlines() if ln.strip())
order = []
for k in re.findall(r"\{r:([a-z0-9_]+)\}", txt):
    if k not in order:
        order.append(k)
missing = [k for k in order if k not in refs]
unused = [k for k in refs if k not in order]
assert not missing, missing
assert not unused, unused
num = {k: i + 1 for i, k in enumerate(order)}
txt = re.sub(r"\{r:([a-z0-9_]+)\}", lambda m: f"[{num[m.group(1)]}]", txt)
reflist = "\n\n".join(f"[{num[k]}] {refs[k]}" for k in order)
txt = txt.replace("REFLIST", reflist)
(SRC / "paper.md").write_text(txt)
print("refs", len(order), "equations", len(re.findall(r"\\tag\{", txt)))

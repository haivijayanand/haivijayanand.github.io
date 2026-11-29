"""
TOOL:    assemble.py
FAMILY:  technical-papers / aircraft-accessory-gearboxes
VERSION: 1.0.0
DATE:    2026-11-29
CHAT:    Technical paper on aircraft mounted accessory gearboxes - aspects and arrangements
CHANGES: 1.0.0 - join p1b/p2b/p3, renumber equation tags and references (IEEE order of first citation)
"""
__version__ = "1.0.0"
import re
txt = open('p1b.md').read() + open('p2b.md').read() + open('p3b.md').read()
refs = {}
for ln in open('refs_old.txt'):
    m = re.match(r'\[(\d+)\] (.*)', ln.strip()); refs[int(m.group(1))] = m.group(2)
front, body = txt.split('\n---\n', 1)
n = [0]
def tag(m):
    n[0] += 1; return f'\\tag{{{n[0]}}}'
body = re.sub(r'\\tag\{\d+\}', tag, body)
# expand ranges [a]–[b] into explicit lists of old numbers
def expand(m):
    a, b = int(m.group(1)), int(m.group(2))
    return ', '.join(f'[{k}]' for k in sorted(refs) if a <= k <= b)
body = re.sub(r'\[(\d+)\]–\[(\d+)\]', expand, body)
order = []
for m in re.finditer(r'\[(\d+)\]', body):
    k = int(m.group(1))
    if k not in order: order.append(k)
assert all(k in refs for k in order), [k for k in order if k not in refs]
assert all(k in order for k in refs), [k for k in refs if k not in order]
new = {o: i + 1 for i, o in enumerate(order)}
body = re.sub(r'\[(\d+)\]', lambda m: f'[{new[int(m.group(1))]}]', body)
# collapse runs of 3+ consecutive citations into ranges, sort within groups
def collapse(m):
    nums = sorted(int(x) for x in re.findall(r'\d+', m.group(0)))
    out, i = [], 0
    while i < len(nums):
        j = i
        while j + 1 < len(nums) and nums[j + 1] == nums[j] + 1: j += 1
        out.append(f'[{nums[i]}]–[{nums[j]}]' if j - i >= 2 else ', '.join(f'[{x}]' for x in nums[i:j + 1]))
        i = j + 1
    return ', '.join(out)
body = re.sub(r'\[\d+\](?:, \[\d+\])+', collapse, body)
reflist = '\n\n# References {.unnumbered}\n\n::: {.refs}\n' + '\n\n'.join(
    f'[{new[o]}] {refs[o]}' for o in order) + '\n:::\n'
open('paper.md', 'w').write(front + '\n---\n' + body + reflist)
print('equations', n[0], 'refs', len(order))

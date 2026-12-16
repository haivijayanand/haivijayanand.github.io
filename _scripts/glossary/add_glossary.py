#!/usr/bin/env python3
"""
TOOL:    add_glossary.py
FAMILY:  CBSE_REVISION
VERSION: 1.0.0
DATE:    2026-12-16
CHAT:    Glossary pages for the school lessons
CHANGES: 1.0.0 - installs the glossary (engine, word lists, tab, home and hub links, offline zips) in every class kit; safe to run again
Run from the site root:  python3 _scripts/glossary/add_glossary.py
Word lists: _scripts/glossary/words/*.txt   (@classN/subject, then  chapter| Word : meaning | Word : meaning)
"""
import glob, html, json, os, re, shutil, sys, zipfile
__version__ = '1.0.0'
HERE = os.path.dirname(os.path.abspath(__file__)); DATE = '2026-12-16'; CHAT = 'Glossary pages for the school lessons'

def words():
    W = {}; kit = None
    for f in sorted(glob.glob(f'{HERE}/words/*.txt')):
        for line in open(f, encoding='utf-8'):
            line = line.strip()
            if not line: continue
            if line[0] == '@': kit = line[1:]; assert kit not in W, kit; W[kit] = {}; continue
            no, rest = line.split('|', 1); L = []
            for p in rest.split(' | '):
                t, sep, d = p.strip().partition(' : '); assert sep and d, (kit, no, p)
                L.append([html.escape(t.strip(), False), html.escape(d.strip(), False)])
            assert int(no) not in W[kit], (kit, no); W[kit][int(no)] = L
    return W

def sub1(s, a, b, f):
    assert s.count(a) == 1, (f, s.count(a), a[:70]); return s.replace(a, b)

def core(src):
    s = src; f = 'core.js'
    s = re.sub(r'VERSION: 2\.3\.0\nDATE:    \S+', f'VERSION: 2.4.0\nDATE:    {DATE}', s, count=1)
    s = sub1(s, 'CHANGES: 2.3.0 -', 'CHANGES: 2.4.0 - Glossary: sixth chapter tab, whole-book A-Z page, clickable key words in Revise (assets/glossary.js); chapter list starts closed on phones; one engine file for every kit again\n         2.3.0 -', f)
    s = sub1(s, "G9.version = '2.3.0'", "G9.version = '2.4.0'", f)
    s = sub1(s, "['teach', 'Teach']];", "['teach', 'Teach'], ['glossary', 'Glossary']];", f)
    s = sub1(s, '<kbd>1</kbd>–<kbd>5</kbd></td><td>Revise · Explore · Practice · Check · Teach</td>', '<kbd>1</kbd>–<kbd>6</kbd></td><td>Revise · Explore · Practice · Check · Teach · Glossary</td>', f)
    s = sub1(s, '<a href="formulas.html#all" target="_blank"><span class="n">${CFG.sheetIcon}</span>${CFG.sheetName}</a>`;', '<a href="formulas.html#all" target="_blank"><span class="n">${CFG.sheetIcon}</span>${CFG.sheetName}</a>\n      <a href="#/glossary" data-k="glossary"><span class="n">🔤</span>${G9.glossName()} (A–Z)</a>`;', f)
    s = sub1(s, "else if (r.view === 'sheets') renderSheetsPage(v); else renderHome(v);", "else if (r.view === 'sheets') renderSheetsPage(v); else if (r.view === 'glossary') G9.glossPage(v); else renderHome(v);", f)
    s = sub1(s, "r.view === 'sheets' ? 'Worksheet maker' : 'Home'", "r.view === 'sheets' ? 'Worksheet maker' : r.view === 'glossary' ? 'Glossary A–Z' : 'Home'", f)
    s = sub1(s, 'Every chapter has five tabs:', 'Every chapter has six tabs:', f)
    s = sub1(s, '<b>Teach</b> (lesson plan + slides).</div>', '<b>Teach</b> (lesson plan + slides) · <b>Glossary</b> (click a key word for its meaning).</div>', f)
    s = sub1(s, '${CFG.sheetIcon} ${CFG.sheetName} — all ${G9.chapters.length} chapters</a></p>', '${CFG.sheetIcon} ${CFG.sheetName} — all ${G9.chapters.length} chapters</a> <a class="btn" style="text-decoration:none" href="#/glossary">🔤 ${G9.glossName()} — all key words</a></p>', f)
    s = sub1(s, 'teach: renderTeach })', 'teach: renderTeach, glossary: G9.glossTab })', f)
    s = sub1(s, '<tr><td><b>${t[0]}</b></td><td>${t[1]}</td></tr>`).join(\'\')}</table></div>`;\n    if (R.traps)', '<tr><td data-gt><b>${t[0]}</b></td><td>${t[1]}</td></tr>`).join(\'\')}</table><p><a href="#/ch/${c.no}/glossary">All key words of this chapter →</a></p></div>`;\n    if (R.traps)', f)
    s = sub1(s, "    html += `</div></div>`;\n    el.innerHTML = html;\n  }\n\n  function renderExplore", "    html += `</div></div>`;\n    el.innerHTML = html; G9.glossLink(c, el);\n  }\n\n  function renderExplore", f)
    s = sub1(s, "    const r = parseHash(); const v = $('#view'); stopActive();", "    const r = parseHash(); const v = $('#view'); stopActive();\n    if (window.innerWidth < 800) document.body.classList.add('noside'); // phones: page first, chapter list from the menu button", f)
    s = sub1(s, '/^[1-5]$/.test(k)', '/^[1-6]$/.test(k)', f)
    return s

def hum(s):
    if 'words: s.words' in s: return s
    v = re.search(r'VERSION: (\d+)\.(\d+)\.(\d+)', s); nv = f'{v[1]}.{int(v[2])+1}.0'
    s = s.replace(v[0], f'VERSION: {nv}', 1); s = re.sub(r'DATE:    \S+', f'DATE:    {DATE}', s, count=1)
    s = s.replace('CHANGES: ', f'CHANGES: {nv} - keeps the word meanings (words) for the Glossary tab\n         ', 1)
    return sub1(s, 'terms: s.terms || (s.words || null),', 'terms: s.terms || (s.words || null), words: s.words || null,', 'hum.js')

def bump(s, note, f):
    v = re.search(r'(VERSION:\s+)(\d+)\.(\d+)\.(\d+)', s); nv = f'{v[2]}.{int(v[3])+1}.0'
    s = s.replace(v[0], v[1] + nv, 1); s = re.sub(r'(DATE:\s+)\d{4}-\d\d-\d\d', r'\g<1>' + DATE, s, count=1)
    return re.sub(r'CHANGES: ', f'CHANGES: {nv} - {note}\n         ', s, count=1)

def hubs(kits):
    for f in sorted(glob.glob('class*/index.html')):
        t = open(f, encoding='utf-8').read(); c = f.split('/')[0]
        if 'id="glossaries"' in t: continue
        links = []
        for url in dict.fromkeys(re.findall(r'class="course" href="(/class\d+/[a-z-]+/)"', t)):
            if url.strip('/') not in kits: continue
            n = {'evs': 'EVS'}.get(url.split('/')[2]) or url.split('/')[2].replace('-', ' ').title()
            links.append(f'<a class="tb" style="background:var(--card);color:var(--hd);border-color:var(--rule);font-size:16px;padding:9px 16px" href="{url}#/glossary">{n}</a>')
        assert links, f
        sec = f'  <div class="sem" id="glossaries"><h2>Glossary</h2><span>key words of every chapter, A–Z</span></div>\n  <p class="note" style="margin:0 0 8px">Click a word to open its meaning. Each chapter also has its own Glossary tab.</p>\n  <div style="display:flex;flex-wrap:wrap;gap:10px">{"".join(links)}</div>\n\n'
        m = re.search(r'[ \t]*<div class="sem"[^>]*><h2>Downloads', t); assert m, f
        t = t[:m.start()] + sec + t[m.start():]
        t = re.sub(r'in five tabs: ([^<]*?) and a lesson plan with slides\.', r'in six tabs: \1, a lesson plan with slides and a clickable glossary.', t)
        t = t.replace('Practice · Check · Teach<', 'Practice · Check · Teach · Glossary<')
        t = t.replace('<span class="kbd">1</span>–<span class="kbd">5</span>', '<span class="kbd">1</span>–<span class="kbd">6</span>')
        open(f, 'w', encoding='utf-8').write(bump(t, 'Glossary links for every subject (key words of every chapter)', f))

def zips(kits):
    """refresh the offline zips: same names, same folder inside, slides untouched"""
    done = 0
    for z in sorted(glob.glob('class*/downloads/*.zip')):
        src = zipfile.ZipFile(z); top = src.namelist()[0].split('/')[0]; c, sub = top.split('_', 1)
        k = f'{c}/{sub}' if f'{c}/{sub}' in kits else f'{c}/evs'; assert k in kits, z
        new = {os.path.relpath(p, k): open(p, 'rb').read() for p in glob.glob(k + '/**/*', recursive=True) if os.path.isfile(p) and '/ppt/' not in p}
        old = {n[len(top) + 1:]: src.read(n) for n in src.namelist() if not n.endswith('/')}
        files = {**old, **new}
        if files == old: continue
        src.close()
        with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as o:
            for n in sorted(files): o.writestr(f'{top}/{n}', files[n])
        done += 1
    print(done, 'zips refreshed')

def main():
    W = words(); base = None; kits = sorted(os.path.dirname(os.path.dirname(p)) for p in glob.glob('class*/*/assets/core.js'))
    for k in kits:
        t = open(f'{k}/assets/core.js', encoding='utf-8').read()
        if re.search(r"G9.version = '2\.3\.0'", t): base = core(t); break
        if "G9.version = '2.4.0'" in t: base = t; break
    assert base; assert set(W) <= set(kits), set(W) - set(kits)
    for k in kits:
        rd = lambda p: open(f'{k}/{p}', encoding='utf-8').read()
        def wr(p, s): open(f'{k}/{p}', 'w', encoding='utf-8').write(s)
        wr('assets/core.js', base); shutil.copyfile(f'{HERE}/glossary.js', f'{k}/assets/glossary.js')
        if os.path.exists(f'{k}/assets/hum.js'): wr('assets/hum.js', hum(rd('assets/hum.js')))
        data = W.get(k); slug = k.replace('/', '_').replace('-', '_')
        if data:
            wr('chapters/glossary.js', f"/*\nTOOL:    {slug}_glossary\nFAMILY:  CBSE_REVISION / {k}\nVERSION: 1.0.0\nDATE:    {DATE}\nCHAT:    {CHAT}\nCHANGES: 1.0.0 - extra key words for {len(data)} chapters (added to the key terms already in each chapter)\n*/\nwindow.G9_GLOSSARY = {{\n" + ',\n'.join(f'{n}: ' + json.dumps(L, ensure_ascii=False) for n, L in sorted(data.items())) + '\n};\n')
        i = rd('index.html')
        if 'assets/glossary.js' not in i:
            i = sub1(i, '<script>G9.start();</script>', ('<script src="chapters/glossary.js"></script>\n' if data else '') + '<script src="assets/glossary.js"></script>\n<script>G9.start();</script>', k)
            i = bump(i, 'Glossary tab in every chapter and whole-book A-Z glossary', k); wr('index.html', i)
        r = rd('README.txt')
        if 'Glossary' not in r:
            r = r.replace('EACH CHAPTER HAS FIVE TABS', 'EACH CHAPTER HAS SIX TABS').replace('1-5  switch tabs', '1-6  switch tabs')
            r, n = re.subn(r'(\n(\s+)5 Teach [^\n]*(?:\n\s{6,}[^\n]+)*)', r'\1\n\g<2>6 Glossary key words of the chapter; click a word for its meaning (Home has the whole-book A-Z)', r, count=1)
            if not n: r += '\nGLOSSARY\n  Tab 6 of every chapter lists its key words; click a word for its meaning. Home has the whole-book A-Z list.\n'
            r = bump(r, 'Glossary added', k) if 'VERSION' in r and 'CHANGES: ' in r else r
            wr('README.txt', r)
    hubs(kits); zips(kits)
    print(len(kits), 'kits;', sum(len(L) for d in W.values() for L in d.values()), 'extra words')
if __name__ == '__main__': main()

/*
TOOL:    cbse_glossary
FAMILY:  CBSE_REVISION / shared engine for every class
VERSION: 1.0.0
DATE:    2026-12-16
CHAT:    Glossary pages for the school lessons
CHANGES: 1.0.0 - first release: Glossary tab in every chapter, whole-book A-Z glossary page with search, key words in Revise open their meaning, print / PDF
*/
(function () {
  'use strict';
  const G9 = window.G9 = window.G9 || {};
  const strip = t => String(t).replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const keyOf = t => strip(t).toLowerCase().replace(/[“”"‘’']/g, '');
  const reEsc = t => t.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
  const coll = new Intl.Collator(['en', 'hi'], { sensitivity: 'base', numeric: true });
  const hindi = () => G9.chapters.length && /[ऀ-ॿ]/.test(G9.chapters[0].title);
  const NAME = () => hindi() ? 'शब्दार्थ · Glossary' : 'Glossary';

  /* ---------- words of the book ---------- */
  let ALL = null;
  function build() {
    if (ALL) return ALL;
    ALL = [];
    G9.chapters.forEach(c => {
      const seen = new Set(), R = c.revise || {};
      [].concat(R.terms || [], R.words || [], (window.G9_GLOSSARY || {})[c.no] || []).forEach(t => {
        const k = keyOf(t[0]); if (!k || seen.has(k)) return; seen.add(k);
        ALL.push({ t: String(t[0]), d: String(t[1]), k, c, id: ALL.length });
      });
    });
    return ALL;
  }
  const ofCh = c => build().filter(e => e.c === c).sort((a, b) => coll.compare(a.k, b.k));

  // spellings to look for in the notes: "Float / sink" -> Float, sink ; "HCF (GCD)" -> HCF
  function forms(e) {
    return strip(e.t).replace(/\([^)]*\)/g, ' ').split(/\s\/\s|,\s/).map(x => x.trim()).filter(x => x.length > 2 || /^[A-Z]{2}$/.test(x));
  }
  function reFor(list, flags) {
    if (!list.length) return null;
    const alt = list.slice().sort((a, b) => b.length - a.length).map(x => {
      const b = reEsc(x); return /[a-z]$/.test(x) && x.length > 3 ? (/y$/.test(x) ? b.slice(0, -1) + '(?:y|ies)' : b + '(?:s|es)?') : b;
    }).join('|');
    return new RegExp('(^|[^\\p{L}\\p{M}\\p{N}])(' + alt + ')(?![\\p{L}\\p{M}\\p{N}])', flags || 'iu');
  }
  const caps = e => /^[A-Z0-9]{2,5}$/.test(strip(e.t));

  /* ---------- explanation: meaning + where the chapter uses the word ---------- */
  function explain(e) {
    const R = e.c.revise || {}, re = reFor(forms(e), caps(e) ? 'u' : 'iu'); let html = `<div class="gl-d">${e.d}</div>`;
    if (re) {
      const hits = []; const box = document.createElement('div');
      (R.sections || []).forEach(s => {
        if (hits.length > 2) return;
        box.innerHTML = s.html;
        let blocks = [...box.querySelectorAll('li,p,tr')].filter(b => !b.querySelector('li,p')); if (!blocks.length) blocks = [box];
        blocks.forEach(b => { if (hits.length < 3 && re.test(b.textContent) && b.textContent.trim().length > 12) { mark(b, re); hits.push(`<div class="gl-ex"><span class="muted">${s.h}</span><br>${b.tagName === 'TR' ? [...b.children].map(x => x.innerHTML).join(' — ') : b.innerHTML}</div>`); } });
      });
      if (!hits.length && R.oneLine) {   // not in the notes: show the sentence of the one-line summary that has it
        box.innerHTML = (R.oneLine.match(/.+?(?:[.।](?=\s|$)|$)/g) || [R.oneLine]).find(x => re.test(strip(x))) || '';
        if (box.textContent.trim()) { mark(box, re); hits.push(`<div class="gl-ex">${box.innerHTML}</div>`); }
      }
      if (hits.length) html += `<div class="gl-h">In this chapter</div>${hits.join('')}`;
      const f = (R.formulas || []).filter(x => re.test(strip(x[0])) || re.test(strip(x[1]))).filter(x => strip(x[1]) !== strip(e.d)).slice(0, 3);
      if (f.length) html += `<div class="gl-h">Remember</div>${f.map(x => `<div class="gl-ex"><b>${x[0]}</b> : ${x[1]}</div>`).join('')}`;
      const tr = (R.traps || []).filter(x => re.test(strip(x))).slice(0, 1);
      if (tr.length) html += `<div class="gl-h">Take care</div><div class="gl-ex o">${tr[0]}</div>`;
    }
    const seen = new Set([e.c.no]); const also = build().filter(x => x.k === e.k && !seen.has(x.c.no) && seen.add(x.c.no));
    if (also.length) html += `<div class="gl-h">Also in</div><div>${also.map(x => `<a href="#/ch/${x.c.no}/glossary">Chapter ${x.c.no}: ${x.c.title}</a>`).join(' · ')}</div>`;
    return html;
  }
  function mark(node, re) {
    const w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT); const L = []; while (w.nextNode()) L.push(w.currentNode);
    for (const n of L) { const m = re.exec(n.data); if (!m) continue; const a = n.splitText(m.index + m[1].length); a.splitText(m[2].length); const k = document.createElement('mark'); a.replaceWith(k); k.appendChild(a); return; }
  }

  /* ---------- list of words; a click opens the meaning ---------- */
  function list(entries, box, opt) {
    box.innerHTML = ''; let letter = '';
    entries.forEach(e => {
      const L = [...strip(e.t).replace(/^[^\p{L}\p{N}]+/u, '')][0] || '#', up = /\p{L}/u.test(L) ? L.normalize('NFD')[0].toUpperCase() : '#';
      if (opt.letters && up !== letter) { letter = up; const hd = document.createElement('div'); hd.className = 'gl-l'; hd.dataset.l = up; hd.textContent = up === '#' ? '0–9' : up; box.appendChild(hd); }
      const it = document.createElement('div'); it.className = 'gl-i';
      it.innerHTML = `<button type="button" class="gl-b" aria-expanded="false"><b>${e.t}</b>${opt.ch ? `<span class="pill">Ch ${e.c.no}</span>` : ''}<span class="gl-a" aria-hidden="true">+</span></button><div class="gl-x" hidden></div>`;
      it.firstChild.onclick = () => toggle(it, it.lastChild.hidden);
      it._e = e; box.appendChild(it);
    });
    if (!entries.length) box.innerHTML = '<p class="muted">No word matches. Try a shorter spelling.</p>';
  }
  function toggle(it, on) {
    const x = it.lastChild; if (on && !x.innerHTML) x.innerHTML = explain(it._e);
    x.hidden = !on; it.classList.toggle('on', on); it.firstChild.setAttribute('aria-expanded', on); it.querySelector('.gl-a').textContent = on ? '−' : '+';
  }
  // P play, S next word, X pause - the same keys as the animations
  function player(box) {
    let i = -1, timer = null;
    const items = () => [...box.querySelectorAll('.gl-i')];
    const step = () => { const L = items(); if (!L.length) return; if (L[i]) toggle(L[i], false); i = (i + 1) % L.length; toggle(L[i], true); L[i].scrollIntoView({ block: 'center' }); };
    const pause = () => { clearInterval(timer); timer = null; };
    return { step, pause, play() { pause(); step(); timer = setInterval(step, 5000); }, reset() { pause(); i = -1; } };
  }
  function printList(title, entries, ch) {
    const pa = document.getElementById('printArea');
    pa.innerHTML = `<div class="sheet"><h2>${title}</h2><table class="t gl-p">${entries.map(e => `<tr><td><b>${e.t}</b></td><td>${e.d}</td>${ch ? `<td>Ch ${e.c.no}</td>` : ''}</tr>`).join('')}</table><p style="font-size:11px">${G9.CFG.short} · ${G9.CFG.site}</p></div>`;
    window.print();
  }
  function toolbar(el, o) {
    const r = document.createElement('div'); r.className = 'ctrl'; el.appendChild(r);
    const b = (t, f, c) => { const x = document.createElement('button'); x.className = 'btn ' + c; x.innerHTML = t; x.onclick = () => f(x); r.appendChild(x); return x; };
    b('Open all meanings', x => { const on = x.textContent[0] === 'O'; o.box.querySelectorAll('.gl-i').forEach(i => toggle(i, on)); x.textContent = on ? 'Close all meanings' : 'Open all meanings'; }, 'ghost');
    b('Next word <kbd>S</kbd>', () => { o.pl.pause(); o.pl.step(); }, '');
    b('🖨 Print / PDF', o.print, 'ghost');
    return r;
  }

  /* ---------- chapter tab ---------- */
  G9.glossTab = function (c, el) {
    const L = ofCh(c), card = document.createElement('div'); card.className = 'card';
    card.innerHTML = `<h2>${NAME()} — ${L.length} key words</h2><p class="muted" style="margin-top:0">Say the meaning first, then click the word to check. <a href="#/glossary">Whole-book glossary A–Z</a></p>`;
    el.appendChild(card); const box = document.createElement('div'); box.className = 'gl'; const pl = player(box);
    toolbar(card, { box, pl, print: () => printList(`Glossary · Chapter ${c.no}: ${c.title}`, L) });
    card.appendChild(box); list(L, box, {}); G9.S.active = pl;
  };

  /* ---------- whole-book page (#/glossary) ---------- */
  G9.glossPage = function (v) {
    const A = build().slice().sort((a, b) => coll.compare(a.k, b.k) || a.c.no - b.c.no);
    v.innerHTML = `<div class="chhead"><h1>${NAME()} A–Z</h1><span class="tag">${A.length} words · ${G9.chapters.length} chapters</span></div>
      <p class="muted">Click a word to open its meaning and see where the chapter uses it.</p><div class="card"><div class="ctrl"><label>Search <input type="text" id="glQ" size="18" placeholder="type a word"></label>
      <label>Chapter <select id="glC" style="max-width:260px"><option value="">All chapters</option>${G9.chapters.map(c => `<option value="${c.no}">${c.no}. ${strip(c.title)}</option>`).join('')}</select></label></div></div>`;
    const card = v.querySelector('.card'), q = v.querySelector('#glQ'), s = v.querySelector('#glC');
    const box = document.createElement('div'); box.className = 'gl'; const pl = player(box); let cur = A;
    const tb = toolbar(card, { box, pl, print: () => printList(`${G9.CFG.short} — Glossary`, cur, true) });
    const az = document.createElement('div'); az.className = 'gl-az'; card.append(az, box);
    const draw = () => {
      const t = keyOf(q.value), n = s.value; pl.reset(); tb.firstChild.textContent = 'Open all meanings';
      cur = A.filter(e => (!n || e.c.no === +n) && (!t || e.k.includes(t) || strip(e.d).toLowerCase().includes(t)));
      if (t) cur.sort((a, b) => (b.k.startsWith(t) - a.k.startsWith(t)) || (b.k.includes(t) - a.k.includes(t)) || coll.compare(a.k, b.k));
      list(cur, box, { letters: !t, ch: !n }); az.innerHTML = '';
      box.querySelectorAll('.gl-l').forEach(h => { const b = document.createElement('button'); b.textContent = h.textContent; b.onclick = () => h.scrollIntoView({ block: 'start' }); az.appendChild(b); });
    };
    q.oninput = draw; s.onchange = draw; draw(); G9.S.active = pl;
  };

  /* ---------- key words inside Revise open a small window ---------- */
  let pop = null, popL = [], popI = 0, back = null;
  function show() {
    const e = popL[popI];
    pop.innerHTML = `<div class="card gl-card"><div class="gl-top"><h2 id="glT">${e.t}</h2><button type="button" class="btn ghost" data-a="x" aria-label="Close">✕</button></div>${explain(e)}
      <div class="ctrl"><button type="button" class="btn ghost" data-a="p">← Previous</button><button type="button" class="btn" data-a="n">Next word →</button><a href="#/ch/${e.c.no}/glossary">All words of this chapter</a></div></div>`;
    pop.classList.add('on');
  }
  function close() { if (!pop) return; pop.classList.remove('on'); if (back && back.isConnected) back.focus(); }
  const move = d => { popI = (popI + d + popL.length) % popL.length; show(); };
  function open(e, from) {
    if (!pop) {
      pop = document.createElement('div'); pop.id = 'glPop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-labelledby', 'glT'); document.body.appendChild(pop);
      pop.onclick = ev => { const a = ev.target.closest('[data-a],a'); if (ev.target === pop || (a && (a.tagName === 'A' || a.dataset.a === 'x'))) close(); else if (a) { const k = a.dataset.a; move(k === 'n' ? 1 : -1); pop.querySelector(`[data-a="${k}"]`).focus(); } };
    }
    back = from; popL = ofCh(e.c); popI = popL.indexOf(e); show(); pop.querySelector('[data-a="x"]').focus();
  }
  document.addEventListener('keydown', ev => {
    if (!pop || !pop.classList.contains('on') || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const k = ev.key.toLowerCase();
    if (k === 'escape' || k === 'x') close(); else if (k === 's' || k === 'arrowright') move(1); else if (k === 'arrowleft') move(-1);
    else if (k === 'tab') { const F = [...pop.querySelectorAll('button,a')], i = F.indexOf(document.activeElement); F[(i + (ev.shiftKey ? -1 : 1) + F.length) % F.length].focus(); }
    else if (k === 'enter' || k === ' ' || k === 'f') return;
    ev.preventDefault(); ev.stopImmediatePropagation();
  }, true);
  window.addEventListener('hashchange', close);

  G9.glossLink = function (c, el) {
    const L = ofCh(c); if (!L.length) return;
    el.querySelectorAll('[data-gt]').forEach(td => { const k = keyOf(td.innerHTML), e = L.find(x => x.k === k); if (e) { const b = btn(e); b.innerHTML = td.innerHTML; td.replaceChildren(b); } });
    const map = []; L.forEach(e => forms(e).forEach(f => map.push([f, e])));
    const re = reFor(map.map(m => m[0]), 'giu'); if (!re) return;
    const res = L.map(e => [e, reFor(forms(e), caps(e) ? 'u' : 'iu')]);
    el.querySelectorAll('.card,.box').forEach(card => {
      if (card.parentElement.closest('.card,.box') && !card.matches('.card')) return;
      const done = new Set(), w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT), T = [];
      while (w.nextNode()) if (!w.currentNode.parentElement.closest('button,a,h2,h3,.fr,.fx,.fn,svg,sup,sub')) T.push(w.currentNode);
      T.forEach(n => {
        const txt = n.data; let m, last = 0, fr = null; re.lastIndex = 0;
        while ((m = re.exec(txt))) {
          const hit = res.find(r => { const x = r[1] && r[1].exec(m[2]); return x && x[2].length === m[2].length; });
          if (!hit || done.has(hit[0])) continue;
          done.add(hit[0]); fr = fr || document.createDocumentFragment(); const at = m.index + m[1].length;
          fr.append(txt.slice(last, at)); const b = btn(hit[0]); b.textContent = m[2]; fr.append(b); last = at + m[2].length;
        }
        if (fr) { fr.append(txt.slice(last)); n.replaceWith(fr); }
      });
    });
    function btn(e) { const b = document.createElement('button'); b.type = 'button'; b.className = 'gl-w'; b.title = 'Click for the meaning'; b.onclick = ev => { ev.stopPropagation(); open(e, b); }; return b; }
  };
  G9.glossName = NAME; G9.glossAll = build;

  const css = document.createElement('style');
  css.textContent = `
.gl{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr));gap:8px 14px;align-items:start;margin-top:10px}
.gl-l{grid-column:1/-1;font-weight:700;font-size:20px;color:var(--orange);border-bottom:2px solid var(--line);margin-top:8px;scroll-margin-top:8px}
.gl-i{border:1px solid var(--line);border-radius:10px;background:var(--bg);overflow:hidden}
.gl-i.on{border-color:var(--blue)}
.gl-b{display:flex;gap:10px;align-items:center;width:100%;min-height:46px;padding:9px 14px;border:0;background:none;color:var(--ink);text-align:left;font-size:16.5px}
.gl-b:hover b{color:var(--blue);text-decoration:underline}
.gl-b b{flex:1;overflow-wrap:anywhere}
.gl-a{font-size:22px;line-height:1;color:var(--blue);width:16px;text-align:center}
.gl-x{padding:2px 14px 14px}
.gl-d{font-size:17px;border-left:6px solid var(--blue);background:var(--blue2);border-radius:8px;padding:9px 13px}
.gl-h{font-weight:700;font-size:13.5px;color:var(--purple);margin:12px 0 4px}
.gl-ex{background:var(--panel);border:1px solid var(--line);border-radius:8px;padding:7px 11px;margin:5px 0;font-size:15.5px;overflow-x:auto}
.gl-ex.o{border-left:5px solid var(--orange)}
.gl-ex mark{background:var(--orange2);color:inherit;font-weight:700;border-radius:3px;padding:0 2px}
.gl-az{display:flex;flex-wrap:wrap;gap:5px;margin:6px 0}
.gl-az button{min-width:38px;min-height:38px;border:1px solid var(--line);border-radius:8px;background:var(--panel);color:var(--blue);font-weight:700}
.gl-w{border:0;background:none;padding:0;margin:0;font:inherit;color:inherit;text-align:inherit;display:inline;border-bottom:2px dotted var(--blue);cursor:help}
.gl-w:hover{color:var(--blue);background:var(--blue2)}
.gl-b:focus-visible,.gl-w:focus-visible,.gl-az button:focus-visible{outline:3px solid var(--orange);outline-offset:-1px}
#glPop{position:fixed;inset:0;z-index:45;background:rgba(0,0,0,.45);display:none;align-items:center;justify-content:center;padding:14px}
#glPop.on{display:flex}
.gl-card{width:min(680px,100%);max-height:86vh;overflow-y:auto;margin:0}
.gl-top{display:flex;gap:12px;align-items:flex-start;justify-content:space-between}
.gl-top h2{margin:4px 0 12px;font-size:25px}
.gl-p td{font-size:13px;color:#000;border-color:#999}
.gl-p td:nth-child(3){white-space:nowrap}
body.dark .btn:not(.ghost){color:#0b1020}
@media(max-width:600px){#glPop{align-items:flex-end;padding:0}.gl-card{border-radius:16px 16px 0 0;max-height:80vh}}
@media(max-width:800px){#top{overflow-x:auto}#top>*{flex-shrink:0}#top .crumb{display:none}#main{padding:14px 14px 50px;min-width:0}}
@media print{#glPop{display:none!important}.sheet .gl-p tr{break-inside:avoid}}`;
  document.head.appendChild(css);
})();

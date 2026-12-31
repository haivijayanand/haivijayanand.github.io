/*
TOOL:    autocad/assets/ac.js — shared engine of the 28-Day AutoCAD Course: page shell, progress, quiz, keyboard keys and the labs other than the drawing board (see board.js)
FAMILY:  autocad
VERSION: 1.0.0
DATE:    2026-12-31
CHAT:    AutoCAD tutorial for GitHub
CHANGES: 1.0.0 - first version: page shell taken from creo/assets/cr.js 1.0.0; new labs: AutoCAD window map, window / crossing selection, layer manager, hatch, text codes, dimension style, blocks, area, title block, viewport scale, annotation scale, plot, drawing compare, script and AutoLISP generator
STATUS:  working
*/
(function () {
'use strict';
const SW = window.SW = window.SW || {};
SW.version = '1.0.0';
const ND = () => (window.SW_DAYS ? SW_DAYS.length : 28);
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const store = {
  get(k, d) { try { const v = localStorage.getItem('ac28:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ac28:' + k, JSON.stringify(v)); } catch (e) { } }
};
SW.store = store;
const fmt = (x, d) => { d = d === undefined ? 2 : d; return Number.isFinite(x) ? (+x.toFixed(d)).toLocaleString('en-IN', { maximumFractionDigits: d }) : '—'; };
const PI = Math.PI, rad = a => a * PI / 180, deg = a => a * 180 / PI;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------------- page shell ---------------- */
const DAY = document.body.dataset.day ? +document.body.dataset.day : 0;
function doneMap() { return store.get('done', {}); }
function setTheme(t) { document.documentElement.dataset.theme = t; store.set('theme', t); SW.redraw && SW.redraw(); }
setTheme(store.get('theme', 'light'));
function fullscreen() { if (!document.fullscreenElement) { (document.documentElement.requestFullscreen || function () { }).call(document.documentElement); } else { document.exitFullscreen(); } }
function toggleSidebar() { document.body.classList.toggle('nosb'); store.set('nosb', document.body.classList.contains('nosb')); setTimeout(() => SW.redraw && SW.redraw(), 50); }
if (store.get('nosb', false)) document.body.classList.add('nosb');

function buildToc() {
  const toc = $('#toc'); if (!toc) return;
  const hs = $$('main section > h2');
  let h = '<b>On this page</b>';
  hs.forEach((h2, i) => { const s = h2.parentElement; if (!s.id) s.id = 's' + (i + 1); h += `<a href="#${s.id}">${esc(h2.textContent.replace(/^\d+/, '').trim())}</a>`; });
  if (window.SW_DAYS) {
    const dm = doneMap();
    h += '<b style="margin-top:16px">' + SW_DAYS.length + ' days</b><div class="days">' + SW_DAYS.map((d, i) => `<a href="${d[0]}" title="Day ${i + 1}: ${esc(d[1])}" class="${dm[i + 1] ? 'done' : ''} ${DAY === i + 1 ? 'cur' : ''}">${i + 1}</a>`).join('') + '</div>';
    h += '<p class="hint" style="font-size:12.5px;color:var(--soft);margin-top:12px">Keys: <kbd>M</kbd> contents · <kbd>F</kbd> full screen · <kbd>T</kbd> theme · <kbd>P</kbd> play · <kbd>S</kbd> step · <kbd>X</kbd> pause · <kbd>[</kbd> <kbd>]</kbd> previous / next day</p>';
  }
  toc.innerHTML = h;
  const links = $$('a[href^="#"]', toc);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); } }), { rootMargin: '-40% 0px -55% 0px' });
  hs.forEach(h2 => io.observe(h2.parentElement));
}
function doneBar() {
  $$('.donebar').forEach(b => {
    const btn = $('button', b), upd = () => { const on = !!doneMap()[DAY]; btn.classList.toggle('on', on); btn.textContent = on ? '✓ Day ' + DAY + ' completed — click to undo' : 'Mark Day ' + DAY + ' as complete'; };
    btn.onclick = () => { const m = doneMap(); if (m[DAY]) delete m[DAY]; else m[DAY] = new Date().toISOString().slice(0, 10); store.set('done', m); $$('.donebar button').forEach(() => { }); refreshAll(); };
    b._upd = upd; upd();
  });
}
function refreshAll() { $$('.donebar').forEach(b => b._upd && b._upd()); buildToc(); hub(); const p = $('.toolbar .prog'); if (p) p.textContent = Object.keys(doneMap()).length + ' / ' + ND() + ' days done'; }
function steps() {
  $$('ol.steps').forEach((ol, k) => {
    const key = 'st' + DAY + '_' + k, st = store.get(key, []);
    $$('li', ol).forEach((li, i) => {
      if (st.includes(i)) li.classList.add('done');
      li.title = 'Click to tick this step';
      li.addEventListener('click', e => { if (e.target.closest('a,button,input')) return; li.classList.toggle('done'); const s = $$('li', ol).map((l, j) => l.classList.contains('done') ? j : -1).filter(j => j >= 0); store.set(key, s); });
    });
  });
}
function hub() {
  const dm = doneMap();
  $$('.dcard[data-day]').forEach(c => c.classList.toggle('done', !!dm[c.dataset.day]));
  const n = Object.keys(dm).length, pb = $('#hubprog');
  if (pb) pb.innerHTML = `<div class="pbar"><i style="width:${n / ND() * 100}%"></i></div><p>${n} of ${ND()} days complete${n ? ' · next: <a href="' + nextDay(dm) + '">continue</a>' : ''}</p>`;
}
function nextDay(dm) { if (!window.SW_DAYS) return '#'; for (let i = 0; i < SW_DAYS.length; i++) if (!dm[i + 1]) return SW_DAYS[i][0]; return SW_DAYS[SW_DAYS.length - 1][0]; }
SW.resetProgress = () => { if (confirm('Clear all progress, ticks and quiz scores stored in this browser?')) { try { Object.keys(localStorage).filter(k => k.startsWith('ac28:')).forEach(k => localStorage.removeItem(k)); } catch (e) { } location.reload(); } };

/* ---------------- quiz ---------------- */
function quiz(host, data, key, onScore) {
  host.classList.add('quiz');
  data = data.map(q => { const ix = q.o.map((_, i) => i); for (let i = ix.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ix[i], ix[j]] = [ix[j], ix[i]]; } return Object.assign({}, q, { o: ix.map(i => q.o[i]), a: ix.indexOf(q.a) }); });
  let got = 0, ans = 0; const prev = store.get(key, null);
  host.innerHTML = data.map((q, i) => `<div class="q" data-i="${i}"><p>${i + 1}. ${q.q}</p>${q.o.map((o, j) => `<button class="o" data-j="${j}">${o}</button>`).join('')}<div class="e">${q.e || ''}</div></div>`).join('') + `<p class="score"></p>${prev !== null ? `<p class="hint">Your best score so far: ${prev} / ${data.length}</p>` : ''}<button class="btn" data-r="1">Try again</button>`;
  const sc = $('.score', host);
  host.addEventListener('click', e => {
    if (e.target.dataset.r) { const n2 = host.cloneNode(false); host.replaceWith(n2); quiz(n2, data, key, onScore); return; }
    const b = e.target.closest('.o'); if (!b) return; const qd = b.closest('.q'); if (qd.classList.contains('ans')) return;
    const q = data[+qd.dataset.i], j = +b.dataset.j; qd.classList.add('ans'); ans++;
    $$('.o', qd).forEach((x, k) => { if (k === q.a) x.classList.add('right'); });
    if (j === q.a) got++; else b.classList.add('wrong');
    sc.textContent = `Score: ${got} / ${ans}` + (ans === data.length ? (got === data.length ? ' — perfect!' : got / data.length >= 0.7 ? ' — well done.' : ' — revise the day and try again.') : '');
    if (ans === data.length) { const best = Math.max(got, store.get(key, 0) || 0); store.set(key, best); onScore && onScore(got, data.length); }
  });
}
function initQuizzes() {
  $$('.quizbox').forEach(h => { const src = $('#' + h.dataset.src); if (!src) return; quiz(h, JSON.parse(src.textContent), 'q' + DAY + (h.dataset.src === 'exam-data' ? 'x' : '')); });
}

/* ---------------- keyboard ---------------- */
SW.anims = [];
function visibleAnim() { const vh = innerHeight; return SW.anims.find(a => { const r = a.el.getBoundingClientRect(); return r.bottom > 60 && r.top < vh; }) || SW.anims[0]; }
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
  const k = e.key.toLowerCase();
  if (k === 'm') toggleSidebar();
  else if (k === 'f') fullscreen();
  else if (k === 't') setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  else if (k === 'p' || k === 's' || k === 'x') { const a = visibleAnim(); if (a) { if (k === 'p') a.play(); else if (k === 's') a.step(); else a.pause(); } }
  else if ((k === '[' || k === ']') && window.SW_DAYS && DAY) { const n = DAY + (k === ']' ? 1 : -1); if (n >= 1 && n <= SW_DAYS.length) location.href = SW_DAYS[n - 1][0]; }
});
function animCtl(host, el, tick, stepFn) {
  let on = false, last = 0;
  const loop = t => { if (!on) return; const dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t; tick(dt); requestAnimationFrame(loop); };
  const c = { el, play() { if (!on) { on = true; last = 0; requestAnimationFrame(loop); } }, pause() { on = false; }, step() { on = false; stepFn(); } };
  const d = document.createElement('span');
  d.innerHTML = '<button title="Play (P)">▶ Play <kbd>P</kbd></button> <button title="Step (S)">⏭ Step <kbd>S</kbd></button> <button title="Pause (X)">⏸ Pause <kbd>X</kbd></button>';
  const bs = $$('button', d); bs[0].onclick = () => c.play(); bs[1].onclick = () => c.step(); bs[2].onclick = () => c.pause();
  host.appendChild(d); SW.anims.push(c); return c;
}

/* ---------------- form helper ---------------- */
function form(host, defs, cb) {
  const st = { _el: {} }, wrap = document.createElement('div'); wrap.className = 'ctl';
  defs.forEach(d => {
    st[d.k] = d.v; const lab = document.createElement('label');
    if (d.t === 'range') {
      lab.innerHTML = `${d.l} <input type="range" min="${d.min}" max="${d.max}" step="${d.s || 1}" value="${d.v}"> <b class="mono"></b>`;
      const i = $('input', lab), b = $('b', lab), show = () => b.textContent = (+i.value) + (d.u ? ' ' + d.u : '');
      show(); i.oninput = () => { st[d.k] = +i.value; show(); cb && cb(d.k); }; st._el[d.k] = i; i._show = show;
    } else if (d.t === 'num') {
      lab.innerHTML = `${d.l} <input type="number" min="${d.min === undefined ? '' : d.min}" max="${d.max === undefined ? '' : d.max}" step="${d.s || 'any'}" value="${d.v}">${d.u ? ' <span class="hint">' + d.u + '</span>' : ''}`;
      const i = $('input', lab); i.oninput = () => { const v = parseFloat(i.value); if (Number.isFinite(v)) { st[d.k] = v; cb && cb(d.k); } }; st._el[d.k] = i;
    } else if (d.t === 'sel') {
      lab.innerHTML = `${d.l} <select>${d.o.map(o => Array.isArray(o) ? `<option value="${o[0]}">${o[1]}</option>` : `<option>${o}</option>`).join('')}</select>`;
      const i = $('select', lab); i.value = d.v; i.onchange = () => { st[d.k] = i.value; cb && cb(d.k); }; st._el[d.k] = i;
    } else if (d.t === 'chk') {
      lab.innerHTML = `<input type="checkbox" ${d.v ? 'checked' : ''}> ${d.l}`;
      const i = $('input', lab); i.onchange = () => { st[d.k] = i.checked; cb && cb(d.k); }; st._el[d.k] = i;
    } else if (d.t === 'seg') {
      lab.innerHTML = (d.l ? d.l + ' ' : '') + d.o.map(o => `<button type="button" data-v="${o[0]}" class="${o[0] == d.v ? 'on' : ''}">${o[1]}</button>`).join(' ');
      lab.onclick = e => { const b = e.target.closest('button'); if (!b) return; e.preventDefault(); st[d.k] = b.dataset.v; $$('button', lab).forEach(x => x.classList.toggle('on', x === b)); cb && cb(d.k); };
      st._el[d.k] = lab;
    }
    wrap.appendChild(lab);
  });
  host.appendChild(wrap); return st;
}
function div(host, cls, html) { const d = document.createElement('div'); if (cls) d.className = cls; if (html) d.innerHTML = html; host.appendChild(d); return d; }
function lab(el) { el.classList.add('lab'); return el; }

SW.redraw = () => { };

/* ---------------- SVG helpers ---------------- */
function arrow(x, y, a, s) { s = s || 9; const p = (dx, dy) => [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)]; const q = [p(0, 0), p(-s, -s / 2.6), p(-s, s / 2.6)]; return `<polygon class="fi" points="${q.map(v => v.join(',')).join(' ')}"/>`; }
function dimL(x1, y1, x2, y2, txt, cls) { const a = Math.atan2(y2 - y1, x2 - x1); const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return `<line class="d" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>${arrow(x2, y2, a)}${arrow(x1, y1, a + PI)}<text x="${mx}" y="${my - 6}" text-anchor="middle" class="${cls || ''}">${txt}</text>`; }
const HATCH = '<defs><pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" style="fill:var(--code)"/><line x1="0" y1="0" x2="0" y2="8" style="stroke:var(--soft);stroke-width:1.4"/></pattern></defs>';
const pts = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

/* ================= LABS ================= */
const W = SW.W = {};

/* flash cards */
W.flash = el => {
  lab(el); const data = JSON.parse($('#' + el.dataset.src).textContent);
  const g = div(el, 'flash', data.map(c => `<div><b>${c[0]}</b><span>${c[1]}</span></div>`).join(''));
  div(el, 'hint', 'Click a card to reveal what it does. Say the answer aloud before you click.');
  g.onclick = e => { const d = e.target.closest('.flash>div'); if (d) d.classList.toggle('flip'); };
};


/* ================= AUTOCAD LABS ================= */
const today = () => new Date().toISOString().slice(0, 10);
const jsonOf = el => JSON.parse($('#' + el.dataset.src).textContent);
/* the practice drawing board */
W.board = el => { const d = jsonOf(el); SW.Board(el, d.tasks, d); };

/* Day 1: window map */
W.uimap = el => {
  lab(el); const g = div(el, 'acmap'), out = div(el, 'out'); out.style.whiteSpace = 'normal';
  const A = [['app', 'A▾', 'Application menu', 'New, Open, Save, Save As, Export, Print, Drawing Utilities (Audit, Purge, Recover). The button is the big A in the corner.'], ['qat', 'Quick Access', 'Quick Access toolbar', 'New, Open, Save, Plot, Undo, Redo. The small arrow at its end adds more, including the classic menu bar (or type MENUBAR 1).'], ['tabs', 'Home · Insert · Annotate · Parametric · View · Manage · Output', 'Ribbon tabs', 'Home has the drawing and editing tools. Annotate has text and dimensions. Insert has blocks and xrefs. Output has plotting. If the ribbon disappears, type RIBBON.'], ['pan', 'Draw │ Modify │ Annotation │ Layers │ Block │ Properties', 'Ribbon panels', 'Each panel holds one group of tools. Click the panel name at the bottom to see the tools that did not fit, and pin it if you use them often.'], ['file', 'Start · Drawing1 ×  · bracket ×', 'File tabs', 'One tab for each open drawing. An asterisk means unsaved changes. Ctrl+Tab moves between them.'], ['draw', 'DRAWING AREA', 'Drawing area', 'Model space: unlimited size, always drawn full size (1:1). The crosshair is the cursor; the small square on it is the pickbox.'], ['cube', '⬒', 'ViewCube and navigation bar', 'Useful in 3D. In 2D most people switch the ViewCube off (NAVVCUBE OFF) to avoid turning the view by mistake.'], ['ucs', '└→ XY', 'UCS icon', 'Shows the direction of X and Y and, when it is on the origin, where 0,0 is.'], ['cmd', 'Command:', 'Command line', 'AutoCAD talks to you here. Read it at every step: it names the next input and lists the options in [square brackets]. Ctrl+9 brings it back if it is lost; F2 shows the history.'], ['mod', 'Model · Layout1 · +', 'Model and Layout tabs', 'Draw in Model. Arrange views on a sheet and plot from a Layout (Days 23 to 25).'], ['stat', 'MODEL # ⊞ ∟ ∠ ◫ ≡ 1:1 ⚙', 'Status bar', 'Switches for grid, snap, ortho, polar, object snap and lineweight display, the annotation scale and the workspace gear. The three-line button at the end chooses which switches show.']];
  g.innerHTML = A.map(a => `<button type="button" class="z-${a[0]}" data-k="${a[0]}">${a[1]}</button>`).join('');
  const show = k => { const a = A.find(x => x[0] === k); $$('button', g).forEach(b => b.classList.toggle('on', b.dataset.k === k)); out.innerHTML = `<b>${a[2]}</b><br>${a[3]}`; };
  g.onclick = e => { const b = e.target.closest('button'); if (b) show(b.dataset.k); }; show('cmd');
  let i = 7; const c = div(el, 'ctl'); animCtl(c, el, (() => { let t = 0; return dt => { t += dt; if (t > 2.2) { t = 0; i = (i + 1) % A.length; show(A[i][0]); } }; })(), () => { i = (i + 1) % A.length; show(A[i][0]); });
};

/* Day 6: window and crossing selection */
W.sel = el => {
  lab(el); const top = div(el, 'ctl'), goal = div(el, 'def'), wrap = div(el), out = div(el, 'out'); const VW = 720, VH = 380; let objs = [], want = new Set(), sel = new Set(), a = null, b = null, level = 0, won = 0;
  const L = [{ t: 'Select the three small circles only.', o: [['c', 120, 120, 16], ['c', 190, 160, 16], ['c', 130, 210, 16], ['l', 60, 270, 660, 270], ['r', 360, 90, 240, 120], ['l', 240, 40, 240, 340]], w: [0, 1, 2] }, { t: 'Select every line that touches the grey band, and nothing else. A crossing window is enough.', o: [['l', 80, 60, 80, 200], ['l', 200, 60, 200, 230], ['l', 320, 60, 320, 240], ['l', 440, 60, 440, 260], ['l', 560, 300, 680, 300], ['r', 90, 290, 300, 60], ['b', 40, 100, 480, 50]], w: [0, 1, 2, 3] }, { t: 'Select the rectangle and the circle inside it, but not the long lines that pass through.', o: [['r', 250, 110, 220, 150], ['c', 360, 185, 40], ['l', 40, 185, 690, 185], ['l', 360, 20, 360, 360], ['c', 110, 90, 30]], w: [0, 1] }, { t: 'Select everything except the big circle. Tip: a window or crossing, then hold Shift and click to remove.', o: [['r', 120, 100, 130, 90], ['l', 90, 260, 420, 260], ['c', 300, 180, 90], ['l', 420, 90, 420, 300], ['r', 470, 140, 150, 110]], w: [0, 1, 3, 4] }];
  top.innerHTML = L.map((q, i) => `<button type="button" data-i="${i}">Task ${i + 1}</button>`).join('') + '<button type="button" data-i="c">Clear selection (Esc)</button>';
  const bb = o => o[0] === 'c' ? [o[1] - o[3], o[2] - o[3], o[1] + o[3], o[2] + o[3]] : o[0] === 'l' ? [Math.min(o[1], o[3]), Math.min(o[2], o[4]), Math.max(o[1], o[3]), Math.max(o[2], o[4])] : [o[1], o[2], o[1] + o[3], o[2] + o[4]];
  const segs = o => { if (o[0] === 'l') return [[o[1], o[2], o[3], o[4]]]; if (o[0] === 'r') { const [x, y, X, Y] = bb(o); return [[x, y, X, y], [X, y, X, Y], [X, Y, x, Y], [x, Y, x, y]]; } const r = []; for (let i = 0; i < 48; i++) { const p = i / 48 * 2 * PI, q = (i + 1) / 48 * 2 * PI; r.push([o[1] + o[3] * Math.cos(p), o[2] + o[3] * Math.sin(p), o[1] + o[3] * Math.cos(q), o[2] + o[3] * Math.sin(q)]); } return r; };
  const cut = (s, w) => { let t0 = 0, t1 = 1; const d = [s[2] - s[0], s[3] - s[1]]; for (const [p, q] of [[-d[0], s[0] - w[0]], [d[0], w[2] - s[0]], [-d[1], s[1] - w[1]], [d[1], w[3] - s[1]]]) { if (Math.abs(p) < 1e-9) { if (q < 0) return false; } else { const r = q / p; if (p < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r); } } return t0 <= t1; };
  const dseg = (s, p) => { const d = [s[2] - s[0], s[3] - s[1]], t = Math.max(0, Math.min(1, ((p[0] - s[0]) * d[0] + (p[1] - s[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1] || 1))); return Math.hypot(s[0] + t * d[0] - p[0], s[1] + t * d[1] - p[1]); };
  const shp = (o, c, st) => o[0] === 'c' ? `<circle class="${c}" cx="${o[1]}" cy="${o[2]}" r="${o[3]}" ${st || ''}/>` : o[0] === 'l' ? `<line class="${c}" x1="${o[1]}" y1="${o[2]}" x2="${o[3]}" y2="${o[4]}" ${st || ''}/>` : `<rect class="${c}" x="${o[1]}" y="${o[2]}" width="${o[3]}" height="${o[4]}" ${st || ''}/>`;
  function draw() { let s = `<svg viewBox="0 0 ${VW} ${VH}" style="touch-action:none;cursor:crosshair;user-select:none">`; objs.forEach((o, i) => { if (o[0] === 'b') { s += `<rect x="${o[1]}" y="${o[2]}" width="${o[3]}" height="${o[4]}" style="fill:var(--code)"/>`; return; } if (sel.has(i)) s += shp(o, 'o', 'style="stroke-width:9;stroke-opacity:.35"'); s += shp(o, sel.has(i) ? 'o' : 'k'); }); if (a && b) { const cr = b[0] < a[0]; s += `<rect x="${Math.min(a[0], b[0])}" y="${Math.min(a[1], b[1])}" width="${Math.abs(a[0] - b[0])}" height="${Math.abs(a[1] - b[1])}" class="${cr ? 'fo dash' : 'fb'}"/><text x="${b[0] + 8}" y="${b[1] - 8}" class="${cr ? 'ot' : 'bt'}">${cr ? 'Crossing: inside or touched' : 'Window: completely inside only'}</text>`; } wrap.innerHTML = s + '</svg>'; const v = $('svg', wrap); v.onpointerdown = dn; v.onpointermove = mv; v.onpointerup = up; }
  let held = false; const pt = e => { const r = $('svg', wrap).getBoundingClientRect(); return [(e.clientX - r.left) / r.width * VW, (e.clientY - r.top) / r.height * VH]; };
  const dn = e => { e.preventDefault(); if (a && !held) { b = pt(e); fin(e); return; } a = pt(e); b = null; held = true; const hit = objs.findIndex((o, i) => o[0] !== 'b' && segs(o).some(s => dseg(s, a) < 9)); if (hit >= 0) { if (e.shiftKey) sel.delete(hit); else sel.add(hit); a = null; held = false; draw(); test(); } };
  const mv = e => { if (!a) return; b = pt(e); draw(); }; const up = e => { if (!a) return; const p = pt(e); held = false; if (Math.hypot(p[0] - a[0], p[1] - a[1]) > 8) { b = p; fin(e); } };
  const fin = e => { const cr = b[0] < a[0], w = [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])]; objs.forEach((o, i) => { if (o[0] === 'b') return; const q = bb(o), full = q[0] >= w[0] && q[1] >= w[1] && q[2] <= w[2] && q[3] <= w[3], h = full || (cr && segs(o).some(s => cut(s, w))); if (h) { if (e.shiftKey) sel.delete(i); else sel.add(i); } }); a = b = null; held = false; draw(); test(); };
  const test = () => { const ok = sel.size === want.size && [...want].every(i => sel.has(i)); out.textContent = ok ? '✓ Exactly right. ' + (level < L.length - 1 ? 'Try the next task.' : 'All four kinds of selection are in your hands now.') : `${sel.size} selected. ` + ([...sel].some(i => !want.has(i)) ? 'Some of them should not be: Shift+click to remove, or clear and try again.' : 'Keep going.'); };
  const load = i => { level = i; objs = L[i].o; want = new Set(L[i].w); sel = new Set(); a = b = null; goal.innerHTML = '<b>Task ' + (i + 1) + ':</b> ' + L[i].t; $$('button', top).forEach(x => x.classList.toggle('on', x.dataset.i === String(i))); out.textContent = 'Click an object, or click an empty spot and drag. Left to right makes a window, right to left makes a crossing.'; draw(); };
  top.onclick = e => { const i = e.target.dataset.i; if (i === 'c') { sel.clear(); a = b = null; draw(); test(); } else if (i !== undefined) load(+i); }; load(0);
};

/* Day 7: layer manager */
W.layers = el => {
  lab(el); const Y = [{ n: 'OUTLINE', on: 1, fz: 0, lk: 0, pl: 1, c: 'White / black', col: 'var(--ink)', lt: 'Continuous', lw: 0.5 }, { n: 'HIDDEN', on: 1, fz: 0, lk: 0, pl: 1, c: 'Yellow', col: 'var(--acc2)', lt: 'HIDDEN', lw: 0.25 }, { n: 'CENTRE', on: 1, fz: 0, lk: 0, pl: 1, c: 'Cyan', col: 'var(--pri)', lt: 'CENTER', lw: 0.18 }, { n: 'DIMS', on: 1, fz: 0, lk: 0, pl: 1, c: 'Blue', col: 'var(--pri)', lt: 'Continuous', lw: 0.18 }, { n: 'HATCH', on: 1, fz: 0, lk: 0, pl: 1, c: 'Grey', col: 'var(--soft)', lt: 'Continuous', lw: 0.13 }, { n: 'DEFPOINTS', on: 1, fz: 0, lk: 0, pl: 0, c: 'White / black', col: 'var(--soft)', lt: 'Continuous', lw: 0.25 }];
  const t = div(el), c = div(el, 'ctl'); const st = form(c, [{ k: 'lts', t: 'range', l: 'LTSCALE', min: 0.1, max: 4, s: 0.1, v: 1 }, { k: 'lwt', t: 'chk', l: 'Show lineweight (LWT)', v: true }, { k: 'v', t: 'seg', o: [['m', 'On screen'], ['p', 'On the plot']], v: 'm' }], draw); const row = div(el, 'row'), box = div(row), out = div(row, 'out'); out.style.whiteSpace = 'normal';
  const LW = [0.13, 0.18, 0.25, 0.35, 0.5, 0.7], LT = ['Continuous', 'HIDDEN', 'CENTER', 'PHANTOM'], DS = { Continuous: [], HIDDEN: [9, 5], CENTER: [26, 5, 5, 5], PHANTOM: [26, 5, 5, 5, 5, 5] };
  t.innerHTML = '<div style="overflow:auto"><table><tr><th>Name</th><th>On</th><th>Freeze</th><th>Lock</th><th>Color</th><th>Linetype</th><th>Lineweight</th><th>Plot</th></tr>' + Y.map((y, i) => `<tr><td class="mono">${y.n}</td>` + ['on', 'fz', 'lk'].map(k => `<td><input type="checkbox" data-i="${i}" data-k="${k}" ${y[k] ? 'checked' : ''} aria-label="${y.n} ${k}"></td>`).join('') + `<td>${y.c}</td><td><select data-i="${i}" data-k="lt">${LT.map(l => `<option ${l === y.lt ? 'selected' : ''}>${l}</option>`).join('')}</select></td><td><select data-i="${i}" data-k="lw">${LW.map(l => `<option value="${l}" ${l === y.lw ? 'selected' : ''}>${l.toFixed(2)} mm</option>`).join('')}</select></td><td><input type="checkbox" data-i="${i}" data-k="pl" ${y.pl ? 'checked' : ''} ${y.n === 'DEFPOINTS' ? 'disabled' : ''} aria-label="${y.n} plot"></td></tr>`).join('') + '</table></div>';
  t.onchange = e => { const y = Y[e.target.dataset.i], k = e.target.dataset.k; if (!y) return; y[k] = k === 'lt' ? e.target.value : k === 'lw' ? +e.target.value : e.target.checked; draw(k, y); };
  function draw(k, y) {
    const S = {}; Y.forEach(q => { const vis = q.on && !q.fz && (st.v === 'm' || q.pl); S[q.n] = vis ? `fill:none;stroke:${q.col};stroke-width:${st.lwt || st.v === 'p' ? Math.max(1, q.lw * 7) : 1.2};stroke-dasharray:${DS[q.lt].map(v => v * st.lts).join(' ') || 'none'};${q.lk ? 'stroke-opacity:.45' : ''}` : 'display:none'; });
    const O = S.OUTLINE, H = S.HIDDEN, C = S.CENTRE, D = S.DIMS, T = S.HATCH; let h = ''; for (let i = -6; i < 14; i++) h += `<line x1="${60 + i * 14}" y1="226" x2="${116 + i * 14}" y2="170" style="${T}"/>`;
    box.innerHTML = `<svg viewBox="0 0 560 320"><clipPath id="lcl"><rect x="80" y="170" width="140" height="56"/></clipPath><path d="M80 90H360V130H400V190H360V226H80Z" style="${O}"/><line x1="220" y1="170" x2="220" y2="226" style="${O}"/><line x1="80" y1="170" x2="220" y2="170" style="${O}"/><g clip-path="url(#lcl)">${h}</g><line x1="220" y1="140" x2="400" y2="140" style="${H}"/><line x1="220" y1="178" x2="400" y2="178" style="${H}"/><line x1="50" y1="159" x2="430" y2="159" style="${C}"/><circle cx="300" cy="110" r="10" style="${O}"/><path d="M80 236V282M400 200V282M80 274H400" style="${D}"/>${S.DIMS === 'display:none' ? '' : arrow(400, 274, 0) + arrow(80, 274, PI) + '<text x="240" y="268" text-anchor="middle">80</text>'}${st.v === 'm' && Y[5].on && !Y[5].fz ? '<circle cx="80" cy="226" r="3" class="fa"/><circle cx="400" cy="190" r="3" class="fa"/>' : ''}</svg>`;
    const m = { on: 'OFF hides the layer but AutoCAD still regenerates it, and ALL can still select objects on it.', fz: 'FREEZE hides the layer and leaves it out of regeneration, ALL and Zoom Extents. You cannot freeze the current layer.', lk: 'LOCK keeps the objects visible (faded) and still lets you snap to them, but nothing on the layer can be changed.', pl: 'A no-plot layer shows on screen and never prints. DEFPOINTS is always no-plot: AutoCAD makes it for dimension origin points.', lt: 'Linetype. If a new linetype looks continuous, change LTSCALE before anything else.', lw: 'Lineweight. On screen it shows only when the LWT button is on; on paper it is always used.', lts: 'LTSCALE scales the dash pattern of every line in the drawing. Too small or too large, and every linetype looks continuous.', lwt: 'LWT changes the display only. The plot always uses the lineweights.', v: st.v === 'p' ? 'Plot view: no-plot layers and the DEFPOINTS dots have gone.' : 'Screen view.' }; out.innerHTML = m[k] || 'Change any setting and watch the drawing. Try to print only the outline and centre lines, without deleting anything.';
  }
  draw();
};

/* Day 14: hatch */
W.hatch = el => {
  lab(el); const st = form(el, [{ k: 'p', t: 'sel', l: 'Pattern', o: ['ANSI31', 'ANSI32', 'ANSI37', 'SOLID', 'GRADIENT'], v: 'ANSI31' }, { k: 's', t: 'range', l: 'Scale', min: 0.25, max: 4, s: 0.25, v: 1 }, { k: 'a', t: 'range', l: 'Angle', min: 0, max: 90, s: 15, v: 0, u: '°' }, { k: 'i', t: 'seg', l: 'Islands', o: [['n', 'Normal'], ['o', 'Outer'], ['g', 'Ignore']], v: 'n' }, { k: 'gap', t: 'range', l: 'Gap in the boundary', min: 0, max: 8, s: 1, v: 0, u: 'mm' }, { k: 'tol', t: 'range', l: 'HPGAPTOL', min: 0, max: 10, s: 1, v: 0, u: 'mm' }, { k: 'as', t: 'chk', l: 'Associative', v: true }, { k: 'w', t: 'range', l: 'Stretch the part', min: 0, max: 120, v: 0, u: 'mm' }], draw); const box = div(el), out = div(el, 'out'); out.style.whiteSpace = 'normal';
  function draw() {
    const sp = 11 * st.s, fail = st.gap > st.tol, w = 420 + st.w, hw = st.as ? w : 420, x = 60, y = 40, H = 240, g = st.gap * 4; const R = [[x, y, hw, H], [x + 90, y + 45, 220, 150], [x + 150, y + 85, 100, 70]];
    const rp = r => `M${r[0]} ${r[1]}h${r[2]}v${r[3]}h${-r[2]}z`, fillD = st.i === 'n' ? R.map(rp).join('') : st.i === 'o' ? rp(R[0]) + rp(R[1]) : rp(R[0]);
    const ln = (dx, dash) => `<line x1="${dx}" y1="-2" x2="${dx}" y2="${sp * 4 + 2}" style="stroke:var(--pri);stroke-width:1.5;${dash || ''}"/>`; let pat = `<pattern id="hx" width="${sp * (st.p === 'ANSI32' ? 1.9 : 1)}" height="${sp}" patternUnits="userSpaceOnUse" patternTransform="rotate(${45 - st.a})">` + (st.p === 'ANSI31' ? ln(1) : st.p === 'ANSI32' ? ln(1) + ln(1 + sp * 0.55) : ln(1) + `<line x1="-2" y1="1" x2="${sp + 2}" y2="1" style="stroke:var(--pri);stroke-width:1.5"/>`) + '</pattern><linearGradient id="hg"><stop offset="0" style="stop-color:var(--pri);stop-opacity:.9"/><stop offset="1" style="stop-color:var(--pri);stop-opacity:.1"/></linearGradient>';
    const f = st.p === 'SOLID' ? 'var(--pri)' : st.p === 'GRADIENT' ? 'url(#hg)' : 'url(#hx)'; let s = `<svg viewBox="0 0 680 330"><defs>${pat}</defs>`; if (!fail) s += `<path d="${fillD}" fill="${f}" fill-rule="evenodd" ${st.p === 'SOLID' ? 'fill-opacity=".45"' : ''}/>`; s += `<path class="k" d="M${x + w} ${y + H / 2 + g / 2}V${y + H}H${x}V${y}H${x + w}V${y + H / 2 - g / 2}"/>`; R.slice(1).forEach(r => s += `<path class="k" d="${rp(r)}"/>`); if (fail) s += `<circle class="o" cx="${x + w}" cy="${y + H / 2}" r="${14 + g / 2}"/><text class="ot" x="${x + w - 20}" y="${y + H / 2 - 24 - g / 2}" text-anchor="end">gap here</text>`; box.innerHTML = s + '</svg>';
    out.innerHTML = (fail ? '<b style="color:var(--acc2)">Boundary Definition Error.</b> AutoCAD rings the open end. Close the gap (EXTEND, or FILLET with radius 0), or set HPGAPTOL to at least ' + st.gap + '.' : '✓ Hatched. ' + ({ n: 'Normal: hatch, gap, hatch as you go inwards.', o: 'Outer: only the outermost area is hatched. This is the usual choice for sections.', g: 'Ignore: everything inside the outer boundary is hatched, islands included.' }[st.i])) + (st.w && !fail ? (st.as ? '<br>Associative: the hatch followed the stretched boundary.' : '<br><b style="color:var(--acc2)">Not associative: the part moved and the hatch stayed behind.</b>') : '') + (st.s < 0.5 && !['SOLID', 'GRADIENT'].includes(st.p) ? '<br>The scale is so small that the hatch would print nearly solid.' : '') + (st.p === 'ANSI31' && st.a === 45 ? '<br>ANSI31 is already drawn at 45°, so angle 45 makes the lines vertical. Leave the angle at 0 for normal 45° section lines, and use 90 for the next part.' : '');
  }
  draw();
};

/* Day 16: text codes and heights */
W.text = el => {
  lab(el); const c = div(el, 'ctl'), i = document.createElement('input'); i.type = 'text'; i.value = '4 HOLES %%c11 EQUI-SPACED ON %%c90 PCD'; i.style.cssText = 'flex:1 1 320px;max-width:none'; c.appendChild(i); const q = div(el, 'ctl', ['%%c', '%%d', '%%p', '%%u', '%%o', '\\S1/2;', '\\S+0.02^-0.01;'].map(k => `<button type="button" data-k="${esc(k)}"><code>${esc(k)}</code></button>`).join('')); const st = form(el, [{ k: 'h', t: 'sel', l: 'Height on paper', o: ['2.5', '3.5', '5', '7'], v: '3.5' }, { k: 's', t: 'sel', l: 'Sheet scale', o: ['5:1', '2:1', '1:1', '1:2', '1:5', '1:10', '1:20', '1:50'], v: '1:2' }, { k: 'w', t: 'range', l: 'Width factor', min: 0.6, max: 1.4, s: 0.05, v: 1 }, { k: 'o', t: 'range', l: 'Oblique angle', min: 0, max: 30, v: 0, u: '°' }], draw); const box = div(el), out = div(el, 'out'); out.style.whiteSpace = 'normal';
  function draw() {
    let u = false, o = false; const E = []; let s = i.value, m; while (s) { if ((m = s.match(/^%%([cdpuo])/i))) { const k = m[1].toLowerCase(); if (k === 'u') u = !u; else if (k === 'o') o = !o; else E.push([{ c: 'Ø', d: '°', p: '±' }[k], u, o]); s = s.slice(3); } else if ((m = s.match(/^\\S([^\/^;]*)([\/^])([^;]*);/))) { E.push([[m[1], m[2], m[3]], u, o]); s = s.slice(m[0].length); } else { E.push([s[0], u, o]); s = s.slice(1); } }
    box.innerHTML = `<div style="background:var(--card);border:1px solid var(--rule);border-radius:10px;padding:26px 20px;overflow:auto"><span style="display:inline-block;transform-origin:left;transform:scaleX(${st.w}) skewX(${-st.o}deg);font:${14 + +st.h * 4}px Inter,sans-serif;white-space:pre">${E.map(e => { const d = `text-decoration:${[e[1] && 'underline', e[2] && 'overline'].filter(Boolean).join(' ') || 'none'}`; return Array.isArray(e[0]) ? `<span style="display:inline-block;vertical-align:middle;text-align:center;font-size:.66em;line-height:1.15"><span style="display:block;${e[0][1] === '/' ? 'border-bottom:1.5px solid' : ''}">${esc(e[0][0])}</span><span style="display:block">${esc(e[0][2])}</span></span>` : `<span style="${d}">${esc(e[0])}</span>`; }).join('')}</span></div>`;
    const [a, b] = st.s.split(':').map(Number), f = b / a; out.innerHTML = `For ${st.h} mm letters on a ${st.s} sheet, non-annotative model space text needs height <b>${st.h} × ${f} = ${fmt(+st.h * f, 2)} mm</b>. Annotative text is simply set to a paper height of ${st.h} and AutoCAD does the sum (Day 24).${i.value.includes('\\S') ? '<br>The <code>\\S…;</code> stack codes work in MTEXT only, not in single-line TEXT.' : ''}`;
  }
  q.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const p = i.selectionStart || i.value.length; i.value = i.value.slice(0, p) + b.dataset.k + i.value.slice(p); draw(); }; i.oninput = draw; draw();
};

/* Day 17: dimension style */
W.dimstyle = el => {
  lab(el); const st = form(el, [{ k: 'txt', t: 'range', l: 'DIMTXT text height', min: 1.5, max: 7, s: 0.5, v: 2.5 }, { k: 'asz', t: 'range', l: 'DIMASZ arrow size', min: 1, max: 6, s: 0.5, v: 2.5 }, { k: 'exo', t: 'range', l: 'DIMEXO origin gap', min: 0, max: 4, s: 0.25, v: 0.75 }, { k: 'exe', t: 'range', l: 'DIMEXE extension', min: 0, max: 5, s: 0.25, v: 1.25 }, { k: 'gap', t: 'range', l: 'DIMGAP text gap', min: 0, max: 3, s: 0.125, v: 0.625 }, { k: 'dli', t: 'range', l: 'DIMDLI baseline spacing', min: 3, max: 15, s: 0.5, v: 7 }, { k: 'tad', t: 'seg', l: 'DIMTAD', o: [['1', 'Above the line'], ['0', 'In the line']], v: '1' }, { k: 'tih', t: 'chk', l: 'Text always horizontal (DIMTOH / DIMTIH)', v: false }, { k: 'dec', t: 'range', l: 'DIMDEC decimals', min: 0, max: 4, v: 2 }, { k: 'zin', t: 'chk', l: 'Hide trailing zeros (DIMZIN 8)', v: true }, { k: 'sep', t: 'seg', l: 'Separator', o: [['.', 'Point'], [',', 'Comma']], v: '.' }, { k: 'sc', t: 'range', l: 'DIMSCALE', min: 0.5, max: 2.5, s: 0.25, v: 1 }], draw); const row = div(el, 'row'), box = div(row), out = div(row, 'out'); out.style.whiteSpace = 'normal';
  const num = v => { let s = v.toFixed(st.dec); if (st.zin && s.includes('.')) s = s.replace(/\.?0+$/, ''); return s.replace('.', st.sep); };
  function draw() {
    const K = 6 * st.sc, T = st.txt * K, A = st.asz * K, xo = st.exo * K, xe = st.exe * K, gp = st.gap * K; let s = '<svg viewBox="0 0 640 440"><path class="b" style="fill:var(--code)" d="M120 120H420V200H300V290H120Z"/>';
    const dim = (a, b, y0a, y0b, y, val) => { const m = (a + b) / 2, t = num(val), tw = t.length * T * 0.6 + 2 * gp; let r = `<line class="d" x1="${a}" y1="${y0a + xo}" x2="${a}" y2="${y + xe}"/><line class="d" x1="${b}" y1="${y0b + xo}" x2="${b}" y2="${y + xe}"/>`; r += st.tad === '1' ? `<line class="d" x1="${a}" y1="${y}" x2="${b}" y2="${y}"/>` : `<line class="d" x1="${a}" y1="${y}" x2="${m - tw / 2}" y2="${y}"/><line class="d" x1="${m + tw / 2}" y1="${y}" x2="${b}" y2="${y}"/>`; r += arrow(b, y, 0, A) + arrow(a, y, PI, A) + `<text x="${m}" y="${st.tad === '1' ? y - gp : y + T * 0.36}" text-anchor="middle" style="font-size:${T * 1.35}px">${t}</text>`; return r; };
    const Y1 = 290 + 40; s += dim(120, 300, 290, 290, Y1, 45) + dim(120, 420, 290, 200, Y1 + st.dli * K, 74.5); const X = 420 + 60, m = 160; s += `<line class="d" x1="${420 + xo}" y1="120" x2="${X + xe}" y2="120"/><line class="d" x1="${420 + xo}" y1="200" x2="${X + xe}" y2="200"/><line class="d" x1="${X}" y1="120" x2="${X}" y2="200"/>` + arrow(X, 200, PI / 2, A) + arrow(X, 120, -PI / 2, A) + (st.tih ? `<text x="${X + gp + 4}" y="${m + T * 0.4}" style="font-size:${T * 1.35}px">${num(20.25)}</text>` : `<text transform="translate(${st.tad === '1' ? X - gp : X + T * 0.4} ${m}) rotate(-90)" text-anchor="middle" style="font-size:${T * 1.35}px${st.tad === '1' ? '' : ';paint-order:stroke;stroke:var(--card);stroke-width:8px'}">${num(20.25)}</text>`);
    box.innerHTML = s + '</svg>'; const w = []; if (st.exo === 0) w.push('With no origin gap, extension lines run into the outline and look like part of it.'); if (st.dli < st.txt * 2 + st.gap) w.push('Baseline spacing is too small for this text height: stacked dimensions will crowd. A good rule is 3 × text height.'); if (st.dec === 0) w.push('No decimals: 74.5 now reads ' + num(74.5) + '. Rounded dimensions can scrap parts.'); if (st.tih) w.push('Horizontal text is the ASME habit. ISO places text along the dimension line.'); if (st.sep === ',') w.push('ISO-25 comes with a comma. Many Indian and all US shops expect a point: change DIMDSEP.'); if (st.asz > st.txt * 1.6) w.push('The arrows are out of proportion with the text.'); out.innerHTML = (w.length ? w.map(x => '⚠ ' + x).join('<br>') : '✓ A clean ISO look.') + `<br><br><span class="mono">Overall scale ${st.sc}: text plots ${fmt(st.txt * st.sc)} mm, arrows ${fmt(st.asz * st.sc)} mm</span>`;
  }
  draw();
};

/* Day 20: blocks with attributes */
W.block = el => {
  lab(el); let def = 'hex', I = [], n = 0; const st = form(el, [{ k: 'd', t: 'seg', l: 'Block definition BOLT', o: [['hex', 'Hexagon head'], ['soc', 'Socket head'], ['sym', 'Cross only']], v: 'hex' }, { k: 'tag', t: 'num', l: 'Next SIZE', v: 10, min: 3, max: 36, u: 'mm' }, { k: 'rot', t: 'range', l: 'Rotation', min: 0, max: 90, s: 15, v: 0, u: '°' }, { k: 'sc', t: 'range', l: 'Scale', min: 0.5, max: 2, s: 0.25, v: 1 }], draw); const c = div(el, 'ctl', '<button type="button" data-a="x">Explode the last one</button><button type="button" data-a="d">Erase all BOLTs</button><button type="button" data-a="p">PURGE</button><span class="hint">Click in the drawing to insert.</span>'); const row = div(el, 'row'), box = div(row), side = div(row); let inDef = true;
  const shape = (d, r) => d === 'hex' ? `<polygon class="fb" points="${[0, 1, 2, 3, 4, 5].map(i => [r * 1.1 * Math.cos(i * PI / 3), r * 1.1 * Math.sin(i * PI / 3)].join(',')).join(' ')}"/><circle class="k" r="${r * 0.9}"/>` : d === 'soc' ? `<circle class="fb" r="${r}"/><polygon class="k" points="${[0, 1, 2, 3, 4, 5].map(i => [r * 0.5 * Math.cos(i * PI / 3), r * 0.5 * Math.sin(i * PI / 3)].join(',')).join(' ')}"/>` : `<circle class="k" r="${r * 0.6}"/><path class="cl" d="M${-r * 1.2} 0H${r * 1.2}M0 ${-r * 1.2}V${r * 1.2}"/>`;
  function draw() { box.innerHTML = `<svg viewBox="0 0 520 340" style="cursor:crosshair"><rect class="fg" x="50" y="40" width="420" height="250" rx="18"/><rect class="k" x="150" y="105" width="220" height="120"/>${I.map(i => `<g transform="translate(${i.x} ${i.y}) rotate(${-i.r}) scale(${i.s})">${shape(i.x0 || st.d, 20)}</g>${i.x0 ? `<text x="${i.x}" y="${i.y + 40}" text-anchor="middle" class="s">loose lines</text>` : `<text x="${i.x}" y="${i.y + 40}" text-anchor="middle" class="s">M${i.t}</text>`}`).join('')}</svg>`; $('svg', box).onclick = e => { const r = $('svg', box).getBoundingClientRect(); inDef = true; I.push({ x: (e.clientX - r.left) / r.width * 520, y: (e.clientY - r.top) / r.height * 340, r: st.rot, s: st.sc, t: st.tag }); draw(); };
    const cnt = {}; I.filter(i => !i.x0).forEach(i => cnt[i.t] = (cnt[i.t] || 0) + 1); const k = Object.keys(cnt).sort((a, b) => a - b), live = I.filter(i => !i.x0).length; side.innerHTML = `<table><tr><th>Block</th><th>SIZE</th><th>Count</th></tr>${k.map(q => `<tr><td>BOLT</td><td>M${q}</td><td>${cnt[q]}</td></tr>`).join('') || '<tr><td colspan="3">No insertions yet</td></tr>'}</table><p class="hint">This is what COUNT and DATAEXTRACTION read from blocks. Exploded copies are not counted.</p><p>${inDef ? `Definition BOLT is stored <b>once</b> and used ${live} time${live === 1 ? '' : 's'}. Change the definition above and every insertion follows.` : 'BOLT is no longer in the drawing.'}</p>${st.sc !== 1 ? '<p class="hint">Real parts should go in at scale 1. Use other scales for symbols only.</p>' : ''}`; }
  c.onclick = e => { const a = e.target.dataset.a; if (a === 'x') { const i = I.filter(q => !q.x0).pop(); if (i) i.x0 = st.d; draw(); } if (a === 'd') { I = I.filter(q => q.x0); draw(); side.insertAdjacentHTML('beforeend', '<p>The insertions are gone but the definition still sits in the file. Now try PURGE.</p>'); } if (a === 'p') { const live = I.some(q => !q.x0); if (!live) inDef = false; draw(); side.insertAdjacentHTML('beforeend', live ? '<p>PURGE skipped BOLT because it is in use.</p>' : '<p>PURGE removed the unused definition. The file is smaller.</p>'); } };
  I = [{ x: 90, y: 80, r: 0, s: 1, t: 10 }, { x: 430, y: 80, r: 0, s: 1, t: 10 }]; draw();
};

/* Day 21: add and subtract areas, then mass */
W.area = el => {
  lab(el); const st = form(el, [{ k: 'w', t: 'range', l: 'Width', min: 80, max: 200, v: 140, u: 'mm' }, { k: 'h', t: 'range', l: 'Height', min: 50, max: 120, v: 80, u: 'mm' }, { k: 'r', t: 'range', l: 'Corner R', min: 0, max: 25, v: 12, u: 'mm' }, { k: 'd', t: 'range', l: 'Hole Ø', min: 6, max: 24, v: 12, u: 'mm' }, { k: 'n', t: 'sel', l: 'Holes', o: ['0', '2', '4'], v: '4' }, { k: 'b', t: 'range', l: 'Bore Ø', min: 0, max: 46, v: 40, u: 'mm' }, { k: 't', t: 'range', l: 'Thickness', min: 2, max: 40, v: 10, u: 'mm' }, { k: 'm', t: 'sel', l: 'Material', o: [['7850', 'Steel'], ['2700', 'Aluminium'], ['7200', 'Cast iron'], ['8500', 'Brass']], v: '7850' }], draw); const row = div(el, 'row'), box = div(row), out = div(row, 'out');
  function draw() { const { w, h, r, d, b } = st, s = 2.4, x = 260 - w * s / 2, y = 160 - h * s / 2, i = Math.max(r, d * 0.9), P = [[i, i], [w - i, h - i], [w - i, i], [i, h - i]].slice(0, +st.n); box.innerHTML = `<svg viewBox="0 0 520 320"><rect class="fb" x="${x}" y="${y}" width="${w * s}" height="${h * s}" rx="${r * s}"/>${P.map(p => `<circle class="k" style="fill:var(--card)" cx="${x + p[0] * s}" cy="${y + p[1] * s}" r="${d / 2 * s}"/>`).join('')}${b ? `<circle class="k" style="fill:var(--card)" cx="260" cy="160" r="${b / 2 * s}"/>` : ''}</svg>`; const A = w * h - (4 - PI) * r * r, H = +st.n * PI * d * d / 4, B = PI * b * b / 4, N = A - H - B, per = 2 * (w + h) - 8 * r + 2 * PI * r, m = N * st.t * 1e-9 * st.m; out.textContent = `Command: AREA\nAdd area ▸ Object: outline     ${fmt(A)}  perimeter ${fmt(per)}\nSubtract ▸ Object: ${st.n} × Ø${d}     −${fmt(H)}\nSubtract ▸ Object: bore Ø${b}   −${fmt(B)}\nTotal area                    ${fmt(N)} mm²\n\nMass = area × thickness × density\n     = ${fmt(N)} × ${st.t} × ${st.m} kg/m³ × 10⁻⁹\n     = ${fmt(m, 3)} kg\n\nShortcut: make a REGION of the outline and holes, SUBTRACT the holes, and MASSPROP gives the area, centroid and moments of inertia in one step.`; }
  draw();
};

/* Day 22: sheet and title block, saved as DXF */
W.title = el => {
  lab(el); const SH = { A4: [297, 210], A3: [420, 297], A2: [594, 420], A1: [841, 594], A0: [1189, 841] }; const st = form(el, [{ k: 's', t: 'sel', l: 'Sheet', o: Object.keys(SH), v: 'A3' }, { k: 'p', t: 'seg', o: [['1', 'First angle'], ['3', 'Third angle']], v: '1' }], draw); const F = [['TITLE', 'PILLOW BLOCK'], ['DRG NO', 'AC-028-01'], ['REV', 'A'], ['SCALE', '1:1'], ['MATERIAL', 'CI GRADE FG 200'], ['DRAWN', 'K V A'], ['DATE', today()], ['SHEET', '1 OF 1']], v = {}; const g = div(el, 'ctl', F.map(f => `<label>${f[0]} <input type="text" data-f="${f[0]}" value="${esc(f[1])}" style="max-width:170px"></label>`).join('')); F.forEach(f => v[f[0]] = f[1]); const box = div(el), c = div(el, 'ctl', '<button type="button">⬇ Save this sheet as DXF</button><span class="hint">Open it in AutoCAD, then SAVEAS ▸ Drawing Template (*.dwt).</span>'), out = div(el, 'out');
  const geo = () => { const [W0, H0] = SH[st.s], L = [], T = []; const l = (a, b, x, y, w) => L.push([a, b, x, y, w]), r = (a, b, x, y, w) => { l(a, b, x, b, w); l(x, b, x, y, w); l(x, y, a, y, w); l(a, y, a, b, w); }; r(0, 0, W0, H0, .18); const X0 = 20, Y0 = 10, X1 = W0 - 10, Y1 = H0 - 10; r(X0, Y0, X1, Y1, .7); [[W0 / 2, 0, W0 / 2, Y0 + 5], [W0 / 2, H0, W0 / 2, Y1 - 5], [0, H0 / 2, X0 + 5, H0 / 2], [W0, H0 / 2, X1 - 5, H0 / 2]].forEach(q => l(...q, .7)); const bx = X1 - 180, by = Y0; r(bx, by, X1, by + 40, .5); l(bx, by + 10, X1, by + 10, .25); l(bx, by + 20, X1, by + 20, .25); l(bx + 90, by, bx + 90, by + 20, .25); l(bx + 45, by, bx + 45, by + 20, .25); l(bx + 135, by, bx + 135, by + 20, .25); l(bx + 130, by + 20, bx + 130, by + 40, .25); const cell = (x, y, k) => { T.push([x + 1.5, y + 6.6, 1.8, k]); T.push([x + 1.5, y + 1.8, 3.5, v[k]]); }; T.push([bx + 1.5, by + 36, 1.8, 'TITLE']); T.push([bx + 4, by + 25, 7, v.TITLE]); cell(bx, by + 10, 'DRG NO'); cell(bx + 45, by + 10, 'REV'); cell(bx + 90, by + 10, 'SCALE'); cell(bx + 135, by + 10, 'SHEET'); cell(bx, by, 'DRAWN'); cell(bx + 45, by, 'DATE'); T.push([bx + 91.5, by + 6.6, 1.8, 'MATERIAL']); T.push([bx + 91.5, by + 1.8, 2.8, v.MATERIAL]); T.push([bx + 136.5, by + 3, 2.5, 'DIMENSIONS IN mm']); const cx = bx + 146, cy = by + 30, f = st.p === '1', a = f ? 6 : 3.5, b = f ? 3.5 : 6; /* cone, small end left (first angle: large end faces the circles) */ const s0 = f ? 3.5 : 6, s1 = f ? 6 : 3.5; l(cx - 8, cy - s0, cx - 8, cy + s0, .35); l(cx + 4, cy - s1, cx + 4, cy + s1, .35); l(cx - 8, cy - s0, cx + 4, cy - s1, .35); l(cx - 8, cy + s0, cx + 4, cy + s1, .35); l(cx - 11, cy, cx + 7, cy, .18); return { W0, H0, L, T, C: [[cx + 18, cy, 6], [cx + 18, cy, 3.5]] }; };
  function draw() { const G = geo(); box.innerHTML = `<svg viewBox="-4 -4 ${G.W0 + 8} ${G.H0 + 8}" style="max-height:620px"><rect width="${G.W0}" height="${G.H0}" style="fill:var(--card)"/>${G.L.map(q => `<line x1="${q[0]}" y1="${G.H0 - q[1]}" x2="${q[2]}" y2="${G.H0 - q[3]}" style="stroke:var(--ink);stroke-width:${q[4] * 1.3}"/>`).join('')}${G.C.map(q => `<circle cx="${q[0]}" cy="${G.H0 - q[1]}" r="${q[2]}" style="fill:none;stroke:var(--ink);stroke-width:.45"/>`).join('')}${G.T.map(t => `<text x="${t[0]}" y="${G.H0 - t[1]}" style="font-size:${t[2] * 1.3}px;font-weight:${t[2] > 2 ? 600 : 400}">${esc(t[3])}</text>`).join('')}</svg>`; out.textContent = `${st.s} landscape ${G.W0} × ${G.H0} mm. Border 20 mm on the filing edge and 10 mm on the other three, title block 180 mm wide in the lower right corner (ISO 5457 and ISO 7200 practice). Drawn at 1:1 because it belongs on a layout, never in model space.`; }
  g.oninput = e => { const k = e.target.dataset.f; if (k) { v[k] = e.target.value; draw(); } };
  $('button', c).onclick = () => { const G = geo(), o = [], p = (a, b) => o.push(a, typeof b === 'number' ? +b.toFixed(4) : b), ly = w => w >= .5 ? 'BORDER' : 'BORDER_THIN'; p(0, 'SECTION'); p(2, 'HEADER'); p(9, '$ACADVER'); p(1, 'AC1009'); p(0, 'ENDSEC'); p(0, 'SECTION'); p(2, 'TABLES'); p(0, 'TABLE'); p(2, 'LAYER'); p(70, 3); [['BORDER', 7], ['BORDER_THIN', 8], ['TITLE_TEXT', 7]].forEach(q => { p(0, 'LAYER'); p(2, q[0]); p(70, 0); p(62, q[1]); p(6, 'CONTINUOUS'); }); p(0, 'ENDTAB'); p(0, 'ENDSEC'); p(0, 'SECTION'); p(2, 'ENTITIES'); G.L.forEach(q => { p(0, 'LINE'); p(8, ly(q[4])); p(10, q[0]); p(20, q[1]); p(30, 0); p(11, q[2]); p(21, q[3]); p(31, 0); }); G.C.forEach(q => { p(0, 'CIRCLE'); p(8, 'BORDER_THIN'); p(10, q[0]); p(20, q[1]); p(30, 0); p(40, q[2]); }); G.T.forEach(q => { p(0, 'TEXT'); p(8, 'TITLE_TEXT'); p(10, q[0]); p(20, q[1]); p(30, 0); p(40, q[2]); p(1, q[3]); }); p(0, 'ENDSEC'); p(0, 'EOF'); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([o.join('\r\n') + '\r\n'], { type: 'application/dxf' })); a.download = 'title-block-' + st.s + '.dxf'; document.body.appendChild(a); a.click(); a.remove(); };
  draw();
};

/* Day 23: viewport scale */
const SHEET = { A4: [297, 210], A3: [420, 297], A2: [594, 420], A1: [841, 594] }, SCL = ['10:1', '5:1', '2:1', '1:1', '1:2', '1:5', '1:10', '1:20', '1:50', '1:100'], ratio = s => { const [a, b] = s.split(':').map(Number); return a / b; };
W.vport = el => {
  lab(el); const st = form(el, [{ k: 'l', t: 'num', l: 'Part length', v: 640, min: 5, max: 20000, u: 'mm' }, { k: 'h', t: 'num', l: 'Part height', v: 260, min: 5, max: 20000, u: 'mm' }, { k: 's', t: 'sel', l: 'Sheet', o: Object.keys(SHEET), v: 'A3' }, { k: 'z', t: 'sel', l: 'Viewport scale', o: SCL, v: '1:1' }, { k: 'lk', t: 'chk', l: 'Viewport locked', v: false }], draw); const c = div(el, 'ctl', '<button type="button">Zoom inside the viewport</button><span class="hint">Then lock it and press again.</span>'); let zf = 1; const row = div(el, 'row'), box = div(row), out = div(row, 'out'); out.style.whiteSpace = 'normal';
  $('button', c).onclick = () => { if (!st.lk) zf = zf === 1 ? 1.37 : 1; draw(); };
  function draw(k) { if (k === 'z') zf = 1; const [w, h] = SHEET[st.s], vx = 28, vy = 18, vw = w - 28 - 18, vh = h - 18 - 58, r = ratio(st.z) * zf, pw = st.l * r, ph = st.h * r, cx = vx + vw / 2, cy = vy + vh / 2, fit = pw <= vw * 0.8 && ph <= vh * 0.75, best = SCL.find(q => st.l * ratio(q) <= vw * 0.8 && st.h * ratio(q) <= vh * 0.75) || 'smaller than 1:100'; box.innerHTML = `<svg viewBox="0 0 ${w} ${h}"><clipPath id="vpc"><rect x="${vx}" y="${vy}" width="${vw}" height="${vh}"/></clipPath><rect class="k" x="20" y="10" width="${w - 30}" height="${h - 20}" style="stroke-width:1.4"/><rect class="k" x="${w - 10 - Math.min(180, w - 30)}" y="${h - 50}" width="${Math.min(180, w - 30)}" height="40" style="stroke-width:1"/><g clip-path="url(#vpc)"><rect class="fb" x="${cx - pw / 2}" y="${cy - ph / 2}" width="${pw}" height="${ph}" style="stroke-width:1.2"/><circle class="k" cx="${cx - pw * 0.25}" cy="${cy}" r="${ph * 0.25}" style="stroke-width:1"/><rect class="k" x="${cx + pw * 0.1}" y="${cy - ph * 0.2}" width="${pw * 0.25}" height="${ph * 0.4}" style="stroke-width:1"/></g><rect class="o" x="${vx}" y="${vy}" width="${vw}" height="${vh}" style="stroke-width:1.2;stroke-dasharray:6 4"/></svg>`; out.innerHTML = `On paper the part is <b>${fmt(pw, 1)} × ${fmt(ph, 1)} mm</b> in a ${vw} × ${vh} mm viewport.<br>${zf !== 1 ? '<b style="color:var(--acc2)">⚠ The scale box now reads “Custom”. A dimension measured on this print with a scale rule is wrong.</b> Pick the scale again.' : fit ? '✓ It fits with room for dimensions.' : '<b style="color:var(--acc2)">⚠ It does not fit with room for dimensions.</b>'}<br>Largest standard scale that fits: <b>${best}</b>.${st.lk ? '<br>Locked: zooming now zooms the sheet, not the model.' : '<br>Not locked: one turn of the wheel inside the viewport spoils the scale.'}<br><span class="mono">ZOOM ▸ ${ratio(st.z)}XP</span> sets the same scale from the command line.`; }
  draw();
};

/* Day 24: annotation scale */
W.anno = el => {
  lab(el); const st = form(el, [{ k: 'p', t: 'range', l: 'Paper text height', min: 1.5, max: 7, s: 0.5, v: 3.5, u: 'mm' }, { k: 'an', t: 'chk', l: 'Annotative', v: false }, { k: 'mh', t: 'range', l: 'Model text height (if not annotative)', min: 1, max: 40, v: 7, u: 'mm' }, { k: 'a', t: 'sel', l: 'Main view', o: ['1:1', '1:2', '1:5', '1:10'], v: '1:5' }, { k: 'b', t: 'sel', l: 'Detail', o: ['2:1', '1:1', '1:2'], v: '1:1' }, { k: 'has', t: 'chk', l: 'Detail scale added to the text', v: false }], draw); const box = div(el), out = div(el, 'out'); out.style.whiteSpace = 'normal';
  function draw() { const h = s => st.an ? st.p : st.mh * ratio(s), A = h(st.a), B = h(st.b), F = 5, seeB = !st.an || st.has || st.a === st.b; const vp = (x, w, t, sc, H, see) => `<rect class="o dash" x="${x}" y="30" width="${w}" height="240"/><text x="${x}" y="22" class="s">${t} ${sc}</text>` + (see ? `<text x="${x + 20}" y="${220}" style="font-size:${Math.min(170, H * F * 1.35)}px">Ø20 H7</text>` : `<text x="${x + 20}" y="220" class="s">no text at this scale</text>`); box.innerHTML = `<svg viewBox="0 0 760 290"><defs><clipPath id="an1"><rect x="20" y="0" width="350" height="272"/></clipPath><clipPath id="an2"><rect x="390" y="0" width="350" height="272"/></clipPath></defs><g clip-path="url(#an1)"><path class="fb" d="M60 80H300V130H60Z"/>${vp(21, 348, 'Main view', st.a, A, true)}</g><g clip-path="url(#an2)"><circle class="fb" cx="560" cy="110" r="60"/>${vp(391, 348, 'Detail', st.b, B, seeB)}</g></svg>`; const ok = q => q >= 2.4 && q <= 5.1; out.innerHTML = `Text prints <b>${fmt(A, 2)} mm</b> high in the main view${seeB ? ` and <b>${fmt(B, 2)} mm</b> in the detail` : ' and does not appear in the detail'}.<br>` + (st.an ? (seeB ? '✓ One text object, right size in both views.' : 'The text has no representation at ' + st.b + '. Select it, use OBJECTSCALE and add the scale, or turn on ANNOAUTOSCALE before changing the scale.') : ok(A) && ok(B) ? 'Both are readable by luck. Change one scale and see.' : '⚠ With fixed model text, one height cannot suit two scales. Turn Annotative on.'); }
  draw();
};

/* Day 25: plot settings */
W.plot = el => {
  lab(el); const st = form(el, [{ k: 'w', t: 'sel', l: 'What to plot', o: ['Layout', 'Extents', 'Display', 'Window'], v: 'Display' }, { k: 'sc', t: 'sel', l: 'Scale', o: ['Fit to paper', '1:1', '1:2'], v: 'Fit to paper' }, { k: 'ps', t: 'sel', l: 'Plot style table', o: ['None', 'monochrome.ctb', 'grayscale.ctb'], v: 'None' }, { k: 'lw', t: 'chk', l: 'Plot object lineweights', v: true }, { k: 'pr', t: 'sel', l: 'Printer', o: ['DWG To PDF.pc3', 'Office A4 printer'], v: 'DWG To PDF.pc3' }, { k: 'or', t: 'seg', o: [['L', 'Landscape'], ['P', 'Portrait']], v: 'L' }], draw); const row = div(el, 'row'), box = div(row), out = div(row, 'out'); out.style.whiteSpace = 'normal';
  function draw() { const [PW, PH] = st.or === 'L' ? [420, 297] : [297, 420]; const col = (c, g) => st.ps === 'None' ? c : st.ps[0] === 'm' ? 'var(--ink)' : g, w = v => st.lw ? v * 2.4 : .6, base = st.sc === 'Fit to paper' ? Math.min(PW / 420, PH / 297) * (st.w === 'Layout' ? .97 : .93) : st.sc === '1:1' ? 1 : .5, off = st.w === 'Display' ? [18, -9] : [0, 0], x = (PW - 420 * base) / 2 + off[0], y = (PH - 297 * base) / 2 + off[1]; box.innerHTML = `<svg viewBox="-6 -6 ${PW + 12} ${PH + 12}"><clipPath id="plc"><rect width="${PW}" height="${PH}"/></clipPath><rect width="${PW}" height="${PH}" style="fill:var(--card);stroke:var(--rule)"/><g clip-path="url(#plc)"><g transform="translate(${x} ${y}) scale(${base})"><rect x="20" y="10" width="390" height="277" style="fill:none;stroke:${col('var(--ink)', '#555')};stroke-width:${w(.7)}"/><rect x="230" y="247" width="180" height="40" style="fill:none;stroke:${col('var(--ink)', '#555')};stroke-width:${w(.5)}"/><path d="M110 90H300V170H110Z" style="fill:none;stroke:${col('var(--ink)', '#444')};stroke-width:${w(.5)}"/><circle cx="205" cy="130" r="26" style="fill:none;stroke:${col('var(--ink)', '#444')};stroke-width:${w(.5)}"/><path d="M90 130H320M205 75V185" style="fill:none;stroke:${col('var(--pri)', '#888')};stroke-width:${w(.18)};stroke-dasharray:14 3 3 3"/><path d="M125 90V170M285 90V170" style="fill:none;stroke:${col('var(--acc)', '#999')};stroke-width:${w(.25)};stroke-dasharray:5 3"/></g></g></svg>`;
    const m = []; if (st.w === 'Display') m.push('Display prints whatever happens to be on the screen. Use Layout.'); if (st.w === 'Window' || st.w === 'Extents') m.push(st.w + ' is fine for a quick check print from Model. For an issued sheet plot the Layout.'); if (st.sc === 'Fit to paper') m.push('Fit to paper gives an odd scale (' + fmt(base, 3) + '), so nothing on the print can be measured. A layout is already full size: plot it 1:1.'); if (st.sc === '1:2') m.push('The layout is already to scale. 1:2 halves it again.'); if (st.ps === 'None') m.push('No plot style: light layer colours print light and faint. Use monochrome.ctb.'); if (!st.lw) m.push('Without lineweights, outlines and centre lines print the same.'); if (st.pr[0] === 'O') m.push('This printer has no A3 paper: AutoCAD will offer A4 and cut or shrink the sheet.'); if (st.or === 'P') m.push('The sheet is landscape. Turn the drawing orientation round.'); out.innerHTML = m.length ? '<b>' + m.length + ' thing' + (m.length > 1 ? 's' : '') + ' to fix:</b><br>' + m.map(q => '• ' + q).join('<br>') : '✓ Ready to issue: A3 landscape, layout at 1:1, monochrome, true lineweights, straight to PDF. Save these settings as a named page setup.'; }
  draw();
};

/* Day 26: drawing compare */
W.compare = el => {
  lab(el); const st = form(el, [{ k: 'v', t: 'seg', o: [['a', 'Rev A only'], ['b', 'Rev B only'], ['c', 'Compare']], v: 'a' }, { k: 'cl', t: 'chk', l: 'Revision clouds', v: true }], draw), box = div(el), out = div(el, 'out'); const S = [['M80 80H500V260H80Z', 'ab'], ['c 150 170 26', 'ab'], ['c 430 170 26', 'a'], ['c 410 170 26', 'b'], ['M240 80V120H340V80', 'ab'], ['c 290 200 14', 'a'], ['M500 220H470V260', 'b'], ['M110 260V230H200V260', 'ab']]; const C = [[372, 132, 98, 76], [264, 174, 52, 52], [458, 208, 54, 62]]; let ph = 0;
  const cloud = q => { let d = `M${q[0]} ${q[1]}`; const n = (a, b, c, e) => { const L = Math.hypot(c - a, e - b), k = Math.max(2, Math.round(L / 18)); for (let i = 1; i <= k; i++) d += `A${L / k / 1.8} ${L / k / 1.8} 0 0 1 ${a + (c - a) * i / k} ${b + (e - b) * i / k}`; }; const [x, y, w, h] = q; n(x, y, x + w, y); n(x + w, y, x + w, y + h); n(x + w, y + h, x, y + h); n(x, y + h, x, y); return `<path class="d" style="stroke:var(--ink);stroke-width:1.6" d="${d}"/>`; };
  function draw() { const s = S.filter(q => st.v === 'c' || q[1].includes(st.v)).map(q => { const cls = st.v === 'c' ? (q[1] === 'ab' ? 'd' : q[1] === 'a' ? 'o dash' : 'b') : 'k'; if (q[0][0] === 'c') { const [, x, y, r] = q[0].split(' '); return `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}"/>`; } return `<path class="${cls}" d="${q[0]}"/>`; }).join(''); box.innerHTML = `<svg viewBox="0 0 580 310">${s}${st.v === 'c' && st.cl ? C.map(cloud).join('') : ''}</svg>`; out.textContent = st.v === 'c' ? 'Orange dashed: only in Rev A (removed). Blue: only in Rev B (added). Grey: unchanged.\nThree changes: the right hole moved 20 mm, the Ø28 hole was deleted, a corner notch was added.\nAutoCAD uses red and green for this by default. If they are hard to tell apart, change both colours in the Compare settings.' : 'Look at Rev A, then Rev B. How many changes can you find before you press Compare?'; }
  draw(); const V = ['a', 'b', 'c']; const setv = i => { st.v = V[i]; $$('button', st._el.v).forEach(b => b.classList.toggle('on', b.dataset.v === st.v)); draw(); }; const c = div(el, 'ctl'); let t = 0; animCtl(c, el, dt => { t += dt; if (t > .9) { t = 0; ph = (ph + 1) % 2; setv(ph); } }, () => { ph = (ph + 1) % 3; setv(ph); });
};

/* Day 27: script and AutoLISP generator, run on the practice board */
W.script = el => {
  lab(el); const st = form(el, [{ k: 'od', t: 'num', l: 'Outside Ø', v: 120, min: 20, max: 600, u: 'mm' }, { k: 'b', t: 'num', l: 'Bore Ø', v: 50, min: 5, max: 500, u: 'mm' }, { k: 'pc', t: 'num', l: 'PCD', v: 90, min: 10, max: 580, u: 'mm' }, { k: 'n', t: 'num', l: 'Holes', v: 8, min: 2, max: 48 }, { k: 'd', t: 'num', l: 'Hole Ø', v: 11, min: 2, max: 60, u: 'mm' }], run); const warn = div(el, 'out'); div(el, '', '<h3>Script file (flange.scr)</h3>'); const a = codeBox(el); const c = div(el, 'ctl', '<button type="button" data-a="r">▶ Run it on the board below</button><button type="button" data-a="s">⬇ Save flange.scr</button><button type="button" data-a="l">⬇ Save flange.lsp</button>'); div(el, '', '<h3>The same thing as an AutoLISP command (flange.lsp)</h3>'); const b = codeBox(el); const host = div(el); let bd = null, lines = [];
  function run() {
    const n = Math.round(st.n), e = [], pitch = st.pc * Math.sin(PI / n); if (st.pc + st.d >= st.od) e.push('Holes break through the outside edge.'); if (st.pc - st.d <= st.b) e.push('Holes run into the bore.'); if (pitch <= st.d) e.push('Neighbouring holes overlap.'); warn.textContent = e.length ? '⚠ ' + e.join(' ') : `✓ Geometry is possible. Metal between holes: ${fmt(pitch - st.d, 1)} mm.`;
    lines = ['CIRCLE', '0,0', 'D', String(st.od), 'CIRCLE', '0,0', 'D', String(st.b)]; for (let i = 0; i < n; i++) { const t = 2 * PI * i / n; const z = v => v.toFixed(4).replace(/^-(0\.0+)$/, '$1'); lines.push('CIRCLE', `${z(st.pc / 2 * Math.cos(t))},${z(st.pc / 2 * Math.sin(t))}`, 'D', String(st.d)); }
    const scr = []; for (let i = 0; i < lines.length; i += 4) scr.push(lines.slice(i, i + 4).join(' ')); a.textContent = 'OSMODE 0\n' + scr.join('\n') + '\nZOOM E\n';
    b.textContent = `;; flange.lsp : type FLANGE to draw a bolted flange\n(defun c:FLANGE (/ cp od bore pcd n hd i a oldsnap oldecho *error*)\n  (defun *error* (msg)                       ; put settings back if you press Esc\n    (if oldsnap (setvar "OSMODE" oldsnap))\n    (if oldecho (setvar "CMDECHO" oldecho))\n    (princ (strcat "\\n" msg)) (princ))\n  (setq cp   (getpoint "\\nCentre point: ")\n        od   (getreal  "\\nOutside diameter: ")   ; e.g. ${st.od}\n        bore (getreal  "\\nBore diameter: ")      ; e.g. ${st.b}\n        pcd  (getreal  "\\nPitch circle diameter: ") ; e.g. ${st.pc}\n        n    (getint   "\\nNumber of holes: ")    ; e.g. ${n}\n        hd   (getreal  "\\nHole diameter: "))     ; e.g. ${st.d}\n  (setq oldsnap (getvar "OSMODE") oldecho (getvar "CMDECHO"))\n  (setvar "CMDECHO" 0)\n  (setvar "OSMODE" 0)                        ; object snaps would pull the points away\n  (command "_.CIRCLE" cp "_D" od)\n  (command "_.CIRCLE" cp "_D" bore)\n  (setq i 0)\n  (repeat n\n    (setq a (* i (/ (* 2 pi) n)))\n    (command "_.CIRCLE" (polar cp a (/ pcd 2.0)) "_D" hd)\n    (setq i (1+ i)))\n  (setvar "OSMODE" oldsnap)\n  (setvar "CMDECHO" oldecho)\n  (princ))\n(princ "\\nType FLANGE to run.")\n(princ)\n`;
  }
  const save = (t, n) => { const x = document.createElement('a'); x.href = URL.createObjectURL(new Blob([t], { type: 'text/plain' })); x.download = n; document.body.appendChild(x); x.click(); x.remove(); };
  c.onclick = e => { const k = e.target.dataset.a; if (k === 's') save(a.textContent, 'flange.scr'); if (k === 'l') save(b.textContent, 'flange.lsp'); if (k === 'r') { bd.reset(); bd.script(lines); } };
  run(); bd = SW.Board(host, [{ id: 'd27free', title: 'Free drawing', free: true, brief: 'Press “Run it on the board” above, or type commands here yourself.' }]);
};

/* Day 15: orthographic projection */
W.proj = el => {
  lab(el);
  const st = form(el, [{ k: 'p', t: 'seg', o: [['1', 'First angle (ISO · India, IS SP 46)'], ['3', 'Third angle (ASME · USA)']], v: '1' }, { k: 'lb', t: 'chk', l: 'Show view names', v: true }], draw);
  const box = div(el), out = div(el, 'out');
  const sc = 2.2;
  const front = [[0, 0], [60, 0], [60, 15], [20, 15], [20, 40], [0, 40]];
  function view(x, y, type, name, pos) {
    const P = q => [x + q[0] * sc, y - q[1] * sc]; let s = '';
    if (type === 'front') s += `<polygon class="fb" points="${pts(front.map(P))}"/>`;
    if (type === 'top') { s += `<rect class="fb" x="${x}" y="${y - 30 * sc}" width="${60 * sc}" height="${30 * sc}"/><line class="k" x1="${x + 20 * sc}" y1="${y - 30 * sc}" x2="${x + 20 * sc}" y2="${y}"/>`; }
    if (type === 'right' || type === 'left') { s += `<rect class="fb" x="${x}" y="${y - 40 * sc}" width="${30 * sc}" height="${40 * sc}"/><line class="k ${type === 'left' ? 'dash' : ''}" x1="${x}" y1="${y - 15 * sc}" x2="${x + 30 * sc}" y2="${y - 15 * sc}"/>`; }
    if (st.lb) s += `<text x="${x}" y="${y + 18}" class="bt">${name}</text><text x="${x}" y="${y + 33}" class="s">${pos || ''}</text>`; return s;
  }
  function symbol(x, y, first) {
    const tr = first ? [[0, 8], [0, 32], [40, 38], [40, 2]] : [[0, 2], [0, 38], [40, 32], [40, 8]];
    const tx = first ? x : x, cx = x + 70;
    return `<polygon class="k" points="${pts(tr.map(q => [tx + q[0], y + q[1]]))}"/><circle class="k" cx="${cx}" cy="${y + 20}" r="18"/><circle class="k" cx="${cx}" cy="${y + 20}" r="12"/><line class="cl" x1="${x - 6}" y1="${y + 20}" x2="${cx + 24}" y2="${y + 20}"/>`;
  }
  function draw() {
    const fx = 300, fy = 240, first = st.p === '1', gap = 110; let s = `<svg viewBox="0 0 760 450">`;
    s += view(fx, fy, 'front', 'Front view', 'centre');
    const L = fx - gap - 30 * sc, Rr = fx + 60 * sc + gap;
    if (first) { s += view(fx, fy + 55 + 30 * sc, 'top', 'Top view', 'below the front'); s += view(L, fy, 'right', 'Right view', 'on the LEFT'); s += view(Rr, fy, 'left', 'Left view', 'on the RIGHT'); }
    else { s += view(fx, fy - 40 * sc - 55, 'top', 'Top view', 'above the front'); s += view(Rr, fy, 'right', 'Right view', 'on the right'); s += view(L, fy, 'left', 'Left view', 'on the left'); }
    s += symbol(620, 370, first) + `<text x="600" y="435" class="s">${first ? 'First-angle symbol' : 'Third-angle symbol'}</text></svg>`;
    box.innerHTML = s;
    out.textContent = (first ? 'First angle: the object sits between you and the paper. Each view is projected THROUGH the object onto the plane behind it, so the top view lands BELOW and the right view lands on the LEFT.\nSymbol: the cone\'s big end faces the circles.' : 'Third angle: the paper is a glass box between you and the object. Each view is drawn on the side you looked from: top ABOVE, right on the RIGHT.\nSymbol: the cone\'s small end faces the circles.') + '\nThe views themselves are identical — only where they are placed changes. Dashed = hidden edge.\nAutoCAD does not enforce either system: you place the views, so put the right symbol in the title block.';
  }
  draw();
};

/* Day 19: feature control frame builder */
const GDT = [
  ['straight', 'Straightness', 'form', 'no'], ['flat', 'Flatness', 'form', 'no'], ['circ', 'Circularity (roundness)', 'form', 'no'], ['cyl', 'Cylindricity', 'form', 'no'],
  ['pline', 'Profile of a line', 'profile', 'opt'], ['psurf', 'Profile of a surface', 'profile', 'opt'],
  ['ang', 'Angularity', 'orientation', 'yes'], ['perp', 'Perpendicularity', 'orientation', 'yes'], ['par', 'Parallelism', 'orientation', 'yes'],
  ['pos', 'Position', 'location', 'yes'], ['conc', 'Concentricity (ISO; removed in ASME Y14.5-2018)', 'location', 'yes'], ['sym', 'Symmetry (ISO; removed in ASME Y14.5-2018)', 'location', 'yes'],
  ['crun', 'Circular runout', 'runout', 'yes'], ['trun', 'Total runout', 'runout', 'yes']
];
function gsym(k, x, y) {
  const S = 'class="k" style="stroke-width:2"';
  switch (k) {
    case 'straight': return `<line ${S} x1="${x - 10}" y1="${y}" x2="${x + 10}" y2="${y}"/>`;
    case 'flat': return `<polygon ${S} points="${x - 11},${y + 6} ${x + 5},${y + 6} ${x + 11},${y - 6} ${x - 5},${y - 6}"/>`;
    case 'circ': return `<circle ${S} cx="${x}" cy="${y}" r="9"/>`;
    case 'cyl': return `<circle ${S} cx="${x}" cy="${y}" r="7"/><line ${S} x1="${x - 11}" y1="${y + 9}" x2="${x - 3}" y2="${y - 9}"/><line ${S} x1="${x + 3}" y1="${y + 9}" x2="${x + 11}" y2="${y - 9}"/>`;
    case 'pline': return `<path ${S} d="M${x - 10},${y + 6} A10,10 0 0 1 ${x + 10},${y + 6}"/>`;
    case 'psurf': return `<path ${S} d="M${x - 10},${y + 6} A10,10 0 0 1 ${x + 10},${y + 6} Z"/>`;
    case 'ang': return `<path ${S} d="M${x + 10},${y + 8} L${x - 10},${y + 8} L${x + 8},${y - 8}"/>`;
    case 'perp': return `<path ${S} d="M${x - 10},${y + 8} L${x + 10},${y + 8} M${x},${y + 8} L${x},${y - 10}"/>`;
    case 'par': return `<path ${S} d="M${x - 9},${y + 8} L${x - 1},${y - 8} M${x + 1},${y + 8} L${x + 9},${y - 8}"/>`;
    case 'pos': return `<circle ${S} cx="${x}" cy="${y}" r="6"/><path ${S} d="M${x - 11},${y} L${x + 11},${y} M${x},${y - 11} L${x},${y + 11}"/>`;
    case 'conc': return `<circle ${S} cx="${x}" cy="${y}" r="9"/><circle ${S} cx="${x}" cy="${y}" r="4"/>`;
    case 'sym': return `<path ${S} d="M${x - 6},${y - 7} L${x + 6},${y - 7} M${x - 11},${y} L${x + 11},${y} M${x - 6},${y + 7} L${x + 6},${y + 7}"/>`;
    case 'crun': return `<path ${S} d="M${x - 7},${y + 9} L${x + 7},${y - 7}"/>${arrow(x + 8, y - 8, -PI / 4, 8)}`;
    case 'trun': return `<path ${S} d="M${x - 11},${y + 9} L${x + 9},${y + 9} M${x - 9},${y + 9} L${x + 1},${y - 5} M${x - 1},${y + 9} L${x + 9},${y - 5}"/>${arrow(x + 2, y - 6, -PI / 4, 7)}${arrow(x + 10, y - 6, -PI / 4, 7)}`;
  }
  return '';
}
W.fcf = el => {
  lab(el);
  const st = form(el, [
    { k: 's', t: 'sel', l: 'Characteristic', o: GDT.map(g => [g[0], g[1]]), v: 'pos' },
    { k: 'dia', t: 'chk', l: 'Ø zone', v: true },
    { k: 'tol', t: 'num', l: 'Tolerance', v: 0.1, min: 0, s: 0.005 },
    { k: 'mod', t: 'sel', l: 'Material condition', o: [['', 'RFS (none)'], ['M', 'Ⓜ MMC'], ['L', 'Ⓛ LMC']], v: 'M' },
    { k: 'd1', t: 'sel', l: 'Primary datum', o: ['', 'A', 'B', 'C'], v: 'A' },
    { k: 'd2', t: 'sel', l: 'Secondary', o: ['', 'A', 'B', 'C'], v: 'B' },
    { k: 'd3', t: 'sel', l: 'Tertiary', o: ['', 'A', 'B', 'C'], v: 'C' }
  ], draw);
  const box = div(el), out = div(el, 'out'); out.style.whiteSpace = 'normal';
  function draw() {
    const g = GDT.find(x => x[0] === st.s), datums = [st.d1, st.d2, st.d3].filter(Boolean);
    let x = 20, y = 30, H = 40, s = `<svg viewBox="0 0 520 110">`;
    const cell = (w, inner) => { const r = `<rect class="k" x="${x}" y="${y}" width="${w}" height="${H}" style="fill:var(--card)"/>` + inner(x + w / 2, y + H / 2); x += w; return r; };
    s += cell(46, (cx, cy) => gsym(st.s, cx, cy));
    const t = (st.dia ? 'Ø' : '') + st.tol;
    s += cell(40 + t.length * 9 + (st.mod ? 26 : 0), (cx, cy) => `<text x="${cx - (st.mod ? 12 : 0)}" y="${cy + 6}" text-anchor="middle" style="font-size:18px">${t}</text>` + (st.mod ? `<circle class="k" cx="${cx + t.length * 4.5 + 4}" cy="${cy}" r="10" style="stroke-width:1.5"/><text x="${cx + t.length * 4.5 + 4}" y="${cy + 5}" text-anchor="middle" style="font-size:13px;font-weight:700">${st.mod}</text>` : ''));
    datums.forEach(d => s += cell(40, (cx, cy) => `<text x="${cx}" y="${cy + 6}" text-anchor="middle" style="font-size:18px">${d}</text>`));
    s += '</svg>'; box.innerHTML = s;
    const err = [];
    if (g[3] === 'no' && datums.length) err.push(`${g[1]} is a form tolerance — it controls the feature by itself and must not reference datums.`);
    if (g[3] === 'yes' && !datums.length) err.push(`${g[1]} needs at least one datum reference.`);
    if (new Set(datums).size !== datums.length) err.push('The same datum letter is repeated.');
    if (st.mod && (g[2] === 'runout' || ['flat', 'circ', 'cyl', 'pline', 'psurf'].includes(g[0]))) err.push(`Ⓜ/Ⓛ cannot be applied to ${g[1].toLowerCase()} — it controls surfaces, not features of size.`);
    if (st.dia && ['flat', 'circ', 'cyl', 'pline', 'psurf', 'crun', 'trun', 'sym'].includes(g[0])) err.push(`A Ø tolerance zone does not apply to ${g[1].toLowerCase()} (its zone is between two lines, surfaces or circles).`);
    const meaning = { form: 'Form: controls the shape of a single feature — no datums.', profile: 'Profile: controls a line or surface against its true (basic) profile; datums optional.', orientation: 'Orientation: controls tilt relative to datums, not location.', location: 'Location: controls where a feature is relative to the datum reference frame.', runout: 'Runout: controls a surface as the part rotates about a datum axis.' }[g[2]];
    out.innerHTML = `<b>${g[1]}</b> — ${meaning}<br>${err.length ? err.map(e => `<b style="color:var(--acc2)">⚠ ${e}</b>`).join('<br>') : '✓ Valid frame.'}${st.s === 'pos' && st.mod === 'M' ? '<br>At MMC the hole gets a bonus tolerance: the further the actual hole is from its smallest size, the more position error is allowed.' : ''}<br><span class="hint">AutoCAD: type TOL (TOLERANCE), click the Sym box for the symbol, the first Tolerance box for Ø, and enter the datums. Use MLEADER or QLEADER to attach the frame to an edge.</span>`;
  }
  draw();
};

/* ---------------- chart helper (linear or log axes) ---------------- */
function ticks(a, b, n) {
  const span = b - a, step0 = span / (n || 5), mag = Math.pow(10, Math.floor(Math.log10(step0))), f = step0 / mag;
  const step = (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * mag, out = [];
  for (let v = Math.ceil(a / step) * step; v <= b + step * 1e-6; v += step) out.push(+v.toFixed(10));
  return out;
}
let chartId = 0;
function chart(o) {
  const W = o.w || 540, H = o.h || 300, L = o.l || 58, R = o.r || 26, T = 14, B = 42;
  const tx = v => o.logx ? Math.log10(v) : v, ty = v => o.logy ? Math.log10(v) : v;
  const X = v => L + (tx(v) - tx(o.x[0])) / (tx(o.x[1]) - tx(o.x[0])) * (W - L - R);
  const Y = v => H - B - (ty(v) - ty(o.y[0])) / (ty(o.y[1]) - ty(o.y[0])) * (H - B - T);
  const id = 'cl' + (++chartId);
  let s = `<svg viewBox="0 0 ${W} ${H}"><defs><clipPath id="${id}"><rect x="${L}" y="${T}" width="${W - L - R}" height="${H - B - T}"/></clipPath></defs>`;
  const xt = o.logx ? decades(o.x) : ticks(o.x[0], o.x[1], o.nx || 6), yt = o.logy ? decades(o.y) : ticks(o.y[0], o.y[1], o.ny || 5);
  xt.forEach(v => { s += `<line x1="${X(v)}" y1="${T}" x2="${X(v)}" y2="${H - B}" style="stroke:var(--rule)"/><text x="${X(v)}" y="${H - B + 16}" text-anchor="middle" class="s">${tk(v)}</text>`; });
  yt.forEach(v => { s += `<line x1="${L}" y1="${Y(v)}" x2="${W - R}" y2="${Y(v)}" style="stroke:var(--rule)"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" class="s">${tk(v)}</text>`; });
  s += `<line class="d" x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}"/><line class="d" x1="${L}" y1="${T}" x2="${L}" y2="${H - B}"/>`;
  if (o.xl) s += `<text x="${(L + W - R) / 2}" y="${H - 6}" text-anchor="middle" class="s">${o.xl}</text>`;
  if (o.yl) s += `<text x="12" y="${(T + H - B) / 2}" text-anchor="middle" class="s" transform="rotate(-90 12 ${(T + H - B) / 2})">${o.yl}</text>`;
  s += `<g clip-path="url(#${id})">`;
  (o.series || []).forEach(se => { if (se.p.length) s += `<polyline class="${se.c || 'b'}${se.dash ? ' dash' : ''}" style="${se.w ? 'stroke-width:' + se.w : ''}" points="${se.p.filter(p => Number.isFinite(p[0]) && Number.isFinite(p[1])).map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}"/>`; });
  if (o.extra) s += o.extra(X, Y);
  s += `</g>`;
  (o.labels || []).forEach(l => { s += `<text x="${X(l[0]) + (l[3] || 0)}" y="${Y(l[1]) + (l[4] || 0)}" class="${l[5] || 'bt'}" text-anchor="${l[6] || 'start'}">${l[2]}</text>`; });
  (o.pts || []).forEach(p => { s += `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${p[2] || 6}" class="${p[3] || 'fa'}" style="stroke:var(--card);stroke-width:2"/>`; });
  return s + '</svg>';
}
function decades(r) { const out = []; for (let e = Math.ceil(Math.log10(r[0]) - 1e-9); e <= Math.log10(r[1]) + 1e-9; e++) out.push(Math.pow(10, e)); return out; }
function tk(v) { const a = Math.abs(v); if (a >= 1e5 || (a > 0 && a < 1e-3)) { const e = Math.round(Math.log10(a)); return Math.abs(v - Math.pow(10, e)) < 1e-9 * a ? '10' + sup(e) : v.toExponential(0); } return (+v.toPrecision(6)).toLocaleString('en-IN'); }
function sup(e) { return String(e).split('').map(c => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]).join(''); }
function lin(a, b, n) { const o = []; for (let i = 0; i <= n; i++) o.push(a + (b - a) * i / n); return o; }
function interp(x, xs, ys) { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; }
function verdict(n, lo, hi) { return !Number.isFinite(n) ? '' : n < 1 ? '  ⚠ FAILS' : n < (lo || 1.5) ? '  ⚠ low' : n > (hi || 4) ? '  — over-designed?' : '  ✓ OK'; }
const STD_D = [10, 12, 14, 16, 18, 20, 22, 25, 28, 30, 32, 35, 38, 40, 42, 45, 48, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110, 120, 125, 130, 140, 150, 160, 170, 180, 190, 200, 220, 240, 250];
const nextStd = d => STD_D.find(v => v >= d - 1e-9) || Math.ceil(d / 10) * 10;
const G = 9.81;

/* Day 19: ISO 286 fits */
const STEPS = [0, 3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500];
const ITM = { 5: 7, 6: 10, 7: 16, 8: 25, 9: 40, 10: 64, 11: 100 };
function isoRange(D) { for (let i = 1; i < STEPS.length; i++) if (D <= STEPS[i]) return [STEPS[i - 1], STEPS[i]]; return [400, 500]; }
function isoIT(D, g) { const r = isoRange(D), Dm = Math.sqrt(Math.max(1, r[0]) * r[1]), i = 0.45 * Math.cbrt(Dm) + 0.001 * Dm; return Math.round(ITM[g] * i); }
function shaftDev(D, L, g) {   /* returns [es, ei] in µm */
  const r = isoRange(D), Dm = Math.sqrt(Math.max(1, r[0]) * r[1]), IT = isoIT(D, g);
  let es, ei;
  switch (L) {
    case 'd': es = -16 * Math.pow(Dm, 0.44); break; case 'e': es = -11 * Math.pow(Dm, 0.41); break; case 'f': es = -5.5 * Math.pow(Dm, 0.41); break;
    case 'g': es = -2.5 * Math.pow(Dm, 0.34); break; case 'h': es = 0; break; case 'js': return [IT / 2, -IT / 2];
    case 'k': ei = (g >= 4 && g <= 7) ? 0.6 * Math.cbrt(Dm) : 0; break; case 'm': ei = isoIT(D, 7) - isoIT(D, 6); break; case 'n': ei = 5 * Math.pow(Dm, 0.34); break;
    case 'p': ei = isoIT(D, 7) + Math.min(5, Math.max(0, Math.round(Math.log(Dm) * 0.6 - 0.9))); break;
    case 's': ei = Dm <= 50 ? isoIT(D, 8) + Math.min(4, Math.max(1, Math.round(Dm / 15))) : isoIT(D, 7) + 0.4 * Dm; break;
  }
  if (es !== undefined) { es = Math.round(es); return [es, es - IT]; }
  ei = Math.round(ei); return [ei + IT, ei];
}
function holeDev(D, L, g) { const IT = isoIT(D, g); if (L === 'H') return [IT, 0]; if (L === 'JS') return [IT / 2, -IT / 2]; const s = shaftDev(D, L.toLowerCase(), g); return [-s[0] + IT, -s[0]]; }
SW.iso = { isoIT, shaftDev, holeDev };
W.fits = el => {
  lab(el);
  const st = form(el, [{ k: 'D', t: 'num', l: 'Basic size', v: 40, min: 1, max: 500, u: 'mm' }, { k: 'H', t: 'sel', l: 'Hole', o: ['H', 'G', 'F', 'JS'], v: 'H' }, { k: 'Hg', t: 'sel', l: 'IT', o: ['6', '7', '8', '9', '11'], v: '7' }, { k: 's', t: 'sel', l: 'Shaft', o: ['d', 'e', 'f', 'g', 'h', 'js', 'k', 'm', 'n', 'p', 's'], v: 'g' }, { k: 'sg', t: 'sel', l: 'IT', o: ['5', '6', '7', '8', '9', '11'], v: '6' }, { k: 'pre', t: 'sel', l: 'Common fit', o: [['', '— pick —'], ['H11/c11', 'H11/c11 loose running'], ['H9/d9', 'H9/d9 free running'], ['H8/f7', 'H8/f7 close running'], ['H7/g6', 'H7/g6 sliding'], ['H7/h6', 'H7/h6 locational clearance'], ['H7/k6', 'H7/k6 transition'], ['H7/n6', 'H7/n6 transition (tighter)'], ['H7/p6', 'H7/p6 locational interference'], ['H7/s6', 'H7/s6 press (medium drive)']], v: '' }], k => { if (k === 'pre' && st.pre) { const m = st.pre.match(/([A-Z]+)(\d+)\/([a-z]+)(\d+)/); if (m[3] === 'c') { m[3] = 'd'; } st.H = m[1]; st.Hg = m[2]; st.s = m[3]; st.sg = m[4]; ['H', 'Hg', 's', 'sg'].forEach(q => st._el[q].value = st[q]); } draw(); });
  const row = div(el, 'row'), box = div(row), out = div(row, 'out');
  function draw() {
    const D = Math.min(500, Math.max(1, st.D)), h = holeDev(D, st.H, +st.Hg), s = shaftDev(D, st.s, +st.sg);
    const cmax = h[0] - s[1], cmin = h[1] - s[0], type = cmin >= 0 ? 'CLEARANCE fit' : cmax <= 0 ? 'INTERFERENCE fit' : 'TRANSITION fit';
    const lo = Math.min(h[1], s[1], 0) - 10, hi = Math.max(h[0], s[0], 0) + 10;
    box.innerHTML = chart({ x: [0, 4], y: [lo, hi], w: 360, h: 320, nx: 1, yl: 'deviation from basic size, µm', extra: (X, Y) => `<line class="k" x1="${X(0)}" y1="${Y(0)}" x2="${X(4)}" y2="${Y(0)}"/><text x="${X(3.95)}" y="${Y(0) - 5}" text-anchor="end" class="s">zero line = ${D} mm</text><rect x="${X(0.6)}" y="${Y(h[0])}" width="${X(1.8) - X(0.6)}" height="${Math.max(2, Y(h[1]) - Y(h[0]))}" class="fb"/><text x="${X(1.2)}" y="${Y(h[0]) - 6}" text-anchor="middle" class="bt">hole ${st.H}${st.Hg}</text><rect x="${X(2.2)}" y="${Y(s[0])}" width="${X(3.4) - X(2.2)}" height="${Math.max(2, Y(s[1]) - Y(s[0]))}" class="fo"/><text x="${X(2.8)}" y="${Y(s[1]) + 16}" text-anchor="middle" class="ot">shaft ${st.s}${st.sg}</text>` });
    const mm = v => fmt(D + v / 1000, 3);
    out.textContent = `${D} ${st.H}${st.Hg}/${st.s}${st.sg}   (size range ${isoRange(D).join('–')} mm)\nIT${st.Hg} = ${isoIT(D, +st.Hg)} µm   IT${st.sg} = ${isoIT(D, +st.sg)} µm\n\nHole  ${st.H}${st.Hg}: ${h[0] >= 0 ? '+' : ''}${h[0]} / ${h[1] >= 0 ? '+' : ''}${h[1]} µm  →  ${mm(h[1])} … ${mm(h[0])} mm\nShaft ${st.s}${st.sg}: ${s[0] >= 0 ? '+' : ''}${s[0]} / ${s[1] >= 0 ? '+' : ''}${s[1]} µm  →  ${mm(s[1])} … ${mm(s[0])} mm\n\n${type}\nMaximum ${cmax >= 0 ? 'clearance' : 'interference'}  ${Math.abs(cmax)} µm\nMinimum ${cmin >= 0 ? 'clearance' : 'interference'}  ${Math.abs(cmin)} µm\n\nDeviations are computed from the ISO 286-1 formulas and rounded; a printed table can differ by a few µm (most for p and s shafts, whose tables use finer size steps). Check the table before releasing a drawing.`;
  }
  draw();
};

/* Day 28: exam + certificate */
W.exam = el => {
  lab(el); const data = JSON.parse($('#' + el.dataset.src).textContent), q = div(el);
  const key = el.dataset.key || 'exam';
  quiz(q, data, key, (g, n) => { store.set(key + 'score', [g, n]); cert && cert._upd && cert._upd(); });
};
let cert = null;
W.cert = el => {
  lab(el); cert = el;
  const nmIn = document.createElement('input'); nmIn.type = 'text'; nmIn.placeholder = 'Your name'; nmIn.value = store.get('name', ''); nmIn.style.maxWidth = '300px';
  const c = div(el, 'ctl'); c.appendChild(nmIn); const pb = document.createElement('button'); pb.textContent = '🖨 Print certificate'; c.appendChild(pb);
  const card = div(el, 'cert');
  const d0 = +(el.dataset.from || 1), d1 = +(el.dataset.to || 28), tot = d1 - d0 + 1, key = el.dataset.key || 'exam';
  const title = el.dataset.title || '28-Day AutoCAD Course', topics = el.dataset.topics || 'precise 2D drawing, editing, layers, views, dimensions, tolerances, blocks, layouts and plotting';
  el._upd = () => {
    const dm = doneMap(); let n = 0; for (let i = d0; i <= d1; i++) if (dm[i]) n++;
    const sc = store.get(key + 'score', null);
    card.innerHTML = `<div class="series" style="letter-spacing:.2em;color:var(--soft)">CERTIFICATE OF COMPLETION</div><h2>${esc(title)}</h2><p>This is to certify that</p><div class="nm">${esc(nmIn.value || 'Your name')}</div><p>has worked through <b>${n} of ${tot}</b> days of ${esc(topics)}${sc ? `, and scored <b>${sc[0]} / ${sc[1]}</b> in the final assessment` : ''}.</p><p class="hint">${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · haivijayanand.github.io/autocad</p>${n < tot || !sc ? `<p class="hint">(Complete all ${tot} days and the final assessment to make it count.)</p>` : ''}<p class="hint">A course-completion certificate — not an official Autodesk certification.</p>`;
  };
  nmIn.oninput = () => { store.set('name', nmIn.value); el._upd(); };
  pb.onclick = () => { document.body.classList.add('printcert'); window.print(); setTimeout(() => document.body.classList.remove('printcert'), 500); };
  el._upd();
};

/* ---------------- shared helpers ---------------- */
function copyText(t, btn) { const done = () => { if (btn) { const o = btn.textContent; btn.textContent = '✓ Copied'; setTimeout(() => btn.textContent = o, 1200); } }; try { navigator.clipboard.writeText(t).then(done, () => fallbackCopy(t, done)); } catch (e) { fallbackCopy(t, done); } }
function fallbackCopy(t, done) { const ta = document.createElement('textarea'); ta.value = t; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) { } ta.remove(); done(); }
function copyButtons() { $$('pre.tpl').forEach(p => { if (p._cb) return; p._cb = 1; const b = document.createElement('button'); b.className = 'btn'; b.textContent = '📋 Copy template'; b.style.margin = '0 0 12px'; b.onclick = () => copyText(p.textContent, b); p.after(b); }); }
function codeBox(host) { const pre = document.createElement('pre'); pre.className = 'code'; host.appendChild(pre); const b = document.createElement('button'); b.className = 'btn'; b.textContent = '📋 Copy'; b.onclick = () => copyText(pre.textContent, b); host.appendChild(b); return pre; }


/* ---------------- boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  const tb = $('.toolbar');
  if (tb) {
    const b = id => $('#' + id, tb);
    b('sbBtn') && (b('sbBtn').onclick = toggleSidebar); b('themeBtn') && (b('themeBtn').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark')); b('fsBtn') && (b('fsBtn').onclick = fullscreen);
  }
  buildToc(); doneBar(); steps(); initQuizzes(); hub(); refreshAll(); copyButtons();
  $$('.widget').forEach(el => { const f = W[el.dataset.w]; if (!f) return; try { f(el); } catch (e) { el.textContent = 'This lab failed to load: ' + e.message; console.error(e); } });
  document.addEventListener('fullscreenchange', () => setTimeout(SW.redraw, 100));
});
})();

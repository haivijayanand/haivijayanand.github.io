/*
TOOL:    diploma-mech/assets/dm.js — shared engine for the Diploma Mechanical Course: page shell, progress, quiz, exam, certificate and interactive labs
FAMILY:  diploma-mech
VERSION: 1.4.0
DATE:    2026-12-16
CHAT:    Diploma mechanical syllabus summary and GitHub course
CHANGES: 1.4.0 - first year added: lessons carry a label (F1-F59), contents list shows the current semester, next and previous follow the
                 semester order, Continue goes on from the last finished lesson
         1.3.0 - course length 108 lessons (Semester VI)
         1.2.0 - helpers shared as SW.lib for dm5.js (Semester V labs); certificate can count core lessons plus one elective
         1.1.0 - Semester IV: 17 new labs (gas processes, air cycles, compressor, combustion, valve timing, engine trial, tool life,
                 quick return, indexing, process chooser, batch cost, DC, AC, stepper, rectifier, logic + ladder, fits) and two record checkers
         1.0.0 - first version; page shell, quiz, certificate, forms and charts adapted from machine-design/assets/md.js 1.0.0;
                 22 new Semester III labs
STATUS:  working
*/
(function () {
'use strict';
const SW = window.SW = window.SW || {};
SW.version = '1.4.0';
const ND = () => (window.SW_DAYS ? SW_DAYS.length : 168);
/* lesson numbers are permanent (they key the saved progress); SW_NAV gives the teaching order and the label on show */
const lbl = n => (window.SW_DAYS && SW_DAYS[n - 1] && SW_DAYS[n - 1][2]) || String(n), ORDER = () => (window.SW_NAV ? SW_NAV.order : window.SW_DAYS ? SW_DAYS.map((_, i) => i + 1) : []);
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const store = {
  get(k, d) { try { const v = localStorage.getItem('dme:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('dme:' + k, JSON.stringify(v)); } catch (e) { } }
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
    const sem = window.SW_NAV && SW_NAV.sems.find(q => DAY >= q[1] && DAY <= q[2]), ids = sem ? ORDER().filter(n => n >= sem[1] && n <= sem[2]) : ORDER();
    h += '<b style="margin-top:16px">' + (sem ? sem[0] + ': ' : '') + ids.length + (ids.length === 1 ? ' lesson' : ' lessons') + '</b><div class="days">' + ids.map(n => `<a href="${SW_DAYS[n - 1][0]}" title="Lesson ${lbl(n)}: ${esc(SW_DAYS[n - 1][1])}" class="${dm[n] ? 'done' : ''} ${DAY === n ? 'cur' : ''}">${lbl(n)}</a>`).join('') + '</div>';
    h += '<p class="hint" style="font-size:12.5px;color:var(--soft);margin-top:12px">Keys: <kbd>M</kbd> contents · <kbd>F</kbd> full screen · <kbd>T</kbd> theme · <kbd>P</kbd> play · <kbd>S</kbd> step · <kbd>X</kbd> pause · <kbd>[</kbd> <kbd>]</kbd> previous / next lesson</p>';
  }
  toc.innerHTML = h;
  const links = $$('a[href^="#"]', toc);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); } }), { rootMargin: '-40% 0px -55% 0px' });
  hs.forEach(h2 => io.observe(h2.parentElement));
}
function doneBar() {
  $$('.donebar').forEach(b => {
    const btn = $('button', b), upd = () => { const on = !!doneMap()[DAY]; btn.classList.toggle('on', on); btn.textContent = on ? '✓ Lesson ' + lbl(DAY) + ' completed — click to undo' : 'Mark Lesson ' + lbl(DAY) + ' as complete'; };
    btn.onclick = () => { const m = doneMap(); if (m[DAY]) delete m[DAY]; else m[DAY] = new Date().toISOString().slice(0, 10); store.set('done', m); $$('.donebar button').forEach(() => { }); refreshAll(); };
    b._upd = upd; upd();
  });
}
function refreshAll() { $$('.donebar').forEach(b => b._upd && b._upd()); buildToc(); hub(); const p = $('.toolbar .prog'); if (p) p.textContent = Object.keys(doneMap()).length + ' / ' + ND() + ' lessons done'; }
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
  if (pb) pb.innerHTML = `<div class="pbar"><i style="width:${n / ND() * 100}%"></i></div><p>${n} of ${ND()} lessons complete${n ? ' · next: <a href="' + nextDay(dm) + '">continue</a>' : ''}</p>`;
}
function nextDay(dm) { const O = ORDER(); if (!O.length) return '#'; let k = -1; O.forEach((n, i) => { if (dm[n]) k = i; }); const n = O.slice(k + 1).find(q => !dm[q]) || O.find(q => !dm[q]) || O[O.length - 1]; return SW_DAYS[n - 1][0]; }
SW.resetProgress = () => { if (confirm('Clear all progress, ticks and quiz scores stored in this browser?')) { try { Object.keys(localStorage).filter(k => k.startsWith('dme:')).forEach(k => localStorage.removeItem(k)); } catch (e) { } location.reload(); } };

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
    sc.textContent = `Score: ${got} / ${ans}` + (ans === data.length ? (got === data.length ? ' — perfect!' : got / data.length >= 0.7 ? ' — well done.' : ' — revise the lesson and try again.') : '');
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
  else if ((k === '[' || k === ']') && window.SW_DAYS && DAY) { const O = ORDER(), n = O[O.indexOf(DAY) + (k === ']' ? 1 : -1)]; if (n) location.href = SW_DAYS[n - 1][0]; }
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
/* exam + certificate */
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
  const d0 = +(el.dataset.from || 1), d1 = +(el.dataset.to || 168), el2 = JSON.parse(el.dataset.electives || '[]'), inEl = i => el2.some(q => i >= q[1] && i <= q[2]), tot = d1 - d0 + 1 - el2.reduce((a, q) => a + q[2] - q[1] + 1, 0) + (el2.length ? el2[0][2] - el2[0][1] + 1 : 0), key = el.dataset.key || 'exam';
  const title = el.dataset.title || 'Diploma Mechanical Course: Semester III', topics = el.dataset.topics || 'Strength of Materials, Manufacturing Technology I, Fluid Mechanics and Fluid Power, and the four Semester III practicals';
  el._upd = () => {
    const dm = doneMap(); let n = 0; for (let i = d0; i <= d1; i++) if (dm[i] && !inEl(i)) n++;
    let pick = null; el2.forEach(q => { let k = 0; for (let i = q[1]; i <= q[2]; i++) if (dm[i]) k++; if (k && (!pick || k > pick[1])) pick = [q[0], k]; }); if (pick) n += pick[1];
    const sc = store.get(key + 'score', null);
    card.innerHTML = `<div class="series" style="letter-spacing:.2em;color:var(--soft)">CERTIFICATE OF COMPLETION</div><h2>${esc(title)}</h2><p>This is to certify that</p><div class="nm">${esc(nmIn.value || 'Your name')}</div><p>has worked through <b>${n} of ${tot}</b> lessons of ${esc(topics)}${pick ? ', with the elective ' + esc(pick[0]) : ''}${sc ? `, and scored <b>${sc[0]} / ${sc[1]}</b> in the final assessment` : ''}.</p><p class="hint">${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · haivijayanand.github.io/diploma-mech</p>${n < tot || !sc ? `<p class="hint">(Complete all ${tot} lessons and the final assessment to make it count.)</p>` : ''}<p class="hint">A course-completion certificate — not a diploma, mark sheet or board certificate.</p>`;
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
const today = () => new Date().toISOString().slice(0, 10);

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

/* ---------------- lab helpers ---------------- */
const R = (k, l, v, min, max, u, s) => ({ k, t: 'range', l, v, min, max, u, s: s || 1 });
const Nn = (k, l, v, u) => ({ k, t: 'num', l, v, u });
const Sel = (k, l, v, o) => ({ k, t: 'sel', l, v, o });
function setup(el, defs, draw, init) {            // controls on top, picture left, results right
  lab(el); const st = form(el, defs, () => go()); const row = div(el, 'row'), box = div(row), out = div(row, 'out');
  const go = () => draw(st, box, out); if (init) init(st, go); go(); return { st, go, box, out };
}
const svg = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}">${HATCH}${s}</svg>`;
const line = (x1, y1, x2, y2, c) => `<line class="${c || 'k'}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const rect = (x, y, w, h, c) => `<rect class="${c || 'fb'}" x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}"/>`;
const text = (x, y, t, c, a) => `<text x="${x}" y="${y}" class="${c || ''}" text-anchor="${a || 'middle'}">${t}</text>`;
const circ = (x, y, r, c) => `<circle class="${c || 'k'}" cx="${x}" cy="${y}" r="${r}"/>`;
const vec = (x1, y1, x2, y2, c) => line(x1, y1, x2, y2, c) + arrow(x2, y2, Math.atan2(y2 - y1, x2 - x1), 12);

/* L1 resultant of concurrent forces */
W.forces = el => setup(el, [R('F1', 'F₁', 60, 0, 100, 'kN'), R('a1', 'θ₁', 0, 0, 360, '°'), R('F2', 'F₂', 40, 0, 100, 'kN'), R('a2', 'θ₂', 60, 0, 360, '°'), R('F3', 'F₃', 30, 0, 100, 'kN'), R('a3', 'θ₃', 150, 0, 360, '°')], (s, box, out) => {
  let X = 0, Y = 0, g = line(20, 180, 440, 180, 'cl') + line(230, 10, 230, 350, 'cl');
  [1, 2, 3].forEach(i => { const F = s['F' + i], a = rad(s['a' + i]), x = F * Math.cos(a), y = F * Math.sin(a); X += x; Y += y; if (F) g += vec(230, 180, 230 + x * 1.4, 180 - y * 1.4, 'b') + text(230 + x * 1.55, 180 - y * 1.55, 'F' + i, 'bt'); });
  const Rr = Math.hypot(X, Y), k = Math.min(1.4, 160 / (Rr || 1)), th = (deg(Math.atan2(Y, X)) + 360) % 360;
  if (Rr > 0.05) g += vec(230, 180, 230 + X * k, 180 - Y * k, 'o') + text(230 + X * k, 180 - Y * k - 10, 'R', 'ot');
  box.innerHTML = svg(460, 360, g);
  out.textContent = `ΣX = ΣF·cos θ = ${fmt(X)} kN\nΣY = ΣF·sin θ = ${fmt(Y)} kN\n\nR = √(ΣX² + ΣY²) = ${fmt(Rr)} kN\nDirection = ${fmt(Rr > 0.05 ? th : 0, 1)}° from +X (anticlockwise)\n\nEquilibrant: ${fmt(Rr)} kN, opposite to R.${Rr < 0.05 ? '\nThe forces are in equilibrium.' : ''}${k < 1.4 ? '\n(R is drawn to a smaller scale to fit.)' : ''}`;
});

/* virtual tensile test: L1 and practical */
const MAT = { ms: ['Mild steel', 200e3, 250, 410, 310, 28], cu: ['Copper', 110e3, 70, 220, 160, 42], al: ['Aluminium alloy', 70e3, 240, 310, 280, 12], ci: ['Cast iron', 110e3, 0, 200, 200, 0.6] };
function ssCurve(m) {                             // strain in %, stress in MPa (schematic beyond yield)
  const [, E, y, u, f, el] = MAT[m], p = [[0, 0]];
  if (!y) { for (let i = 1; i <= 20; i++) { const e = el * i / 20; p.push([e, u * (1 - Math.pow(1 - i / 20, 1.7))]); } return p; }
  const ey = y / E * 100; p.push([ey, y]); const es = m === 'ms' ? 2 : ey, eu = el * 0.65; if (m === 'ms') p.push([ey * 1.6, y * 0.95], [2, y * 0.96]);
  const y0 = m === 'ms' ? y * 0.96 : y;
  for (let i = 1; i <= 25; i++) { const t = i / 25; p.push([es + (eu - es) * t, y0 + (u - y0) * (1 - Math.pow(1 - t, 2.2))]); }
  for (let i = 1; i <= 12; i++) { const t = i / 12; p.push([eu + (el - eu) * t, u - (u - f) * t * t]); } return p;
}
W.tensile = el => {
  let t = 0, api; const d0 = 12, L0 = 60, A0 = PI / 4 * d0 * d0;
  api = setup(el, [Sel('m', 'Specimen (Ø12, gauge length 60 mm)', 'ms', Object.entries(MAT).map(([k, v]) => [k, v[0]])), R('z', 'Zoom on strain', 100, 2, 100, '%')], (s, box, out) => {
    if (api && api.last !== s.m) t = 0; if (api) api.last = s.m;
    const c = ssCurve(s.m), n = Math.min(c.length - 1, t), i = Math.floor(n), fr = n - i, a = c[i], b = c[Math.min(i + 1, c.length - 1)], e = a[0] + (b[0] - a[0]) * fr, sg = a[1] + (b[1] - a[1]) * fr, M = MAT[s.m], xm = M[5] * 1.08 * s.z / 100;
    box.innerHTML = chart({ x: [0, xm], y: [0, M[3] * 1.15], xl: 'strain, %', yl: 'stress, N/mm²', series: [{ p: c, c: 'd' }, { p: c.slice(0, i + 1).concat([[e, sg]]) }], pts: [[Math.min(e, xm), sg]] });
    out.textContent = `${M[0]}   A₀ = ${fmt(A0, 1)} mm²\nLoad        = ${fmt(sg * A0 / 1000, 2)} kN\nExtension   = ${fmt(e / 100 * L0, 3)} mm\nStress      = ${fmt(sg, 1)} N/mm²\nStrain      = ${fmt(e, 3)} %\n${n >= c.length - 1 ? `\nBROKEN.\nE = ${fmt(M[1] / 1000, 0)} kN/mm²  (slope of the straight part)\nYield stress    ${M[2] ? M[2] + ' N/mm²' : 'no yield point: brittle'}\nUltimate stress ${M[3]} N/mm²\nElongation      ${M[5]} %` : '\nPress Play to pull the specimen, or Step to take one reading at a time.'}\n\nTypical values; the curve shape is schematic.`;
  });
  api.last = 'ms'; const max = () => ssCurve(api.st.m).length - 1;
  animCtl($('.ctl', el), el, dt => { if (t >= max()) t = 0; t = Math.min(max(), t + dt * 5); api.go(); }, () => { t = t >= max() ? 0 : Math.floor(t) + 1; api.go(); });
};

/* L2 bars: simple, composite, thermal, impact */
W.bars = el => setup(el, [{ k: 'm', t: 'seg', v: 'comp', o: [['simple', 'Simple bar'], ['comp', 'Composite bar'], ['temp', 'Temperature'], ['imp', 'Falling load']] }, Nn('P', 'Load P', 30, 'kN'), Nn('L', 'Length L', 1000, 'mm'), Nn('d', 'Rod Ø', 20, 'mm'), Nn('di', 'Tube inner Ø', 30, 'mm'), Nn('D', 'Tube outer Ø', 40, 'mm'), Nn('dT', 'Rise ΔT', 40, '°C'), Nn('h', 'Drop height', 50, 'mm')], (s, box, out) => {
  const Es = 2e5, Ec = 1e5, A = PI / 4 * s.d ** 2, P = s.P * 1e3, show = { simple: 'PLd', comp: 'PLddiD', temp: 'LdT', imp: 'PLdh' }[s.m];
  ['P', 'L', 'd', 'di', 'D', 'dT', 'h'].forEach(k => { const on = { simple: ['P', 'L', 'd'], comp: ['P', 'L', 'd', 'di', 'D'], temp: ['L', 'dT'], imp: ['P', 'L', 'd', 'h'] }[s.m].includes(k); s._el[k].parentElement.style.display = on ? '' : 'none'; });
  let g = '', o = '';
  if (s.m === 'comp') {
    const At = PI / 4 * (s.D ** 2 - s.di ** 2), k = Es / Ec, sc = P / (A + k * At), ss = k * sc;
    g = rect(80, 70, 300, 25, 'fh') + rect(80, 165, 300, 25, 'fh') + rect(80, 112, 300, 36, 'fo') + rect(68, 60, 12, 140, 'fg') + rect(380, 60, 12, 140, 'fg') + vec(392, 130, 450, 130, 'b') + vec(68, 130, 10, 130, 'b') + text(230, 135, 'copper rod', 'ot') + text(230, 60, 'steel tube', '');
    o = `Same extension in both:  σs/Es = σc/Ec  →  σs = ${k}·σc\nLoad shared:  P = σs·As + σc·Ac\n\nAc = ${fmt(A, 1)} mm²   As = ${fmt(At, 1)} mm²\nσc = ${fmt(sc)} N/mm²\nσs = ${fmt(ss)} N/mm²\nδL = σs·L/Es = ${fmt(ss * s.L / Es, 4)} mm\n\nThe stiffer steel carries ${fmt(ss * At / P * 100, 0)} % of the load.${s.di < s.d || s.D <= s.di ? '\n⚠ Check the diameters: the rod must fit inside the tube.' : ''}`;
  } else if (s.m === 'temp') {
    const al = 12e-6, f = al * s.L * s.dT, sg = al * s.dT * Es;
    g = rect(60, 60, 14, 140, 'fh') + rect(386, 60, 14, 140, 'fh') + rect(74, 112, 312, 36, 'fo') + text(230, 135, '+' + fmt(s.dT) + ' °C', 'ot') + text(230, 220, 'steel bar held between rigid walls');
    o = `α (steel) = 12×10⁻⁶ /°C,  E = 2×10⁵ N/mm²\n\nFree expansion = α·ΔT·L = ${fmt(f, 3)} mm\nIf expansion is fully prevented:\nσ = α·ΔT·E = ${fmt(sg)} N/mm² (compressive)\n\nThe length cancels out: a long and a short bar\nget the same thermal stress.${sg > 250 ? '\n⚠ Above the yield stress of mild steel.' : ''}`;
  } else {
    const sg = P / A, dl = sg * s.L / Es, i = sg * (1 + Math.sqrt(1 + 2 * s.h * A * Es / (P * s.L)));
    g = rect(212, 20, 36, 190, 'fb') + rect(150, 8, 160, 12, 'fh') + (s.m === 'imp' ? rect(170, 110, 30, 24, 'fo') + rect(260, 110, 30, 24, 'fo') + rect(160, 210, 140, 10, 'fg') + text(330, 125, 'falling load', 'ot', 'start') : vec(230, 210, 230, 250, 'o'));
    o = s.m === 'simple' ? `A = ${fmt(A)} mm²\nσ = P/A = ${fmt(sg)} N/mm²\nStrain e = σ/E = ${fmt(sg / Es * 1e3, 4)} ×10⁻³\nδL = P·L/(A·E) = ${fmt(dl, 3)} mm\nδd = 0.3·e·d = ${fmt(0.3 * sg / Es * s.d, 5)} mm (μ = 0.3)${sg > 250 ? '\n⚠ Above yield of mild steel (250): the formula no longer holds.' : ''}` : `Gradual load:  σ = P/A = ${fmt(sg)} N/mm²\nSudden load:   σ = 2P/A = ${fmt(2 * sg)} N/mm²\nFalling ${s.h} mm:\nσ = (P/A)·[1 + √(1 + 2hAE/(PL))]\n  = ${fmt(i, 1)} N/mm²\n  = ${fmt(i / sg, 1)} × the gradual stress\nδL = ${fmt(i * s.L / Es, 3)} mm${i > 250 ? '\n⚠ Above yield of mild steel: the bar would stretch permanently.' : ''}`;
  }
  box.innerHTML = svg(460, 260, g); out.textContent = o;
});

/* L3 centroid and MI */
W.section = el => setup(el, [R('b1', 'Top flange width', 180, 0, 250, 'mm', 5), R('t1', 'Top thickness', 15, 5, 40, 'mm'), R('hw', 'Web depth', 150, 20, 250, 'mm', 5), R('tw', 'Web thickness', 20, 5, 60, 'mm'), R('b2', 'Bottom flange width', 180, 0, 250, 'mm', 5), R('t2', 'Bottom thickness', 30, 5, 40, 'mm')], (s, box, out) => {
  const p = []; let y = 0; if (s.b2) { p.push([s.b2, s.t2, s.t2 / 2]); y = s.t2; } p.push([s.tw, s.hw, y + s.hw / 2]); y += s.hw; if (s.b1) { p.push([s.b1, s.t1, y + s.t1 / 2]); y += s.t1; }
  const A = p.reduce((a, q) => a + q[0] * q[1], 0), yb = p.reduce((a, q) => a + q[0] * q[1] * q[2], 0) / A, Ix = p.reduce((a, q) => a + q[0] * q[1] ** 3 / 12 + q[0] * q[1] * (q[2] - yb) ** 2, 0), Iy = p.reduce((a, q) => a + q[1] * q[0] ** 3 / 12, 0);
  const k = 290 / Math.max(y, 250), Y = v => 320 - v * k;
  box.innerHTML = svg(460, 340, p.map(q => rect(230 - q[0] * k / 2, Y(q[2] + q[1] / 2), q[0] * k, q[1] * k, 'fh')).join('') + line(40, Y(yb), 420, Y(yb), 'o dash') + text(425, Y(yb) - 6, 'x–x', 'ot', 'end') + line(230, 8, 230, 332, 'cl') + dimL(60, 320, 60, Y(yb), '') + text(52, (320 + Y(yb)) / 2, 'ȳ', 'ot', 'end'));
  out.textContent = `Shape: ${s.b1 && s.b2 ? 'I-section' : s.b1 ? 'T-section' : s.b2 ? 'inverted T' : 'rectangle'}\nA = ${fmt(A, 0)} mm²\nȳ = ΣA·y/ΣA = ${fmt(yb)} mm from the base\n\nIxx = Σ(bd³/12 + A·h²)\n    = ${fmt(Ix / 1e6, 3)} ×10⁶ mm⁴\nIyy = Σ(d·b³/12) = ${fmt(Iy / 1e6, 3)} ×10⁶ mm⁴\nkxx = √(Ixx/A) = ${fmt(Math.sqrt(Ix / A))} mm\nZxx = Ixx/y max = ${fmt(Ix / Math.max(yb, y - yb) / 1e3, 1)} ×10³ mm³\n\nSet a flange width to 0 to get a T.`;
});

/* L4 shaft and spring */
W.torsion = el => setup(el, [{ k: 'm', t: 'seg', v: 'shaft', o: [['shaft', 'Shaft'], ['spring', 'Close-coiled spring']] }, Nn('P', 'Power', 100, 'kW'), Nn('N', 'Speed', 160, 'rpm'), Nn('f', 'Allowable shear', 65, 'N/mm²'), Nn('L', 'Length', 3.5, 'm'), Nn('th', 'Twist limit', 1, '°'), R('r', 'Hollow ratio d/D', 0, 0, 0.9, '', 0.05), Nn('W', 'Axial load', 200, 'N'), Nn('d', 'Wire Ø', 10, 'mm'), Nn('D', 'Mean coil Ø', 100, 'mm'), Nn('n', 'Active coils', 15, '')], (s, box, out) => {
  const sh = s.m === 'shaft', C = 8e4;['P', 'N', 'f', 'L', 'th', 'r'].forEach(k => s._el[k].parentElement.style.display = sh ? '' : 'none');['W', 'd', 'D', 'n'].forEach(k => s._el[k].parentElement.style.display = sh ? 'none' : '');
  if (sh) {
    const T = 60 * s.P * 1e3 / (2 * PI * s.N), q = 1 - s.r ** 4, d1 = Math.cbrt(16 * T * 1e3 / (PI * s.f * q)), d2 = Math.pow(32 * T * 1e3 * s.L * 1e3 / (C * rad(s.th) * PI * q), 0.25), D = Math.max(d1, d2), k = 130 / Math.max(D, 60), J = PI / 32 * D ** 4 * q, tau = T * 1e3 * D / 2 / J;
    let g = circ(150, 150, D * k, 'fb') + (s.r ? circ(150, 150, D * k * s.r, 'k') : '') + line(150, 10, 150, 290, 'cl') + line(10, 150, 290, 150, 'cl');
    const rr = D * k; g += line(310, 150, 450, 150, 'k') + `<polygon class="fo" points="310,${150 - rr * s.r} 310,${150 - rr} ${310 + 110},${150 - rr} ${310 + 110 * s.r},${150 - rr * s.r}"/>` + text(380, 170, 'shear stress over radius', 's');
    box.innerHTML = svg(460, 300, g);
    const solid = Math.max(Math.cbrt(16 * T * 1e3 / (PI * s.f)), Math.pow(32 * T * 1e3 * s.L * 1e3 / (C * rad(s.th) * PI), 0.25));
    out.textContent = `T = 60P/(2πN) = ${fmt(T, 1)} N·m\n\nFor strength:   D = ${fmt(d1, 1)} mm\nFor stiffness:  D = ${fmt(d2, 1)} mm   (C = 0.8×10⁵ N/mm²)\nTake the larger: D = ${fmt(D, 1)} mm → ${nextStd(D)} mm${s.r ? `, bore ${fmt(D * s.r, 1)} mm` : ''}\n${d2 > d1 ? 'Stiffness' : 'Strength'} governs.\nActual shear stress at ${fmt(D, 1)} mm = ${fmt(tau, 1)} N/mm²${s.r ? `\n\nWeight compared with a solid shaft: ${fmt((D * D * (1 - s.r ** 2)) / (solid ** 2) * 100, 0)} %` : ''}`;
  } else {
    const de = 8 * s.W * s.D ** 3 * s.n / (C * s.d ** 4), t = 8 * s.W * s.D / (PI * s.d ** 3); let p = []; const turns = Math.min(Math.max(1, s.n), 25), H = 250; for (let i = 0; i <= turns * 24; i++) { const a = i / 24 * 2 * PI; p.push([230 + 80 * Math.cos(a), 25 + H * i / (turns * 24) + 6 * Math.sin(a)]); }
    box.innerHTML = svg(460, 300, `<polyline class="b" points="${pts(p)}"/>` + line(230, 5, 230, 295, 'cl'));
    out.textContent = `C = 0.8×10⁵ N/mm²\n\nDeflection δ = 8WD³n/(C·d⁴) = ${fmt(de)} mm\nStiffness  k = W/δ = ${fmt(s.W / de)} N/mm\nShear stress q = 8WD/(πd³) = ${fmt(t, 1)} N/mm²\nEnergy stored = ½W·δ = ${fmt(s.W * de / 2000, 3)} N·m\nSpring index D/d = ${fmt(s.D / s.d, 1)}\n\nTry halving the wire diameter:\nthe deflection rises 16 times.`;
  }
});

/* L5 SFD, BMD and bending stress */
W.beam = el => setup(el, [{ k: 't', t: 'seg', v: 'ss', o: [['ss', 'Simply supported'], ['ca', 'Cantilever (fixed at left)']] }, R('L', 'Span', 6, 1, 10, 'm', 0.5), R('W1', 'W₁', 25, 0, 50, 'kN'), R('a1', 'at', 3, 0, 10, 'm', 0.25), R('W2', 'W₂', 0, 0, 50, 'kN'), R('a2', 'at', 4, 0, 10, 'm', 0.25), R('w', 'UDL (full span)', 0, 0, 20, 'kN/m'), Nn('b', 'Width b', 190, 'mm'), Nn('d', 'Depth d', 400, 'mm')], (s, box, out) => {
  const L = s.L, P = [[s.W1, Math.min(s.a1, L)], [s.W2, Math.min(s.a2, L)]], tot = s.W1 + s.W2 + s.w * L, mom = P.reduce((m, p) => m + p[0] * p[1], 0) + s.w * L * L / 2, ss = s.t === 'ss', Rb = ss ? mom / L : 0, Ra = tot - Rb, M0 = ss ? 0 : -mom;
  const V = (x, e) => Ra - s.w * x - P.reduce((a, p) => a + (p[1] < x || (p[1] === x && e) ? p[0] : 0), 0), M = x => M0 + Ra * x - s.w * x * x / 2 - P.reduce((a, p) => a + (x > p[1] ? p[0] * (x - p[1]) : 0), 0);
  const xs = lin(0, L, 200).concat(P.map(p => p[1])).sort((a, b) => a - b), X = x => 50 + x / L * 380, sp = [], bp = []; let Mm = 0, xm = 0, Vm = 0.001;
  xs.forEach(x => { sp.push([x, V(x, 0)], [x, V(x, 1)]); bp.push([x, M(x)]); if (Math.abs(M(x)) > Math.abs(Mm)) { Mm = M(x); xm = x; } Vm = Math.max(Vm, Math.abs(V(x, 0)), Math.abs(V(x, 1))); }); if (ss) { sp.shift(); sp.unshift([0, 0], [0, Ra]); } sp[sp.length - 1] = [L, 0]; const ma = Math.abs(Mm) || 1;
  const poly = (a, y0, k, c) => `<polygon class="${c}" points="${X(0)},${y0} ${a.map(p => X(p[0]).toFixed(1) + ',' + (y0 - p[1] * k).toFixed(1)).join(' ')} ${X(L)},${y0}"/>`;
  let g = rect(50, 70, 380, 10, 'fg') + P.map((p, i) => p[0] ? vec(X(p[1]), 25, X(p[1]), 70, 'o') + text(X(p[1]), 18, fmt(p[0]) + ' kN', 'ot') : '').join('') + (s.w ? lin(0, L, 14).map(x => vec(X(x), 52, X(x), 70, 'd')).join('') + line(50, 52, 430, 52, 'd') : '') + (ss ? '<polygon class="fg" points="50,80 40,98 60,98"/><polygon class="fg" points="430,80 420,98 440,98"/>' : rect(34, 45, 16, 60, 'fh'));
  g += poly(sp, 185, 55 / Vm, 'fb') + line(50, 185, 430, 185) + text(445, 189, 'SF', 'bt', 'start') + poly(bp, ss ? 350 : 290, 70 / ma, 'fo') + line(50, ss ? 350 : 290, 430, ss ? 350 : 290) + text(445, ss ? 354 : 294, 'BM', 'ot', 'start');
  box.innerHTML = svg(480, 375, g); const Z = s.b * s.d ** 2 / 6;
  out.textContent = `${ss ? `Reactions: RA = ${fmt(Ra)} kN, RB = ${fmt(Rb)} kN` : `At the wall: reaction ${fmt(Ra)} kN, moment ${fmt(mom)} kN·m`}\nMax shear force    = ${fmt(Vm)} kN\nMax bending moment = ${fmt(Mm)} kN·m\n                     at x = ${fmt(xm)} m from the left\n\nRectangular section ${s.b} × ${s.d}\nZ = bd²/6 = ${fmt(Z / 1e3, 0)} ×10³ mm³\nMax bending stress f = M/Z = ${fmt(Math.abs(Mm) * 1e6 / Z)} N/mm²\n\nSagging is plotted up (+), hogging down (−).\nBM peaks where the SF passes through zero.`;
});

/* L6 pattern maker */
W.pattern = el => setup(el, [Sel('m', 'Metal', 'ci', [['ci', 'Grey cast iron (10 mm/m)'], ['st', 'Steel (20 mm/m)'], ['al', 'Aluminium (16 mm/m)'], ['br', 'Brass (15 mm/m)']]), Nn('L', 'Casting length', 400, 'mm'), Nn('H', 'Height', 120, 'mm'), R('mc', 'Machining allowance per side', 3, 0, 8, 'mm', 0.5), R('dr', 'Draft', 1, 0, 3, '°', 0.25)], (s, box, out) => {
  const sh = { ci: 10, st: 20, al: 16, br: 15 }[s.m] / 1000, f = v => (v + 2 * s.mc) * (1 + sh), L = f(s.L), H = f(s.H), dr = H * Math.tan(rad(s.dr)), T = L + 2 * dr, k = 300 / T, hk = Math.min(H * k, 170), x0 = 230, y = 40;
  box.innerHTML = svg(460, 280, rect(40, y, 380, 200, 'fg') + `<polygon class="fo" points="${x0 - T * k / 2},${y} ${x0 + T * k / 2},${y} ${x0 + L * k / 2},${y + hk} ${x0 - L * k / 2},${y + hk}"/>` + rect(x0 - s.L * k / 2, y + (hk - s.H * k * hk / (H * k)) / 2, s.L * k, s.H * k * hk / (H * k), 'fb') + text(230, 28, 'pattern (orange) around the finished casting (blue)') + text(230, 225, 'moulding sand', 's') + text(230, 262, 'Draft widens towards the parting line, so the pattern lifts out', 's'));
  out.textContent = `Order: add machining first, then shrinkage.\n\nLength: (${s.L} + 2×${s.mc}) × (1 + ${sh}) = ${fmt(L)} mm\nHeight: (${s.H} + 2×${s.mc}) × (1 + ${sh}) = ${fmt(H)} mm\nDraft: ${fmt(dr)} mm extra per side at the top\nLength at the parting line = ${fmt(T)} mm\n\nShrinkage allowances are typical data-book\nvalues; they vary with section and grade.`;
});

/* L7 welding */
W.weld = el => setup(el, [R('V', 'Arc voltage', 24, 15, 40, 'V'), R('I', 'Current', 120, 40, 350, 'A', 5), R('v', 'Travel speed', 150, 50, 500, 'mm/min', 5), Sel('p', 'Process', '0.8', [['0.8', 'Manual metal arc (η 0.8)'], ['0.81', 'MIG / MAG (η 0.8)'], ['0.6', 'TIG (η 0.6)'], ['1', 'Submerged arc (η 1.0)']]), R('o', 'Oxygen : acetylene', 1, 0.7, 1.5, '', 0.05)], (s, box, out) => {
  const eta = Math.round(s.p * 10) / 10, H = s.V * s.I * 60 / s.v / 1000 * eta, w = Math.min(46, 9 + 18 * Math.sqrt(H)), dp = Math.min(70, 6 + s.I / 6), n = s.o < 0.95 ? 'Carburising (reducing)' : s.o <= 1.15 ? 'Neutral' : 'Oxidising', ln = n[0] === 'O' ? 34 : n[0] === 'N' ? 55 : 60;
  box.innerHTML = svg(460, 300, rect(20, 70, 190, 75, 'fh') + `<ellipse class="fo" cx="115" cy="70" rx="${w * 1.6}" ry="${Math.min(dp * 0.35, 14)}"/><path class="fo" d="M${115 - w} 70 Q115 ${70 + dp * 2} ${115 + w} 70 Z"/>` + text(115, 170, 'bead shape (schematic)', 's') + rect(250, 100, 50, 24, 'fg') + `<path class="fb" d="M300 100 Q ${300 + 150} 80 445 112 Q ${300 + 150} 144 300 124 Z"/>` + (n[0] === 'C' ? `<path class="fb" d="M300 102 Q 360 96 ${395} 112 Q 360 128 300 122 Z"/>` : '') + `<path class="fo" d="M300 104 L${300 + ln} 112 L300 120 Z"/>` + text(350, 70, n + ' flame', 'ot') + text(350, 170, 'inner cone, envelope' + (n[0] === 'C' ? ', feather' : ''), 's'));
  out.textContent = `ARC\nHeat input = V·I·60/(v·1000) × η\n           = ${fmt(H)} kJ/mm\n${H < 0.5 ? 'Low: risk of lack of fusion on thick plate.' : H > 2.5 ? 'High: wide HAZ, distortion, burn-through on thin plate.' : 'A moderate, common range for mild steel plate.'}\n\nGAS FLAME: ${n}\n${n[0] === 'N' ? 'About 1:1. Steel, stainless steel, cast iron,\ncopper, aluminium.' : n[0] === 'C' ? 'Excess acetylene, with a feather. High-carbon\nsteel, hard facing; adds carbon to the weld.' : 'Excess oxygen, short hissing cone. Brass and\nbronze; not for steel, which it oxidises.'}`;
});

/* L8 iron-carbon diagram */
W.fec = el => setup(el, [R('c', 'Carbon', 0.4, 0, 4.3, '%', 0.05), R('T', 'Temperature', 850, 20, 1500, '°C', 10)], (s, box, out) => {
  const A3 = c => c <= 0.8 ? 910 - (910 - 723) * c / 0.8 : 723 + (1147 - 723) * (c - 0.8) / 1.2, liq = c => 1539 - (1539 - 1147) * c / 4.3, sol = c => c <= 2 ? 1500 - (1500 - 1147) * c / 2 : 1147, c = s.c, T = s.T;
  let ph = T > liq(c) ? 'Liquid' : T > sol(c) ? 'Liquid + austenite' : T < 723 ? (c < 0.025 ? 'Ferrite' : c < 0.78 ? 'Ferrite + pearlite' : c <= 0.82 ? 'Pearlite (eutectoid)' : c <= 2 ? 'Pearlite + cementite' : 'Pearlite + cementite (transformed ledeburite)') : c > 2 ? 'Austenite + cementite (cast iron)' : T > A3(c) ? 'Austenite' : c < 0.8 ? 'Ferrite + austenite' : 'Austenite + cementite';
  box.innerHTML = chart({ x: [0, 4.5], y: [0, 1600], h: 360, xl: 'carbon, %', yl: 'temperature, °C', series: [{ p: [[0, 1539], [4.3, 1147]] }, { p: [[0, 1500], [2, 1147], [4.5, 1147]] }, { p: [[0, 910], [0.8, 723], [2, 1147]] }, { p: [[0, 723], [4.5, 723]], c: 'k' }, { p: [[2, 0], [2, 1147]], c: 'd', dash: 1 }], pts: [[c, T]], labels: [[0.55, 1000, 'austenite'], [2.5, 900, 'austenite + cementite'], [0.9, 350, 'pearlite + …'], [2.1, 620, 'lower critical, 723 °C', 0, 0, 'ot'], [0.1, 60, '← steels', 60, 0, 's'], [2.6, 60, 'cast irons →', 0, 0, 's']] });
  const st = c <= 2 && c > 0.02; out.textContent = `${fmt(c)} % C at ${T} °C\nPhases: ${ph}\n${st && c < 0.8 ? `\nAt room temperature (slow cooled):\npearlite ≈ C/0.8 = ${fmt(c / 0.8 * 100, 0)} %, rest ferrite` : ''}${st ? `\nUpper critical temperature ≈ ${fmt(A3(c), 0)} °C\n\nHeat to:\nFull annealing  ${fmt((c <= 0.8 ? A3(c) : 723) + 40, 0)} °C → furnace cool\nNormalising     ${fmt(A3(c) + 50, 0)} °C → still-air cool\nHardening       ${fmt((c <= 0.8 ? A3(c) : 723) + 40, 0)} °C → quench${c < 0.3 ? '\n  (below 0.3 % C hardens very little:\n   use case hardening)' : ''}` : c > 2 ? '\nCast-iron range: melts easily, cannot be forged.' : ''}\n\nSimplified diagram with straight lines.`;
});

/* L9 injection moulding */
W.mould = el => {
  let t = 0; const api = setup(el, [R('A', 'Projected area per cavity', 60, 5, 300, 'cm²', 5), R('n', 'Cavities', 2, 1, 16, ''), R('p', 'Cavity pressure', 30, 15, 60, 'N/mm²'), R('w', 'Part mass', 40, 2, 300, 'g'), R('cy', 'Cycle time', 30, 8, 90, 's')], (s, box, out) => {
    const F = s.A * 100 * s.n * s.p, ph = t % 4, scr = ph < 1 ? ph * 60 : ph < 2 ? 60 : ph < 3 ? 60 - (ph - 2) * 60 : 0, open = ph >= 3 ? Math.sin((ph - 3) * PI) * 40 : 0, fill = ph < 1 ? ph : 1;
    box.innerHTML = svg(460, 240, rect(60 - open, 70, 50, 110, 'fg') + rect(110, 70, 40, 110, 'fg') + (ph < 3 || open < 25 ? rect(104 - open, 125 - 35 * fill, 12, 70 * fill, 'fo') : rect(76, 190, 12, 40, 'fo')) + rect(150, 105, 250, 40, 'fh') + rect(160 + 60 - scr, 112, 240, 26, 'fb') + rect(160, 112, Math.max(0, 60 - scr), 26, 'fo') + `<polygon class="fg" points="330,60 380,60 365,105 345,105"/>` + text(355, 50, 'hopper') + text(100, 60, 'mould') + text(230, 220, ['1 Inject: screw moves forward', '2 Hold and cool', '3 Plasticise: screw turns and moves back', '4 Open and eject'][Math.floor(ph)], 'ot'));
    out.textContent = `Clamping force = projected area × pressure\n= ${fmt(s.A * s.n)} cm² × ${s.p} N/mm² = ${fmt(F / 1e3, 0)} kN\n= ${fmt(F / 9810, 1)} tonnes; with 10 % margin ${fmt(F / 9810 * 1.1, 0)} t\n\nShot mass ≥ ${fmt(s.n * s.w)} g + runner\nOutput = ${fmt(3600 / s.cy * s.n, 0)} parts/hour\n       = ${fmt(3600 / s.cy * s.n * s.w / 1000, 1)} kg/hour\n\nToo little clamping force opens the mould\nand leaves flash at the parting line.`;
  });
  animCtl($('.ctl', el), el, dt => { t = (t + dt * 0.7) % 4; api.go(); }, () => { t = (Math.floor(t) + 1.5) % 4; api.go(); });
};

/* L10 lathe, also practical */
W.lathe = el => setup(el, [R('D', 'Large Ø', 29, 10, 150, 'mm'), R('d', 'Small Ø', 25, 5, 150, 'mm'), R('l', 'Taper length', 15, 5, 200, 'mm'), R('L', 'Job length', 75, 20, 500, 'mm', 5), R('V', 'Cutting speed', 30, 10, 200, 'm/min'), R('f', 'Feed', 0.2, 0.05, 1, 'mm/rev', 0.05), Nn('p', 'Pitch to cut', 2.5, 'mm'), Nn('ls', 'Lead screw pitch', 6, 'mm')], (s, box, out) => {
  const D = Math.max(s.D, s.d), d = Math.min(s.D, s.d), N = 1000 * s.V / (PI * D), a = deg(Math.atan((D - d) / (2 * s.l))), k = Math.min(300 / (s.l + 40), 180 / D), x = 90, y = 130, w = s.l * k, st = (D - d) / 2 / s.l * s.L;
  box.innerHTML = svg(460, 260, rect(20, 50, 34, 160, 'fg') + rect(54, y - D * k / 2, x - 54, D * k, 'fb') + `<polygon class="fb" points="${x},${y - D * k / 2} ${x + w},${y - d * k / 2} ${x + w},${y + d * k / 2} ${x},${y + D * k / 2}"/>` + rect(x + w, y - d * k / 2, 50, d * k, 'fb') + line(10, y, 450, y, 'cl') + `<polygon class="fo" points="${x + w / 2},${y + (D + d) * k / 4} ${x + w / 2 + 14},${y + (D + d) * k / 4 + 14} ${x + w / 2 + 14},${y + (D + d) * k / 4 + 45} ${x + w / 2 - 8},${y + (D + d) * k / 4 + 45}"/>` + text(400, 40, `α = ${fmt(a)}°`, 'ot'));
  const g = (a, b) => b < 0.01 ? a : g(b, a % b), r = s.p / s.ls, c = g(s.p * 100, s.ls * 100), nn = s.p * 100 / c, dd = s.ls * 100 / c; let m = [5, 10, 4, 2].find(m => nn * m >= 20 && dd * m <= 127 && Number.isInteger(nn * m / 5)) || 5;
  out.textContent = `Spindle speed N = 1000V/(πD) = ${fmt(N, 0)} rpm\nMachining time per pass = L/(f·N) = ${fmt(s.L / s.f / N, 2)} min\n\nTAPER\ntan α = (D − d)/(2l)  →  α = ${fmt(a, 2)}°\n(set the compound rest to this angle)\nTailstock offset = L(D − d)/(2l) = ${fmt(st, 2)} mm${st > 10 ? '\n  large offset: use the compound rest' : ''}\n\nTHREAD\ndriver/driven = pitch/lead screw pitch\n= ${fmt(s.p)}/${fmt(s.ls)} = ${fmt(nn, 0)}/${fmt(dd, 0)} → e.g. ${fmt(nn * m, 0)} / ${fmt(dd * m, 0)} teeth`;
});

/* L11 manometer and plate */
W.mano = el => setup(el, [{ k: 'm', t: 'seg', v: 'u', o: [['u', 'U-tube manometer'], ['p', 'Immersed vertical plate']] }, R('h2', 'Mercury difference h₂', 150, 0, 400, 'mm', 5), R('h1', 'Water above mercury h₁', 40, 0, 300, 'mm', 5), R('s1', 'Sp. gravity of fluid', 1, 0.7, 1.3, '', 0.05), R('b', 'Plate width', 1.5, 0.5, 4, 'm', 0.1), R('d', 'Plate depth', 2, 0.5, 4, 'm', 0.1), R('t', 'Top edge below surface', 1, 0, 5, 'm', 0.1)], (s, box, out) => {
  const u = s.m === 'u'; s._el.h1.parentElement.style.display = s._el.h2.parentElement.style.display = u ? '' : 'none';['b', 'd', 't'].forEach(k => s._el[k].parentElement.style.display = u ? 'none' : '');
  if (u) {
    const k = 0.42, yb = 250, yl = yb - 30, yr = yl - s.h2 * k, yp = yl - s.h1 * k; box.innerHTML = svg(460, 320, rect(20, yp - 24, 100, 48, 'fb') + text(70, yp + 5, 'pipe', 'bt') + `<path class="d" style="stroke-width:26" d="M120 ${yp} H200 V${yb} A45 45 0 0 0 290 ${yb} V20"/><path style="fill:none;stroke:var(--card);stroke-width:22" d="M120 ${yp} H200 V${yb} A45 45 0 0 0 290 ${yb} V20"/><path style="fill:none;stroke:var(--pri);stroke-opacity:.35;stroke-width:22" d="M118 ${yp} H200 V${yl}"/><path style="fill:none;stroke:var(--acc);stroke-width:22" d="M200 ${yl} V${yb} A45 45 0 0 0 290 ${yb} V${yr}"/>` + line(170, yl, 420, yl, 'cl') + line(270, yr, 420, yr, 'cl') + dimL(380, yl, 380, yr, '') + text(392, (yl + yr) / 2, 'h₂', 'ot', 'start') + text(310, 30, 'open to air', 's', 'start'));
    const h = 13.6 * s.h2 / 1000 - s.s1 * s.h1 / 1000; out.textContent = `Pressure is equal at the datum line in both limbs:\np + s₁·h₁ = s₂·h₂   (heads of water)\n\nh = 13.6×${s.h2 / 1000} − ${s.s1}×${s.h1 / 1000}\n  = ${fmt(h, 3)} m of water\np = 9.81·h = ${fmt(9.81 * h, 2)} kN/m² (gauge)\nAbsolute = ${fmt(9.81 * h + 101.3, 1)} kN/m²${h < 0 ? '\n\nNegative: the pipe is under vacuum.' : ''}`;
  } else {
    const A = s.b * s.d, x = s.t + s.d / 2, w = 9.81 * s.s1, P = w * A * x, hc = x + s.b * s.d ** 3 / 12 / (A * x), k = 230 / Math.max(4, s.t + s.d), y0 = 40;
    box.innerHTML = svg(460, 300, rect(20, y0, 420, 250, 'fb') + line(20, y0, 440, y0, 'b') + rect(120, y0 + s.t * k, s.b * k, s.d * k, 'fh') + `<polygon class="fo" points="330,${y0 + s.t * k} ${330 + s.t * 18},${y0 + s.t * k} ${330 + (s.t + s.d) * 18},${y0 + (s.t + s.d) * k} 330,${y0 + (s.t + s.d) * k}"/>` + circ(120 + s.b * k / 2, y0 + x * k, 4, 'fp') + text(110, y0 + x * k + 4, 'G', 'bt', 'end') + circ(120 + s.b * k / 2, y0 + hc * k, 5, 'fa') + text(110, y0 + hc * k + 16, 'P', 'ot', 'end') + text(340, 32, 'pressure', 's'));
    out.textContent = `A = ${fmt(A)} m²   x̄ = ${fmt(x)} m\n\nTotal pressure P = w·A·x̄ = ${fmt(P)} kN\nCentre of pressure h̄ = x̄ + IG/(A·x̄)\n                     = ${fmt(hc, 3)} m below surface\n\nIt lies ${fmt((hc - x) * 1000, 0)} mm below the centroid. Sink the\nplate deeper: the two points move closer.`;
  }
});

/* L12 venturi and pipe */
W.venturi = el => setup(el, [{ k: 'm', t: 'seg', v: 'v', o: [['v', 'Venturimeter'], ['o', 'Orifice meter'], ['p', 'Pipe friction']] }, R('D', 'Pipe Ø', 400, 50, 600, 'mm', 10), R('d', 'Throat / orifice Ø', 150, 20, 400, 'mm', 5), R('x', 'Mercury deflection', 250, 10, 500, 'mm', 5), R('L', 'Pipe length', 500, 10, 2000, 'm', 10), R('Q', 'Discharge', 50, 1, 500, 'lps'), R('f', 'Friction coefficient f', 0.005, 0.002, 0.012, '', 0.0005)], (s, box, out) => {
  const p = s.m === 'p';['d', 'x'].forEach(k => s._el[k].parentElement.style.display = p ? 'none' : '');['L', 'Q', 'f'].forEach(k => s._el[k].parentElement.style.display = p ? '' : 'none');
  const a1 = PI / 4 * (s.D / 1000) ** 2;
  if (p) { const v = s.Q / 1000 / a1, hf = 4 * s.f * s.L * v * v / (2 * G * s.D / 1000); box.innerHTML = chart({ x: [0, s.L], y: [0, Math.max(hf * 1.3, 1)], xl: 'length, m', yl: 'head lost, m', series: [{ p: [[0, 0], [s.L, hf]] }], pts: [[s.L, hf]] }); out.textContent = `v = Q/A = ${fmt(v, 3)} m/s\nDarcy: hf = 4fLv²/(2gd) = ${fmt(hf, 3)} m\nPressure drop = ${fmt(hf * 9.81, 1)} kN/m²\nPower lost = ρgQ·hf = ${fmt(9.81 * s.Q / 1000 * hf, 2)} kW\nRe (water, ν = 10⁻⁶) = ${fmt(v * s.D / 1000 / 1e-6, 0)} → ${v * s.D * 1000 < 2000 ? 'laminar' : v * s.D * 1000 < 4000 ? 'transition' : 'turbulent'}\n\nHalf the diameter at the same Q: loss rises 32×.`; return; }
  const d = Math.min(s.d, s.D * 0.9), a2 = PI / 4 * (d / 1000) ** 2, h = 12.6 * s.x / 1000, Cd = s.m === 'v' ? 0.98 : 0.62, Q = Cd * a1 * a2 * Math.sqrt(2 * G * h) / Math.sqrt(a1 * a1 - a2 * a2), r = 50 * d / s.D;
  box.innerHTML = svg(460, 250, (s.m === 'v' ? `<polygon class="fb" points="20,50 120,50 180,${100 - r} 220,${100 - r} 360,50 440,50 440,150 360,150 220,${100 + r} 180,${100 + r} 120,150 20,150"/>` : rect(20, 50, 420, 100, 'fb') + rect(196, 50, 8, 50 - r, 'fi') + rect(196, 100 + r, 8, 50 - r, 'fi')) + vec(40, 100, 95, 100, 'b') + line(100, s.m === 'v' ? 150 : 150, 100, 215) + line(215, s.m === 'v' ? 100 + r : 150, 215, 215) + `<path class="k" d="M100 215 H215"/>` + text(157, 208, 'x = ' + s.x + ' mm Hg', 'ot') + text(70, 40, 'Ø' + s.D) + text(235, 40, 'Ø' + fmt(d)));
  out.textContent = `h = x(13.6 − 1) = ${fmt(h, 3)} m of water\na₁ = ${fmt(a1, 5)} m²   a₂ = ${fmt(a2, 5)} m²   Cd = ${Cd}\n\nQ = Cd·a₁a₂√(2gh)/√(a₁² − a₂²)\n  = ${fmt(Q, 4)} m³/s\n  = ${fmt(Q * 60000, 0)} litres/min\n\nv₁ = ${fmt(Q / a1)} m/s, v₂ = ${fmt(Q / a2)} m/s\nVelocity rises at the throat, so pressure falls.${s.d > s.D * 0.9 ? '\n⚠ Throat limited to 0.9 × pipe Ø.' : ''}`;
});

/* L13 pumps */
W.pumps = el => setup(el, [{ k: 'm', t: 'seg', v: 'r', o: [['r', 'Reciprocating'], ['c', 'Centrifugal']] }, Sel('a', 'Action', '2', [['1', 'Single acting'], ['2', 'Double acting']]), R('D', 'Piston Ø', 150, 50, 300, 'mm', 5), R('L', 'Stroke', 300, 50, 600, 'mm', 10), R('N', 'Speed', 60, 10, 150, 'rpm'), R('Q', 'Actual discharge', 10, 0.5, 60, 'lps', 0.5), R('H', 'Total head', 20, 2, 100, 'm'), R('e', 'Overall efficiency', 70, 30, 90, '%')], (s, box, out) => {
  const r = s.m === 'r';['a', 'D', 'L', 'N'].forEach(k => s._el[k].parentElement.style.display = r ? '' : 'none'); s._el.e.parentElement.style.display = r ? 'none' : '';
  const P = 9.81 * s.Q / 1000 * s.H;
  if (r) {
    const Qt = +s.a * PI / 4 * (s.D / 1000) ** 2 * s.L / 1000 * s.N / 60 * 1000, th = lin(0, 360, 180), q = x => +s.a === 1 ? Math.max(0, Math.sin(rad(x))) * PI : Math.abs(Math.sin(rad(x))) * PI / 2;
    box.innerHTML = chart({ x: [0, 360], y: [0, 3.3], xl: 'crank angle, °', yl: 'flow / mean flow', series: [{ p: th.map(x => [x, q(x)]) }, { p: [[0, 1], [360, 1]], c: 'o', dash: 1 }], labels: [[5, 2.6, 'dashed: mean flow, which an air vessel evens out to', 0, 0, 'ot']] });
    out.textContent = `Theoretical Q = ${s.a}·A·L·N/60 = ${fmt(Qt, 3)} lps\nActual Q      = ${s.Q} lps\nSlip = Qt − Qa = ${fmt(Qt - s.Q, 3)} lps = ${fmt((Qt - s.Q) / Qt * 100, 2)} %\nCd = Qa/Qt = ${fmt(s.Q / Qt, 3)}\nTheoretical power = w·Qt·H = ${fmt(9.81 * Qt / 1000 * s.H, 2)} kW\n${s.Q > Qt ? '\nNegative slip: possible only slightly, with a long\nsuction pipe, short delivery pipe and high speed.' : ''}\n\n(Piston-rod area neglected.)`;
  } else {
    const H0 = s.H * 1.25, k = (H0 - s.H) / s.Q ** 2, hs = s.H * 0.5, c = (s.H - hs) / s.Q ** 2, qm = s.Q * 1.9;
    box.innerHTML = chart({ x: [0, qm], y: [0, H0 * 1.15], xl: 'discharge, lps', yl: 'head, m', series: [{ p: lin(0, qm, 60).map(x => [x, H0 - k * x * x]) }, { p: lin(0, qm, 60).map(x => [x, hs + c * x * x]), c: 'o' }], pts: [[s.Q, s.H]], labels: [[0, H0, 'pump (typical shape)', 8, -6], [0, hs, 'system', 8, -6, 'ot']] });
    out.textContent = `Water power = ρgQH = ${fmt(P, 2)} kW\nShaft power = water power/ηo = ${fmt(P / s.e * 100, 2)} kW\nNext motor up, with about 15 % margin: ${fmt(P / s.e * 115, 1)} kW\n\nηo = ηmano × ηmech (× ηvol)\nThe pump runs where its curve meets the\nsystem curve. Always prime before starting.`;
  }
});

/* L14, L15 cylinder circuits */
function cyl(el, air) {
  let x = 0, v = 1; const api = setup(el, [R('p', 'Pressure', air ? 6 : 100, air ? 2 : 20, air ? 10 : 250, 'bar', air ? 0.5 : 5), R('D', 'Bore', air ? 50 : 63, 20, 125, 'mm'), R('d', 'Rod', air ? 20 : 36, 8, 80, 'mm'), R('S', 'Stroke', air ? 100 : 400, 25, 1000, 'mm', 25), air ? R('c', 'Cycles per minute', 20, 1, 80, '') : R('q', 'Pump flow', 20, 2, 80, 'lpm'), R('th', 'Meter-out valve opening', 100, 10, 100, '%', 5)], (s, box, out) => {
    const d = Math.min(s.d, s.D * 0.8), A = PI / 4 * s.D ** 2, a = A - PI / 4 * d ** 2, px = 90 + x * 160, ext = v > 0, n = air ? 5 : 4;
    const pr = 'stroke:var(--pri);stroke-width:4;fill:none', ex = 'stroke:var(--acc);stroke-width:4;fill:none;stroke-dasharray:7 5';
    let g = rect(80, 30, 200, 60, 'fg') + rect(px, 32, 12, 56, 'fi') + rect(px + 12, 54, 180, 12, 'fb') + text(180, 22, ext ? 'EXTEND →' : '← RETRACT', 'ot') + `<path style="${ext ? pr : ex}" d="M92 90 V160 H165 V190"/><path style="${ext ? ex : pr}" d="M268 90 V160 H205 V190"/>` + `<path class="k" d="M258 112 L262 125 L258 138 M278 112 L274 125 L278 138"/>` + text(288, 129, 'throttle ' + s.th + ' %', 's', 'start');
    g += rect(130, 190, 55, 50, ext ? 'fo' : 'fg') + rect(185, 190, 55, 50, ext ? 'fg' : 'fo') + (air ? vec(145, 238, 145, 194) + vec(170, 194, 170, 238) + vec(200, 238, 226, 194) + vec(200, 194, 226, 238) : vec(145, 238, 145, 194) + vec(170, 194, 170, 238) + vec(200, 238, 226, 194) + vec(200, 194, 226, 238)) + text(300, 220, n + '/2 DC valve', '', 'start') + line(185, 240, 185, 270) + text(185, 290, air ? 'P from FRL unit   ·   R, S exhaust to air' : 'P from pump   ·   T to tank');
    box.innerHTML = svg(460, 300, g);
    if (air) { const Fl = s.p * A / 10, cons = (A + a) / 1e6 * s.S / 1000 * s.c * 1000 * (s.p + 1.013) / 1.013; out.textContent = `Extend force  = p·A = ${fmt(Fl, 0)} N\nRetract force = p·(A − rod) = ${fmt(s.p * a / 10, 0)} N\nUse about 70–80 % of this for friction.\n\nFree-air consumption (double acting)\n= (A + a)·S·n·(p + 1.013)/1.013\n= ${fmt(cons, 1)} litres/min\n\nBlue = pressure line, dashed orange = exhaust.\nThrottling the exhaust gives smooth motion.`; }
    else { const u = s.q / 60000 * s.th / 100; out.textContent = `Extend force  = p·A = ${fmt(s.p * A / 1e4, 2)} kN\nRetract force = p·a = ${fmt(s.p * a / 1e4, 2)} kN\n\nExtend speed  = Q/A = ${fmt(u / (A / 1e6), 3)} m/s\nRetract speed = Q/a = ${fmt(u / (a / 1e6), 3)} m/s\nOil power     = p·Q/600 = ${fmt(s.p * s.q / 600, 2)} kW\n\nRetract is faster and weaker: the rod takes up area.\nBlue = pressure line, dashed orange = return.\nThrottling here scales the speed; the surplus flow\ngoes over the relief valve and heats the oil.`; }
  });
  animCtl($('.ctl', el), el, dt => { x += v * dt * 0.55 * api.st.th / 100; if (x >= 1) { x = 1; v = -1; } if (x <= 0) { x = 0; v = 1; } api.go(); }, () => { x += v * 0.25; if (x >= 1) { x = 1; v = -1; } else if (x <= 0) { x = 0; v = 1; } api.go(); });
}
W.hyd = el => cyl(el, false); W.pneu = el => cyl(el, true);

/* L16 spur gear for printing */
W.print3d = el => setup(el, [R('m', 'Module', 2, 1, 5, 'mm', 0.25), R('z', 'Teeth', 25, 12, 60, ''), R('b', 'Face width', 17, 5, 50, 'mm'), R('bo', 'Bore', 14, 3, 40, 'mm'), R('inf', 'Infill', 20, 5, 100, '%', 5), R('lh', 'Layer height', 0.2, 0.1, 0.3, 'mm', 0.05)], (s, box, out) => {
  const pd = s.m * s.z, od = pd + 2 * s.m, rd = pd - 2.5 * s.m, k = 140 / (od / 2), P = [], rb = pd / 2 * Math.cos(rad(20)), inv = a => Math.tan(a) - a, half = PI / 2 / s.z + inv(rad(20));
  for (let i = 0; i < s.z; i++) { const c = i * 2 * PI / s.z, f = lin(Math.max(rb, rd / 2), od / 2, 6).map(r => [r, Math.max(0, half - inv(Math.acos(Math.min(1, rb / r))))]); P.push([rd / 2, c - f[0][1]]); f.forEach(q => P.push([q[0], c - q[1]])); f.reverse().forEach(q => P.push([q[0], c + q[1]])); P.push([rd / 2, c + f[f.length - 1][1]]); }
  box.innerHTML = svg(460, 310, `<polygon class="fb" points="${pts(P.map(q => [230 + q[0] * k * Math.cos(q[1]), 155 + q[0] * k * Math.sin(q[1])]))}"/>` + circ(230, 155, pd / 2 * k, 'cl') + circ(230, 155, s.bo / 2 * k, 'o'));
  const vol = PI / 4 * (pd ** 2 - s.bo ** 2) * s.b / 1000, sh = 0.25, eff = vol * (sh + (1 - sh) * s.inf / 100), layers = Math.ceil(s.b / s.lh);
  out.textContent = `Pitch circle Ø  m·z = ${fmt(pd)} mm\nOutside Ø  m(z + 2) = ${fmt(od)} mm\nRoot Ø  m(z − 2.5)  = ${fmt(rd)} mm\nTooth depth 2.25m   = ${fmt(2.25 * s.m)} mm\n\nPRINT ESTIMATE (PLA, 1.24 g/cm³)\nSolid volume ≈ ${fmt(vol, 1)} cm³\nMaterial ≈ ${fmt(eff * 1.24, 0)} g (25 % taken as shell)\nLayers = ${layers}\nTime ≈ ${fmt(eff * 1000 / (0.4 * s.lh * 50) / 60, 0)} min at 50 mm/s\n\nThe slicer gives the real figures.${s.bo >= rd ? '\n⚠ The bore is larger than the root circle.' : ''}`;
});

/* L17 vernier / micrometer trainer and sine bar */
W.measure = el => {
  lab(el); let val = 23.46, tool = 'v'; const c = div(el, 'ctl', '<button data-t="v" class="on">Vernier caliper (0.02 mm)</button><button data-t="m">Micrometer (0.01 mm)</button><label>Your reading <input type="number" step="0.01"> mm</label><button data-c="1">Check</button><button data-n="1">New reading</button>'), box = div(el), out = div(el, 'out'); box.style.cssText = 'margin-bottom:10px;overflow-x:auto';
  const draw = () => {
    let g = ''; if (tool === 'v') { const k = 26, x0 = Math.floor(val) - 2, X = v => 40 + (v - x0) * k * 0.62; for (let i = 0; i <= 62 && x0 + i >= 0; i++) { if (X(x0 + i) > 890) break; const q = x0 + i; g += line(X(q), 90, X(q), q % 10 === 0 ? 45 : q % 5 === 0 ? 58 : 68, 'k') + (q % 10 === 0 ? text(X(q), 38, q / 10 + ' cm') : ''); } for (let i = 0; i <= 50; i++) { const x = X(val + i * 0.98); if (x > 890) break; g += line(x, 90, x, i % 5 === 0 ? 130 : 112, 'b') + (i % 5 === 0 ? text(x, 146, i / 5, 'bt') : ''); } g += line(20, 90, 890, 90, 'd') + text(40, 175, 'main scale above (1 mm), vernier below: 50 divisions = 49 mm', 's', 'start'); box.innerHTML = svg(900, 185, g); box.firstChild.style.minWidth = '760px'; }
    else { const k = 22, x0 = Math.max(0, Math.floor(val) - 8), X = v => 40 + (v - x0) * k, e = X(val), th = (val * 2 % 1) * 50; for (let q = x0 * 2; q / 2 <= val + 1e-9; q++) g += line(X(q / 2), 100, X(q / 2), q % 2 ? 116 : q % 10 === 0 ? 74 : 84, 'k') + (q % 10 === 0 ? text(X(q / 2), 68, q / 2) : ''); g += line(30, 100, e, 100, 'k') + rect(e, 30, 120, 140, 'fb'); for (let i = -6; i <= 6; i++) { const d = Math.round(th) + i, y = 100 + (th - d) * 10; if (y < 34 || y > 166) continue; const q = (d + 50) % 50; g += line(e, y, e + (q % 5 ? 12 : 22), y, 'b') + (q % 5 ? '' : text(e + 40, y + 4, q, 'bt')); } g += text(40, 195, 'sleeve: 1 mm above, ½ mm below the line; thimble 50 divisions', 's', 'start'); box.innerHTML = svg(460, 205, g); box.firstChild.style.maxWidth = '760px'; }
  };
  const say = t => out.textContent = t, fresh = () => { val = tool === 'v' ? Math.round((5 + Math.random() * 60) * 50) / 50 : Math.round((2 + Math.random() * 22) * 100) / 100; $('input', c).value = ''; draw(); say('Read the scale, type the value and press Check.\n\n' + (tool === 'v' ? 'Least count = 1 MSD − 1 VSD = 1 − 49/50 = 0.02 mm\nReading = main scale reading before the vernier zero\n        + coinciding vernier division × 0.02' : 'Least count = pitch/divisions = 0.5/50 = 0.01 mm\nReading = sleeve reading (with the ½ mm if visible)\n        + thimble division on the line × 0.01')); };
  c.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) { tool = b.dataset.t; $$('[data-t]', c).forEach(x => x.classList.toggle('on', x === b)); fresh(); } else if (b.dataset.n) fresh(); else if (b.dataset.c) { const v = parseFloat($('input', c).value), lc = tool === 'v' ? 0.02 : 0.01; if (!Number.isFinite(v)) return say('Type your reading first.'); const ms = tool === 'v' ? Math.floor(val + 1e-9) : Math.floor(val * 2 + 1e-9) / 2, dv = Math.round((val - ms) / lc); say((Math.abs(v - val) < lc / 2 ? '✓ Correct: ' : '✗ Not quite. The reading is ') + val.toFixed(2) + ' mm\n\n' + `${tool === 'v' ? 'Main scale' : 'Sleeve'} = ${ms} mm\n${tool === 'v' ? 'Vernier' : 'Thimble'} division = ${dv}\n${ms} + ${dv} × ${lc} = ${val.toFixed(2)} mm`); } };
  fresh();
};
W.sine = el => setup(el, [Sel('C', 'Sine bar length', '200', [['100', '100 mm'], ['200', '200 mm'], ['250', '250 mm']]), R('dg', 'Angle: degrees', 24, 0, 60, '°'), R('mn', 'minutes', 35, 0, 59, "'")], (s, box, out) => {
  const C = +s.C, a = rad(s.dg + s.mn / 60), h = C * Math.sin(a); let r = Math.round(h * 1000), b = []; const t = r % 10; if (t) { b.push(1 + t / 1000); r -= 1000 + t; } const h2 = r % 500; if (r > 0 && h2) { b.push(1 + h2 / 1000); r -= 1000 + h2; } const u = r % 10000; if (r > 0 && u) { b.push(u / 1000); r -= u; } while (r >= 100000) { b.push(100); r -= 100000; } if (r > 0) b.push(r / 1000);
  const ok = r >= 0 && b.every(x => x >= 0.5) && Math.abs(b.reduce((p, q) => p + q, 0) - Math.round(h * 1000) / 1000) < 1e-6, x2 = 60 + 300 * Math.cos(a), y2 = 250 - 300 * Math.sin(a);
  box.innerHTML = svg(460, 290, line(10, 264, 450, 264) + `<line x1="60" y1="${250 - 22}" x2="${x2}" y2="${y2 - 22}" class="k" style="stroke-width:14"/>` + circ(60, 250, 13, 'fo') + circ(x2, y2, 13, 'fo') + rect(x2 - 16, y2 + 13, 32, 251 - y2, 'fh') + text(x2 + 24, (y2 + 264) / 2, 'h', 'ot', 'start') + text(130, 244, 'θ', 'ot'));
  out.textContent = `sin θ = h/C\nh = ${C} × sin ${s.dg}°${s.mn}' = ${fmt(h, 3)} mm\n\n${ok && h > 0 ? 'Slip gauges from an M87-type set:\n  ' + b.map(x => +x.toFixed(3)).join(' + ') + '\n  = ' + fmt(b.reduce((p, q) => p + q, 0), 3) + ' mm' : 'This height is too small to build up from the\nusual set. Use a longer sine bar.'}\n\nWring as few gauges as possible.\nAvoid angles above 45°: the error grows quickly.`;
});

/* L18 lab record calculator */
W.record = el => setup(el, [Sel('e', 'Experiment', 't', [['t', 'Tension test'], ['tor', 'Torsion test'], ['imp', 'Impact test (Charpy)'], ['sp', 'Spring test'], ['sh', 'Double shear test'], ['ven', 'Venturimeter Cd'], ['fr', 'Pipe friction f'], ['pu', 'Reciprocating pump']]), Nn('a', 'a', 1, ''), Nn('b', 'b', 1, ''), Nn('c', 'c', 1, ''), Nn('d', 'd', 1, ''), Nn('g', 'g', 1, '')], (s, box, out) => {
  const E = {
    t: [['Initial Ø, mm', 12], ['Gauge length, mm', 60], ['Yield load, kN', 29], ['Maximum load, kN', 47], ['Final length, mm', 77], () => { const A = PI / 4 * s.a ** 2; return `Area = ${fmt(A)} mm²\nYield stress    = ${fmt(s.c * 1e3 / A, 1)} N/mm²\nUltimate stress = ${fmt(s.d * 1e3 / A, 1)} N/mm²\nElongation      = (Lf − L)/L × 100 = ${fmt((s.g - s.b) / s.b * 100, 1)} %`; }],
    tor: [['Rod Ø, mm', 10], ['Gauge length, mm', 200], ['Torque, N·m', 30], ['Twist, degrees', 4.4], null, () => { const J = PI / 32 * s.a ** 4; return `J = πd⁴/32 = ${fmt(J, 1)} mm⁴\nShear stress = T·r/J = ${fmt(s.c * 1e3 * s.a / 2 / J, 1)} N/mm²\nC = T·L/(J·θ) = ${fmt(s.c * 1e3 * s.b / J / rad(s.d) / 1e3, 1)} kN/mm²\n(θ in radians; steel is about 80)`; }],
    imp: [['Energy absorbed, J', 60], ['Width, mm', 10], ['Depth, mm', 10], ['Notch depth, mm', 2], null, () => { const A = s.b * (s.c - s.d); return `Area below the notch = ${fmt(A)} mm²\nImpact strength = ${fmt(s.a / A, 3)} J/mm²`; }],
    sp: [['Wire Ø, mm', 8], ['Mean coil Ø, mm', 60], ['Active coils', 10], ['Load, N', 500], ['Deflection, mm', 26.4], () => `Stiffness = W/δ = ${fmt(s.d / s.g)} N/mm\nC = 8WD³n/(δd⁴) = ${fmt(8 * s.d * s.b ** 3 * s.c / (s.g * s.a ** 4) / 1e3, 1)} kN/mm²\nShear stress = 8WD/(πd³) = ${fmt(8 * s.d * s.b / PI / s.a ** 3, 1)} N/mm²\nStrain energy = ½Wδ = ${fmt(s.d * s.g / 2000, 2)} N·m`],
    sh: [['Bar Ø, mm', 12], ['Maximum load, kN', 75], null, null, null, () => { const A = PI / 4 * s.a ** 2; return `Double shear: area = 2 × ${fmt(A)} mm²\nShear strength = P/(2A) = ${fmt(s.b * 1e3 / 2 / A, 1)} N/mm²`; }],
    ven: [['Inlet Ø, mm', 25], ['Throat Ø, mm', 15], ['Mercury reading, mm', 100], ['Litres collected', 25], ['Time, s', 29], () => { const a1 = PI / 4 * (s.a / 1e3) ** 2, a2 = PI / 4 * (s.b / 1e3) ** 2, h = 12.6 * s.c / 1e3, Qt = a1 * a2 * Math.sqrt(2 * G * h) / Math.sqrt(a1 * a1 - a2 * a2), Q = s.d / 1e3 / s.g; return `h = 12.6·x = ${fmt(h, 3)} m of water\nActual Q      = volume/time = ${fmt(Q * 1e3, 4)} lps\nTheoretical Q = ${fmt(Qt * 1e3, 4)} lps\nCd = ${fmt(Q / Qt, 3)}${Q > Qt ? '\n⚠ Cd above 1 is impossible: recheck the readings.' : ''}`; }],
    fr: [['Pipe Ø, mm', 20], ['Length, m', 3], ['Mercury reading, mm', 60], ['Litres collected', 20], ['Time, s', 45], () => { const v = s.d / 1e3 / s.g / (PI / 4 * (s.a / 1e3) ** 2), h = 12.6 * s.c / 1e3; return `hf = 12.6·x = ${fmt(h, 3)} m of water\nv = Q/A = ${fmt(v, 3)} m/s\nf = 2g·d·hf/(4L·v²) = ${fmt(2 * G * s.a / 1e3 * h / (4 * s.b * v * v), 5)}\nUsual range 0.004–0.010`; }],
    pu: [['Piston Ø, mm', 40], ['Stroke, mm', 45], ['Speed, rpm (double acting)', 300], ['Litres collected', 20], ['Time, s', 37], () => { const Qt = 2 * PI / 4 * (s.a / 1e3) ** 2 * s.b / 1e3 * s.c / 60 * 1e3, Q = s.d / s.g; return `Theoretical Q = 2ALN/60 = ${fmt(Qt, 4)} lps\nActual Q = ${fmt(Q, 4)} lps\nSlip = ${fmt((Qt - Q) / Qt * 100, 1)} %\nCd   = ${fmt(Q / Qt, 3)}`; }]
  }[s.e];
  if (el._e !== s.e) { el._e = s.e;['a', 'b', 'c', 'd', 'g'].forEach((k, i) => { const l = s._el[k].parentElement, q = E[i]; l.style.display = q ? '' : 'none'; if (q) { l.firstChild.textContent = q[0] + ' '; s._el[k].value = q[1]; s[k] = q[1]; } }); }
  box.innerHTML = '<p style="margin:0"><b>Type your own readings above.</b> The sample values are invented, only to show the arithmetic. Work it out by hand first, then check here.</p>'; out.textContent = E[5]();
});

/* L19 job estimate */
W.job = el => setup(el, [R('d', 'Raw bar Ø', 32, 12, 80, 'mm'), R('L', 'Cut length', 80, 20, 300, 'mm', 5), R('r', 'Steel rate', 75, 40, 150, '₹/kg'), R('t', 'Machine time', 45, 5, 240, 'min', 5), R('mr', 'Machine + labour', 250, 100, 800, '₹/h', 10), R('oh', 'Overheads', 20, 0, 100, '%', 5)], (s, box, out) => {
  const kg = PI / 4 * s.d ** 2 * s.L * 7.85e-6, m = kg * s.r, l = s.t / 60 * s.mr, o = (m + l) * s.oh / 100, T = m + l + o, b = [['Material', m, 'fb'], ['Machining', l, 'fo'], ['Overheads', o, 'fg']];
  box.innerHTML = svg(460, 190, b.map((q, i) => text(90, 45 + i * 50, q[0], '', 'end') + rect(100, 25 + i * 50, 280 * q[1] / (Math.max(m, l, o) || 1), 30, q[2]) + text(108 + 280 * q[1] / (Math.max(m, l, o) || 1), 45 + i * 50, '₹ ' + fmt(q[1], 0), '', 'start')).join(''));
  out.textContent = `Mass = π/4·d²·L·ρ = ${fmt(kg, 3)} kg\nMaterial   ₹ ${fmt(m)}\nMachining  ₹ ${fmt(l)}\nOverheads  ₹ ${fmt(o)}\nJob cost   ₹ ${fmt(T)}\n\nThe rates are examples: enter your own.`;
});

/* ================= SEMESTER IV ================= */
const show = (s, map, m) => Object.entries(map).forEach(([k, ms]) => (s._el[k].tagName === 'LABEL' ? s._el[k] : s._el[k].parentElement).style.display = ms.includes(m) ? '' : 'none');

/* L21 gas processes */
W.gasproc = el => setup(el, [Sel('m', 'Process', 'T', [['V', 'Constant volume'], ['P', 'Constant pressure'], ['T', 'Isothermal'], ['S', 'Adiabatic (isentropic)'], ['N', 'Polytropic, n = 1.25']]), Nn('mass', 'Mass', 0.25, 'kg'), Nn('p', 'p₁', 1, 'bar'), Nn('T', 'T₁', 145, '°C'), R('r', 'Ratio (T₂/T₁ for V and P, V₂/V₁ for the rest)', 3, 0.2, 5, '', 0.1)], (s, box, out) => {
  const Rg = 0.287, cv = 0.718, cp = 1.005, p1 = s.p * 100, T1 = s.T + 273, V1 = s.mass * Rg * T1 / p1, n = { T: 1, S: 1.4, N: 1.25 }[s.m]; let p2, V2, T2, Wk;
  if (s.m === 'V') { T2 = T1 * s.r; V2 = V1; p2 = p1 * s.r; Wk = 0; } else if (s.m === 'P') { T2 = T1 * s.r; p2 = p1; V2 = V1 * s.r; Wk = p1 * (V2 - V1); }
  else { V2 = V1 * s.r; p2 = p1 * Math.pow(s.r, -n); T2 = T1 * Math.pow(s.r, 1 - n); Wk = n === 1 ? p1 * V1 * Math.log(s.r) : (p1 * V1 - p2 * V2) / (n - 1); }
  const dU = s.mass * cv * (T2 - T1), dS = s.mass * (cv * Math.log(T2 / T1) + Rg * Math.log(V2 / V1)), xm = Math.max(V1, V2) * 1.2, ym = Math.max(p1, p2) / 100 * 1.15, path = n ? lin(V1, V2, 60).map(v => [v, p1 / 100 * Math.pow(V1 / v, n)]) : [[V1, p1 / 100], [V2, p2 / 100]];
  box.innerHTML = chart({ x: [0, xm], y: [0, ym], xl: 'volume, m³', yl: 'pressure, bar', series: [{ p: path }], extra: (X, Y) => `<polygon class="fo" style="stroke:none" points="${X(V1)},${Y(0)} ${path.map(q => X(q[0]) + ',' + Y(q[1])).join(' ')} ${X(V2)},${Y(0)}"/>`, pts: [[V1, p1 / 100], [V2, p2 / 100, 6, 'fp']], labels: [[V1, p1 / 100, '1', 9, -8, 'ot'], [V2, p2 / 100, '2', 9, -8]] });
  out.textContent = `Air: R 0.287, Cv 0.718, Cp 1.005 kJ/kgK\n\nState 1: ${fmt(p1 / 100, 3)} bar, ${fmt(V1, 4)} m³, ${fmt(T1, 1)} K\nState 2: ${fmt(p2 / 100, 3)} bar, ${fmt(V2, 4)} m³, ${fmt(T2, 1)} K\n\nWork done W        = ${fmt(Wk)} kJ  (shaded area)\nChange in U = mCvΔT = ${fmt(dU)} kJ\nHeat Q = W + ΔU    = ${fmt(Wk + dU)} kJ\nChange in entropy  = ${fmt(dS, 4)} kJ/K\n\n+ W is work done by the gas, + Q is heat added.`;
});

/* L22 air cycles */
W.cycle = el => setup(el, [{ k: 'm', t: 'seg', v: 'O', o: [['O', 'Otto'], ['D', 'Diesel'], ['J', 'Joule'], ['C', 'Carnot']] }, R('r', 'Compression ratio', 8, 3, 24, '', 0.5), R('c', 'Cut-off, % of stroke', 6, 1, 20, '%', 0.5), R('rp', 'Pressure ratio', 6, 2, 20, '', 0.5), R('t1', 'Cold temperature', 27, 0, 60, '°C'), R('t3', 'Hot temperature', 1500, 300, 2200, '°C', 50)], (s, box, out) => {
  show(s, { r: 'OD', c: 'D', rp: 'J', t1: 'OJC', t3: 'OJC' }, s.m); const g = 1.4, T1 = s.t1 + 273, T3 = s.t3 + 273; let eta, o, path = [], f;
  const adi = (v1, p1, v2) => lin(v1, v2, 30).map(v => [v, p1 * Math.pow(v1 / v, g)]), iso = (v1, p1, v2) => lin(v1, v2, 30).map(v => [v, p1 * v1 / v]);
  if (s.m === 'O') { const r = s.r, p2 = Math.pow(r, g), T2 = T1 * Math.pow(r, g - 1), p3 = p2 * T3 / T2; eta = 1 - Math.pow(r, 1 - g); path = [...adi(1, 1, 1 / r), ...adi(1 / r, p3, 1), [1, 1]]; f = x => 1 - Math.pow(x, 1 - g); o = `η = 1 − 1/r^(γ−1)\n  = 1 − 1/${r}^0.4 = ${fmt(eta * 100)} %\n\nT₂ = T₁·r^0.4 = ${fmt(T2, 0)} K (${fmt(T2 - 273, 0)} °C)\np₂ = p₁·r^1.4 = ${fmt(p2, 1)} × p₁${T3 <= T2 ? '\n⚠ The hot temperature is below T₂: no heat can be added.' : ''}`; }
  else if (s.m === 'D') { const r = s.r, rc = 1 + s.c / 100 * (r - 1), e = (x, q) => 1 - (Math.pow(q, g) - 1) / (Math.pow(x, g - 1) * g * (q - 1)); eta = e(r, rc); const p2 = Math.pow(r, g); path = [...adi(1, 1, 1 / r), [rc / r, p2], ...adi(rc / r, p2, 1), [1, 1]]; f = x => e(x, 1 + s.c / 100 * (x - 1)); o = `Cut-off ratio ρ = 1 + ${s.c / 100}(r − 1) = ${fmt(rc, 3)}\n\nη = 1 − (ρ^γ − 1)/[r^(γ−1)·γ(ρ − 1)]\n  = ${fmt(eta * 100)} %\n\nOtto at the same r would give ${fmt((1 - Math.pow(r, 1 - g)) * 100)} %.\nDiesel engines win in practice because they\nrun at a much higher r.`; }
  else if (s.m === 'J') { const q = s.rp, v2 = Math.pow(q, -1 / g), T2 = T1 * Math.pow(q, (g - 1) / g), v3 = v2 * T3 / T2; eta = 1 - Math.pow(q, (1 - g) / g); path = [...adi(1, 1, v2), [v3, q], ...adi(v3, q, v3 * Math.pow(q, 1 / g)), [1, 1]]; f = x => 1 - Math.pow(x, (1 - g) / g); o = `Gas turbine (Brayton) cycle\nη = 1 − 1/rp^((γ−1)/γ)\n  = ${fmt(eta * 100)} %\n\nT₂ = ${fmt(T2, 0)} K after compression\nT₄ = ${fmt(T3 * Math.pow(q, (1 - g) / g), 0)} K at exhaust`; }
  else { eta = 1 - T1 / T3; const q = Math.pow(T3 / T1, 1 / (g - 1)), x = 2; const v3 = 1, v2 = 1 / x, p2 = x * 100, v4 = v3 * q, v1 = v2 * q; path = [...iso(v2, p2, v3), ...adi(v3, 100, v4), ...iso(v4, 100 * Math.pow(1 / q, g), v1), ...adi(v1, 100 * Math.pow(1 / q, g) * v4 / v1, v2)]; f = null; o = `η = 1 − T₂/T₁ = 1 − ${T1}/${T3}\n  = ${fmt(eta * 100)} %  (kelvin, always)\n\nNo engine working between these two\ntemperatures can do better.\n\nAdiabatic expansion ratio = ${fmt(q, 1)}`; }
  const xm = Math.max(...path.map(p => p[0])), ym = Math.max(...path.map(p => p[1])), xr = s.m === 'J' ? [2, 20] : [3, 24];
  const a = chart({ x: s.m === 'C' ? [0.4, xm * 1.2] : [0, xm * 1.08], logx: s.m === 'C', logy: s.m === 'C', y: s.m === 'C' ? [Math.min(...path.map(p => p[1])) * 0.8, ym * 1.2] : [0, ym * 1.08], h: 250, xl: s.m === 'C' ? 'volume (log scale, relative)' : 'volume ÷ V₁', yl: 'pressure ÷ p₁', series: [{ p: path.concat([path[0]]) }] });
  box.innerHTML = a + (f ? chart({ x: xr, y: [0, 80], h: 190, xl: s.m === 'J' ? 'pressure ratio' : 'compression ratio', yl: 'efficiency, %', series: [{ p: lin(xr[0], xr[1], 50).map(x => [x, f(x) * 100]), c: 'o' }], pts: [[s.m === 'J' ? s.rp : s.r, eta * 100]] }) : ''); out.textContent = o;
});

/* L23 compressor */
W.compressor = el => setup(el, [R('V', 'Free air', 3, 0.5, 20, 'm³/min', 0.5), R('p2', 'Delivery pressure (absolute)', 7, 2, 30, 'bar', 0.5), R('T1', 'Inlet temperature', 15, 0, 45, '°C'), R('n', 'Index n', 1.3, 1.05, 1.4, '', 0.05), R('c', 'Clearance', 5, 0, 12, '%', 0.5)], (s, box, out) => {
  const p1 = 1, r = s.p2 / p1, V = s.V / 60, T1 = s.T1 + 273, iso = 100 * V * Math.log(r), pw = (n, st) => st * n / (n - 1) * 100 * V * (Math.pow(r, (n - 1) / n / st) - 1), a = pw(1.4, 1), p = pw(s.n, 1), two = pw(s.n, 2), pi = Math.sqrt(r), ve = 1 + s.c / 100 - s.c / 100 * Math.pow(r, 1 / s.n), vs = (st, n) => lin(1, Math.pow(1 / st, 1 / n), 40).map(v => [v, Math.pow(1 / v, n)]);
  const v2 = Math.pow(1 / pi, 1 / s.n), l2 = lin(1 / pi, 1 / pi * v2, 30).map(v => [v, pi * Math.pow(1 / pi / v, s.n)]);
  box.innerHTML = chart({ x: [0, 1.05], y: [0, r * 1.1], xl: 'volume ÷ V₁', yl: 'pressure, bar', series: [{ p: vs(r, 1), c: 'd' }, { p: vs(r, s.n) }, { p: [...vs(pi, s.n), ...l2], c: 'o' }] }) + '<div class="legend"><span><i style="background:var(--pri)"></i>single stage</span><span><i style="background:var(--acc)"></i>two stage with intercooling</span><span><i style="background:var(--soft)"></i>isothermal (ideal)</span></div>';
  out.textContent = `Inlet 1 bar (100 kN/m²), pressure ratio ${fmt(r, 1)}\n\nIsothermal power = p₁V₁·ln r  = ${fmt(iso)} kW\n${('Polytropic, n = ' + s.n).padEnd(30)}= ${fmt(p)} kW\nAdiabatic, n = 1.4            = ${fmt(a)} kW\nIsothermal efficiency         = ${fmt(iso / p * 100, 1)} %\nDelivery temperature          = ${fmt(T1 * Math.pow(r, (s.n - 1) / s.n) - 273, 0)} °C\n\nTWO STAGE, perfect intercooling\nBest middle pressure √(p₁p₂)  = ${fmt(pi, 2)} bar\nPower ${fmt(two)} kW: saves ${fmt((1 - two / p) * 100, 1)} %\n\nVolumetric efficiency (single)\n= 1 + c − c·r^(1/n) = ${fmt(ve * 100, 1)} %`;
});

/* L24 combustion */
W.burn = el => setup(el, [R('C', 'Carbon', 92, 0, 100, '%', 0.5), R('H', 'Hydrogen', 4, 0, 25, '%', 0.5), R('S', 'Sulphur', 2, 0, 6, '%', 0.5), R('O', 'Oxygen', 1.5, 0, 45, '%', 0.5), R('x', 'Excess air', 50, 0, 100, '%', 5)], (s, box, out) => {
  const C = s.C / 100, H = s.H / 100, S = s.S / 100, O = s.O / 100, Hn = Math.max(0, H - O / 8), o2 = 8 / 3 * C + 8 * Hn + S, th = o2 / 0.23, ac = th * (1 + s.x / 100), g = [['CO₂', 11 / 3 * C], ['H₂O', 9 * H], ['SO₂', 2 * S], ['O₂', 0.23 * (ac - th)], ['N₂', 0.77 * ac]], t = g.reduce((a, b) => a + b[1], 0), sum = s.C + s.H + s.S + s.O, hcv = 33800 * C + 144000 * Hn + 9270 * S;
  box.innerHTML = svg(460, 240, g.map((q, i) => text(60, 38 + i * 42, q[0], '', 'end') + rect(70, 20 + i * 42, t ? 290 * q[1] / t : 0, 26, i === 4 ? 'fg' : i % 2 ? 'fo' : 'fb') + text(76 + (t ? 290 * q[1] / t : 0), 38 + i * 42, t ? fmt(q[1] / t * 100, 1) + ' %' : '', '', 'start')).join('') + text(230, 234, 'products of combustion, % by mass', 's'));
  out.textContent = `${sum > 100 ? '⚠ The fuel adds up to ' + fmt(sum) + ' %. Keep it at 100 or less.\n\n' : ''}O₂ needed = 8C/3 + 8(H − O/8) + S = ${fmt(o2, 3)} kg/kg\nTheoretical air = O₂ × 100/23 = ${fmt(th, 2)} kg/kg\nActual air = ${fmt(ac, 2)} kg/kg\n\nProducts, kg per kg of fuel\n${g.map(q => `  ${q[0]}  ${fmt(q[1], 3)}`).join('\n')}\n  total ${fmt(t, 2)}\n\nDulong: HCV = ${fmt(hcv, 0)} kJ/kg\nLCV = HCV − 9H × 2466 = ${fmt(hcv - 9 * H * 2466, 0)} kJ/kg\nAsh and inerts ${fmt(Math.max(0, 100 - sum))} %`;
});

/* valve and port timing, L24 and L37 */
W.timing = el => {
  let a = 0; const api = setup(el, [{ k: 'm', t: 'seg', v: 'p', o: [['p', '4-stroke petrol'], ['d', '4-stroke diesel'], ['t', '2-stroke petrol']] }], (s, box, out) => {
    const two = s.m === 't', T = { p: [['Inlet valve', -15, 215, 92, 'b'], ['Compression', 215, 330, 74, 'd'], ['Power', 360, 495, 74, 'o'], ['Exhaust valve', 495, 735, 110, 'ob']], d: [['Inlet valve', -20, 215, 92, 'b'], ['Compression', 215, 345, 74, 'd'], ['Power', 360, 495, 74, 'o'], ['Exhaust valve', 495, 735, 110, 'ob']], t: [['Inlet port', 300, 420, 74, 'b'], ['Exhaust port', 110, 250, 110, 'ob'], ['Transfer port', 120, 240, 92, 'o']] }[s.m];
    const X = (d, r) => [170 + r * Math.sin(rad(d)), 150 - r * Math.cos(rad(d))], cyc = two ? 360 : 720, A = ((a % cyc) + cyc) % cyc; let g = circ(170, 150, 60, 'd') + line(170, 20, 170, 280, 'cl') + text(170, 14, 'TDC') + text(170, 296, 'BDC');
    T.forEach(q => { const p = lin(q[1], q[2], 40).map(d => X(d, q[3])); g += `<polyline points="${pts(p)}" style="fill:none;stroke:${q[4] === 'b' ? 'var(--pri)' : q[4] === 'd' ? 'var(--soft)' : 'var(--acc)'};stroke-width:8${q[4] === 'ob' ? ';stroke-dasharray:6 4' : ''}"/>`; });
    const e = X(A, 60); g += line(170, 150, e[0], e[1], 'k') + circ(e[0], e[1], 5, 'fi'); const act = T.filter(q => [A - cyc, A, A + cyc].some(v => v >= q[1] && v <= q[2])).map(q => q[0]);
    const y = 70 + 55 * (1 - Math.cos(rad(A))); g += rect(345, 40, 80, 200, 'fg') + rect(347, y, 76, 40, 'fb') + text(385, 262, 'piston', 's'); box.innerHTML = svg(460, 305, g);
    out.textContent = `Crank angle ${fmt(A, 0)}° ${A % 360 < 180 ? '(piston going down)' : '(piston going up)'}\nNow: ${act.join(' and ') || '—'}${act.length ? (two ? ' open' : '') : ''}\n\n${two ? 'Typical port timing (symmetrical)\nInlet opens and closes 60° either side of TDC\nExhaust opens 70° before BDC, closes 70° after\nTransfer opens 60° before BDC, closes 60° after' : `Typical valve timing\nInlet opens ${s.m === 'p' ? 15 : 20}° before TDC, closes 35° after BDC\nExhaust opens 45° before BDC, closes 15° after TDC\n${s.m === 'p' ? 'Spark about 30° before TDC' : 'Fuel injection starts about 15° before TDC'}\nOverlap = ${s.m === 'p' ? 30 : 35}°`}\n\nBlue = inlet, dashed orange = exhaust.\nReal engines differ: follow the engine plate.`;
  });
  animCtl($('.ctl', el), el, dt => { a += dt * 90; api.go(); }, () => { a += 15; api.go(); });
};

/* L25, L37 engine trial */
W.engine = el => setup(el, [Sel('st', 'Engine', '4', [['4', 'Four stroke'], ['2', 'Two stroke']]), Nn('d', 'Bore', 80, 'mm'), Nn('L', 'Stroke', 110, 'mm'), Nn('k', 'Cylinders', 1, ''), Nn('N', 'Speed', 1500, 'rpm'), Nn('pm', 'Indicated mean effective pressure', 6.5, 'bar'), Nn('T', 'Brake torque', 22, 'N·m'), Nn('mf', 'Fuel used', 1.1, 'kg/h'), Nn('cv', 'Calorific value', 43000, 'kJ/kg'), Nn('mw', 'Cooling water', 4.5, 'kg/min'), Nn('dt', 'Water temperature rise', 12, '°C'), Nn('me', 'Exhaust gas', 35, 'kg/h'), Nn('te', 'Exhaust above room', 320, '°C')], (s, box, out) => {
  const n = s.N / (+s.st === 4 ? 2 : 1) / 60, ip = s.pm * 100 * PI / 4 * (s.d / 1e3) ** 2 * s.L / 1e3 * n * s.k, bp = 2 * PI * s.N * s.T / 60000, h = s.mf * s.cv / 3600, w = s.mw / 60 * 4.187 * s.dt, e = s.me / 3600 * 1.005 * s.te, u = h - bp - w - e, b = [['Brake power', bp, 'fb'], ['Cooling water', w, 'fo'], ['Exhaust', e, 'fg'], ['Unaccounted', u, 'fh']];
  box.innerHTML = svg(460, 220, b.map((q, i) => text(110, 42 + i * 46, q[0], '', 'end') + rect(118, 22 + i * 46, 250 * Math.max(0, q[1]) / h, 30, q[2]) + text(124 + 250 * Math.max(0, q[1]) / h, 42 + i * 46, fmt(q[1] / h * 100, 1) + ' %', '', 'start')).join('') + text(230, 214, 'heat balance, % of heat supplied', 's'));
  out.textContent = `IP = pm·L·A·n·k = ${fmt(ip, 2)} kW\nBP = 2πNT/60000 = ${fmt(bp, 2)} kW\nFP = IP − BP    = ${fmt(ip - bp, 2)} kW\n\nMechanical efficiency  ${fmt(bp / ip * 100, 1)} %\nHeat supplied          ${fmt(h, 2)} kW\nIndicated thermal η    ${fmt(ip / h * 100, 1)} %\nBrake thermal η        ${fmt(bp / h * 100, 1)} %\nBSFC                   ${fmt(s.mf / bp, 3)} kg/kWh${bp > ip ? '\n⚠ BP cannot exceed IP: check the readings.' : ''}${u < 0 ? '\n⚠ More heat leaves than enters: check the readings.' : ''}`;
});

/* L26 drilling and tool life */
W.toollife = el => setup(el, [Sel('t', 'Tool', 'h', [['h', 'High speed steel (n 0.125)'], ['c', 'Cemented carbide (n 0.25)'], ['k', 'Ceramic (n 0.4)']]), R('V', 'Cutting speed', 35, 10, 400, 'm/min'), R('D', 'Drill Ø', 20, 2, 50, 'mm'), R('f', 'Feed', 0.2, 0.05, 0.6, 'mm/rev', 0.05), R('h', 'Hole depth', 40, 5, 150, 'mm')], (s, box, out) => {
  const [n, C] = { h: [0.125, 70], c: [0.25, 300], k: [0.4, 900] }[s.t], T = Math.pow(C / s.V, 1 / n), N = 1000 * s.V / PI / s.D, A = 0.3 * s.D, v = lin(Math.max(5, s.V * 0.5), s.V * 1.6, 60);
  const ym = Math.min(Math.max(T * 2.5, 5), 1e6); box.innerHTML = chart({ x: [v[0], v[60]], y: [0, ym], xl: 'cutting speed, m/min', yl: 'tool life, min', series: [{ p: v.map(x => [x, Math.min(Math.pow(C / x, 1 / n), ym * 1.2)]) }], pts: [[s.V, Math.min(T, ym)]] });
  out.textContent = `TOOL LIFE (Taylor): V·Tⁿ = C\nn = ${n}, C = ${C} (example for steel)\nT = (C/V)^(1/n) = ${T > 1e4 ? 'over 10,000' : fmt(T, 1)} min\n\n10 % more speed leaves ${fmt(Math.pow(1.1, -1 / n) * 100, 0)} % of that life.\n\nDRILLING Ø${s.D} at ${s.V} m/min\nN = 1000V/(πD) = ${fmt(N, 0)} rpm\nPoint travel 0.3D = ${fmt(A, 1)} mm\nTime = (depth + 0.3D)/(f·N) = ${fmt((s.h + A) / s.f / N, 2)} min\n\nSpeeds above the tool's normal range give a\ntool life too short to use.`;
});

/* L27 crank and slotted link */
W.quick = el => {
  let a = -150; const api = setup(el, [R('r', 'Crank radius', 75, 30, 120, 'mm', 5), R('c', 'Centre distance', 200, 150, 260, 'mm', 10), R('L', 'Slotted link', 500, 350, 600, 'mm', 10), R('N', 'Crank speed', 30, 10, 80, 'rpm')], (s, box, out) => {
    const r = Math.min(s.r, s.c * 0.85), k = 0.5, ox = 190, oy = 290, cy = oy - s.c * k, th = rad(-a), px = ox + r * k * Math.cos(th), py = cy - r * k * Math.sin(th), ph = Math.atan2(px - ox, oy - py), tx = ox + s.L * k * Math.sin(ph), ty = oy - s.L * k * Math.cos(ph), top = oy - s.L * k, al = 2 * deg(Math.acos(r / s.c)), st = 2 * s.L * r / s.c, w = 2 * PI * s.N / 60;
    const cut = Math.sin(th) > -r / s.c; // pin above the tangent points
    box.innerHTML = svg(460, 310, line(20, top + 8, 440, top + 8, 'd') + rect(tx - 10, top - 22, 170, 24, 'fb') + rect(tx + 150, top - 12, 14, 34, 'fo') + line(ox, oy, tx, ty, 'k') + `<line x1="${ox}" y1="${oy}" x2="${tx}" y2="${ty}" style="stroke:var(--ink);stroke-width:7;stroke-opacity:.25"/>` + circ(ox, cy, r * k, 'cl') + line(ox, cy, px, py, 'o') + circ(px, py, 7, 'fa') + circ(ox, cy, 5, 'fi') + circ(ox, oy, 6, 'fi') + line(tx, ty, tx, top) + text(ox + 14, oy + 6, 'pivot', 's', 'start') + text(360, 250, cut ? 'forward (cutting) stroke' : 'return (idle) stroke', cut ? 'bt' : 'ot'));
    out.textContent = `cos(α/2) = r/c = ${fmt(r, 0)}/${s.c}\nα = ${fmt(al, 1)}° (return)\nβ = 360 − α = ${fmt(360 - al, 1)}° (cutting)\n\nCutting time : return time = ${fmt((360 - al) / al, 2)} : 1\nStroke = 2·L·r/c = ${fmt(st, 0)} mm\n\nMean cutting speed = stroke ÷ cutting time\n= ${fmt(st / 1000 * s.N * 360 / (360 - al), 1)} m/min\n\nA shorter crank gives a shorter stroke and\nbrings the ratio closer to 1.${r < s.r ? '\n⚠ Crank limited so that it stays above the pivot.' : ''}`;
  });
  animCtl($('.ctl', el), el, dt => { a += dt * api.st.N * 3; api.go(); }, () => { a += 15; api.go(); });
};

/* L28, L39 indexing and gear blank */
const PLATES = { 'Brown & Sharpe 1': [15, 16, 17, 18, 19, 20], 'Brown & Sharpe 2': [21, 23, 27, 29, 31, 33], 'Brown & Sharpe 3': [37, 39, 41, 43, 47, 49] }, CHG = [24, 24, 28, 32, 40, 44, 48, 56, 64, 72, 86, 100];
const gcd = (a, b) => b ? gcd(b, a % b) : a;
function indexing(z) {                               // simple: whole turns + holes on a circle
  const whole = Math.floor(40 / z), rem = 40 - whole * z; if (!rem) return { whole, txt: 'no plate needed' };
  const g = gcd(rem, z), a = rem / g, b = z / g; for (const [p, cs] of Object.entries(PLATES)) for (const c of cs) if (c % b === 0) return { whole, holes: a * c / b, circle: c, plate: p }; return null;
}
function differential(z) {
  let best = null; for (let d = 1; d <= 12 && !best; d++) for (const zz of [z + d, z - d]) { const ix = zz > 1 && indexing(zz); if (!ix) continue; const n = 40 * (zz - z), g = gcd(Math.abs(n), zz), a = Math.abs(n) / g, b = zz / g;
    for (const D of CHG) for (const F of CHG) if (D !== F && D * b === F * a) { best = { zz, ix, tr: [D, F], sign: Math.sign(n), a, b }; break; } if (!best) for (const D of CHG) for (const E1 of CHG) for (const F of CHG) for (const G1 of CHG) { if (best || D >= E1 && D !== E1 || new Set([D, E1, F, G1]).size < 4) continue; if (D * E1 * b === F * G1 * a) best = { zz, ix, tr: [D, E1, F, G1], sign: Math.sign(n), a, b }; } if (best) break; } return best;
}
W.index = el => setup(el, [R('z', 'Divisions (teeth)', 28, 2, 127, ''), R('m', 'Module', 1.5, 1, 6, 'mm', 0.25), R('b', 'Helix angle (0 = spur)', 0, 0, 45, '°')], (s, box, out) => {
  const z = s.z, ix = indexing(z), dx = ix ? null : differential(z), C = ix || (dx && dx.ix), k = 120; let g = circ(150, 150, k + 14, 'fg'); const tx = q => q.holes ? `${q.whole ? q.whole + ' turn' + (q.whole > 1 ? 's' : '') + ' + ' : ''}${q.holes} holes on the ${q.circle} circle (${q.plate})` : `${q.whole} full turn${q.whole > 1 ? 's' : ''}, no plate needed`;
  if (C && C.circle) { for (let i = 0; i < C.circle; i++) { const a = 2 * PI * i / C.circle - PI / 2; g += circ(150 + k * Math.cos(a), 150 + k * Math.sin(a), i === 0 || i === C.holes ? 6 : 3, i === 0 || i === C.holes ? 'fa' : 'k'); } const a0 = -PI / 2, a1 = 2 * PI * C.holes / C.circle - PI / 2; g += line(150, 150, 150 + k * Math.cos(a0), 150 + k * Math.sin(a0), 'o') + line(150, 150, 150 + k * Math.cos(a1), 150 + k * Math.sin(a1), 'o') + text(380, 200, C.holes + ' spaces on the', '') + text(380, 220, C.circle + '-hole circle', 'ot'); } else g += text(150, 155, 'full turns only');
  const be = rad(s.b), d = s.m * z / Math.cos(be), zv = z / Math.cos(be) ** 3, cut = zv >= 135 ? 1 : zv >= 55 ? 2 : zv >= 35 ? 3 : zv >= 26 ? 4 : zv >= 21 ? 5 : zv >= 17 ? 6 : zv >= 14 ? 7 : 8, ld = PI * d / Math.tan(be);
  box.innerHTML = svg(460, 300, g + text(380, 60, z + ' divisions', 'bt') + text(380, 82, '360/' + z + ' = ' + fmt(360 / z, 3) + '°', 's') + text(380, 130, 'crank turns', '') + text(380, 152, '40/' + z, 'ot'));
  out.textContent = `Crank movement = 40/${z}\n${ix ? `SIMPLE INDEXING\n${tx(ix)}` : dx ? `Simple indexing is not possible.\nDIFFERENTIAL INDEXING, choose Z′ = ${dx.zz}\nCrank: ${tx(dx.ix)}\nGear ratio = 40(Z′ − Z)/Z′ = ${dx.sign < 0 ? '−' : ''}${dx.a}/${dx.b}\nChange gears: drivers ${dx.tr.length === 2 ? dx.tr[0] + ', driven ' + dx.tr[1] : dx.tr[0] + ' × ' + dx.tr[1] + ', driven ' + dx.tr[2] + ' × ' + dx.tr[3]}\nPlate turns ${dx.sign > 0 ? 'the same way as' : 'opposite to'} the crank` : 'Not found with this gear set.'}\n\nGEAR BLANK, module ${s.m}\nBlank Ø = ${s.b ? 'm·z/cos β + 2m' : 'm(z + 2)'} = ${fmt(d + 2 * s.m, 2)} mm\nDepth of cut = 2.25m = ${fmt(2.25 * s.m, 2)} mm\nInvolute cutter No. ${z < 12 ? '— (below 12 teeth)' : cut}${s.b ? `  (virtual teeth ${fmt(zv, 1)})\nSwivel table to ${s.b}°\nLead of helix = πd/tan β = ${fmt(ld, 1)} mm` : ''}`;
});

/* L29 unconventional process chooser */
W.unconv = el => setup(el, [Sel('mat', 'Work material', 'hs', [['hs', 'Hardened steel'], ['gl', 'Glass or ceramic'], ['ti', 'Titanium sheet'], ['pl', 'Plastic, rubber, food']]), Sel('job', 'Job', 'cav', [['cav', 'Blind cavity or die'], ['cut', 'Cut a profile through'], ['hole', 'Tiny deep hole'], ['thick', 'Cut thick plate fast']])], (s, box, out) => {
  const P = { 'Abrasive jet (AJM)': [0, 1, 0, 1, 0, 1, 1, 0], 'Water jet (WJM / AWJM)': [1, 1, 1, 2, 0, 2, 0, 2], 'Ultrasonic (USM)': [0, 2, 0, 0, 2, 0, 1, 0], 'EDM (die sinking)': [2, 0, 1, 0, 2, 0, 2, 0], 'Wire cut EDM': [2, 0, 2, 0, 0, 2, 0, 1], 'Laser beam (LBM)': [1, 1, 1, 1, 0, 2, 2, 0], 'Electron beam (EBM)': [1, 1, 1, 0, 0, 1, 2, 0], 'Plasma arc (PAM)': [1, 0, 1, 0, 0, 1, 0, 2] }, mi = ['hs', 'gl', 'ti', 'pl'].indexOf(s.mat), ji = 4 + ['cav', 'cut', 'hole', 'thick'].indexOf(s.job), q = Object.entries(P).map(([n, v]) => [n, v[mi], v[ji], v[mi] && v[ji] ? v[mi] + v[ji] : 0]).sort((a, b) => b[3] - a[3]);
  box.innerHTML = svg(460, 300, q.map((r, i) => text(190, 30 + i * 34, r[0], r[3] ? '' : 's', 'end') + rect(200, 14 + i * 34, r[3] * 36, 22, r[3] === 4 ? 'fb' : 'fo') + text(206 + r[3] * 36, 30 + i * 34, r[3] === 4 ? 'good choice' : r[3] === 3 ? 'possible' : r[3] ? 'limited' : r[1] ? 'wrong kind of job' : 'unsuitable material', r[3] ? '' : 's', 'start')).join(''));
  const b = q[0], why = { 'Abrasive jet (AJM)': 'Good on brittle, heat-sensitive parts; slow.', 'Water jet (WJM / AWJM)': 'No heat. Add abrasive for metal and glass.', 'Ultrasonic (USM)': 'Works best on hard, brittle material.', 'EDM (die sinking)': 'Work must conduct electricity; hardness does not matter.', 'Wire cut EDM': 'Accurate profiles in any conducting material.', 'Laser beam (LBM)': 'Very small holes and thin sheet; no tool wear.', 'Electron beam (EBM)': 'Very fine holes, but needs a vacuum.', 'Plasma arc (PAM)': 'Fast on thick conducting plate; rough edge.' };
  out.textContent = b[3] ? `Best match: ${b[0]}\n${why[b[0]]}\n\nAsk these questions in order:\n1 Does the work conduct electricity?\n2 Is it brittle or ductile?\n3 Can it stand heat?\n4 What finish and tolerance are needed?\n5 What will it cost per part?\n\nA simplified guide for learning, not a\nprocess sheet.` : 'None of these processes suits the pair well.\nTry another job or material.';
});

/* L30 lathe choice by quantity */
W.batch = el => setup(el, [R('q', 'Quantity', 200, 1, 5000, ''), R('a', 'Centre lathe: time per piece', 12, 2, 30, 'min'), R('b', 'Capstan: time per piece', 4, 0.5, 15, 'min', 0.5), R('c', 'Automatic: time per piece', 0.8, 0.1, 5, 'min', 0.1), R('sb', 'Capstan set-up', 120, 10, 400, 'min', 10), R('sc', 'Automatic set-up', 600, 60, 1500, 'min', 20)], (s, box, out) => {
  const r = [4, 5, 9], M = [['Centre lathe', 10, s.a, r[0]], ['Capstan lathe', s.sb, s.b, r[1]], ['Automatic lathe', s.sc, s.c, r[2]]], cost = (m, q) => (m[1] / q + m[2]) * m[3], x = []; for (let e = 0; e <= 3.7; e += 0.05) x.push(Math.pow(10, e)); const all = M.map(m => cost(m, s.q)), bi = all.indexOf(Math.min(...all)), be = (a, b) => (b[1] * b[3] - a[1] * a[3]) / (a[2] * a[3] - b[2] * b[3]);
  box.innerHTML = chart({ x: [1, 5000], logx: 1, y: [1, 10000], logy: 1, xl: 'quantity', yl: 'cost per piece, ₹', series: M.map((m, i) => ({ p: x.map(q => [q, cost(m, q)]), c: ['d', 'b', 'o'][i] })), pts: [[s.q, all[bi]]] }) + '<div class="legend"><span><i style="background:var(--soft)"></i>centre lathe</span><span><i style="background:var(--pri)"></i>capstan</span><span><i style="background:var(--acc)"></i>automatic</span></div>';
  const b1 = be(M[0], M[1]), b2 = be(M[1], M[2]); out.textContent = `Example rates: ₹ 4, 5 and 9 per minute\n\nCost per piece for ${s.q}\n${M.map((m, i) => `  ${m[0].padEnd(16)} ₹ ${fmt(all[i])}`).join('\n')}\n\nCheapest: ${M[bi][0]}\n\nBreak-even quantity\n  centre → capstan    ${b1 > 0 ? fmt(b1, 0) : '—'}\n  capstan → automatic ${b2 > 0 ? fmt(b2, 0) : '—'}\n\nSet-up time is shared by the whole batch, so\nthe right machine depends on quantity.`;
});

/* L31 DC circuit and motor */
W.dc = el => setup(el, [{ k: 'm', t: 'seg', v: 'c', o: [['c', 'Series–parallel circuit'], ['d', 'DC shunt motor']] }, R('V', 'Supply', 12, 1, 240, 'V'), R('r1', 'R₁ (series)', 4, 0, 50, 'Ω'), R('r2', 'R₂', 3, 1, 50, 'Ω'), R('r3', 'R₃ (parallel with R₂)', 6, 1, 50, 'Ω'), R('ra', 'Armature resistance', 0.5, 0.1, 3, 'Ω', 0.1), R('il', 'Armature current', 20, 1, 80, 'A'), R('fx', 'Field flux', 100, 50, 120, '%', 5)], (s, box, out) => {
  show(s, { V: 'c', r1: 'c', r2: 'c', r3: 'c', ra: 'd', il: 'd', fx: 'd' }, s.m);
  if (s.m === 'c') {
    const rp = s.r2 * s.r3 / (s.r2 + s.r3), Rt = s.r1 + rp, I = s.V / Rt, vp = I * rp, R_ = (x, y, w, h, t, c) => rect(x, y, w, h, 'fb') + text(x + w / 2, y - 8, t, c || 'bt');
    box.innerHTML = svg(460, 260, `<path class="k" d="M60 120 V50 H130 M200 50 H270 M270 50 V30 H300 M370 30 H400 V50 M270 50 V110 H300 M370 110 H400 V50 M400 50 H430 V210 H60 V140"/>` + line(44, 120, 76, 120, 'k') + line(52, 140, 68, 140, 'k') + text(34, 135, s.V + ' V', 'ot', 'end').replace('x="34"', 'x="42"') + R_(130, 39, 70, 22, 'R₁ ' + s.r1 + ' Ω') + R_(300, 19, 70, 22, '').replace('<text', '<text') + text(335, 58, 'R₂ ' + s.r2 + ' Ω', 'bt') + rect(300, 99, 70, 22, 'fb') + text(335, 138, 'R₃ ' + s.r3 + ' Ω', 'bt') + vec(90, 50, 115, 50, 'o') + text(100, 40, fmt(I) + ' A', 'ot'));
    out.textContent = `Parallel pair: R₂R₃/(R₂ + R₃) = ${fmt(rp, 3)} Ω\nTotal R = R₁ + that = ${fmt(Rt, 3)} Ω\nTotal I = V/R = ${fmt(I, 3)} A\n\nVoltage across R₁ = ${fmt(I * s.r1, 3)} V\nVoltage across the pair = ${fmt(vp, 3)} V\nI₂ = ${fmt(vp / s.r2, 3)} A   I₃ = ${fmt(vp / s.r3, 3)} A\n\nKirchhoff check\nI₂ + I₃ = ${fmt(vp / s.r2 + vp / s.r3, 3)} A = total I\nV₁ + V pair = ${fmt(I * s.r1 + vp, 3)} V = supply\n\nPower = V·I = ${fmt(s.V * I)} W`;
  } else {
    const V = 220, Eb = V - s.il * s.ra, N = 1500 * (Eb / 219.5) / (s.fx / 100), Ist = V / s.ra, T = Eb * s.il / (2 * PI * N / 60);
    box.innerHTML = chart({ x: [0, 80], y: [0, 3200], xl: 'armature current, A', yl: 'speed, rpm', series: [{ p: lin(0, 80, 20).map(i => [i, 1500 * ((V - i * s.ra) / 219.5) / (s.fx / 100)]) }], pts: [[s.il, N]] });
    out.textContent = `220 V shunt motor, about 1500 rpm at no load\n\nBack emf Eb = V − Ia·Ra = ${fmt(Eb)} V\nSpeed N ∝ Eb/Φ = ${fmt(N, 0)} rpm\nTorque = Eb·Ia/ω = ${fmt(T, 1)} N·m (before friction)\n\nSTARTING: speed 0, so Eb = 0\nI = V/Ra = ${fmt(Ist, 0)} A\nThat is why a starter adds resistance first.\n\nWeakening the field raises the speed.\n⚠ If the field opens fully, the motor overspeeds.`;
  }
});

/* L32 AC wave, transformer, induction motor */
W.ac = el => setup(el, [{ k: 'm', t: 'seg', v: 'w', o: [['w', 'Sine wave and power factor'], ['t', 'Transformer'], ['i', 'Induction motor']] }, R('V', 'RMS voltage', 230, 10, 440, 'V', 5), R('I', 'RMS current', 5, 1, 50, 'A'), R('ph', 'Current lags by', 30, 0, 90, '°'), R('f', 'Frequency', 50, 5, 100, 'Hz'), R('n1', 'Primary turns', 500, 50, 2000, '', 10), R('n2', 'Secondary turns', 100, 10, 2000, '', 10), Sel('p', 'Poles', '4', ['2', '4', '6', '8']), R('sl', 'Slip', 4, 0.5, 15, '%', 0.5)], (s, box, out) => {
  show(s, { V: 'wt', I: 'w', ph: 'w', f: 'wi', n1: 't', n2: 't', p: 'i', sl: 'i' }, s.m);
  if (s.m === 'w') { const T = 1000 / s.f, vm = s.V * Math.SQRT2, w = lin(0, 2 * T, 160), pf = Math.cos(rad(s.ph)); box.innerHTML = chart({ x: [0, 2 * T], y: [-1.15, 1.15], xl: 'time, ms', yl: 'part of peak value', series: [{ p: w.map(t => [t, Math.sin(2 * PI * t / T)]) }, { p: w.map(t => [t, 0.75 * Math.sin(2 * PI * t / T - rad(s.ph))]), c: 'o', dash: 1 }, { p: [[0, 0], [2 * T, 0]], c: 'd' }] }) + '<div class="legend"><span><i style="background:var(--pri)"></i>voltage</span><span><i style="background:var(--acc)"></i>current (dashed)</span></div>'; out.textContent = `Peak voltage = RMS × √2 = ${fmt(vm, 1)} V\nAverage (half cycle) = 0.637 × peak = ${fmt(0.637 * vm, 1)} V\nTime period T = 1/f = ${fmt(T, 2)} ms\n\nPower factor = cos φ = ${fmt(pf, 3)}\nApparent power VI     = ${fmt(s.V * s.I, 0)} VA\nReal power VI·cos φ   = ${fmt(s.V * s.I * pf, 0)} W\nReactive VI·sin φ     = ${fmt(s.V * s.I * Math.sin(rad(s.ph)), 0)} VAr`; }
  else if (s.m === 't') { const v2 = s.V * s.n2 / s.n1, c = (x, n, l) => Array.from({ length: Math.min(12, Math.max(3, Math.round(n / 100))) }, (_, i) => line(x - 14, 70 + i * 11, x + 34, 76 + i * 11, l)).join(''); box.innerHTML = svg(460, 260, rect(130, 30, 200, 190, 'fh') + `<rect x="160" y="60" width="140" height="130" style="fill:var(--card);stroke:var(--ink)"/>` + c(135, s.n1, 'b') + c(305, s.n2, 'o') + text(80, 130, fmt(s.V, 0) + ' V', 'bt') + text(400, 130, fmt(v2, 1) + ' V', 'ot') + text(230, 245, 'laminated steel core', 's')); out.textContent = `V₂ = V₁ × N₂/N₁ = ${fmt(v2, 1)} V\n${s.n2 > s.n1 ? 'Step-up' : s.n2 < s.n1 ? 'Step-down' : 'Isolation (1 : 1)'} transformer\nCurrent ratio I₂/I₁ = N₁/N₂ = ${fmt(s.n1 / s.n2, 3)}\n\nEMF equation: E = 4.44·f·N·Φm\nΦm at 50 Hz = ${fmt(s.V / (4.44 * 50 * s.n1) * 1000, 3)} mWb\n\nLosses: iron (steady) and copper (∝ I²).\nBest efficiency when the two are equal.\nOn DC there is no changing flux and no output;\nthe primary would overheat.`; }
  else { const Ns = 120 * s.f / s.p, N = Ns * (1 - s.sl / 100), sm = 0.2, tq = x => 2 / ((x / sm) + (sm / Math.max(x, 1e-6))); box.innerHTML = chart({ x: [0, Ns], y: [0, 1.1], xl: 'rotor speed, rpm', yl: 'torque ÷ maximum (typical)', series: [{ p: lin(0, Ns, 100).map(n => [n, tq(1 - n / Ns)]) }], pts: [[N, tq(s.sl / 100)]] }); out.textContent = `Synchronous speed Ns = 120f/P = ${fmt(Ns, 0)} rpm\nRotor speed = Ns(1 − s) = ${fmt(N, 0)} rpm\nRotor frequency = s·f = ${fmt(s.sl / 100 * s.f, 2)} Hz\n\nAt zero slip no voltage is induced in the rotor,\nso there is no torque: the rotor must lag.\n\nChange f (a VFD does this) and the whole\nspeed range moves with it.`; }
});

/* L33 stepper */
W.stepper = el => {
  let k = 0; const api = setup(el, [{ k: 'm', t: 'seg', v: 'f', o: [['f', 'Full step'], ['h', 'Half step']] }, { k: 'd', t: 'seg', v: '1', o: [['1', 'Forward'], ['-1', 'Reverse']] }, Sel('sa', 'Real motor step angle', '1.8', [['0.9', '0.9°'], ['1.8', '1.8°'], ['7.5', '7.5°'], ['15', '15°']]), R('hz', 'Pulse rate', 400, 10, 3000, 'pulses/s', 10)], (s, box, out) => {
    const h = s.m === 'h', n = h ? 8 : 4, i = ((k % n) + n) % n, on = h ? [[0], [0, 1], [1], [1, 2], [2], [2, 3], [3], [3, 0]][i] : [[0], [1], [2], [3]][i], ang = (h ? 45 : 90) * k, P = ['A', 'B', 'C', 'D']; let g = circ(170, 150, 130, 'fg') + `<circle cx="170" cy="150" r="78" style="fill:var(--card);stroke:var(--ink)"/>`;
    P.forEach((p, j) => { const a = rad(90 * j - 90), x = 170 + 100 * Math.cos(a), y = 150 + 100 * Math.sin(a); g += rect(x - 20, y - 20, 40, 40, on.includes(j) ? 'fo' : 'fg') + text(x, y + 5, p + (on.includes(j) ? ' on' : ''), on.includes(j) ? 'ot' : ''); });
    g += `<g transform="rotate(${ang} 170 150)"><rect class="fb" x="154" y="82" width="32" height="136"/><text x="170" y="104" text-anchor="middle" class="bt">N</text><text x="170" y="208" text-anchor="middle" class="bt">S</text></g>` + circ(170, 150, 7, 'fi') + text(385, 40, 'step', 's') + text(425, 40, 'ABCD', 's');
    const seq = h ? ['1000', '1100', '0100', '0110', '0010', '0011', '0001', '1001'] : ['1000', '0100', '0010', '0001']; seq.forEach((q, j) => g += text(385, 66 + j * 24, j + 1, j === i ? 'ot' : '') + text(425, 66 + j * 24, q, j === i ? 'ot' : '')); box.innerHTML = svg(460, 300, g);
    const sa = +s.sa / (h ? 2 : 1); out.textContent = `Model motor: 4 phases, ${h ? 45 : 90}° per pulse\nPulses sent: ${k}   position: ${fmt(ang, 0)}°\n\nREAL MOTOR\nStep angle = ${sa}°${h ? ' (halved by half stepping)' : ''}\nSteps per revolution = 360/${sa} = ${fmt(360 / sa, 0)}\nSpeed = ${s.hz} × ${sa}/360 × 60 = ${fmt(s.hz * sa / 6, 1)} rpm\n\nPosition comes from counting pulses: no sensor.\nToo fast or too much load and it misses steps\nwithout telling the controller.`;
  }); animCtl($('.ctl', el), el, dt => { api.acc = (api.acc || 0) + dt; if (api.acc > 0.45) { api.acc = 0; k += +api.st.d; api.go(); } }, () => { k += +api.st.d; api.go(); });
};

/* L34 rectifier */
W.rect = el => setup(el, [{ k: 'm', t: 'seg', v: 'b', o: [['h', 'Half wave'], ['c', 'Centre tap full wave'], ['b', 'Bridge']] }, R('V', 'Secondary RMS (each half for centre tap)', 12, 3, 30, 'V'), R('C', 'Filter capacitor', 0, 0, 4700, 'µF', 100), R('Rl', 'Load', 100, 10, 1000, 'Ω', 10), { k: 'reg', t: 'chk', l: '7805 regulator', v: false }], (s, box, out) => {
  const dr = s.m === 'b' ? 1.4 : 0.7, vm = s.V * Math.SQRT2, f = 50, th = lin(0, 60, 600), src = t => { const v = vm * Math.sin(2 * PI * f * t / 1000); return Math.max(0, (s.m === 'h' ? v : Math.abs(v)) - dr); }, o = []; let vc = 0; const tau = s.Rl * s.C * 1e-6 * 1000;
  th.forEach((t, i) => { const v = src(t); if (s.C) { vc = Math.max(v, vc * Math.exp(-(i ? th[1] : 0) / tau)); o.push([t, vc]); } else o.push([t, v]); });
  const tail = o.filter(q => q[0] >= 20), av = tail.reduce((a, q) => a + q[1], 0) / tail.length, mn = Math.min(...tail.map(q => q[1])), mx = Math.max(...tail.map(q => q[1])), ok = mn >= 7;
  box.innerHTML = chart({ x: [0, 60], y: [0, vm * 1.15], xl: 'time, ms', yl: 'output, V', series: [{ p: th.map(t => [t, src(t)]), c: 'd' }, { p: o }].concat(s.reg ? [{ p: o.map(q => [q[0], Math.min(5, Math.max(0, q[1] - 2))]), c: 'o' }] : []) });
  out.textContent = `Peak = ${s.V} × √2 = ${fmt(vm, 1)} V, less ${dr} V in diode${s.m === 'b' ? 's' : ''}\nAverage output = ${fmt(av, 2)} V\nRipple (peak to peak) = ${fmt(mx - mn, 2)} V at ${s.m === 'h' ? 50 : 100} Hz\nDiodes used: ${{ h: 1, c: 2, b: 4 }[s.m]}\nPeak inverse voltage ≈ ${fmt(s.m === 'c' ? 2 * vm : s.m === 'h' && s.C ? 2 * vm : vm, 1)} V\n\nIdeal, no filter: Vdc = ${s.m === 'h' ? 'Vm/π' : '2Vm/π'} = ${fmt(vm * (s.m === 'h' ? 1 : 2) / PI, 2)} V${s.reg ? `\n\n7805: ${ok ? 'steady 5 V (orange line)' : '⚠ input falls below 7 V, so the output dips.\nAdd capacitance or voltage.'}\nHeat in the 7805 ≈ ${fmt(Math.max(0, av - 5) * 5 / s.Rl, 2)} W` : ''}`;
});

/* L35, L38 gates and ladder */
W.logic = el => {
  let run = false, A = 0, B = 0, st = 0, sp = 0, ol = 0; lab(el); const c = div(el, 'ctl'), row = div(el, 'row'), b1 = div(row), b2 = div(row);
  const G = { AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), 'EX-OR': (a, b) => a ^ b, 'EX-NOR': (a, b) => 1 - (a ^ b), 'NOT A': a => 1 - a }, X = { AND: 'A·B', OR: 'A + B', NAND: "(A·B)'", NOR: "(A + B)'", 'EX-OR': "A·B' + A'·B", 'EX-NOR': "A·B + A'·B'", 'NOT A': "A'" };
  const draw = () => {
    if (st && !sp && !ol) run = true; if (sp || ol) run = false;
    c.innerHTML = [['A', A, 'Input A = ' + A], ['B', B, 'Input B = ' + B], ['st', st, st ? 'START held' : 'Hold START'], ['sp', sp, sp ? 'STOP held' : 'Hold STOP'], ['ol', ol, ol ? 'Overload tripped' : 'Trip overload']].map(q => `<button data-k="${q[0]}" class="${q[1] ? 'on' : ''}">${q[2]}</button>`).join('');
    b1.innerHTML = '<table><tr><th>Gate</th><th>Expression</th><th>Output now</th><th>Output for AB = 00, 01, 10, 11</th></tr>' + Object.keys(G).map(g => `<tr><td><b>${g}</b></td><td>${X[g]}</td><td><b>${G[g](A, B)}</b></td><td class="mono">${[[0, 0], [0, 1], [1, 0], [1, 1]].map(v => G[g](...v)).join(', ')}</td></tr>`).join('') + '</table>';
    const w = on => on ? 'stroke:var(--acc);stroke-width:5' : 'stroke:var(--ink);stroke-width:2', L = (x1, y1, x2, y2, on) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="${w(on)}"/>`, ct = (x, y, nc, on, t) => L(x - 8, y - 14, x - 8, y + 14) + L(x + 8, y - 14, x + 8, y + 14) + (nc ? L(x - 12, y + 14, x + 12, y - 14) : '') + text(x, y - 20, t, on ? 'ot' : ''), n1 = !sp, n2 = n1 && !ol, n3 = n2 && (st || run);
    b2.innerHTML = svg(460, 260, L(20, 20, 20, 230, true) + L(440, 20, 440, 230) + L(20, 80, 82, 80, true) + ct(90, 80, 1, n1, 'STOP') + L(98, 80, 162, 80, n1) + ct(170, 80, 1, n2, 'OL') + L(178, 80, 262, 80, n2) + ct(270, 80, 0, st, 'START') + L(278, 80, 372, 80, n3) + L(225, 80, 225, 135, n2) + L(225, 135, 262, 135, n2) + ct(270, 135, 0, run, 'M (seal-in)') + L(278, 135, 320, 135, n3) + L(320, 135, 320, 80, n3) + circ(390, 80, 18, run ? 'fo' : 'k') + text(390, 85, 'M') + L(408, 80, 440, 80, run) + L(20, 200, 162, 200, true) + ct(170, 200, 0, run, 'M') + L(178, 200, 372, 200, run) + circ(390, 200, 18, run ? 'fo' : 'k') + text(390, 205, 'L') + L(408, 200, 440, 200, run) + text(230, 250, run ? 'Motor RUNNING, lamp on' : 'Motor stopped', run ? 'ot' : ''));
  };
  c.onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k; if (k === 'A') A ^= 1; else if (k === 'B') B ^= 1; else if (k === 'st') st ^= 1; else if (k === 'sp') sp ^= 1; else ol ^= 1; draw(); };
  div(el, 'hint', 'Start the motor: hold START, then release it. The seal-in contact M keeps the coil on. Thick orange lines carry current. Here STOP and OL are drawn as normally closed contacts, as in a wired starter; a PLC program depends on how the push button is wired.'); draw();
};

/* L36 fits */
W.fit = el => setup(el, [Sel('p', 'Fit for Ø25 (18–30 mm range)', 'H7/g6', Object.keys({ 'H8/f7': 1, 'H7/g6': 1, 'H7/h6': 1, 'H7/k6': 1, 'H7/p6': 1 })), Nn('d', 'Basic size', 25, 'mm')], (s, box, out) => {
  const F = { 'H8/f7': [33, 0, -20, -41, 'running fit: shafts in plain bearings'], 'H7/g6': [21, 0, -7, -20, 'sliding fit: spigots, slides'], 'H7/h6': [21, 0, 0, -13, 'locational fit: easy assembly by hand'], 'H7/k6': [21, 0, 15, 2, 'light keying fit: couplings, gears with keys'], 'H7/p6': [21, 0, 35, 22, 'press fit: bushes, fixed parts'] }[s.p], [ES, EI, es, ei, use] = F, mx = ES - ei, mn = EI - es, ty = mn >= 0 ? 'CLEARANCE' : mx <= 0 ? 'INTERFERENCE' : 'TRANSITION', y = v => 150 - v * 2.2;
  box.innerHTML = svg(460, 290, line(20, 150, 440, 150, 'k') + text(24, 142, 'zero line = basic size', 's', 'start') + rect(170, y(ES), 80, (ES - EI) * 2.2, 'fb') + text(210, y(ES) - 8, 'hole', 'bt') + rect(280, y(es), 80, (es - ei) * 2.2, 'fo') + text(320, es > 10 ? y(es) - 8 : y(ei) + 18, 'shaft', 'ot') + text(400, y(es) + 4, (es > 0 ? '+' : '') + es, 's') + text(400, y(ei) + 12, (ei > 0 ? '+' : '') + ei, 's') + text(140, y(ES) + 4, '+' + ES, 's') + text(230, 280, 'deviations in micrometres (0.001 mm)', 's'));
  const z = v => fmt(s.d + v / 1000, 3); out.textContent = `Ø${s.d} ${s.p}: ${ty} FIT\n${use}\n\nHole  ${z(ES)} / ${z(EI)} mm   tolerance ${ES - EI} µm\nShaft ${z(es)} / ${z(ei)} mm   tolerance ${es - ei} µm\n\nLargest hole − smallest shaft = ${mx} µm\nSmallest hole − largest shaft = ${mn} µm\n${ty === 'TRANSITION' ? 'It may come out either way.' : ty === 'CLEARANCE' ? 'Always loose.' : 'Always tight.'}${s.d <= 18 || s.d > 30 ? '\n\n⚠ These deviations hold only for sizes over 18\nand up to 30 mm. Use a table for other sizes.' : ''}`;
});

/* record calculators for the Semester IV practicals */
function recordLab(el, names, calc) {
  return setup(el, [Sel('e', 'Experiment', names[0][0], names)].concat('abcdgh'.split('').map(k => Nn(k, k, 1, ''))), (s, box, out) => {
    const E = calc(s)[s.e], f = E[E.length - 1];
    if (el._e !== s.e) { el._e = s.e; 'abcdgh'.split('').forEach((k, i) => { const l = s._el[k].parentElement, q = i < E.length - 1 ? E[i] : null; l.style.display = q ? '' : 'none'; if (q) { l.firstChild.textContent = q[0] + ' '; s._el[k].value = q[1]; s[k] = q[1]; } }); }
    box.innerHTML = '<p style="margin:0"><b>Type your own readings above.</b> The sample values are invented, only to show the arithmetic. Work it out by hand first, then check here.</p>'; out.textContent = f();
  });
}
W.rectherm = el => recordLab(el, [['v', 'Redwood viscosity'], ['m', 'Morse test (4 cylinders)'], ['c', 'Compressor volumetric efficiency'], ['k', 'Thermal conductivity, guarded plate'], ['r', 'Refrigerator COP']], s => ({
  v: [['Time for 50 cc, s', 120], ['Oil density, kg/m³', 880], () => { const n = s.a < 100 ? 0.26 * s.a - 179 / s.a : 0.247 * s.a - 50 / s.a; return `${s.a < 100 ? 'ν = 0.26t − 179/t  (34 to 100 s)' : 'ν = 0.247t − 50/t  (above 100 s)'}\nKinematic viscosity = ${fmt(n, 2)} cSt (mm²/s)\nAbsolute viscosity  = ν·ρ = ${fmt(n * s.b / 1e6, 5)} N·s/m²\n                    = ${fmt(n * s.b / 1000, 2)} cP${s.a < 34 ? '\n⚠ Below 34 s the formula does not apply.' : ''}\n\nUse the constants given in your own laboratory\nmanual if they differ.`; }],
  m: [['BP, all four firing, kW', 20], ['BP, cylinder 1 cut, kW', 13.6], ['BP, 2 cut, kW', 13.4], ['BP, 3 cut, kW', 13.5], ['BP, 4 cut, kW', 13.7], () => { const i = [s.b, s.c, s.d, s.g].map(x => s.a - x), I = i.reduce((p, q) => p + q, 0); return `IP of each cylinder = BP − BP with it cut\n${i.map((x, k) => `  IP${k + 1} = ${fmt(x)} kW`).join('\n')}\nTotal IP = ${fmt(I)} kW\nFP = ${fmt(I - s.a)} kW\nMechanical efficiency = ${fmt(s.a / I * 100, 1)} %\n\nSpeed must return to the same value before\neach reading.`; }],
  c: [['Orifice Ø, mm', 15], ['Water manometer, mm', 60], ['Orifice Cd', 0.62], ['Cylinder Ø, mm', 100], ['Stroke, mm', 90], ['Speed, rpm', 400], () => { const ra = 1.16, h = s.b / 1000 * 1000 / ra, Va = s.c * PI / 4 * (s.a / 1e3) ** 2 * Math.sqrt(2 * G * h), Vs = PI / 4 * (s.d / 1e3) ** 2 * s.g / 1e3 * s.h / 60; return `Head of air = h·ρw/ρa = ${fmt(h, 2)} m  (ρa 1.16 at 31 °C)\nActual volume = Cd·A·√(2gH) = ${fmt(Va * 60, 4)} m³/min\nSwept volume (single acting) = ${fmt(Vs * 60, 4)} m³/min\nVolumetric efficiency = ${fmt(Va / Vs * 100, 1)} %${Va > Vs ? '\n⚠ Above 100 %: recheck the readings.' : ''}`; }],
  k: [['Heater power, W', 30], ['Plate Ø, mm', 180], ['Thickness of one specimen, mm', 12], ['Hot plate, °C', 75], ['Cold plate, °C', 45], () => { const A = PI / 4 * (s.b / 1e3) ** 2; return `Area = ${fmt(A, 5)} m²\nHeat through one specimen = half the power\n  q = ${fmt(s.a / 2)} W\nk = q·x/(A·ΔT) = ${fmt(s.a / 2 * s.c / 1e3 / A / (s.d - s.g), 3)} W/mK\n\nWait for steady state: readings that do not\nchange for about 30 minutes.`; }],
  r: [['Water in evaporator tank, kg', 10], ['Temperature fall, °C', 8], ['Time taken, min', 15], ['Compressor input, kW', 0.2], () => { const q = s.a * 4.187 * s.b / (s.c * 60); return `Refrigerating effect = m·Cp·ΔT/time\n  = ${fmt(q, 3)} kW = ${fmt(q / 3.517, 3)} tonnes\nActual COP = effect/compressor input\n  = ${fmt(q / s.d, 2)}`; }]
}));
W.recelec = el => recordLab(el, [['o', "Ohm's law"], ['d', 'DC shunt motor, brake test'], ['i', 'Induction motor, brake test (3 phase)'], ['p', '1 phase motor, brake test'], ['r', 'LED series resistor'], ['s', 'Stepper motor speed']], s => ({
  o: [['Voltmeter, V', 6], ['Ammeter, A', 0.12], () => `R = V/I = ${fmt(s.a / s.b, 1)} Ω\nPower = V·I = ${fmt(s.a * s.b, 3)} W\n\nPlot V against I: a straight line through the\norigin, with slope R.`],
  d: [['Supply, V', 220], ['Line current, A', 12], ['Spring balance S₁, kg', 12], ['Spring balance S₂, kg', 2], ['Brake drum radius, m', 0.15], ['Speed, rpm', 1440], () => br(s, s.a * s.b, 'V·I')],
  i: [['Line voltage, V', 415], ['Wattmeter total, W', 2600], ['S₁, kg', 11], ['S₂, kg', 1.5], ['Brake drum radius, m', 0.15], ['Speed, rpm', 1440], () => br(s, s.b, 'W₁ + W₂') + `\nSlip (4 poles, 50 Hz) = ${fmt((1500 - s.h) / 15, 2)} %`],
  p: [['Wattmeter, W', 900], ['Line current, A', 5.2], ['S₁, kg', 5], ['S₂, kg', 1], ['Brake drum radius, m', 0.1], ['Speed, rpm', 1440], () => br(s, s.a, 'wattmeter') + `\nPower factor = W/(230·I) = ${fmt(s.a / 230 / s.b, 2)}`],
  r: [['Supply, V', 5], ['LED forward voltage, V', 2], ['LED current, mA', 15], () => { const R0 = (s.a - s.b) / s.c * 1000; return `R = (Vs − Vf)/I = ${fmt(R0, 0)} Ω\nPower in R = ${fmt((s.a - s.b) * s.c, 0)} mW\nChoose the next higher standard value.${s.a <= s.b ? '\n⚠ The supply must be above the LED voltage.' : ''}`; }],
  s: [['Step angle, °', 1.8], ['Pulse rate, per second', 200], () => `Steps per revolution = ${fmt(360 / s.a, 0)}\nSpeed = ${fmt(s.a * s.b / 6, 1)} rpm`]
}));
function br(s, inp, t) { const T = (s.c - s.d) * G * s.g, o = 2 * PI * s.h * T / 60; return `Torque = (S₁ − S₂)·9.81·r = ${fmt(T)} N·m\nOutput = 2πNT/60 = ${fmt(o, 0)} W\nInput (${t}) = ${fmt(inp, 0)} W\nEfficiency = ${fmt(o / inp * 100, 1)} %${o > inp ? '\n⚠ Above 100 %: recheck the readings.' : ''}`; }

SW.lib = { $, $$, fmt, form, div, lab, setup, R, Nn, Sel, svg, line, rect, text, circ, vec, chart, lin, interp, show, animCtl, recordLab, dimL, nextStd, rad, deg, pts };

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

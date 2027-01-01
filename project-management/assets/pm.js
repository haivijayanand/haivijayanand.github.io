/*
TOOL:    project-management/assets/pm.js — shared engine for the 30-Day Project Management Course: page shell, progress, quiz, charts and 29 interactive labs
FAMILY:  project-management
VERSION: 1.0.0
DATE:    2027-01-01
CHAT:    Project management course for engineers in GitHub
CHANGES: 1.0.0 - first version; page shell, quiz, certificate, chart helper and keyboard (M F T P S X [ ]) from manufacturing/assets/mf.js 1.0.0; new labs built on one critical-path engine (cpm)
STATUS:  working
*/
(function () {
'use strict';
const SW = window.SW = window.SW || {};
SW.version = '1.0.0';
const ND = () => (window.SW_DAYS ? SW_DAYS.length : 30);
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const store = {
  get(k, d) { try { const v = localStorage.getItem('pm30:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('pm30:' + k, JSON.stringify(v)); } catch (e) { } }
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
SW.resetProgress = () => { if (confirm('Clear all progress, ticks and quiz scores stored in this browser?')) { try { Object.keys(localStorage).filter(k => k.startsWith('pm30:')).forEach(k => localStorage.removeItem(k)); } catch (e) { } location.reload(); } };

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
function div(host, cls, html) { const d = document.createElement('div'); if (cls) d.className = cls; if (html) d.innerHTML = html; if (cls === 'out') outLines(d); host.appendChild(d); return d; }
/* result panels: plain lines wrap, lines that are table rows (columns made with spaces) keep their shape and scroll */
function outLines(d) { Object.defineProperty(d, 'textContent', { get() { return Array.from(d.childNodes).map(n => n.textContent).join('\n'); }, set(t) { d.innerHTML = String(t).split('\n').map(l => `<span class="ln${/\S {2,}\S/.test(l) ? ' tb' : ''}">${esc(l) || ' '}</span>`).join(''); } }); }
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
/* Day 30: exam + certificate */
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
  const d0 = +(el.dataset.from || 1), d1 = +(el.dataset.to || 30), tot = d1 - d0 + 1, key = el.dataset.key || 'exam';
  const title = el.dataset.title || '30-Day Project Management Course for Engineers', topics = el.dataset.topics || 'project planning, scheduling, cost, procurement, risk, quality, control and leadership';
  el._upd = () => {
    const dm = doneMap(); let n = 0; for (let i = d0; i <= d1; i++) if (dm[i]) n++;
    const sc = store.get(key + 'score', null);
    card.innerHTML = `<div class="series" style="letter-spacing:.2em;color:var(--soft)">CERTIFICATE OF COMPLETION</div><h2>${esc(title)}</h2><p>This is to certify that</p><div class="nm">${esc(nmIn.value || 'Your name')}</div><p>has worked through <b>${n} of ${tot}</b> days of ${esc(topics)}${sc ? `, and scored <b>${sc[0]} / ${sc[1]}</b> in the final assessment` : ''}.</p><p class="hint">${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · haivijayanand.github.io/project-management</p>${n < tot || !sc ? `<p class="hint">(Complete all ${tot} days and the final assessment to make it count.)</p>` : ''}<p class="hint">A course-completion certificate — not an official or university certification.</p>`;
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



const svgW = (w, h, s) => `<svg viewBox="0 0 ${w} ${h}">${s}</svg>`;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
function rng(seed) { let s = (seed % 2147483647 + 2147483647) % 2147483647 || 1; return () => { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
function gauss(r) { let u = 0, v = 0; while (u === 0) u = r(); while (v === 0) v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * PI * v); }
function ncdf(z) { const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989423 * Math.exp(-z * z / 2); const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274)))); return z > 0 ? 1 - p : p; }
const rs = x => '₹ ' + fmt(x, 0);
const lakh = x => '₹ ' + fmt(x / 1e5, 2) + ' lakh';
function kpis(host, list) { host.innerHTML = '<div class="kpis">' + list.map(k => `<div><small>${k[0]}</small><b class="${k[2] || ''}">${k[1]}</b></div>`).join('') + '</div>'; }
/* editable table: cols [{h, t:'text'|'num'|'chk', s}] rows = array of arrays (edited in place) */
function edTable(host, cols, rows, cb, tmpl) {
  const box = div(host, 'tw');
  function render() {
    box.innerHTML = `<table class="ed"><tr>${cols.map(c => `<th>${c.h}</th>`).join('')}</tr>${rows.map((r, i) => `<tr>${cols.map((c, j) => c.t === 'chk' ? `<td style="text-align:center"><input type="checkbox" data-r="${i}" data-c="${j}" ${r[j] ? 'checked' : ''}></td>` : `<td><input class="${c.n ? 'sh' : c.t === 'text' ? 'nm' : ''}" type="${c.t === 'num' ? 'number' : 'text'}" step="${c.s || 'any'}" data-r="${i}" data-c="${j}" value="${esc(r[j])}"></td>`).join('')}</tr>`).join('')}</table>`;
    if (tmpl) { const b = document.createElement('button'); b.type = 'button'; b.textContent = '+ Add row'; b.onclick = () => { rows.push(tmpl.slice()); render(); cb(); }; box.appendChild(b); }
  }
  box.addEventListener('input', e => { const i = e.target; if (!i.dataset.r) return; const r = +i.dataset.r, c = +i.dataset.c; rows[r][c] = i.type === 'checkbox' ? i.checked : cols[c].t === 'num' ? (parseFloat(i.value) || 0) : i.value; cb(); });
  box.addEventListener('change', e => { if (e.target.type === 'checkbox') { const i = e.target; rows[+i.dataset.r][+i.dataset.c] = i.checked; cb(); } });
  render(); return box;
}
function bars(items, o) { /* items [[label, value, cls]] horizontal bars */
  o = o || {}; const W = o.w || 560, rh = 26, L = o.l || 150, H = items.length * rh + 30, mx = o.max || Math.max(...items.map(i => Math.abs(i[1])), 1e-9);
  let s = '';
  items.forEach((it, i) => { const y = 10 + i * rh, w = Math.abs(it[1]) / mx * (W - L - 90); s += `<text x="${L - 8}" y="${y + 16}" text-anchor="end">${esc(it[0])}</text><rect x="${L}" y="${y + 3}" width="${Math.max(w, 1)}" height="${rh - 8}" rx="3" class="${it[2] || 'fb'}"/><text x="${L + w + 6}" y="${y + 16}" class="s">${it[3] !== undefined ? it[3] : fmt(it[1], 1)}</text>`; });
  return svgW(W, H, s);
}

/* ================= PROJECT LABS ================= */
/* The running example: the GTB-150 gearbox test bench (fictional). id, name, weeks, predecessors, cost ₹ lakh, engineers */
const GTB = () => [
  ['A', 'Requirements & spec', 3, '', 4, 2], ['B', 'Concept & layout', 4, 'A', 8, 3], ['C', 'Mechanical detail design', 6, 'B', 18, 4], ['D', 'Electrical & control design', 5, 'B', 12, 3],
  ['E', 'Foundation & utilities', 8, 'B', 30, 1], ['F', 'Buy motor, dyno & drive', 14, 'B', 95, 1], ['G', 'Make frame & couplings', 7, 'C', 36, 2], ['H', 'Control panel & DAQ', 6, 'D', 28, 2],
  ['I', 'Assembly & alignment', 4, 'E,F,G', 14, 4], ['J', 'Wiring & software', 3, 'H,I', 12, 4], ['K', 'Commissioning', 2, 'J', 6, 4], ['L', 'Acceptance & handover', 2, 'K', 7, 3]];
const predsOf = r => String(r[3]).toUpperCase().split(/[\s,;]+/).filter(Boolean);
/* critical path method on rows [id, name, dur, preds]; delay = optional {id: weeks} added before the start */
function cpm(rows, delay) {
  const N = {}, order = []; delay = delay || {};
  for (const r of rows) { const id = String(r[0]).trim().toUpperCase(); if (!id) return { err: 'Every activity needs an ID.' }; if (N[id]) return { err: 'Activity ' + id + ' appears twice.' }; N[id] = { id, name: r[1], d: Math.max(+r[2] || 0, 0), p: predsOf(r), s: [] }; }
  for (const id in N) for (const p of N[id].p) { if (!N[p]) return { err: `Activity ${id} depends on ${p}, which does not exist.` }; N[p].s.push(id); }
  const indeg = {}; for (const id in N) indeg[id] = N[id].p.length;
  const q = Object.keys(N).filter(i => !indeg[i]); while (q.length) { const i = q.shift(); order.push(i); N[i].s.forEach(j => { if (--indeg[j] === 0) q.push(j); }); }
  if (order.length < Object.keys(N).length) return { err: 'The network has a loop: some activities wait for each other. Activities in or after the loop: ' + Object.keys(N).filter(i => !order.includes(i)).join(', ') };
  order.forEach(i => { const n = N[i]; n.ES = Math.max(0, ...n.p.map(p => N[p].EF)) + (delay[i] || 0); n.EF = n.ES + n.d; n.L = n.p.length ? Math.max(...n.p.map(p => N[p].L)) + 1 : 0; });
  const T = Math.max(0, ...order.map(i => N[i].EF));
  order.slice().reverse().forEach(i => { const n = N[i]; n.LF = n.s.length ? Math.min(...n.s.map(j => N[j].LS)) : T; n.LS = n.LF - n.d; n.TF = n.LS - n.ES; n.FF = (n.s.length ? Math.min(...n.s.map(j => N[j].ES - (delay[j] || 0))) : T) - n.EF; n.crit = n.TF < 1e-9; });
  return { N, order, T };
}
SW._cpm = cpm;
function two(t) { const o = ['', '']; let k = 0; t.split(' ').forEach(w => { if (k === 0 && o[0] && (o[0] + ' ' + w).length > 16) k = 1; o[k] = (o[k] + ' ' + w).trim(); }); return o.map(v => v.length > 18 ? v.slice(0, 17) + '…' : v); }
function netSvg(r, shown, back) { /* activity-on-node drawing; shown/back = sets of ids whose forward / backward values are visible */
  const N = r.N, cols = []; r.order.forEach(i => { (cols[N[i].L] = cols[N[i].L] || []).push(i); });
  const bw = 112, bh = 78, gx = 40, gy = 22, rowsN = Math.max(...cols.map(c => c.length)), Wd = Math.max(760, cols.length * (bw + gx) + 20), H = rowsN * (bh + gy) + 20, pos = {};
  cols.forEach((c, k) => c.forEach((i, j) => { pos[i] = [10 + k * (bw + gx), 10 + (rowsN - c.length) * (bh + gy) / 2 + j * (bh + gy)]; }));
  let s = '';
  r.order.forEach(i => N[i].p.forEach(p => { const a = pos[p], b = pos[i], cr = back && N[i].crit && N[p].crit && Math.abs(N[p].EF - N[i].ES) < 1e-9; const x1 = a[0] + bw, y1 = a[1] + bh / 2, x2 = b[0], y2 = b[1] + bh / 2; s += `<path d="M${x1},${y1} C${x1 + gx / 1.5},${y1} ${x2 - gx / 1.5},${y2} ${x2 - 7},${y2}" class="${cr ? 'o' : 'd'}"/>${arrow(x2, y2, 0, 8)}`; }));
  r.order.forEach(i => { const n = N[i], [x, y] = pos[i], f = !shown || shown.has(i), b = back && back.has(i), cr = b && n.crit; const v = (q, ok) => ok ? fmt(q, 1) : '·';
    s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" style="fill:var(--card)"/><rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" class="${cr ? 'fo' : 'fb'}"><title>${esc(n.id + ' ' + n.name)}</title></rect><text x="${x + 7}" y="${y + 16}" class="s">${v(n.ES, f)}</text><text x="${x + bw / 2}" y="${y + 16}" text-anchor="middle" class="s">${fmt(n.d, 1)} wk</text><text x="${x + bw - 7}" y="${y + 16}" text-anchor="end" class="s">${v(n.EF, f)}</text>${two(n.id + ' ' + n.name).map((t, k) => `<text x="${x + bw / 2}" y="${y + 36 + k * 14}" text-anchor="middle" style="font-weight:700;font-size:11.5px">${esc(t)}</text>`).join('')}<text x="${x + 7}" y="${y + 71}" class="s">${v(n.LS, b)}</text><text x="${x + bw / 2}" y="${y + 71}" text-anchor="middle" class="s">${b ? 'TF ' + fmt(n.TF, 1) : ''}</text><text x="${x + bw - 7}" y="${y + 71}" text-anchor="end" class="s">${v(n.LF, b)}</text>`; });
  return `<div style="overflow-x:auto"><div style="min-width:${Math.min(Wd, 900)}px">${svgW(Wd, H, s)}</div></div>`;
}
const ACT_COLS = [{ h: 'ID', t: 'text', n: 1 }, { h: 'Activity', t: 'text' }, { h: 'Weeks', t: 'num' }, { h: 'After', t: 'text', n: 1 }];
function pvAt(r, rows, t, late) { return rows.reduce((a, x) => { const n = r.N[String(x[0]).trim().toUpperCase()], s = late ? n.LS : n.ES; return a + (+x[4] || 0) * (n.d ? clamp((t - s) / n.d, 0, 1) : t >= s ? 1 : 0); }, 0); }
const sum = (a, f) => a.reduce((x, r) => x + f(r), 0);

/* Day 1 */
W.lifecycle = el => {
  lab(el);
  const st = form(el, [{ k: 't', t: 'range', l: 'Project time', min: 0, max: 100, v: 25, u: '%' }], draw);
  const box = div(el), out = div(el, 'out');
  const spend = t => 1 / (1 + Math.exp(-(t - 55) / 10)), infl = t => 1 / (1 + Math.exp((t - 30) / 11)), chg = t => Math.pow(100, t / 100);
  const ph = [[0, 10, 'Start'], [10, 35, 'Plan & design'], [35, 85, 'Build'], [85, 100, 'Close']];
  function draw() {
    const P = lin(0, 100, 60);
    box.innerHTML = chart({ w: 760, h: 300, x: [0, 100], y: [0, 105], xl: 'time, % of project', yl: '% of maximum', series: [{ p: P.map(t => [t, spend(t) * 100]), c: 'b' }, { p: P.map(t => [t, infl(t) * 100]), c: 'o' }, { p: P.map(t => [t, chg(t)]), c: 'k', dash: 1 }, { p: [[st.t, 0], [st.t, 105]], c: 'd' }], labels: [[72, 90, 'money spent', -10, 0, 'bt', 'end'], [12, 92, 'freedom to change', 8, 0, 'ot'], [88, 45, 'cost of a change', -8, 0, '', 'end']] });
    const p = ph.find(q => st.t <= q[1]);
    out.textContent = `Phase: ${p[2]}\nMoney spent so far:          ${fmt(spend(st.t) * 100, 0)} %\nFreedom left to change:      ${fmt(infl(st.t) * 100, 0)} %\nA change that cost ₹ 1 on day one now costs about ₹ ${fmt(chg(st.t), 0)}\n\nThe curves are typical shapes, not measured data. The message is real: decide early, when a line on paper is still only a line on paper.`;
  }
  draw(); animCtl(el, el, dt => { st.t = Math.min(100, st.t + dt * 12); if (st.t >= 100) st.t = 0; st._el.t.value = st.t; st._el.t._show(); draw(); }, () => { st.t = (Math.round(st.t / 10) * 10 + 10) % 110; st._el.t.value = st.t; st._el.t._show(); draw(); });
};
/* Day 2 */
W.approach = el => {
  lab(el);
  const q = [['r', 'Requirements known and stable', 7], ['h', 'Cost of changing a built item (hardware)', 8], ['s', 'Safety / statutory approval needed', 6], ['n', 'Technology new to us', 4], ['i', 'Can deliver useful pieces early', 3], ['u', 'User available every week', 4]];
  const st = form(el, q.map(a => ({ k: a[0], t: 'range', l: a[1], min: 0, max: 10, v: a[2] })), draw);
  const row = div(el, 'row'), box = div(row), out = div(row, 'out');
  function draw() {
    const pred = (st.r + st.h + st.s + (10 - st.i) + (10 - st.n) * .5) / 4.5 * 10, ag = ((10 - st.r) + (10 - st.h) + st.i + st.u + st.n * .5) / 4.5 * 10;
    const hyb = clamp(100 - Math.abs(pred - ag) * 1.1 + (st.h > 5 && st.n > 3 ? 8 : 0), 0, 100) * .8;
    const a = [['Predictive / stage-gate', pred], ['Hybrid', hyb], ['Agile', ag]]; const best = a.slice().sort((x, y) => y[1] - x[1])[0];
    box.innerHTML = bars(a.map(x => [x[0], x[1], x === best || x[0] === best[0] ? 'fo' : 'fb', fmt(x[1], 0)]), { max: 100, l: 170 });
    out.textContent = `Best match: ${best[0]}\n\n` + ({ 'Predictive / stage-gate': 'Freeze requirements, design, review at gates, then build. Control changes formally.', Hybrid: 'Gates for hardware and money; short sprints for software, controls and user screens inside the gates.', Agile: 'Short cycles, a working increment every 2–4 weeks, backlog re-ordered by the user.' })[best[0]] + '\n\nA simple weighting to start a discussion — not a rule.';
  }
  draw();
};
/* Day 3 */
W.select = el => {
  lab(el);
  const st = form(el, [{ k: 'r', t: 'num', l: 'Discount rate', v: 12, u: '%' }, { k: 'b', t: 'num', l: 'Budget available', v: 450, u: '₹ lakh' }, { k: 'w', t: 'range', l: 'Weight of money (rest is fit and risk)', min: 0, max: 100, s: 5, v: 50, u: '%' }], draw);
  const rows = [['Gearbox test bench', 315, 80, 7, 9, 4], ['New CNC grinder', 250, 62, 8, 6, 3], ['ERP upgrade', 120, 26, 6, 5, 6], ['Solar roof', 90, 19, 15, 4, 1]];
  edTable(el, [{ h: 'Project', t: 'text' }, { h: 'Invest ₹ lakh', t: 'num' }, { h: 'Net benefit / yr', t: 'num' }, { h: 'Life, yr', t: 'num' }, { h: 'Strategic fit 0–10', t: 'num' }, { h: 'Risk 0–10', t: 'num' }], rows, draw, ['New idea', 100, 25, 6, 5, 5]);
  const out = div(el, 'out');
  const npv = (I, s, n, r) => { let v = -I; for (let t = 1; t <= n; t++) v += s / Math.pow(1 + r, t); return v; };
  function irr(I, s, n) { if (s * n <= I) return NaN; let lo = 0, hi = 10; for (let k = 0; k < 80; k++) { const m = (lo + hi) / 2; if (npv(I, s, n, m) > 0) lo = m; else hi = m; } return lo * 100; }
  function draw() {
    const a = rows.map(r => ({ n: r[0], I: r[1], v: npv(r[1], r[2], r[3], st.r / 100), irr: irr(r[1], r[2], r[3]), pb: r[1] / r[2], r })), mp = Math.max(...a.map(x => x.v / x.I), 1e-9);
    a.forEach(x => { x.pi = x.v / x.I; x.sc = st.w / 100 * clamp(x.pi / mp * 10, 0, 10) + (1 - st.w / 100) * (x.r[4] + 10 - x.r[5]) / 2; }); a.sort((p, q) => q.sc - p.sc);
    let left = st.b; 
    out.textContent = 'Project               NPV     IRR   payback  NPV/₹   score  funded?\n' + a.map(x => { const ok = x.v > 0 && x.I <= left; if (ok) left -= x.I; return `${String(x.n).slice(0, 19).padEnd(20)}${fmt(x.v, 1).padStart(6)}${(Number.isFinite(x.irr) ? fmt(x.irr, 1) + '%' : '—').padStart(8)}${(fmt(x.pb, 1) + ' y').padStart(9)}${fmt(x.pi, 2).padStart(8)}${fmt(x.sc, 1).padStart(8)}   ${ok ? '✓ yes' : x.v <= 0 ? '✗ NPV ≤ 0' : '– over budget'}`; }).join('\n') + `\n\nBudget left: ₹ ${fmt(left, 0)} lakh. Projects are taken in order of score while money lasts.`;
  }
  draw();
};
/* Day 4 */
W.stake = el => {
  lab(el);
  const rows = [['Managing director (sponsor)', 9, 7], ['Test engineers (users)', 5, 9], ['Finance', 8, 4], ['Maintenance', 4, 7], ['Electrical inspectorate', 9, 2], ['Motor & dyno supplier', 6, 6], ['Neighbouring shop', 2, 4]];
  edTable(el, [{ h: 'Stakeholder', t: 'text' }, { h: 'Power 0–10', t: 'num' }, { h: 'Interest 0–10', t: 'num' }], rows, draw, ['New stakeholder', 5, 5]);
  const row = div(el, 'row'), box = div(row), out = div(row, 'out');
  const quad = r => r[1] >= 5 ? (r[2] >= 5 ? 'Manage closely' : 'Keep satisfied') : (r[2] >= 5 ? 'Keep informed' : 'Monitor');
  function draw() {
    const X = v => 50 + clamp(v, 0, 10) * 44, Y = v => 330 - clamp(v, 0, 10) * 31; let s = '';
    [[0, 5, 'Keep satisfied', 'fg'], [5, 5, 'Manage closely', 'fo'], [0, 0, 'Monitor', 'fg'], [5, 0, 'Keep informed', 'fb']].forEach(q => s += `<rect x="${X(q[0])}" y="${Y(q[1] + 5)}" width="220" height="155" class="${q[3]}" style="stroke-width:1"/><text x="${X(q[0]) + 8}" y="${Y(q[1] + 5) + 18}" style="font-weight:700">${q[2]}</text>`);
    rows.forEach((r, i) => s += `<circle cx="${X(r[2])}" cy="${Y(r[1])}" r="11" class="fp"/><text x="${X(r[2])}" y="${Y(r[1]) + 4}" text-anchor="middle" style="fill:var(--card);font-weight:700;font-size:12px">${i + 1}</text>`);
    s += `<text x="270" y="352" text-anchor="middle" class="s">interest →</text><text x="24" y="175" text-anchor="middle" class="s" transform="rotate(-90 24 175)">power →</text>`;
    box.innerHTML = svgW(510, 362, s);
    out.textContent = rows.map((r, i) => `${i + 1}. ${r[0]}\n   → ${quad(r)}`).join('\n');
  }
  draw();
};
/* Day 5 */
W.reqcheck = el => {
  lab(el);
  const ta = document.createElement('textarea'); ta.rows = 9; ta.style.cssText = 'width:100%;font:15px Inter,sans-serif;padding:8px;border:1px solid var(--rule);border-radius:8px;background:var(--card);color:var(--ink)';
  ta.setAttribute('aria-label', 'Requirements, one per line');
  ta.value = 'The bench shall absorb up to 150 kW continuously at 3000 rpm.\nThe bench should be user friendly and quiet.\nThe bench shall measure torque with adequate accuracy.\nThe bench shall stop from full speed within 10 s of an emergency stop.\nThe control system shall log data at 1 kHz and display it and raise alarms at 80 dB, etc.\nVibration shall be as low as possible.';
  div(el, 'hint', 'One requirement per line. Edit them until every line passes.'); el.appendChild(ta); const out = div(el, 'out');
  const vague = ['user friendly', 'user-friendly', 'adequate', 'sufficient', 'fast', 'quiet', 'easy', 'robust', 'as low as possible', 'as far as possible', 'minimum', 'good', 'suitable', 'appropriate', 'etc', 'and/or', 'flexible', 'reliable', 'high quality', 'state of the art', 'normally', 'if possible', 'tbd'];
  function draw() {
    const ls = ta.value.split('\n').map(s => s.trim()).filter(Boolean); let ok = 0;
    out.textContent = ls.map((l, i) => { const f = [], low = l.toLowerCase(); if (!/\bshall\b/.test(low)) f.push('no "shall" — is it a requirement or a wish?'); const v = vague.filter(w => new RegExp('(^|[^a-z])' + w.replace(/[/-]/g, '\\$&') + '([^a-z]|$)').test(low)); if (v.length) f.push('vague: ' + v.join(', ')); if (!/\d/.test(l)) f.push('no number — how will you test it?'); if ((low.match(/\band\b/g) || []).length > 1) f.push('several requirements in one — split it'); if (!f.length) ok++; return `R${i + 1} ${f.length ? '⚠' : '✓'} ${l}${f.length ? '\n     ' + f.join('\n     ') : ''}`; }).join('\n') + `\n\n${ok} of ${ls.length} pass. The checker looks only for words and numbers; you must still ask whether the number is the right one.`;
  }
  ta.oninput = draw; draw();
};
/* Day 6 */
W.wbs = el => {
  lab(el);
  const ta = document.createElement('textarea'); ta.rows = 16; ta.spellcheck = false; ta.setAttribute('aria-label', 'WBS outline'); ta.style.cssText = 'width:100%;font:14px "JetBrains Mono",monospace;padding:8px;border:1px solid var(--rule);border-radius:8px;background:var(--card);color:var(--ink)';
  ta.value = 'Gearbox test bench GTB-150\n  Project management & engineering\n    Requirements & concept | 12\n    Mechanical design | 18\n    Electrical & control design | 12\n  Mechanical system\n    Motor, dynamometer & drive | 95\n    Base frame & couplings | 36\n  Electrical & control system\n    Control panel & DAQ | 28\n    Wiring & software | 12\n  Civil & utilities\n    Foundation & utilities | 30\n  Integration & test\n    Assembly & alignment | 14\n    Commissioning | 6\n    Acceptance & handover | 7';
  div(el, 'hint', 'Two spaces = one level down. Put "| cost" in ₹ lakh on the lowest level only.'); const row = div(el, 'row'), l = div(row), box = div(row); l.appendChild(ta); const out = div(el, 'out');
  function draw() {
    const nodes = [], stack = [], warn = [];
    ta.value.split('\n').filter(s => s.trim()).forEach(line => { const lv = Math.floor((line.match(/^ */)[0].length) / 2), [nm, c] = line.split('|'); const n = { name: nm.trim(), own: c === undefined ? null : parseFloat(c) || 0, ch: [], lv: Math.min(lv, stack.length) }; stack.length = n.lv; const p = stack[n.lv - 1]; if (p) { p.ch.push(n); n.code = (p.code === '0' ? '' : p.code + '.') + p.ch.length; } else n.code = nodes.length ? String(nodes.length) : '0'; stack.push(n); nodes.push(n); });
    const tot = n => n.ch.length ? sum(n.ch, tot) : n.own || 0;
    nodes.forEach(n => { if (n.ch.length === 1) warn.push(`${n.code} ${n.name}: only one child — merge them or find what is missing.`); if (n.ch.length && n.own !== null) warn.push(`${n.code} ${n.name}: cost on a parent is ignored; put it on the work packages.`); if (!n.ch.length && n.own === null) warn.push(`${n.code} ${n.name}: work package without a cost.`); if (/^(design|make|buy|assemble|install|test)\b/i.test(n.name)) warn.push(`${n.code} ${n.name}: reads like an activity; name the deliverable.`); });
    const rh = 25; let s = '';
    nodes.forEach((n, i) => { const x = 10 + n.lv * 26, y = 8 + i * rh; s += `<rect x="${x}" y="${y}" width="${390 - n.lv * 26}" height="20" rx="4" class="${n.lv === 0 ? 'fo' : n.ch.length ? 'fb' : 'fg'}" style="stroke-width:1"/><text x="${x + 7}" y="${y + 14}" style="font-size:12.5px;${n.ch.length ? 'font-weight:700' : ''}">${esc(n.code)}  ${esc(n.name.slice(0, 40))}</text><text x="470" y="${y + 14}" text-anchor="end" class="s">₹ ${fmt(tot(n), 1)} lakh</text>`; });
    box.innerHTML = svgW(480, nodes.length * rh + 14, s);
    out.textContent = `Work packages: ${nodes.filter(n => !n.ch.length).length} · total ₹ ${nodes[0] ? fmt(sum(nodes.filter(n => n.lv === 0), tot), 1) : 0} lakh\n` + (warn.length ? warn.map(w => '⚠ ' + w).join('\n') : '✓ No structural faults found. Now ask the 100 % question: is anything missing?');
  }
  ta.oninput = draw; draw();
};
/* Day 7 */
W.threept = el => {
  lab(el);
  const st = form(el, [{ k: 't', t: 'num', l: 'Target total', v: 32, u: 'weeks' }], draw);
  const rows = [['Requirements', 2, 3, 5], ['Concept & layout', 3, 4, 6], ['Motor, dyno & drive', 12, 14, 20], ['Assembly', 3, 4, 6], ['Wiring & software', 2, 3, 5], ['Commissioning', 1, 2, 4], ['Acceptance', 1, 2, 3]];
  edTable(el, [{ h: 'Activity in series', t: 'text' }, { h: 'Optimistic', t: 'num' }, { h: 'Most likely', t: 'num' }, { h: 'Pessimistic', t: 'num' }], rows, draw, ['New', 1, 2, 4]);
  const box = div(el), out = div(el, 'out');
  function draw() {
    const e = r => (r[1] + 4 * r[2] + r[3]) / 6, v = r => Math.pow((r[3] - r[1]) / 6, 2), E = sum(rows, e), S = Math.sqrt(sum(rows, v)) || 1e-6, M = sum(rows, r => r[2]), z = (st.t - E) / S, pd = x => Math.exp(-Math.pow((x - E) / S, 2) / 2), a = E - 4 * S, b = E + 4 * S, P = lin(a, b, 80);
    const tcl = clamp(st.t, a, b);
    box.innerHTML = chart({ w: 760, h: 250, x: [a, b], y: [0, 1.1], xl: 'total, weeks', ny: 2, series: [{ p: P.map(x => [x, pd(x)]), c: 'b' }, { p: [[tcl, 0], [tcl, 1.1]], c: 'o' }], extra: (X, Y) => `<polygon class="fb" style="stroke:none" points="${[[a, 0]].concat(P.filter(x => x <= tcl).map(x => [x, pd(x)]), [[tcl, pd(tcl)], [tcl, 0]]).map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}"/>`, labels: [[tcl, 1, ' target', 4, 0, 'ot']] });
    out.textContent = rows.map(r => `${String(r[0]).slice(0, 24).padEnd(25)} E = ${fmt(e(r), 2).padStart(6)}   σ = ${fmt(Math.sqrt(v(r)), 2)}${r[1] > r[2] || r[2] > r[3] ? '   ⚠ must be optimistic ≤ likely ≤ pessimistic' : ''}`).join('\n') + `\n\nSum of most-likely values = ${fmt(M, 1)} weeks   ← what people usually promise\nExpected total E          = ${fmt(E, 2)} weeks,  σ = ${fmt(S, 2)} weeks\nChance of meeting ${st.t} weeks = ${fmt(ncdf(z) * 100, 0)} %   (z = ${fmt(z, 2)})\n80 % confidence: ${fmt(E + .8416 * S, 1)} weeks · 90 % confidence: ${fmt(E + 1.2816 * S, 1)} weeks`;
  }
  draw();
};
/* Day 8 and 9 */
W.network = el => {
  lab(el); const rows = GTB().map(r => r.slice(0, 4)); div(el, 'hint', 'Change a duration or a predecessor (letters separated by commas). Try making A depend on C and see what happens.');
  const box = div(el), out = div(el, 'out'); edTable(el, ACT_COLS, rows, draw, ['M', 'New activity', 2, 'L']);
  function draw() {
    const r = cpm(rows); if (r.err) { box.innerHTML = ''; out.textContent = '⚠ ' + r.err; return; }
    box.innerHTML = netSvg(r, new Set()); const st = r.order.filter(i => !r.N[i].p.length), en = r.order.filter(i => !r.N[i].s.length);
    out.textContent = `Activities: ${r.order.length} · links: ${sum(r.order, i => r.N[i].p.length)}\nStart activities: ${st.join(', ')}${st.length > 1 ? '   ⚠ more than one start — is a predecessor missing?' : ''}\nEnd activities: ${en.join(', ')}${en.length > 1 ? '   ⚠ more than one end — a "dangling" activity nobody waits for?' : ''}\nA valid order to do the work: ${r.order.join(' → ')}`;
  }
  draw();
};
W.cpm = el => {
  lab(el); const rows = GTB().map(r => r.slice(0, 4)); let k = 99;
  div(el, 'hint', 'Press Step to watch the forward pass (top numbers), then the backward pass (bottom numbers). Orange = critical.'); const ctl = div(el, 'ctl'), box = div(el), out = div(el, 'out');
  edTable(el, ACT_COLS, rows, () => { k = 99; draw(); }, ['M', 'New activity', 2, 'L']);
  function draw() {
    const r = cpm(rows); if (r.err) { box.innerHTML = ''; out.textContent = '⚠ ' + r.err; return; }
    const n = r.order.length, f = new Set(r.order.slice(0, k)), b = new Set(r.order.slice().reverse().slice(0, Math.max(0, k - n)));
    box.innerHTML = netSvg(r, f, b);
    if (k < n) { const c = r.N[r.order[k - 1]]; out.textContent = c ? `Forward pass: ${c.id}\nES = latest EF of its predecessors${c.p.length ? ' (' + c.p.map(p => p + ' ' + r.N[p].EF).join(', ') + ')' : ''} = ${c.ES}\nEF = ES + duration = ${c.ES} + ${c.d} = ${c.EF}` : 'Press Step.'; return; }
    if (k > n && k < 2 * n) { const c = r.N[r.order[2 * n - k]]; out.textContent = `Backward pass: ${c.id}\nLF = earliest LS of its successors${c.s.length ? ' (' + c.s.map(p => p + ' ' + r.N[p].LS).join(', ') + ')' : ' (none: project end)'} = ${c.LF}\nLS = LF − duration = ${c.LS}\nTotal float = LS − ES = ${c.TF}`; return; }
    if (k === n) { out.textContent = `Forward pass finished: project duration = ${r.T} weeks. Now go backward.`; return; }
    out.textContent = `Project duration: ${fmt(r.T, 1)} weeks\nCritical: ${r.order.filter(i => r.N[i].crit).join(' → ')}\n\nID  dur   ES   EF   LS   LF  total float  free float\n` + r.order.map(i => { const c = r.N[i]; return `${c.id.padEnd(3)}${[c.d, c.ES, c.EF, c.LS, c.LF].map(v => fmt(v, 1).padStart(4)).join(' ')}${fmt(c.TF, 1).padStart(10)}${fmt(c.FF, 1).padStart(12)}${c.crit ? '   ◀ critical' : c.TF <= 1 ? '   ◁ nearly critical' : ''}`; }).join('\n');
  }
  let acc = 0; const nx = () => { const r = cpm(rows); if (r.err) return; if (k >= 2 * r.order.length) k = 0; k++; draw(); };
  animCtl(ctl, el, dt => { acc += dt; if (acc > .9) { acc = 0; nx(); } }, nx); draw();
};
/* Day 10 */
W.gantt = el => {
  lab(el); const g = GTB(), prog = { A: 100, B: 100, C: 100, D: 100, E: 90, F: 50, G: 30, H: 50 }, rows = g.map(r => [r[0], r[1], r[2], r[3], prog[r[0]] || 0]), base = cpm(g);
  const ctl = div(el); const st = form(ctl, [{ k: 't', t: 'range', l: 'Time now: week', min: 0, max: 40, v: 16 }, { k: 'b', t: 'chk', l: 'Show baseline', v: true }, { k: 'f', t: 'chk', l: 'Show float', v: true }], draw);
  const box = div(el), out = div(el, 'out'); edTable(el, ACT_COLS.concat([{ h: '% complete', t: 'num' }]), rows, draw, ['M', 'New activity', 2, 'L', 0]);
  function draw() {
    const r = cpm(rows); if (r.err) { box.innerHTML = ''; out.textContent = '⚠ ' + r.err; return; }
    const Tm = Math.max(r.T, base.T, st.t) + 1, Wd = 860, L = 210, rh = 27, X = v => L + v / Tm * (Wd - L - 14), H = rows.length * rh + 44; let s = ''; const late = [];
    for (let w = 0; w <= Tm; w += 4) s += `<line x1="${X(w)}" y1="8" x2="${X(w)}" y2="${H - 32}" style="stroke:var(--rule)"/><text x="${X(w)}" y="${H - 16}" text-anchor="middle" class="s">${w}</text>`;
    rows.forEach((q, i) => { const n = r.N[String(q[0]).trim().toUpperCase()], y = 10 + i * rh, b = base.N[n.id], pc = clamp(q[4], 0, 100) / 100, due = n.d ? clamp((st.t - n.ES) / n.d, 0, 1) : 0;
      s += `<text x="${L - 8}" y="${y + 15}" text-anchor="end" style="font-size:12.5px">${esc(n.id)} ${esc(String(n.name).slice(0, 27))}</text>`;
      if (st.b && b) s += `<rect x="${X(b.ES)}" y="${y + 18}" width="${Math.max(X(b.EF) - X(b.ES), 2)}" height="4" style="fill:var(--soft)"/>`;
      if (st.f && n.TF > 0) s += `<line x1="${X(n.EF)}" y1="${y + 9}" x2="${X(n.LF)}" y2="${y + 9}" class="d dash"/>`;
      s += `<rect x="${X(n.ES)}" y="${y + 2}" width="${Math.max(X(n.EF) - X(n.ES), 2)}" height="14" rx="3" class="${n.crit ? 'fo' : 'fb'}" style="stroke-width:1.4"/><rect x="${X(n.ES)}" y="${y + 6}" width="${(X(n.EF) - X(n.ES)) * pc}" height="6" style="fill:var(--ink)"/>`;
      if (due - pc > .02) late.push(`${n.id} ${n.name}: ${fmt(pc * 100, 0)} % done, plan says ${fmt(due * 100, 0)} % → about ${fmt((due - pc) * n.d, 1)} weeks behind${n.crit ? ', on the critical path' : ', float ' + fmt(n.TF, 1)}`); });
    s += `<line x1="${X(st.t)}" y1="4" x2="${X(st.t)}" y2="${H - 32}" class="o"/><text x="${X(st.t) + 4}" y="${H - 3}" class="ot">now</text>`;
    box.innerHTML = `<div style="overflow-x:auto"><div style="min-width:620px">${svgW(Wd, H, s)}</div></div>`;
    out.textContent = `Orange = critical · blue = has float · black strip = progress · grey strip = baseline · dashed = float\nFinish: week ${fmt(r.T, 1)} (baseline ${base.T})\n\n` + (late.length ? 'Behind plan at week ' + st.t + ':\n' + late.join('\n') : '✓ Nothing is behind plan at week ' + st.t + '.');
  }
  draw(); animCtl(ctl, el, dt => { st.t += dt * 3; if (st.t > 34) st.t = 0; st._el.t.value = Math.round(st.t); st._el.t._show(); draw(); }, () => { st.t = Math.round(st.t) >= 34 ? 0 : Math.round(st.t) + 1; st._el.t.value = st.t; st._el.t._show(); draw(); });
};
/* Day 11 */
W.monte = el => {
  lab(el); const spread = { A: [2, 5], B: [3, 6], C: [5, 9], D: [4, 7], E: [6, 12], F: [12, 20], G: [6, 10], H: [5, 9], I: [3, 6], J: [2, 5], K: [1, 4], L: [1, 3] };
  const rows = GTB().map(r => [r[0], r[1], spread[r[0]][0], r[2], spread[r[0]][1], r[3]]); let seed = 7;
  const ctl = div(el), st = form(ctl, [{ k: 't', t: 'num', l: 'Promised finish', v: 32, u: 'weeks' }, { k: 'n', t: 'sel', l: 'Runs', o: [500, 2000, 5000], v: 2000 }], draw);
  const rb = document.createElement('button'); rb.textContent = '🎲 New random run'; rb.onclick = () => { seed += 13; draw(); }; ctl.appendChild(rb);
  const row = div(el, 'row'), box = div(row), box2 = div(row), out = div(el, 'out');
  edTable(el, [{ h: 'ID', t: 'text', n: 1 }, { h: 'Activity', t: 'text' }, { h: 'Best', t: 'num' }, { h: 'Likely', t: 'num' }, { h: 'Worst', t: 'num' }, { h: 'After', t: 'text', n: 1 }], rows, draw);
  const tri = (a, m, b, u) => b <= a ? a : u < (m - a) / (b - a) ? a + Math.sqrt(u * (b - a) * (m - a)) : b - Math.sqrt((1 - u) * (b - a) * (b - m));
  function draw() {
    const R = rng(seed), n = +st.n, res = [], crit = {}; let base = cpm(rows.map(r => [r[0], r[1], r[3], r[5]])); if (base.err) { out.textContent = '⚠ ' + base.err; return; }
    if (rows.some(r => r[2] > r[3] || r[3] > r[4])) { out.textContent = '⚠ Each row needs best ≤ likely ≤ worst.'; return; }
    for (let k = 0; k < n; k++) { const c = cpm(rows.map(r => [r[0], r[1], tri(r[2], r[3], r[4], R()), r[5]])); res.push(c.T); c.order.forEach(i => { if (c.N[i].crit) crit[i] = (crit[i] || 0) + 1; }); }
    res.sort((a, b) => a - b); const q = p => res[Math.min(n - 1, Math.floor(p * n))], lo = Math.floor(res[0]), hi = Math.ceil(res[n - 1]), bins = {}; res.forEach(v => { const b = Math.floor(v); bins[b] = (bins[b] || 0) + 1; }); const mx = Math.max(...Object.values(bins));
    box.innerHTML = chart({ x: [lo, hi + 1], y: [0, mx / n * 110], xl: 'finish, weeks', yl: '% of runs', extra: (X, Y) => Object.keys(bins).map(b => `<rect x="${X(+b) + 1}" y="${Y(bins[b] / n * 100)}" width="${X(1 + lo) - X(lo) - 2}" height="${Y(0) - Y(bins[b] / n * 100)}" class="${+b >= st.t ? 'fo' : 'fb'}" style="stroke-width:1"/>`).join(''), series: [{ p: [[st.t, 0], [st.t, mx / n * 110]], c: 'k', dash: 1 }] });
    box2.innerHTML = '<p class="hint" style="margin:0">How often each activity was critical</p>' + bars(rows.map(r => { const i = String(r[0]).toUpperCase(), c = (crit[i] || 0) / n * 100; return [i + ' ' + String(r[1]).slice(0, 18), c, c > 50 ? 'fo' : 'fb', fmt(c, 0) + ' %']; }), { max: 100, l: 160 });
    const mean = res.reduce((a, b) => a + b, 0) / n;
    out.textContent = `CPM with likely values: ${fmt(base.T, 1)} weeks\nSimulated average:      ${fmt(mean, 1)} weeks\nChance of finishing by week ${st.t}: ${fmt(res.filter(v => v <= st.t).length / n * 100, 0)} %\nP50 = ${fmt(q(.5), 1)}   P80 = ${fmt(q(.8), 1)}   P90 = ${fmt(q(.9), 1)} weeks\nSchedule reserve for 80 % confidence = ${fmt(q(.8) - base.T, 1)} weeks`;
  }
  draw();
};
/* Day 12 */
W.crash = el => {
  lab(el); const g = GTB(), C = { A: [0, 0], B: [1, 1.5], C: [2, 2], D: [1, 1.5], E: [2, 2], F: [3, 4], G: [2, 1.2], H: [2, 1], I: [1, 2.5], J: [1, 1], K: [0, 0], L: [0, 0] }; let cut = {}; const hist = [];
  const ctl = div(el), st = form(ctl, [{ k: 'i', t: 'range', l: 'Value of one week (overheads, lost income)', min: 0, max: 8, s: .5, v: 3, u: '₹ lakh' }], draw);
  const tb = div(el, 'tw'), box = div(el), out = div(el, 'out');
  const sched = c => cpm(g.map(r => [r[0], r[1], r[2] - (c[r[0]] || 0), r[3]])), cost = c => sum(Object.keys(c), k => c[k] * C[k][1]);
  function cheapest() { /* cheapest set of one or two cuts that shortens the project by one week */
    const T = sched(cut).T, ids = g.map(r => r[0]).filter(k => (cut[k] || 0) < C[k][0]); let best = null;
    ids.forEach((a, x) => { [null].concat(ids.slice(x + 1)).forEach(b => { const c = Object.assign({}, cut); c[a] = (c[a] || 0) + 1; if (b) c[b] = (c[b] || 0) + 1; const s = C[a][1] + (b ? C[b][1] : 0); if (sched(c).T < T && (!best || s < best.s)) best = { c, s, t: b ? a + ' and ' + b : a }; }); }); return best;
  }
  const add = (t, f) => { const b = document.createElement('button'); b.textContent = t; b.onclick = f; ctl.appendChild(b); ctl.appendChild(document.createTextNode(' ')); };
  tb.onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k; cut[k] = clamp((cut[k] || 0) + (+b.dataset.d), 0, C[k][0]); draw(); };
  let msg = '';
  const step = () => { const b = cheapest(); if (b) { cut = b.c; msg = `Cheapest next week: shorten ${b.t} for ₹ ${fmt(b.s, 1)} lakh.`; } else msg = 'No further week can be saved by cutting one or two activities.'; draw(); };
  add('↺ Reset', () => { cut = {}; msg = ''; draw(); }); let acc = 0; animCtl(ctl, el, dt => { acc += dt; if (acc > 1.1) { acc = 0; step(); } }, step);
  function curve() { const keep = cut, p = []; cut = {}; let s; do { p.push([sched(cut).T, cost(cut)]); s = cheapest(); if (s) cut = s.c; } while (s && p.length < 15); cut = keep; return p; }
  function draw() {
    const r = sched(cut), T = r.T, c = cost(cut), cv = curve(), tot = cv.map(p => [p[0], p[1] + st.i * p[0]]), opt = tot.reduce((a, b) => b[1] < a[1] ? b : a), mxY = Math.max(...tot.map(p => p[1]), c + st.i * T) * 1.12 + 1;
    tb.innerHTML = '<table><tr><th>Activity</th><th>Normal</th><th>Can cut</th><th>₹ lakh / week</th><th>Cut now</th></tr>' + g.filter(q => C[q[0]][0]).map(q => `<tr><td>${q[0]} ${q[1]}${r.N[q[0]].crit ? ' <b>● critical</b>' : ''}</td><td>${q[2]}</td><td>${C[q[0]][0]}</td><td>${C[q[0]][1]}</td><td><button data-k="${q[0]}" data-d="-1" aria-label="Less ${q[0]}">−</button> <b>${cut[q[0]] || 0}</b> <button data-k="${q[0]}" data-d="1" aria-label="More ${q[0]}">+</button></td></tr>`).join('') + '</table>';
    box.innerHTML = chart({ w: 760, h: 270, x: [cv[cv.length - 1][0] - .5, cv[0][0] + .5], y: [0, mxY], xl: 'project duration, weeks', yl: '₹ lakh', series: [{ p: cv, c: 'b' }, { p: tot, c: 'o' }], pts: [[T, c, 6, 'fp'], [T, c + st.i * T, 6, 'fa']], labels: [[cv[0][0], tot[0][1], 'crash cost + time cost', -6, -8, 'ot', 'end'], [cv[cv.length - 1][0], cv[cv.length - 1][1], 'crash cost', 8, -6, 'bt']] });
    out.textContent = (msg ? msg + '\n\n' : '') + `Duration now: ${T} weeks (saved ${32 - T})\nCrash cost: ₹ ${fmt(c, 1)} lakh · value of time saved: ₹ ${fmt((32 - T) * st.i, 1)} lakh · net ${(32 - T) * st.i - c >= 0 ? 'gain' : 'loss'} ₹ ${fmt(Math.abs((32 - T) * st.i - c), 1)} lakh\nCritical now: ${r.order.filter(i => r.N[i].crit).join(', ')}\nLowest total cost is at ${opt[0]} weeks.`;
  }
  draw();
};
/* Day 13 */
W.level = el => {
  lab(el); const g = GTB(), ctl = div(el);
  const mv = ['C', 'D', 'E', 'G', 'H'], st = form(ctl, [{ k: 'cap', t: 'range', l: 'Engineers available', min: 4, max: 14, v: 8 }].concat(mv.map(k => ({ k, t: 'range', l: 'Delay ' + k + ' by', min: 0, max: 9, v: 0, u: 'wk' }))), draw);
  const box = div(el), out = div(el, 'out'), Tb = cpm(g).T;
  const need = (r, t) => sum(g, q => { const n = r.N[q[0]]; return t >= n.ES && t < n.EF ? q[5] : 0; });
  const b = document.createElement('button'); b.textContent = '⚙ Level within float'; ctl.appendChild(b);
  b.onclick = () => { let best = null; const d = {}; (function go(i) { if (i === mv.length) { const r = cpm(g, d); if (r.T > Tb) return; let sq = 0, pk = 0; for (let t = 0; t < r.T; t++) { const v = need(r, t); sq += v * v; pk = Math.max(pk, v); } const sc = pk * 1e5 + sq; if (!best || sc < best.sc) best = { sc, d: Object.assign({}, d) }; return; } for (let x = 0; x <= 7; x++) { d[mv[i]] = x; if (cpm(g, d).T > Tb) break; go(i + 1); } d[mv[i]] = 0; })(0); mv.forEach(k => { st[k] = best.d[k]; st._el[k].value = st[k]; st._el[k]._show(); }); draw(); };
  function draw() {
    const d = {}; mv.forEach(k => d[k] = st[k]); const r = cpm(g, d), H = [], ids = g.map(q => q[0]); for (let t = 0; t < r.T; t++) H.push(need(r, t)); const pk = Math.max(...H), mxY = Math.max(pk, st.cap) + 2;
    box.innerHTML = chart({ w: 760, h: 300, x: [0, r.T], y: [0, mxY], xl: 'week', yl: 'engineers needed', extra: (X, Y) => { let s = ''; for (let t = 0; t < r.T; t++) { let y = 0; g.forEach(q => { const n = r.N[q[0]]; if (t >= n.ES && t < n.EF) { const over = y + q[5] > st.cap; s += `<rect x="${X(t) + .5}" y="${Y(y + q[5])}" width="${X(1) - X(0) - 1}" height="${Y(0) - Y(q[5])}" class="${over ? 'fo' : 'fb'}" style="stroke-width:.8"/><text x="${X(t + .5)}" y="${Y(y + q[5] / 2) + 4}" text-anchor="middle" style="font-size:10px">${q[0]}</text>`; y += q[5]; } }); } return s; }, series: [{ p: [[0, st.cap], [r.T, st.cap]], c: 'k', dash: 1 }] });
    const over = H.map((v, t) => v > st.cap ? t + 1 : 0).filter(Boolean), tot = H.reduce((a, c) => a + c, 0);
    out.textContent = `Finish: week ${r.T}${r.T > Tb ? '  ⚠ ' + (r.T - Tb) + ' weeks later than the plan' : '  ✓ no delay'}\nPeak need: ${pk} engineers · average ${fmt(tot / r.T, 1)} · total ${tot} engineer-weeks\n` + (over.length ? `⚠ More than ${st.cap} needed in weeks ${over.join(', ')}` : `✓ Never more than ${st.cap} needed`);
  }
  draw();
};
/* Day 14 */
W.scurve = el => {
  lab(el); const g = GTB(), r = cpm(g);
  const st = form(el, [{ k: 'a', t: 'range', l: 'Advance paid on big order F', min: 0, max: 50, s: 5, v: 20, u: '%' }, { k: 'd', t: 'range', l: 'Payment delay after work', min: 0, max: 12, v: 4, u: 'wk' }, { k: 'ret', t: 'range', l: 'Retention till acceptance', min: 0, max: 20, v: 10, u: '%' }], draw);
  const box = div(el), out = div(el);
  function draw() {
    const T = r.T, end = T + 14, tot = sum(g, q => q[4]), adv = g.find(x => x[0] === 'F')[4] * st.a / 100;
    const cash = t => { const w = t - st.d < 0 ? 0 : sum(g, q => { const n = r.N[q[0]], f = clamp((t - st.d - n.ES) / n.d, 0, 1); return (q[0] === 'F' ? q[4] - adv : q[4]) * f; }); return w * (1 - st.ret / 100) + (t >= r.N.F.ES && t > 0 ? adv : 0) + (t >= T + st.d ? (tot - adv) * st.ret / 100 : 0); };
    const P = lin(0, end, 92); let mxq = 0, mq = 0; for (let q = 0; q < end; q += 4) { const v = cash(q + 4) - cash(q); if (v > mxq) { mxq = v; mq = q; } }
    box.innerHTML = chart({ w: 760, h: 300, x: [0, end], y: [0, 290], xl: 'week', yl: 'cumulative ₹ lakh', extra: (X, Y) => `<polygon class="fb" style="stroke:none" points="${P.map(t => X(t) + ',' + Y(pvAt(r, g, t))).join(' ')} ${P.slice().reverse().map(t => X(t) + ',' + Y(pvAt(r, g, t, 1))).join(' ')}"/>`, series: [{ p: P.map(t => [t, pvAt(r, g, t)]), c: 'b' }, { p: P.map(t => [t, pvAt(r, g, t, 1)]), c: 'b', dash: 1 }, { p: P.map(t => [t, cash(t)]), c: 'o' }], labels: [[14, pvAt(r, g, 14), 'early-start plan', -6, -4, 'bt', 'end'], [20, 192, 'late-start plan', 8, 14, 'bt'], [end, 270, 'cash paid', -4, -8, 'ot', 'end']] });
    kpis(out, [['Value of work, week 16', '₹ ' + fmt(pvAt(r, g, 16), 0) + ' lakh'], ['Cash paid by week 16', '₹ ' + fmt(cash(16), 0) + ' lakh', 'w'], ['Busiest 4 weeks for cash', `weeks ${mq + 1}–${mq + 4}`], ['Cash in those weeks', '₹ ' + fmt(mxq, 0) + ' lakh', 'w'], ['Total', '₹ ' + fmt(cash(end), 0) + ' lakh']]);
  }
  draw();
};
/* Day 15 */
W.bids = el => {
  lab(el);
  const st = form(el, [{ k: 'm', t: 'num', l: 'Minimum technical score', v: 70 }, { k: 'w', t: 'range', l: 'Weight of quality in QCBS', min: 0, max: 80, s: 5, v: 30, u: '%' }, { k: 'y', t: 'num', l: 'Years of use for life-cycle cost', v: 10 }], draw);
  const rows = [['Supplier P', 88, 95, 2.0, 14], ['Supplier Q', 74, 84, 4.2, 18], ['Supplier R', 62, 76, 5.0, 16], ['Supplier S', 92, 108, 1.5, 12]];
  edTable(el, [{ h: 'Bidder', t: 'text' }, { h: 'Technical score /100', t: 'num' }, { h: 'Price ₹ lakh', t: 'num' }, { h: 'Running cost / yr', t: 'num' }, { h: 'Delivery, wk', t: 'num' }], rows, draw, ['Supplier T', 80, 90, 3, 15]);
  const out = div(el, 'out');
  function draw() {
    const ok = rows.filter(r => r[1] >= st.m); if (!ok.length) { out.textContent = 'No bidder is technically qualified. Re-tender, or check whether the specification was too tight.'; return; }
    const Lp = Math.min(...ok.map(r => r[2])), w = st.w / 100, sc = r => w * r[1] + (1 - w) * Lp / r[2] * 100, lcc = r => r[2] + r[3] * st.y, by = f => ok.slice().sort(f)[0][0];
    out.textContent = 'Bidder        tech   price  life-cycle  combined score\n' + rows.map(r => `${String(r[0]).slice(0, 12).padEnd(13)}${String(r[1]).padStart(5)}${fmt(r[2], 1).padStart(8)}${r[1] >= st.m ? fmt(lcc(r), 1).padStart(12) + fmt(sc(r), 1).padStart(14) : '   ✗ not qualified: price bid stays unopened'}`).join('\n') + `\n\nLowest price (L1):           ${by((a, b) => a[2] - b[2])}\nQuality-and-cost (QCBS):     ${by((a, b) => sc(b) - sc(a))}\nLowest life-cycle cost:      ${by((a, b) => lcc(a) - lcc(b))}\n\nThe rule must be written in the tender before bids come in. Choosing the rule after seeing prices is unfair and, in public buying, not allowed.`;
  }
  draw();
};
/* Day 16 */
W.contract = el => {
  lab(el);
  const st = form(el, [{ k: 'tc', t: 'num', l: 'Target cost', v: 100, u: '₹ lakh' }, { k: 'tp', t: 'num', l: 'Target profit', v: 10 }, { k: 'cp', t: 'num', l: 'Ceiling price', v: 120 }, { k: 'sh', t: 'range', l: "Buyer's share of overrun", min: 10, max: 90, s: 5, v: 60, u: '%' }, { k: 'ac', t: 'range', l: 'Actual cost', min: 70, max: 150, v: 112 }, { k: 'ld', t: 'range', l: 'Weeks late', min: 0, max: 30, v: 6 }], draw);
  const row = div(el, 'row'), box = div(row), out = div(row, 'out');
  function draw() {
    const s = st.sh / 100, price = c => Math.min(c + st.tp - (1 - s) * (c - st.tc), st.cp), P = lin(70, 150, 80), pf = { ffp: c => st.tc + st.tp - c, fpif: c => price(c) - c, cpff: () => st.tp }, pta = st.tc + (st.cp - st.tc - st.tp) / s;
    box.innerHTML = chart({ x: [70, 150], y: [-45, 45], xl: 'actual cost, ₹ lakh', yl: "supplier's profit", series: [{ p: P.map(c => [c, pf.ffp(c)]), c: 'b' }, { p: P.map(c => [c, pf.fpif(c)]), c: 'o' }, { p: P.map(c => [c, pf.cpff(c)]), c: 'k', dash: 1 }, { p: [[70, 0], [150, 0]], c: 'd' }], labels: [[76, 34, 'fixed price', 10, 0, 'bt'], [140, st.tp, 'cost plus fixed fee', 0, -8, '', 'end'], [pta, pf.fpif(pta), 'incentive', 8, -4, 'ot']], pts: [[st.ac, pf.fpif(st.ac)]] });
    const a = price(st.ac), ld = Math.min(.5 * st.ld, 10);
    out.textContent = `Actual cost ₹ ${st.ac} lakh\n\n                buyer pays   supplier profit\nFixed price     ${fmt(st.tc + st.tp, 1).padStart(8)}${fmt(pf.ffp(st.ac), 1).padStart(14)}\nIncentive       ${fmt(a, 1).padStart(8)}${fmt(a - st.ac, 1).padStart(14)}\nCost plus fee   ${fmt(st.ac + st.tp, 1).padStart(8)}${fmt(st.tp, 1).padStart(14)}\n\nPoint of total assumption = ₹ ${fmt(pta, 1)} lakh\n(beyond it the supplier pays every extra rupee)\n\nLiquidated damages, 0.5 % a week, cap 10 %:\n${st.ld} weeks late → ${fmt(ld, 1)} % = ₹ ${fmt((st.tc + st.tp) * ld / 100, 2)} lakh`;
  }
  draw();
};
/* Day 17 */
W.longlead = el => {
  lab(el); const st = form(el, [{ k: 'n', t: 'num', l: 'Needed on site in week', v: 21 }, { k: 'now', t: 'num', l: 'Order process starts in week', v: 7 }], draw);
  const rows = [['Specification & approval', 1], ['Enquiry & bids', 2], ['Evaluation & order', 1], ['Supplier drawings approved', 1], ['Manufacture', 7], ['Factory acceptance test', 1], ['Transport & receipt', 1]];
  const box = div(el), out = div(el, 'out'); edTable(el, [{ h: 'Step', t: 'text' }, { h: 'Weeks', t: 'num' }], rows, draw, ['New step', 1]);
  function draw() {
    const T = sum(rows, r => r[1]), s0 = st.n - T, lo = Math.min(s0, st.now), hi = Math.max(st.n, st.now + T) + 1, Wd = 760, L = 210, X = v => L + (v - lo) / (hi - lo) * (Wd - L - 14), rh = 26; let s = '', a = s0, b = st.now;
    rows.forEach((r, i) => { const y = 12 + i * rh; s += `<text x="${L - 8}" y="${y + 14}" text-anchor="end" style="font-size:12.5px">${esc(String(r[0]).slice(0, 28))}</text><rect x="${X(a)}" y="${y + 1}" width="${Math.max(X(a + r[1]) - X(a), 1)}" height="8" class="fb" style="stroke-width:1"/><rect x="${X(b)}" y="${y + 11}" width="${Math.max(X(b + r[1]) - X(b), 1)}" height="8" class="fo" style="stroke-width:1"/>`; a += r[1]; b += r[1]; });
    const H = rows.length * rh + 40; for (let v = Math.ceil(lo); v <= hi; v += Math.max(1, Math.round((hi - lo) / 14))) s += `<text x="${X(v)}" y="${H - 8}" text-anchor="middle" class="s">${v}</text>`; s += `<line x1="${X(st.n)}" y1="6" x2="${X(st.n)}" y2="${H - 22}" class="k dash"/>`;
    box.innerHTML = svgW(Wd, H, s); const d = st.now + T - st.n;
    out.textContent = `Blue = latest dates, working back from the need date · orange = forecast from your start\n\nTotal lead time: ${fmt(T, 1)} weeks (manufacture is only ${fmt(Math.max(...rows.map(r => r[1])) / T * 100, 0)} % of it)\nLatest week to start: ${fmt(s0, 1)}\nForecast arrival: week ${fmt(st.now + T, 1)}  ` + (d > 0 ? `⚠ ${fmt(d, 1)} weeks late` : d === 0 ? '✓ just in time, with no margin at all' : `✓ ${fmt(-d, 1)} weeks of margin`);
  }
  draw();
};
/* Day 18 */
W.raci = el => {
  lab(el); const who = ['Project manager', 'Mech. lead', 'Elec. lead', 'Purchase', 'Quality', 'Sponsor'], rows = [['Approve budget', ['R', '', '', 'C', '', 'A']], ['Mechanical design', ['A', 'R', 'C', '', 'C', '']], ['Control design', ['I', 'C', 'R', '', '', '']], ['Order motor & dyno', ['A', 'C', 'C', 'R', 'I', 'A']], ['Acceptance test', ['A', 'R', 'R', '', 'R', 'I']], ['Safety sign-off', ['C', 'C', 'C', 'C', 'C', 'C']]];
  div(el, 'hint', 'Click a cell to change it: R does the work · A answers for it · C is asked before · I is told after. Repair the faults listed below.'); const box = div(el), out = div(el, 'out'), seq = ['', 'R', 'A', 'C', 'I'];
  box.onclick = e => { const b = e.target.closest('button'); if (!b) return; const r = rows[b.dataset.r][1], c = b.dataset.c; r[c] = seq[(seq.indexOf(r[c]) + 1) % 5]; draw(); };
  function draw() {
    box.innerHTML = `<div style="overflow-x:auto"><table><tr><th>Task</th>${who.map(w => `<th>${w}</th>`).join('')}</tr>${rows.map((r, i) => `<tr><td>${r[0]}</td>${r[1].map((v, j) => `<td style="text-align:center"><button data-r="${i}" data-c="${j}" class="${v === 'A' ? 'on' : ''}" style="min-width:44px" aria-label="${r[0]}, ${who[j]}: ${v || 'none'}">${v || '–'}</button></td>`).join('')}</tr>`).join('')}</table></div>`;
    const f = []; rows.forEach(r => { const a = r[1].filter(v => v === 'A').length, R = r[1].filter(v => v === 'R').length; if (a === 0) f.push(`${r[0]}: nobody is accountable (no A).`); if (a > 1) f.push(`${r[0]}: ${a} people accountable — so nobody is. Keep one A.`); if (!R) f.push(`${r[0]}: nobody does the work (no R).`); if (r[1].filter(v => v === 'C').length > 3) f.push(`${r[0]}: too many people to consult; decisions will crawl.`); });
    who.forEach((w, j) => { const n = rows.filter(r => r[1][j] === 'R').length; if (n > 3) f.push(`${w}: R on ${n} tasks — overloaded?`); });
    out.textContent = f.length ? f.map(x => '⚠ ' + x).join('\n') : '✓ One A and at least one R on every row. Now show it to the people named.';
  }
  draw();
};
/* Day 19 */
W.risk = el => {
  lab(el);
  const rows = [['Motor–dyno set arrives late', 4, 5, 2, 4], ['Foundation resonance near running speed', 2, 5, 1, 5], ['Coupling misalignment damages shaft', 3, 4, 2, 2], ['Software integration overruns', 4, 3, 2, 3], ['Power supply approval delayed', 3, 4, 2, 3], ['Key designer leaves', 2, 4, 2, 2]];
  edTable(el, [{ h: 'Risk event', t: 'text' }, { h: 'P before', t: 'num' }, { h: 'I before', t: 'num' }, { h: 'P after', t: 'num' }, { h: 'I after', t: 'num' }], rows, draw, ['New risk', 3, 3, 2, 3]);
  const row = div(el, 'row'), box = div(row), out = div(row, 'out'), band = r => r >= 12 ? 'H' : r >= 5 ? 'M' : 'L';
  function draw() {
    const c = 64, L0 = 70, T0 = 20; let s = '';
    for (let l = 1; l <= 5; l++) for (let v = 1; v <= 5; v++) { const r = l * v, b = band(r), x = L0 + (v - 1) * c, y = T0 + (5 - l) * c; s += `<rect x="${x}" y="${y}" width="${c}" height="${c}" style="fill:${b === 'H' ? 'var(--acc)' : b === 'M' ? 'var(--hi)' : 'var(--code)'};fill-opacity:${b === 'H' ? .55 : 1};stroke:var(--card);stroke-width:2"/><text x="${x + c - 6}" y="${y + 14}" text-anchor="end" class="s">${r} ${b}</text>`; }
    for (let i = 1; i <= 5; i++) s += `<text x="${L0 + (i - .5) * c}" y="${T0 + 5 * c + 18}" text-anchor="middle" class="s">${i}</text><text x="${L0 - 10}" y="${T0 + (5.5 - i) * c + 4}" text-anchor="end" class="s">${i}</text>`;
    s += `<text x="${L0 + 2.5 * c}" y="${T0 + 5 * c + 38}" text-anchor="middle" class="s">impact →</text><text x="20" y="${T0 + 2.5 * c}" text-anchor="middle" class="s" transform="rotate(-90 20 ${T0 + 2.5 * c})">probability →</text>`;
    const pos = (l, v, i) => [L0 + (clamp(v, 1, 5) - .5) * c + (i % 3 - 1) * 17, T0 + (5.5 - clamp(l, 1, 5)) * c + (Math.floor(i / 3) % 2) * 20 - 6];
    rows.forEach((r, i) => { const a = pos(r[1], r[2], i), b = pos(r[3], r[4], i); s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" class="d"/>`; });
    rows.forEach((r, i) => [[pos(r[1], r[2], i), 'fa', 'var(--ink)'], [pos(r[3], r[4], i), 'fp', 'var(--card)']].forEach(p => s += `<circle cx="${p[0][0]}" cy="${p[0][1]}" r="9" class="${p[1]}"/><text x="${p[0][0]}" y="${p[0][1] + 4}" text-anchor="middle" style="font-size:11px;font-weight:700;fill:${p[1] === 'fa' ? '#17202b' : p[2]}">${i + 1}</text>`));
    box.innerHTML = svgW(420, 400, s); const srt = rows.map((r, i) => ({ r, i, b: r[1] * r[2], a: r[3] * r[4] })).sort((x, y) => y.b - x.b);
    out.textContent = 'Orange = before the response, blue = after.\nHighest first:\n\n' + srt.map(x => `${x.i + 1}. ${x.r[0]}\n   ${x.b} ${band(x.b)} → ${x.a} ${band(x.a)}${x.a >= 12 ? '  ⚠ still high: escalate' : x.a === x.b ? '  ⚠ the response changes nothing' : ''}`).join('\n') + '\n\nBands: 1–4 low · 5–10 medium · 12–25 high';
  }
  draw();
};
/* Day 20 */
W.emv = el => {
  lab(el); let seed = 5; const ctl = div(el), st = form(ctl, [{ k: 'r', t: 'num', l: 'Contingency you hold', v: 30, u: '₹ lakh' }], draw); const b = document.createElement('button'); b.textContent = '🎲 New random run'; b.onclick = () => { seed += 17; draw(); }; ctl.appendChild(b);
  const rows = [['Motor–dyno late: hire a set', 40, 12, 24], ['Foundation rework', 15, 15, 40], ['Shaft damage in trials', 25, 6, 14], ['Software overrun', 50, 4, 12], ['Power approval delay', 30, 5, 12], ['Steel price falls (gain)', 30, -6, -3]];
  edTable(el, [{ h: 'Risk (gain = negative)', t: 'text' }, { h: 'Probability %', t: 'num' }, { h: 'Low ₹ lakh', t: 'num' }, { h: 'High ₹ lakh', t: 'num' }], rows, draw, ['New risk', 20, 5, 10]);
  const row = div(el, 'row'), box = div(row), out = div(row, 'out');
  function draw() {
    const R = rng(seed), n = 4000, res = []; for (let k = 0; k < n; k++) { let t = 0; rows.forEach(r => { const u = R(), v = R(); if (u < r[1] / 100) t += r[2] + (r[3] - r[2]) * v; }); res.push(t); } res.sort((a, b) => a - b); const q = p => res[Math.floor(p * (n - 1))], a = Math.min(q(0), 0), z = Math.max(q(1), st.r, 1), P = lin(0, 1, 100).map(p => [q(p), p * 100]), E = sum(rows, r => r[1] / 100 * (r[2] + r[3]) / 2), ok = res.filter(v => v <= st.r).length / n * 100;
    box.innerHTML = chart({ x: [a, z * 1.05], y: [0, 105], xl: 'total cost of risks, ₹ lakh', yl: 'chance of staying below, %', series: [{ p: P, c: 'b' }, { p: [[st.r, 0], [st.r, 105]], c: 'o', dash: 1 }], labels: [[st.r, 8, 'you hold', 6, 0, 'ot']] });
    out.textContent = 'Risk                          EMV\n' + rows.map(r => `${String(r[0]).slice(0, 27).padEnd(28)}${fmt(r[1] / 100 * (r[2] + r[3]) / 2, 2).padStart(6)}`).join('\n') + `\n\nTotal EMV = ₹ ${fmt(E, 1)} lakh (the average outcome)\nP50 = ${fmt(q(.5), 1)}   P80 = ${fmt(q(.8), 1)}   P90 = ${fmt(q(.9), 1)}\nHolding ₹ ${st.r} lakh covers ${fmt(ok, 0)} % of cases`;
  }
  draw();
};
/* Day 21 */
W.gate = el => {
  lab(el); const T = ['1 principle observed', '2 concept formulated', '3 proof of concept', '4 tested in the lab', '5 tested in a relevant environment', '6 prototype in a relevant environment', '7 prototype in real use', '8 complete and qualified', '9 proven in service'];
  const st = form(el, [{ k: 'g', t: 'sel', l: 'Gate', o: [['5', 'Preliminary design review (needs TRL 5)'], ['6', 'Critical design review (needs TRL 6)'], ['8', 'Release for delivery (needs TRL 8)']], v: '6' }], draw);
  const rows = [['Motor and drive', 9, 0], ['Regenerative load loop control', 4, 2], ['Base frame', 7, 0], ['High-speed coupling', 6, 1], ['Data acquisition', 8, 0], ['Safety guard and interlocks', 6, 3]];
  edTable(el, [{ h: 'Subsystem', t: 'text' }, { h: 'TRL 1–9', t: 'num' }, { h: 'Open major actions', t: 'num' }], rows, draw, ['New subsystem', 5, 0]);
  const row = div(el, 'row'), box = div(row), out = div(row, 'out');
  function draw() {
    const g = +st.g, tr = r => clamp(Math.round(r[1]), 1, 9); box.innerHTML = bars(rows.map(r => [String(r[0]).slice(0, 26), tr(r), tr(r) < g ? 'fo' : 'fb', 'TRL ' + tr(r)]), { max: 9, l: 190 });
    const low = rows.filter(r => tr(r) < g), act = rows.filter(r => r[2] > 0), sys = Math.min(...rows.map(tr));
    out.textContent = `System maturity = the weakest part: TRL ${T[sys - 1]}\n\n` + (low.length ? low.map(r => `⚠ ${r[0]}: TRL ${tr(r)}, needs ${g}`).join('\n') + '\n' : '') + (act.length ? act.map(r => `⚠ ${r[0]}: ${r[2]} major action(s) open`).join('\n') + '\n' : '') + '\nVerdict: ' + (low.length ? '✗ Do not pass. Fund a maturation task or choose a proven alternative.' : act.length ? '◐ Conditional: close the actions by a named date, then proceed.' : '✓ Pass the gate.');
  }
  draw();
};
/* Day 22 */
W.escape = el => {
  lab(el); const S = ['Design review', 'Supplier inspection', 'Assembly check', 'Commissioning'], X = [1, 8, 30, 120], U = 300;
  const st = form(el, [{ k: 'n', t: 'num', l: 'Design and make errors at the start', v: 60 }].concat(S.map((s, i) => ({ k: 's' + i, t: 'range', l: s + ' catches', min: 0, max: 95, s: 5, v: [40, 50, 50, 80][i], u: '%' }))), draw);
  const row = div(el, 'row'), box = div(row), out = div(row, 'out');
  const run = f => { let n = st.n, c = 0; const a = S.map((s, i) => { const k = n * f[i] / 100; n -= k; c += k * X[i]; return [s, k, k * X[i]]; }); a.push(['In the user\'s hands', n, n * U]); return { a, c: c + n * U }; };
  function draw() {
    const f = S.map((_, i) => st['s' + i]), r = run(f), r2 = run([Math.min(95, f[0] + 30)].concat(f.slice(1)));
    box.innerHTML = '<p class="hint" style="margin:0">Cost of errors by where they are found (₹ thousand)</p>' + bars(r.a.map((x, i) => [x[0], x[2], i > 2 ? 'fo' : 'fb', fmt(x[2], 0)]), { l: 160 });
    out.textContent = 'Where found            errors   each costs\n' + r.a.map((x, i) => `${x[0].padEnd(22)}${fmt(x[1], 1).padStart(6)}   ₹ ${fmt(i < 4 ? X[i] : U, 0)} k`).join('\n') + `\n\nTotal: ₹ ${fmt(r.c / 100, 2)} lakh\nWith a design review that catches 30 points more: ₹ ${fmt(r2.c / 100, 2)} lakh\nSaved: ₹ ${fmt((r.c - r2.c) / 100, 2)} lakh\n\nCosts per error are illustrative. Put in your own.`;
  }
  draw();
};
/* Day 23 */
W.change = el => {
  lab(el);
  const st = form(el, [{ k: 't', t: 'sel', l: 'Change touches activity', o: GTB().map(r => [r[0], r[0] + ' ' + r[1]]), v: 'F' }, { k: 'w', t: 'num', l: 'Extra weeks in it', v: 3 }, { k: 'c', t: 'num', l: 'Direct cost', v: 6, u: '₹ lakh' }, { k: 'rw', t: 'num', l: 'Rework of finished items', v: 2 }, { k: 'd', t: 'num', l: 'Drawings and documents to revise', v: 14 }, { k: 'dc', t: 'num', l: 'Cost per document', v: .05 }, { k: 'tc', t: 'num', l: 'Cost of one week of delay', v: 3 }, { k: 'b', t: 'num', l: 'Benefit if accepted', v: 10 }, { k: 's', t: 'chk', l: 'Needed for safety or law', v: false }], draw);
  const out = div(el, 'out');
  function draw() {
    const g = GTB(), a = cpm(g), g2 = GTB(); g2.find(r => r[0] === st.t)[2] += st.w; const b = cpm(g2), dl = b.T - a.T, fl = a.N[st.t].TF, tot = st.c + st.rw + st.d * st.dc + dl * st.tc;
    const auth = tot <= 2 && dl <= 0 ? 'Project manager' : tot <= 15 && dl <= 2 ? 'Change control board' : 'Sponsor (baseline must be revised)';
    out.textContent = `Activity ${st.t} has ${fl} week(s) of float; the change adds ${st.w}.\nProject finish moves by ${fmt(dl, 1)} week(s): ${a.T} → ${fmt(b.T, 1)}\n\nDirect cost            ₹ ${fmt(st.c, 2)} lakh\nRework                 ₹ ${fmt(st.rw, 2)} lakh\nDocuments (${st.d})         ₹ ${fmt(st.d * st.dc, 2)} lakh\nDelay                  ₹ ${fmt(dl * st.tc, 2)} lakh\nTrue cost              ₹ ${fmt(tot, 2)} lakh   (${st.c ? fmt(tot / st.c, 1) + ' × the quoted cost' : ''})\nBenefit                ₹ ${fmt(st.b, 2)} lakh\n\n` + (st.s ? '▶ Do it: safety and law are not weighed against money. Find the cheapest safe way and re-plan.' : tot < st.b ? '▶ Worth accepting: benefit is greater than the true cost.' : '▶ Reject, or defer to a later version: it costs more than it brings.') + `\nDecision level in this example: ${auth}`;
  }
  draw();
};
/* Day 24 */
W.permit = el => {
  lab(el);
  const Q = [['h', 'Welding, cutting or grinding', 'Hot-work permit', 'Clear combustibles, fire watch during and after, extinguisher at hand'], ['e', 'Work on or near electrical parts', 'Electrical isolation permit', 'Isolate, lock and tag, prove dead with a tested tester, earth where required'], ['l', 'Lifting with crane or hoist', 'Lift plan', 'Known weight, inspected slings, trained rigger, nobody under the load'], ['w', 'Work above 2 m or near an open edge', 'Work-at-height permit', 'Platform with rails first; harness with a proven anchor if not possible'], ['c', 'Pit, tank, duct or other confined space', 'Confined-space entry permit', 'Gas test, ventilation, standby person outside, rescue plan'], ['r', 'First rotation of a shaft or machine', 'Start-up clearance', 'Guards on, area clear, emergency stop proven, overspeed trip tested, slow roll first'], ['p', 'Pressurised oil, air or water', 'Pressure-test permit', 'Hydraulic test preferred to air, relief valve set, people behind a barrier'], ['x', 'Digging or core drilling', 'Excavation permit', 'Locate buried cables and pipes, shore the sides, barricade']];
  const st = form(el, Q.map((q, i) => ({ k: q[0], t: 'chk', l: q[1], v: i === 1 || i === 5 })), draw), out = div(el, 'out');
  function draw() { const a = Q.filter(q => st[q[0]]); out.textContent = a.length ? a.map(q => `■ ${q[2]}\n   ${q[3]}`).join('\n') + (a.length > 2 ? '\n\n⚠ Several hazards together: one person must coordinate the permits, and some jobs must not run at the same time.' : '') + '\n\nA learning aid only. Your site rules, the equipment manual and the law decide what is needed.' : 'Tick what the job involves.'; }
  draw();
};
/* Day 25 */
W.evm = el => {
  lab(el); const g = GTB(), r = cpm(g), pr = { A: 100, B: 100, C: 100, D: 100, E: 90, F: 50, G: 30, H: 50 }, ac = { A: 4.5, B: 8.5, C: 20, D: 12, E: 31, F: 46, G: 14, H: 15 }, rows = g.map(q => [q[0] + ' ' + q[1], q[4], pr[q[0]] || 0, ac[q[0]] || 0]);
  const st = form(el, [{ k: 't', t: 'range', l: 'Status at the end of week', min: 1, max: 32, v: 16 }], draw); const k = div(el), box = div(el), out = div(el, 'out');
  edTable(el, [{ h: 'Work package', t: 'text' }, { h: 'Budget ₹ lakh', t: 'num' }, { h: '% earned', t: 'num' }, { h: 'Actual cost', t: 'num' }], rows, draw);
  function draw() {
    const gg = g.map((q, i) => { const c = q.slice(); c[4] = rows[i][1]; return c; }), B = sum(rows, q => q[1]), PV = pvAt(r, gg, st.t), EV = sum(rows, q => q[1] * clamp(q[2], 0, 100) / 100), AC = sum(rows, q => q[3]), cpi = EV / AC, spi = EV / PV, eac = B / cpi; let es = 0; while (es < 32 && pvAt(r, gg, es) < EV - 1e-6) es += .01; const fin = es > 0 ? 32 * st.t / es : NaN;
    kpis(k, [['PV planned', fmt(PV, 1)], ['EV earned', fmt(EV, 1)], ['AC spent', fmt(AC, 1)], ['CPI', fmt(cpi, 2), cpi < 1 ? 'w' : ''], ['SPI', fmt(spi, 2), spi < 1 ? 'w' : ''], ['EAC', '₹ ' + fmt(eac, 0) + ' lakh', eac > B ? 'w' : '']]);
    const P = lin(0, 32, 64), pe = Math.min(Number.isFinite(fin) ? fin : 40, 60), xm = Math.max(34, pe + 1);
    box.innerHTML = chart({ w: 760, h: 300, x: [0, xm], y: [0, Math.max(B, Number.isFinite(eac) ? eac : B) * 1.12], xl: 'week', yl: '₹ lakh', series: [{ p: P.map(t => [t, pvAt(r, gg, t)]), c: 'b' }, { p: [[st.t, AC], [pe, eac]], c: 'o', dash: 1 }, { p: [[st.t, EV], [pe, B]], c: 'k', dash: 1 }], pts: [[st.t, EV, 7, 'fi'], [st.t, AC, 7, 'fa']], labels: [[st.t, EV, 'EV', 10, 14, ''], [st.t, AC, 'AC', -10, -8, 'ot', 'end'], [10, pvAt(r, gg, 10), 'PV plan', -8, -8, 'bt', 'end'], [pe, eac, 'EAC', -4, -8, 'ot', 'end']] });
    out.textContent = `Cost variance     CV = EV − AC = ${fmt(EV - AC, 1)} ₹ lakh ${EV < AC ? '(over cost)' : '(under cost)'}\nSchedule variance SV = EV − PV = ${fmt(EV - PV, 1)} ₹ lakh ${EV < PV ? '(behind plan)' : '(ahead of plan)'}\n\nForecasts of the final cost (budget ${fmt(B, 0)}):\n  rest goes at budget rate      AC + BAC − EV        = ${fmt(AC + B - EV, 1)}\n  rest goes like so far         BAC ÷ CPI            = ${fmt(eac, 1)}\n  cost and delay both persist   AC + (BAC−EV)/(CPI·SPI) = ${fmt(AC + (B - EV) / (cpi * spi), 1)}\nTo finish on budget, CPI for the rest must be ${B > AC ? fmt((B - EV) / (B - AC), 2) : 'impossible: the budget is spent'}\n\nEarned schedule: the work done now was planned for week ${fmt(es, 1)}.\nAt this pace the finish is about week ${fmt(fin, 1)}. Check it against the critical path — EVM cannot see which activities are critical.`;
  }
  draw();
};
/* Day 26 */
W.fever = el => {
  lab(el); let seed = 3, pts = [[0, 0]], R = rng(seed), sl = 0; const ctl = div(el), st = form(ctl, [{ k: 'b', t: 'range', l: 'Buffer', min: 2, max: 14, v: 8, u: 'weeks' }, { k: 's', t: 'range', l: 'Average slip per month', min: 0, max: 3, s: .1, v: 1, u: 'weeks' }], draw);
  const rb = document.createElement('button'); rb.textContent = '↺ New project'; rb.onclick = () => { seed += 11; R = rng(seed); pts = [[0, 0]]; sl = 0; draw(); }; ctl.appendChild(rb); const box = div(el), out = div(el, 'out');
  const ylo = x => 10 + .6 * x, yhi = x => 30 + .6 * x;
  const step = () => { const l = pts[pts.length - 1]; if (l[0] >= 100) { pts = [[0, 0]]; sl = 0; } else { sl = Math.max(0, sl + st.s * (.2 + 1.6 * R()) - (R() < .25 ? st.s * 1.2 : 0)); pts.push([Math.min(100, l[0] + 12.5), sl]); } draw(); };
  function draw() {
    const P = pts.map(p => [p[0], p[1] / st.b * 100]), l = P[P.length - 1], z = l[1] > yhi(l[0]) ? 2 : l[1] > ylo(l[0]) ? 1 : 0;
    box.innerHTML = chart({ w: 760, h: 300, x: [0, 100], y: [0, 130], xl: '% of critical chain complete', yl: '% of buffer used', extra: (X, Y) => `<polygon style="fill:var(--code)" points="${X(0)},${Y(0)} ${X(0)},${Y(10)} ${X(100)},${Y(70)} ${X(100)},${Y(0)}"/><polygon style="fill:var(--hi)" points="${X(0)},${Y(10)} ${X(0)},${Y(30)} ${X(100)},${Y(90)} ${X(100)},${Y(70)}"/><polygon style="fill:var(--acc);fill-opacity:.35" points="${X(0)},${Y(30)} ${X(0)},${Y(130)} ${X(100)},${Y(130)} ${X(100)},${Y(90)}"/>`, series: [{ p: P, c: 'b' }], pts: P.map(p => [p[0], Math.min(p[1], 128), 5, 'fp']), labels: [[70, 20, 'ALL RIGHT', 0, 0, ''], [70, 62, 'PLAN A RECOVERY', 0, 0, ''], [8, 105, 'ACT NOW', 0, 0, '']] });
    out.textContent = `Chain complete ${fmt(l[0], 0)} % · buffer used ${fmt(l[1], 0)} % (${fmt(sl, 1)} of ${st.b} weeks)\n` + ['✓ All right. Leave the team alone.', '◐ Write a recovery plan now, but do not start it yet.', '⚠ Act now: start the recovery plan.'][z] + (l[0] >= 100 ? `\nFinished ${l[1] <= 100 ? 'inside the promised date' : fmt(sl - st.b, 1) + ' weeks late'}. Press Step for a fresh run.` : '');
  }
  let acc = 0; animCtl(ctl, el, dt => { acc += dt; if (acc > .9) { acc = 0; step(); } }, step); draw();
};
/* Day 27 */
W.report = el => {
  lab(el); const F = [['p', 'Project', 'GTB-150 gearbox test bench'], ['d', 'Status date', 'End of week 16'], ['f', 'Forecast finish (plan)', 'Week 35 (plan: week 32)'], ['c', 'Forecast cost (budget)', '₹ 289 lakh (budget ₹ 270 lakh + ₹ 30 lakh contingency)'], ['a', 'Achieved since last report', 'Control design released; foundation cast and cured'], ['n', 'Next four weeks', 'Frame welding; motor factory test; panel wiring'], ['r', 'Top risk', 'Motor–dyno set running about 2 weeks behind'], ['x', 'Decision needed, from whom, by when', 'Sponsor: approve ₹ 4 lakh for faster motor assembly by Friday']], v = {};
  const g = div(el); g.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;margin-bottom:10px';
  const st = form(el, [{ k: 's', t: 'seg', l: 'Overall', o: [['On plan', 'On plan'], ['At risk', 'At risk'], ['Off plan', 'Off plan']], v: 'At risk' }], draw);
  F.forEach(f => { v[f[0]] = f[2]; const l = document.createElement('label'); l.style.cssText = 'display:block'; l.innerHTML = `${f[1]}<br><input type="text" style="max-width:100%;width:100%" value="${esc(f[2])}">`; $('input', l).oninput = e => { v[f[0]] = e.target.value; draw(); }; g.appendChild(l); }); const pre = codeBox(el); pre.style.whiteSpace = 'pre-wrap';
  function draw() { const miss = F.filter(f => !v[f[0]].trim()).map(f => f[1]); pre.textContent = `${v.p} — status, ${v.d}\nOVERALL: ${String(st.s).toUpperCase()}\n\nDECISION NEEDED: ${v.x || 'none'}\n\nFinish: ${v.f}\nCost: ${v.c}\nTop risk: ${v.r}\n\nDone: ${v.a}\nNext: ${v.n}` + (miss.length ? `\n\n[Still empty: ${miss.join(', ')}]` : ''); }
  draw();
};
/* Day 28 */
W.scene = el => {
  lab(el);
  const S = [['The electrical lead says "almost done" for the third week running.', ['Report 90 % and move on', 'Nothing finished is said so because it is hidden work. The next report will say 90 % too.'], ['Sit together and list what is left, with a finish test for each item', 'Yes. You turn a feeling into facts, and you may find the real obstacle.'], ['Raise it in the meeting in front of everybody', 'It may bring speed today and silence tomorrow. People stop telling you bad news early.']],
    ['A supplier offers to shorten delivery if you skip the factory test.', ['Accept: time is critical', 'You have moved the risk to your own site, where a fault costs far more.'], ['Refuse and do nothing else', 'Safe, but the delay stays.'], ['Keep the test, and ask what else would save time: partial shipment, weekend work, witness by video', 'Yes. You protect the interest (a working machine on time), not just the position.']],
    ['The sponsor asks you to report "on plan" to the board. Your forecast is three weeks late.', ['Write "on plan", it is an order', 'The board will decide on false facts, and your name is on the report.'], ['Report the true forecast with a recovery plan, and tell the sponsor first', 'Yes. No surprise for the sponsor, no false record, and something to decide on.'], ['Leave the date out of the report', 'Silence misleads as well as a false number does.']],
    ['Two good engineers disagree about the coupling type and have stopped talking.', ['Choose one yourself to end it', 'Quick, but you may choose wrong and one side will not own it.'], ['Agree on the criteria first, then let both score both options', 'Yes. The argument moves from persons to criteria.'], ['Wait, they are adults', 'The design waits too, and it is on the near-critical path.']],
    ['A technician finds the guard interlock bypassed "only for the trial".', ['Continue, the trial is short', 'Short trials injure people too.'], ['Stop, restore the interlock, then find out why it was bypassed', 'Yes. First make it safe; then fix the cause, which may be a nuisance trip.'], ['Write a warning letter', 'It punishes, but the machine is still unsafe this minute.']]];
  let i = 0, good = 0, seen = 0; const box = div(el);
  function draw() {
    const s = S[i], o = s.slice(1).map((x, k) => [x, k]).sort(() => Math.random() - .5);
    box.innerHTML = `<p><b>Situation ${i + 1} of ${S.length}.</b> ${s[0]}</p>${o.map(x => `<p><button data-k="${x[1]}" style="text-align:left">${x[0][0]}</button></p>`).join('')}<div class="def" hidden></div><button class="btn nx" hidden>Next situation →</button>`;
    const d = $('.def', box), n = $('.nx', box); let first = true;
    box.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b === n) { i = (i + 1) % S.length; if (!i) good = seen = 0; draw(); return; } const t = s[1 + +b.dataset.k][1], ok = t.startsWith('Yes'); if (first) { first = false; seen++; if (ok) good++; } $$('button[data-k]', box).forEach(x => x.classList.toggle('on', x === b)); d.hidden = false; n.hidden = false; d.innerHTML = t + `<br><span class="hint">Good first choice in ${good} of ${seen}.</span>`; };
  }
  draw();
};
/* Day 29 */
W.punch = el => {
  lab(el); const rows = [['Guard interlock on coupling cover not wired', 'A', 'Elec. lead', 0], ['Oil weep at pipe joint 4', 'B', 'Mech. lead', 0], ['Paint touch-up on frame', 'C', 'Supplier', 0], ['Torque sensor certificate missing', 'A', 'Quality', 1], ['Spare-parts list not delivered', 'B', 'Purchase', 0]];
  div(el, 'hint', 'A = unsafe or prevents use · B = must be fixed by an agreed date · C = cosmetic. Tick when closed.');
  edTable(el, [{ h: 'Item', t: 'text' }, { h: 'Class A/B/C', t: 'text', n: 1 }, { h: 'Owner', t: 'text' }, { h: 'Closed', t: 'chk' }], rows, draw, ['New item', 'B', 'Owner', 0]); const k = div(el), out = div(el, 'out');
  function draw() {
    const op = c => rows.filter(r => !r[3] && String(r[1]).trim().toUpperCase() === c).length, A = op('A'), B = op('B'), C = op('C'), bad = rows.filter(r => !/^[abc]$/i.test(String(r[1]).trim())).length;
    kpis(k, [['Open A', A, A ? 'w' : ''], ['Open B', B, B ? 'w' : ''], ['Open C', C], ['Closed', rows.filter(r => r[3]).length + ' of ' + rows.length]]);
    out.textContent = (bad ? `⚠ ${bad} item(s) without a class A, B or C.\n` : '') + (A ? '✗ Do not accept: safety or function items are open.' : B ? '◐ Accept with conditions: list the B items, owners and dates in the certificate, and hold retention money until they close.' : C ? '✓ Accept. Close the cosmetic items in the warranty period.' : '✓ Accept without conditions.');
  }
  draw();
};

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

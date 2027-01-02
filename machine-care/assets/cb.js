/*
TOOL:    machine-care/assets/cb.js — page shell, quiz, chart helpers and 13 interactive labs of the book "Care Before Repair"
FAMILY:  machine-care
VERSION: 1.0.1
DATE:    2027-01-02
CHAT:    Book on operator care and plant reliability for GitHub
CHANGES: 1.0.1 - first published edition, no functional change
         1.0.0 - first version; page shell, quiz, certificate, chart helper and keyboard (M F T P S X [ ]) from project-management/assets/pm.js 1.0.0; all labs new
STATUS:  working
*/
(function () {
'use strict';
const SW = window.SW = window.SW || {};
SW.version = '1.0.1';
const ND = () => (window.SW_DAYS ? SW_DAYS.length : 13);
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const store = {
  get(k, d) { try { const v = localStorage.getItem('cbr:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('cbr:' + k, JSON.stringify(v)); } catch (e) { } }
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
    h += '<b style="margin-top:16px">' + SW_DAYS.length + ' chapters</b><div class="days">' + SW_DAYS.map((d, i) => `<a href="${d[0]}" title="Chapter ${i + 1}: ${esc(d[1])}" class="${dm[i + 1] ? 'done' : ''} ${DAY === i + 1 ? 'cur' : ''}">${i + 1}</a>`).join('') + '</div>';
    h += '<p class="hint" style="font-size:12.5px;color:var(--soft);margin-top:12px">Keys: <kbd>M</kbd> contents · <kbd>F</kbd> full screen · <kbd>T</kbd> theme · <kbd>P</kbd> play · <kbd>S</kbd> step · <kbd>X</kbd> pause · <kbd>[</kbd> <kbd>]</kbd> previous / next chapter</p>';
  }
  toc.innerHTML = h;
  const links = $$('a[href^="#"]', toc);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); } }), { rootMargin: '-40% 0px -55% 0px' });
  hs.forEach(h2 => io.observe(h2.parentElement));
}
function doneBar() {
  $$('.donebar').forEach(b => {
    const btn = $('button', b), upd = () => { const on = !!doneMap()[DAY]; btn.classList.toggle('on', on); btn.textContent = on ? '✓ Chapter ' + DAY + ' completed — click to undo' : 'Mark Chapter ' + DAY + ' as complete'; };
    btn.onclick = () => { const m = doneMap(); if (m[DAY]) delete m[DAY]; else m[DAY] = new Date().toISOString().slice(0, 10); store.set('done', m); $$('.donebar button').forEach(() => { }); refreshAll(); };
    b._upd = upd; upd();
  });
}
function refreshAll() { $$('.donebar').forEach(b => b._upd && b._upd()); buildToc(); hub(); const p = $('.toolbar .prog'); if (p) p.textContent = Object.keys(doneMap()).length + ' / ' + ND() + ' chapters done'; }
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
  if (pb) pb.innerHTML = `<div class="pbar"><i style="width:${n / ND() * 100}%"></i></div><p>${n} of ${ND()} chapters complete${n ? ' · next: <a href="' + nextDay(dm) + '">continue</a>' : ''}</p>`;
}
function nextDay(dm) { if (!window.SW_DAYS) return '#'; for (let i = 0; i < SW_DAYS.length; i++) if (!dm[i + 1]) return SW_DAYS[i][0]; return SW_DAYS[SW_DAYS.length - 1][0]; }
SW.resetProgress = () => { if (confirm('Clear all progress, ticks and quiz scores stored in this browser?')) { try { Object.keys(localStorage).filter(k => k.startsWith('cbr:')).forEach(k => localStorage.removeItem(k)); } catch (e) { } location.reload(); } };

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
    sc.textContent = `Score: ${got} / ${ans}` + (ans === data.length ? (got === data.length ? ' — perfect!' : got / data.length >= 0.7 ? ' — well done.' : ' — read the chapter again and try again.') : '');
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
/* Exam + certificate */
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
  const d0 = +(el.dataset.from || 1), d1 = +(el.dataset.to || 13), tot = d1 - d0 + 1, key = el.dataset.key || 'exam';
  const title = el.dataset.title || 'Care Before Repair', topics = el.dataset.topics || 'operator care, diagnosis, reliability and maintenance planning';
  el._upd = () => {
    const dm = doneMap(); let n = 0; for (let i = d0; i <= d1; i++) if (dm[i]) n++;
    const sc = store.get(key + 'score', null);
    card.innerHTML = `<div class="series" style="letter-spacing:.2em;color:var(--soft)">CERTIFICATE OF COMPLETION</div><h2>${esc(title)}</h2><p>This is to certify that</p><div class="nm">${esc(nmIn.value || 'Your name')}</div><p>has worked through <b>${n} of ${tot}</b> chapters on ${esc(topics)}${sc ? `, and scored <b>${sc[0]} / ${sc[1]}</b> in the final assessment` : ''}.</p><p class="hint">${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · haivijayanand.github.io/machine-care</p>${n < tot || !sc ? `<p class="hint">(Complete all ${tot} chapters and the final assessment to make it count.)</p>` : ''}<p class="hint">A reading-completion certificate — not an official or university certification.</p>`;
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
/* ================= LABS OF THIS BOOK ================= */
/* Ch 1 */
W.cost = el => {
  lab(el); const st = form(el, [{ k: 'h', l: 'Contribution per running hour ₹', t: 'num', v: 9000, min: 0 }, { k: 'd', l: 'Stop if it fails (h)', t: 'num', v: 14, min: 0 }, { k: 'r', l: 'Repair after failure ₹', t: 'num', v: 58000, min: 0 }, { k: 'e', l: 'Early repair ₹', t: 'num', v: 8000, min: 0 }, { k: 'x', l: 'Hours lost by the early repair', t: 'num', v: 0, min: 0 }, { k: 'p', l: 'Chance it ends in breakdown', t: 'range', min: 0, max: 100, v: 40, u: '%' }], draw);
  const k = div(el), g = div(el), out = div(el, 'out');
  function draw() {
    const early = st.e + st.x * st.h, late = st.d * st.h + st.r, exp = late * st.p / 100, be = late > 0 ? early / late * 100 : Infinity;
    kpis(k, [['Act early', rs(early)], ['Breakdown', rs(late), 'w'], ['Expected cost of waiting', rs(exp), 'w'], ['Break-even chance', be > 100 ? 'never' : fmt(be, 1) + ' %']]);
    g.innerHTML = bars([['Act early', early, 'fb', rs(early)], ['Wait (expected)', exp, 'fo', rs(exp)], ['If it breaks', late, 'fo', rs(late)]]);
    out.textContent = be > 100 ? 'The early repair costs more than the breakdown itself. Run to failure may be the right decision, if nobody can be hurt.' : st.p > be ? `Act early: the chance of ${st.p} % is above the break-even value of ${fmt(be, 1)} %.` : `On money alone you could wait: ${st.p} % is below the break-even value of ${fmt(be, 1)} %. Check safety and quality before you decide.`;
  }
  draw();
};
/* Ch 2 */
W.pf = el => {
  lab(el); const st = form(el, [{ k: 'pf', l: 'P–F interval', t: 'range', min: 5, max: 120, v: 30, u: 'days' }, { k: 'lead', l: 'Time to prepare the repair', t: 'range', min: 0, max: 60, v: 9, u: 'days' }, { k: 'i', l: 'Inspect every', t: 'range', min: 1, max: 90, v: 7, u: 'days' }, { k: 'p', l: 'One inspection finds it', t: 'range', min: 10, max: 99, v: 70, u: '%' }], () => { reset(); });
  const g = div(el), k = div(el), out = div(el, 'out'); let t = 0, P = 20, found = null, over = false, runs = 0, ok = 0, seen = new Set();
  const c = animCtl(div(el, 'ctl'), g, dt => adv(dt * st.pf / 4), () => adv(1));
  function newRun() { t = 0; P = st.i * (1 + Math.random()); found = null; over = false; seen = new Set(); }
  function reset() { runs = ok = 0; newRun(); draw(); }
  function adv(d) {
    if (over) { newRun(); draw(); return; }
    t += d; const F = P + st.pf;
    for (let n = 1; n * st.i <= t; n++) { const ti = n * st.i; if (seen.has(n)) continue; seen.add(n); if (ti >= P && ti <= F && found === null && Math.random() < st.p / 100) found = ti; }
    if (t >= F || found !== null) { over = true; runs++; if (found !== null && found <= F - st.lead) ok++; c.pause(); }
    draw();
  }
  const cond = (x, F) => x <= P ? 100 : x >= F ? 0 : 100 * (1 - Math.pow((x - P) / st.pf, 2.2));
  function draw() {
    const F = P + st.pf, xm = F * 1.08, net = st.pf - st.lead, n = Math.max(0, Math.floor(net / st.i)), frac = net <= 0 ? 0 : net / st.i - n, q = 1 - st.p / 100, avg = net <= 0 ? 0 : 1 - ((1 - frac) * Math.pow(q, n) + frac * Math.pow(q, n + 1));
    g.innerHTML = chart({ w: 760, h: 300, x: [0, xm], y: [0, 110], xl: 'days', yl: 'condition, %', series: [{ p: lin(0, Math.min(t, F), 120).map(x => [x, cond(x, F)]), c: 'b' }, { p: lin(0, F, 120).map(x => [x, cond(x, F)]), c: 'd', dash: 1 }],
      extra: (X, Y) => { let s = `<rect x="${X(Math.max(P, F - st.lead))}" y="${Y(110)}" width="${X(F) - X(Math.max(P, F - st.lead))}" height="${Y(0) - Y(110)}" class="fo" style="stroke:none"/>`; for (let m = 1; m * st.i <= xm; m++) s += `<line x1="${X(m * st.i)}" x2="${X(m * st.i)}" y1="${Y(8)}" y2="${Y(0)}" class="k"/>`; if (found !== null) s += `<circle cx="${X(found)}" cy="${Y(cond(found, F))}" r="9" class="fa"/>`; return s; },
      labels: [[P, 100, 'P', 0, -6], [F, 0, 'F', 4, -6, 'ot']] });
    kpis(k, [['Net interval', fmt(net, 0) + ' days', net <= 0 ? 'w' : ''], ['Certain chances', n, n < 2 ? 'w' : ''], ['Caught in time, at least', fmt((1 - Math.pow(q, n)) * 100, 1) + ' %', n < 2 ? 'w' : ''], ['Average over all start days', fmt(avg * 100, 1) + ' %'], ['Your runs', runs ? ok + ' of ' + runs + ' in time' : '—']]);
    out.textContent = net <= 0 ? '⚠ The repair takes longer to prepare than the warning lasts. Keep the part in stock, find a method that sees the fault earlier, or redesign.' : !over ? 'Short black ticks are inspections. The shaded band is too late: the repair could not be ready. Press P to run, S for one day.' : found === null ? 'Not found: breakdown at F. Press P for another run.' : found <= F - st.lead ? `Found on day ${fmt(found, 0)}, in time to plan. Press P for another run.` : `Found on day ${fmt(found, 0)}, but too late to prepare the repair.`;
  }
  reset();
};
/* Ch 3 */
W.triage = el => {
  lab(el); const L = [['Interlock on a guard door does not stop the slitter', 'A', 'Safety at risk, whatever the speed of change.'], ['Gearbox sight glass slightly stained, level readable', 'C', 'Nuisance and stable.'], ['Press unwind bearing noisier every day', 'A', 'It stops the bottleneck and grows over days.'], ['Slow weep of oil on BM-3, unchanged for a month; BM-3 has a spare machine', 'C', 'Stable, and another machine can take the work. Watch that no oil reaches the walkway.'], ['Bag maker BM-4 belt cracks growing from week to week', 'B', 'Growing over weeks on a machine that has a spare.'], ['Smell of solvent beside the laminator, none yesterday', 'S', 'Safety, and changing fast: stop and make safe.'], ['Small seal-strength drift on the press line, stable, product still inside limits', 'B', 'Product quality at the bottleneck, slow.'], ['Air leak at a quick coupling, stable', 'C', 'A small loss. It still costs money every hour, so do not lose the tag.'], ['Extruder heater zone needs more current each week; no spare extruder', 'A', 'It stops a machine without a spare and is growing.'], ['Label on a spare motor missing', 'C', 'No machine is affected.']];
  const box = div(el), out = div(el, 'out'), ans = {};
  box.innerHTML = L.map((r, i) => `<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid var(--rule)" data-i="${i}"><span style="flex:1 1 340px">${i + 1}. ${r[0]}</span><span>${['S', 'A', 'B', 'C'].map(x => `<button type="button" data-v="${x}">${x === 'S' ? 'Stop' : x}</button>`).join(' ')}</span><span class="hint" style="flex:1 1 100%"></span></div>`).join('');
  box.onclick = e => { const b = e.target.closest('button'); if (!b) return; const r = b.closest('[data-i]'), i = +r.dataset.i; ans[i] = b.dataset.v; $$('button', r).forEach(x => x.classList.toggle('on', x === b)); const right = ans[i] === L[i][1]; $('.hint', r).textContent = (right ? '✓ ' : '✗ The grid gives ' + (L[i][1] === 'S' ? 'Stop' : L[i][1]) + '. ') + L[i][2]; upd(); };
  function upd() { const n = Object.keys(ans).length, g = Object.keys(ans).filter(i => ans[i] === L[i][1]).length; out.textContent = `${g} of ${n} agree with the grid.` + (n === L.length ? ' In a real plant, discuss the ones that differ: the talk is worth more than the letter.' : ''); }
  upd();
};
/* Ch 4 */
W.loto = el => {
  lab(el); const S = ['Prepare: read the isolation sheet', 'Tell operators and others affected', 'Stop the machine normally', 'Isolate every energy source', 'Lock and tag, one lock per person', 'Release stored energy', 'Prove dead: try to start, then measure', 'Work'], why = ['Without the sheet you isolate from memory, and memory forgets the second supply.', 'Someone may restart the machine or be standing at the far end.', 'Opening an isolator on a running machine can damage it and make an arc.', 'Any source left connected can move or shock.', 'An isolator without a lock can be switched on by anyone.', 'Springs, air, gravity and capacitors keep their energy after isolation.', 'This is the step that finds your mistakes.', 'Only now.'];
  const E = [['Electrical supply', 1], ['Drive capacitors', 1], ['Compressed air', 1], ['Raised roller (gravity)', 1], ['Coasting reel', 1], ['Second feed to the heater', 1], ['Nitrogen line (not fitted on this press)', 0]];
  let order = [], sel = new Set();
  div(el, 'hint', 'Job: replace a bearing on the impression roller of press PR-1. First tick the energies that must be made safe, then click the steps in order.');
  const a = div(el, 'ctl'), b = div(el), out = div(el, 'out'), r = document.createElement('button'); r.textContent = 'Start again'; r.onclick = () => { order = []; sel = new Set(); draw(); }; el.appendChild(r);
  const shuf = S.map((_, i) => i).sort((x, y) => (x * 5 + 3) % 8 - (y * 5 + 3) % 8);
  function draw() {
    a.innerHTML = E.map((e, i) => `<label><input type="checkbox" data-e="${i}" ${sel.has(i) ? 'checked' : ''}> ${e[0]}</label>`).join('');
    b.innerHTML = shuf.map(i => `<button type="button" data-s="${i}" style="margin:3px" class="${order.includes(i) ? 'on' : ''}">${order.includes(i) ? (order.indexOf(i) + 1) + '. ' : ''}${S[i]}</button>`).join('');
    const bad = order.findIndex((x, i) => x !== i), miss = E.filter((e, i) => e[1] && !sel.has(i)).map(e => e[0]);
    out.textContent = order.length === 0 ? 'Choose the first step.' : bad >= 0 ? `✗ Step ${bad + 1} should be: ${S[bad]}.\n${why[bad]}` : order.length < 8 ? `✓ Correct so far, ${order.length} of 8.` : miss.length ? `The order is right, but still live: ${miss.join(', ')}.\nIf step 7 had been done honestly, it should have exposed this.` : sel.has(6) ? '✓ Safe. One item on your list does not exist on this press; an isolation sheet must match the real machine.' : '✓ Every source is isolated, in the right order. Work may begin.';
  }
  a.onchange = e => { const i = +e.target.dataset.e; sel.has(i) ? sel.delete(i) : sel.add(i); draw(); };
  b.onclick = e => { const x = e.target.closest('button'); if (!x) return; const i = +x.dataset.s; if (order.includes(i)) order = order.slice(0, order.indexOf(i)); else order.push(i); draw(); };
  draw();
};
/* Ch 5 */
W.care = el => {
  lab(el); const B = { M8: [8, 36.6], M10: [10, 58], M12: [12, 84.3], M16: [16, 157], M20: [20, 245] }, SP = { '8.8': [580, 600], '10.9': [830, 830], '12.9': [970, 970] };
  const st = form(el, [{ k: 'D', l: 'Bearing outside diameter D', t: 'num', v: 110, min: 1, u: 'mm' }, { k: 'b', l: 'width B', t: 'num', v: 27, min: 1, u: 'mm' }, { k: 'g', l: 'Grease gun', t: 'num', v: 1.3, s: 0.1, min: 0.1, u: 'g per stroke' }], draw);
  const s2 = form(el, [{ k: 'm', l: 'Bolt', t: 'sel', o: Object.keys(B), v: 'M12' }, { k: 'c', l: 'class', t: 'sel', o: Object.keys(SP), v: '8.8' }, { k: 'u', l: 'Target, share of proof load', t: 'range', min: 40, max: 90, v: 75, u: '%' }, { k: 'k', l: 'Real thread friction K', t: 'range', min: 0.1, max: 0.3, s: 0.01, v: 0.15 }], draw);
  const k = div(el), g = div(el), out = div(el, 'out');
  function draw() {
    const G0 = 0.005 * st.D * st.b, [d, A] = B[s2.m], sp = SP[s2.c][d > 16 ? 1 : 0], proof = sp * A, F = proof * s2.u / 100, T = 0.2 * F * d / 1000, Fr = T / (s2.k * d / 1000), pc = Fr / proof * 100;
    kpis(k, [['Grease', fmt(G0, 1) + ' g'], ['Strokes', Math.ceil(G0 / st.g - 1e-9)], ['Torque set for a dry thread, K = 0.20', fmt(T, 0) + ' N·m'], ['Preload you really get', fmt(Fr / 1000, 1) + ' kN', pc > 90 || pc < 50 ? 'w' : '']]);
    g.innerHTML = bars([['Intended preload', s2.u, 'fb', s2.u + ' % of proof'], ['Real preload', pc, 'fo', fmt(pc, 0) + ' % of proof'], ['Proof load', 100, 'fg', fmt(proof / 1000, 1) + ' kN']], { max: 160 });
    out.textContent = pc > 100 ? '⚠ Above the proof load: the bolt may stretch for good. The torque was chosen for a dry thread.' : pc > 90 ? '⚠ Very little margin is left.' : pc < 50 ? '⚠ Low clamp force: the joint may slip and work loose, although the wrench clicked.' : 'The clamp force is in a sensible range. Torque is the same throughout; only friction has changed.';
  }
  draw();
};
/* Ch 6 */
W.audit = el => {
  lab(el); const Q = [['1 Clean and inspect', 'Every part has been cleaned once, and hidden areas opened'], ['1 Clean and inspect', 'All faults found are on tags with an answer'], ['2 Remove dirt sources', 'The main sources of dirt are closed or caught'], ['2 Remove dirt sources', 'Check points can be reached and seen without a struggle'], ['3 Basic care standard', 'The team wrote its own sheet'], ['3 Basic care standard', 'The sheet is completed in the time allowed'], ['4 General inspection', 'Each member has passed a hands-on check'], ['5 Inspect by themselves', 'The team finds most faults before they stop the machine'], ['6 Workplace in order', 'Any tool or record is found within half a minute'], ['7 Run and improve', 'The team sets its own targets and reaches them']];
  const st = form(el, Q.map((q, i) => ({ k: 'q' + i, l: q[1], t: 'range', min: 0, max: 4, v: [3, 3, 2, 2, 1, 1, 0, 0, 1, 0][i] })), draw); const g = div(el), out = div(el, 'out');
  div(el, 'hint', '0 no evidence · 1 begun · 2 half done · 3 done, not yet stable · 4 done, and shown at the machine. A step passes at an average of 3.');
  function draw() {
    const names = [...new Set(Q.map(q => q[0]))], av = names.map(n => { const v = Q.map((q, i) => q[0] === n ? st['q' + i] : null).filter(x => x !== null); return v.reduce((a, b) => a + b, 0) / v.length; });
    const first = av.findIndex(a => a < 3), w = first < 0 ? -1 : Q.map((q, i) => [st['q' + i], i]).filter(x => Q[x[1]][0] === names[first]).sort((a, b) => a[0] - b[0])[0][1];
    g.innerHTML = bars(names.map((n, i) => [n, av[i], av[i] >= 3 ? 'fb' : 'fo', fmt(av[i], 1) + (av[i] >= 3 ? ' pass' : '')]), { l: 190, max: 4 });
    const ahead = first >= 0 && av.slice(first + 1).some(a => a >= 3);
    out.textContent = first < 0 ? 'All seven steps pass. Invite another team to audit you.' : `Work on step ${names[first]}. Begin with: ${Q[w][1]}.` + (ahead ? '\n⚠ A later step scores higher than an earlier one. Progress built on a gap seldom lasts.' : '');
  }
  draw();
};
/* Ch 7 */
W.oee = el => {
  lab(el); const st = form(el, [{ k: 'p', l: 'Planned time (min)', t: 'num', v: 450, min: 1 }, { k: 'c', l: 'Changeover (min)', t: 'num', v: 24, min: 0 }, { k: 'j', l: 'Jams (min)', t: 'num', v: 18, min: 0 }, { k: 'b', l: 'Breakdown (min)', t: 'num', v: 12, min: 0 }, { k: 'r', l: 'Best proven rate (per min)', t: 'num', v: 120, min: 0.001 }, { k: 'n', l: 'Output', t: 'num', v: 39900, min: 0 }, { k: 'x', l: 'Rejects', t: 'num', v: 1197, min: 0 }], draw);
  const k = div(el), g = div(el), out = div(el, 'out');
  function draw() {
    const run = st.p - st.c - st.j - st.b; if (run <= 0 || st.x > st.n) { kpis(k, []); g.innerHTML = ''; out.textContent = '⚠ Check the log: stops exceed the planned time, or rejects exceed the output.'; return; }
    const A = run / st.p, P = st.n / (run * st.r), Ql = st.n ? (st.n - st.x) / st.n : 0, O = A * P * Ql, sp = run - st.n / st.r, q = st.x / st.r, good = (st.n - st.x) / st.r;
    kpis(k, [['Availability', fmt(A * 100, 1) + ' %'], ['Performance', fmt(P * 100, 1) + ' %', P > 1 ? 'w' : ''], ['Quality', fmt(Ql * 100, 1) + ' %'], ['OEE', fmt(O * 100, 1) + ' %']]);
    const loss = [['Changeover', st.c], ['Jams', st.j], ['Breakdown', st.b], ['Slow and short stops', Math.max(0, sp)], ['Rejects', q]];
    g.innerHTML = bars([['Planned', st.p, 'fg', fmt(st.p, 0) + ' min']].concat(loss.map(l => [l[0], l[1], 'fo', fmt(l[1], 1) + ' min']), [['Good production', good, 'fb', fmt(good, 1) + ' min']]), { l: 170 });
    const big = loss.slice().sort((a, b) => b[1] - a[1])[0];
    out.textContent = P > 1 ? '⚠ Performance is above 100 %. The best proven rate is set too low, so the other figures mislead.' : `Largest loss: ${big[0]}, ${fmt(big[1], 1)} min. Removing it would lift OEE from ${fmt(O * 100, 1)} % to about ${fmt((good + big[1] * (big[0] === 'Changeover' || big[0] === 'Jams' || big[0] === 'Breakdown' ? P * Ql : big[0] === 'Rejects' ? 1 : Ql)) / st.p * 100, 1)} %.\nCheck: good output / ideal output = ${fmt((st.n - st.x) / (st.p * st.r) * 100, 1)} %.`;
  }
  draw();
};
/* Ch 8 */
W.evidence = el => {
  lab(el); const C = ['Wrong or dirty grease', 'Poor bearing quality', 'Bent shaft', 'Belt too tight'], Fx = ['Only drive end fails', 'One-sided wear mark', 'Grease clean, correct', 'Began after new belt type'], M = [[-1, -1, -1, -1], [-1, -1, 1, -1], [0, -1, 1, -1], [1, 1, 1, 1]], sy = { '1': '✓ fits', '0': '? unknown', '-1': '✗ no' };
  div(el, 'hint', 'Click a cell to change it: fits → unknown → does not fit. Cover the answers first by pressing “All unknown”.');
  const t = div(el, 'tw'), b = document.createElement('button'); b.textContent = 'All unknown'; b.onclick = () => { M.forEach(r => r.fill(0)); draw(); }; el.appendChild(b); const out = div(el, 'out');
  t.onclick = e => { const x = e.target.closest('button'); if (!x) return; const r = +x.dataset.r, c = +x.dataset.c; M[r][c] = M[r][c] === 1 ? 0 : M[r][c] === 0 ? -1 : 1; draw(); };
  function draw() {
    const no = M.map(r => r.filter(v => v < 0).length), un = M.map(r => r.filter(v => v === 0).length);
    t.innerHTML = `<table><tr><th>Possible cause</th>${Fx.map(f => `<th>${f}</th>`).join('')}<th>Contradictions</th></tr>${C.map((c, i) => `<tr><td>${no[i] ? c : '<b>' + c + '</b>'}</td>${M[i].map((v, j) => `<td><button type="button" data-r="${i}" data-c="${j}">${sy[v]}</button></td>`).join('')}<td><b>${no[i]}</b></td></tr>`).join('')}</table>`;
    const alive = C.map((_, i) => i).filter(i => !no[i]); let best = -1, bu = 0; Fx.forEach((_, j) => { const u = alive.filter(i => M[i][j] === 0).length; if (u > bu) { bu = u; best = j; } });
    out.textContent = !alive.length ? 'No cause survives. Either a fact is wrong, or the real cause is not on the list yet.' : alive.length === 1 ? (un[alive[0]] ? `One cause is left, ${C[alive[0]]}, but ${un[alive[0]]} fact(s) are still unknown. Settle them before you act.` : `One cause is left and it fits every fact: ${C[alive[0]]}.\nNow try to prove it wrong: measure the belt tension against the maker's value.`) : `${alive.length} causes survive: ${alive.map(i => C[i]).join(', ')}.` + (best >= 0 ? `\nMost useful fact to settle next: ${Fx[best]}.` : '\nYour facts do not separate them. Look for a new one.');
  }
  draw();
};
/* Ch 9 */
function gammaf(x) { const g = 7, c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7]; x -= 1; let a = c[0]; for (let i = 1; i < 9; i++) a += c[i] / (x + i); const t = x + g + 0.5; return Math.sqrt(2 * PI) * Math.pow(t, x + 0.5) * Math.exp(-t) * a; }
function weibFit(a) { const t = a.slice().sort((p, q) => p - q), n = t.length, x = t.map(Math.log), y = t.map((_, i) => Math.log(-Math.log(1 - (i + 0.7) / (n + 0.4)))), mx = x.reduce((p, q) => p + q) / n, my = y.reduce((p, q) => p + q) / n, b = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0) / x.reduce((s, v) => s + (v - mx) * (v - mx), 0); return { b, e: Math.exp(mx - my / b), t, y, x }; }
W.weibull = el => {
  lab(el); const c = div(el, 'ctl'); c.innerHTML = '<label>Ages at failure, h <input type="text" style="max-width:420px;width:60vw" value="410, 560, 690, 800, 930, 1120"></label>';
  const inp = $('input', c), st = form(el, [{ k: 't', l: 'Mission time (h)', t: 'num', v: 500, min: 1 }], draw), k = div(el), g = div(el), out = div(el, 'out'); inp.oninput = draw;
  function draw() {
    const a = inp.value.split(/[\s,;]+/).map(Number).filter(v => v > 0); if (a.length < 3 || new Set(a).size < 2) { out.textContent = 'Enter at least three different ages.'; return; }
    const f = weibFit(a), R = Math.exp(-Math.pow(st.t / f.e, f.b)), x0 = f.t[0] * 0.5, x1 = f.t[f.t.length - 1] * 1.6, ln = v => f.b * (Math.log(v) - Math.log(f.e));
    kpis(k, [['Shape β', fmt(f.b, 2)], ['Characteristic life η', fmt(f.e, 0) + ' h'], ['B10 life', fmt(f.e * Math.pow(-Math.log(0.9), 1 / f.b), 0) + ' h'], ['Average life', fmt(f.e * gammaf(1 + 1 / f.b), 0) + ' h'], ['R(' + fmt(st.t, 0) + ' h)', fmt(R * 100, 1) + ' %']]);
    g.innerHTML = chart({ w: 760, h: 320, logx: 1, l: 64, x: [x0, x1], y: [-3.5, 1.5], ny: 5, xl: 'age at failure, h (log scale)', yl: 'ln(−ln(1 − F))', series: [{ p: [x0, x1].map(v => [v, ln(v)]), c: 'b' }], pts: f.t.map((v, i) => [v, f.y[i]]), labels: f.t.map((v, i) => [v, f.y[i], fmt(v, 0), 9, 14, 's']) });
    out.textContent = (f.b < 0.9 ? 'β below 1: trouble when new. Look at fitting, parts quality and start-up; early replacement would make it worse.' : f.b < 1.3 ? 'β near 1: random failures. Remove causes, monitor condition or add redundancy; replacing by age does not help.' : 'β above 1: wear-out. Replacement on time may pay; the next chapter calculates the best age.') + `\n${a.length} points give only a rough β` + (a.length < 10 ? ': treat it as a hint, not a measurement.' : '.');
  }
  draw();
  const s2 = form(div(el), [{ k: 'n', l: 'Machines installed', t: 'range', min: 1, max: 5, v: 2 }, { k: 'm', l: 'Needed to run', t: 'range', min: 1, max: 5, v: 1 }, { k: 'r', l: 'Reliability of each', t: 'range', min: 50, max: 99.5, s: 0.5, v: 90, u: '%' }, { k: 'q', l: 'Shared-cause failure', t: 'range', min: 0, max: 5, s: 0.1, v: 0.2, u: '%' }], d2), k2 = div(el), o2 = div(el, 'out');
  function d2() { const p = s2.r / 100; if (s2.m > s2.n) { k2.innerHTML = ''; o2.textContent = '⚠ More machines are needed than installed.'; return; } let R = 0, comb = (n, r) => { let v = 1; for (let i = 0; i < r; i++) v = v * (n - i) / (i + 1); return v; }; for (let i = s2.m; i <= s2.n; i++) R += comb(s2.n, i) * Math.pow(p, i) * Math.pow(1 - p, s2.n - i); const S = R * (1 - s2.q / 100), ind = 1 - R, tot = 1 - S; kpis(k2, [['If independent', fmt(R * 100, 2) + ' %'], ['With shared cause', fmt(S * 100, 2) + ' %', 'w'], ['Share of failures from the shared cause', tot > 0 ? fmt((tot - ind) / tot * 100, 0) + ' %' : '—']]); o2.textContent = tot > 0 && (tot - ind) / tot > 0.5 ? 'The shared cause now dominates. Another machine would hardly help; separate the supplies instead.' : 'Most failures still come from the machines themselves.'; }
  d2();
};
/* Ch 10 */
W.age = el => {
  lab(el); const st = form(el, [{ k: 'b', l: 'Shape β', t: 'range', min: 0.6, max: 6, s: 0.1, v: 3 }, { k: 'e', l: 'Characteristic life η (h)', t: 'num', v: 850, min: 1 }, { k: 'p', l: 'Planned change ₹', t: 'num', v: 4000, min: 0 }, { k: 'f', l: 'Failure ₹', t: 'num', v: 30000, min: 0 }, { k: 'w', l: 'Running hours per week', t: 'num', v: 120, min: 1 }], draw), k = div(el), g = div(el), out = div(el, 'out');
  function draw() {
    const N = 1500, Tm = st.e * 2.2, dt = Tm / N, R = t => Math.exp(-Math.pow(t / st.e, st.b)), P = []; let I = 0; for (let i = 1; i <= N; i++) { const t = i * dt; I += (R(t) + R(t - dt)) / 2 * dt; P.push([t, (st.p * R(t) + st.f * (1 - R(t))) / I]); }
    const rtf = st.f / (st.e * gammaf(1 + 1 / st.b)); let m = P.reduce((a, b) => b[1] < a[1] ? b : a); const pays = m[1] < rtf * 0.98 && m[0] < Tm * 0.95;
    kpis(k, [['Best age', pays ? fmt(m[0], 0) + ' h' : 'none'], ['In weeks', pays ? fmt(m[0] / st.w, 1) : '—'], ['Cost at best age', pays ? '₹ ' + fmt(m[1], 1) + ' / h' : '—'], ['Cost if never replaced in time', '₹ ' + fmt(rtf, 1) + ' / h', 'w'], ['Saving', pays ? fmt((1 - m[1] / rtf) * 100, 0) + ' %' : '0 %']]);
    g.innerHTML = chart({ w: 760, h: 320, x: [0, Tm], y: [0, rtf * 2], xl: 'planned replacement age, h', yl: 'cost, ₹ per hour', series: [{ p: P, c: 'b' }, { p: [[0, rtf], [Tm, rtf]], c: 'o', dash: 1 }], pts: pays ? [[m[0], m[1]]] : [], labels: [[Tm * 0.98, rtf, 'never replaced in time', 0, -8, 'ot', 'end']] });
    if (!pays) { out.textContent = st.b <= 1.05 ? 'With β at or below 1 there is no best age: a new part is no better than a used one.' : 'Early replacement saves less than 2 %. The failure costs too little compared with the planned change.'; return; }
    const near = P.filter(p => p[1] <= m[1] * 1.05); out.textContent = `Any age from ${fmt(near[0][0], 0)} to ${fmt(near[near.length - 1][0], 0)} h costs within 5 % of the minimum. Choose the one that fits your calendar.`;
  }
  draw();
};
/* Ch 11 */
W.spec = el => {
  lab(el); const Fa = { unb: 'Unbalance', mis: 'Misalignment', loo: 'Looseness', out: 'Outer-ring fault', inn: 'Inner-ring fault' }; let my = null;
  const st = form(el, [{ k: 'f', l: 'Fault', t: 'sel', o: Object.entries(Fa).concat([['mys', '? Mystery machine']]), v: 'out' }, { k: 'n', l: 'Speed (rpm)', t: 'range', min: 600, max: 3000, s: 20, v: 1480 }, { k: 's', l: 'Severity', t: 'range', min: 1, max: 5, v: 3 }], ch => { if (ch === 'f' && st.f === 'mys') pick(); draw(); }), g = div(el), ask = div(el, 'ctl'), out = div(el, 'out');
  function pick() { const k = Object.keys(Fa); let n; do { n = k[Math.floor(Math.random() * k.length)]; } while (n === my); my = n; }
  function draw() {
    const mys = st.f === 'mys', f = mys ? my : st.f, fr = st.n / 60, x = 7.94 / 39.04, O = 4.5 * fr * (1 - x), I = 4.5 * fr * (1 + x), s = st.s / 3, L = [], ad = (q, a) => L.push([q, a]); ad(fr, 0.5); ad(2 * fr, 0.18);
    if (f === 'unb') ad(fr, 3.2 * s); if (f === 'mis') { ad(fr, 1.5 * s); ad(2 * fr, 2.3 * s); ad(3 * fr, 0.6 * s); } if (f === 'loo') for (let i = 1; i <= 9; i++) ad(i * fr, 1.9 * s / Math.pow(i, 0.55)); if (f === 'out') for (let i = 1; i <= 4; i++) ad(i * O, 1.7 * s / Math.pow(i, 0.7)); if (f === 'inn') for (let i = 1; i <= 3; i++) { const a = 1.5 * s / Math.pow(i, 0.7); ad(i * I, a); ad(i * I - fr, a * 0.5); ad(i * I + fr, a * 0.5); }
    const M = {}; L.forEach(l => { const q = l[0].toFixed(2); M[q] = Math.hypot(M[q] || 0, l[1]); }); const mx = fr * 17, ym = Math.max(2, ...Object.values(M)) * 1.2, r = rng(st.n), S = [[0, 0.04]]; for (let i = 1; i < 240; i++) S.push([i * mx / 240, 0.03 + 0.05 * r()]);
    g.innerHTML = chart({ w: 860, h: 320, x: [0, mx], y: [0, ym], nx: 8, xl: 'frequency, Hz', yl: 'velocity, mm/s', series: [{ p: S, c: 'd' }], extra: (X, Y) => Object.entries(M).map(([q, a]) => `<line class="b" x1="${X(+q)}" x2="${X(+q)}" y1="${Y(0)}" y2="${Y(a)}"/>`).join('') + `<line class="o dash" style="stroke-width:1.5" x1="${X(O)}" x2="${X(O)}" y1="${Y(0)}" y2="${Y(ym)}"/><line class="o dash" style="stroke-width:1.5" x1="${X(I)}" x2="${X(I)}" y1="${Y(0)}" y2="${Y(ym)}"/>`, labels: [[fr, ym, '1×', 3, 12], [O, ym, 'BPFO', 4, 12, 'ot'], [I, ym, 'BPFI', 4, 12, 'ot']] });
    ask.innerHTML = mys ? 'Name the fault: ' + Object.entries(Fa).map(([k, v]) => `<button type="button" data-k="${k}">${v}</button>`).join(' ') + ' <button type="button" data-k="new">Another machine</button>' : '';
    out.textContent = (mys ? 'Compare the solid lines with 1×, its multiples and the dashed markers.\n' : { unb: 'One tall line at 1×.', mis: 'Lines at 1× and 2×; on a real machine check the axial direction too.', loo: 'A long row of whole multiples of 1×.', out: 'A family at BPFO and its multiples, which are not whole multiples of 1×.', inn: 'BPFI lines with sidebands one shaft speed apart, because the pit moves in and out of the load once per turn.' }[f] + '\n') + `Bearing 6205: 1× = ${fmt(fr, 1)} Hz · BPFO = ${fmt(O, 1)} Hz · BPFI = ${fmt(I, 1)} Hz`;
  }
  ask.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k === 'new') { pick(); draw(); return; } const ok = b.dataset.k === my; b.classList.add('on'); out.textContent = ok ? '✓ Yes: ' + Fa[my] + '.' : '✗ Not ' + Fa[b.dataset.k] + '. Look at the spacing of the lines once more.'; };
  draw();
};
/* Ch 12 */
W.spares = el => {
  lab(el); const st = form(el, [{ k: 'd', l: 'Demands per year', t: 'num', v: 4, min: 0 }, { k: 'l', l: 'Lead time (days)', t: 'num', v: 60, min: 0 }, { k: 'c', l: 'Price of one ₹', t: 'num', v: 45000, min: 0 }, { k: 'h', l: 'Holding cost per year', t: 'range', min: 5, max: 40, v: 20, u: '%' }, { k: 's', l: 'Cost of one unmet demand ₹', t: 'num', v: 150000, min: 0 }], draw), t = div(el, 'tw'), out = div(el, 'out');
  function draw() {
    const m = st.d * st.l / 365, top = Math.min(40, Math.max(5, Math.ceil(m + 4 * Math.sqrt(m) + 2))); let p = Math.exp(-m), c = 0; const rows = [];
    for (let s = 0; s <= top; s++) { c += p; rows.push([s, c, st.c * st.h / 100 * s, st.d * (1 - (c - p)) * st.s]); p = p * m / (s + 1); }
    const best = rows.reduce((a, b) => b[2] + b[3] < a[2] + a[3] ? b : a), show = rows.filter(r => r[0] <= Math.max(5, best[0] + 2));
    t.innerHTML = `<table><tr><th>On the shelf</th><th>All demands met during a lead time</th><th>Holding, ₹ / year</th><th>Expected shortage, ₹ / year</th><th>Total, ₹ / year</th></tr>${show.map(r => `<tr${r === best ? ' style="background:var(--hi);font-weight:700"' : ''}><td>${r[0]}${r === best ? ' ◀ lowest' : ''}</td><td>${fmt(Math.min(r[1], 1) * 100, 1)} %</td><td>${fmt(r[2], 0)}</td><td>${fmt(r[3], 0)}</td><td>${fmt(r[2] + r[3], 0)}</td></tr>`).join('')}</table>`;
    out.textContent = `Average demand during one lead time: ${fmt(m, 2)}.\nLowest yearly cost at ${best[0]} on the shelf. Model: random demand, one new part ordered for every part used. A demand counts as unmet when the shelf is empty at that moment.`;
  }
  draw();
};
/* Ch 13 */
W.plan = el => {
  lab(el); const c = div(el, 'ctl'); c.innerHTML = '<label>Machine <input type="text" value="PR-1 press" style="max-width:200px"></label><label>Team leader <input type="text" value="" placeholder="name" style="max-width:200px"></label>';
  const [a, b] = $$('input', c), st = form(el, [{ k: 'h', l: 'Breakdown hours last quarter', t: 'num', v: 96, min: 0 }, { k: 'n', l: 'Number of breakdowns', t: 'num', v: 24, min: 0 }, { k: 'v', l: 'Value of one hour ₹', t: 'num', v: 9000, min: 0 }, { k: 'r', l: 'Target reduction', t: 'range', min: 5, max: 70, v: 30, u: '%' }, { k: 'k', l: 'Budget ₹', t: 'num', v: 190000, min: 0 }], draw), k = div(el), pre = codeBox(el); a.oninput = b.oninput = draw;
  function draw() {
    const gain = st.h * st.r / 100 * st.v, tgt = st.n * (1 - st.r / 100), sd = Math.sqrt(st.n + tgt), z = sd ? (st.n - tgt) / sd : 0, D = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }); };
    kpis(k, [['Loss last quarter', rs(st.h * st.v), 'w'], ['Value of the target', rs(gain)], ['Gain less budget', rs(gain - st.k), gain < st.k ? 'w' : ''], ['Target breakdowns', fmt(tgt, 1)]]);
    pre.textContent = `90-DAY CARE PLAN      Machine: ${a.value}      Leader: ${b.value || '________'}\nBaseline : ${fmt(st.n, 0)} breakdowns, ${fmt(st.h, 1)} h, ${rs(st.h * st.v)} lost in one quarter\nTarget   : ${st.r} % fewer breakdown hours, worth ${rs(gain)}; budget ${rs(st.k)}\n\nDays  1-10  by ${D(10)}   Baseline page and isolation sheet agreed\nDays  8-25  by ${D(25)}   First cleaning, tags, match marks, banded gauges\nDays 20-45  by ${D(45)}   Dirt sources closed, basic care standard in use\nDays 30-60  by ${D(60)}   Evidence tables for the two largest losses\nDays 40-75  by ${D(75)}   Schedule reviewed by failure mode, job kits ready\nDays 60-85  by ${D(85)}   Condition readings and alert levels on key bearings\nDays 80-90  by ${D(90)}   Compare with baseline, decide on the next machine\n\nHow sure could we be? A fall from ${fmt(st.n, 0)} to ${fmt(tgt, 1)} breakdowns is ${fmt(z, 1)} times\nthe chance scatter. ${z < 2 ? 'That is not conclusive in one quarter: keep measuring.' : 'That would be hard to explain by chance alone.'}`;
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

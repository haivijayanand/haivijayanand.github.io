/*
TOOL:    diploma-mech/assets/dm1.js — Semester I labs, part 1, of the Diploma Mechanical Course: English, mathematics and physics (loaded after dm.js on the lessons that need it)
FAMILY:  diploma-mech
VERSION: 1.0.0
DATE:    2026-12-16
CHAT:    Diploma mechanical syllabus summary and GitHub course
CHANGES: 1.0.0 - first version (dm1b.js holds chemistry, graphics and the practicals)
STATUS:  working
*/
(function () {
'use strict';
const W = SW.W, { $, $$, fmt, div, lab, setup, R, Nn, Sel, svg, line, rect, text, circ, vec, chart, lin, show, animCtl, rad, deg, pts } = SW.lib, PI = Math.PI;
const seg = (k, v, o) => ({ k, t: 'seg', v, o }), chk = (k, l, v) => ({ k, t: 'chk', l, v: !!v });
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const DAY = +document.body.dataset.day || 0;

/* F1 tense builder */
W.tense = el => {
  const V = { play: ['play', 'plays', 'played', 'played', 'playing', 'football', 'is', 'was'], drill: ['drill', 'drills', 'drilled', 'drilled', 'drilling', 'the plate', 'is', 'was'], write: ['write', 'writes', 'wrote', 'written', 'writing', 'the report', 'is', 'was'], check: ['check', 'checks', 'checked', 'checked', 'checking', 'the gauges', 'are', 'were'], build: ['build', 'builds', 'built', 'built', 'building', 'a model', 'is', 'was'] };
  const S = { 'The boys': [1, 'them', 'the boys'], He: [0, 'him', 'he'], I: [2, 'me', 'I'], We: [1, 'us', 'we'], Meena: [0, 'Meena', 'Meena'] };
  const T = [['0', 'Simple present'], ['1', 'Present continuous'], ['2', 'Present perfect'], ['3', 'Simple past'], ['4', 'Past continuous'], ['5', 'Past perfect'], ['6', 'Simple future'], ['7', 'Future continuous']];
  setup(el, [Sel('s', 'Subject', 'He', Object.keys(S)), Sel('v', 'Verb', 'drill', Object.keys(V)), Sel('t', 'Tense', '3', T)], (s, box, out) => {
    const q = V[s.v], p = S[s.s], n = p[0], t = +s.t, be = n === 0 ? 'is' : n === 2 ? 'am' : 'are', ws = n === 1 ? 'were' : 'was', hv = n === 0 ? 'has' : 'have', o = q[5], ob = o[0].toUpperCase() + o.slice(1), pl = q[6] === 'are';
    const aux = [n === 0 ? 'does' : 'do', be, hv, 'did', ws, 'had', 'will', 'will be'][t], mv = [q[0], q[4], q[3], q[0], q[4], q[3], q[0], q[4]][t];
    const pos = t === 0 ? (n === 0 ? q[1] : q[0]) : t === 3 ? q[2] : `${aux} ${mv}`, a1 = aux.split(' ')[0], a2 = aux.split(' ')[1];
    const neg = `${s.s} ${a1} not ${a2 ? a2 + ' ' : ''}${mv} ${o}.`, yn = `${a1[0].toUpperCase() + a1.slice(1)} ${p[2]} ${a2 ? a2 + ' ' : ''}${mv} ${o}?`, wh = `What ${a1} ${p[2]} ${a2 ? a2 + ' ' : ''}${mv}?`;
    const pa = [`${q[6]} ${q[3]}`, `${q[6]} being ${q[3]}`, `${pl ? 'have' : 'has'} been ${q[3]}`, `${q[7]} ${q[3]}`, `${q[7]} being ${q[3]}`, `had been ${q[3]}`, `will be ${q[3]}`, null][t];
    const k = 460 / 8, x = [4, 3.6, 3, 1.6, 1.3, .7, 6, 6.2][t] * k + 10;
    let g = line(20, 70, 445, 70) + vec(440, 70, 450, 70, 'k') + text(240, 100, 'NOW', 'bt') + line(240, 58, 240, 82, 'b') + text(60, 100, 'past', 's') + text(410, 100, 'future', 's');
    if ([1, 4, 7].includes(t)) g += rect([0, 205, 0, 0, 85, 0, 0, 340][t], 56, 70, 28, 'fo') + text([0, 240, 0, 0, 120, 0, 0, 375][t], 46, 'going on', 'ot');
    else if (t === 0) g += [60, 120, 180, 240, 300, 360, 420].map(i => circ(i, 70, 6, 'fa')).join('') + text(240, 46, 'again and again', 'ot');
    else if (t === 2) g += circ(160, 70, 7, 'fa') + vec(168, 52, 232, 52, 'o') + text(160, 42, 'done, matters now', 'ot');
    else if (t === 5) g += circ(80, 70, 7, 'fa') + circ(160, 70, 7, 'fp') + text(80, 46, 'first action', 'ot') + text(180, 46, 'second', 'bt');
    else g += circ(t === 3 ? 120 : 360, 70, 7, 'fa') + text(t === 3 ? 120 : 360, 46, t === 3 ? 'finished' : 'will happen', 'ot');
    box.innerHTML = svg(460, 120, g) + `<p style="font-size:20px;margin:12px 0 0"><b>${s.s} ${pos} ${o}.</b></p>`;
    out.textContent = `Statement  ${s.s} ${pos} ${o}.\nNegative   ${neg}\nYes/No     ${yn}\nWh-        ${wh}\nPassive    ${pa ? `${ob} ${pa} by ${p[1]}.` : 'not normally used in this tense'}\n\nVerb forms: ${q[0]} – ${q[2]} – ${q[3]} – ${q[4]}\n\nNote: do, does and did take the base verb.`;
  });
};

/* F2 vocabulary cards and test */
W.vocab = el => {
  const D = {
    'Idioms': [['once in a blue moon', 'very rarely'], ['at the eleventh hour', 'at the last moment'], ['a piece of cake', 'very easy'], ['beat about the bush', 'avoid the main point'], ['burn the midnight oil', 'work late at night'], ['cut corners', 'do a job badly to save time'], ['under the weather', 'slightly ill'], ['hit the nail on the head', 'say exactly the right thing']],
    'Phrasal verbs': [['call off', 'cancel'], ['put off', 'postpone'], ['look into', 'investigate'], ['carry out', 'perform'], ['go through', 'examine'], ['turn down', 'refuse'], ['run out of', 'have none left'], ['set up', 'establish']],
    'One word': [['siesta', 'rest in the early afternoon'], ['posterity', 'future generations'], ['polyglot', 'one who knows many languages'], ['illegible', 'that cannot be read'], ['potable', 'fit to drink'], ['fragile', 'easily broken'], ['annual', 'happening once a year'], ['mishap', 'an undesirable event']],
    'Homophones': [['brake', 'stops a vehicle'], ['break', 'to damage'], ['stationary', 'not moving'], ['stationery', 'paper and pens'], ['principal', 'head of a college'], ['principle', 'a rule or law'], ['piece', 'a part'], ['peace', 'freedom from war']],
    'Collocations': [['heavy', 'rain'], ['fast', 'food'], ['make', 'a difference'], ['break', 'a record'], ['catch', 'a cold'], ['pay', 'attention'], ['brand', 'ambassador'], ['keep', 'a promise']]
  };
  lab(el); const c = div(el, 'ctl'), g = div(el), o = div(el, 'out'); let k = Object.keys(D)[0], sel = null, ok = 0, tries = 0, left = [], right = [];
  const sh = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(x => x[1]);
  c.innerHTML = Object.keys(D).map(x => `<button type="button" data-k="${x}">${x}</button>`).join(' ') + ' <button type="button" data-n="1">↻ Shuffle</button>';
  const start = () => { left = sh(D[k].map((_, i) => i)); right = sh(D[k].map((_, i) => i)); sel = null; ok = tries = 0; draw(''); };
  const done = new Set(); function draw(m) { $$('button[data-k]', c).forEach(b => b.classList.toggle('on', b.dataset.k === k)); const col = (a, s) => a.map(i => `<button type="button" data-${s}="${i}" style="display:block;width:100%;margin:4px 0;text-align:left;${done.has(i) ? 'opacity:.45' : ''}" class="${s === 'l' && sel === i ? 'on' : ''}">${done.has(i) ? '✓ ' : ''}${D[k][i][s === 'l' ? 0 : 1]}</button>`).join(''); g.innerHTML = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px"><div>${col(left, 'l')}</div><div>${col(right, 'r')}</div></div>`; o.textContent = (m ? m + '\n' : '') + (ok === D[k].length ? `All matched with ${tries} tries. ${tries === ok ? 'Perfect!' : 'Shuffle and try for fewer.'}\nNow write one sentence with each.` : `Click a word on the left, then its partner on the right.  Matched ${ok} of ${D[k].length}, tries ${tries}`); }
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.k) { k = d.k; done.clear(); start(); } else if (d.n) { done.clear(); start(); } else if (d.l !== undefined) { if (!done.has(+d.l)) { sel = +d.l; draw(''); } } else if (d.r !== undefined && sel !== null && !done.has(+d.r)) { tries++; if (+d.r === sel) { done.add(sel); ok++; const m = `✓ ${D[k][sel][0]} — ${D[k][sel][1]}`; sel = null; draw(m); } else draw(`✗ Not that one. Try again for "${D[k][sel][0]}".`); } });
  start();
};

/* F3 letter builder */
W.letter = el => {
  lab(el); const T = { leave: ['Leave application', ['I am unable to attend classes', 'fever', 'Kindly grant me leave for the period mentioned.'], 'Request for leave from {a} to {b}'], bona: ['Bonafide certificate', ['I need a bonafide certificate', 'to open a savings bank account', 'I request you to issue the certificate at the earliest.'], 'Request for a bonafide certificate'], tc: ['Transfer certificate', ['I have completed my course and need my transfer certificate', 'to join higher studies', 'I have no dues in the college. I request you to issue the certificate.'], 'Request for transfer certificate'] };
  const c = div(el, 'ctl'), o = div(el, 'out'); let k = 'leave';
  c.innerHTML = Object.keys(T).map(x => `<button type="button" data-k="${x}">${T[x][0]}</button>`).join(' ') + ['Name', 'Reason or purpose', 'From', 'To'].map((l, i) => `<label>${l} <input type="text" data-i="${i}" style="max-width:190px"></label>`).join('') + '<label>Addressed to <select><option>The Head of the Department</option><option>The Principal</option><option>The Class Tutor</option></select></label>';
  const I = $$('input', c), sl = $('select', c), set = () => { I[0].value = I[0].value || 'S. Ravi'; I[1].value = T[k][1][1]; I[2].value = '12 August 2026'; I[3].value = '14 August 2026'; [2, 3].forEach(i => I[i].parentElement.style.display = k === 'leave' ? '' : 'none'); };
  const go = () => {
    $$('button', c).forEach(b => b.classList.toggle('on', b.dataset.k === k)); const [n, r, a, b] = I.map(x => x.value.trim()), t = T[k], miss = [];
    if (!n) miss.push('your name'); if (!r) miss.push('the reason or purpose'); if (k === 'leave' && (!a || !b)) miss.push('both dates');
    o.textContent = `From\n    ${n || '________'},\n    I Year, Diploma in Mechanical Engineering,\n    Register No. ________,\n    ABC Polytechnic College, Chennai.\n\nDate: ${k === 'leave' && a ? a : '________'}\n\nTo\n    ${sl.value},\n    ABC Polytechnic College, Chennai.\n\nRespected Sir/Madam,\n\n    Subject: ${t[2].replace('{a}', a || '____').replace('{b}', b || '____')}\n\n    I am studying in the first year of the Diploma in Mechanical Engineering.\n${k === 'leave' ? `I am unable to attend classes from ${a || '____'} to ${b || '____'} because of ${r || '____'}.` : `${t[1][0]} ${r || '____'}.`}\n${t[1][2]}\n\n    Thanking you,\n\n                                        Yours faithfully,\n                                        ${n || '________'}\n\n${miss.length ? '⚠ Still missing: ' + miss.join(', ') : '✓ It has address, date, subject, request, reason' + (k === 'leave' ? ', dates' : '') + ' and close.'}`;
  };
  c.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { k = b.dataset.k; set(); go(); } }); c.addEventListener('input', go); c.addEventListener('change', go); set(); go();
};

/* F4 numbers to pie or bar chart */
W.chartmaker = el => {
  lab(el); const c = div(el, 'ctl'); c.innerHTML = '<label style="flex:1 1 100%">Type "name number" pairs, separated by commas <input type="text" style="max-width:none;flex:1 1 300px;width:100%" value="Bus 60, Cycle 30, Train 18, Foot 12"></label><button type="button" data-m="p" class="on">Pie chart</button><button type="button" data-m="b">Bar chart</button>';
  const row = div(el, 'row'), box = div(row), o = div(row, 'out'); let m = 'p';
  const go = () => {
    const a = $('input', c).value.split(',').map(x => x.trim().match(/^(.*?)[\s:=]+([\d.]+)\s*%?$/)).filter(Boolean).map(x => [x[1].trim() || '?', +x[2]]).filter(x => x[1] > 0).slice(0, 8), T = a.reduce((s, x) => s + x[1], 0);
    if (!a.length) { box.innerHTML = '<p>Type at least one name and number, for example: Bus 60, Cycle 30</p>'; o.textContent = 'Waiting for data.'; return; }
    const cl = ['fb', 'fo', 'fg', 'fh']; let g = '', t = -PI / 2;
    if (m === 'p') { a.forEach((x, i) => { const d = x[1] / T * 2 * PI, e = t + d, L = d > PI ? 1 : 0, P = q => `${(230 + 110 * Math.cos(q)).toFixed(1)} ${(145 + 110 * Math.sin(q)).toFixed(1)}`, h = t + d / 2; g += a.length === 1 ? `<circle class="fb" cx="230" cy="145" r="110"/>` : `<path class="${cl[i % 4]}" d="M230 145 L${P(t)} A110 110 0 ${L} 1 ${P(e)} Z"/>`; const c1 = Math.cos(h); g += text(230 + 126 * c1, 149 + 126 * Math.sin(h), esc(x[0]) + ' ' + fmt(x[1] / T * 100, 1) + '%', '', Math.abs(c1) < .25 ? 'middle' : c1 > 0 ? 'start' : 'end'); t = e; }); }
    else { const M = Math.max(...a.map(x => x[1])), w = 400 / a.length; a.forEach((x, i) => { const h = 190 * x[1] / M; g += rect(45 + i * w, 235 - h, w * .7, h, cl[i % 4]) + text(45 + i * w + w * .35, 228 - h, fmt(x[1]), 'bt') + text(45 + i * w + w * .35, 254, esc(x[0]), ''); }); g += line(35, 235, 450, 235); }
    box.innerHTML = svg(460, 285, g); const big = a.slice().sort((p, q) => q[1] - p[1]);
    o.textContent = a.map(x => `${x[0].padEnd(10)} ${String(fmt(x[1])).padStart(7)}  ${fmt(x[1] / T * 100, 1).padStart(5)} %  ${fmt(x[1] / T * 360, 1).padStart(6)}°`).join('\n') + `\n${'Total'.padEnd(10)} ${String(fmt(T)).padStart(7)}  100 %  360°\n\nLargest: ${big[0][0]}. ${big.length > 1 ? `Smallest: ${big[big.length - 1][0]}.` : ''}\n${m === 'p' ? 'A pie chart is right only when the items\nare parts of one whole.' : 'In a bar chart start the scale at zero,\nor the differences look too big.'}`;
  };
  c.addEventListener('input', go); c.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { m = b.dataset.m; $$('button', c).forEach(x => x.classList.toggle('on', x === b)); go(); } }); go();
};

/* F5, F33 fifty word answer checker: idea = list of accepted words */
W.answer50 = el => {
  const A = DAY > 125 ? [
    ['List the things the child sees on the way to the fair.', [['toy'], ['mustard', 'field'], ['dragon'], ['insect', 'worm'], ['sweet', 'balloon', 'garland'], ['snake', 'roundabout']]],
    ['Explain the theme of The Lost Child.', [['anand'], ['parent', 'mother', 'father'], ['refuse', 'reject'], ['love', 'security'], ['lost']]],
    ["Appreciate Dr Kalam's vision for India.", [['kalam'], ['freedom'], ['develop'], ['strength', 'strong'], ['citizen', 'responsib', 'each']]],
    ['Bring out the theme of The Flower.', [['tennyson'], ['weed'], ['thie', 'steal', 'stole'], ['seed'], ['praise'], ['idea', 'opinion', 'critic']]]] : [
    ['How does Milton conclude that those who stand and wait also serve?', [['milton'], ['blind'], ['talent'], ['patience'], ['god'], ['wait']]],
    ['Explain the irony in A Snake in the Grass.', [['narayan'], ['dasa'], ['pot'], ['hero', 'brave', 'praise'], ['cobra', 'snake']]],
    ['What fears does Keats list?', [['keats'], ['die', 'death'], ['write', 'writing', 'pen'], ['night', 'star', 'nature'], ['love'], ['fame']]],
    ["Give Bacon's advice to parents.", [['bacon'], ['equal'], ['money', 'allowance'], ['career'], ['habit', 'custom'], ['brother', 'rival']]]];
  lab(el); const c = div(el, 'ctl'); c.innerHTML = `<label>Question <select style="max-width:min(520px,62vw)">${A.map((a, i) => `<option value="${i}">${a[0]}</option>`).join('')}</select></label>`;
  const t = document.createElement('textarea'); t.rows = 6; t.placeholder = 'Type your answer here, in about 50 words'; t.style.cssText = 'width:100%;font:16px Inter,sans-serif;padding:8px;border:1px solid var(--rule);border-radius:8px;background:var(--card);color:var(--ink);box-sizing:border-box'; t.setAttribute('aria-label', 'Your answer'); el.appendChild(t);
  const o = div(el, 'out'), go = () => { const a = A[+$('select', c).value], x = t.value.toLowerCase(), n = (x.match(/[a-z0-9'’]+/g) || []).length, hit = a[1].map(k => k.some(w => x.includes(w))), h = hit.filter(Boolean).length; o.textContent = `Words: ${n}   ${n === 0 ? '' : n < 40 ? 'Too short: add one more exact point.' : n <= 65 ? '✓ Good length.' : 'Longer than needed: cut repeated words.'}\nKey ideas found: ${h} of ${a[1].length}\n${a[1].map((k, i) => `${hit[i] ? '✓' : '·'} ${hit[i] ? k.find(w => x.includes(w)) : 'one idea still missing'}`).join('\n')}\n\nThis only looks for key words. It cannot judge\ngrammar or sense; ask your teacher to read it.`; };
  t.oninput = go; $('select', c).onchange = () => { t.value = ''; go(); }; go();
};

/* F6 matrices */
W.matrix = el => {
  lab(el); const c = div(el, 'ctl'), g = div(el), row = div(el, 'row'), o = div(row, 'out'), o2 = div(row, 'out');
  c.innerHTML = '<button type="button" data-e="0">Example 1</button> <button type="button" data-e="1">Example 2</button> <button type="button" data-e="2">Singular</button>';
  const E = [[1, 1, 1, 6, 2, -1, 1, 3, 1, 2, -1, 2], [2, 1, 3, 13, 1, 0, 2, 7, 4, 1, 5, 21], [1, 2, 3, 4, 2, 4, 6, 8, 1, 1, 1, 2]];
  g.style.marginBottom = '10px'; g.innerHTML = '<p class="hint" style="margin:0 0 6px">Coefficients a, b, c and constant d of three equations</p><div style="display:grid;grid-template-columns:repeat(3,70px) 24px 70px;gap:6px;align-items:center">' + [0, 1, 2].map(i => [0, 1, 2].map(j => `<input type="number" step="any" aria-label="row ${i + 1} column ${j + 1}">`).join('') + '<b style="text-align:center">=</b><input type="number" step="any" aria-label="constant ' + (i + 1) + '">').join('') + '</div>';
  const I = $$('input', g); I.forEach(i => i.style.width = '100%');
  const d3 = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]), f = x => fmt(Math.abs(x) < 1e-9 ? 0 : x, 3).replace('-', '−'), mt = m => m.map(r => '[' + r.map(x => f(x).padStart(7)).join('') + ' ]').join('\n');
  const go = () => {
    const v = I.map(i => parseFloat(i.value) || 0), A = [0, 1, 2].map(i => v.slice(4 * i, 4 * i + 3)), d = [3, 7, 11].map(i => v[i]), D = d3(A), mn = (i, j) => { const q = A.filter((_, a) => a !== i).map(r => r.filter((_, b) => b !== j)); return q[0][0] * q[1][1] - q[0][1] * q[1][0]; }, co = [0, 1, 2].map(i => [0, 1, 2].map(j => ((i + j) % 2 ? -1 : 1) * mn(i, j))), adj = [0, 1, 2].map(i => [0, 1, 2].map(j => co[j][i]));
    const sg = Math.abs(D) < 1e-9, rk = !sg ? 3 : co.flat().some(x => Math.abs(x) > 1e-9) ? 2 : A.flat().some(x => x) ? 1 : 0;
    o.textContent = `|A| = ${f(D)}   ${sg ? 'singular' : 'non-singular'}\nRank = ${rk}\n\nCofactor matrix\n${mt(co)}\n\nAdjoint (its transpose)\n${mt(adj)}\n\n${sg ? 'No inverse: the determinant is zero.' : `Inverse = adj A/|A|\n${mt(adj.map(r => r.map(x => x / D)))}`}`;
    const X = [0, 1, 2].map(k => d3(A.map((r, i) => r.map((x, j) => j === k ? d[i] : x))));
    o2.textContent = `CRAMER'S RULE\nΔ  = ${f(D)}\nΔx = ${f(X[0])}\nΔy = ${f(X[1])}\nΔz = ${f(X[2])}\n\n${sg ? (X.every(x => Math.abs(x) < 1e-9) ? 'Δ = 0 and all the others are 0:\nthere is no single answer. The equations\ndepend on each other or do not agree.' : 'Δ = 0 but another is not:\nthe equations have no solution.') : `x = Δx/Δ = ${f(X[0] / D)}\ny = Δy/Δ = ${f(X[1] / D)}\nz = Δz/Δ = ${f(X[2] / D)}\n\nCheck in equation 1:\n${A[0].map((a, i) => `${f(a)}×(${f(X[i] / D)})`).join(' + ')}\n = ${f(A[0].reduce((s, a, i) => s + a * X[i] / D, 0))}`}`;
  };
  const set = k => { E[k].forEach((x, i) => I[i].value = x); go(); }; c.onclick = e => { const b = e.target.closest('button'); if (b) set(+b.dataset.e); }; g.oninput = go; set(0);
};

/* F7 complex numbers */
W.argand = el => setup(el, [seg('m', 'z', [['z', 'Power of z'], ['r', 'Roots of ±1']]), R('a', 'a (real)', -1, -4, 4, '', 0.5), R('b', 'b (imaginary)', 1.5, -4, 4, '', 0.5), R('n', 'n', 3, 1, 7, ''), seg('s', '1', [['1', 'xⁿ = 1'], ['-1', 'xⁿ = −1']])], (s, box, out) => {
  show(s, { a: 'z', b: 'z', s: 'r' }, s.m); const ax = line(20, 180, 440, 180, 'd') + line(230, 10, 230, 350, 'd') + text(432, 172, 'real', 's', 'end') + text(238, 20, 'imaginary', 's', 'start'), f = x => fmt(Math.abs(x) < 1e-9 ? 0 : x, 3).replace('-', '−');
  if (s.m === 'r') {
    const o = s.s === '1' ? 0 : PI / s.n, z = [...Array(s.n)].map((_, k) => o + 2 * PI * k / s.n); let g = ax + circ(230, 180, 130, 'd');
    if (s.n > 2) g += `<polygon class="fb" points="${pts(z.map(t => [230 + 130 * Math.cos(t), 180 - 130 * Math.sin(t)]))}"/>`;
    z.forEach((t, k) => g += vec(230, 180, 230 + 130 * Math.cos(t), 180 - 130 * Math.sin(t), 'o') + text(230 + 152 * Math.cos(t), 185 - 152 * Math.sin(t), 'k=' + k, 'ot'));
    box.innerHTML = svg(460, 360, g); out.textContent = `x^${s.n} = ${s.s === '1' ? '1' : '−1'}\n\nx = cos θ + i sin θ\nθ = ${s.s === '1' ? `2kπ/${s.n}` : `(2k + 1)π/${s.n}`}\n\n${z.map((t, k) => `k=${k}: ${fmt(deg(t), 1).padStart(6)}°  ${f(Math.cos(t))} ${Math.sin(t) < -1e-9 ? '−' : '+'} ${f(Math.abs(Math.sin(t)))}i`).join('\n')}\n\n${s.n} roots, ${fmt(360 / s.n, 1)}° apart on a circle\nof radius 1.${s.n > 1 ? ' Their sum is 0.' : ''}`; return;
  }
  const r = Math.hypot(s.a, s.b), t = Math.atan2(s.b, s.a), rn = Math.pow(r, s.n), k = Math.min(40, 165 / Math.max(r, .1)), L = Math.min(165, rn * k), cut = rn * k > 165, q = r < 1e-9 ? 'at the origin' : s.b === 0 || s.a === 0 ? 'on an axis' : s.a > 0 ? (s.b > 0 ? 'quadrant I' : 'quadrant IV') : s.b > 0 ? 'quadrant II' : 'quadrant III';
  box.innerHTML = svg(460, 360, ax + (r > 0 ? vec(230, 180, 230 + s.a * k, 180 - s.b * k, 'b') + text(230 + s.a * k * 1.12, 180 - s.b * k * 1.12, 'z', 'bt') + vec(230, 180, 230 + s.a * k, 180 + s.b * k, 'd') + text(230 + s.a * k * 1.12, 184 + s.b * k * 1.12, 'z̄', 's') + vec(230, 180, 230 + L * Math.cos(t * s.n), 180 - L * Math.sin(t * s.n), 'o') + text(230 + (L + 12) * Math.cos(t * s.n), 184 - (L + 12) * Math.sin(t * s.n), 'zⁿ', 'ot') : ''));
  const im = x => `${x < -1e-9 ? '−' : '+'} ${f(Math.abs(x))}i`;
  out.textContent = r < 1e-9 ? 'z = 0 has modulus 0 and no amplitude.' : `z  = ${f(s.a)} ${im(s.b)}   (${q})\nz̄  = ${f(s.a)} ${im(-s.b)}\nz·z̄ = a² + b² = ${f(r * r)}\n\nModulus   r = ${f(r)}\nAmplitude θ = ${fmt(deg(t), 2)}°\nPolar: ${f(r)}(cos ${fmt(deg(t), 1)}° + i sin ${fmt(deg(t), 1)}°)\n\nDE MOIVRE, n = ${s.n}\nzⁿ = rⁿ(cos nθ + i sin nθ)\nrⁿ = ${f(rn)},  nθ = ${fmt(deg(t) * s.n, 1)}°\nzⁿ = ${f(rn * Math.cos(s.n * t))} ${im(rn * Math.sin(s.n * t))}${cut ? '\n(arrow for zⁿ shortened to fit)' : ''}`;
});

/* F8 trigonometric identities checked with numbers */
W.trig1 = el => setup(el, [R('A', 'A', 45, 0, 180, '°', 5), R('B', 'B', 30, 0, 180, '°', 5)], (s, box, out) => {
  const a = rad(s.A), b = rad(s.B), S = Math.sin, C = Math.cos, T = Math.tan, f = x => fmt(Math.abs(x) < 1e-9 ? 0 : x, 4).replace('-', '−'), tn = x => Math.abs(C(x)) < 1e-9 ? 'not defined' : f(T(x)); let g = circ(230, 170, 130, 'd') + line(70, 170, 390, 170, 'cl') + line(230, 20, 230, 320, 'cl');
  const P = (t, r) => [230 + r * C(t), 170 - r * S(t)], arm = (t, c, l) => { const p = P(t, 130), q = P(t, 148); g += vec(230, 170, p[0], p[1], c) + text(q[0], q[1] + 4, l, c === 'o' ? 'ot' : 'bt'); };
  arm(a, 'b', 'A'); arm(a + b, 'o', 'A+B'); const p = P(a + b, 130); g += line(p[0], p[1], p[0], 170, 'o') + line(230, 170, p[0], 170, 'o');
  box.innerHTML = svg(460, 340, g + text(230, 336, 'orange upright = sin(A+B), orange level = cos(A+B)', 's'));
  const r = (l, x, y) => `${l}\n  ${f(x)}  =  ${f(y)} ✓`;
  out.textContent = [r('sin(A+B) = sinA cosB + cosA sinB', S(a + b), S(a) * C(b) + C(a) * S(b)), r('cos(A+B) = cosA cosB − sinA sinB', C(a + b), C(a) * C(b) - S(a) * S(b)), r('sin(A−B) = sinA cosB − cosA sinB', S(a - b), S(a) * C(b) - C(a) * S(b)), r('sin 2A = 2 sinA cosA', S(2 * a), 2 * S(a) * C(a)), r('cos 2A = 1 − 2 sin²A', C(2 * a), 1 - 2 * S(a) ** 2), r('sin 3A = 3 sinA − 4 sin³A', S(3 * a), 3 * S(a) - 4 * S(a) ** 3), r('cos 3A = 4 cos³A − 3 cosA', C(3 * a), 4 * C(a) ** 3 - 3 * C(a)), r('sinA + sinB = 2 sin½(A+B) cos½(A−B)', S(a) + S(b), 2 * S((a + b) / 2) * C((a - b) / 2))].join('\n') + `\ntan A = ${tn(a)}`;
});

/* F9 derivative as a slope */
W.deriv = el => {
  const F = { x2: ['x²', x => x * x, x => 2 * x, '2x', [-3, 3]], x3: ['x³ − 3x', x => x ** 3 - 3 * x, x => 3 * x * x - 3, '3x² − 3', [-2.5, 2.5]], sin: ['sin x', Math.sin, Math.cos, 'cos x', [-3.14, 3.14]], exp: ['eˣ', Math.exp, Math.exp, 'eˣ', [-2.5, 2]], log: ['log x', Math.log, x => 1 / x, '1/x', [0.2, 5]], atan: ['tan⁻¹x', Math.atan, x => 1 / (1 + x * x), '1/(1 + x²)', [-4, 4]] };
  setup(el, [Sel('f', 'y =', 'x3', Object.entries(F).map(q => [q[0], q[1][0]])), R('p', 'Position along the curve', 70, 0, 100, '%'), Sel('h', 'Δx', '1', ['1', '0.5', '0.1', '0.01', '0.001'])], (s, box, out) => {
    const [n, f, d, dn, D] = F[s.f], x = D[0] + (D[1] - D[0]) * s.p / 100, h = +s.h, ys = lin(D[0], D[1], 120).map(f), y0 = Math.min(...ys), y1 = Math.max(...ys), pad = (y1 - y0) * .15, m = d(x), q = (f(x + h) - f(x)) / h, t = k => [[D[0], f(x) + k * (D[0] - x)], [D[1], f(x) + k * (D[1] - x)]];
    box.innerHTML = chart({ x: D, y: [y0 - pad, y1 + pad], xl: 'x', yl: 'y', series: [{ p: lin(D[0], D[1], 120).map(v => [v, f(v)]) }, { p: t(m), c: 'o' }, { p: t(q), c: 'd', dash: 1 }], pts: [[x, f(x)], ...(x + h <= D[1] ? [[x + h, f(x + h), 5, 'fp']] : [])] });
    out.textContent = `y = ${n}      dy/dx = ${dn}\n\nAt x = ${fmt(x, 3)}:  y = ${fmt(f(x), 4)}\n\nChord with Δx = ${h} (dashed)\n  slope = Δy/Δx = ${fmt(q, 4)}\nTangent (orange)\n  slope = dy/dx = ${fmt(m, 4)}\nDifference    = ${fmt(Math.abs(q - m), 5)}\n\nMake Δx smaller: the chord turns into the\ntangent. That limit is the derivative.\n${Math.abs(m) < .06 ? 'Here the curve is level: dy/dx is near 0.' : m > 0 ? 'Positive slope: y is rising.' : 'Negative slope: y is falling.'}`;
  });
};

/* F10 partial derivatives */
W.partial = el => {
  const U = { a: ['x³ + y³ + 3x²y', (x, y) => x ** 3 + y ** 3 + 3 * x * x * y, (x, y) => 3 * x * x + 6 * x * y, (x, y) => 3 * y * y + 3 * x * x, '3x² + 6xy', '3y² + 3x²', '6x + 6y', '6y', '6x', (x, y) => 6 * x], b: ['x²y³', (x, y) => x * x * y ** 3, (x, y) => 2 * x * y ** 3, (x, y) => 3 * x * x * y * y, '2xy³', '3x²y²', '2y³', '6x²y', '6xy²', (x, y) => 6 * x * y * y], c: ['sin(2x + 3y)', (x, y) => Math.sin(2 * x + 3 * y), (x, y) => 2 * Math.cos(2 * x + 3 * y), (x, y) => 3 * Math.cos(2 * x + 3 * y), '2 cos(2x + 3y)', '3 cos(2x + 3y)', '−4 sin(2x + 3y)', '−9 sin(2x + 3y)', '−6 sin(2x + 3y)', (x, y) => -6 * Math.sin(2 * x + 3 * y)], d: ['x² + y² − xy', (x, y) => x * x + y * y - x * y, (x, y) => 2 * x - y, (x, y) => 2 * y - x, '2x − y', '2y − x', '2', '2', '−1', () => -1] };
  setup(el, [Sel('u', 'u =', 'a', Object.entries(U).map(q => [q[0], q[1][0]])), R('x', 'x', 1, -2, 2, '', 0.1), R('y', 'y', 0.5, -2, 2, '', 0.1)], (s, box, out) => {
    const q = U[s.u], f = q[1], { x, y } = s, u = f(x, y), px = q[2](x, y), py = q[3](x, y), A = lin(-2, 2, 60), gr = (g, k, v, t) => { const ys = A.map(g), a = Math.min(...ys), b = Math.max(...ys), p = (b - a) * .12 || 1; return chart({ w: 460, h: 190, x: [-2, 2], y: [a - p, b + p], xl: t, yl: 'u', series: [{ p: A.map((z, i) => [z, ys[i]]) }, { p: [[-2, u + k * (-2 - v)], [2, u + k * (2 - v)]], c: 'o' }], pts: [[v, u]] }); };
    box.innerHTML = gr(z => f(z, y), px, x, `x, with y held at ${fmt(y, 1)}`) + gr(z => f(x, z), py, y, `y, with x held at ${fmt(x, 1)}`);
    out.textContent = `u = ${q[0]}\nat x = ${fmt(x, 1)}, y = ${fmt(y, 1)}:  u = ${fmt(u, 3)}\n\n∂u/∂x = ${q[4]}\n      = ${fmt(px, 3)}  (slope, upper graph)\n∂u/∂y = ${q[5]}\n      = ${fmt(py, 3)}  (slope, lower graph)\n\n∂²u/∂x²  = ${q[6]}\n∂²u/∂y²  = ${q[7]}\n∂²u/∂x∂y = ${q[8]} = ${fmt(q[9](x, y), 3)}\n∂²u/∂y∂x = the same ✓\n\nEach graph cuts the surface u along one\ndirection; the other variable is frozen.`;
  });
};

/* F11 two forces, Lami, moments */
W.statics = el => setup(el, [seg('m', 'p', [['p', 'Parallelogram law'], ['l', "Lami's theorem"], ['b', 'Principle of moments']]), R('P', 'P', 6, 1, 20, 'N', 0.5), R('Q', 'Q', 8, 1, 20, 'N', 0.5), R('t', 'Angle between P and Q', 60, 5, 175, '°', 5), R('w1', 'Left mass', 100, 10, 500, 'g', 10), R('d1', 'at', 40, 2, 48, 'cm from centre'), R('w2', 'Right mass', 160, 10, 500, 'g', 10), R('d2', 'at', 25, 2, 48, 'cm from centre')], (s, box, out) => {
  show(s, { P: 'pl', Q: 'pl', t: 'pl', w1: 'b', d1: 'b', w2: 'b', d2: 'b' }, s.m);
  if (s.m === 'b') {
    const a = s.w1 * s.d1, b = s.w2 * s.d2, tl = Math.max(-12, Math.min(12, (b - a) / 800)), X = d => 230 + d * 4.1 * Math.cos(rad(tl)), Y = d => 130 + d * 4.1 * Math.sin(rad(tl)), hang = (d, w) => line(X(d), Y(d), X(d), Y(d) + 45, 'k') + rect(X(d) - 16 - w / 50, Y(d) + 45, 32 + w / 25, 24 + w / 20, 'fo') + text(X(d), Y(d) + 61 + w / 40, w + ' g', 'ot');
    box.innerHTML = svg(460, 260, `<line x1="${X(-50)}" y1="${Y(-50)}" x2="${X(50)}" y2="${Y(50)}" style="stroke:var(--pri);stroke-width:9"/>` + `<polygon class="fg" points="230,134 214,170 246,170"/>` + hang(-s.d1, s.w1) + hang(s.d2, s.w2) + text(X(-50), Y(-50) - 12, '0', 's') + text(X(50), Y(50) - 12, '100 cm', 's') + text(230, 118, '50', 's'));
    out.textContent = `Anticlockwise moment = ${s.w1} × ${s.d1}\n  = ${fmt(a, 0)} g·cm\nClockwise moment     = ${s.w2} × ${s.d2}\n  = ${fmt(b, 0)} g·cm\n\n${a === b ? '✓ BALANCED: the moments are equal.' : `${a > b ? 'Left' : 'Right'} side goes down.\nTo balance, put the right mass at\n  d = ${s.w1} × ${s.d1}/${s.w2} = ${fmt(a / s.w2, 2)} cm${a / s.w2 > 50 ? '\n  (beyond the end of the scale!)' : ''}`}\n\nUnknown mass = known mass × its distance\n               ÷ distance of the unknown`; return;
  }
  const { P, Q } = s, t = rad(s.t), Rr = Math.sqrt(P * P + Q * Q + 2 * P * Q * Math.cos(t)), al = Math.atan2(Q * Math.sin(t), P + Q * Math.cos(t));
  if (s.m === 'p') {
    const pt = [[P, 0], [Q * Math.cos(t), Q * Math.sin(t)], [P + Q * Math.cos(t), Q * Math.sin(t)]], x0 = Math.min(0, ...pt.map(p => p[0])), x1 = Math.max(...pt.map(p => p[0])), k = Math.min(370 / (x1 - x0), 220 / Math.max(1, pt[1][1])), ox = 230 - (x0 + x1) / 2 * k, oy = 265, M = p => [ox + p[0] * k, oy - p[1] * k], [a, b, c] = pt.map(M);
    box.innerHTML = svg(460, 300, vec(ox, oy, ...a, 'b') + vec(ox, oy, ...b, 'b') + line(...a, ...c, 'd') + line(...b, ...c, 'd') + vec(ox, oy, ...c, 'o') + text((ox + a[0]) / 2, oy + 20, `P = ${P} N`, 'bt') + text((ox + b[0]) / 2 - 14, (oy + b[1]) / 2 - 4, `Q = ${Q} N`, 'bt', 'end') + text((ox + c[0]) / 2 + 12, (oy + c[1]) / 2 + 16, 'R', 'ot', 'start'));
    out.textContent = `R = √(P² + Q² + 2PQ cos θ)\n  = √(${fmt(P * P)} + ${fmt(Q * Q)} ${Math.cos(t) < 0 ? '−' : '+'} ${fmt(Math.abs(2 * P * Q * Math.cos(t)))})\n  = ${fmt(Rr)} N\n\ntan α = Q sin θ/(P + Q cos θ)\n  α = ${fmt(deg(al), 1)}° from P\n\nComponents of Q along and across P:\n  Q cos θ = ${fmt(Q * Math.cos(t))} N\n  Q sin θ = ${fmt(Q * Math.sin(t))} N\n\nEquilibrant = ${fmt(Rr)} N, opposite to R.\nθ small: R near P + Q = ${fmt(P + Q)}\nθ large: R near |P − Q| = ${fmt(Math.abs(P - Q))}`; return;
  }
  // Lami: equilibrant hangs straight down, resultant of P and Q straight up
  const p1 = PI / 2 - al, A = [P, Q, Rr], dir = [p1, p1 + t, -PI / 2], k = 110 / Math.max(...A), ang = [2 * PI - t - (PI - al), PI - al, t];
  const aP = PI - (t - al), aQ = PI - al; let g = circ(230, 150, 4, 'fi');
  A.forEach((f, i) => { const x = 230 + f * k * Math.cos(dir[i]), y = 150 - f * k * Math.sin(dir[i]); g += vec(230, 150, x, y, i < 2 ? 'b' : 'o') + text(230 + (f * k + 20) * Math.cos(dir[i]), 154 - (f * k + 16) * Math.sin(dir[i]), ['P', 'Q', 'R'][i], i < 2 ? 'bt' : 'ot'); });
  box.innerHTML = svg(460, 300, g); const r = [P / Math.sin(aP), Q / Math.sin(aQ), Rr / Math.sin(t)];
  out.textContent = `Three forces in balance at the knot\nP = ${P} N, Q = ${Q} N\nR = ${fmt(Rr)} N (the hanging weight)\n\nAngle opposite P (Q to R) α = ${fmt(deg(aP), 1)}°\nAngle opposite Q (P to R) β = ${fmt(deg(aQ), 1)}°\nAngle opposite R (P to Q) γ = ${fmt(s.t, 1)}°\nSum = ${fmt(deg(aP + aQ) + s.t, 1)}°\n\nP/sin α = ${fmt(r[0])}\nQ/sin β = ${fmt(r[1])}\nR/sin γ = ${fmt(r[2])}\nAll three ratios agree ✓`;
});

/* F12 bending, Stokes, capillary rise */
W.matter = el => setup(el, [seg('m', 'c', [['c', 'Capillary rise'], ['s', "Stokes' method"], ['b', 'Uniform bending']]), Sel('l', 'Liquid', 'w', [['w', 'Water (T 0.072)'], ['a', 'Alcohol (T 0.022)'], ['h', 'Mercury (T 0.47, 140°)']]), R('r', 'Tube radius', 0.35, 0.1, 2, 'mm', 0.05), R('rb', 'Ball radius', 1, 0.5, 3, 'mm', 0.1), Sel('o', 'Liquid in the tube', '0.95', [['0.95', 'Castor oil (0.95)'], ['1.4', 'Glycerine (1.4)']]), R('M', 'Load at each end', 100, 50, 400, 'g', 50), R('a', 'Overhang a', 15, 5, 25, 'cm'), R('L', 'Distance between knife edges', 40, 20, 60, 'cm', 5), R('d', 'Thickness', 5, 3, 10, 'mm', 0.5), Sel('E', 'Beam', '2e11', [['2e11', 'Steel'], ['1.1e11', 'Brass'], ['1e10', 'Teak']])], (s, box, out) => {
  show(s, { l: 'c', r: 'c', rb: 's', o: 's', M: 'b', a: 'b', L: 'b', d: 'b', E: 'b' }, s.m); const g0 = 9.8;
  if (s.m === 'c') {
    const [T, c, ro, n] = { w: [0.072, 1, 1000, 'water'], a: [0.022, 1, 790, 'alcohol'], h: [0.47, Math.cos(rad(140)), 13600, 'mercury'] }[s.l], h = 2 * T * c / (s.r / 1e3 * ro * g0), dr = Math.max(-70, Math.min(150, h * 1e3 * 1.2)), w = 8 + s.r * 12;
    box.innerHTML = svg(460, 300, rect(110, 200, 240, 80, 'fb') + rect(230 - w, 30, 2 * w, 230, 'fg') + rect(230 - w + 3, 200 - dr, 2 * w - 6, 60 + dr, 'fb') + `<path class="b" d="M${230 - w + 3} ${200 - dr - (c > 0 ? 5 : -5)} Q230 ${200 - dr + (c > 0 ? 5 : -5)} ${230 + w - 3} ${200 - dr - (c > 0 ? 5 : -5)}"/>` + (Math.abs(dr) > 8 ? vec(380, 200, 380, 200 - dr, 'o') : '') + text(390, 200 - dr / 2, 'h', 'ot', 'start') + line(110, 200, 400, 200, 'cl'));
    out.textContent = `h = 2T cos θ/(r·ρ·g)\n\nT = ${T} N/m, ρ = ${ro} kg/m³\nθ = ${c > 0 ? '0°' : '140°'} for ${n} in glass\nr = ${s.r} mm\n\nh = ${fmt(h * 1e3, 1)} mm ${h < 0 ? '(depressed)' : '(rise)'}\n\nBack again: T = h·r·ρ·g/(2 cos θ) = ${fmt(h * s.r / 1e3 * ro * g0 / 2 / c, 3)}\n\nHalve the radius and the rise doubles.\nMercury is pushed down because its angle\nof contact is more than 90°.`; return;
  }
  if (s.m === 's') {
    const eta = s.o === '0.95' ? 0.95 : 1.4, so = s.o === '0.95' ? 960 : 1260, r = s.rb / 1e3, v = 2 * r * r * (2500 - so) * g0 / 9 / eta, tc = 2 * r * r * 2500 / 9 / eta, Re = so * v * 2 * r / eta;
    box.innerHTML = chart({ x: [0, Math.max(6 * tc * 1e3, .5)], y: [0, v * 1150], xl: 'time after release, millisecond', yl: 'speed, mm/s', series: [{ p: lin(0, 6 * tc, 80).map(t => [t * 1e3, v * 1e3 * (1 - Math.exp(-t / tc))]) }, { p: [[0, v * 1e3], [1e4, v * 1e3]], c: 'o', dash: 1 }], labels: [[tc * 1e3 * .1, v * 1080, 'terminal velocity', 0, 0, 'ot']] });
    out.textContent = `Glass ball, density 2500 kg/m³\nLiquid density ${so}, η = ${eta} N·s/m²\n\nv = 2r²(ρ − σ)g/(9η) = ${fmt(v * 1e3, 2)} mm/s\nTime for 10 cm = ${fmt(0.1 / v, 1)} s\n\nBack again:\nη = 2r²(ρ − σ)g/(9v) = ${fmt(2 * r * r * (2500 - so) * g0 / 9 / v, 3)}\n\nSpeed grows as r²: a ball of double radius\nfalls 4 times faster.\nReynolds number = ${fmt(Re, 3)}${Re > 1 ? '\n⚠ Above 1: Stokes\' law is no longer exact.\nUse a smaller ball.' : ' (below 1 ✓)'}`; return;
  }
  const b = 25e-3, d = s.d / 1e3, l = s.L / 100, a = s.a / 100, M = s.M / 1e3, y = 3 * M * g0 * a * l * l / (2 * b * d ** 3 * +s.E), dy = Math.min(60, 12 + y * 1e3 * 25, 60 * s.L * s.L / (4 * s.a * (s.L + s.a))), x1 = 230 - s.L * 2.8, x2 = 230 + s.L * 2.8, e1 = x1 - s.a * 2.8, e2 = x2 + s.a * 2.8, ye = 150 + dy * 4 * s.a * (s.L + s.a) / (s.L * s.L);
  box.innerHTML = svg(460, 270, `<polyline points="${pts(lin(-1 - 2 * s.a / s.L, 1 + 2 * s.a / s.L, 40).map(u => [230 + u * s.L * 2.8, 150 - dy * (1 - u * u)]))}" style="fill:none;stroke:var(--pri);stroke-width:${3 + s.d}"/>` + [x1, x2].map(x => `<polygon class="fg" points="${x},${156} ${x - 12},${185} ${x + 12},${185}"/>`).join('') + [e1, e2].map(x => vec(x, ye + 6, x, ye + 48, 'o') + text(x, ye + 64, s.M + ' g', 'ot')).join('') + vec(230, 150, 230, 150 - dy, 'o') + text(240, 146, 'y', 'ot', 'start') + line(60, 150, 400, 150, 'cl'));
  out.textContent = `Beam 25 mm wide, ${s.d} mm thick\n\ny = 3Mg·a·l²/(2b·d³·E)\n  = ${fmt(y * 1e3, 3)} mm at the middle\n  (drawn larger than life)\n\nBack again:\nE = 3Mg·a·l²/(2b·d³·y)\n  = ${fmt(3 * M * g0 * a * l * l / (2 * b * d ** 3 * y) / 1e9, 0)} ×10⁹ N/m²\n\nDouble the thickness: the elevation falls\nto one eighth. An error of 1 % in d gives\n3 % in E, so use a screw gauge for d.`;
});

/* F13 projectile and banking */
W.projectile = el => setup(el, [seg('m', 'p', [['p', 'Projectile'], ['b', 'Banked curve']]), R('u', 'Speed', 40, 5, 60, 'm/s'), R('a', 'Angle', 30, 5, 85, '°'), R('v', 'Vehicle speed', 72, 10, 160, 'km/h', 2), R('r', 'Radius of the bend', 600, 20, 1000, 'm', 20), R('w', 'Mass', 1000, 100, 20000, 'kg', 100)], (s, box, out) => {
  show(s, { u: 'p', a: 'p', v: 'b', r: 'b', w: 'b' }, s.m); const g0 = 9.8;
  if (s.m === 'p') {
    const p = a => { const t = rad(a), T = 2 * s.u * Math.sin(t) / g0; return lin(0, T, 60).map(q => [s.u * Math.cos(t) * q, s.u * Math.sin(t) * q - g0 * q * q / 2]); }, t = rad(s.a), H = (s.u * Math.sin(t)) ** 2 / 2 / g0, T = 2 * s.u * Math.sin(t) / g0, Rg = s.u ** 2 * Math.sin(2 * t) / g0, Rm = s.u ** 2 / g0;
    box.innerHTML = chart({ x: [0, Rm * 1.05], y: [0, Rm * .55], xl: 'distance, m', yl: 'height, m', series: [{ p: p(45), c: 'd', dash: 1 }, { p: p(90 - s.a), c: 'k', dash: 1 }, { p: p(s.a) }], pts: [[Rg / 2, H], [Rg, 0]] }) + `<div class="legend"><span><i style="background:var(--pri)"></i>your angle ${s.a}°</span><span><i style="background:var(--ink)"></i>${90 - s.a}° (same range)</span><span><i style="background:var(--soft)"></i>45° (greatest range)</span></div>`;
    out.textContent = `Horizontal velocity u cos α = ${fmt(s.u * Math.cos(t))} m/s\nVertical velocity   u sin α = ${fmt(s.u * Math.sin(t))} m/s\n\nH = u² sin²α/2g = ${fmt(H)} m\nT = 2u sin α/g  = ${fmt(T)} s\nR = u² sin 2α/g = ${fmt(Rg)} m\n\nGreatest range at 45° = u²/g = ${fmt(Rm)} m\n${s.a === 45 ? '✓ You have it.' : `${s.a}° and ${90 - s.a}° land at the same point.`}\n\nAir resistance is left out, so a real\nball lands a little short.`; return;
  }
  const v = s.v / 3.6, th = Math.atan(v * v / s.r / g0), F = s.w * v * v / s.r, N = s.w * g0 / Math.cos(th), x0 = 90, y0 = 250, L = 300, c = Math.cos(th), n = Math.sin(th), q = (a, b) => [x0 + a * c - b * n, y0 - a * n - b * c];
  const cx = q(150, 35), k = 72 / N;
  box.innerHTML = svg(460, 290, line(x0, y0, x0 + L * Math.max(c, .3) + 20, y0, 'cl') + `<polygon class="fg" points="${pts([q(0, 0), q(L, 0), [x0 + L * c, y0]])}"/>` + `<polygon class="fb" points="${pts([q(105, 4), q(195, 4), q(195, 50), q(170, 74), q(130, 74), q(105, 50)])}"/>` + vec(cx[0], cx[1], cx[0], cx[1] + s.w * g0 * k, 'b') + text(cx[0] + 8, cx[1] + s.w * g0 * k - 4, 'mg', 'bt', 'start') + vec(cx[0], cx[1], cx[0] - N * n * k, cx[1] - N * c * k, 'o') + text(cx[0] - N * n * k + 10, cx[1] - N * c * k + 4, 'reaction R', 'ot', 'start') + text(x0 - 6, y0 + 18, '← centre of the bend', 's', 'start') + text(x0 + 46, y0 - 5, `θ = ${fmt(deg(th), 1)}°`, 'ot', 'start'));
  out.textContent = `v = ${s.v}/3.6 = ${fmt(v)} m/s\n\ntan θ = v²/(r·g) = ${fmt(v * v / s.r / g0, 4)}\n   θ = ${fmt(deg(th), 2)}°\n\nCentripetal force = mv²/r = ${fmt(F, 0)} N\nReaction R = mg/cos θ = ${fmt(N, 0)} N\nR sin θ supplies the centripetal force.\n\nThe angle does not depend on the mass.\n${deg(th) > 12 ? 'Real roads stay below about 4–7°, so\ndrivers must slow down or rely on friction.' : 'This is possible on a road or railway.'}`;
});

/* F14 rotation, gravity, satellites */
W.orbit = el => setup(el, [seg('m', 's', [['s', 'Satellite'], ['r', 'Spinning skater']]), R('h', 'Height above the earth', 600, 0, 40000, 'km', 100), R('i', 'Arms', 80, 0, 100, '% out', 5)], (s, box, out) => {
  show(s, { h: 's', i: 'r' }, s.m); const RE = 6.4e6, g0 = 9.8;
  if (s.m === 'r') {
    const I = .9 + 2.1 * s.i / 100, L = 3 * 6.283, w = L / I, KE = .5 * I * w * w, a = 20 + s.i;
    box.innerHTML = svg(460, 280, circ(230, 60, 22, 'fb') + rect(212, 84, 36, 90, 'fb') + line(220, 174, 212, 250, 'b') + line(240, 174, 248, 250, 'b') + line(212, 100, 212 - a, 110, 'b') + line(248, 100, 248 + a, 110, 'b') + circ(212 - a, 110, 8, 'fo') + circ(248 + a, 110, 8, 'fo') + `<ellipse cx="230" cy="255" rx="70" ry="10" class="d"/>` + vec(296, 262, 270, 264, 'o'));
    out.textContent = `No outside torque: Iω stays constant.\n\nMoment of inertia I = ${fmt(I)} kg·m²\nAngular momentum  L = ${fmt(L, 1)} kg·m²/s\nω = L/I = ${fmt(w)} rad/s = ${fmt(w / 2 / PI)} turns/s\n\nKinetic energy ½Iω² = ${fmt(KE, 0)} J\n\nPull the arms in: I falls, the spin rises.\nThe energy rises too. It comes from the work\nshe does in pulling her arms inward.\n\n(sample body; values are only for learning)`; return;
  }
  const r = RE + s.h * 1e3, v = Math.sqrt(g0 * RE * RE / r), T = 2 * PI * r / v, g = g0 * (RE / r) ** 2, ve = Math.sqrt(2 * g0 * RE * RE / r), k = 112 / r, re = RE * k, rr = r * k;
  box.innerHTML = svg(460, 280, circ(230, 140, re, 'fb') + text(230, 144, 'earth', 's') + circ(230, 140, rr, 'cl') + circ(230 + rr, 140, 6, 'fa') + vec(230 + rr, 140, 230 + rr, 85, 'o') + text(238 + rr, 92, 'v₀', 'ot', 'start') + text(230, 274, 'drawn to scale', 's'));
  out.textContent = `R = 6400 km, g = 9.8 m/s², h = ${fmt(s.h, 0)} km\n\ng at that height = g[R/(R+h)]²\n  = ${fmt(g, 2)} m/s² (${fmt(g / g0 * 100, 0)} %)\n\nOrbital velocity v₀ = R√[g/(R+h)]\n  = ${fmt(v / 1e3, 2)} km/s\nPeriod = 2π(R+h)/v₀\n  = ${T > 7200 ? fmt(T / 3600, 1) + ' hours' : fmt(T / 60, 0) + ' min'}\nEscape velocity from there = √2·v₀\n  = ${fmt(ve / 1e3, 2)} km/s\n\n${s.h < 200 ? 'Too low: air drag would bring it down.' : Math.abs(T - 86164) < 900 ? '✓ 24 hours: it stays over one place if it\nis above the equator. GEOSTATIONARY.' : s.h < 1200 ? 'Low orbit: space stations, polar mapping.' : 'Try about 36 000 km for a 24 hour orbit.'}`;
});

/* F15 sonometer, hall, hysteresis */
W.sound = el => setup(el, [seg('m', 's', [['s', 'Sonometer'], ['h', 'Reverberation'], ['d', 'Doppler'], ['b', 'Hysteresis loop']]), R('l', 'Vibrating length', 24, 5, 100, 'cm', 0.5), R('M', 'Load', 4.5, 0.5, 6, 'kg', 0.5), R('lm', 'Wire mass per metre', 0.65, 0.2, 5, 'g/m', 0.05), R('V', 'Hall volume', 2400, 100, 10000, 'm³', 100), R('S', 'Bare walls, a = 0.03', 900, 0, 3000, 'm²', 50), R('C', 'Curtains and carpet, a = 0.4', 150, 0, 1500, 'm²', 10), R('n', 'People, 0.45 each', 100, 0, 1000, '', 10), R('f', 'Source frequency', 500, 100, 1000, 'Hz', 10), R('vs', 'Speed of the source', 25, 0, 100, 'm/s'), Sel('mt', 'Material', 'i', [['i', 'Soft iron'], ['s', 'Hard steel']])], (s, box, out) => {
  show(s, { l: 's', M: 's', lm: 's', V: 'h', S: 'h', C: 'h', n: 'h', f: 'd', vs: 'd', mt: 'b' }, s.m);
  if (s.m === 's') {
    const l = s.l / 100, T = s.M * 9.8, f = Math.sqrt(T / (s.lm / 1e3)) / 2 / l, K = [256, 288, 320, 341, 384, 426, 480, 512].map(x => [Math.abs(x - f), x]).sort((a, b) => a[0] - b[0])[0], x1 = 60, x2 = 60 + s.l * 3.4;
    box.innerHTML = svg(460, 200, rect(30, 130, 400, 36, 'fg') + line(40, 110, 430, 110, 'd') + `<path class="b" d="M${x1} 110 Q${(x1 + x2) / 2} 50 ${x2} 110 Q${(x1 + x2) / 2} 170 ${x1} 110" style="stroke-width:2"/>` + [x1, x2].map(x => `<polygon class="fo" points="${x},110 ${x - 8},130 ${x + 8},130"/>`).join('') + text((x1 + x2) / 2, 70, `l = ${s.l} cm`, 'bt') + text(430, 186, `load ${s.M} kg`, 's', 'end'));
    out.textContent = `T = Mg = ${fmt(T, 1)} N\nm = ${s.lm} ×10⁻³ kg/m\n\nn = (1/2l)√(T/m)\n  = ${fmt(f, 1)} Hz\n\n√T/l = ${fmt(Math.sqrt(T) / l, 2)}\n(this stays constant for one fork)\n\nNearest usual fork: ${K[1]} Hz ${K[0] < 3 ? '✓ the rider flies off' : `(differs by ${fmt(K[0], 0)} Hz)`}\n\nHalf the length: double the frequency.\nFour times the load: double the frequency.`; return;
  }
  if (s.m === 'h') {
    const A = .03 * s.S + .4 * s.C + .45 * s.n, T = A > 0 ? .16 * s.V / A : Infinity, ok = T >= .8 && T <= 1.4;
    const tm = Math.min(6, Math.max(2, (A > 0 ? T : 6) * 1.3));
    box.innerHTML = chart({ x: [0, tm], y: [0, 65], xl: 'seconds after the sound stops', yl: 'level left, dB', series: [{ p: [[0, 60], [A > 0 ? T : 1e3, 0]] }, { p: [[1.1, 0], [1.1, 65]], c: 'd', dash: 1 }], labels: [[1.1, 60, 'good for speech', 6, 0, 's']] });
    out.textContent = `Total absorption ΣaS\n  walls    0.03 × ${s.S} = ${fmt(.03 * s.S, 1)}\n  curtains 0.40 × ${s.C} = ${fmt(.4 * s.C, 1)}\n  people   0.45 × ${s.n} = ${fmt(.45 * s.n, 1)}\n  total = ${fmt(A, 1)} m²\n\nT = 0.16 V/ΣaS = ${A > 0 ? fmt(T) + ' s' : 'endless: nothing absorbs'}\n\n${ok ? '✓ Suits speech.' : T > 1.4 ? 'Too long: words run into one another.\nAdd curtains, carpet or perforated tiles.' : 'Short: the hall sounds dead for music.'}\n\nAn empty hall echoes more than a full one.`; return;
  }
  if (s.m === 'd') {
    const v = 340, a = s.f * v / (v - s.vs), b = s.f * v / (v + s.vs); let g = ''; for (let i = 1; i <= 6; i++) g += circ(230 - s.vs / v * i * 24, 130, i * 24 * .78, 'd');
    box.innerHTML = svg(460, 260, g + circ(230, 130, 7, 'fa') + (s.vs ? vec(240, 130, 275, 130, 'o') : '') + text(400, 134, `${fmt(a, 0)} Hz`, 'bt') + text(60, 134, `${fmt(b, 0)} Hz`, 'bt') + text(400, 154, 'ahead', 's') + text(60, 154, 'behind', 's'));
    out.textContent = `Sound in air: v = 340 m/s\nSource ${s.f} Hz moving at ${s.vs} m/s (${fmt(s.vs * 3.6, 0)} km/h)\n\nListener ahead:\n  n′ = n·v/(v − u) = ${fmt(a, 1)} Hz (higher)\nListener behind:\n  n′ = n·v/(v + u) = ${fmt(b, 1)} Hz (lower)\n\nAs it passes the pitch drops by ${fmt(a - b, 1)} Hz.\n\nWaves crowd together in front of the source\nand spread out behind it.`; return;
  }
  const h = s.mt === 'i' ? [.12, 1.1, 1] : [.45, .75, .8], up = H => h[2] * Math.tanh((H - h[0]) * (s.mt === 'i' ? 5 : 2.6)), X = H => 230 + H * 190, Y = B => 150 - B * 120, hs = lin(-1, 1, 80), k = h[2] / up(1);
  const A = hs.map(H => [X(H), Y(up(H) * k)]), B = hs.map(H => [X(H), Y(-up(-H) * k)]).reverse(), br = -up(0) * k, hc = h[0];
  box.innerHTML = svg(460, 300, line(30, 150, 430, 150, 'd') + line(230, 15, 230, 285, 'd') + `<polygon class="fb" points="${pts(A.concat(B))}"/>` + circ(230, Y(br), 5, 'fa') + text(238, Y(br) - 8, 'retentivity', 'ot', 'start') + circ(X(-hc), 150, 5, 'fa') + text(X(-hc) - 6, 168, 'coercivity', 'ot', 'end') + text(X(1) - 4, Y(h[2]) - 8, 'saturation', 'bt', 'end') + text(436, 146, 'H', 's', 'end') + text(240, 24, 'B', 's', 'start'));
  out.textContent = s.mt === 'i' ? 'SOFT IRON\nThin loop: small area.\nLittle energy is lost as heat in each cycle.\nHigh saturation, small coercivity: it gives\nup its magnetism easily.\n\nUse: transformer cores, electromagnets,\nrelays, motor stampings.' : 'HARD STEEL\nFat loop: large area.\nMuch energy is lost in each cycle.\nLarge coercivity: it is hard to demagnetise.\n\nUse: permanent magnets, compass needles,\nloudspeakers.'; out.textContent += '\n\nShape only, to show the idea: the scales are\nnot those of a measured specimen.\n\nArea of the loop = energy lost in one cycle\nfor each unit of volume.';
});
})();

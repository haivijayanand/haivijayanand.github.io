/*
TOOL:    diploma-mech/assets/dm6.js — Semester VI labs, part 1, of the Diploma Mechanical Course (loaded after dm.js and dm5.js, on lessons 75-108 only)
FAMILY:  diploma-mech
VERSION: 1.0.0
DATE:    2026-12-16
CHAT:    Diploma mechanical syllabus summary and GitHub course
CHANGES: 1.0.0 - first version: industrial engineering, electric vehicles and CIM labs, with a G-code simulator (dm6b.js holds the rest)
STATUS:  working
*/
(function () {
'use strict';
const W = SW.W, { $, $$, fmt, div, lab, setup, R, Nn, Sel, svg, line, rect, text, circ, vec, chart, lin, interp, show, animCtl, rad, deg, pts } = SW.lib, PI = Math.PI;
const seg = (k, v, o) => ({ k, t: 'seg', v, o }), chk = (k, l, v) => ({ k, t: 'chk', l, v: !!v });
const bars = (b, o) => { o = o || {}; const m = Math.max(...b.map(q => q[1]), 1e-9), h = o.h || 34; return svg(460, b.length * h + 34, b.map((q, i) => text(150, 24 + i * h, q[0], '', 'end') + rect(158, 8 + i * h, 200 * Math.max(0, q[1]) / m, h - 12, q[2] || 'fb') + text(164 + 200 * Math.max(0, q[1]) / m, 24 + i * h, q[3] === undefined ? fmt(q[1]) : q[3], '', 'start')).join('') + text(230, b.length * h + 26, o.t || '', 's')); };
const legend = a => '<div class="legend">' + a.map(q => `<span><i style="background:var(--${q[0]})"></i>${q[1]}</span>`).join('') + '</div>';
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const pad = (t, n) => String(t).padEnd(n), lpad = (t, n) => String(t).padStart(n);
SW.lib6 = { seg, chk, bars, legend, esc, pad, lpad };

/* L75 plant layout and accident rates */
W.layout = el => {
  const D = ['Stores', 'Turning', 'Milling', 'Assembly'], perm = a => a.length < 2 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])), P = perm([2, 0, 3, 1]);
  setup(el, [seg('m', 'l', [['l', 'Arrange departments'], ['a', 'Accident rates']]), R('i', 'Arrangement', 1, 1, 24, ''), Nn('f0', 'Stores→Turning', 100, 'trips'), Nn('f1', 'Turning→Milling', 60, ''), Nn('f2', 'Milling→Assembly', 50, ''), Nn('f3', 'Turning→Assembly', 40, ''), R('d', 'Distance between neighbours', 15, 5, 50, 'm', 5), Nn('n', 'Workers', 400, ''), Nn('h', 'Hours each in the year', 2400, ''), Nn('a', 'Lost-time accidents', 12, ''), Nn('L', 'Days lost', 240, '')], (s, box, out) => {
    show(s, { i: 'l', f0: 'l', f1: 'l', f2: 'l', f3: 'l', d: 'l', n: 'a', h: 'a', a: 'a', L: 'a' }, s.m);
    if (s.m === 'a') {
      const H = Math.max(1, s.n * s.h), F = s.a * 1e6 / H, S = s.L * 1e6 / H;
      box.innerHTML = bars([['Frequency rate', F, 'fo', fmt(F, 1)], ['Severity rate', S, 'fb', fmt(S, 1)]], { t: 'per million man-hours worked' });
      out.textContent = `Man-hours worked = ${s.n} × ${s.h}\n  = ${fmt(H, 0)}\n\nFrequency rate\n= accidents × 10⁶/man-hours\n= ${fmt(F, 2)}\n\nSeverity rate\n= days lost × 10⁶/man-hours\n= ${fmt(S, 1)}\n\nDays per accident = ${fmt(s.L / Math.max(1, s.a), 1)}\n\nFrequency says how often, severity says\nhow bad. Watch near misses too.`; return;
    }
    const F = [[0, 1, s.f0], [1, 2, s.f1], [2, 3, s.f2], [1, 3, s.f3]], cost = p => F.reduce((t, q) => t + q[2] * Math.abs(p.indexOf(q[0]) - p.indexOf(q[1])) * s.d, 0), p = P[s.i - 1], c = cost(p), b = Math.min(...P.map(cost)); let g = '';
    F.forEach(q => { const x = 65 + 110 * p.indexOf(q[0]), y = 65 + 110 * p.indexOf(q[1]), h = Math.abs(x - y) * 0.42; g += `<path d="M${x} 130 Q${(x + y) / 2} ${130 - h * 1.7} ${y} 130" style="fill:none;stroke:var(--acc);stroke-width:${Math.min(9, 1 + q[2] / 18)};opacity:.75"/>`; });
    p.forEach((q, i) => g += rect(18 + 110 * i, 130, 94, 50, 'fb') + text(65 + 110 * i, 160, D[q], 'bt'));
    box.innerHTML = svg(460, 220, g + text(230, 206, 'thicker orange line = more trips a day', 's'));
    out.textContent = `Order: ${p.map(q => D[q]).join(' – ')}\n\n${F.map(q => `${pad(D[q[0]] + '→' + D[q[1]], 18)} ${lpad(q[2], 4)} × ${lpad(Math.abs(p.indexOf(q[0]) - p.indexOf(q[1])) * s.d, 3)} m`).join('\n')}\n\nTotal travel = ${fmt(c, 0)} m a day\nBest possible = ${fmt(b, 0)} m a day\n${c <= b + 1e-6 ? '✓ This is the best order.' : `This order is ${fmt((c / b - 1) * 100, 0)} % worse.`}\n\nPut departments with the most trips side\nby side. Slide to try all 24 orders.`;
  });
};

/* L76 flow process chart, sampling plan */
W.flow = el => {
  const A = [['Plate lies in store', 'S', 0, 0], ['Carried to shear', 'T', 18, 1.5], ['Waits for shear', 'D', 0, 12], ['Sheared to size', 'O', 0, 2], ['Carried to inspector', 'T', 25, 2], ['Waits for inspector', 'D', 0, 15], ['Size checked', 'I', 0, 1], ['Carried to drill', 'T', 22, 1.8], ['Drilled, 4 holes', 'O', 0, 3], ['Deburred by hand', 'O', 0, 1.5], ['Carried to store', 'T', 30, 2.5]], N = { O: '○ operation', T: '⇨ transport', I: '□ inspection', D: 'D delay', S: '▽ storage' };
  lab(el);
  const t = div(el, 'tw', '<table><tr><th>Keep</th><th>Activity</th><th>Symbol</th><th>Metres</th><th>Minutes</th></tr>' + A.map((a, i) => `<tr><td><input type="checkbox" checked data-i="${i}" aria-label="keep: ${a[0]}"></td><td>${a[0]}</td><td>${N[a[1]]}</td><td>${a[2] || ''}</td><td>${a[3] || ''}</td></tr>`).join('') + '</table>');
  t.style.overflowX = 'auto'; const o = div(el, 'out');
  const go = () => {
    const k = $$('input', t).map(x => x.checked), q = A.filter((a, i) => k[i]), sum = (l, j) => l.reduce((x, a) => x + a[j], 0), c = l => Object.keys(N).map(s => `${N[s].slice(2)} ${l.filter(a => a[1] === s).length}`).join(', ');
    o.textContent = `Present:  ${c(A)}\n          ${sum(A, 2)} m, ${fmt(sum(A, 3), 1)} min\nProposed: ${c(q)}\n          ${sum(q, 2)} m, ${fmt(sum(q, 3), 1)} min\nSaved:    ${sum(A, 2) - sum(q, 2)} m, ${fmt(sum(A, 3) - sum(q, 3), 1)} min (${fmt((1 - sum(q, 3) / sum(A, 3)) * 100, 0)} %)\n\nOnly operations add value: ${fmt(sum(A.filter(a => a[1] === 'O'), 3), 1)} of ${fmt(sum(A, 3), 1)} min at present.\nAsk of each line: can it be eliminated, combined, rearranged or simplified?\nTry: let the shear operator check the size at the machine.${k[3] && k[8] ? '' : '\n⚠ You removed an operation the part needs.'}${k[6] ? '' : '\n⚠ No size check left: make the shear operator do it.'}`;
  };
  t.onchange = go; go();
};
W.oc = el => setup(el, [Nn('N', 'Lot size', 1000, ''), R('n', 'Sample size n', 50, 5, 200, '', 5), R('c', 'Acceptance number c', 2, 0, 10, ''), R('p', 'True defectives in the lot', 4, 0, 20, '%', 0.5)], (s, box, out) => {
  const Pa = p => { if (p <= 0) return 1; let q = Math.pow(1 - p, s.n), t = 0; for (let i = 0; i <= Math.min(s.c, s.n); i++) { t += q; q *= (s.n - i) / (i + 1) * p / (1 - p); } return Math.min(1, t); }, f = Pa(s.p / 100);
  box.innerHTML = chart({ x: [0, 20], y: [0, 100], xl: 'defectives in the lot, %', yl: 'chance of acceptance, %', series: [{ p: lin(0, 20, 80).map(x => [x, Pa(x / 100) * 100]) }], pts: [[s.p, f * 100]] });
  out.textContent = `SINGLE SAMPLING PLAN\nTake ${s.n} pieces from the lot of ${s.N}.\nAccept if ${s.c} or fewer are bad.\nReject if ${s.c + 1} or more are bad.\n\nLot with ${s.p} % bad:\n  chance of acceptance = ${fmt(f * 100, 1)} %\n\nGood lot, 1 % bad: rejected ${fmt((1 - Pa(0.01)) * 100, 1)} %\n  (producer's risk)\nBad lot, 10 % bad: accepted ${fmt(Pa(0.1) * 100, 1)} %\n  (consumer's risk)\n\nA larger sample makes the curve steeper:\nit tells good lots from bad ones better.${s.n > s.N ? '\n⚠ The sample is larger than the lot.' : ''}`;
});

/* L77 wage incentive plans */
W.wage = el => setup(el, [R('S', 'Standard (allowed) time', 10, 1, 40, 'h', 0.5), R('T', 'Time taken', 8, 1, 60, 'h', 0.5), Nn('r', 'Hourly rate', 100, '₹')], (s, box, out) => {
  const eb = [[66.7, 0], [80, 4], [90, 10], [100, 20]], E = T => s.S / T * 100, hal = T => T * s.r + Math.max(0, s.S - T) * s.r / 2, row = T => T * s.r + Math.max(0, s.S - T) / s.S * T * s.r, bp = e => e < 66.7 ? 0 : e <= 100 ? interp(e, eb.map(q => q[0]), eb.map(q => q[1])) : 20 + (e - 100), eme = T => T * s.r * (1 + bp(E(T)) / 100), T = s.T, v = Math.max(0, s.S - T), xs = lin(0.02 * s.S, s.S * 1.5, 80), ym = Math.max(...xs.filter(x => x > s.S * 0.2).map(eme), s.S * s.r) * 1.1;
  box.innerHTML = chart({ x: [0, s.S * 1.5], y: [0, ym], l: 64, xl: 'time taken, h', yl: 'wage for the job, ₹', series: [{ p: xs.map(x => [x, x * s.r]), c: 'd' }, { p: xs.map(x => [x, hal(x)]) }, { p: xs.map(x => [x, row(x)]), c: 'o' }, { p: xs.map(x => [x, eme(x)]), c: 'k', dash: 1 }], pts: T <= s.S * 1.5 ? [[T, hal(T), 6, 'fp'], [T, row(T)]] : [] }) + legend([['pri', 'Halsey'], ['acc', 'Rowan'], ['ink', 'Emerson (dashed)'], ['soft', 'time rate only']]);
  out.textContent = `Time saved = ${fmt(v, 1)} h\nTime wage = T·R = ₹ ${fmt(T * s.r, 0)}\n\nHALSEY 50 %: T·R + ½(S − T)·R\n  = ₹ ${fmt(hal(T), 0)}   (₹ ${fmt(hal(T) / T, 1)} an hour)\nROWAN: T·R + [(S − T)/S]·T·R\n  = ₹ ${fmt(row(T), 0)}   (₹ ${fmt(row(T) / T, 1)} an hour)\nEMERSON: efficiency = S/T = ${fmt(E(T), 1)} %\n  bonus ${fmt(bp(E(T)), 1)} % of time wage\n  = ₹ ${fmt(eme(T), 0)}\n\n${v === 0 ? 'No time saved: Halsey and Rowan pay the\ntime wage only.' : Math.abs(T - s.S / 2) < 1e-9 ? 'Exactly half the time is saved:\nHalsey and Rowan pay the same.' : T > s.S / 2 ? 'Less than half the time saved:\nRowan pays more than Halsey.' : 'More than half the time saved:\nHalsey pays more than Rowan.'}\nEmerson steps used: 80 % → 4, 90 % → 10,\n100 % → 20, then 1 % more for each 1 %.`;
});

/* L78 break-even and cash flow */
W.venture = el => setup(el, [seg('m', 'b', [['b', 'Break-even'], ['c', 'Cash flow']]), Nn('F', 'Fixed cost a month', 60000, '₹'), Nn('v', 'Variable cost each', 120, '₹'), Nn('p', 'Selling price', 200, '₹'), R('q', 'Sales a month', 1000, 0, 5000, '', 50), Nn('C', 'Opening cash', 200000, '₹'), R('g', 'Growth a month', 5, -10, 30, '%'), R('cr', 'Customers pay after', 2, 0, 4, 'months')], (s, box, out) => {
  show(s, { F: 'bc', v: 'bc', p: 'bc', q: 'bc', C: 'c', g: 'c', cr: 'c' }, s.m); const m = s.p - s.v, b = s.F / m;
  if (s.m === 'b') {
    const xm = Math.max(s.q, m > 0 ? Math.min(b * 1.6, 1e5) : 0, 100), pr = m * s.q - s.F;
    box.innerHTML = chart({ x: [0, xm], y: [0, Math.max(s.p * xm, s.F + s.v * xm) / 1000], xl: 'pieces a month', yl: '₹ thousand', l: 62, series: [{ p: [[0, 0], [xm, s.p * xm / 1000]] }, { p: [[0, s.F / 1000], [xm, (s.F + s.v * xm) / 1000]], c: 'o' }, { p: [[0, s.F / 1000], [xm, s.F / 1000]], c: 'd', dash: 1 }], pts: m > 0 ? [[b, b * s.p / 1000]] : [] }) + legend([['pri', 'sales'], ['acc', 'total cost'], ['soft', 'fixed cost']]);
    out.textContent = `Contribution = price − variable cost\n  = ₹ ${fmt(m)} a piece\n\n${m > 0 ? `Break-even = F/(p − v) = ${fmt(Math.ceil(b - 1e-9), 0)} pieces\n  = ₹ ${fmt(b * s.p, 0)} of sales\n\nAt ${s.q} pieces: ${pr >= 0 ? 'profit' : 'LOSS'} ₹ ${fmt(Math.abs(pr), 0)}\nMargin of safety = ${s.q > 0 ? fmt((s.q - b) / s.q * 100, 1) : '—'} %\nFull cost a piece = ₹ ${s.q ? fmt(s.F / s.q + s.v) : '—'}` : '⚠ Each piece is sold at a loss.\nSelling more makes it worse.'}\n\nThree ways to lower the break-even point:\ncut fixed cost, cut variable cost, raise price.`; return;
  }
  let c = s.C, q = s.q, cash = [[0, c / 1000]], prof = 0, low = c, lm = 0; const S = [];
  for (let i = 1; i <= 12; i++) { S.push(q * s.p); c += (S[i - 1 - s.cr] || 0) - s.F - q * s.v; prof += q * m - s.F; cash.push([i, c / 1000]); if (c < low) { low = c; lm = i; } q *= 1 + s.g / 100; }
  const ys = cash.map(a => a[1]);
  box.innerHTML = chart({ x: [0, 12], y: [Math.min(0, ...ys) * 1.1 - 1, Math.max(1, ...ys) * 1.1], l: 62, xl: 'month', yl: 'cash in hand, ₹ thousand', series: [{ p: cash }, { p: [[0, 0], [12, 0]], c: 'o', dash: 1 }], pts: cash.map(a => [a[0], a[1], 4, a[1] < 0 ? 'fa' : 'fp']) });
  out.textContent = `12 months\nProfit on paper = ₹ ${fmt(prof, 0)}\nCash at the end = ₹ ${fmt(c, 0)}\nLowest cash = ₹ ${fmt(low, 0)}${lm ? `, month ${lm}` : ''}\n\n${low < 0 ? `⚠ Cash runs out. You need another\n₹ ${fmt(-low, 0)} as working capital,\n${prof > 0 ? 'even though the business makes a profit.' : 'and the business is making a loss.'}` : 'Cash stays positive.'}\n\nMaterial and wages are paid at once, but\ncustomers pay after ${s.cr} month${s.cr === 1 ? '' : 's'}.\nFast growth with slow payment eats cash.`;
});

/* L79 ethics cases: [choice, safe, newspaper, fair, legal, comment] */
W.ethics = el => {
  const C = [
    ['Failed test report', 'A batch of brackets fails the strength test by 3 %. Delivery is due today. Your manager says "just write 100 %".', [['Write 100 %', 0, 0, 0, 0, 'This is falsifying a record. If a bracket\nbreaks, people are hurt and you signed for it.'], ['Report the true value and ask the customer to decide', 1, 1, 1, 1, 'Honest. The customer may accept a small\ndeviation in writing, or ask for new parts.\nEither way the risk is known.'], ['Say nothing and go on leave', 0, 0, 0, 0, 'Silence lets the unsafe batch go out.\nAvoiding a duty is also a choice.']]],
    ['Gift from a supplier', 'A supplier who is bidding for a tender offers you a new phone before Deepavali.', [['Accept, it is the season', 1, 0, 0, 0, 'A gift before a decision is a conflict of\ninterest, even if it does not change your mind.'], ['Refuse politely and tell your manager', 1, 1, 1, 1, 'Follows most company rules and protects you.\nThe bid can then be judged on merit.'], ['Accept, but choose another supplier', 1, 0, 0, 0, 'Still a hidden conflict of interest, and\nunfair to everyone who bid.']]],
    ['Copied drawing', 'A friend, now at another firm, asks for a drawing of your company\'s patented valve "for study".', [['Send it, he is a friend', 1, 0, 0, 0, 'Company drawings are confidential. A patent\nalso stops others making the valve without\npermission.'], ['Send the published patent number instead', 1, 1, 1, 1, 'A patent is public, so anyone may read it.\nMaking or selling the valve still needs a\nlicence.'], ['Send it with the title block removed', 1, 0, 0, 0, 'Hiding the source shows that you know it\nis wrong.']]],
    ['Oil in the drain', 'The shop empties used cutting oil into the storm drain at night. It saves ₹ 8,000 a month.', [['Ignore it, it is not your section', 0, 0, 0, 0, 'It harms wells and fields, breaks pollution\nlaw, and costs far more to clean up.'], ['Tell the supervisor in writing, with the cost of an authorised recycler', 1, 1, 1, 1, 'Start inside the company, offer a solution,\nkeep a record. If nothing changes, go to\nhigher management and then the authority.'], ['Post a video at once', 1, 0, 1, 0, 'The facts may be true, but going outside\nfirst is normally the last step, unless\nthere is immediate danger.']]]];
  setup(el, [Sel('c', 'Case', '0', C.map((c, i) => [String(i), c[0]])), seg('o', '0', [['0', 'Choice A'], ['1', 'Choice B'], ['2', 'Choice C']])], (s, box, out) => {
    const c = C[+s.c], o = c[2][+s.o], T = ['Safe for the public?', 'Happy to see it in the newspaper?', 'Fair if everyone did it?', 'Legal and within company rules?'];
    box.innerHTML = `<p style="margin:0 0 8px"><b>${c[0]}.</b> ${esc(c[1])}</p>` + c[2].map((q, i) => `<p style="margin:4px 0${i === +s.o ? ';font-weight:700;color:var(--pri2)' : ''}">${'ABC'[i]}. ${esc(q[0])}</p>`).join('');
    out.textContent = `Choice ${'ABC'[+s.o]}\n\n${T.map((t, i) => `${o[i + 1] ? '✓' : '✗'} ${t}`).join('\n')}\n\n${o[5]}\n\nQuick tests like these do not replace\nthinking, but a "no" to any of them means\nstop and talk to someone senior.`;
  });
};

/* L80 types of electric vehicle */
W.evtype = el => setup(el, [Sel('t', 'Vehicle', 'b', [['b', 'Battery electric (BEV)'], ['h', 'Hybrid, parallel (HEV)'], ['p', 'Plug-in hybrid (PHEV)'], ['f', 'Fuel cell (FCEV)']]), seg('m', 'c', [['c', 'Cruising'], ['a', 'Hard acceleration'], ['r', 'Braking'], ['g', 'Parked']]), R('e', 'Electric use', 15, 8, 25, 'kWh/100 km'), R('g', 'CO₂ per unit of electricity', 0.7, 0, 1, 'kg', 0.05), R('l', 'Petrol car', 18, 8, 28, 'km/l')], (s, box, out) => {
  const B = { bat: [165, 150, 'battery'], inv: [262, 150, 'inverter'], mot: [355, 150, 'motor'], whl: [412, 62, 'wheels'], eng: [262, 40, 'engine'], tank: [130, 40, s.t === 'f' ? 'H₂ tank' : 'fuel tank'], chg: [60, 150, 'charger'], fc: [262, 40, 'fuel cell'] }, has = { b: ['chg', 'bat', 'inv', 'mot', 'whl'], h: ['tank', 'eng', 'bat', 'inv', 'mot', 'whl'], p: ['tank', 'eng', 'chg', 'bat', 'inv', 'mot', 'whl'], f: ['tank', 'fc', 'bat', 'inv', 'mot', 'whl'] }[s.t];
  const el1 = [['bat', 'inv'], ['inv', 'mot'], ['mot', 'whl']], en = [['tank', 'eng'], ['eng', 'whl']], rg = [['whl', 'mot'], ['mot', 'inv'], ['inv', 'bat']], fc = [['tank', 'fc'], ['fc', 'inv'], ['inv', 'mot'], ['mot', 'whl']], ch = [['chg', 'bat']];
  const L = { b: { c: el1, a: el1, r: rg, g: ch }, h: { c: en, a: en.concat(el1), r: rg, g: [] }, p: { c: el1, a: en.concat(el1), r: rg, g: ch }, f: { c: fc, a: fc.concat([['bat', 'inv']]), r: rg, g: [] } }[s.t], on = L[s.m], all = L.a.concat(L.g), hw = 37, hh = 18;
  const ed = (a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], k = Math.min(dx ? (hw + 3) / Math.abs(dx) : 9, dy ? (hh + 3) / Math.abs(dy) : 9); return [a[0] + dx * k, a[1] + dy * k]; };
  let g = ''; all.forEach(q => { const a = B[q[0]], b = B[q[1]], p = ed(a, b), r = ed(b, a); g += line(p[0], p[1], r[0], r[1], 'd'); }); on.forEach(q => { const a = B[q[0]], b = B[q[1]], p = ed(a, b), r = ed(b, a); g += vec(p[0], p[1], r[0], r[1], 'o'); });
  has.forEach(k => { const q = B[k], act = on.some(x => x.includes(k)); g += rect(q[0] - hw, q[1] - hh, 2 * hw, 2 * hh, act ? 'fo' : 'fg') + text(q[0], q[1] + 5, q[2], act ? 'ot' : ''); });
  const ce = s.e * s.g * 10, cp = 2310 / s.l, T = { b: 'Only a battery drives the wheels.', h: 'Engine and motor can both drive. The battery\nis small and charges only from the engine\nand from braking.', p: 'A hybrid with a bigger battery and a plug:\nshort trips on electricity, long ones on fuel.', f: 'Hydrogen and air make electricity in the\nfuel cell. Only water leaves the exhaust.' }[s.t];
  const M = { c: s.t === 'h' ? 'Steady speed: the engine drives.' : s.t === 'f' ? 'The fuel cell feeds the motor.' : 'The battery feeds the motor.', a: s.t === 'b' ? 'Same path, much more current.' : 'Both sources work together.', r: 'REGENERATION: the motor acts as a generator\nand charges the battery.', g: s.t === 'b' || s.t === 'p' ? 'Charging from the mains.' : 'Nothing to plug in. Refuel at a pump.' }[s.m];
  box.innerHTML = svg(460, 190, g);
  out.textContent = `${T}\n\nNOW: ${M}\n\nCO₂ FROM DRIVING\nBEV    ${s.e} × ${s.g} × 10 = ${fmt(ce, 0)} g/km\n       (made at the power station)\nPetrol 2310/${s.l} = ${fmt(cp, 0)} g/km\n       (from the exhaust)\n${ce < cp ? `BEV is ${fmt((1 - ce / cp) * 100, 0)} % lower` : 'BEV is no better with this electricity'}\n\nCleaner power stations make every BEV on\nthe road cleaner. Making the battery adds\nCO₂ too; it is not counted here.`;
});

/* L81 tractive effort and range */
W.tractive = el => setup(el, [Nn('m', 'Mass with load', 1600, 'kg'), R('v', 'Speed', 60, 5, 140, 'km/h', 5), R('gr', 'Gradient', 0, 0, 20, '%'), R('a', 'Acceleration', 0, 0, 3, 'm/s²', 0.1), Nn('f', 'Rolling resistance', 0.012, ''), Nn('cd', 'Cd × area', 0.65, 'm²'), R('B', 'Battery', 40, 2, 100, 'kWh'), R('ef', 'Battery to wheel', 85, 60, 95, '%'), R('G', 'Gear ratio', 9, 1, 14, '', 0.5), R('r', 'Wheel radius', 0.3, 0.2, 0.5, 'm', 0.01)], (s, box, out) => {
  const v = s.v / 3.6, th = Math.atan(s.gr / 100), Fr = s.m * 9.81 * s.f * Math.cos(th), Fa = 0.5 * 1.2 * s.cd * v * v, Fg = s.m * 9.81 * Math.sin(th), Fi = s.m * s.a * 1.05, F = Fr + Fa + Fg + Fi, P = F * v / 1e3, wh = F / 3.6 / (s.ef / 100) + 300 / s.v, rg = s.B * 900 / wh, T = F * s.r / s.G / 0.97, N = v / s.r * 60 / 2 / PI * s.G;
  box.innerHTML = bars([['Rolling', Fr, 'fb', fmt(Fr, 0) + ' N'], ['Air drag', Fa, 'fb', fmt(Fa, 0) + ' N'], ['Gradient', Fg, 'fo', fmt(Fg, 0) + ' N'], ['Acceleration', Fi, 'fo', fmt(Fi, 0) + ' N'], ['TOTAL', F, 'fg', fmt(F, 0) + ' N']], { t: 'tractive effort needed at the wheels' });
  out.textContent = `Rolling   W·f·cos θ  = ${fmt(Fr, 0)} N\nAir       ½ρ·CdA·v²  = ${fmt(Fa, 0)} N\nGradient  W·sin θ    = ${fmt(Fg, 0)} N\nInertia   1.05·m·a   = ${fmt(Fi, 0)} N\nTractive effort      = ${fmt(F, 0)} N\n\nWheel power = F·v = ${fmt(P, 1)} kW\nMotor torque = ${fmt(T, 1)} N·m at ${fmt(N, 0)} rpm\n\n${s.a > 0 ? 'Range is worked out only for steady speed.\nSet acceleration to 0.' : `Energy = ${fmt(wh, 0)} Wh/km\n  (with 300 W for lights and electronics)\nRange ≈ 90 % of battery/energy\n  = ${fmt(rg, 0)} km at this steady speed`}\n\nDrag grows with the square of speed. Hills\nand stop-go traffic cut the range further.`;
});

/* L82 battery pack and charging */
W.pack = el => setup(el, [seg('m', 'p', [['p', 'Build a pack'], ['c', 'CC–CV charging']]), Sel('t', 'Cell', 'n', [['l', 'LFP: 3.2 V'], ['n', 'NMC: 3.6 V'], ['m', 'NiMH: 1.2 V'], ['a', 'Lead acid: 2.0 V']]), R('S', 'In series', 14, 1, 120, ''), R('P', 'In parallel', 6, 1, 50, ''), Nn('ah', 'Cell capacity', 5, 'Ah'), R('I', 'Load current', 30, 0, 300, 'A', 5), R('cr', 'Charging rate', 0.5, 0.1, 2, 'C', 0.1), R('ri', 'Cell resistance', 30, 5, 80, 'mΩ', 5)], (s, box, out) => {
  show(s, { t: 'p', S: 'p', P: 'p', ah: 'pc', I: 'p', cr: 'c', ri: 'c' }, s.m); const C = { l: [3.2, 160, 3.65], n: [3.6, 240, 4.2], m: [1.2, 80, 1.45], a: [2, 35, 2.4] }[s.t];
  if (s.m === 'p') {
    const V = C[0] * s.S, Q = s.ah * s.P, E = V * Q / 1e3, ns = Math.min(s.S, 12), np = Math.min(s.P, 6), w = 420 / ns; let g = '';
    for (let i = 0; i < ns; i++) { for (let j = 0; j < np; j++) g += rect(22 + i * w, 34 + j * 22, w - 8, 18, 'fb'); if (i < ns - 1) g += line(14 + (i + 1) * w, 43, 22 + (i + 1) * w, 43, 'o'); }
    box.innerHTML = svg(460, 70 + np * 22, g + text(22, 22, `series: ${s.S}${s.S > 12 ? ' (12 drawn)' : ''}`, 'ot', 'start') + text(438, 22, `parallel: ${s.P}${s.P > 6 ? ' (6 drawn)' : ''}`, 'bt', 'end') + text(230, 56 + np * 22, 'each column is one parallel group', 's'));
    out.textContent = `Pack ${s.S}S${s.P}P = ${s.S * s.P} cells\n\nVoltage  = ${s.S} × ${C[0]} = ${fmt(V, 1)} V\nCapacity = ${s.P} × ${s.ah} = ${fmt(Q, 1)} Ah\nEnergy   = V × Ah = ${fmt(E, 2)} kWh\nCell mass ≈ ${fmt(E * 1e3 / C[1], 1)} kg (${C[1]} Wh/kg)\nFull charge voltage ≈ ${fmt(C[2] * s.S, 1)} V\n\nAt ${s.I} A: ${fmt(s.I / Q, 2)} C, ${fmt(s.I / s.P, 1)} A a cell\n  lasts ${s.I ? fmt(Q / s.I * 60, 0) + ' min' : '—'}\n\nSeries adds voltage; parallel adds capacity.\n${V > 60 ? '⚠ Above 60 V DC: dangerous to touch.\n' : ''}A BMS must watch every series group.`; return;
  }
  const Q = Math.max(0.1, s.ah), I0 = s.cr * Q, r = s.ri / 1e3 * 5 / Q, ocv = z => 3.0 + 0.75 * z + 0.3 * Math.pow(z, 3) + 0.15 * (1 - Math.exp(-20 * z)); let z = 0, t = 0, A = [], Vv = [], tc = 0, zc = 0, n = 0; const dt = 0.005;
  while (t < 14 && z < 0.9999) { let I = I0, V = ocv(z) + I * r; if (V > 4.2) { if (!tc) { tc = t; zc = z; } V = 4.2; I = (4.2 - ocv(z)) / r; } if (n++ % 8 === 0) { A.push([t * 60, I]); Vv.push([t * 60, V]); } if (tc && I < Q / 20) break; z += I * dt / Q; t += dt; }
  const tm = t * 60 * 1.05, c0 = (tc || t) * 60;
  box.innerHTML = chart({ x: [0, tm], y: [2.8, 4.4], h: 210, xl: 'time, min', yl: 'cell voltage, V', series: [{ p: Vv }, { p: [[c0, 2.8], [c0, 4.4]], c: 'd', dash: 1 }], labels: [[c0, 2.9, 'CC ends, CV begins', -8, 0, 's', 'end']] }) + chart({ x: [0, tm], y: [0, I0 * 1.2], h: 190, xl: 'time, min', yl: 'current, A', series: [{ p: A, c: 'o' }] });
  out.textContent = `One NMC cell, ${Q} Ah, limit 4.2 V\n\n1 CONSTANT CURRENT ${fmt(I0, 1)} A\n  voltage rises to 4.2 V\n  after ${fmt(c0, 0)} min, ${fmt((tc ? zc : z) * 100, 0)} % full\n2 CONSTANT VOLTAGE 4.2 V\n  current falls; stop at C/20\nTotal ${fmt(t * 60, 0)} min, ${fmt(z * 100, 0)} % full\n\nThe last part is slow. That is why fast\nchargers quote the time to 80 %.\n\nNever trickle charge lithium cells and never\nexceed the voltage limit: fire risk.\nSimplified model.`;
});

/* L83 cost of ownership */
W.tco = el => setup(el, [Nn('dp', 'Extra price of the EV', 30000, '₹'), R('km', 'Travel a day', 30, 5, 200, 'km', 5), R('pp', 'Petrol price', 100, 60, 150, '₹/l'), R('kl', 'Petrol vehicle', 45, 8, 70, 'km/l'), R('u', 'Electric use', 3, 1, 25, 'kWh/100 km', 0.5), R('tf', 'Electricity price', 7, 0, 25, '₹/unit', 0.5), Nn('ms', 'Service saved a year', 1500, '₹'), R('bt', 'New battery after', 8, 3, 15, 'years'), Nn('bc', 'Battery cost', 40000, '₹')], (s, box, out) => {
  const D = s.km * 330, cp = D / s.kl * s.pp, ce = D * s.u / 100 * s.tf / 0.88, sv = cp - ce + s.ms, yr = lin(0, 12, 48).map(y => [y, (sv * y - s.dp - (y >= s.bt ? s.bc : 0)) / 1000]), pb = sv > 0 ? s.dp / sv : Infinity, y = yr.map(q => q[1]);
  box.innerHTML = chart({ x: [0, 12], y: [Math.min(0, ...y) * 1.1, Math.max(1, ...y) * 1.1], l: 64, xl: 'years', yl: 'EV ahead by, ₹ thousand', series: [{ p: yr }, { p: [[0, 0], [12, 0]], c: 'o', dash: 1 }] });
  out.textContent = `Two-wheeler to start with; type car values\nif you like.\n\nDistance = ${s.km} × 330 days = ${fmt(D, 0)} km/year\nPetrol      ₹ ${fmt(cp, 0)} a year (₹ ${fmt(cp / D, 2)}/km)\nElectricity ₹ ${fmt(ce, 0)} a year (₹ ${fmt(ce / D, 2)}/km)\n  12 % lost in charging\nService saved ₹ ${fmt(s.ms, 0)}\nSaving ₹ ${fmt(sv, 0)} a year\n\nExtra price recovered in ${pb < 30 ? fmt(pb, 1) + ' years' : 'never'}\nBattery bought after year ${s.bt}: the drop\nin the line.\n\nThe more you drive, the sooner it pays.\nPrices are examples: type today's values.\nLoan interest and resale are left out.`;
});

/* L84 charging and the grid */
W.station = el => setup(el, [seg('m', 'g', [['g', 'Load on the transformer'], ['s', 'Size a station']]), R('n', 'EVs in the apartments', 30, 0, 100, ''), R('e', 'Energy each needs', 8, 1, 40, 'kWh'), R('p', 'Charger power', 3.3, 1, 11, 'kW', 0.1), chk('sm', 'Smart charging after 11 pm'), Nn('tr', 'Transformer', 160, 'kW'), R('v', 'Vehicles a day', 60, 5, 300, '', 5), R('ev', 'Energy a vehicle', 20, 2, 60, 'kWh'), R('pc', 'Fast charger', 30, 7, 120, 'kW'), R('h', 'Open', 16, 6, 24, 'h'), R('ut', 'Time in use', 50, 20, 90, '%', 5)], (s, box, out) => {
  show(s, { n: 'g', e: 'g', p: 'g', sm: 'g', tr: 'g', v: 's', ev: 's', pc: 's', h: 's', ut: 's' }, s.m);
  if (s.m === 's') {
    const one = s.pc * 0.9 * s.h * s.ut / 100, c = s.v * s.ev / one, n = Math.max(1, Math.ceil(c - 1e-9));
    box.innerHTML = bars([['Energy a day', s.v * s.ev, 'fb', fmt(s.v * s.ev, 0) + ' kWh'], ['One charger gives', one, 'fo', fmt(one, 0) + ' kWh']]);
    out.textContent = `Energy needed = ${s.v} × ${s.ev} = ${fmt(s.v * s.ev, 0)} kWh/day\n\nOne charger = P × 0.9 × hours × use\n  = ${s.pc} × 0.9 × ${s.h} × ${s.ut / 100}\n  = ${fmt(one, 0)} kWh/day\n\nChargers needed = ${fmt(c, 2)} → ${n}\nTime for one vehicle ≈ ${fmt(s.ev / s.pc / 0.9 * 60, 0)} min\nConnected load ≈ ${fmt(n * s.pc, 0)} kW\n\nA higher use figure needs fewer chargers but\nmakes people queue. 0.9 allows for the\ncurrent tapering near full charge.`; return;
  }
  const base = [45, 40, 38, 36, 38, 50, 72, 85, 80, 70, 65, 66, 70, 70, 66, 64, 70, 85, 110, 125, 128, 120, 95, 65], ev = Array(24).fill(0), hrs = s.e / s.p;
  for (let i = 0; i < s.n; i++) { const st = s.sm ? 23 + (i % 3) * Math.max(0, Math.min(2, (7.5 - hrs) / 2)) : 18 + (i % 3); for (let k = 0; k < hrs - 1e-9; k += 0.1) ev[Math.floor(st + k + 1e-6) % 24] += s.p * Math.min(0.1, hrs - k); }
  const T = base.map((b, i) => b + ev[i]), pk = Math.max(...T), w = 17, ym = Math.max(pk, s.tr) * 1.12, Y = v => 220 - 200 * v / ym; let g = '';
  T.forEach((t, i) => { const h = (i + 6) % 24; g += rect(42 + i * w, Y(base[h]), w - 3, 220 - Y(base[h]), 'fb') + rect(42 + i * w, Y(T[h]), w - 3, Y(base[h]) - Y(T[h]), 'fo'); if (i % 3 === 0) g += text(50 + i * w, 238, h, 's'); });
  g += `<line x1="38" x2="452" y1="${Y(s.tr)}" y2="${Y(s.tr)}" style="stroke:var(--ink);stroke-width:2;stroke-dasharray:6 4"/>` + text(44, Y(s.tr) - 6, 'transformer limit', 's', 'start') + text(245, 256, 'hour of the day', 's');
  box.innerHTML = svg(460, 262, g) + legend([['pri', 'homes'], ['acc', 'EV charging']]);
  out.textContent = `Energy for EVs = ${s.n} × ${s.e} = ${fmt(s.n * s.e, 0)} kWh a day\nEach charges for ${fmt(hrs, 1)} h\n\nPeak without EVs = ${Math.max(...base)} kW\nPeak with EVs    = ${fmt(pk, 0)} kW\nTransformer      = ${s.tr} kW\n${pk > s.tr ? '⚠ OVERLOADED' : '✓ within the limit'}\n\n${s.sm ? 'Smart charging moves the load to the night,\nwhen the grid has spare capacity.' : 'Everybody plugs in after work, on top of the\nevening peak. Now tick smart charging.'}\n\nSame energy, different time. A lower night\ntariff persuades owners to wait.`;
});

/* L85 transformations and Bresenham circle */
W.trans = el => setup(el, [seg('m', 't', [['t', '2D transformations'], ['b', 'Bresenham’s circle']]), R('tx', 'Move x', 0, -40, 40, '', 5), R('ty', 'Move y', 0, -40, 40, '', 5), R('a', 'Rotate', 30, -180, 180, '°', 5), R('s', 'Scale', 1.5, 0.25, 2, '', 0.25), Sel('o', 'Rotate and scale', 'r', [['r', 'about the origin'], ['p', 'about corner A']]), R('r', 'Radius', 8, 3, 14, 'pixels')], (s, box, out) => {
  show(s, { tx: 't', ty: 't', a: 't', s: 't', o: 't', r: 'b' }, s.m);
  if (s.m === 'b') {
    let x = 0, y = s.r, d = 3 - 2 * s.r; const T = [], S = [];
    while (x <= y) { T.push([x, y, d]); [[x, y], [y, x], [-x, y], [-y, x], [x, -y], [y, -x], [-x, -y], [-y, -x]].forEach((q, i) => S.push([q[0], q[1], i === 0])); if (d < 0) d += 4 * x + 6; else { d += 4 * (x - y) + 10; y--; } x++; }
    const n = 2 * s.r + 3, k = 300 / n, c = 230;
    box.innerHTML = svg(460, 320, S.sort((a, b) => a[2] - b[2]).map(q => rect(c + q[0] * k - k / 2, 160 - q[1] * k - k / 2, k - 1, k - 1, q[2] ? 'fa' : 'fb')).join('') + circ(c, 160, s.r * k, 'cl'));
    out.textContent = `Start x = 0, y = r, d = 3 − 2r = ${3 - 2 * s.r}\n\n  x   y    d\n${T.map(q => `${lpad(q[0], 3)} ${lpad(q[1], 3)} ${lpad(q[2], 4)}`).join('\n')}\n\nd < 0:  x + 1,         d + 4x + 6\nd ≥ 0:  x + 1, y − 1,  d + 4(x − y) + 10\nStop when x > y.\n\nOnly one eighth (orange) is calculated; the\nrest comes from symmetry. Whole numbers\nonly, so it is fast.`; return;
  }
  const P = [[10, 10], [40, 10], [10, 30]], c = Math.cos(rad(s.a)), q = Math.sin(rad(s.a)), px = s.o === 'p' ? 10 : 0, py = px, M = [[s.s * c, -s.s * q, px - s.s * (c * px - q * py) + s.tx], [s.s * q, s.s * c, py - s.s * (q * px + c * py) + s.ty]], Q = P.map(p => M.map(m => m[0] * p[0] + m[1] * p[1] + m[2])), k = Math.min(3.4, 135 / Math.max(...P.concat(Q).flat().map(Math.abs))), X = v => 230 + v * k, Y = v => 160 - v * k, poly = (A, z) => `<polygon class="${z}" points="${pts(A.map(a => [X(a[0]), Y(a[1])]))}"/>`;
  box.innerHTML = svg(460, 320, line(10, 160, 450, 160, 'd') + line(230, 8, 230, 312, 'd') + text(446, 152, 'x', 's') + text(242, 18, 'y', 's') + poly(P, 'fb') + poly(Q, 'fo') + ['A', 'B', 'C'].map((t, i) => text(X(P[i][0]) - (i === 1 ? -10 : 10), Y(P[i][1]) + (i === 2 ? 0 : 14), t, 'bt') + text(X(Q[i][0]) + 10, Y(Q[i][1]) - 6, t + '′', 'ot')).join(''));
  const f = x => lpad((Math.abs(x) < 0.005 ? 0 : x).toFixed(2), 7);
  out.textContent = `Combined (concatenated) matrix\n│${f(M[0][0])}${f(M[0][1])}${f(M[0][2])} │\n│${f(M[1][0])}${f(M[1][1])}${f(M[1][2])} │\n│${f(0)}${f(0)}${f(1)} │\n\n${['A', 'B', 'C'].map((t, i) => `${t} (${P[i].join(', ')}) → (${fmt(Q[i][0], 1)}, ${fmt(Q[i][1], 1)})`).join('\n')}\n\nArea becomes s² = ${fmt(s.s * s.s, 2)} times.\n${s.o === 'p' ? 'About a corner: move the corner to the\norigin, rotate and scale, then move it back.' : 'About the origin the shape also swings\naway from its place.'}\nThe order of operations matters.`;
});

/* L86 MRP and Opitz */
W.mrp = el => {
  const O = [['L/D up to 0.5', 'L/D 0.5 to 3', 'L/D 3 and more'], ['smooth', 'stepped to one end', 'one end, with thread', 'one end, with groove', 'stepped to both ends', 'both ends, with thread', 'both ends, with groove', 'functional taper', 'operating thread'], ['no bore', 'smooth or stepped, one end', 'one end, with thread', 'one end, with groove', 'stepped, both ends', 'both ends, with thread', 'both ends, with groove', 'functional taper', 'operating thread'], ['none', 'plane or curved outside', 'planes spaced round a circle', 'outside slot or groove', 'outside spline', 'outside spline with slot', 'inside plane or slot', 'inside spline', 'inside and outside spline'], ['none', 'axial holes', 'axial holes on a pitch circle', 'radial holes', 'axial and radial holes', 'axial and radial, on circle', 'spur gear teeth', 'bevel gear teeth', 'other gear teeth']], op = i => O[i].map((t, j) => [String(j), j + ' ' + t]);
  setup(el, [seg('m', 'm', [['m', 'MRP table'], ['o', 'Opitz code']]), Nn('oh', 'In stock', 80, ''), R('lt', 'Lead time', 2, 0, 4, 'weeks'), R('lot', 'Lot size (1 = as needed)', 100, 1, 300, ''), R('ss', 'Safety stock', 0, 0, 100, '', 5), Nn('w3', 'Need in week 3', 60, ''), Nn('w4', 'week 4', 50, ''), Nn('w6', 'week 6', 120, ''), Nn('w8', 'week 8', 90, ''), Sel('a', '1 Class', '1', op(0)), Sel('b', '2 Outside', '2', op(1)), Sel('c', '3 Inside', '0', op(2)), Sel('d', '4 Plane surfaces', '3', op(3)), Sel('e', '5 Holes, teeth', '0', op(4))], (s, box, out) => {
    show(s, { oh: 'm', lt: 'm', lot: 'm', ss: 'm', w3: 'm', w4: 'm', w6: 'm', w8: 'm', a: 'o', b: 'o', c: 'o', d: 'o', e: 'o' }, s.m);
    if (s.m === 'o') {
      const k = [s.a, s.b, s.c, s.d, s.e].map(Number), L = [60, 170, 330][k[0]], D = [150, 90, 60][k[0]], x0 = 230 - L / 2, one = k[1] >= 1, two = k[1] >= 4 && k[1] <= 6, h = D / 3;
      const prof = [[x0, two ? h : D / 2], [x0 + L * 0.25, two ? h : D / 2], [x0 + L * 0.25, D / 2], [x0 + L * 0.7, D / 2], [x0 + L * 0.7, one ? (k[1] === 7 ? D / 2 : h) : D / 2], [x0 + L, one ? h : D / 2]];
      let g = line(x0 - 20, 110, x0 + L + 20, 110, 'cl') + `<polygon class="fb" points="${pts(prof.map(p => [p[0], 110 - p[1]]).concat(prof.slice().reverse().map(p => [p[0], 110 + p[1]])))}"/>`;
      if ([2, 5, 8].includes(k[1])) for (let i = 0; i < 6; i++) g += line(x0 + L * (0.74 + i * 0.045), 110 - h, x0 + L * (0.72 + i * 0.045), 110 + h, 'd');
      if (k[2]) { const t = k[2] >= 4 && k[2] <= 6; g += `<rect x="${t ? x0 : x0 + L * 0.5}" y="${110 - D / 8}" width="${t ? L : L * 0.5}" height="${D / 4}" style="fill:var(--card);stroke:var(--pri);stroke-dasharray:5 3"/>`; }
      if (k[3]) g += rect(x0 + L * 0.35, 110 - D / 2, L * 0.2, D / 7, 'fo'); if (k[4] && k[4] < 6) g += circ(x0 + L * 0.3, 110 + D / 4, 6, 'fo'); if (k[4] >= 6) for (let i = 0; i < 9; i++) g += line(x0 + L * 0.27, 110 - D / 2 + D * (i + 0.5) / 9, x0 + L * 0.68, 110 - D / 2 + D * (i + 0.5) / 9, 'o');
      box.innerHTML = svg(460, 220, g + text(230, 212, 'sketch only, orange = fourth and fifth digits', 's'));
      out.textContent = `GEOMETRICAL CODE  ${k.join('')}\n\n${['Part class     ', 'Outside shape  ', 'Inside shape   ', 'Plane surfaces ', 'Holes and teeth'].map((t, i) => `${k[i]}  ${t}\n     ${O[i][k[i]]}`).join('\n')}\n\nDigits 6–9 (supplementary code) add\ndiameter, material, raw shape and accuracy.\n\nParts with nearly the same code form a\nfamily and share one machine cell.\nRotational parts only, shortened wording.`; return;
    }
    const g = [0, 0, s.w3, s.w4, 0, s.w6, 0, s.w8], n = 8, oh = [], net = [], rec = [], rel = Array(n).fill(0); let h = s.oh, late = 0;
    for (let i = 0; i < n; i++) { let q = 0; const need = g[i] + s.ss - h; if (need > 0) { q = Math.ceil(need / s.lot) * s.lot; if (i - s.lt >= 0) rel[i - s.lt] += q; else late += q; } net.push(Math.max(0, need)); rec.push(q); h = h + q - g[i]; oh.push(h); }
    const row = (t, a) => `<tr><td>${t}</td>${a.map(x => `<td style="text-align:right">${x || (t === 'In stock at end' ? 0 : '')}</td>`).join('')}</tr>`;
    box.innerHTML = '<div style="overflow-x:auto"><table style="font-size:13px"><tr><th>Week</th>' + g.map((x, i) => `<th>${i + 1}</th>`).join('') + '</tr>' + row('Gross need', g) + row('Net need', net) + row('Order arrives', rec) + row('In stock at end', oh) + row('Release order', rel) + '</table></div>';
    out.textContent = `For each week\nNet need = gross need + safety stock\n           − stock at the start\nOrder = net need rounded up to lots of ${s.lot}\nRelease it ${s.lt} week${s.lt === 1 ? '' : 's'} before it is needed.\n\nOrders released: ${rel.reduce((a, b) => a + b, 0) + late}\nAverage stock: ${fmt(oh.reduce((a, b) => a + b, 0) / n, 0)} pieces\n${late ? `⚠ ${late} should have been ordered before\nweek 1. Expedite, or change the MPS.` : '✓ All orders can be released in time.'}\n\nMRP needs three inputs: the master schedule,\nthe bill of materials and stock records.`;
  });
};

/* L87, L105 G-code simulator. Programs: name, t turning / m milling, stock size, text */
const PROG = {
  t1: ['Turning: linear and circular', 't', [40, 70], 'O1001 (PLAIN PROFILE)\nG21 G40 G99\nG28 U0 W0\nT0101\nM03 S1200\nG00 X16 Z2\nG01 Z0 F0.15\nG03 X20 Z-2 R2\nG01 Z-20\nG02 X30 Z-25 R5\nG01 Z-35\nX36 Z-45\nZ-50\nX42\nG28 U0 W0\nM05\nM30'],
  t2: ['Turning: stock removal G71, G70', 't', [40, 80], 'O1002 (STOCK REMOVAL)\nG21 G40 G99\nT0101\nM03 S1000\nG00 X42 Z2\nG71 U1.5 R0.5\nG71 P80 Q150 U0.5 W0.1 F0.25\nN80 G00 X16\nN90 G01 Z0 F0.1\nN100 X20 Z-2\nN110 Z-20\nN120 X26\nN130 Z-40\nN140 X36 Z-50\nN150 X42\nG70 P80 Q150\nG28 U0 W0\nM05\nM30'],
  t3: ['Turning: groove and thread G76', 't', [24, 60], 'O1003 (GROOVE AND THREAD M24 X 2)\nG21 G40 G99\nT0202 (3 MM GROOVE TOOL)\nM03 S500\nG00 X28 Z-33\nG01 X20 F0.05\nG04 X1\nG00 X28\nG28 U0 W0\nT0303 (THREAD TOOL)\nM03 S500\nG00 X28 Z4\nG76 P020060 Q100 R0.05\nG76 X21.55 Z-31 P1226 Q300 F2\nG28 U0 W0\nM05\nM30'],
  m1: ['Milling: groove, G01 to G03', 'm', [100, 100], 'O2001 (GROOVE 4 DEEP)\nG21 G94 G90 G17\nG54\nT1 M06\nM03 S1500\nG00 X20 Y20 Z5\nG01 Z-4 F60\nG01 X70 F150\nG03 X80 Y30 R10\nG01 Y70\nG03 X70 Y80 R10\nG01 X30\nG03 X20 Y70 R10\nG01 Y20\nG00 Z50\nM05\nM30'],
  m2: ['Milling: drilling and tapping cycles', 'm', [100, 100], 'O2002 (CANNED CYCLES)\nG21 G94 G90 G17 G54\nT1 M06 (8.5 DRILL)\nM03 S900\nG00 X20 Y20 Z5\nG83 X20 Y20 Z-22 R2 Q5 F80\nX80\nY80\nX20\nG80\nT2 M06 (M10 TAP)\nM03 S200\nG84 X20 Y20 Z-18 R5 F300\nX80\nY80\nX20\nG80\nG00 Z50\nM05\nM30'],
  m3: ['Milling: subprogram', 'm', [100, 100], 'O2003 (FOUR SQUARES)\nG21 G94 G90 G17 G54\nT1 M06\nM03 S1500\nG00 X15 Y15 Z5\nM98 P3000\nG00 X60 Y15\nM98 P3000\nG00 X60 Y60\nM98 P3000\nG00 X15 Y60\nM98 P3000\nG00 Z50\nM05\nM30\nO3000 (ONE SQUARE)\nG01 Z-3 F60\nG91 G01 X25 F150\nY25\nX-25\nY-25\nG90 G00 Z5\nM99']
};
const KNOWN = [0, 1, 2, 3, 4, 17, 18, 19, 20, 21, 28, 40, 41, 42, 43, 49, 50, 54, 55, 56, 57, 80, 81, 82, 83, 84, 90, 91, 94, 95, 96, 97, 98, 99];
function gparse(src, lathe) {
  const L = src.split('\n').map(t => ({ t, w: [...t.replace(/\(.*?\)/g, '').toUpperCase().matchAll(/([A-Z])\s*(-?\d*\.?\d+)/g)].map(m => [m[1], +m[2]]) }));
  const E = [], M = [], sub = {}, s = { x: lathe ? 60 : 0, y: 0, z: lathe ? 20 : 50, g: 0, f: 0, abs: true, sp: 0, s: 0, cyc: null }; let time = 0, steps = 0, dep71 = 1, g76 = false, ended = false;
  const err = (i, m) => { if (!E.some(e => e[0] === i && e[1] === m)) E.push([i, m]); }, word = (l, c) => { const q = l.w.find(v => v[0] === c); return q ? q[1] : undefined; }, findN = n => L.findIndex(q => q.w[0] && q.w[0][0] === 'N' && q.w[0][1] === n);
  L.forEach((l, i) => { const o = l.w.find(q => q[0] === 'O'); if (o && i > 0) sub[o[1]] = i; });
  /* points of a move. Lathe points are [X diameter, Z]; arcs are worked out in the Z–X(radius) plane */
  const path = (g, a, b, r, ij) => {
    if (g < 2) return [a, b]; const p = lathe ? [a[1], a[0] / 2] : a, q = lathe ? [b[1], b[0] / 2] : b, cw = g === 2; let cx, cy, Rr;
    if (r !== undefined) { const dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy); if (d > 2 * Math.abs(r) + 0.02 || d < 1e-6) return null; const h = Math.sqrt(Math.max(0, r * r - d * d / 4)), k = (cw ? -1 : 1) * (r < 0 ? -1 : 1); cx = (p[0] + q[0]) / 2 - k * dy / d * h; cy = (p[1] + q[1]) / 2 + k * dx / d * h; Rr = Math.abs(r); }
    else { cx = p[0] + ij[0]; cy = p[1] + ij[1]; Rr = Math.hypot(ij[0], ij[1]); if (Math.abs(Math.hypot(q[0] - cx, q[1] - cy) - Rr) > 0.05) return null; }
    const a1 = Math.atan2(p[1] - cy, p[0] - cx); let a2 = Math.atan2(q[1] - cy, q[0] - cx); if (cw) while (a2 >= a1 - 1e-9) a2 -= 2 * PI; else while (a2 <= a1 + 1e-9) a2 += 2 * PI;
    return lin(a1, a2, 20).map(t => { const u = cx + Rr * Math.cos(t), v = cy + Rr * Math.sin(t); return lathe ? [v * 2, u] : [u, v]; });
  };
  const move = (i, g, nx, ny, nz, r, ij, k) => {
    const a = lathe ? [s.x, s.z] : [s.x, s.y], b = lathe ? [nx, nz] : [nx, ny]; let p = path(g, a, b, r, ij || [0, 0]); if (!p) { err(i, 'arc radius or centre does not fit these points'); p = [a, b]; }
    let d = lathe ? 0 : Math.abs(nz - s.z); for (let j = 1; j < p.length; j++) d += lathe ? Math.hypot((p[j][0] - p[j - 1][0]) / 2, p[j][1] - p[j - 1][1]) : Math.hypot(p[j][0] - p[j - 1][0], p[j][1] - p[j - 1][1]);
    if (g > 0) { if (!s.f) err(i, 'cutting move without a feed F'); if (!s.sp) err(i, 'cutting move with the spindle stopped'); if (s.f) time += d / (lathe ? s.f * Math.max(s.sp, 1) : s.f); } else time += d / 8000;
    M.push({ i, g, p, z: nz, z0: s.z, k: k || '' }); s.x = nx; s.y = ny; s.z = nz;
  };
  const profile = (a, b) => { for (let i = a; i <= b; i++) { const l = L[i], g = l.w.find(q => q[0] === 'G'); if (g && g[1] <= 3) s.g = g[1]; const F = word(l, 'F'); if (F) s.f = F; const X = word(l, 'X'), Z = word(l, 'Z'), U = word(l, 'U'), V = word(l, 'W'); if ([X, Z, U, V].some(v => v !== undefined)) move(i, s.g, X !== undefined ? X : U !== undefined ? s.x + U : s.x, 0, Z !== undefined ? Z : V !== undefined ? s.z + V : s.z, word(l, 'R'), [word(l, 'K') || 0, word(l, 'I') || 0]); } };
  const rough = (i, l) => { // G71: passes parallel to Z, then one pass along the profile
    const a = findN(word(l, 'P')), b = findN(word(l, 'Q')); if (a < 0 || b < 0) { err(i, 'P and Q must match N numbers below'); return i; } const u = word(l, 'U') || 0, wz = word(l, 'W') || 0; s.f = word(l, 'F') || s.f;
    const keep = { ...s }, m0 = M.length, t0 = time, e0 = E.length; profile(a, b); const C = M.splice(m0).flatMap(m => m.p); Object.assign(s, keep); time = t0; E.length = e0; const st = s.x, zs = s.z, mn = Math.min(...C.map(c => c[0])) + u, zEnd = Math.min(...C.map(c => c[1])) + wz;
    for (let d = st - 2 * dep71, n = 0; n < 80; n++, d -= 2 * dep71) { const dd = Math.max(d, mn); let z = null; for (let j = 1; j < C.length; j++) { const p = C[j - 1], q = C[j]; if (p[0] + u <= dd + 1e-9 && q[0] + u > dd + 1e-9) { z = p[1] + (q[1] - p[1]) * Math.max(0, dd - u - p[0]) / (q[0] - p[0]) + wz; break; } } if (z === null) z = zEnd; move(i, 0, dd, 0, zs); if (z < zs) { move(i, 1, dd, 0, z); move(i, 0, Math.min(st, dd + 1), 0, z); } move(i, 0, s.x, 0, zs); if (dd <= mn + 1e-9) break; }
    C.forEach((c, j) => { if (j === 0) move(i, 0, c[0] + u, 0, zs); else move(i, 1, c[0] + u, 0, Math.min(zs, c[1] + wz)); }); move(i, 0, st, 0, s.z); move(i, 0, st, 0, zs); return b;
  };
  const run = (from, depth) => {
    for (let i = from; i < L.length; i++) {
      if (++steps > 3000) { err(i, 'too many steps'); return; } const l = L[i], w = l.w; if (!w.length) { if (l.t.trim() && !/^\s*(\(|%)/.test(l.t)) err(i, 'cannot read this line'); continue; } if (w[0][0] === 'O' && i > from) return;
      const G = w.filter(q => q[0] === 'G').map(q => q[1]), Mc = w.filter(q => q[0] === 'M').map(q => q[1]), X = word(l, 'X'), Y = word(l, 'Y'), Z = word(l, 'Z'), U = word(l, 'U'), V = word(l, 'W'), F = word(l, 'F'), S = word(l, 'S');
      if (lathe && G.includes(71)) { if (word(l, 'P') === undefined) dep71 = U || 1; else i = rough(i, l); continue; }
      if (lathe && G.includes(70)) { const a = findN(word(l, 'P')), b = findN(word(l, 'Q')), st = [s.x, s.z]; if (a < 0 || b < 0) { err(i, 'P and Q must match N numbers'); continue; } profile(a, b); move(i, 0, Math.max(s.x, st[0]), 0, s.z); move(i, 0, st[0], 0, st[1]); continue; }
      if (lathe && G.includes(76)) { if (X === undefined) { g76 = true; continue; } if (!g76) err(i, 'this control needs two G76 lines'); g76 = false; const z0 = s.z, x0 = s.x, h = (word(l, 'P') || 1000) / 1000, q1 = (word(l, 'Q') || 200) / 1000; s.f = F || 1; for (let n = 1; n < 40; n++) { const dp = Math.min(h, q1 * Math.sqrt(n)), xx = X + 2 * (h - dp); move(i, 0, xx, 0, z0); move(i, 1, xx, 0, Z, undefined, null, 'thread'); move(i, 0, x0, 0, Z); move(i, 0, x0, 0, z0); if (dp >= h - 1e-9) break; } continue; }
      if (Mc.includes(98)) { const P = word(l, 'P'); let k = word(l, 'L') || 1; if (sub[P] === undefined) err(i, 'no subprogram O' + P); else if (depth > 4) err(i, 'subprograms nested too deep'); else while (k-- > 0) run(sub[P], depth + 1); continue; }
      if (Mc.includes(99)) return; if (S !== undefined) { s.s = S; if (s.sp) s.sp = S; } if (Mc.includes(3) || Mc.includes(4)) { s.sp = s.s; if (!s.sp) err(i, 'spindle started without S'); } if (Mc.includes(5)) s.sp = 0; if (F !== undefined) s.f = F;
      G.forEach(g => { if (g === 90) s.abs = true; if (g === 91) s.abs = false; if (g <= 3) { s.g = g; s.cyc = null; } if (g === 80) s.cyc = null; if (!lathe && g >= 81 && g <= 84) s.cyc = { g, z: Z }; if (!KNOWN.includes(g)) err(i, 'G' + g + ' is not known to this simulator'); });
      if (Mc.includes(30) || Mc.includes(2)) { ended = true; return; } if (G.includes(4)) { time += (X || (word(l, 'P') || 0) / 1000) / 60; continue; } if (G.includes(28)) { if (lathe) move(i, 0, 60, 0, 20); else move(i, 0, s.x, s.y, 50); continue; } if ([X, Y, Z, U, V].every(v => v === undefined)) continue;
      const inc = !lathe && !s.abs, nx = X !== undefined ? (inc ? s.x + X : X) : lathe && U !== undefined ? s.x + U : s.x, ny = Y !== undefined ? (inc ? s.y + Y : Y) : s.y;
      if (s.cyc) { move(i, 0, nx, ny, s.z); if (!s.f) err(i, 'cycle without a feed F'); if (!s.sp) err(i, 'cycle with the spindle stopped'); time += 2 * Math.abs(s.cyc.z || 0) / Math.max(1, s.f); M.push({ i, g: 1, p: [[nx, ny], [nx, ny]], z: s.cyc.z, z0: s.z, k: 'hole', c: s.cyc.g }); continue; }
      const nz = Z !== undefined ? (inc ? s.z + Z : Z) : lathe && V !== undefined ? s.z + V : s.z, r = word(l, 'R'), I = word(l, 'I'), J = word(l, 'J'), K = word(l, 'K'); if (s.g > 1 && [r, I, J, K].every(v => v === undefined)) err(i, 'arc needs R, or I, J, K'); move(i, s.g, nx, ny, nz, r, lathe ? [K || 0, I || 0] : [I || 0, J || 0]);
    }
  };
  run(0, 0); if (!ended) err(L.length - 1, 'no M30 at the end'); return { L, M, E, time };
}
W.gcode = el => {
  lab(el);
  const c = div(el, 'ctl', '<label>Program <select>' + Object.entries(PROG).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('') + '</select></label> '), b = document.createElement('button'); b.textContent = 'Restore the program'; c.appendChild(b);
  const row = div(el, 'row'), box = div(row), rt = div(row), ta = document.createElement('textarea'); ta.setAttribute('aria-label', 'CNC program'); ta.spellcheck = false; ta.style.cssText = 'width:100%;box-sizing:border-box;height:360px;font:13px/1.45 ui-monospace,Consolas,monospace;padding:8px;border:1px solid var(--rule);border-radius:8px;background:var(--card);color:var(--ink)'; rt.appendChild(ta);
  const out = div(el, 'out'); let key = 't1', G = null, n = 0, fr = 1;
  const draw = () => {
    const P = PROG[key], lathe = P[1] === 't', [A, B] = P[2], Mv = G.M, upto = Math.min(n, Mv.length), cur = Mv[upto - 1]; let X, Y, g = '';
    if (lathe) { const k = Math.min(330 / (B + 8), 135 / (A / 2 + 6)), x0 = 385; X = p => x0 + p[1] * k; Y = p => 170 - p[0] / 2 * k; g += rect(X([0, -B]), Y([A, 0]), B * k, A / 2 * k, 'fg') + rect(X([0, -B]) - 14, Y([A + 10, 0]), 14, (A + 10) / 2 * k, 'fi') + line(X([0, -B]) - 24, 170, 450, 170, 'cl') + text(440, 188, '+Z', 's') + text(400, 18, '+X', 's') + text(230, 206, 'upper half shown; X is a diameter', 's'); }
    else { const k = 290 / Math.max(A, B); X = p => 85 + p[0] * k; Y = p => 305 - p[1] * k; g += rect(X([0, 0]), Y([0, B]), A * k, B * k, 'fg') + text(X([A, 0]) + 12, 310, '+X', 's', 'start') + text(74, Y([0, B]) + 8, '+Y', 's', 'end'); }
    for (let i = 0; i < upto; i++) {
      const m = Mv[i], last = i === upto - 1; if (m.k === 'hole') { g += circ(X(m.p[0]), Y(m.p[0]), m.c === 84 ? 16 : 11, m.c === 84 ? 'b' : 'fo'); continue; }
      let p = m.p; if (last && fr < 1) p = p.length > 2 ? p.slice(0, Math.max(2, Math.ceil(p.length * fr))) : [p[0], [p[0][0] + (p[1][0] - p[0][0]) * fr, p[0][1] + (p[1][1] - p[0][1]) * fr]];
      const q = p.map(v => [Math.max(8, Math.min(452, X(v))), Math.max(6, Math.min(318, Y(v)))]), cut = m.g > 0 && (lathe || m.z < 0);
      g += `<polyline points="${pts(q)}" style="fill:none;stroke:var(--${cut ? 'pri' : 'acc'});${cut ? `stroke-width:${!lathe ? 8 : m.k === 'thread' ? 1.4 : 2.2};stroke-linecap:round;stroke-linejoin:round${lathe ? '' : ';opacity:.75'}` : 'stroke-width:1.2;stroke-dasharray:5 4'}"/>`; if (last) g += circ(q[q.length - 1][0], q[q.length - 1][1], 6, 'fa');
    }
    box.innerHTML = svg(460, lathe ? 214 : 322, g) + legend([['pri', 'cutting'], ['acc', 'rapid, or clear of the work']]); const e = cur && cur.p[cur.p.length - 1];
    out.textContent = `Move ${upto} of ${Mv.length}${cur ? `     block: ${G.L[cur.i].t.trim()}` : ''}\n${cur ? (lathe ? `Tool at X${fmt(e[0], 2)} Z${fmt(e[1], 2)}` : `Tool at X${fmt(e[0], 2)} Y${fmt(e[1], 2)} Z${fmt(cur.z, 2)}`) : ''}\nMachine time about ${fmt(G.time, 1)} min\n\n${G.E.length ? 'CHECK THESE LINES\n' + G.E.slice(0, 6).map(q => `⚠ line ${q[0] + 1} "${G.L[q[0]].t.trim()}": ${q[1]}`).join('\n') : '✓ This simple checker found no errors.'}\n\nChange any number in the program and watch the path. Delete an F or the M03 line to see an error.\nThis is a drawing aid. It does not know your machine, tool sizes or clamps: always use graphics, dry run and single block on the machine.`;
  };
  const go = () => { G = gparse(ta.value, PROG[key][1] === 't'); n = G.M.length; fr = 1; draw(); }, load = k => { key = k; ta.value = PROG[k][3]; $('select', c).value = k; go(); };
  $('select', c).onchange = e => load(e.target.value); b.onclick = () => load(key); ta.oninput = go; ta.onkeydown = e => e.stopPropagation();
  animCtl(c, el, dt => { if (n >= G.M.length && fr >= 1) { n = 1; fr = 0; } fr += dt * 3; if (fr >= 1) { if (n < G.M.length) { n++; fr = 0; } else fr = 1; } draw(); }, () => { if (n >= G.M.length) n = 0; n++; fr = 1; draw(); }); load(key);
};

/* L88 AGV fleet and grippers */
W.agv = el => setup(el, [seg('m', 'a', [['a', 'How many AGVs?'], ['v', 'Vacuum gripper'], ['g', 'Jaw gripper']]), R('q', 'Deliveries an hour', 40, 5, 200, '', 5), R('Ld', 'Loaded distance', 90, 10, 400, 'm', 10), R('Le', 'Empty distance', 70, 0, 400, 'm', 10), R('v', 'Speed', 50, 20, 100, 'm/min', 5), R('h', 'Load + unload time', 1.5, 0.2, 5, 'min', 0.1), R('A', 'Availability', 95, 70, 100, '%'), R('t', 'Traffic factor', 0.9, 0.7, 1, '', 0.05), Nn('w', 'Part mass', 8, 'kg'), R('a', 'Robot acceleration', 5, 0, 20, 'm/s²'), R('n', 'Suction cups', 4, 1, 12, ''), R('p', 'Vacuum below atmosphere', 0.6, 0.2, 0.9, 'bar', 0.05), R('mu', 'Friction at the jaws', 0.2, 0.05, 0.6, '', 0.05), R('f', 'Safety factor', 2, 1, 4, '', 0.5)], (s, box, out) => {
  show(s, { q: 'a', Ld: 'a', Le: 'a', v: 'a', h: 'a', A: 'a', t: 'a', w: 'vg', a: 'vg', n: 'v', p: 'v', mu: 'g', f: 'vg' }, s.m);
  if (s.m === 'a') {
    const T = s.Ld / s.v + s.Le / s.v + s.h, r = 60 * s.A / 100 * s.t / T, n = s.q / r, N = Math.min(14, Math.ceil(n - 1e-9)), per = 2 * 280 + 2 * 120; let g = rect(90, 45, 280, 120, 'cl').replace('class="cl"', 'style="fill:none;stroke:var(--rule);stroke-width:16"') + rect(45, 4, 90, 26, 'fb') + text(90, 22, 'load', 'bt') + rect(325, 182, 90, 26, 'fo') + text(370, 200, 'unload', 'ot');
    for (let i = 0; i < N; i++) { let d = per * i / N, x, y; if (d < 280) { x = 90 + d; y = 45; } else if (d < 400) { x = 370; y = 45 + d - 280; } else if (d < 680) { x = 370 - (d - 400); y = 165; } else { x = 90; y = 165 - (d - 680); } g += rect(x - 12, y - 9, 24, 18, 'fa'); }
    box.innerHTML = svg(460, 214, g + text(230, 110, N + ' AGVs', 'ot'));
    out.textContent = `Cycle time\n= loaded travel + empty travel + handling\n= ${fmt(s.Ld / s.v)} + ${fmt(s.Le / s.v)} + ${s.h} = ${fmt(T)} min\n\nDeliveries an hour by one AGV\n= 60 × ${s.A / 100} × ${s.t}/${fmt(T)} = ${fmt(r, 1)}\n\nAGVs needed = ${s.q}/${fmt(r, 1)} = ${fmt(n)}\n→ ${Math.ceil(n - 1e-9)} vehicles${n > 14 ? ' (14 drawn)' : ''}\n\nMore vehicles block each other, so the\ntraffic factor falls as the fleet grows.`; return;
  }
  const F = s.w * (9.81 + s.a) * s.f;
  if (s.m === 'v') {
    const A = F / (s.p * 1e5) / s.n, d = Math.sqrt(4 * A / PI) * 1e3, k = Math.min(6, s.n); let g = rect(90, 20, 280, 16, 'fi') + rect(60, 92, 340, 26, 'fb') + text(230, 110, s.w + ' kg', 'bt'); for (let i = 0; i < k; i++) { const x = 230 + (i - (k - 1) / 2) * 48; g += line(x, 36, x, 70) + `<polygon class="fo" points="${x - 8},70 ${x + 8},70 ${x + 18},92 ${x - 18},92"/>`; }
    box.innerHTML = svg(460, 140, g + (s.n > 6 ? text(230, 135, '6 cups drawn', 's') : ''));
    out.textContent = `Force needed = m(g + a) × safety\n= ${s.w} × (9.81 + ${s.a}) × ${s.f} = ${fmt(F, 0)} N\n\nF = vacuum × area × number of cups\nArea of each cup = ${fmt(A * 1e6, 0)} mm²\nCup diameter = ${fmt(d, 1)} mm, choose larger\n\nGood for flat, smooth, sealed surfaces:\nsheet, glass, cartons. Not for porous or\noily parts. Lose the vacuum and the part\nfalls, so fit a vacuum switch.\nFor lifting straight up.`; return;
  }
  const P = F / 2 / s.mu; box.innerHTML = svg(460, 170, rect(180, 60, 100, 70, 'fb') + text(230, 100, s.w + ' kg', 'bt') + rect(150, 30, 28, 110, 'fg') + rect(282, 30, 28, 110, 'fg') + rect(140, 14, 180, 18, 'fi') + vec(80, 95, 146, 95, 'o') + vec(380, 95, 314, 95, 'o') + text(80, 84, 'grip', 'ot') + text(380, 84, 'grip', 'ot'));
  out.textContent = `Two jaws hold by friction\nμ × 2 × grip force = m(g + a) × safety\n\nGrip force at each jaw\n= ${s.w} × (9.81 + ${s.a}) × ${s.f}/(2 × ${s.mu})\n= ${fmt(P, 0)} N\n\nSmooth steel jaws: μ about 0.1–0.2\nRubber pads: 0.3–0.6\n\nShaping the jaws to the part carries the\nweight directly and needs less force.`;
});

/* L89 FMEA and house of quality */
W.fmea = el => setup(el, [seg('m', 'f', [['f', 'FMEA'], ['q', 'House of quality']]), R('s1', 'Oil leak: severity', 6, 1, 10, ''), R('o1', 'occurrence', 5, 1, 10, ''), R('d1', 'detection', 3, 1, 10, ''), R('s2', 'Shaft breaks: severity', 9, 1, 10, ''), R('o2', 'occurrence', 2, 1, 10, ''), R('d2', 'detection', 7, 1, 10, ''), R('s3', 'Paint scratch: severity', 2, 1, 10, ''), R('o3', 'occurrence', 7, 1, 10, ''), R('d3', 'detection', 4, 1, 10, ''), R('w1', 'Easy to carry: importance', 5, 1, 5, ''), R('w2', 'Runs long on a charge', 4, 1, 5, ''), R('w3', 'Low price', 3, 1, 5, '')], (s, box, out) => {
  show(s, { s1: 'f', o1: 'f', d1: 'f', s2: 'f', o2: 'f', d2: 'f', s3: 'f', o3: 'f', d3: 'f', w1: 'q', w2: 'q', w3: 'q' }, s.m);
  if (s.m === 'f') {
    const A = ['Oil leak', 'Shaft breaks', 'Paint scratch'].map((n, i) => [n, s['s' + (i + 1)], s['o' + (i + 1)], s['d' + (i + 1)]]).map(a => [...a, a[1] * a[2] * a[3]]), t = A.slice().sort((a, b) => b[4] - a[4]), hi = A.filter(a => a[1] >= 9);
    box.innerHTML = bars(A.map(a => [a[0], a[4], a[4] === t[0][4] ? 'fo' : 'fb', 'RPN ' + a[4]]), { t: 'risk priority number, largest possible 1000' });
    out.textContent = `RPN = severity × occurrence × detection\n\n${A.map(a => `${pad(a[0], 14)} ${a[1]} × ${a[2]} × ${a[3]} = ${a[4]}`).join('\n')}\n\nWork first on: ${t[0][0]}\n${hi.length ? `⚠ ${hi.map(a => a[0]).join(', ')}: severity 9 or 10\nneeds action whatever the RPN.\n` : ''}\nDetection 10 = almost impossible to find.\nRedesign lowers severity or occurrence;\nbetter checks lower only detection.\nRate again after the action.`; return;
  }
  const H = ['Mass', 'Battery', 'Motor', 'Parts'], Q = [['Easy to carry', s.w1, [9, 3, 1, 1]], ['Runs long', s.w2, [1, 9, 9, 0]], ['Low price', s.w3, [1, 9, 3, 9]]], T = H.map((h, j) => Q.reduce((t, q) => t + q[1] * q[2][j], 0)), tot = T.reduce((a, b) => a + b, 0), sy = v => ({ 9: '● 9', 3: '○ 3', 1: '△ 1', 0: '' })[v];
  box.innerHTML = '<div style="overflow-x:auto"><table style="font-size:13px"><tr><th>Customer wants</th><th>Weight</th>' + H.map(h => `<th>${h}</th>`).join('') + '</tr>' + Q.map(q => `<tr><td>${q[0]}</td><td>${q[1]}</td>${q[2].map(v => `<td>${sy(v)}</td>`).join('')}</tr>`).join('') + '<tr><td><b>Importance</b></td><td></td>' + T.map(t => `<td><b>${t}</b></td>`).join('') + '</tr></table></div>';
  out.textContent = `Cordless drill, simplified house of quality\n\nImportance = Σ(weight × relationship)\n● strong 9   ○ medium 3   △ weak 1\n\n${H.map((h, j) => `${pad(h, 18)}${lpad(T[j], 4)}  ${fmt(T[j] / tot * 100, 0)} %`).join('\n')}\n\nSpend most design effort on:\n${H[T.indexOf(Math.max(...T))]}\n\nThe roof of the house would show conflicts:\na bigger battery adds mass.`;
});
})();

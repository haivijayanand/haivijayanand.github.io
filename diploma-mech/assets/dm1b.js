/*
TOOL:    diploma-mech/assets/dm1b.js — Semester I labs, part 2, of the Diploma Mechanical Course: chemistry, graphics, computer, physics and chemistry practicals (loaded after dm.js on the lessons that need it)
FAMILY:  diploma-mech
VERSION: 1.0.0
DATE:    2026-12-16
CHAT:    Diploma mechanical syllabus summary and GitHub course
CHANGES: 1.0.0 - first version
STATUS:  working
*/
(function () {
'use strict';
const W = SW.W, { $, $$, fmt, div, lab, setup, R, Nn, Sel, svg, line, rect, text, circ, vec, chart, lin, show, animCtl, recordLab, rad, deg, pts } = SW.lib, PI = Math.PI;
const seg = (k, v, o) => ({ k, t: 'seg', v, o }), chk = (k, l, v) => ({ k, t: 'chk', l, v: !!v });
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const sci = x => { const [m, e] = x.toExponential(2).split('e'); return `${m} ×10${String(+e).split('').map(c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('')}`; };
const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');

/* F16 atom and pH */
W.atom = el => {
  const N = 'H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,Al Aluminium,Si Silicon,P Phosphorus,S Sulphur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium,Sc Scandium,Ti Titanium,V Vanadium,Cr Chromium,Mn Manganese,Fe Iron,Co Cobalt,Ni Nickel,Cu Copper,Zn Zinc,Ga Gallium,Ge Germanium,As Arsenic,Se Selenium,Br Bromine,Kr Krypton'.split(',').map(x => x.split(' '));
  setup(el, [seg('m', 'a', [['a', 'Atom'], ['p', 'pH']]), R('Z', 'Atomic number', 11, 1, 36, ''), Sel('t', 'Solution', 'a', [['a', 'Strong acid (HCl)'], ['b', 'Strong alkali (NaOH)']]), Nn('c', 'Strength', 0.025, 'N')], (s, box, out) => {
    show(s, { Z: 'a', t: 'p', c: 'p' }, s.m);
    if (s.m === 'p') {
      const c = Math.max(1e-6, Math.min(1, Math.abs(s.c))), p = -Math.log10(c), ph = s.t === 'a' ? p : 14 - p, X = v => 30 + v * 400 / 14;
      box.innerHTML = svg(460, 150, [...Array(14)].map((_, i) => `<rect x="${X(i)}" y="60" width="${400 / 14}" height="30" style="fill:${i < 7 ? 'var(--acc)' : 'var(--pri)'};fill-opacity:${.1 + Math.abs(i + .5 - 7) / 8};stroke:var(--rule)"/>`).join('') + [...Array(15)].map((_, i) => text(X(i), 108, i, 's')).join('') + vec(X(ph), 22, X(ph), 56, 'k') + text(X(ph), 16, 'pH ' + fmt(ph), 'bt') + text(90, 135, 'acidic', 's') + text(230, 135, 'neutral', 's') + text(370, 135, 'alkaline', 's'));
      out.textContent = s.t === 'a' ? `[H⁺] = ${c} g ion/litre\npH = −log[H⁺] = ${fmt(ph, 2)}\npOH = 14 − pH = ${fmt(14 - ph, 2)}` : `[OH⁻] = ${c} g ion/litre\npOH = −log[OH⁻] = ${fmt(p, 2)}\npH = 14 − pOH = ${fmt(ph, 2)}`;
      out.textContent += `\n[H⁺] = 10^(−${fmt(ph, 2)}) = ${sci(Math.pow(10, -ph))}\n\nPhenolphthalein: ${ph > 8.3 ? 'pink' : 'colourless'}\nMethyl orange:   ${ph < 3.1 ? 'red' : ph < 4.4 ? 'orange' : 'yellow'}\nLitmus:          ${ph < 6 ? 'red' : ph > 8 ? 'blue' : 'purple'}\n\nOne unit of pH = ten times in [H⁺].\nUsed here: 0.000001 to 1 N, fully ionised.`; return;
    }
    const Z = s.Z, ord = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p'], cap = { s: 2, p: 6, d: 10 }, q = {}; let r = Z; ord.forEach(o => { const n = Math.min(r, cap[o[1]]); if (n > 0) { q[o] = n; r -= n; } });
    if (Z === 24) { q['4s'] = 1; q['3d'] = 5; } if (Z === 29) { q['4s'] = 1; q['3d'] = 10; }
    const sh = [1, 2, 3, 4].map(n => Object.keys(q).filter(o => +o[0] === n).reduce((t, o) => t + q[o], 0)).filter(Boolean), last = Z === 24 || Z === 29 ? '3d' : ord.filter(o => q[o]).pop(), blk = Z === 2 ? 'p (by custom)' : last[1], o = sh[sh.length - 1];
    let g = circ(230, 150, 18, 'fo') + text(230, 155, N[Z - 1][0], 'ot'); sh.forEach((n, i) => { const rr = 42 + i * 28; g += circ(230, 150, rr, 'd'); for (let j = 0; j < n; j++) { const a = 2 * PI * j / n - PI / 2; g += circ(230 + rr * Math.cos(a), 150 + rr * Math.sin(a), i === sh.length - 1 ? 5 : 3.5, i === sh.length - 1 ? 'fa' : 'fp'); } g += text(230 + (rr + 4) * Math.cos(.55), 150 + (rr + 4) * Math.sin(.55) + 4, 'KLMN'[i] + n, 's', 'start'); });
    box.innerHTML = svg(460, 300, g);
    const d = blk === 'd', ng = [2, 10, 18, 36].includes(Z);
    out.textContent = `${N[Z - 1][1]} (${N[Z - 1][0]}), Z = ${Z}\n\n${ord.filter(x => q[x]).map(x => x + sup(q[x])).join(' ')}${Z === 24 || Z === 29 ? '\n(exception: a half full or full d shell\nis more stable)' : ''}\n\nShells: ${sh.join(', ')}\nOuter electrons: ${o}\nPeriod: ${sh.length}     Block: ${blk}\n\n${ng ? 'Outer shell complete: a noble gas,\nvery unreactive.' : Z === 1 ? 'Hydrogen can lose, gain or share\nits one electron.' : d ? 'Transition metal: variable valency,\ncoloured salts (zinc and scandium differ).' : o <= 3 && Z !== 5 ? `Tends to lose ${o} electron${o > 1 ? 's' : ''}: a metal,\nforms ionic bonds.` : o === 4 || Z === 5 ? 'Usually shares electrons:\ncovalent bonds.' : `Needs ${8 - o} more for an octet: gains\nor shares ${8 - o}.`}`;
  });
};

/* F17 nanoparticles and Brownian movement */
W.nano = el => {
  const N = 24, P = [...Array(N)].map(() => [Math.random() * 420 + 20, Math.random() * 240 + 20]); P[0] = [230, 140]; let path = [[230, 140]], ctl = null, S = null, B = null;
  const pic = () => { if (S.m === 'b') B.innerHTML = svg(460, 280, P.map((p, i) => circ(p[0], p[1], S.d, i ? 'fb' : 'fa')).join('') + `<polyline class="o" style="stroke-width:1.5" points="${pts(path)}"/>`); };
  const mv = () => { if (S.m !== 'b') return; const k = 18 * Math.sqrt((S.T + 273) / 300) * Math.sqrt(4 / S.d), c = (v, m) => Math.max(14, Math.min(m, v + (Math.random() - .5) * k)); P.forEach(p => { p[0] = c(p[0], 446); p[1] = c(p[1], 266); }); path.push([...P[0]]); if (path.length > 400) path.shift(); pic(); };
  setup(el, [seg('m', 's', [['s', 'Surface of small particles'], ['b', 'Brownian movement']]), R('p', 'Cut finer', 18, 0, 18, 'steps'), R('T', 'Temperature', 27, 0, 90, '°C'), R('d', 'Particle size', 4, 2, 12, '')], (s, box, out) => {
    S = s; B = box; show(s, { p: 's', T: 'b', d: 'b' }, s.m); if (ctl) ctl.style.display = s.m === 'b' ? '' : 'none';
    if (s.m === 'b') { pic(); out.textContent = `Particles are hit by molecules from all\nsides. The hits never balance exactly,\nso each particle moves in a zigzag.\n\nHotter liquid: faster movement.\nSmaller particles: faster movement.\n\nThe movement never stops, and it keeps\nthe particles of a colloid from settling.\nThe orange line is the path of one.\n\nPress Play (P), Step (S) or Pause (X).`; return; }
    const nm = 1e7 / 10 ** (s.p / 3), side = nm / 1e7, a = 6 / side / 1e4, fr = 1 - Math.pow(Math.max(0, 1 - .5 / nm), 3);       // cube side in nm and cm; surface in m²
    box.innerHTML = chart({ x: [1, 1e7], y: [1e-4, 1e4], logx: 1, logy: 1, xl: 'side of each cube, nanometre', yl: 'total surface of 1 cm³, m²', series: [{ p: lin(0, 7, 40).map(q => [10 ** q, 6e3 / 10 ** q]) }], pts: [[nm, a]] });
    out.textContent = `1 cm³ of solid cut into cubes of side\n  ${nm >= 1e6 ? fmt(nm / 1e6, 2) + ' mm' : nm >= 1000 ? fmt(nm / 1e3, 2) + ' µm' : fmt(nm, 1) + ' nm'}\n\nNumber of cubes = 1/s³ = ${s.p ? '10^' + s.p : 1}\nTotal surface = 6/s\n  = ${fmt(a, a < 1 ? 4 : 0)} m²\n\nShare of atoms on the surface ≈ ${fr < .001 ? 'under 0.1 %' : fmt(fr * 100, fr < .1 ? 1 : 0) + ' %'}\n\n${nm <= 100.5 ? '✓ NANOPARTICLE (1–100 nm): the surface\ndecides how the material behaves.' : nm <= 1000.5 ? 'Colloidal size.' : 'Still behaves like the bulk solid.'}`;
  });
  let t = 0; const before = $('.ctl', el).children.length; animCtl($('.ctl', el), el, dt => { t += dt; if (t > .04) { t = 0; mv(); } }, mv); ctl = $('.ctl', el).children[before]; ctl.style.display = 'none';
};

/* F18 blast furnace charge and heat treatment */
W.furnace = el => setup(el, [seg('m', 'f', [['f', 'Blast furnace charge'], ['h', 'Heat treatment']]), R('p', 'Pig iron wanted', 10, 1, 100, 'tonnes'), R('g', 'Fe₂O₃ in the ore', 80, 50, 98, '%'), R('si', 'SiO₂ in the ore', 10, 1, 25, '%'), R('C', 'Carbon in the steel', 0.6, 0.1, 1.2, '%', 0.1), Sel('c', 'Cooling', 'w', [['w', 'Quench in water'], ['a', 'Cool in the furnace'], ['t', 'Quench, then temper']]), R('t', 'Tempering temperature', 280, 150, 650, '°C', 10)], (s, box, out) => {
  show(s, { p: 'f', g: 'f', si: 'f', C: 'h', c: 'h', t: 'h' }, s.m);
  if (s.m === 'f') {
    const fe = s.p * .94, ox = fe * 160 / 112, ore = ox / (s.g / 100), sio = ore * s.si / 100, cao = sio * 56 / 60, lime = cao * 100 / 56, coke = s.p * .5, slag = sio + cao;
    const Z = [['500 °C', 'Reduction', 62], ['900 °C', 'Slag forms', 112], ['1250 °C', 'Fusion', 166], ['1550 °C', 'Combustion', 214]];
    box.innerHTML = svg(460, 310, `<polygon class="fg" points="190,30 270,30 300,170 290,230 290,285 170,285 170,230 160,170"/>` + rect(172, 262, 116, 22, 'fo') + rect(172, 246, 116, 16, 'fb') + Z.map(z => line(150, z[2], 310, z[2], 'd') + text(142, z[2] + 4, z[0], 's', 'end') + text(318, z[2] + 4, z[1], '', 'start')).join('') + vec(230, 4, 230, 26, 'b') + text(242, 16, 'ore, coke, limestone', 'bt', 'start') + vec(120, 235, 164, 235, 'o') + text(114, 240, 'hot air', 'ot', 'end') + text(318, 258, 'slag', 'bt', 'start') + text(318, 278, 'molten iron', 'ot', 'start'));
    out.textContent = `For ${s.p} t of pig iron (about 94 % Fe)\n\nFe₂O₃ + 3CO → 2Fe + 3CO₂\n 160          112\nFe₂O₃ needed = ${fmt(ox, 1)} t\nOre at ${s.g} % = ${fmt(ore, 1)} t\n\nSiO₂ in the ore = ${fmt(sio, 2)} t\nCaO + SiO₂ → CaSiO₃\n 56    60\nLimestone (CaCO₃) = ${fmt(lime, 2)} t\nSlag ≈ ${fmt(slag, 1)} t\nCoke ≈ ${fmt(coke, 1)} t (0.5 t a tonne)\n\n${s.g + s.si > 100 ? '⚠ The two percentages add to more than 100.' : 'Poor ore needs more limestone and makes\nmore slag.'}`; return;
  }
  const A = 110 + 140 * s.C, Hq = Math.min(66, 35 + 50 * Math.min(s.C, .7)), HB = s.c === 'a' ? null : s.c === 'w' ? Hq : Math.max(18, Hq - (s.t - 100) * .062), tgh = s.c === 'a' ? 85 : s.c === 'w' ? 8 : Math.min(90, 12 + (s.t - 150) * .16);
  const col = s.t < 200 ? 'none' : s.t < 240 ? 'pale straw' : s.t < 260 ? 'dark straw' : s.t < 280 ? 'brown to purple' : s.t < 320 ? 'blue' : 'grey', h = s.c === 'a' ? A / 8 : HB;
  box.innerHTML = chart({ x: [0, 10], y: [0, 1000], xl: 'time (not to scale)', yl: 'temperature, °C', series: [{ p: s.c === 'a' ? [[0, 25], [2, 850], [3.5, 850], [10, 80]] : s.c === 'w' ? [[0, 25], [2, 850], [3.5, 850], [3.8, 30], [10, 30]] : [[0, 25], [2, 850], [3.5, 850], [3.8, 30], [5, 30], [6, s.t], [7.5, s.t], [10, 30]] }, { p: [[0, 723], [10, 723]], c: 'd', dash: 1 }], labels: [[7.2, 723, '723 °C', 0, -6, 's']] }) + svg(460, 80, text(90, 26, 'hardness', '', 'end') + rect(98, 12, 3 * Math.min(100, h * 1.45), 20, 'fb') + text(90, 60, 'toughness', '', 'end') + rect(98, 46, 3 * tgh, 20, 'fo'));
  out.textContent = `${s.c === 'a' ? `ANNEALING\nSoft and ductile, free from stress.\nHardness about ${fmt(A, 0)} Brinell` : s.c === 'w' ? `HARDENING\nVery hard and brittle: it may crack.\nHardness about ${fmt(Hq, 0)} Rockwell C` : `HARDENING + TEMPERING at ${s.t} °C\nHardness about ${fmt(HB, 0)} Rockwell C\nTempering colour: ${col}\n\nTypical use: ${s.t < 230 ? 'scrapers, gauges' : s.t < 260 ? 'drills, punches' : s.t < 320 ? 'chisels, springs' : s.t < 450 ? 'springs, saws' : 'shafts, bolts (toughened)'}`}\n\nCarbon ${s.C} %: ${s.C < .3 ? 'too little carbon to harden\nmuch by quenching.' : s.C < .7 ? 'medium carbon, for shafts and tools\nthat take shocks.' : 'high carbon, for cutting tools.'}\n\nRough values, to compare the treatments.`;
});

/* F19 radioactive decay */
W.decay = el => setup(el, [Sel('i', 'Isotope', 'co', [['co', 'Cobalt-60: 5.25 years (syllabus λ)'], ['i', 'Iodine-131: 8 days'], ['c', 'Carbon-14: 5730 years'], ['p', 'Phosphorus-32: 14.3 days']]), Nn('m', 'Starting mass', 2.5, 'g'), R('n', 'Time, in half-lives', 2, 0, 8, '', 0.1)], (s, box, out) => {
  const [h, u] = { co: [5.25, 'years'], i: [8, 'days'], c: [5730, 'years'], p: [14.3, 'days'] }[s.i], m = Math.abs(s.m) || 0, L = m * Math.pow(.5, s.n), t = s.n * h;
  box.innerHTML = chart({ x: [0, 8 * h], y: [0, (m || 1) * 1.05], xl: 'time, ' + u, yl: 'mass left, g', series: [{ p: lin(0, 8, 100).map(q => [q * h, m * .5 ** q]) }], pts: [[t, L], ...[1, 2, 3].map(q => [q * h, m * .5 ** q, 4, 'fp'])] });
  out.textContent = `t½ = ${fmt(h)} ${u}\nλ = 0.693/t½ = ${(0.693 / h).toPrecision(3)} per ${u.slice(0, -1)}\n\nTime = ${fmt(t, 1)} ${u}\nn = t/t½ = ${fmt(s.n, 1)}\n\nLeft = ${m} × (1/2)^${fmt(s.n, 1)}\n     = ${fmt(L, 4)} g  (${fmt(.5 ** s.n * 100, 1)} %)\nDecayed = ${fmt(m - L, 4)} g\n\nEach half-life removes half of what is\nleft, so it never quite reaches zero.\nHeat and pressure make no difference.`;
});

/* F20 Moh scale */
W.mohs = el => {
  const M = [['Talc', 1], ['Gypsum', 2], ['Finger nail', 2.5], ['Copper coin', 3], ['Calcite', 3.1], ['Fluorite', 4], ['Apatite', 5], ['Window glass', 5.5], ['Feldspar', 6], ['Hardened steel file', 6.5], ['Garnet', 7], ['Quartz (sand)', 7.1], ['Emery', 8], ['Topaz', 8.1], ['Corundum', 9], ['Carborundum', 9.3], ['Boron carbide', 9.5], ['Diamond', 10]];
  setup(el, [Sel('a', 'Rub', '9', M.map((m, i) => [String(i), m[0]])), Sel('b', 'against', '7', M.map((m, i) => [String(i), m[0]]))], (s, box, out) => {
    const a = M[+s.a], b = M[+s.b], d = a[1] - b[1], X = v => 24 + (v - 1) * 45.5, r = x => fmt(Math.round(x * 2) / 2, 1);
    box.innerHTML = svg(460, 170, rect(24, 80, 410, 16, 'fg') + [...Array(10)].map((_, i) => line(X(i + 1), 76, X(i + 1), 100, 'd') + text(X(i + 1), 116, i + 1, 's')).join('') + vec(X(a[1]), 46, X(a[1]), 78, 'o') + text(Math.max(60, Math.min(400, X(a[1]))), 38, a[0], 'ot') + vec(X(b[1]), 146, X(b[1]), 122, 'b') + text(Math.max(60, Math.min(400, X(b[1]))), 162, b[0], 'bt'));
    out.textContent = `${a[0]}: about ${r(a[1])}\n${b[0]}: about ${r(b[1])}\n\n${s.a === s.b ? 'The same material: it can just mark itself.' : Math.abs(d) < .35 ? 'Nearly equal: each marks the other slightly.' : d > 0 ? `${a[0]} scratches ${b[0]}.` : `${a[0]} does NOT scratch ${b[0]}.\n${b[0]} scratches it.`}\n\nMoh's scale is only an order. Diamond (10)\nis about four times as hard as corundum (9)\nwhen it is measured.\n\nAn abrasive must be harder than the work.\nSteel files fail on glass and hard steel;\ngrinding wheels do not.`;
  });
};

/* F21 sheet and scale */
W.sheetscale = el => setup(el, [Nn('L', 'Object length', 2400, 'mm'), Nn('H', 'Object height', 900, 'mm'), Sel('s', 'Sheet', 'A2', ['A4', 'A3', 'A2', 'A1', 'A0'])], (s, box, out) => {
  const Z = { A4: [297, 210], A3: [420, 297], A2: [594, 420], A1: [841, 594], A0: [1189, 841] }[s.s], aw = (Z[0] - 30) * .8, ah = (Z[1] - 20 - 50) * .85, L = Math.max(.1, Math.abs(s.L)), H = Math.max(.1, Math.abs(s.H)), S = [50, 20, 10, 5, 2, 1, 1 / 2, 1 / 5, 1 / 10, 1 / 20, 1 / 50, 1 / 100, 1 / 200, 1 / 500, 1 / 1000, 1 / 2000, 1 / 5000, 1 / 10000], q = S.find(x => L * x <= aw && H * x <= ah) || S[S.length - 1], nm = q >= 1 ? `${q} : 1` : `1 : ${Math.round(1 / q)}`, k = 400 / Z[0], w = L * q * k, h = H * q * k, x0 = 30, y0 = 20, sw = Z[0] * k, shh = Z[1] * k, cx = x0 + 20 * k + (sw - 30 * k) / 2, cy = y0 + (shh - 50 * k) / 2 + 5 * k;
  box.innerHTML = svg(460, 330, rect(x0, y0, sw, shh, 'fg') + `<rect x="${x0 + 20 * k}" y="${y0 + 10 * k}" width="${sw - 30 * k}" height="${shh - 20 * k}" class="k"/>` + rect(x0 + sw - 10 * k - 185 * k * (s.s === 'A4' ? .9 : 1), y0 + shh - 10 * k - 40 * k, 185 * k * (s.s === 'A4' ? .9 : 1), 40 * k, 'fb') + rect(cx - w / 2, cy - h / 2, w, h, 'fo') + text(x0 + sw / 2, y0 + shh + 18, `${s.s}: ${Z[1]} × ${Z[0]} mm, title block at the bottom right`, 's'));
  out.textContent = `Object ${fmt(L)} × ${fmt(H)} mm on ${s.s}\n\nSpace for one view with dimensions:\nabout ${fmt(aw, 0)} × ${fmt(ah, 0)} mm\n\nBest standard scale: ${nm}\n  ${q > 1 ? 'ENLARGING' : q === 1 ? 'FULL SIZE' : 'REDUCING'}\nLength on paper = ${fmt(L * q, 1)} mm\nHeight on paper = ${fmt(H * q, 1)} mm\n\nWrite ${fmt(L)} and ${fmt(H)} on the drawing:\nalways the real size.\n\nFor three views on one sheet take the\nnext smaller scale.`;
});

/* F22 conics by the eccentricity method */
W.conic = el => {
  let n = 99; const st = setup(el, [R('d', 'Focus to directrix', 50, 30, 80, 'mm', 5), Sel('e', 'Eccentricity', '0.6667', [['0.5', '1/2 ellipse'], ['0.6667', '2/3 ellipse'], ['0.75', '3/4 ellipse'], ['1', '1 parabola'], ['1.5', '3/2 hyperbola'], ['2', '2 hyperbola']])], (s, box, out) => {
    const e = +s.e, d = s.d, v = d / (1 + e), xe = e < 1 ? d / (1 - e) : 220, k = e < 1 ? Math.min(2.6, 380 / (xe + 15)) : 1.5, ox = 40, oy = 160, X = x => ox + x * k, Y = y => oy - y * k, ht = x => { const q = (e * x) ** 2 - (x - d) ** 2; return q >= 0 ? Math.sqrt(q) : 0; }, xm = e < 1 ? xe : lin(v, 400 / k, 400).filter(x => ht(x) * k < 142).pop();
    const P = [...Array(8)].map((_, i) => v + (xm - v) * ((i + 1) / 8) ** 1.3 * .97), m = Math.min(n, 8); let g = line(X(0), 12, X(0), 308, 'k') + line(ox - 20, oy, 450, oy, 'cl') + text(X(0) + 5, 305, 'directrix', 's', 'start') + circ(X(d), oy, 5, 'fa') + text(X(d), oy + 20, 'F', 'ot') + circ(X(v), oy, 4, 'fp') + text(X(v) - 4, oy + 20, 'V', 'bt', 'end') + text(X(0) - 8, oy + 16, 'C', '', 'end');
    const lx = Math.min(xm, 150 / k / e); g += line(X(0), oy, X(lx), Y(e * lx), 'd') + text(X(lx) - 4, Y(e * lx) + 14, "slope e", 's', 'end');
    P.slice(0, m).forEach((x, i) => { const h = ht(x); if (Math.abs(h * k) > 148) return; g += line(X(x), Y(Math.min(e * x, 148 / k)), X(x), Y(-h), 'd') + circ(X(x), Y(h), 4, 'fa') + circ(X(x), Y(-h), 4, 'fa'); if (i === m - 1 && n < 9) g += line(X(d), oy, X(x), Y(h), 'o') + text((X(d) + X(x)) / 2, (oy + Y(h)) / 2 - 6, fmt(e * x, 1), 'ot'); });
    if (n >= 9) { const c = lin(0, 1, 120).map(t => v + (xm - v) * (1 - Math.cos(PI * t)) / 2).map(x => [x, ht(x)]).filter(q => q[1] * k < 148); g += `<polyline class="b" points="${pts(c.slice().reverse().map(q => [X(q[0]), Y(q[1])]).concat(c.map(q => [X(q[0]), Y(-q[1])])))}"/>`; }
    box.innerHTML = svg(460, 320, g); const x = P[Math.max(0, m - 1)];
    out.textContent = `CF = ${d} mm, e = ${fmt(e, 3)}\nVertex: VF = CF·e/(1+e) = ${fmt(d - v, 1)} mm\n        VC = ${fmt(v, 1)} mm\n${e < 1 ? `Second vertex ${fmt(xe, 1)} mm from C\nMajor axis = ${fmt(xe - v, 1)} mm\n` : ''}\n${n === 0 ? 'Step 0: directrix, axis, F and V are ready.' : n < 9 ? `Point ${m}: perpendicular at ${fmt(x, 1)} mm from C\nits height to the sloping line = e × ${fmt(x, 1)}\n  = ${fmt(e * x, 1)} mm = radius from F\nCut the perpendicular above and below.` : 'Curve joined through all the points.\nPress Step (S) to see how each point\nis found.'}\n\nCheck: distance from F ÷ distance from the\ndirectrix = ${fmt(e, 3)} at every point.`;
  });
  let t = 0; animCtl($('.ctl', el), el, dt => { t += dt; if (t > .7) { t = 0; n = n >= 9 ? 0 : n + 1; st.go(); } }, () => { n = n >= 9 ? 0 : n + 1; st.go(); });
};

/* F23 points and lines */
W.projline = el => setup(el, [seg('m', 'p', [['p', 'Point'], ['l', 'Line']]), R('h', 'Above HP (+), below (−)', -50, -60, 60, 'mm', 5), R('v', 'In front of VP (+), behind (−)', -30, -60, 60, 'mm', 5), R('L', 'Length', 50, 20, 80, 'mm', 5), Sel('o', 'Position', 'ih', [['ih', 'Inclined to HP, parallel to VP'], ['iv', 'Inclined to VP, parallel to HP'], ['pp', 'Parallel to both'], ['ph', 'Perpendicular to HP'], ['pv', 'Perpendicular to VP']]), R('a', 'Inclination', 30, 5, 85, '°', 5), R('ha', 'End A above HP', 20, 0, 40, 'mm', 5), R('va', 'End A in front of VP', 15, 0, 40, 'mm', 5)], (s, box, out) => {
  show(s, { h: 'p', v: 'p', L: 'l', o: 'l', a: 'l', ha: 'l', va: 'l' }, s.m); const XY = line(40, 160, 420, 160, 'k') + text(30, 164, 'X', '') + text(432, 164, 'Y', ''), k = 2;
  if (s.m === 'p') {
    const fy = 160 - s.h * k, ty = 160 + s.v * k, q = s.h === 0 || s.v === 0 ? 'on a reference plane' : s.h > 0 ? (s.v > 0 ? 'FIRST quadrant' : 'SECOND quadrant') : s.v > 0 ? 'FOURTH quadrant' : 'THIRD quadrant', same = fy === ty;
    box.innerHTML = svg(460, 320, XY + line(230, Math.min(fy, ty, 160), 230, Math.max(fy, ty, 160), 'd') + circ(230, fy, 6, 'fp') + circ(230, ty, 6, 'fa') + text(242, fy + (same ? -8 : 5), "a′ front view", 'bt', 'start') + text(242, ty + (same ? 16 : 5), 'a top view', 'ot', 'start'));
    out.textContent = `${q}\n\nFront view a′: ${Math.abs(s.h)} mm ${s.h > 0 ? 'above' : s.h < 0 ? 'below' : '— on'} XY\n  (its distance from HP)\nTop view a: ${Math.abs(s.v)} mm ${s.v > 0 ? 'below' : s.v < 0 ? 'above' : '— on'} XY\n  (its distance from VP)\n\nBoth lie on one projector at right\nangles to XY.\n\nFirst: front above, top below.\nSecond: both above.\nThird: front below, top above.\nFourth: both below.`; return;
  }
  const A = rad(s.a), L = s.L, D = { ih: [L * Math.cos(A), L * Math.sin(A), 0], iv: [L * Math.cos(A), 0, L * Math.sin(A)], pp: [L, 0, 0], ph: [0, L, 0], pv: [0, 0, L] }[s.o], x0 = 150, f0 = 160 - s.ha * k * .9, t0 = 160 + s.va * k * .9, kk = 1.5, f1 = [x0 + D[0] * kk, f0 - D[1] * kk], t1 = [x0 + D[0] * kk, t0 + D[2] * kk], pt = (d1, d2) => Math.abs(d1) < .01 && Math.abs(d2) < .01;
  box.innerHTML = svg(460, 330, XY + line(x0, f0, x0, t0, 'd') + line(f1[0], f1[1], t1[0], t1[1], 'd') + line(x0, f0, ...f1, 'b') + line(x0, t0, ...t1, 'o') + circ(x0, f0, 4, 'fp') + circ(...f1, 4, 'fp') + circ(x0, t0, 4, 'fa') + circ(...t1, 4, 'fa') + text(x0 - 8, f0 + 4, pt(D[0], D[1]) ? 'a′b′' : 'a′', 'bt', 'end') + (pt(D[0], D[1]) ? '' : text(f1[0] + 8, f1[1] + (D[0] ? 4 : -4), 'b′', 'bt', 'start')) + text(x0 - 8, t0 + 4, pt(D[0], D[2]) ? 'ab' : 'a', 'ot', 'end') + (pt(D[0], D[2]) ? '' : text(t1[0] + 8, t1[1] + (D[0] ? 4 : 12), 'b', 'ot', 'start')));
  const fl = Math.hypot(D[0], D[1]), tl = Math.hypot(D[0], D[2]), n = (x) => x < .01 ? 'a POINT' : Math.abs(x - L) < .01 ? `${fmt(L)} mm, TRUE LENGTH` : `${fmt(x, 1)} mm, shorter`;
  out.textContent = `Line AB = ${L} mm, first quadrant\n\nFront view a′b′: ${n(fl)}\nTop view ab:    ${n(tl)}\n\nDraw first: the ${s.o === 'iv' || s.o === 'pv' ? (s.o === 'pv' ? 'front view (a point)' : 'TOP view, at ' + s.a + '° to XY') : s.o === 'ih' ? 'FRONT view, at ' + s.a + '° to XY' : s.o === 'ph' ? 'top view (a point)' : 'either view'}\n\nA view shows the true length only when\nthe line is parallel to that plane.${s.o[0] === 'i' ? `\n\nShorter view = L cos ${s.a}° = ${fmt(L * Math.cos(A), 1)} mm` : ''}`;
});

/* F23 rolling curves */
W.roll = el => {
  let t = 1; const st = setup(el, [Sel('c', 'Curve', 'e', [['c', 'Cycloid'], ['e', 'Epicycloid'], ['h', 'Hypocycloid'], ['i', 'Involute of a circle'], ['a', 'Archimedean spiral'], ['x', 'Helix']]), R('r', 'Rolling circle radius', 20, 10, 40, 'mm', 1), R('R', 'Directing circle radius', 80, 40, 120, 'mm', 5), R('p', 'Pitch', 60, 20, 100, 'mm', 5)], (s, box, out) => {
    const D = { r: 'cehix', R: 'eh', p: 'x' }; Object.entries(D).forEach(([k, m]) => s._el[k].parentElement.style.display = m.includes(s.c) ? '' : 'none');
    const r = s.r, Rr = Math.max(s.R, s.c === 'h' ? r * 1.2 : 0), T = 2 * PI, dv = [...Array(13)].map((_, i) => i / 12 * T); let f, g = '', o = '', fr = null, ex = () => '';
    if (s.c === 'c') { f = a => [r * (a - Math.sin(a)), r * (1 - Math.cos(a))]; ex = (X, Y, k, a) => line(X(0), Y(0), X(T * r), Y(0), 'k') + circ(X(r * a), Y(r), r * k, 'd') + line(X(r * a), Y(r), X(f(a)[0]), Y(f(a)[1]), 'o'); fr = [-r * 1.1, T * r + r * 1.1, -r * .2, 2.2 * r]; o = `Base line = πd = ${fmt(2 * PI * r, 1)} mm\nHeight of the arch = d = ${2 * r} mm\nLength of one arch = 4d = ${8 * r} mm`; }
    else if (s.c === 'e') { f = a => { const q = r / Rr * a; return [(Rr + r) * Math.sin(q) - r * Math.sin(q + a), (Rr + r) * Math.cos(q) - r * Math.cos(q + a)]; }; ex = (X, Y, k, a) => { const q = r / Rr * a, c = [(Rr + r) * Math.sin(q), (Rr + r) * Math.cos(q)]; return circ(X(0), Y(0), Rr * k, 'k') + circ(X(c[0]), Y(c[1]), r * k, 'd') + line(X(c[0]), Y(c[1]), X(f(a)[0]), Y(f(a)[1]), 'o'); }; fr = (() => { const c = lin(0, T, 60).map(a => { const q = r / Rr * a; return [(Rr + r) * Math.sin(q), (Rr + r) * Math.cos(q)]; }); return [Math.min(...c.map(p => p[0])) - r * 1.2, Math.max(...c.map(p => p[0])) + r * 1.1, Math.min(...c.map(p => p[1])) - r * 1.1, Math.max(...c.map(p => p[1])) + r * 1.1]; })(); o = `θ = (r/R) × 360° = (${r}/${Rr}) × 360\n  = ${fmt(r / Rr * 360, 1)}°\nPath of the centre: radius R + r = ${Rr + r} mm`; }
    else if (s.c === 'h') { f = a => { const q = r / Rr * a; return [(Rr - r) * Math.sin(q) - r * Math.sin(a - q), (Rr - r) * Math.cos(q) + r * Math.cos(a - q)]; }; ex = (X, Y, k, a) => { const q = r / Rr * a, c = [(Rr - r) * Math.sin(q), (Rr - r) * Math.cos(q)]; return circ(X(0), Y(0), Rr * k, 'k') + circ(X(c[0]), Y(c[1]), r * k, 'd') + line(X(c[0]), Y(c[1]), X(f(a)[0]), Y(f(a)[1]), 'o'); }; fr = [-Rr * 1.05, Rr * 1.05, -Rr * 1.05, Rr * 1.05]; o = `θ = (r/R) × 360° = ${fmt(r / Rr * 360, 1)}°\nPath of the centre: radius R − r = ${fmt(Rr - r, 1)} mm\n${Math.abs(Rr / r - 2) < .01 ? '✓ R = 2r: the path is a STRAIGHT line.' : 'Try R = 2r: the path becomes straight.'}`; }
    else if (s.c === 'i') { f = a => [r * (Math.cos(a) + a * Math.sin(a)), r * (Math.sin(a) - a * Math.cos(a))]; ex = (X, Y, k, a) => circ(X(0), Y(0), r * k, 'k') + line(X(r * Math.cos(a)), Y(r * Math.sin(a)), X(f(a)[0]), Y(f(a)[1]), 'o'); o = `String length for one turn = πd\n  = ${fmt(2 * PI * r, 1)} mm\nTangent at point n is n/12 of it.\nGear teeth use the first part of this curve.`; }
    else if (s.c === 'a') { f = a => [60 * a / T * Math.cos(a), 60 * a / T * Math.sin(a)]; ex = (X, Y, k, a) => dv.slice(0, 12).map(q => line(X(0), Y(0), X(60 * Math.cos(q)), Y(60 * Math.sin(q)), 'd')).join('') + circ(X(0), Y(0), 60 * k, 'd') + line(X(0), Y(0), X(f(a)[0]), Y(f(a)[1]), 'o'); fr = [-63, 63, -63, 63]; o = 'Greatest radius 60 mm in one turn.\nEach 30° adds 60/12 = 5 mm of radius.'; }
    else { f = a => [r * Math.sin(a), s.p * a / T]; ex = (X, Y, k, a) => rect(X(-r), Y(s.p * 1.1), 2 * r * k, s.p * 1.1 * k, 'fg') + line(X(0), Y(s.p * 1.1), X(0), Y(0), 'cl') + dv.map(q => line(X(-r), Y(s.p * q / T), X(r), Y(s.p * q / T), 'd')).join(''); fr = [-r * 1.6, r * 1.6, 0, s.p * 1.1]; o = `Pitch ${s.p} mm, diameter ${2 * r} mm\nHelix angle = tan⁻¹[p/(πd)] = ${fmt(deg(Math.atan(s.p / (2 * PI * r))), 1)}°\nLength of one turn = ${fmt(Math.hypot(s.p, 2 * PI * r), 1)} mm`; }
    const all = lin(0, T, 120).map(f), xs = all.map(q => q[0]), ys = all.map(q => q[1]), b = fr || [Math.min(...xs, s.c === 'i' ? -r : 0), Math.max(...xs), Math.min(...ys, 0), Math.max(...ys)], k = Math.min(410 / (b[1] - b[0]), 270 / (b[3] - b[2])), X = x => 230 + (x - (b[0] + b[1]) / 2) * k, Y = y => 155 - (y - (b[2] + b[3]) / 2) * k, a = t * T;
    g += ex(X, Y, k, a) + `<polyline class="b" points="${pts(lin(0, a, 120).map(f).map(q => [X(q[0]), Y(q[1])]))}"/>` + dv.filter(q => q <= a + 1e-6).map(q => circ(X(f(q)[0]), Y(f(q)[1]), 3.5, 'fp')).join('') + circ(X(f(a)[0]), Y(f(a)[1]), 6, 'fa');
    box.innerHTML = svg(460, 310, `<svg x="0" y="0" width="460" height="310" viewBox="0 0 460 310" style="border:0;max-height:none">${g}</svg>`); out.textContent = `${o}\n\nTurned ${fmt(t * 360, 0)}° of 360°\nThe dots are the 12 construction points.\n\nPlay (P) shows the motion, Step (S) goes\none point at a time, Pause (X) stops.`;
  });
  animCtl($('.ctl', el), el, dt => { t += dt / 5; if (t > 1) t = 0; st.go(); }, () => { t = Math.floor(t * 12 + 1.001) / 12; if (t > 1.001) t = 0; st.go(); });
};

/* blocks made of unit cubes: shared by the orthographic and isometric labs */
const SH = {
  l: ['L-bracket', [[0, 0, 0, 4, 3, 1], [0, 0, 1, 1, 3, 3]]], t: ['Step block', [[0, 0, 0, 4, 3, 1], [0, 0, 1, 3, 3, 2], [0, 0, 2, 1, 3, 3]]], s: ['Slotted block', [[0, 0, 0, 4, 3, 1], [0, 0, 1, 1, 3, 3], [3, 0, 1, 4, 3, 3]]], w: ['Base with a wall at the back', [[0, 0, 0, 4, 3, 1], [0, 2, 1, 4, 3, 3]]], c: ['Corner block', [[0, 0, 0, 4, 3, 1], [0, 2, 1, 4, 3, 2], [0, 1, 1, 1, 2, 2], [0, 2, 2, 1, 3, 3]]], p: ['Post on a base', [[0, 0, 0, 4, 3, 1], [1, 1, 1, 3, 2, 3]]]
};  // boxes x0,y0,z0,x1,y1,z1: x to the right, y away from the front, z up
const vox = B => { const v = {}; B.forEach(b => { for (let x = b[0]; x < b[3]; x++) for (let y = b[1]; y < b[4]; y++) for (let z = b[2]; z < b[5]; z++) v[[x, y, z]] = 1; }); return (x, y, z) => !!v[[x, y, z]]; };
/* Edges of one view: a, b are the picture axes and c runs away from the eye. An edge exists where the four cells round it are
   filled in an odd number or on one diagonal; it is hidden when an earlier layer is solid on both sides of it. */
function view(V, na, nb, nc, map) {
  const f = (a, b, c) => a >= 0 && b >= 0 && c >= 0 && a < na && b < nb && c < nc && V(...map(a, b, c)) ? 1 : 0, S = {}, H = {};
  const scan = (a0, b0, a1, b1, key) => { let cov = false; for (let c = 0; c <= nc; c++) { const p = f(a0, b0, c), q = f(a1, b1, c), pp = f(a0, b0, c - 1), qq = f(a1, b1, c - 1), n = p + q + pp + qq; if (n % 2 || (n === 2 && p === qq && q === pp && p !== q)) (cov ? H : S)[key] = 1; if (p && q) cov = true; } };
  for (let a = 0; a <= na; a++) for (let b = 0; b < nb; b++) scan(a - 1, b, a, b, [a, b, a, b + 1]);
  for (let b = 0; b <= nb; b++) for (let a = 0; a < na; a++) scan(a, b - 1, a, b, [a, b, a + 1, b]);
  Object.keys(S).forEach(k => delete H[k]); return [Object.keys(S).map(k => k.split(',').map(Number)), Object.keys(H).map(k => k.split(',').map(Number))];
}
const VW = V => ({ front: [4, 3, view(V, 4, 3, 3, (a, b, c) => [a, c, b])], top: [4, 3, view(V, 4, 3, 3, (a, b, c) => [a, b, 2 - c])], right: [3, 3, view(V, 3, 3, 4, (a, b, c) => [3 - c, a, b])], left: [3, 3, view(V, 3, 3, 4, (a, b, c) => [c, 2 - a, b])] });
const drawV = (q, x, y, u, hid) => { const P = (a, b) => [x + a * u, y + (q[1] - b) * u]; return (hid === false ? '' : q[2][1].map(e => line(...P(e[0], e[1]), ...P(e[2], e[3]), 'k dash')).join('')) + q[2][0].map(e => line(...P(e[0], e[1]), ...P(e[2], e[3]), 'b')).join(''); };
function isoPic(V, ox, oy, u) { // painter's order: far cubes first. Eye at front, right and above
  const c = Math.cos(PI / 6), P = (x, y, z) => [ox + (x + y - 3.5) * c * u, oy + (x - y) * 0.5 * u - z * u]; let g = '';
  const q = (a, cls) => `<polygon class="${cls}" points="${pts(a)}" style="stroke-width:0"/>`;
  for (let y = 2; y >= 0; y--) for (let x = 0; x < 4; x++) for (let z = 0; z < 3; z++) if (V(x, y, z)) {
    const bg = a => `<polygon points="${pts(a)}" style="fill:var(--card)"/>`;
    const fr = [P(x, y, z), P(x + 1, y, z), P(x + 1, y, z + 1), P(x, y, z + 1)], tp = [P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], rt = [P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)];
    const e = (a, b) => g += line(a[0], a[1], b[0], b[1], 'k'), n = (i, j, k) => V(x + i, y + j, z + k);
    if (!n(0, -1, 0)) { g += bg(fr) + q(fr, 'fb'); if (!n(-1, 0, 0) || n(-1, -1, 0)) e(fr[0], fr[3]); if (!n(1, 0, 0) || n(1, -1, 0)) e(fr[1], fr[2]); if (!n(0, 0, 1) || n(0, -1, 1)) e(fr[3], fr[2]); if (z === 0 || !n(0, 0, -1) || n(0, -1, -1)) e(fr[0], fr[1]); }
    if (!n(1, 0, 0)) { g += bg(rt) + q(rt, 'fg'); if (!n(0, -1, 0) || n(1, -1, 0)) e(rt[0], rt[3]); if (!n(0, 1, 0) || n(1, 1, 0)) e(rt[1], rt[2]); if (!n(0, 0, 1) || n(1, 0, 1)) e(rt[3], rt[2]); if (z === 0 || !n(0, 0, -1) || n(1, 0, -1)) e(rt[0], rt[1]); }
    if (!n(0, 0, 1)) { g += bg(tp) + q(tp, 'fo'); if (!n(0, -1, 0) || n(0, -1, 1)) e(tp[0], tp[1]); if (!n(1, 0, 0) || n(1, 0, 1)) e(tp[1], tp[2]); if (!n(0, 1, 0) || n(0, 1, 1)) e(tp[2], tp[3]); if (!n(-1, 0, 0) || n(-1, 0, 1)) e(tp[3], tp[0]); }
  }
  return g;
}
SW.lib1 = { SH, vox, VW, drawV, isoPic, seg, chk, esc };

/* F24 orthographic views */
W.ortho = el => setup(el, [Sel('b', 'Block', 'l', Object.entries(SH).map(q => [q[0], q[1][0]])), seg('a', '1', [['1', 'First angle'], ['3', 'Third angle']]), chk('r', 'Right side view', 1), chk('h', 'Hidden lines', 1)], (s, box, out) => {
  const V = vox(SH[s.b][1]), Q = VW(V), u = 26, f = s.a === '1', fx = 178, sd = s.r ? Q.right : Q.left, sl = f === s.r, fy = f ? 30 : 150, ty = f ? 150 : 30, sx = sl ? 40 : 178 + 4 * u + 40, hid = !!s.h;
  box.innerHTML = svg(460, 270, drawV(Q.front, fx, fy, u, hid) + drawV(Q.top, fx, ty, u, hid) + drawV(sd, sx, fy, u, hid) + text(fx + 2 * u, fy + 3 * u + 18, 'front view', 's') + text(fx + 2 * u, ty + 3 * u + 18, 'top view', 's') + text(sx + 1.5 * u, fy + 3 * u + 18, (s.r ? 'right' : 'left') + ' side view', 's')) + svg(460, 252, isoPic(V, 225, 165, 34) + text(130, 232, 'front', 'bt') + text(335, 232, 'right side', 's'));
  out.textContent = `${SH[s.b][0]}, ${f ? 'FIRST' : 'THIRD'} ANGLE\n\nTop view: ${f ? 'BELOW' : 'ABOVE'} the front view\n${s.r ? 'Right' : 'Left'} side view: on the ${sl ? 'LEFT' : 'RIGHT'}\n\n${f ? 'First angle: the object stands between you\nand the plane, so each view falls on the\nfar side, opposite to where you looked.' : 'Third angle: the plane stands between you\nand the object, so each view stays on the\nside from which you looked.'}\n\nCheck the sizes:\n  front and top: the same length (4)\n  front and side: the same height (3)\n  top and side: the same width (3)\n\nBlue = front, orange = top surfaces in the\npicture. Dashed = hidden edges.`;
});

/* F25 small spreadsheet */
W.sheet = el => {
  lab(el); const Cc = 'ABCDEF', Rn = 7, D = { A1: 'Name', B1: 'Maths', C1: 'Physics', D1: 'Total', E1: 'Average', F1: 'Result', A2: 'Arun', B2: '78', C2: '65', D2: '=B2+C2', E2: '=AVERAGE(B2:C2)', F2: '=IF(AND(B2>=40,C2>=40),"Pass","Fail")', A3: 'Bala', B3: '35', C3: '72', D3: '=SUM(B3:C3)', E3: '=AVERAGE(B3:C3)', F3: '=IF(AND(B3>=40,C3>=40),"Pass","Fail")', A4: 'Devi', B4: '91', C4: '88', D4: '', E4: '', F4: '', A6: 'Highest', B6: '=MAX(B2:B4)', C6: '=MAX(C2:C4)', A7: 'Count', B7: '=COUNT(B2:B4)' };
  const c = div(el, 'ctl'); c.innerHTML = '<label style="flex:1 1 100%"><b class="mono" style="min-width:34px">D4</b> <input type="text" aria-label="formula bar" style="flex:1 1 260px;max-width:none;font-family:\'JetBrains Mono\',monospace"></label>';
  const t = div(el, 'wrapt'), o = div(el, 'out'); let cur = 'D4'; const fb = $('input', c);
  const ev = (a, seen) => { if (seen.includes(a)) throw '#REF! (a cell refers to itself)'; const x = (D[a] || '').trim(); if (x[0] !== '=') return x === '' ? '' : isNaN(x) ? x : +x; return calc(x.slice(1), seen.concat(a)); };
  function calc(src, seen) {                     // small recursive parser: no eval
    const tk = src.match(/"[^"]*"|[A-Za-z]+\d+|[A-Za-z]+|\d+\.?\d*|>=|<=|<>|[-+*/^()=<>,:]/g) || []; let i = 0; const pk = () => tk[i], nx = () => tk[i++], num = v => { if (v === '') return 0; if (typeof v === 'string') throw '#VALUE!'; return v; };
    const cmp = () => { let a = add(); while (['=', '<', '>', '>=', '<=', '<>'].includes(pk())) { const p = nx(), b = add(); a = p === '=' ? a === b : p === '<' ? a < b : p === '>' ? a > b : p === '>=' ? a >= b : p === '<=' ? a <= b : a !== b; } return a; };
    const add = () => { let a = mul(); while (pk() === '+' || pk() === '-') { const p = nx(), b = num(mul()); a = p === '+' ? num(a) + b : num(a) - b; } return a; };
    const mul = () => { let a = pw(); while (pk() === '*' || pk() === '/') { const p = nx(), b = num(pw()); if (p === '/' && b === 0) throw '#DIV/0!'; a = p === '*' ? num(a) * b : num(a) / b; } return a; };
    const pw = () => { const a = at(); if (pk() === '^') { nx(); return Math.pow(num(a), num(at())); } return a; };
    const at = () => {
      const x = nx(); if (x === undefined) throw '#NAME?'; if (x === '-') return -num(at()); if (x === '(') { const v = cmp(); if (nx() !== ')') throw '#NAME?'; return v; } if (x[0] === '"') return x.slice(1, -1); if (/^\d/.test(x)) return +x; if (/^[A-Za-z]+\d+$/.test(x)) { const a = x.toUpperCase(); if (!Cc.includes(a[0]) || +a.slice(1) < 1 || +a.slice(1) > Rn) throw '#REF!'; return ev(a, seen); }
      const fn = x.toUpperCase(); if (!['SUM', 'AVERAGE', 'COUNT', 'MIN', 'MAX', 'IF', 'AND', 'OR'].includes(fn) || nx() !== '(') throw '#NAME?'; const A = [];
      while (pk() !== ')') { if (pk() === undefined) throw '#NAME?'; if (tk[i + 1] === ':') { const a = nx().toUpperCase(); nx(); const b = (nx() || '').toUpperCase(); if (!/^[A-F][1-7]$/.test(a) || !/^[A-F][1-7]$/.test(b)) throw '#REF!'; for (let y = +a[1]; y <= +b[1]; y++) for (let z = Cc.indexOf(a[0]); z <= Cc.indexOf(b[0]); z++) A.push(ev(Cc[z] + y, seen)); } else A.push(cmp()); if (pk() === ',') nx(); } nx();
      const N = A.filter(v => typeof v === 'number'); if (fn === 'IF') return A[0] ? (A[1] === undefined ? true : A[1]) : (A[2] === undefined ? false : A[2]); if (fn === 'AND') return A.every(Boolean); if (fn === 'OR') return A.some(Boolean); if (fn === 'SUM') return N.reduce((p, q) => p + q, 0); if (fn === 'COUNT') return N.length; if (fn === 'AVERAGE') { if (!N.length) throw '#DIV/0!'; return N.reduce((p, q) => p + q, 0) / N.length; } return N.length ? Math[fn.toLowerCase()](...N) : 0;
    };
    const v = cmp(); if (i < tk.length) throw '#NAME?'; return v;
  }
  const val = a => { try { const v = ev(a, []); return v === true ? 'TRUE' : v === false ? 'FALSE' : typeof v === 'number' ? fmt(v, 2) : v; } catch (e) { return typeof e === 'string' ? e : '#NAME?'; } };
  const draw = () => {
    t.innerHTML = '<table style="table-layout:fixed;min-width:520px"><tr><th style="width:34px"></th>' + [...Cc].map(x => `<th style="text-align:center">${x}</th>`).join('') + '</tr>' + [...Array(Rn)].map((_, r) => `<tr><th>${r + 1}</th>` + [...Cc].map(x => { const a = x + (r + 1), v = val(a), n = !isNaN(String(v).replace(/,/g, '')) && v !== ''; return `<td data-a="${a}" style="cursor:pointer;height:26px;text-align:${n ? 'right' : 'left'};${a === cur ? 'outline:3px solid var(--acc);outline-offset:-3px;' : ''}${v === 'Fail' || (n && 'BC'.includes(x) && r > 0 && r < 4 && +v < 40) ? 'font-weight:700;background:var(--hi)' : ''}">${esc(v)}</td>`; }).join('') + '</tr>').join('') + '</table>';
    $('b', c).textContent = cur; const x = D[cur] || '', v = val(cur);
    o.textContent = `${cur} holds: ${x || '(empty)'}\n${x[0] === '=' ? 'Result:   ' + v : ''}\n\nTry: in D4 type =B4+C4, in E4 =AVERAGE(B4:C4),\nin F4 =IF(AND(B4>=40,C4>=40),"Pass","Fail").\nThen change a mark: every result follows.\nMarks below 40 are shaded: conditional formatting.\nFunctions here: SUM AVERAGE COUNT MIN MAX IF AND OR`;
  };
  t.onclick = e => { const d = e.target.closest('td[data-a]'); if (d) { cur = d.dataset.a; fb.value = D[cur] || ''; draw(); fb.focus(); } }; fb.oninput = () => { D[cur] = fb.value; draw(); }; fb.onkeydown = e => { if (e.key === 'Enter') { const r = +cur[1]; cur = cur[0] + (r < Rn ? r + 1 : 1); fb.value = D[cur] || ''; draw(); } }; fb.value = D[cur] || ''; draw();
};

/* F26 physics record checker, experiments 1-8 */
W.recphy1 = el => recordLab(el, [['1', '1 Screw gauge, glass plate'], ['2', '2 Vernier, cylinder'], ['3', '3 Parallelogram law'], ['4', "4 Lami's theorem"], ['5', '5 Comparing viscosities'], ['6', "6 Stokes' method"], ['7', '7 Sonometer'], ['8', '8 Deflection magnetometer']], s => ({
  1: [['Pitch scale, mm', 2], ['Head scale, div', 34], ['Zero error, div (+ or −)', 2], ['Least count, mm', 0.01], ['Area of plate, cm²', 24], () => { const t = s.a + (s.b - s.c) * s.d; return `Corrected HSR = ${s.b} − (${s.c}) = ${fmt(s.b - s.c)} div\nThickness = ${s.a} + ${fmt(s.b - s.c)} × ${s.d}\n  = ${fmt(t, 3)} mm = ${fmt(t / 10, 4)} cm\nVolume = area × thickness\n  = ${fmt(s.g * t / 10, 3)} cm³\n  = ${fmt(s.g * t / 10, 3)} ×10⁻⁶ m³`; }],
  2: [['Length, cm', 5.26], ['Diameter, cm', 2.34], ['Zero error, cm (+ or −)', 0], () => { const l = s.a - s.c, d = s.b - s.c; return `Corrected length   = ${fmt(l, 3)} cm\nCorrected diameter = ${fmt(d, 3)} cm, r = ${fmt(d / 2, 3)} cm\nVolume = πr²l = ${fmt(PI * d * d / 4 * l, 2)} cm³\n  = ${fmt(PI * d * d / 4 * l, 2)} ×10⁻⁶ m³\n\nIn % terms an error in the diameter counts\ntwice, because it is squared.`; }],
  3: [['P, g', 100], ['Q, g', 150], ['R, g', 218], ['Angle AOB, °', 60], ['Angle COD, °', 179], () => { const r = Math.sqrt(s.a ** 2 + s.b ** 2 + 2 * s.a * s.b * Math.cos(rad(s.d))), e = (r - s.c) / s.c * 100; return `OC by calculation = √(P² + Q² + 2PQ cos θ)\n  = ${fmt(r, 1)} g\nMeasured R = ${s.c} g\nDifference = ${fmt(e, 1)} %  ${Math.abs(e) < 3 ? '✓ the law is verified' : '⚠ check the pulleys and angles'}\nAngle COD = ${s.g}°  ${Math.abs(s.g - 180) <= 3 ? '✓ near 180°' : '⚠ should be 180°'}`; }],
  4: [['P, g', 100], ['Q, g', 150], ['R, g', 218], ['α opposite P, °', 156.6], ['β opposite Q, °', 143.4], ['γ opposite R, °', 60], () => { const r = [[s.a, s.d], [s.b, s.g], [s.c, s.h]].map(q => q[0] / Math.sin(rad(q[1]))), m = (r[0] + r[1] + r[2]) / 3, w = Math.max(...r.map(x => Math.abs(x - m))) / m * 100, t = s.d + s.g + s.h; return `P/sin α = ${fmt(r[0], 1)}\nQ/sin β = ${fmt(r[1], 1)}\nR/sin γ = ${fmt(r[2], 1)}\nMean    = ${fmt(m, 1)}, largest difference ${fmt(w, 1)} %\n${w < 5 ? '✓ Lami\'s theorem is verified.' : '⚠ The ratios do not agree: measure again.'}\n\nSum of angles = ${fmt(t, 1)}° ${Math.abs(t - 360) < 2 ? '✓' : '⚠ must be 360°'}`; }],
  5: [['Time for liquid 1, s', 62], ['Time for liquid 2, s', 78], ['Density 1, kg/m³', 1000], ['Density 2, kg/m³', 800], () => `η₁/η₂ = ρ₁t₁/(ρ₂t₂)\n  = ${s.c}×${s.a}/(${s.d}×${s.b})\n  = ${fmt(s.c * s.a / s.d / s.b, 3)}\n\nUse the same burette range for both\nliquids, and take the mean over\nseveral ranges.`],
  6: [['Ball radius, mm', 1], ['Ball density, kg/m³', 2500], ['Liquid density, kg/m³', 960], ['Distance fallen, cm', 10], ['Time, s', 28], () => { const v = s.d / 100 / s.g, r = s.a / 1e3, n = 2 * r * r * (s.b - s.c) * 9.8 / 9 / v; return `v = h/t = ${(v * 1e3).toPrecision(3)} ×10⁻³ m/s\nη = 2r²(ρ − σ)g/(9v)\n  = ${fmt(n, 3)} N·s/m²${s.b <= s.c ? '\n⚠ The ball would float.' : ''}\n\nr²/v should stay the same for balls of\ndifferent size: r²t = ${fmt(s.a * s.a * s.g, 2)} mm²·s`; }],
  7: [['Load, kg', 2], ['Vibrating length, cm', 24.2], ['Wire diameter, mm', 0.4], ['Wire density, kg/m³', 7800], () => { const m = PI * (s.c / 2e3) ** 2 * s.d, T = s.a * 9.8, n = Math.sqrt(T / m) / (2 * s.b / 100); return `m = πr²ρ = ${(m * 1e3).toPrecision(3)} ×10⁻³ kg/m\nT = Mg = ${fmt(T, 1)} N\n√T/l = ${fmt(Math.sqrt(T) / (s.b / 100), 2)}  (constant for the fork)\nn = (1/2l)√(T/m) = ${fmt(n, 1)} Hz`; }],
  8: [['Mean θ₁, °', 48], ['Mean θ₂, °', 36], () => `M₁/M₂ = tan θ₁/tan θ₂\n  = ${fmt(Math.tan(rad(s.a)), 4)}/${fmt(Math.tan(rad(s.b)), 4)}\n  = ${fmt(Math.tan(rad(s.a)) / Math.tan(rad(s.b)), 3)}\n\n${[s.a, s.b].every(x => x >= 30 && x <= 60) ? '✓ Both deflections lie between 30° and 60°.' : '⚠ Keep the deflections between 30° and 60°:\nchange the distance.'}`]
}));

/* F27 virtual titration */
W.titrate = el => {
  lab(el); const c = div(el, 'ctl'), row = div(el, 'row'), box = div(row), o = div(row, 'out'); let V = 0, true_ = 0, N = 0.1, done = [], stopped = false;
  c.innerHTML = '<label>Experiment <select><option value="a">NaOH into HCl, phenolphthalein</option><option value="k">KMnO₄ into ferrous salt, self-indicating</option><option value="e">EDTA into hard water, EBT</option></select></label>' + [['5', '+5 ml'], ['1', '+1 ml'], ['0.1', '+0.1 ml'], ['0.05', '1 drop'], ['r', '⏹ Read the burette'], ['n', '↻ New flask']].map(b => `<button type="button" data-b="${b[0]}">${b[1]}</button>`).join('');
  const C = { a: [['#f4f7fb', '#f7c6dc', '#e0407f'], '20 ml of 0.1 N HCl is in the flask.\nThe burette holds NaOH of unknown strength.', 'NaOH', 'N'], k: [['#f3f6ea', '#f4cfe0', '#a03a8c'], '20 ml of 0.1 N ferrous salt with dilute\nH₂SO₄ is in the flask. KMnO₄ in the burette.', 'KMnO₄', 'N'], e: [['#8e2a50', '#6b4a86', '#2f62b5'], '20 ml of 0.01 M hard water with buffer is\nin the flask. EDTA is in the burette.', 'EDTA', 'M'] };
  const fresh = all => { if (all) { true_ = 16 + Math.random() * 8; done = []; } V = 0; stopped = false; draw(); };
  const draw = () => {
    const k = $('select', c).value, q = C[k], d = V - true_, col = d < -.12 ? q[0][0] : d < .02 ? q[0][1] : d < .35 ? (k === 'e' ? q[0][2] : q[0][1]) : q[0][2], S = k === 'e' ? .01 : .1, y = 30 + Math.min(50, V) * 3.2;
    box.innerHTML = svg(460, 330, rect(216, 20, 28, 176, 'fg') + rect(219, y, 22, 193 - y, 'fb') + [0, 10, 20, 30, 40, 50].map(v => line(244, 30 + v * 3.2, 254, 30 + v * 3.2, 'd') + text(258, 34 + v * 3.2, v, 's', 'start')).join('') + line(230, 196, 230, 218, 'k') + (V > 0 && !stopped ? circ(230, 226, 3, 'fp') : '') + `<path class="k" d="M214 232 L214 250 L170 312 L290 312 L246 250 L246 232"/><path d="M186 290 L173 311 L287 311 L274 290 Z" style="fill:${col};stroke:var(--ink);stroke-width:1"/>` + text(310, 300, 'colour in the flask', 's', 'start') + text(60, 60, 'burette', 's') + text(60, 80, fmt(V, 2) + ' ml', 'bt'));
    const cc = done.length > 1 && done.some((a, i) => done.some((b, j) => i < j && Math.abs(a - b) <= .1001)), pr = cc ? (() => { for (let i = 0; i < done.length; i++) for (let j = i + 1; j < done.length; j++) if (Math.abs(done[i] - done[j]) <= .1001) return (done[i] + done[j]) / 2; })() : 0;
    o.textContent = `${q[1]}\n\nAdded: ${fmt(V, 2)} ml\n${stopped ? (d < -.12 ? '⚠ You stopped before the end point.' : d > .35 ? `⚠ You passed the end point by ${fmt(d, 2)} ml.\nThrow it away and try again.` : '✓ Good end point.') : d < -2 ? 'No lasting change yet.' : d < -.12 ? 'Close now: go drop by drop.' : d < .35 ? 'The colour has just changed: STOP and read.' : 'Too much has been added.'}\n\nReadings kept: ${done.length ? done.map(x => fmt(x, 2)).join(', ') + ' ml' : 'none'}\n${cc ? `✓ Concordant: ${fmt(pr, 2)} ml\n\nStrength of ${q[2]} = 20 × ${S}/${fmt(pr, 2)}\n  = ${fmt(20 * S / pr, 4)} ${q[3]}\nTrue value in this game: ${fmt(20 * S / true_, 4)} ${q[3]}` : 'Repeat until two readings agree within\n0.1 ml.'}`;
  };
  c.onclick = e => { const b = e.target.closest('button'); if (!b) return; const x = b.dataset.b; if (x === 'n') fresh(false); else if (x === 'r') { if (!stopped) { stopped = true; const d = V - true_; if (d > -.12 && d < .35) done.push(+V.toFixed(2)); } draw(); } else if (!stopped) { V = Math.min(50, V + +x); draw(); } };
  $('select', c).onchange = () => fresh(true); fresh(true); void N;
};

/* F27 chemistry record checker */
const est = (s, w, mass, n1, n2) => { const n = s.a * s.b / s.c, u = s.d * n / s.b; return `TITRATION I\n${n1}: ${s.b} ml of ${s.a} N\nneeds ${s.c} ml of ${w}\nN(${w}) = ${s.b} × ${s.a}/${s.c} = ${fmt(n, 4)} N\n\nTITRATION II\nN(${n2}) = ${s.d} × ${fmt(n, 4)}/${s.b}\n  = ${fmt(u, 4)} N\n\nMass in ${s.g} ml = ${mass} × ${fmt(u, 4)} × ${s.g}/1000\n  = ${fmt(mass * u * s.g / 1e3, 3)} g`; };
const ei = (n1, w, n2) => [[`Strength of ${n1}, N`, 0.1], ['Pipette, ml', 20], [`Titre I, ${w}, ml`, 19.2], [`Titre II, ${w}, ml`, 21.5], ['Volume of the whole solution, ml', 100]];
W.recchem1 = el => recordLab(el, [['a', 'Sulphuric acid'], ['b', 'Sodium hydroxide'], ['m', 'Mohr salt'], ['f', 'Ferrous ion'], ['h', 'Hardness by EDTA'], ['r', 'Residual chlorine'], ['p', 'pH to hydrogen ion']], s => ({
  a: [...ei('HCl', 'NaOH'), () => est(s, 'NaOH', 49, 'HCl', 'H₂SO₄')],
  b: [...ei('KOH', 'H₂SO₄'), () => est(s, 'H₂SO₄', 40, 'KOH', 'NaOH')],
  m: [...ei('FeSO₄', 'KMnO₄'), () => est(s, 'KMnO₄', 392, 'FeSO₄', 'Mohr salt')],
  f: [...ei('FAS', 'KMnO₄'), () => est(s, 'KMnO₄', 55.85, 'FAS', 'Fe²⁺')],
  h: [['Standard hard water, M', 0.01], ['Pipette, ml', 20], ['EDTA for standard, ml', 19.8], ['EDTA for sample, ml', 9.4], () => { const e = s.a * s.b / s.c, m = s.d * e / s.b; return `M(EDTA) = ${s.b} × ${s.a}/${s.c} = ${fmt(e, 5)} M\nM(sample) = ${s.d} × ${fmt(e, 5)}/${s.b} = ${fmt(m, 5)} M\n\nHardness = M × 100 × 1000\n  = ${fmt(m * 1e5, 0)} ppm of CaCO₃\n\n${m * 1e5 < 200 ? 'Within the desirable 200 ppm.' : m * 1e5 < 600 ? 'Above the desirable 200 ppm.' : 'Very hard.'}`; }],
  r: [['Sample, ml', 100], ['Thiosulphate, ml', 1.2], ['Strength of thiosulphate, N', 0.01], () => { const c = s.b * s.c * 35.46 * 1e3 / s.a; return `Chlorine = V × N × 35.46 × 1000/sample\n  = ${fmt(c, 2)} mg/litre\n\n${c < .2 ? 'Below 0.2: too little protection.' : c <= 5 ? 'At least 0.2 ✓, and below the WHO upper\nguideline of 5 mg/litre.' : 'Above the WHO guideline of 5 mg/litre.'}`; }],
  p: [['pH of sample 1', 6.8], ['pH of sample 2', 4.2], ['pH of sample 3', 8.9], () => [s.a, s.b, s.c].map((p, i) => { const h = Math.pow(10, -p), x = Math.floor(Math.log10(h)); return `Sample ${i + 1}: pH ${p}  ${p < 6.95 ? 'acidic' : p > 7.05 ? 'alkaline' : 'neutral'}\n  [H⁺] = ${fmt(h / 10 ** x, 2)} ×10^${String(x).replace('-', '−')} g ion/litre`; }).join('\n') + '\n\n[H⁺] = 10^(−pH)'],
}));
})();

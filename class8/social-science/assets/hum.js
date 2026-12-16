/*
TOOL:    cbse_humanities_widgets
FAMILY:  CBSE_REVISION / Maths and Science kits (shared engine for every class)
VERSION: 1.1.0
DATE:    2026-12-16
CHAT:    Fill topic gaps in Class I-XII study explorers from NCERT books
CHANGES: 1.1.0 - keeps the word meanings (words) for the Glossary tab
         1.0.0 - G9.hum(spec): builds a full chapter (Revise, Explore, Practice, Check, Teach, slides, key-ideas sheet)
         from compact content for Social Science, English, Hindi and other text subjects; timeline/stage stepper,
         sorter, flash cards, match-up; generators from terms, facts, Q&A and sort groups
*/
(function () {
  'use strict';
  const G9 = window.G9 = window.G9 || {};
  const S = G9.S9;

  // spec fields (all optional except no, title, one):
  // no, part, short, title, blurb, one, sec:[[heading, html]], facts:[[k,v]], terms:[[t,d]], traps:[..], bridge,
  // steps:{title, intro, list:[[t, text]]}, sort:{title, intro, groups:[..], items:[[t, g, note]]},
  // cards:[[front, back]], qa:[[q, a]], quiz:[[q, [o0,o1,o2,o3], aIdx, why]], words:[[word, meaning]],
  // out:[outcomes], mis:[misconceptions], act:[activities], hw, board
  G9.hum = function (s) {
    const explore = [];
    if (s.steps) explore.push({
      title: s.steps.title || 'Step by step', intro: (s.steps.intro || 'Press ▶ to play, or <kbd>S</kbd> for one step at a time.'),
      build(el, K) { return S.stages(el, K, { stages: s.steps.list.map(x => [x[0], x[1]]), ms: 2600 }); }
    });
    if (s.sort) explore.push({
      title: s.sort.title || 'Sort it', intro: s.sort.intro || 'Click an item, then click its group. <kbd>S</kbd> shows the next answer.',
      build(el, K) { return S.sorter(el, K, { groups: s.sort.groups, items: s.sort.items }); }
    });
    const cardList = (s.cards || []).concat((s.words || []).map(w => [w[0], w[1]]));
    if (!cardList.length && explore.length < 2 && s.terms) s.terms.forEach(t => cardList.push([t[0], t[1]]));
    if (cardList.length) explore.push({
      title: s.cardsTitle || (s.words ? 'Word cards' : (s.cards ? 'Flash cards' : 'Key-term cards')), intro: 'Click the card to flip it. <kbd>S</kbd> flips and moves on.',
      build(el, K) { return S.cards(el, K, { items: cardList }); }
    });
    if (s.match) explore.push({
      title: s.match.title || 'Match up', intro: s.match.intro || 'Pick an item on the left; see what it goes with.',
      build(el, K) {
        const row = K.row(el); let k = 0; const rd = K.read(el);
        const sel = K.select(row, s.match.left || 'item', s.match.pairs.map(p => p[0]), i => { k = i; draw(); });
        function draw() { const p = s.match.pairs[k]; rd.innerHTML = `<b>${p[0]}</b> → ${p[1]}${p[2] ? '<br><span class="muted">' + p[2] + '</span>' : ''}`; }
        const step = () => { k = (k + 1) % s.match.pairs.length; sel.value = k; draw(); };
        K.button(row, 'Next (S)', step); draw(); return { step, play() {}, pause() {} };
      }
    });

    if (explore.length < 2 && s.facts && s.facts.length > 2 && !s.match) explore.push({
      title: 'Quick facts', intro: 'Pick an item; see the answer. <kbd>S</kbd> moves to the next.',
      build(el, K) {
        const row = K.row(el); let k = 0; const rd = K.read(el);
        const sel = K.select(row, 'fact', s.facts.map(p => p[0]), i => { k = i; draw(); });
        function draw() { rd.innerHTML = `<b>${s.facts[k][0]}</b> → ${s.facts[k][1]}`; }
        const step = () => { k = (k + 1) % s.facts.length; sel.value = k; draw(); };
        K.button(row, 'Next (S)', step); draw(); return { step, play() {}, pause() {} };
      }
    });
    const gens = [];
    if (s.terms && s.terms.length > 1) gens.push({ title: 'Key terms', gen(R) { const t = R.pick(s.terms); return R.chance(.5) ? { q: `What does “${t[0]}” mean?`, a: t[1] } : { q: `Which term means: ${t[1]}?`, a: t[0] }; } });
    if (s.words && s.words.length > 1) gens.push({ title: 'Word meanings', gen(R) { const t = R.pick(s.words); return { q: `Meaning of “${t[0]}”?`, a: t[1] }; } });
    if (s.facts && s.facts.length > 1) gens.push({ title: 'Key facts', gen(R) { const t = R.pick(s.facts); return { q: `${t[0]}?`, a: t[1] }; } });
    if (s.sort) gens.push({ title: 'Which group?', gen(R) { return S.groupQ(R, s.sort.items, s.sort.groups, s.sort.stem || 'Which group: '); } });
    if (s.qa && s.qa.length) gens.push({ title: 'Short answers', levels: [2, 3], gen(R) { return S.pickQ(R, s.qa); } });
    if (s.steps && s.steps.list.length > 2) gens.push({ title: 'Order of events', levels: [2, 3], gen(R) { const L = s.steps.list; const i = R.int(0, L.length - 2); return { q: `What comes right after “${L[i][0]}”?`, a: L[i + 1][0] }; } });

    const quiz = (s.quiz || []).map(x => ({ q: x[0], o: x[1], a: x[2], e: x[3] || '' }));
    // top up the quiz to 8 from facts and word meanings (distractors from the same list)
    const pool = [];
    (s.facts || []).forEach(f => pool.push([f[0] + '?', f[1], s.facts.map(x => x[1])]));
    (s.words || s.terms || []).forEach(w => pool.push([`Meaning of “${w[0]}”?`, w[1], (s.words || s.terms).map(x => x[1])]));
    (s.qa || []).forEach(x => pool.push([x[0], x[1], s.qa.map(y => y[1])]));
    const allVals = [...new Set(pool.map(x => x[1]))];
    for (let i = 0; quiz.length < 8 && i < pool.length; i++) {
      const [q, a, all] = pool[i]; let others = [...new Set(all.filter(x => x !== a))];
      if (others.length < 3) others = allVals.filter(x => x !== a);
      if (others.length < 3 || quiz.some(z => z.q === q)) continue;
      const k = i % 4; const wrong = [0, 1, 2].map(j => others[(i + j) % others.length]);
      const o = wrong.slice(); o.splice(k, 0, a);
      quiz.push({ q, o, a: k, e: '' });
    }

    const sec = (s.sec || []).map(x => ({ h: x[0], html: x[1] }));
    const heads = sec.map(x => x.h);
    const teach = {
      outcomes: s.out || heads.slice(0, 3).map(h => 'Explain: ' + h),
      periods: s.periods || [
        { t: heads.slice(0, 2).join(' · ') || s.title, flow: [['10 min', 'Warm-up: what do pupils already know? Read the In-one-line summary.'], ['20 min', 'Read and discuss: ' + (heads.slice(0, 2).join('; ') || 'the chapter')], ['10 min', explore[0] ? 'Explore panel: ' + explore[0].title : 'Pair talk on key terms.']] },
        { t: heads.slice(2).join(' · ') || 'Practice', flow: [['15 min', 'Read and discuss: ' + (heads.slice(2).join('; ') || 'revision')], ['15 min', explore[1] ? 'Explore panel: ' + explore[1].title : 'Practice tab questions.'], ['10 min', 'Check quiz (exit ticket).']] }
      ],
      misconceptions: s.mis || (s.traps || []).slice(0, 3),
      activities: s.act || ['Make a one-page mind map of the chapter.', 'Pair quiz using the flash cards.'],
      exit: (s.qa || []).slice(0, 3).map(x => x[0]),
      homework: s.hw || 'Write answers to three Practice questions in your notebook and learn the key terms.'
    };
    const slides = [{ t: s.title, b: heads.length ? heads.slice(0, 6) : [s.one] }];
    sec.slice(0, 6).forEach(x => slides.push({ t: x.h, b: x.html.replace(/<li>/g, '\n').replace(/<[^>]+>/g, '').split(/\n|(?<=\.)\s+/).map(y => y.trim()).filter(Boolean).slice(0, 5) }));
    if (s.qa && s.qa.length) slides.push({ t: 'Think and share', b: s.qa.slice(0, 3).map(x => x[0]) });

    const cut = (t, n) => { t = String(t); return t.length > n ? t.slice(0, n - 1).replace(/[\s,;:]+\S*$/, '') + '…' : t; };
    const pairs = (L, k, n) => L.slice(0, k).map(x => [x[0], cut(x[1], n)]);
    const groups = [];
    if (s.facts && s.facts.length) groups.push([s.factsTitle || 'Key facts', pairs(s.facts, 7, 44)]);
    if (s.words && s.words.length && s.terms) groups.push(['Word meanings', pairs(s.words, 7, 44)]);
    if (s.steps && !(s.facts && s.facts.length)) groups.push([s.steps.title || 'Sequence', pairs(s.steps.list, 5, 50)]);

    G9.register({
      no: s.no, part: s.part || 'All chapters', short: s.short || s.title, title: s.title, blurb: s.blurb || s.one,
      revise: { oneLine: s.one, sections: sec, formulas: s.facts || [], terms: s.terms || (s.words || null), words: s.words || null, traps: s.traps || null, board: s.board || null, bridge: s.bridge || null },
      explore, gens, quiz, teach, slides,
      fs: { groups, ex: pairs(s.qa || [], 2, 70), rem: (s.traps || []).slice(0, 2).map(t => cut(t, 90)) }
    });
  };
})();

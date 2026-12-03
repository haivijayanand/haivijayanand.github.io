/*
TOOL: Chess Studio – analysis board
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – live Stockfish lines + arrows, scoresheet with variations/comments/NAGs, game review with accuracy and eval graph, PGN/FEN load/export
*/
import { Board, ARROW } from './board.js';
import { Game, parsePgn, toPgn, splitGames, gameLabel, NAG, moveNo, isWhiteMove, START } from './pgn.js';
import { Chess, validateFen } from './chess.js';
import { engine, winPct, fmtEval } from './engine.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const CLS = { inacc: ['?!', 'g-inacc', 'Inaccuracy'], mist: ['?', 'g-mist', 'Mistake'], blund: ['??', 'g-blund', 'Blunder'] };
const NAGBTN = [[1, '!'], [2, '?'], [3, '!!'], [4, '??'], [5, '!?'], [6, '?!'], [10, '='], [16, '±'], [17, '∓'], [18, '+−'], [19, '−+']];
const HDR = ['White', 'Black', 'WhiteElo', 'BlackElo', 'Event', 'Site', 'Date', 'Round', 'Result', 'ECO'];

const SAMPLE = `[Event "Casual game, Paris Opera house"]
[Site "Paris FRA"]
[Date "1858.??.??"]
[White "Paul Morphy"]
[Black "Duke Karl / Count Isouard"]
[Result "1-0"]

{Sample game – Morphy's famous Opera Game. Load your own game from "Load / export game", or just move the pieces.}
1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7
8. Nc3 c6 9. Bg5 b5 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7
14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+ Nxb8 17. Rd8# 1-0`;

function sanLine(fen, pv, max = 12) {
  const c = new Chess(fen); const out = [];
  let ply = (+(fen.split(' ')[5] || 1) - 1) * 2 + (fen.split(' ')[1] === 'b' ? 1 : 0);
  for (const u of pv.slice(0, max)) {
    let m; try { m = c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }); } catch { break; }
    const no = Math.floor(ply / 2) + 1;
    out.push(ply % 2 === 0 ? `${no}. ${m.san}` : (out.length ? m.san : `${no}… ${m.san}`)); ply++;
  }
  return out;
}
function sanOf(fen, uci) { if (!uci) return ''; try { return new Chess(fen).move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }).san; } catch { return uci; } }

export class Analyser {
  constructor() {
    this.game = new Game(); this.files = []; this.visible = false; this.reviewing = false; this.reviewed = null;
    this.engOn = true; this.lines = [];
    this.board = new Board($('aBoard'), { onMove: (f, t, p) => this.userMove(f, t, p), dests: sq => this.dests(sq) });
    this.board.setMovable('both');
    this.bind();
    this.loadText(SAMPLE, { quiet: true });
  }

  /* ---------- wiring ---------- */
  bind() {
    $('aFirst').onclick = () => this.goTo(this.game.root);
    $('aPrev').onclick = () => this.game.cur.parent && this.goTo(this.game.cur.parent);
    $('aNext').onclick = () => this.game.cur.children[0] && this.goTo(this.game.cur.children[0]);
    $('aLast').onclick = () => { let n = this.game.cur; while (n.children[0]) n = n.children[0]; this.goTo(n); };
    $('aFlip').onclick = () => { this.board.flip(); this.paintEval(this.shownEval); };
    $('aEngOn').onchange = e => { this.engOn = e.target.checked; this.analyse(); };
    $('aLines').onchange = () => this.analyse();
    $('aDepth').onchange = () => this.analyse();
    $('aArrows').onchange = () => this.drawArrows();
    $('aReview').onclick = () => this.review();
    $('aRevWrite').onclick = () => this.writeReview();
    $('aPlayHere').onclick = () => window.dispatchEvent(new CustomEvent('chess:playfrom', { detail: { fen: this.game.cur.fen } }));
    $('aPromote').onclick = () => { if (this.game.promote(this.game.cur)) { this.renderSheet(); this.markDirty(); } };
    $('aDelete').onclick = () => { const p = this.game.remove(this.game.cur); if (p) { this.markDirty(); this.goTo(p); } };
    $('aSheet').onclick = e => { const el = e.target.closest('[data-id]'); if (el) this.goTo(this.game.byId.get(+el.dataset.id)); };
    $('aRevSum').onclick = e => { const b = e.target.closest('button[data-c]'); if (b) this.jumpTo(b.dataset.c, b.dataset.s); };
    let t;
    $('aComment').oninput = e => { this.game.cur.comment = e.target.value.trim(); clearTimeout(t); t = setTimeout(() => this.renderSheet(), 250); };
    $('aNags').innerHTML = NAGBTN.map(([c, g]) => `<button type="button" data-n="${c}" title="NAG $${c}">${g}</button>`).join('');
    $('aNags').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      const n = +b.dataset.n, node = this.game.cur; if (!node.parent) return;
      const group = n <= 6 ? x => x <= 6 : x => x >= 10;
      const had = node.nags.includes(n);
      node.nags = node.nags.filter(x => !group(x));
      if (!had) node.nags.push(n);
      this.renderNags(); this.renderSheet();
    };
    $('aLoad').onclick = () => this.loadText($('aIn').value);
    $('aFile').onchange = e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader(); r.onload = () => this.loadText(String(r.result)); r.readAsText(f); e.target.value = '';
    };
    $('aPick').onchange = e => this.loadGame(+e.target.value);
    $('aNew').onclick = () => { this.game = new Game(); this.files = []; $('aPick').hidden = true; this.afterLoad(); this.msg('New empty board.'); };
    $('aCopyPgn').onclick = () => this.copy(toPgn(this.game), 'PGN');
    $('aCopyFen').onclick = () => this.copy(this.game.cur.fen, 'FEN');
    $('aSavePgn').onclick = () => {
      const pgn = toPgn(this.game);
      const h = this.game.headers, name = `${h.White || 'White'}_vs_${h.Black || 'Black'}`.replace(/[^\w\- ]+/g, '').replace(/\s+/g, '_') + '.pgn';
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([pgn], { type: 'application/x-chess-pgn' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); } catch (e) { }
      $('aIn').value = pgn; this.msg('PGN saved as ' + name + ' (also placed in the box above).');
    };
    $('aHdr').innerHTML = HDR.map(k => `<label>${k}<input data-h="${k}" autocomplete="off"></label>`).join('');
    $('aHdr').oninput = e => { const k = e.target.dataset.h; if (!k) return; const v = e.target.value.trim(); v ? this.game.headers[k] = v : delete this.game.headers[k]; this.renderPlayers(); };
    new ResizeObserver(() => this.drawGraph()).observe($('aGraph'));
  }

  show() { this.visible = true; this.analyse(); }
  hide() { this.visible = false; if (this.engStarted) engine('live').halt(); }

  key(e) {
    const k = e.key;
    if (k === 'ArrowLeft') { $('aPrev').click(); return true; }
    if (k === 'ArrowRight') { $('aNext').click(); return true; }
    if (k === 'Home' || k === 'ArrowUp') { $('aFirst').click(); return true; }
    if (k === 'End' || k === 'ArrowDown') { $('aLast').click(); return true; }
    if (k === 'f' || k === 'F') { $('aFlip').click(); return true; }
    if (k === 'e' || k === 'E') { const c = $('aEngOn'); c.checked = !c.checked; c.onchange({ target: c }); return true; }
    return false;
  }

  msg(t, err) { const m = $('aMsg'); m.textContent = t; m.className = 'msg' + (err ? ' err' : ''); }
  async copy(text, what) {
    $('aIn').value = text;
    try { await navigator.clipboard.writeText(text); this.msg(what + ' copied to the clipboard.'); }
    catch { $('aIn').select(); this.msg(what + ' placed in the box above – press Ctrl+C to copy.'); }
  }
  markDirty() { if (this.reviewed) { this.reviewed = null; $('aGraph').hidden = true; } }

  /* ---------- loading ---------- */
  loadText(text, opt = {}) {
    text = (text || '').trim();
    if (!text) { this.msg('Paste a PGN or a FEN first.', true); return; }
    if (!text.includes('[') && !/\d\./.test(text) && validateFen(text).ok) {
      this.game = new Game(text); this.files = []; $('aPick').hidden = true;
      this.afterLoad(); this.msg('Position loaded from FEN.'); return;
    }
    if (!text.includes('[') && text.split(/\s+/).length >= 4 && /\//.test(text)) {
      const v = validateFen(text); this.msg('This FEN is not valid: ' + v.error, true); return;
    }
    this.files = splitGames(text);
    const pick = $('aPick');
    if (this.files.length > 1) {
      pick.innerHTML = this.files.slice(0, 3000).map((g, i) => `<option value="${i}">${esc(gameLabel(g, i))}</option>`).join('');
      pick.hidden = false;
    } else pick.hidden = true;
    if (this.loadGame(0, opt) && !opt.quiet) this.msg(this.files.length > 1 ? `${this.files.length} games found – showing game 1. Pick another from the list.` : 'Game loaded.');
  }

  loadGame(i, opt = {}) {
    try { this.game = parsePgn(this.files[i]); }
    catch (err) { this.msg('Could not read this game: ' + err.message, true); return false; }
    this.afterLoad();
    if (opt.review) this.review();
    return true;
  }

  afterLoad() {
    this.reviewed = null; this.reviewing = false;
    $('aGraph').hidden = true; $('aRevCard').hidden = true; $('aReview').textContent = 'Review game';
    document.querySelectorAll('#aHdr input').forEach(inp => (inp.value = this.game.headers[inp.dataset.h] || ''));
    this.renderPlayers();
    this.goTo(this.game.root);
  }

  /* ---------- moving ---------- */
  dests(sq) { try { return new Chess(this.game.cur.fen).moves({ square: sq, verbose: true }).map(m => m.to); } catch { return []; } }

  userMove(from, to, promotion) {
    const n = this.game.play(this.game.cur, { from, to, promotion });
    if (!n) { this.board.render(); return; }
    this.goTo(n);
  }

  goTo(node) {
    if (!node) return;
    const g = this.game; g.cur = node;
    this.board.setFen(node.fen);
    this.board.lastMove = node.from ? [node.from, node.to] : null;
    let ck = null;
    if (node.check) { const t = node.fen.split(' ')[1]; ck = Object.keys(this.board.map).find(s => this.board.map[s] === t + 'k'); }
    this.board.setCheck(ck);
    this.lines = []; this.board.setArrows([]);
    $('aComment').value = node.comment || '';
    $('aCommentLbl').textContent = node.parent ? `Comment after ${moveNo(node)}${isWhiteMove(node) ? '.' : '…'} ${node.san}` : 'Comment before the first move (game introduction)';
    this.renderNags(); this.renderSheet();
    this.paintEval(node.ev || null);
    this.drawGraph();
    this.analyse();
  }

  renderNags() {
    const n = this.game.cur;
    $('aNags').querySelectorAll('button').forEach(b => { b.classList.toggle('on', n.nags.includes(+b.dataset.n)); b.disabled = !n.parent; });
  }

  /* ---------- engine ---------- */
  analyse() {
    const node = this.game.cur, box = $('aEngLines');
    if (!this.visible) return;
    const c = new Chess(node.fen);
    if (c.isGameOver()) {
      const t = c.isCheckmate() ? `Checkmate – ${c.turn() === 'w' ? 'Black' : 'White'} wins` : c.isStalemate() ? 'Stalemate – draw' : c.isInsufficientMaterial() ? 'Insufficient material – draw' : 'Draw';
      box.innerHTML = `<div class="ln"><span class="ev">${c.isCheckmate() ? '#' : '½'}</span><span>${t}</span></div>`;
      this.paintEval(c.isCheckmate() ? { mate: 0, cp: null, matedSide: c.turn() } : { cp: 0, mate: null });
      if (this.engStarted) engine('live').halt();
      return;
    }
    if (!this.engOn) { box.innerHTML = '<div class="ln muted">Engine is off. Press E or tick “On”.</div>'; if (this.engStarted) engine('live').halt(); this.board.setArrows([]); return; }
    this.engStarted = true;
    const multipv = +$('aLines').value, depth = +$('aDepth').value;
    if (!this.lines.length) box.innerHTML = '<div class="ln muted">Thinking…</div>';
    let raf = 0;
    engine('live').search(node.fen, 'depth ' + depth, {
      multipv, onInfo: lines => {
        if (node !== this.game.cur) return;
        this.lines = lines;
        if (!raf) raf = requestAnimationFrame(() => { raf = 0; this.renderLines(node); });
      }
    }).then(r => { if (r && node === this.game.cur) { this.lines = r.lines; this.renderLines(node, true); } });
  }

  renderLines(node, done) {
    const L = this.lines; if (!L.length) return;
    $('aEngLines').innerHTML = L.map((l, i) => {
      const san = sanLine(node.fen, l.pv);
      return `<div class="ln" data-i="${i}" title="Click to play the first move"><span class="ev">${fmtEval(l)}</span><span class="pv"><b>${esc(san[0] || '')}</b> ${esc(san.slice(1).join(' '))}</span></div>`;
    }).join('') + `<div class="ln muted small" style="cursor:default">Depth ${L[0].depth}${done ? ' · done' : ''}</div>`;
    $('aEngLines').onclick = e => {
      const el = e.target.closest('[data-i]'); if (!el) return;
      const u = this.lines[+el.dataset.i].pv[0];
      this.userMove(u.slice(0, 2), u.slice(2, 4), u[4]);
    };
    this.paintEval(L[0]); this.drawArrows();
  }

  drawArrows() {
    if (!$('aArrows').checked || !this.engOn) { this.board.setArrows([]); return; }
    const sty = [[ARROW.best, .2, .9], [ARROW.second, .15, .75], [ARROW.third, .12, .65]];
    this.board.setArrows(this.lines.slice(0, 3).filter(l => l.pv[0]).map((l, i) => ({ from: l.pv[0].slice(0, 2), to: l.pv[0].slice(2, 4), color: sty[i][0], w: sty[i][1], opacity: sty[i][2] })).reverse());
  }

  paintEval(ev) {
    this.shownEval = ev;
    const pct = ev ? winPct(ev) : 50;
    const flipped = this.board.orientation === 'b';
    const w = $('aEvalW');
    w.style.height = pct + '%'; w.style.top = flipped ? '0' : 'auto'; w.style.bottom = flipped ? 'auto' : '0';
    const txt = ev ? fmtEval(ev).replace('+', '') : '';
    const whiteAhead = pct >= 50;
    // label sits inside the side that is ahead
    const atBottom = whiteAhead !== flipped;
    $('aEvalBot').textContent = atBottom ? txt : ''; $('aEvalTop').textContent = atBottom ? '' : txt;
    $('aEvalBot').style.color = whiteAhead ? '#2a2f38' : '#f4f5f7'; $('aEvalTop').style.color = whiteAhead ? '#2a2f38' : '#f4f5f7';
  }

  /* ---------- scoresheet ---------- */
  glyph(n) {
    const q = n.nags.find(x => x <= 6);
    let h = '';
    if (q) {
      const cls = q === 4 ? 'g-blund' : q === 2 ? 'g-mist' : q === 6 ? 'g-inacc' : q === 1 || q === 3 ? 'g-best' : 'g-user';
      h += `<span class="glyph ${cls}">${NAG[q]}</span>`;
    } else if (n.rv && CLS[n.rv.cls]) h += `<span class="glyph ${CLS[n.rv.cls][1]}" title="${CLS[n.rv.cls][2]} – best was ${esc(n.rv.bestSan)}">${CLS[n.rv.cls][0]}</span>`;
    n.nags.filter(x => x >= 7).forEach(x => { if (NAG[x]) h += `<span class="glyph g-user">${NAG[x]}</span>`; });
    return h;
  }
  span(n, force) {
    const num = isWhiteMove(n) ? moveNo(n) + '. ' : force ? moveNo(n) + '… ' : '';
    return `<span class="inl${n === this.game.cur ? ' cur' : ''}" data-id="${n.id}">${num}${esc(n.san)}${this.glyph(n)}</span>`;
  }
  inline(first, force) {
    let s = this.span(first, force) + this.cmt(first), n = first, f = !!first.comment;
    while (n.children.length) {
      const [main, ...alts] = n.children;
      s += ' ' + this.span(main, f) + this.cmt(main);
      for (const a of alts) s += ` <span class="var">(${this.inline(a, true)})</span>`;
      f = alts.length > 0 || !!main.comment; n = main;
    }
    return s;
  }
  cmt(n) { return n.comment ? ` <span class="cm">${esc(n.comment)}</span>` : ''; }

  renderSheet() {
    const g = this.game, o = [], main = g.mainline();
    const no = n => `<div class="no">${n}</div>`;
    const cell = n => `<div class="mv${n === g.cur ? ' cur' : ''}" data-id="${n.id}">${esc(n.san)}${this.glyph(n)}</div>`;
    const empty = t => `<div class="mv empty">${t}</div>`;
    const extra = n => {
      let h = n.comment ? `<span class="cm">${esc(n.comment)}</span>` : '';
      for (const v of n.parent.children.slice(1)) h += `<div class="var">(${this.inline(v, true)})</div>`;
      return h;
    };
    if (g.root.comment) o.push(`<div class="full"><span class="cm">${esc(g.root.comment)}</span></div>`);
    if (!main.length) o.push(`<div class="full muted">No moves yet – play a move on the board.</div>`);
    main.forEach((n, k) => {
      const ex = extra(n), next = main[k + 1];
      if (isWhiteMove(n)) {
        o.push(no(moveNo(n)), cell(n));
        if (ex) { o.push(empty(''), `<div class="full">${ex}</div>`); if (next) o.push(no(moveNo(next)), empty('…')); }
        else if (!next) o.push(empty(''));
      } else {
        if (k === 0) o.push(no(moveNo(n)), empty('…'));
        o.push(cell(n));
        if (ex) o.push(`<div class="full">${ex}</div>`);
      }
    });
    const r = g.headers.Result; if (r && r !== '*') o.push(`<div class="result">${esc(r.replace('1/2-1/2', '½–½'))}</div>`);
    $('aSheet').innerHTML = o.join('');
    const cur = $('aSheet').querySelector('.cur'), wrap = $('aSheetWrap');
    if (cur) {
      const top = cur.offsetTop - wrap.offsetTop, h = cur.offsetHeight;
      if (top < wrap.scrollTop + 20 || top + h > wrap.scrollTop + wrap.clientHeight - 20) wrap.scrollTop = top - wrap.clientHeight / 2;
    } else if (!g.cur.parent) wrap.scrollTop = 0;
  }

  renderPlayers() {
    const h = this.game.headers, acc = this.reviewed;
    const row = (c, name, elo, a) => `<span class="dot ${c}"></span><b>${esc(name || (c === 'w' ? 'White' : 'Black'))}${elo ? ` <span class="muted small">(${esc(elo)})</span>` : ''}</b><span class="muted small">${a != null ? 'Accuracy ' + a + '%' : ''}</span>`;
    const ev = [h.Event, h.Site, (h.Date || '').replace(/\.\?\?/g, '')].filter(x => x && x !== '?').join(' · ');
    $('aPlayers').innerHTML = row('w', h.White !== '?' && h.White, h.WhiteElo, acc && acc.w.acc) + row('b', h.Black !== '?' && h.Black, h.BlackElo, acc && acc.b.acc) +
      (ev || (h.Result && h.Result !== '*') ? `<span></span><span class="muted small" style="grid-column:2/-1">${esc(ev)}${h.Result && h.Result !== '*' ? ' · ' + esc(h.Result) : ''}</span>` : '');
  }

  /* ---------- review ---------- */
  async review() {
    if (this.reviewing) { this.reviewing = false; engine('review').halt(); return; }
    const nodes = [this.game.root, ...this.game.mainline()];
    if (nodes.length < 3) { this.msg('Play or load a game with a few moves first.', true); $('aIO').open = true; return; }
    this.reviewing = true; this.reviewed = null;
    $('aReview').textContent = 'Stop review';
    $('aRevCard').hidden = false; $('aRevSum').innerHTML = ''; $('aGraph').hidden = false;
    const depth = nodes.length > 160 ? 11 : 13, eng = engine('review'), bar = $('aRevProg').firstElementChild;
    $('aRevProg').hidden = false;
    nodes.forEach(n => { delete n.ev; delete n.rv; });
    let done = 0;
    for (const n of nodes) {
      if (!this.reviewing) break;
      const c = new Chess(n.fen);
      if (c.isCheckmate()) { n.ev = { cp: null, mate: 0, matedSide: c.turn() }; n.best = null; }
      else if (c.isStalemate() || c.isInsufficientMaterial()) { n.ev = { cp: 0, mate: null }; n.best = null; }
      else {
        const r = await eng.search(n.fen, 'depth ' + depth);
        if (!r || !r.lines.length) { if (!this.reviewing) break; continue; }
        n.ev = { cp: r.lines[0].cp, mate: r.lines[0].mate }; n.best = r.best; n.bestSan = sanOf(n.fen, r.best);
      }
      done++;
      bar.style.width = (done / nodes.length * 100).toFixed(1) + '%';
      $('aRevStatus').textContent = `Analysing ${done} / ${nodes.length} positions (depth ${depth})`;
      if (done % 4 === 0) this.drawGraph(nodes);
    }
    let complete = this.reviewing && done === nodes.length;
    if (complete) {
      // pass 2: shallow searches can misjudge sharp tactics, so re-check every flagged move deeper
      this.classify(nodes);
      const flagged = nodes.filter(n => n.rv && CLS[n.rv.cls]);
      const deep = 18, todo = new Set();
      flagged.forEach(n => { todo.add(n.parent); todo.add(n); });
      let k = 0;
      for (const n of todo) {
        if (!this.reviewing) { complete = false; break; }
        $('aRevStatus').textContent = `Double-checking ${flagged.length} critical moves at depth ${deep} (${++k}/${todo.size})`;
        bar.style.width = (k / todo.size * 100).toFixed(1) + '%';
        if (n.ev && n.ev.mate === 0) continue;
        const c = new Chess(n.fen); if (c.isGameOver()) continue;
        const r = await eng.search(n.fen, 'depth ' + deep);
        if (!r || !r.lines.length) { if (!this.reviewing) { complete = false; break; } continue; }
        n.ev = { cp: r.lines[0].cp, mate: r.lines[0].mate }; n.best = r.best; n.bestSan = sanOf(n.fen, r.best);
      }
    }
    this.reviewing = false; $('aReview').textContent = 'Review game';
    if (!complete) { $('aRevStatus').textContent = 'Review stopped.'; return; }
    this.classify(nodes);
    $('aRevProg').hidden = true;
    $('aRevStatus').textContent = `Stockfish 19 · depth ${depth}, critical moves depth 18`;
    this.renderSummary(); this.renderPlayers(); this.renderSheet(); this.drawGraph();
    this.paintEval(this.game.cur.ev || this.shownEval);
  }

  classify(nodes) {
    const side = { w: { n: 0, sum: 0, inacc: 0, mist: 0, blund: 0 }, b: { n: 0, sum: 0, inacc: 0, mist: 0, blund: 0 } };
    for (let i = 1; i < nodes.length; i++) {
      const n = nodes[i], p = nodes[i - 1], mover = p.fen.split(' ')[1];
      if (!n.ev || !p.ev) continue;
      const wb = winPct(p.ev), wa = winPct(n.ev);
      const loss = Math.max(0, mover === 'w' ? wb - wa : wa - wb);
      const cls = p.best === n.uci ? 'best' : loss >= 15 ? 'blund' : loss >= 10 ? 'mist' : loss >= 5 ? 'inacc' : 'ok';
      n.rv = { loss, cls, best: p.best, bestSan: p.bestSan };
      const s = side[mover]; s.n++; s.sum += Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * loss) - 3.1669));
      if (s[cls] !== undefined) s[cls]++;
    }
    for (const k of ['w', 'b']) side[k].acc = side[k].n ? Math.round(side[k].sum / side[k].n) : null;
    this.reviewed = side; this.reviewNodes = nodes;
  }

  renderSummary() {
    const s = this.reviewed, h = this.game.headers;
    const row = (k, name) => `<span><span class="dot ${k}" style="display:inline-block;vertical-align:-1px;margin-right:6px"></span>${esc(name)}</span><span class="acc">${s[k].acc ?? '–'}%</span>` +
      ['inacc', 'mist', 'blund'].map(c => `<button data-c="${c}" data-s="${k}" title="Jump to the next ${CLS[c][2].toLowerCase()}"><span class="glyph ${CLS[c][1]}">${CLS[c][0]}</span> ${s[k][c]}</button>`).join('');
    $('aRevSum').innerHTML = `<span></span><span class="h">Accuracy</span><span class="h">Inacc.</span><span class="h">Mistakes</span><span class="h">Blunders</span>` +
      row('w', h.White && h.White !== '?' ? h.White : 'White') + row('b', h.Black && h.Black !== '?' ? h.Black : 'Black');
  }

  jumpTo(cls, s) {
    const list = (this.reviewNodes || []).filter(n => n.rv && n.rv.cls === cls && n.parent.fen.split(' ')[1] === s);
    if (!list.length) return;
    const i = list.indexOf(this.game.cur);
    this.goTo(list[(i + 1) % list.length]);
  }

  writeReview() {
    if (!this.reviewed) return;
    let k = 0;
    for (const n of this.reviewNodes) {
      if (!n.rv || !CLS[n.rv.cls]) continue;
      if (!n.nags.some(x => x <= 6)) n.nags.push({ inacc: 6, mist: 2, blund: 4 }[n.rv.cls]);
      const note = `${CLS[n.rv.cls][2]}. ${n.rv.bestSan} was best.`;
      if (!n.comment.includes(note)) n.comment = (n.comment ? n.comment + ' ' : '') + note;
      if (n.rv.best) {
        const alt = this.game.play(n.parent, { from: n.rv.best.slice(0, 2), to: n.rv.best.slice(2, 4), promotion: n.rv.best[4] });
        if (alt && n.parent.children[0] !== n) this.game.promote(n);   // keep the game move as the main line
      }
      k++;
    }
    this.game.headers.Annotator = 'Stockfish 19 (Chess Studio review)';
    this.renderSheet(); $('aComment').value = this.game.cur.comment || '';
    this.msg(`${k} review notes added to the PGN – use Copy or Download PGN to keep them.`);
    $('aIO').open = true;
  }

  drawGraph(nodesIn) {
    const box = $('aGraph'); if (box.hidden) return;
    const nodes = nodesIn || this.reviewNodes; if (!nodes) return;
    const W = box.clientWidth, H = box.clientHeight; if (!W) return;
    const N = Math.max(nodes.length - 1, 1), x = i => i / N * W, y = n => H - winPct(n.ev) / 100 * H;
    const pts = nodes.map((n, i) => n.ev ? [x(i), y(n)] : null).filter(Boolean);
    let s = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">`;
    if (pts.length) s += `<path d="M0 ${H} ${pts.map(p => 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')} L${pts[pts.length - 1][0].toFixed(1)} ${H} Z" fill="#f4f5f7"/>`;
    s += `<line x1="0" x2="${W}" y1="${H / 2}" y2="${H / 2}" stroke="#8a93a3" stroke-dasharray="3 4" stroke-width="1"/>`;
    nodes.forEach((n, i) => {
      if (!n.rv || !n.ev) return;
      const col = n.rv.cls === 'blund' ? '#9c36b5' : n.rv.cls === 'mist' ? '#e8590c' : null;
      if (col) s += `<circle cx="${x(i)}" cy="${y(n)}" r="4" fill="${col}" stroke="#fff" stroke-width="1.5"/>`;
    });
    const ci = nodes.indexOf(this.game.cur);
    if (ci >= 0) s += `<line x1="${x(ci)}" x2="${x(ci)}" y1="0" y2="${H}" stroke="#1f5fd6" stroke-width="2"/>`;
    box.innerHTML = s + '</svg>';
    box.onclick = e => { const r = box.getBoundingClientRect(); const i = Math.round((e.clientX - r.left) / r.width * N); if (nodes[i]) this.goTo(nodes[i]); };
  }
}

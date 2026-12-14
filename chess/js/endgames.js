/*
TOOL: Chess Studio – endgame mates trainer
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – 7 classic mates plus a custom material builder; exact distance to mate after every move (optimal / moves lost / win thrown away), perfect defence, hint, perfect-line demonstration, best scores remembered
*/
import { Board, ARROW } from './board.js';
import { Chess } from './chess.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NAME = { Q: 'Queen', R: 'Rook', B: 'Bishop', N: 'Knight' };
const KEY = 'chess-endgames-progress';

export const EXERCISES = [
  { key: 'Qv', title: 'King + Queen vs King', short: 'Queen mate',
    tech: ['Use the queen like a fence: put it a knight’s jump away from the enemy king and shrink its box one row at a time.', 'Stop shrinking when the king has only two squares left – bring your own king up, or it is stalemate.', 'Mate comes on the edge: queen on the edge row with your king protecting it, or queen next to the king supported by your king.'] },
  { key: 'Rv', title: 'King + Rook vs King', short: 'Rook mate',
    tech: ['Cut the king off with the rook along a rank or file, then march your king towards it.', 'Use opposition: when the kings stand face to face, a rook check pushes the king back one row.', 'When the enemy king attacks the rook, move the rook to the far side of the board along the same line.', 'A spare “waiting” rook move often forces the king to give you the opposition.'] },
  { key: 'RRv', title: 'King + two Rooks vs King', short: 'Ladder mate',
    tech: ['The ladder: one rook cuts off a row, the other checks on the next row – they leapfrog towards the edge.', 'Keep the rooks far from the enemy king; if it comes close, swing the rook to the other wing.', 'Your king is not needed at all.'] },
  { key: 'QRv', title: 'King + Queen + Rook vs King', short: 'Queen and rook',
    tech: ['The same ladder as with two rooks, only faster – the queen also covers diagonals.', 'Avoid stalemate: always check or leave the king at least one square.'] },
  { key: 'BBv', title: 'King + two Bishops vs King', short: 'Two bishops',
    tech: ['Side by side, the two bishops make a wall the king cannot cross.', 'Drive the king to the edge, then into a corner – any corner works.', 'Your king must help all the way; watch out for stalemate in the corner.'] },
  { key: 'BNv', title: 'King + Bishop + Knight vs King', short: 'Bishop and knight',
    tech: ['Mate is only possible in a corner of the bishop’s colour. If the king runs to the wrong corner, you must drive it along the edge.', 'The “W manoeuvre”: the knight hops in a W shape (for example f7–e5–d7–c5) while the bishop and king hold the king on the edge.', 'Up to 33 moves with perfect play – the 50-move rule makes accuracy essential.'] },
  { key: 'QvR', title: 'Queen vs Rook', short: 'Queen vs rook',
    tech: ['The defender keeps the rook close to his king; the attacker aims for the Philidor position, where the rook must leave its king.', 'Win the rook with a fork (queen check that also attacks the rook) or mate on the edge.', 'One of the hardest technical endgames – up to 35 moves even with perfect play.'] }
];

function loadProg() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function saveProg(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { } }
const keyTitle = k => { const [w, b] = k.split('v'); return 'King + ' + [...w].map(x => NAME[x]).join(' + ') + ' vs King' + (b ? ' + ' + [...b].map(x => NAME[x]).join(' + ') : ''); };

export class Endgames {
  constructor() {
    this.prog = loadProg(); this.diff = 'medium'; this.seq = 0; this.calls = new Map(); this.busy = false;
    this.w = new Worker(new URL('./tb-worker.js', import.meta.url), { type: 'module' });
    this.w.onmessage = e => { const c = this.calls.get(e.data.id); if (!c) return;
      if (e.data.type === 'progress') { c.onp && c.onp(e.data); return; }
      this.calls.delete(e.data.id); e.data.type === 'error' ? c.rej(new Error(e.data.text)) : c.res(e.data); };
    this.board = new Board($('eBoard'), { onMove: (f, t, p) => this.userMove(f, t, p), dests: sq => this.dests(sq) });
    this.renderList();
    $('eList').onclick = e => { const b = e.target.closest('[data-k]'); if (b) this.select(b.dataset.k); };
    $('ePick').onchange = e => this.select(e.target.value);
    $('eDiff').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { this.diff = b.dataset.d; this.paintDiff(); this.newPos(); } };
    $('eNew').onclick = () => this.newPos();
    $('eRetry').onclick = () => this.retry();
    $('eHint').onclick = () => this.hint();
    $('eUndo').onclick = () => this.undo();
    $('eDemo').onclick = () => this.demo();
    $('eFlip').onclick = () => this.board.flip();
    $('eBuild').onclick = () => {
      const w = [$('eW1').value, $('eW2').value].filter(Boolean), b = [$('eB1').value].filter(Boolean);
      if (!w.length) { this.msg('Choose at least one white piece.', true); return; }
      if (w.length + b.length > 2) { this.msg('At most three pieces besides the kings: two white pieces with a bare king, or one against one.', true); return; }
      const ord = 'QRBN', srt = a => a.sort((x, y) => ord.indexOf(x) - ord.indexOf(y)).join('');
      this.select(srt(w) + 'v' + srt(b));
    };
    this.paintDiff();
    this.select('Qv');
  }

  show() { } hide() { clearTimeout(this.demoT); }
  key(e) {
    const k = e.key.toLowerCase();
    if (k === 'n') { this.newPos(); return true; } if (k === 'h') { this.hint(); return true; }
    if (k === 'u' || k === 'backspace') { this.undo(); return true; } if (k === 'f') { this.board.flip(); return true; }
    if (k === 'r') { this.retry(); return true; }
    return false;
  }

  call(msg, onp) { const id = ++this.seq; return new Promise((res, rej) => { this.calls.set(id, { res, rej, onp }); this.w.postMessage({ id, ...msg }); }); }
  msg(t, warn) { const m = $('eMsg'); m.textContent = t; m.className = 'msg' + (warn ? ' err' : ''); }

  renderList() {
    const item = (k, title, sub) => { const p = this.prog[k]; return `<button type="button" class="opi${this.mat === k ? ' on' : ''}" data-k="${k}"><span>${esc(title)}</span><small>${esc(sub)}${p ? ` · <b>${p.perfect || 0} perfect</b>` : ''}</small></button>`; };
    const custom = this.mat && !EXERCISES.some(x => x.key === this.mat) ? item(this.mat, keyTitle(this.mat), 'your own set') : '';
    $('eList').innerHTML = '<div class="oghead">Classic mates</div>' + EXERCISES.map(x => item(x.key, x.title, x.short)).join('') + (custom ? '<div class="oghead">Your set</div>' + custom : '');
    $('ePick').innerHTML = EXERCISES.map(x => `<option value="${x.key}"${x.key === this.mat ? ' selected' : ''}>${esc(x.title)}</option>`).join('') + (custom ? `<option value="${this.mat}" selected>${esc(keyTitle(this.mat))}</option>` : '');
  }
  paintDiff() { $('eDiff').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.d === this.diff)); }

  async select(key) {
    this.mat = key; clearTimeout(this.demoT);
    const ex = EXERCISES.find(x => x.key === key);
    $('eTitle').textContent = ex ? ex.title : keyTitle(key);
    $('eTech').innerHTML = ex ? ex.tech.map(t => `<li>${esc(t)}</li>`).join('') : '<li>Your own material set. The trainer works out every position, so you can see whether a forced mate exists at all, and how long it takes.</li>';
    this.renderList();
    this.busy = true; $('eLoad').hidden = false; this.board.setMovable(null);
    try {
      const r = await this.call({ type: 'prepare', key }, p => { $('eLoadTxt').textContent = p.text; $('eLoadBar').style.width = Math.round(p.p * 100) + '%'; });
      if (this.mat !== key) return;
      this.max = r.max;
      $('eMax').textContent = r.max > 0 ? `Longest forced mate: ${r.max} moves` : 'No forced mate exists with this material – it is a draw with correct defence.';
    } catch (e) { this.msg('Could not prepare this ending: ' + e.message, true); return; }
    finally { $('eLoad').hidden = true; this.busy = false; }
    if (this.max > 0) this.newPos(); else { this.board.setFen('8/8/8/8/8/8/8/8 w - - 0 1'); $('eStatus').textContent = ''; }
  }

  range() {
    const m = this.max, a = Math.max(1, Math.ceil(m * .35)), b = Math.max(a + 1, Math.ceil(m * .7));
    return this.diff === 'easy' ? [1, a] : this.diff === 'medium' ? [Math.min(a + 1, m), Math.min(b, m)] : [Math.min(b + 1, m), m];
  }

  async newPos() {
    if (this.busy || !(this.max > 0)) return;
    clearTimeout(this.demoT);
    const [lo, hi] = this.range();
    const r = await this.call({ type: 'start', key: this.mat, lo, hi });
    if (!r.fen) { this.msg('No position found in this range – try another difficulty.', true); return; }
    this.startFen = r.fen; this.retry();
  }

  retry() {
    if (!this.startFen) return;
    clearTimeout(this.demoT);
    this.chess = new Chess(this.startFen); this.log = []; this.done = false; this.demoing = false;
    this.board.setOrientation('w'); this.board.setArrows([]);
    this.msg('Mate the black king as fast as you can. Black defends perfectly.', false);
    $('eResult').innerHTML = '';
    this.refresh();
  }

  dests(sq) { try { return this.chess.moves({ square: sq, verbose: true }).map(m => m.to); } catch { return []; } }

  async refresh() {
    const c = this.chess;
    this.board.setFen(c.fen());
    const h = c.history({ verbose: true }), last = h[h.length - 1];
    this.board.lastMove = last ? [last.from, last.to] : null;
    this.board.setCheck(c.inCheck() ? Object.keys(this.board.map).find(s => this.board.map[s] === c.turn() + 'k') : null);
    this.board.setMovable(!this.done && !this.demoing && c.turn() === 'w' ? 'w' : null);
    const r = await this.call({ type: 'eval', fen: c.fen() });
    this.cur = r;
    const D = r.root ? r.root - 1 : -1;
    this.minLeft = c.turn() === 'w' ? (D >= 0 ? (D + 1) / 2 : null) : null;
    if (this.log.length === 0) this.minTotal = this.minLeft;
    $('eStatus').innerHTML = c.isCheckmate() ? '<b>Checkmate</b>' : this.minLeft != null ? `White mates in <b>${this.minLeft}</b> with best play` : (c.turn() === 'w' ? '<b>No forced mate any more</b>' : '');
    const yours = this.log.length;
    $('eScore').textContent = `Your moves: ${yours} · minimum from the start: ${this.minTotal ?? '–'}`;
    this.renderLog();
  }

  renderLog() {
    $('eLog').innerHTML = this.log.map((l, i) => `<div class="elog ${l.cls}"><span class="no">${i + 1}.</span><b>${esc(l.san)}</b><span>${esc(l.reply || '')}</span><span class="tag">${esc(l.tag)}</span></div>`).join('') || '<div class="muted small">Your moves and how each one compares with the fastest mate will appear here.</div>';
    const el = $('eLog'); el.scrollTop = el.scrollHeight;
  }

  async userMove(from, to, promo) {
    if (this.done || this.demoing || this.chess.turn() !== 'w') return;
    const uci = from + to + (promo || 'q');
    const m = this.cur.moves.find(x => x.uci === from + to + (promo || '') || x.uci === uci);
    if (!m) { this.board.render(); return; }
    const before = this.cur.root - 1;                        // plies to mate before
    this.chess.move(promo ? { from, to, promotion: promo } : { from, to });
    const after = m.v ? m.v - 1 : null;                      // plies with black to move
    let tag, cls;
    if (this.chess.isCheckmate()) { tag = 'Mate!'; cls = 'ok'; }
    else if (after === null) { tag = this.chess.isStalemate() ? 'Stalemate – draw' : 'Win thrown away'; cls = 'bad'; }
    else { const lost = (after - (before - 1)) / 2; tag = lost <= 0 ? 'Best ✓' : `−${lost} move${lost > 1 ? 's' : ''}`; cls = lost <= 0 ? 'ok' : lost <= 2 ? 'meh' : 'bad'; }
    this.log.push({ san: m.san, tag, cls });
    this.board.setArrows([]);
    await this.refresh();
    if (this.chess.isCheckmate() || this.chess.isGameOver()) return this.finish();
    if (after === null) { this.msg('The forced mate has gone. Press Retry to try the same position again.', true); }
    setTimeout(() => this.blackMove(), 380);
  }

  async blackMove() {
    if (this.chess.turn() !== 'b' || this.chess.isGameOver()) return;
    const ms = this.cur.moves;
    // perfect defence: any move that escapes the mate, otherwise the longest resistance
    const esc_ = ms.filter(x => !x.v);
    let pick;
    if (esc_.length) pick = esc_[Math.floor(Math.random() * esc_.length)];
    else { const mx = Math.max(...ms.map(x => x.v)); const best = ms.filter(x => x.v === mx); pick = best[Math.floor(Math.random() * best.length)]; }
    this.chess.move(pick.san);
    if (this.log.length) this.log[this.log.length - 1].reply = pick.san;
    await this.refresh();
    if (this.chess.isGameOver()) return this.finish();
    if (this.demoing) this.demoT = setTimeout(() => this.demoStep(), 650);
  }

  bestWhite() {
    const ms = this.cur.moves.filter(x => x.v);
    if (!ms.length) return null;
    const mn = Math.min(...ms.map(x => x.v));
    return ms.find(x => x.v === mn);
  }
  hint() {
    if (this.done || this.chess.turn() !== 'w') return;
    const b = this.bestWhite(); if (!b) return;
    this.hints = (this.hints || 0) + 1;
    this.board.setArrows([{ from: b.from, to: b.to, color: ARROW.hint, w: .2 }]);
    this.msg(`One of the fastest moves: ${b.san}.`, false);
  }
  undo() {
    if (this.demoing || this.log.length === 0) return;
    this.done = false; $('eResult').innerHTML = '';
    if (this.chess.turn() === 'w') this.chess.undo();
    this.chess.undo(); this.log.pop(); this.board.setArrows([]);
    this.msg('Move taken back.', false); this.refresh();
  }
  demo() {
    if (!this.startFen) return;
    this.retry(); this.demoing = true; this.msg('Perfect play from both sides…', false);
    this.demoT = setTimeout(() => this.demoStep(), 600);
  }
  async demoStep() {
    if (!this.demoing) return;
    const b = this.bestWhite(); if (!b) { this.demoing = false; return; }
    this.chess.move(b.san);
    this.log.push({ san: b.san, tag: 'Best ✓', cls: 'ok' });
    await this.refresh();
    if (this.chess.isGameOver()) { this.demoing = false; this.done = true; this.msg(`That is the fastest mate: ${this.log.length} moves.`, false); return; }
    setTimeout(() => this.blackMove(), 380);
  }

  finish() {
    this.done = true; this.board.setMovable(null);
    const c = this.chess;
    if (!c.isCheckmate()) { this.msg(c.isStalemate() ? 'Stalemate – the game is drawn.' : 'Draw.', true); return; }
    const n = this.log.length, min = this.minTotal, perfect = n === min;
    const p = this.prog[this.mat] || { solved: 0, perfect: 0 };
    p.solved++; if (perfect) p.perfect++; this.prog[this.mat] = p; saveProg(this.prog); this.renderList();
    $('eResult').innerHTML = `<div class="banner"><h3>${perfect ? 'Perfect – mate in the minimum number of moves ✓' : 'Checkmate!'}</h3>
      <div>You needed ${n} moves; the fastest possible was ${min}.${perfect ? '' : ' Retry to find the quicker way, or watch the perfect line.'}</div>
      <div class="row"><button class="ib" id="eAgain" type="button">New position</button><button class="ib" id="eRe" type="button">Retry this one</button><button class="ib" id="eShow" type="button">Show perfect line</button></div></div>`;
    $('eAgain').onclick = () => this.newPos(); $('eRe').onclick = () => this.retry(); $('eShow').onclick = () => this.demo();
    this.msg(perfect ? 'Every move was optimal.' : `${n - min} move${n - min > 1 ? 's' : ''} more than necessary.`, false);
  }
}

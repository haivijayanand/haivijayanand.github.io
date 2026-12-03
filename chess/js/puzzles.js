/*
TOOL: Chess Studio – puzzles (mate in 1, mate in 2, best move)
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – three puzzle sets with difficulty filter; any mating move accepted; mate in 2 answered with the best defence; best-move puzzles play out the winning line; hints, solution, streak and progress remembered
*/
import { Board, ARROW } from './board.js';
import { Chess } from './chess.js';
import { PUZZLES } from './puzzles-data.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KEY = 'chess-puzzles-progress';
const SETS = { m1: 'Mate in 1', m2: 'Mate in 2', best: 'Best move' };
const DIFF = { e: 'Easy', m: 'Medium', h: 'Hard' };

function loadProg() { try { return JSON.parse(localStorage.getItem(KEY)) || { s: {}, f: {}, streak: 0, best: 0 }; } catch { return { s: {}, f: {}, streak: 0, best: 0 }; } }
function saveProg(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { } }
const mv = u => ({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });

export class Puzzles {
  constructor() {
    this.prog = loadProg(); this.set = 'm1'; this.diff = 'all'; this.timer = 0;
    this.board = new Board($('zBoard'), { onMove: (f, t, p) => this.userMove(f, t, p), dests: sq => this.dests(sq) });
    $('zSet').onclick = e => { const b = e.target.closest('[data-s]'); if (b) { this.set = b.dataset.s; this.p = null; this.paintSegs(); this.pick(); } };
    $('zDiff').onclick = e => { const b = e.target.closest('[data-d]'); if (b) { this.diff = b.dataset.d; this.p = null; this.paintSegs(); this.pick(); } };
    $('zNext').onclick = () => this.pick(true);
    $('zRetry').onclick = () => this.load(this.p);
    $('zHint').onclick = () => this.hint();
    $('zSol').onclick = () => this.solution();
    $('zFlip').onclick = () => this.board.flip();
    $('zAnalyse').onclick = () => window.dispatchEvent(new CustomEvent('chess:load', { detail: { pgn: `[Event "Puzzle ${this.p.id}"]\n[SetUp "1"]\n[FEN "${this.p.fen}"]\n\n*` } }));
    this.paintSegs(); this.pick();
  }
  show() { } hide() { clearTimeout(this.timer); }
  key(e) {
    const k = e.key.toLowerCase();
    if (k === 'n') { this.pick(true); return true; } if (k === 'h') { this.hint(); return true; }
    if (k === 'r') { this.load(this.p); return true; } if (k === 'f') { this.board.flip(); return true; }
    return false;
  }

  list() { return PUZZLES[this.set].filter(p => this.diff === 'all' || p.d === this.diff); }
  paintSegs() {
    $('zSet').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.s === this.set));
    $('zDiff').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.d === this.diff));
  }
  pick(skipCurrent) {
    const L = this.list(); if (!L.length) return;
    let i = this.p ? L.indexOf(this.p) : -1;
    for (let k = 1; k <= L.length; k++) {
      const q = L[(i + k + L.length) % L.length];
      if (!this.prog.s[q.id] && (!skipCurrent || q !== this.p)) { this.load(q); return; }
    }
    this.load(L[(i + 1 + L.length) % L.length]);        // all solved: just go round again
  }

  load(p) {
    clearTimeout(this.timer);
    this.p = p; this.c = new Chess(p.fen); this.stage = 0; this.hints = 0; this.failed = false; this.done = false;
    this.you = this.c.turn(); $('zLine').textContent = '';
    this.board.setOrientation(this.you); this.board.setArrows([]); this.board.clearUser();
    $('zPrompt').textContent = `${this.you === 'w' ? 'White' : 'Black'} to move – ${p.t === 'best' ? 'find the best move' : SETS[p.t].toLowerCase()}`;
    $('zMeta').textContent = `Puzzle ${p.id} · ${DIFF[p.d]}${this.prog.s[p.id] ? ' · solved before ✓' : ''}`;
    this.msg(p.t === 'best' ? 'One move wins clearly more than any other. Find it.' : 'Play the move on the board.', false);
    this.paint(); this.stats();
  }
  paint() {
    const c = this.c;
    this.board.setFen(c.fen());
    const h = c.history({ verbose: true }), last = h[h.length - 1];
    this.board.lastMove = last ? [last.from, last.to] : null;
    this.board.setCheck(c.inCheck() ? Object.keys(this.board.map).find(s => this.board.map[s] === c.turn() + 'k') : null);
    this.board.setMovable(!this.done && c.turn() === this.you ? this.you : null);
  }
  dests(sq) { try { return this.c.moves({ square: sq, verbose: true }).map(m => m.to); } catch { return []; } }
  msg(t, kind) { const m = $('zMsg'); m.textContent = t; m.className = 'msg zmsg ' + (kind === true ? 'err' : kind || ''); }

  stats() {
    const all = PUZZLES[this.set], L = this.list();
    const s = L.filter(p => this.prog.s[p.id]).length;
    $('zStats').innerHTML = `<span><b>${s}</b> / ${L.length} solved${this.diff !== 'all' ? ' (' + DIFF[this.diff].toLowerCase() + ')' : ''}</span><span>Streak <b>${this.prog.streak}</b> · best ${this.prog.best}</span><span class="muted">${all.length} puzzles in this set</span>`;
  }

  userMove(from, to, promo) {
    if (this.done) return;
    const u = from + to + (promo || '');
    const before = this.c.fen();
    let m; try { m = this.c.move(promo ? { from, to, promotion: promo } : { from, to }); } catch { this.paint(); return; }
    const uci = m.from + m.to + (m.promotion || '');
    const p = this.p;
    let ok = false, finished = false;
    if (p.t === 'm1') { ok = this.c.isCheckmate(); finished = ok; }
    else if (p.t === 'm2') {
      if (this.stage === 0) { ok = !!p.acc[uci]; }
      else { ok = this.c.isCheckmate(); finished = ok; }
    } else { ok = uci === p.sol[0]; finished = ok; }
    this.board.setArrows([]);
    if (!ok) {
      this.fail();
      this.paint();
      this.msg(p.t === 'best' ? 'Not the best move here – try again.' : (this.c.inCheck() ? 'Check, but not mate – try again.' : 'Not mate – try again.'), true);
      this.timer = setTimeout(() => { this.c.load(before); this.paint(); }, 700);
      return;
    }
    this.paint();
    if (finished) return this.solved();
    // mate in 2: the computer defends
    this.stage = 1; this.msg('Good. Black defends…', 'ok');
    this.board.setMovable(null);
    this.timer = setTimeout(() => {
      this.c.move(mv(p.acc[uci])); this.paint();
      this.msg('Now deliver mate.', 'ok');
    }, 550);
  }

  fail() {
    if (!this.failed) { this.failed = true; this.prog.f[this.p.id] = 1; this.prog.streak = 0; saveProg(this.prog); this.stats(); }
  }
  solved() {
    this.done = true; this.board.setMovable(null);
    const clean = !this.failed && !this.hints;
    if (clean) { this.prog.s[this.p.id] = 1; this.prog.streak++; this.prog.best = Math.max(this.prog.best, this.prog.streak); }
    saveProg(this.prog); this.stats();
    this.msg(clean ? 'Correct! ✓' : 'Solved – but with help, so it stays in the list for later.', 'ok');
    if (this.p.t === 'best') this.playLine(1);
  }
  playLine(i) {                                      // show the rest of the winning line
    const pv = this.p.pv || [];
    if (i >= pv.length) { $('zLine').textContent = 'Winning line: ' + this.lineSan(); return; }
    this.timer = setTimeout(() => { try { this.c.move(mv(pv[i])); } catch { return; } this.paint(); this.playLine(i + 1); }, 700);
  }
  lineSan() {
    const c = new Chess(this.p.fen), out = [];
    for (const u of this.p.pv || this.p.sol) { try { out.push(c.move(mv(u)).san); } catch { break; } }
    return out.join(' ');
  }
  hint() {
    if (this.done) return;
    this.hints++; this.fail();
    const u = this.p.t === 'm2' && this.stage === 0 ? this.p.sol[0] : this.p.t === 'm2' ? this.mateMove() : this.p.t === 'm1' ? this.mateMove() : this.p.sol[0];
    if (!u) return;
    if (this.hints === 1) { this.board.clearUser(); this.board.userMarks.add(u.slice(0, 2)); this.board.drawSvg(); this.msg('This piece makes the key move.', ''); }
    else { this.board.setArrows([{ ...mv(u), color: ARROW.hint, w: .2 }]); this.msg('Here is the move.', ''); }
  }
  mateMove() {
    for (const m of this.c.moves({ verbose: true })) { const d = new Chess(this.c.fen()); d.move(m); if (d.isCheckmate()) return m.from + m.to + (m.promotion || ''); }
    return null;
  }
  solution() {
    if (this.done) return;
    this.fail(); this.done = true; this.board.setMovable(null);
    const seq = this.p.t === 'm1' ? [this.mateMove()] : this.p.t === 'm2' ? null : this.p.pv;
    const steps = seq || [];
    if (this.p.t === 'm2') { const f = this.stage === 0 ? this.p.sol[0] : null; if (f) { steps.push(f, this.p.acc[f]); } }
    let i = 0;
    const step = () => {
      if (this.p.t === 'm2' && i === steps.length) { const m = this.mateMove(); if (m) { this.c.move(mv(m)); this.paint(); } this.msg('Solution shown. Try the next one.', ''); return; }
      if (i >= steps.length) { this.msg('Solution shown. Try the next one.', ''); if (this.p.t === 'best') $('zLine').textContent = 'Winning line: ' + this.lineSan(); return; }
      try { this.c.move(mv(steps[i++])); } catch { return; }
      this.paint(); this.timer = setTimeout(step, 700);
    };
    $('zLine').textContent = '';
    step();
  }
}

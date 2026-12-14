/*
TOOL: Chess Studio – play against the computer
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – 8 strength levels, colour choice, optional clocks, hint, take back, draw offer, resign, hand-off to game review
*/
import { Board, ARROW } from './board.js';
import { Chess } from './chess.js';
import { engine } from './engine.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// [name, Stockfish Skill Level 0–20, search limit]
const LEVELS = [
  ['Beginner – makes plenty of mistakes', 0, 'depth 1'],
  ['Novice – sees one-move threats', 3, 'depth 2'],
  ['Casual player', 6, 'depth 4'],
  ['Club player', 9, 'depth 6'],
  ['Strong club player', 12, 'depth 9'],
  ['Expert', 15, 'movetime 600'],
  ['Master', 18, 'movetime 1200'],
  ['Full strength Stockfish', 20, 'movetime 2500']
];

export class Player {
  constructor() {
    this.level = 2; this.colorPref = 'w'; this.timePref = '0';
    this.token = 0; this.over = null; this.visible = false; this.started = false;
    this.board = new Board($('pBoard'), { onMove: (f, t, p) => this.userMove(f, t, p), dests: sq => this.dests(sq) });
    $('pLevel').innerHTML = LEVELS.map((l, i) => `<button type="button" data-l="${i}" title="${l[0]}">${i + 1}</button>`).join('');
    $('pLevel').onclick = e => { const b = e.target.closest('button'); if (b) { this.level = +b.dataset.l; this.paintSetup(); } };
    $('pColor').onclick = e => { const b = e.target.closest('button'); if (b) { this.colorPref = b.dataset.c; this.paintSetup(); } };
    $('pTime').onclick = e => { const b = e.target.closest('button'); if (b) { this.timePref = b.dataset.t; this.paintSetup(); } };
    $('pStart').onclick = () => this.newGame();
    $('pFlip').onclick = () => this.board.flip();
    $('pHint').onclick = () => this.hint();
    $('pBack').onclick = () => this.takeBack();
    $('pResign').onclick = () => { if (!this.over && this.chess.history().length) this.finish(this.you === 'w' ? '0-1' : '1-0', 'You resigned'); };
    $('pDraw').onclick = () => this.offerDraw();
    this.paintSetup();
    setInterval(() => this.tick(), 100);
  }

  paintSetup() {
    $('pLevel').querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.l === this.level));
    $('pColor').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.c === this.colorPref));
    $('pTime').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.t === this.timePref));
    $('pLevelName').textContent = `Level ${this.level + 1}: ${LEVELS[this.level][0]}`;
  }

  show() { this.visible = true; if (!this.started) this.newGame(); }
  hide() { this.visible = false; }
  key(e) { if (e.key === 'f' || e.key === 'F') { this.board.flip(); return true; } return false; }

  dests(sq) { try { return this.chess.moves({ square: sq, verbose: true }).map(m => m.to); } catch { return []; } }

  async newGame({ fen } = {}) {
    this.started = true; const tok = ++this.token; this.over = null;
    this.chess = fen ? new Chess(fen) : new Chess();
    this.startFen = fen || null;
    this.you = this.colorPref === 'r' ? (Math.random() < .5 ? 'w' : 'b') : this.colorPref;
    this.lvl = this.level; this.lastScore = null;
    const [base, inc] = this.timePref === '0' ? [0, 0] : this.timePref.split('+').map(Number);
    this.timed = base > 0; this.inc = inc * 1000; this.clk = { w: base * 1000, b: base * 1000 }; this.lastTick = 0;
    $('pClockCard').hidden = !this.timed;
    $('pBanner').innerHTML = '';
    this.board.setOrientation(this.you);
    this.board.setArrows([]);
    this.update();
    const eng = engine('play');
    await eng.newGame();
    await eng.option('Skill Level', LEVELS[this.lvl][1]);
    if (tok !== this.token) return;          // a newer game was started meanwhile
    this.status(fen ? 'Game from the analysis position.' : `You play ${this.you === 'w' ? 'White' : 'Black'} against level ${this.lvl + 1}.`);
    if (this.chess.turn() !== this.you) this.engineMove();
  }

  status(t) { $('pStatus').textContent = t; }

  userMove(from, to, promotion) {
    if (this.over || this.chess.turn() !== this.you) return;
    try { this.chess.move({ from, to, promotion }); } catch { this.board.render(); return; }
    this.afterMove();
    if (!this.over) this.engineMove();
  }

  async engineMove() {
    const tok = ++this.token;
    $('pThink').hidden = false; this.update();
    let go = LEVELS[this.lvl][2];
    if (this.timed) {
      const left = this.clk[this.chess.turn()], budget = Math.max(100, Math.min(left / 30 + this.inc * .8, left / 3));
      const m = go.match(/movetime (\d+)/);
      if (m) go = 'movetime ' + Math.round(Math.min(+m[1], budget));
    }
    const t0 = performance.now();
    const r = await engine('play').search(this.chess.fen(), go);
    if (tok !== this.token || !r || this.over) return;
    const wait = 350 - (performance.now() - t0); if (wait > 0) await new Promise(res => setTimeout(res, wait));
    if (tok !== this.token || this.over) return;
    $('pThink').hidden = true;
    if (r.lines[0]) this.lastScore = r.lines[0];
    if (!r.best) return;
    this.chess.move({ from: r.best.slice(0, 2), to: r.best.slice(2, 4), promotion: r.best[4] });
    this.afterMove();
  }

  afterMove() {
    const mover = this.chess.turn() === 'w' ? 'b' : 'w';
    if (this.timed) { this.clk[mover] += this.inc; this.lastTick = performance.now(); }
    this.board.setArrows([]);
    this.update();
    const c = this.chess;
    if (c.isCheckmate()) this.finish(mover === 'w' ? '1-0' : '0-1', `Checkmate – ${mover === this.you ? 'you win!' : 'Stockfish wins'}`);
    else if (c.isStalemate()) this.finish('1/2-1/2', 'Stalemate – draw');
    else if (c.isInsufficientMaterial()) this.finish('1/2-1/2', 'Draw – insufficient material');
    else if (c.isThreefoldRepetition()) this.finish('1/2-1/2', 'Draw by threefold repetition');
    else if (c.isDraw()) this.finish('1/2-1/2', 'Draw by the fifty-move rule');
  }

  update() {
    const c = this.chess;
    this.board.setFen(c.fen());
    const h = c.history({ verbose: true }), last = h[h.length - 1];
    this.board.lastMove = last ? [last.from, last.to] : null;
    let ck = null;
    if (c.inCheck()) ck = Object.keys(this.board.map).find(s => this.board.map[s] === c.turn() + 'k');
    this.board.setCheck(ck);
    this.board.setMovable(this.over ? null : this.you);
    if (this.chess.turn() !== this.you) this.board.setMovable(null);
    // scoresheet
    const startPly = this.startFen ? (+(this.startFen.split(' ')[5] || 1) - 1) * 2 + (this.startFen.split(' ')[1] === 'b' ? 1 : 0) : 0;
    const o = [];
    h.forEach((m, i) => {
      const ply = startPly + i, no = Math.floor(ply / 2) + 1;
      if (ply % 2 === 0) o.push(`<div class="no">${no}</div>`);
      else if (i === 0) o.push(`<div class="no">${no}</div><div class="mv empty">…</div>`);
      o.push(`<div class="mv${i === h.length - 1 ? ' cur' : ''}">${esc(m.san)}</div>`);
    });
    if ((startPly + h.length) % 2 === 1) o.push('<div class="mv empty"></div>');
    if (this.over) o.push(`<div class="result">${esc(this.over.result.replace('1/2-1/2', '½–½'))}</div>`);
    if (!h.length) o.push('<div class="full muted">Make your first move on the board.</div>');
    $('pSheet').innerHTML = o.join('');
    const w = $('pSheetWrap'); w.scrollTop = w.scrollHeight;
    $('pBack').disabled = !h.length; $('pResign').disabled = !!this.over || !h.length; $('pDraw').disabled = !!this.over || h.length < 2;
    $('pHint').disabled = !!this.over || c.turn() !== this.you;
    this.paintClocks();
  }

  tick() {
    if (!this.timed || this.over || !this.chess || !this.chess.history().length) { this.lastTick = performance.now(); return; }
    const now = performance.now(), t = this.chess.turn();
    this.clk[t] -= now - (this.lastTick || now); this.lastTick = now;
    if (this.clk[t] <= 0) {
      this.clk[t] = 0;
      this.finish(t === 'w' ? '0-1' : '1-0', `${t === this.you ? 'Your' : "Stockfish's"} time ran out`);
    }
    this.paintClocks();
  }

  paintClocks() {
    if (!this.timed) return;
    const f = ms => { const s = Math.max(0, ms) / 1000; if (s < 10) return s.toFixed(1); const m = Math.floor(s / 60); return m + ':' + String(Math.floor(s % 60)).padStart(2, '0'); };
    for (const k of ['w', 'b']) {
      const el = $(k === 'w' ? 'pClkW' : 'pClkB');
      el.querySelector('b').textContent = f(this.clk[k]);
      el.querySelector('span').textContent = (k === 'w' ? 'White' : 'Black') + (k === this.you ? ' (you)' : '');
      el.classList.toggle('run', !this.over && this.chess.turn() === k && this.chess.history().length > 0);
      el.classList.toggle('low', this.clk[k] < 20000);
    }
  }

  async hint() {
    if (this.over || this.chess.turn() !== this.you) return;
    $('pHint').disabled = true; this.status('Looking for the best move…');
    const fen = this.chess.fen();
    const r = await engine('live').search(fen, 'depth 14');
    $('pHint').disabled = false;
    if (!r || !r.best || fen !== this.chess.fen()) return;
    this.board.setArrows([{ from: r.best.slice(0, 2), to: r.best.slice(2, 4), color: ARROW.hint, w: .2 }]);
    this.status('Hint shown as a blue arrow.');
  }

  takeBack() {
    if (!this.chess.history().length) return;
    this.token++; engine('play').halt(); $('pThink').hidden = true;
    if (this.over) { this.over = null; $('pBanner').innerHTML = ''; }
    this.chess.undo();
    while (this.chess.history().length && this.chess.turn() !== this.you) this.chess.undo();
    this.update();
    if (this.chess.turn() !== this.you) this.engineMove();
    this.status('Move taken back.');
  }

  offerDraw() {
    if (this.over) return;
    const s = this.lastScore, eng = this.you === 'w' ? 'b' : 'w';
    const mine = s ? (s.mate !== null ? (eng === 'w' ? s.mate : -s.mate) * 10000 : (eng === 'w' ? s.cp : -s.cp)) : 0;
    if (this.chess.history().length >= 20 && mine <= 30) this.finish('1/2-1/2', 'Draw agreed');
    else this.status('Stockfish declines the draw offer.');
  }

  finish(result, text) {
    this.over = { result, text }; this.token++;
    engine('play').halt(); $('pThink').hidden = true;
    this.update();
    $('pBanner').innerHTML = `<div class="banner"><h3>${esc(text)}</h3><div>Result ${esc(result.replace('1/2-1/2', '½–½'))} · ${this.chess.history().length} half-moves</div>
      <div class="row"><button class="ib" id="pRev">Review this game</button><button class="ib" id="pAgain">New game</button></div></div>`;
    $('pRev').onclick = () => window.dispatchEvent(new CustomEvent('chess:review', { detail: { pgn: this.pgn() } }));
    $('pAgain').onclick = () => this.newGame();
    this.status(text);
  }

  pgn() {
    const c = this.chess, d = new Date(), you = 'You', sf = `Stockfish level ${this.lvl + 1}`;
    const set = (k, v) => (c.setHeader ? c.setHeader(k, v) : c.header(k, v));
    set('Event', 'Chess Studio – game against the computer'); set('Site', 'haivijayanand.github.io/chess');
    set('Date', `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`);
    set('White', this.you === 'w' ? you : sf); set('Black', this.you === 'b' ? you : sf);
    set('Result', this.over ? this.over.result : '*');
    return c.pgn();
  }
}

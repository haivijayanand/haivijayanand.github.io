/*
TOOL: Chess Studio – Legends gallery and annotated-game viewer
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – player list (Morphy to Carlsen), player cards, Read mode (notes move by move) and Guess-the-move mode (play the winner's side, scored), open in analyser / play from any move
*/
import { Board, ARROW } from './board.js';
import { parsePgn, moveNo, isWhiteMove } from './pgn.js';
import { Chess } from './chess.js';
import { PLAYERS } from './legends-data.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KEY = 'chess-legends-progress';
const initials = n => n.split(/\s+/).filter(w => /^[A-ZÁÉÍÓÚ]/.test(w)).map(w => w[0]).slice(0, 2).join('');
function loadProg() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function saveProg(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { } }

export class Legends {
  constructor() {
    this.prog = loadProg(); this.mode = 'read'; this.timer = 0;
    this.board = new Board($('lBoard'), { onMove: (f, t, p) => this.userMove(f, t, p), dests: sq => this.dests(sq) });
    $('lList').innerHTML = PLAYERS.map(p => `<button type="button" class="opi lpl" data-p="${p.id}"><span class="mono">${esc(initials(p.name))}</span><span class="lt"><span>${esc(p.name)}</span><small>${esc(p.life)} · ${esc(p.era)}</small></span></button>`).join('');
    $('lPick').innerHTML = PLAYERS.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join('');
    $('lList').onclick = e => { const b = e.target.closest('[data-p]'); if (b) this.selectPlayer(b.dataset.p); };
    $('lPick').onchange = e => this.selectPlayer(e.target.value);
    $('lGames').onclick = e => { const b = e.target.closest('[data-g]'); if (b) this.selectGame(+b.dataset.g); };
    $('lMode').onclick = e => { const b = e.target.closest('[data-m]'); if (b) this.setMode(b.dataset.m); };
    $('lFirst').onclick = () => this.mode === 'read' && this.go(0);
    $('lPrev').onclick = () => this.mode === 'read' && this.go(Math.max(0, this.idx - 1));
    $('lNext').onclick = () => this.mode === 'read' && this.go(Math.min(this.nodes.length - 1, this.idx + 1));
    $('lLast').onclick = () => this.mode === 'read' && this.go(this.nodes.length - 1);
    $('lFlip').onclick = () => this.board.flip();
    $('lHint').onclick = () => this.hint();
    $('lMoves').onclick = e => { const s = e.target.closest('[data-i]'); if (s && this.mode === 'read') this.go(+s.dataset.i); };
    $('lAnalyse').onclick = () => window.dispatchEvent(new CustomEvent('chess:load', { detail: { pgn: this.pgnText() } }));
    $('lPlay').onclick = () => window.dispatchEvent(new CustomEvent('chess:playfrom', { detail: { fen: this.nodes[this.idx].fen } }));
    this.selectPlayer(PLAYERS[0].id);
  }
  show() { } hide() { clearTimeout(this.timer); }
  key(e) {
    const k = e.key;
    if (k === 'ArrowLeft') { $('lPrev').click(); return true; }
    if (k === 'ArrowRight') { $('lNext').click(); return true; }
    if (k === 'Home') { $('lFirst').click(); return true; }
    if (k === 'End') { $('lLast').click(); return true; }
    if (k === 'f' || k === 'F') { $('lFlip').click(); return true; }
    if (k === 'h' || k === 'H') { $('lHint').click(); return true; }
    if (k === 'g' || k === 'G') { this.setMode(this.mode === 'read' ? 'guess' : 'read'); return true; }
    return false;
  }

  selectPlayer(id) {
    this.pl = PLAYERS.find(p => p.id === id);
    $('lList').querySelectorAll('[data-p]').forEach(b => b.classList.toggle('on', b.dataset.p === id));
    $('lPick').value = id;
    const p = this.pl;
    $('lMono').textContent = initials(p.name);
    $('lName').textContent = p.name;
    $('lMeta').textContent = `${p.life} · ${p.country}`;
    $('lTitle').textContent = p.title;
    $('lStyle').textContent = p.style;
    $('lBio').innerHTML = p.bio.map(t => `<p>${esc(t)}</p>`).join('');
    $('lGames').innerHTML = p.games.map((g, i) => {
      const pr = this.prog[g.id];
      return `<button type="button" data-g="${i}">${esc(g.title)}<small>${esc(g.white)} – ${esc(g.black)}, ${esc(g.date.slice(0, 4))} · ${esc(g.result.replace('1/2-1/2', '½–½'))}${pr ? ` · guessed ${pr.best}%` : ''}</small></button>`;
    }).join('');
    this.selectGame(0);
  }

  selectGame(i) {
    clearTimeout(this.timer);
    this.gi = i; this.g = this.pl.games[i];
    $('lGames').querySelectorAll('[data-g]').forEach(b => b.classList.toggle('on', +b.dataset.g === i));
    const g = this.g;
    $('lGTitle').textContent = g.title;
    $('lGMeta').textContent = `${g.white} – ${g.black} · ${g.event}, ${g.date.slice(0, 4)} · ${g.result.replace('1/2-1/2', '½–½')}`;
    $('lSummary').textContent = g.summary;
    $('lLessons').innerHTML = g.lessons.map(t => `<li>${esc(t)}</li>`).join('');
    const G = parsePgn(g.pgn);
    this.nodes = [G.root, ...G.mainline()];
    this.board.setOrientation(g.winner);
    this.mode === 'guess' ? this.startGuess() : this.go(0);
  }

  setMode(m) {
    this.mode = m; clearTimeout(this.timer);
    $('lMode').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
    document.querySelectorAll('.lread').forEach(el => (el.hidden = m !== 'read'));
    document.querySelectorAll('.lguess').forEach(el => (el.hidden = m !== 'guess'));
    m === 'guess' ? this.startGuess() : (this.msg('', false), $('lResult').innerHTML = '', this.go(0));
  }

  go(i) { this.idx = i; this.paint(); }

  paint(arrows = []) {
    const n = this.nodes[this.idx];
    this.board.setFen(n.fen);
    this.board.lastMove = n.from ? [n.from, n.to] : null;
    let ck = null;
    if (n.check) { const t = n.fen.split(' ')[1]; ck = Object.keys(this.board.map).find(s => this.board.map[s] === t + 'k'); }
    this.board.setCheck(ck);
    const you = this.g.winner;
    if (this.mode === 'guess') this.board.setMovable(this.gs && !this.gs.done && n.fen.split(' ')[1] === you ? you : null);
    else this.board.setMovable(null);
    this.board.setArrows(arrows);
    // note: in guess mode show the notes of the last two moves
    const label = x => `${moveNo(x)}${isWhiteMove(x) ? '.' : '…'} ${x.san}`;
    let note = n.comment || '';
    if (!n.parent) note = this.mode === 'read' ? 'Press → or Next to replay the game with notes. Moves with a note are underlined.' : '';
    const prev = this.nodes[this.idx - 1];
    if (this.mode === 'guess' && prev && prev.parent && prev.comment && n.parent && n.parent.fen.split(' ')[1] !== you) note = `${label(prev)}: ${prev.comment}` + (n.comment ? `\n${label(n)}: ${n.comment}` : '');
    $('lNoteMove').textContent = n.parent ? label(n) : 'Start';
    $('lNote').textContent = note;
    $('lStep').textContent = `${this.idx} / ${this.nodes.length - 1}`;
    const upto = this.mode === 'guess' ? this.idx : this.nodes.length - 1;
    let h = '';
    for (let i = 1; i <= upto; i++) {
      const m = this.nodes[i];
      const num = isWhiteMove(m) ? moveNo(m) + '. ' : (i === 1 ? moveNo(m) + '… ' : '');
      h += `<span class="inl${i === this.idx ? ' cur' : ''}${m.comment ? ' hasnote' : ''}" data-i="${i}">${num}${esc(m.san)}</span> `;
    }
    if (this.mode === 'read' && this.g.result) h += `<b>${esc(this.g.result.replace('1/2-1/2', '½–½'))}</b>`;
    $('lMoves').innerHTML = h || '<span class="muted">The moves appear here as you find them.</span>';
    const cur = $('lMoves').querySelector('.cur'); if (cur) cur.scrollIntoView({ block: 'nearest' });
  }

  dests(sq) { try { return new Chess(this.nodes[this.idx].fen).moves({ square: sq, verbose: true }).map(m => m.to); } catch { return []; } }
  msg(t, warn) { const m = $('lMsg'); m.textContent = t; m.className = 'msg' + (warn ? ' err' : ''); }

  /* ---------- guess the move ---------- */
  startGuess() {
    clearTimeout(this.timer);
    this.gs = { found: 0, total: 0, tries: 0, done: false };
    this.gs.total = this.nodes.slice(1).filter(n => n.parent.fen.split(' ')[1] === this.g.winner).length;
    this.idx = 0; $('lResult').innerHTML = '';
    this.msg(`You are ${this.g.winner === 'w' ? this.g.white : this.g.black}. Find each move that was played.`, false);
    this.score(); this.paint(); this.auto();
  }
  auto() {
    const step = () => {
      if (this.idx >= this.nodes.length - 1) return this.finish();
      const n = this.nodes[this.idx];
      if (n.fen.split(' ')[1] !== this.g.winner) this.timer = setTimeout(() => { this.idx++; this.paint(); step(); }, 600);
      else this.paint();
    };
    step();
  }
  userMove(from, to, promo) {
    if (this.mode !== 'guess' || this.gs.done) return;
    const next = this.nodes[this.idx + 1]; if (!next) return;
    const uci = from + to + (promo || '');
    if (next.uci === uci || (next.uci.length === 5 && next.uci.slice(0, 4) === uci)) {
      const first = this.gs.tries === 0;
      if (first) this.gs.found++;
      this.gs.tries = 0; this.idx++;
      this.msg(first ? 'Yes – that was the game move.' : 'Right – carry on.', false);
      this.score(); this.paint(); this.auto();
    } else {
      this.gs.tries++;
      const show = this.gs.tries >= 2;
      this.msg(show ? `Not the game move. It was ${next.san} – play it to continue.` : 'Not the move that was played. Try again (H for a hint).', true);
      this.paint(show ? [{ from: next.from, to: next.to, color: ARROW.hint, w: .2 }] : []);
      this.score();
    }
  }
  hint() {
    if (this.mode !== 'guess' || this.gs.done) return;
    const next = this.nodes[this.idx + 1]; if (!next) return;
    this.gs.tries = Math.max(this.gs.tries, 1);
    this.board.clearUser(); this.board.userMarks.add(next.from); this.board.drawSvg();
    this.msg('The marked piece makes the move.', false);
  }
  score() {
    const g = this.gs; if (!g) return;
    const played = this.nodes.slice(1, this.idx + 1).filter(n => n.parent.fen.split(' ')[1] === this.g.winner).length;
    $('lScore').textContent = `Found first time: ${g.found} of ${played} so far · ${g.total} moves to find`;
  }
  finish() {
    this.gs.done = true; this.paint();
    const pct = Math.round(100 * this.gs.found / Math.max(1, this.gs.total));
    const p = this.prog[this.g.id] || { runs: 0, best: 0 };
    p.runs++; p.best = Math.max(p.best, pct); this.prog[this.g.id] = p; saveProg(this.prog);
    $('lResult').innerHTML = `<div class="banner"><h3>${pct}% of the moves found</h3><div>${this.gs.found} of ${this.gs.total} found at the first try · best ${p.best}%</div>
      <div class="row"><button class="ib" id="lAgain" type="button">Try again</button><button class="ib" id="lReadIt" type="button">Read the notes</button></div></div>`;
    $('lAgain').onclick = () => this.startGuess(); $('lReadIt').onclick = () => this.setMode('read');
    this.selectPlayerBadges();
  }
  selectPlayerBadges() {
    $('lGames').querySelectorAll('[data-g]').forEach(b => {
      const g = this.pl.games[+b.dataset.g], pr = this.prog[g.id];
      const sm = b.querySelector('small'); if (pr && sm && !sm.textContent.includes('guessed')) sm.textContent += ` · guessed ${pr.best}%`;
    });
  }

  pgnText() {
    const g = this.g, q = s => String(s).replace(/"/g, "'");
    return `[Event "${q(g.event)}"]\n[Date "${g.date.replace(/-/g, '.')}"]\n[White "${q(g.white)}"]\n[Black "${q(g.black)}"]\n[Result "${g.result}"]\n[ECO "${g.eco}"]\n[Annotator "Chess Studio"]\n\n${g.pgn}`;
  }
}

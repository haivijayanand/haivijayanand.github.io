/*
TOOL: Chess Studio – openings trainer
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – repertoire list, opening notes and ideas, Learn mode (step through with notes, next-move arrow) and Drill mode (play your side from memory, hints, mistakes counted, progress remembered)
*/
import { Board, ARROW } from './board.js';
import { parsePgn, moveNo, isWhiteMove } from './pgn.js';
import { OPENINGS, GROUPS } from './openings-data.js';
import { Chess } from './chess.js';

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KEY = 'chess-openings-progress';

function loadProg() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function saveProg(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { } }

export class Openings {
  constructor() {
    this.prog = loadProg(); this.mode = 'learn'; this.visible = false; this.timer = 0;
    this.board = new Board($('oBoard'), { onMove: (f, t, p) => this.userMove(f, t, p), dests: sq => this.dests(sq) });
    this.renderList();
    $('oList').onclick = e => { const b = e.target.closest('[data-op]'); if (b) this.select(b.dataset.op); };
    $('oPick').onchange = e => this.select(e.target.value);
    $('oLines').onclick = e => { const b = e.target.closest('[data-l]'); if (b) this.setLine(+b.dataset.l); };
    $('oMode').onclick = e => { const b = e.target.closest('[data-m]'); if (b) this.setMode(b.dataset.m); };
    $('oFirst').onclick = () => this.mode === 'learn' && this.go(0);
    $('oPrev').onclick = () => this.mode === 'learn' && this.go(Math.max(0, this.idx - 1));
    $('oNext').onclick = () => this.mode === 'learn' && this.go(Math.min(this.nodes.length - 1, this.idx + 1));
    $('oLast').onclick = () => this.mode === 'learn' && this.go(this.nodes.length - 1);
    $('oFlip').onclick = () => this.board.flip();
    $('oHint').onclick = () => this.hint();
    $('oRestart').onclick = () => this.mode === 'drill' ? this.startDrill() : this.go(0);
    $('oShowNext').onchange = () => this.mode === 'learn' && this.go(this.idx);
    $('oMoves').onclick = e => { const s = e.target.closest('[data-i]'); if (s && this.mode === 'learn') this.go(+s.dataset.i); };
    $('oAnalyse').onclick = () => window.dispatchEvent(new CustomEvent('chess:load', { detail: { pgn: this.pgnText() } }));
    $('oPlay').onclick = () => window.dispatchEvent(new CustomEvent('chess:playfrom', { detail: { fen: this.nodes[this.idx].fen } }));
    let start = 'italian'; try { start = localStorage.getItem('chess-openings-last') || start; } catch { }
    this.select(OPENINGS.some(o => o.id === start) ? start : 'italian');
  }

  go(i) { this.idx = i; this.paint(); }
  show() { this.visible = true; }
  hide() { this.visible = false; }

  key(e) {
    const k = e.key;
    if (k === 'ArrowLeft') { $('oPrev').click(); return true; }
    if (k === 'ArrowRight') { $('oNext').click(); return true; }
    if (k === 'Home') { $('oFirst').click(); return true; }
    if (k === 'End') { $('oLast').click(); return true; }
    if (k === 'f' || k === 'F') { $('oFlip').click(); return true; }
    if (k === 'h' || k === 'H') { $('oHint').click(); return true; }
    if (k === 'r' || k === 'R') { $('oRestart').click(); return true; }
    if (k === 'd' || k === 'D') { this.setMode(this.mode === 'learn' ? 'drill' : 'learn'); return true; }
    return false;
  }

  /* ---------- list ---------- */
  doneCount(op) { return op.lines.filter((_, i) => this.prog[op.id + ':' + i]?.clean).length; }
  renderList() {
    $('oList').innerHTML = GROUPS.map(([g, title]) => `<div class="oghead">${esc(title)}</div>` +
      OPENINGS.filter(o => o.group === g).map(o => {
        const d = this.doneCount(o);
        return `<button type="button" class="opi${this.op && this.op.id === o.id ? ' on' : ''}" data-op="${o.id}"><span>${esc(o.name)}</span><small>${esc(o.eco)}${d ? ` · <b>${d}/${o.lines.length} ✓</b>` : ''}</small></button>`;
      }).join('')).join('');
    $('oPick').innerHTML = GROUPS.map(([g, title]) => `<optgroup label="${esc(title)}">` +
      OPENINGS.filter(o => o.group === g).map(o => `<option value="${o.id}"${this.op && this.op.id === o.id ? ' selected' : ''}>${esc(o.name)}</option>`).join('') + '</optgroup>').join('');
  }

  select(id) {
    this.op = OPENINGS.find(o => o.id === id);
    try { localStorage.setItem('chess-openings-last', id); } catch { }
    const o = this.op;
    $('oName').textContent = o.name;
    $('oEco').textContent = 'ECO ' + o.eco;
    $('oSummary').textContent = o.summary;
    $('oIdeas').innerHTML = o.ideas.map(i => `<li>${esc(i)}</li>`).join('');
    $('oPlans').textContent = o.plans;
    $('oFamous').textContent = o.famous;
    this.renderList();
    this.setLine(0);
  }

  setLine(i) {
    clearTimeout(this.timer);
    this.li = i; this.line = this.op.lines[i];
    const g = parsePgn(this.line.pgn);
    this.nodes = [g.root, ...g.mainline()];
    this.you = this.line.side || this.op.side;
    this.board.setOrientation(this.you);
    $('oEco').textContent = `ECO ${this.op.eco} · you play ${this.you === 'w' ? 'White' : 'Black'}`;
    $('oLines').innerHTML = this.op.lines.map((l, k) => {
      const p = this.prog[this.op.id + ':' + k];
      return `<button type="button" data-l="${k}" class="${k === i ? 'on' : ''}">${l.trap ? '<span class="trap">Trap</span> ' : ''}${esc(l.name.replace(/^Trap:\s*/, ''))}${p?.clean ? ' <b class="tick">✓</b>' : ''}</button>`;
    }).join('');
    this.mode === 'drill' ? this.startDrill() : this.go(0);
  }

  setMode(m) {
    this.mode = m;
    $('oMode').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
    document.querySelectorAll('.learnonly').forEach(el => (el.hidden = m !== 'learn'));
    document.querySelectorAll('.drillonly').forEach(el => (el.hidden = m !== 'drill'));
    m === 'drill' ? this.startDrill() : (clearTimeout(this.timer), this.go(0));
  }

  /* ---------- painting ---------- */
  paint(arrows = []) {
    const n = this.nodes[this.idx], next = this.nodes[this.idx + 1];
    this.board.setFen(n.fen);
    this.board.lastMove = n.from ? [n.from, n.to] : null;
    let ck = null;
    if (n.check) { const t = n.fen.split(' ')[1]; ck = Object.keys(this.board.map).find(s => this.board.map[s] === t + 'k'); }
    this.board.setCheck(ck);
    if (this.mode === 'learn') {
      this.board.setMovable(next ? 'both' : null);
      if (next && $('oShowNext').checked) arrows = [{ from: next.from, to: next.to, color: ARROW.second, w: .16, opacity: .7 }];
    } else this.board.setMovable(this.drill && !this.drill.done && n.fen.split(' ')[1] === this.you ? this.you : null);
    this.board.setArrows(arrows);
    // note
    const label = n.parent ? `${moveNo(n)}${isWhiteMove(n) ? '.' : '…'} ${n.san}` : 'Start';
    $('oNoteMove').textContent = label;
    let note = n.comment || (n.parent ? '' : (this.mode === 'learn' ? 'Press → (or Next) to step through the line, or play the next move on the board yourself.' : ''));
    const prev = this.nodes[this.idx - 1];
    if (this.mode === 'drill' && prev && prev.parent && prev.comment && n.parent && n.parent.fen.split(' ')[1] !== this.you) {
      note = `${moveNo(prev)}${isWhiteMove(prev) ? '.' : '…'} ${prev.san}: ${prev.comment}` + (n.comment ? `\n${label}: ${n.comment}` : '');
    }
    $('oNote').textContent = note;
    $('oStep').textContent = `${this.idx} / ${this.nodes.length - 1}`;
    // move list (in drill only the moves already played)
    const upto = this.mode === 'drill' ? this.idx : this.nodes.length - 1;
    let h = '';
    for (let i = 1; i <= upto; i++) {
      const m = this.nodes[i];
      const num = isWhiteMove(m) ? moveNo(m) + '. ' : (i === 1 ? moveNo(m) + '… ' : '');
      h += `<span class="inl${i === this.idx ? ' cur' : ''}${m.comment ? ' hasnote' : ''}" data-i="${i}">${num}${esc(m.san)}</span> `;
    }
    $('oMoves').innerHTML = h || '<span class="muted">No moves yet.</span>';
  }

  dests(sq) {
    const n = this.nodes[this.idx];
    try { return new Chess(n.fen).moves({ square: sq, verbose: true }).map(m => m.to); } catch { return []; }
  }

  userMove(from, to, promo) {
    const next = this.nodes[this.idx + 1]; if (!next) return;
    const uci = from + to + (promo || '');
    const ok = next.uci === uci || (next.uci.length === 5 && next.uci.slice(0, 4) === uci && !promo);
    if (this.mode === 'learn') {
      if (ok) this.go(this.idx + 1);
      else { this.msg(`That leaves the line. The move here is ${next.san}.`, true); this.paint(); }
      return;
    }
    const d = this.drill;
    if (ok) {
      d.tries = 0; this.idx++; this.msg(this.praise(), false); this.paint();
      this.autoReply();
    } else {
      d.mistakes++; d.tries++;
      this.msg(d.tries >= 2 ? `Not the book move. Look at the arrow: ${next.san}.` : 'Not the book move – try again. (H for a hint)', true);
      this.paint(d.tries >= 2 ? [{ from: next.from, to: next.to, color: ARROW.hint, w: .2 }] : []);
      this.paintScore();
    }
  }

  praise() { const p = ['Correct.', 'Right – that is the book move.', 'Good.', 'Yes.']; return p[this.idx % p.length]; }

  /* ---------- drill ---------- */
  startDrill() {
    clearTimeout(this.timer);
    this.drill = { mistakes: 0, hints: 0, tries: 0, done: false };
    this.idx = 0; $('oResult').innerHTML = '';
    this.msg(`Play the ${this.you === 'w' ? 'White' : 'Black'} moves of this line from memory.`, false);
    this.paint(); this.paintScore();
    this.autoReply();
  }

  autoReply() {
    const step = () => {
      const n = this.nodes[this.idx];
      if (this.idx >= this.nodes.length - 1) return this.finish();
      if (n.fen.split(' ')[1] !== this.you) {
        this.timer = setTimeout(() => { this.idx++; this.paint(); step(); }, 550);
      } else this.paint();
    };
    step();
  }

  hint() {
    if (this.mode !== 'drill' || this.drill.done) {
      const next = this.nodes[this.idx + 1]; if (next) this.paint([{ from: next.from, to: next.to, color: ARROW.hint, w: .2 }]); return;
    }
    const next = this.nodes[this.idx + 1]; if (!next) return;
    this.drill.hints++; this.paintScore();
    this.paint([{ from: next.from, to: next.to, color: ARROW.hint, w: .2 }]);
    this.msg(`Hint: ${next.san}.`, false);
  }

  paintScore() {
    const d = this.drill; if (!d) return;
    const mine = this.nodes.slice(1).filter(n => n.parent.fen.split(' ')[1] === this.you).length;
    $('oScore').textContent = `${mine} moves to find · mistakes ${d.mistakes} · hints ${d.hints}`;
  }

  finish() {
    const d = this.drill; d.done = true;
    const clean = d.mistakes === 0 && d.hints === 0;
    const k = this.op.id + ':' + this.li, p = this.prog[k] || { runs: 0 };
    p.runs++; p.best = Math.min(p.best ?? 99, d.mistakes + d.hints); if (clean) p.clean = true;
    this.prog[k] = p; saveProg(this.prog);
    this.paint(); this.renderList();
    const nextLine = this.li + 1 < this.op.lines.length;
    $('oResult').innerHTML = `<div class="banner"><h3>${clean ? 'Perfect – line learnt ✓' : 'Line complete'}</h3>
      <div>Mistakes ${d.mistakes} · hints ${d.hints} · runs ${p.runs}${p.best !== undefined ? ' · best ' + p.best : ''}</div>
      <div class="row"><button class="ib" id="oAgain" type="button">Drill again</button>${nextLine ? '<button class="ib" id="oNextLine" type="button">Next line</button>' : ''}</div></div>`;
    $('oAgain').onclick = () => this.startDrill();
    if (nextLine) $('oNextLine').onclick = () => this.setLine(this.li + 1);
    this._ticks();
    this.msg(clean ? 'Every move from memory. Well done.' : 'Drill it again until it is clean.', false);
  }
  _ticks() {
    $('oLines').querySelectorAll('button').forEach((b, k) => {
      if (this.prog[this.op.id + ':' + k]?.clean && !b.querySelector('.tick')) b.insertAdjacentHTML('beforeend', ' <b class="tick">✓</b>');
    });
  }

  msg(t, warn) { const m = $('oMsg'); m.textContent = t; m.className = 'msg' + (warn ? ' err' : ''); }

  pgnText() {
    const o = this.op, l = this.line;
    return `[Event "${o.name} – ${l.name.replace(/"/g, "'")}"]\n[Site "Chess Studio openings"]\n[White "?"]\n[Black "?"]\n[ECO "${o.eco}"]\n[Result "*"]\n\n${l.pgn} *`;
  }
}

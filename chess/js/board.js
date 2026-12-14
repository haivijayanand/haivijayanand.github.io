/*
TOOL: Chess Studio – board component
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – own HTML/SVG board: click + drag moves, promotion picker, arrows, right-click marks, blue-grey colours
*/
import { PIECES } from './pieces.js';

const FILES = 'abcdefgh';
export const ARROW = {           // colour-blind safe: blues, yellow, purple; never red vs green
  best: '#1f5fd6', second: '#5c8de8', third: '#9db8ee', user: '#f08c00', hint: '#1f5fd6', played: '#7b3fb5'
};

export function fenToMap(fen) {
  const map = {}; const rows = fen.split(' ')[0].split('/');
  rows.forEach((row, r) => {
    let f = 0;
    for (const ch of row) {
      if (/\d/.test(ch)) { f += +ch; continue; }
      const color = ch === ch.toUpperCase() ? 'w' : 'b';
      map[FILES[f] + (8 - r)] = color + ch.toLowerCase(); f++;
    }
  });
  return map;
}

export class Board {
  constructor(el, opts = {}) {
    this.el = el; this.opts = opts;
    this.orientation = opts.orientation || 'w';
    this.map = {}; this.turn = 'w';
    this.movable = null;            // 'w' | 'b' | 'both' | null
    this.dests = opts.dests || (() => []);
    this.selected = null; this.lastMove = null; this.checkSq = null;
    this.arrows = []; this.userArrows = []; this.userMarks = new Set();
    this.drag = null; this.rStart = null;
    el.classList.add('cb');
    el.innerHTML = '<div class="cb-grid"></div><svg class="cb-svg" viewBox="0 0 8 8"></svg><div class="cb-promo" hidden></div>';
    this.grid = el.querySelector('.cb-grid');
    this.svg = el.querySelector('.cb-svg');
    this.promoEl = el.querySelector('.cb-promo');
    this.sq = [];
    for (let i = 0; i < 64; i++) {
      const d = document.createElement('div'); d.className = 'sq';
      d.innerHTML = '<i class="pc"></i><b class="rk"></b>';
      this.grid.appendChild(d); this.sq.push(d);
    }
    el.addEventListener('pointerdown', e => this._down(e));
    window.addEventListener('pointermove', e => this._moveDrag(e));
    window.addEventListener('pointerup', e => this._up(e));
    el.addEventListener('contextmenu', e => e.preventDefault());
    this.render();
  }

  /* ---------- public API ---------- */
  setFen(fen) { this.map = fenToMap(fen); this.turn = fen.split(' ')[1] || 'w'; this.selected = null; this.render(); }
  setLastMove(from, to) { this.lastMove = from ? [from, to] : null; this.render(); }
  setCheck(sq) { this.checkSq = sq || null; this.render(); }
  setArrows(list) { this.arrows = list || []; this.drawSvg(); }
  clearUser() { this.userArrows = []; this.userMarks.clear(); this.drawSvg(); }
  setMovable(m) { this.movable = m; this.selected = null; this.render(); }
  flip() { this.orientation = this.orientation === 'w' ? 'b' : 'w'; this.render(); }
  setOrientation(o) { this.orientation = o; this.render(); }

  /* ---------- geometry ---------- */
  sqAt(i) { const r = Math.floor(i / 8), c = i % 8; return this.orientation === 'w' ? FILES[c] + (8 - r) : FILES[7 - c] + (r + 1); }
  posOf(sq) {
    const f = FILES.indexOf(sq[0]), rk = +sq[1];
    return this.orientation === 'w' ? { c: f, r: 8 - rk } : { c: 7 - f, r: rk - 1 };
  }
  sqFromPoint(x, y) {
    const b = this.grid.getBoundingClientRect();
    const c = Math.floor((x - b.left) / b.width * 8), r = Math.floor((y - b.top) / b.height * 8);
    if (c < 0 || c > 7 || r < 0 || r > 7) return null;
    return this.sqAt(r * 8 + c);
  }

  /* ---------- rendering ---------- */
  render() {
    const dests = this.selected ? this.dests(this.selected) : [];
    for (let i = 0; i < 64; i++) {
      const s = this.sqAt(i), d = this.sq[i];
      const f = FILES.indexOf(s[0]), rk = +s[1];
      const p = this.map[s];
      let cls = 'sq ' + ((f + rk) % 2 ? 'lt' : 'dk');
      if (this.lastMove && (this.lastMove[0] === s || this.lastMove[1] === s)) cls += ' last';
      if (this.selected === s) cls += ' sel';
      if (dests.includes(s)) cls += p ? ' cap' : ' dest';
      if (this.checkSq === s) cls += ' check';
      if (this.drag && this.drag.from === s && this.drag.moved) cls += ' ghosted';
      d.className = cls; d.dataset.sq = s;
      const pc = d.firstChild;
      pc.style.backgroundImage = p ? `url("${PIECES[p]}")` : '';
      // coordinates on edge squares
      const r = Math.floor(i / 8), c = i % 8;
      d.dataset.file = r === 7 ? s[0] : '';
      d.lastChild.textContent = c === 0 ? s[1] : '';
    }
    this.drawSvg();
  }

  drawSvg() {
    let h = '';
    const all = [...this.arrows, ...this.userArrows.map(a => ({ ...a, color: ARROW.user, w: 0.16 }))];
    for (const m of this.userMarks) {
      const p = this.posOf(m);
      h += `<circle cx="${p.c + .5}" cy="${p.r + .5}" r=".44" fill="none" stroke="${ARROW.user}" stroke-width=".07" opacity=".9"/>`;
    }
    for (const a of all) h += this._arrow(a);
    this.svg.innerHTML = h;
  }

  _arrow(a) {
    const A = this.posOf(a.from), B = this.posOf(a.to);
    const x1 = A.c + .5, y1 = A.r + .5, x2 = B.c + .5, y2 = B.r + .5;
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
    const w = a.w || 0.18, head = w * 2.4, hl = w * 2.2;
    const ex = x2 - ux * 0.18, ey = y2 - uy * 0.18;       // stop a touch short of centre
    const bx = ex - ux * hl, by = ey - uy * hl;
    const sx = x1 + ux * 0.22, sy = y1 + uy * 0.22;
    const nx = -uy, ny = ux;
    const op = a.opacity ?? 0.85;
    return `<g opacity="${op}"><line x1="${sx}" y1="${sy}" x2="${bx}" y2="${by}" stroke="${a.color}" stroke-width="${w}" stroke-linecap="round"/>` +
      `<polygon points="${ex},${ey} ${bx + nx * head / 2},${by + ny * head / 2} ${bx - nx * head / 2},${by - ny * head / 2}" fill="${a.color}"/></g>`;
  }

  /* ---------- interaction ---------- */
  _canMove(sq) {
    const p = this.map[sq]; if (!p || !this.movable) return false;
    if (p[0] !== this.turn) return false;
    return this.movable === 'both' || this.movable === p[0];
  }

  _down(e) {
    if (!this.promoEl.hidden) return;
    const sq = this.sqFromPoint(e.clientX, e.clientY); if (!sq) return;
    if (e.button === 2) { this.rStart = sq; return; }
    if (e.button !== 0) return;
    if (this.userArrows.length || this.userMarks.size) this.clearUser();
    if (this.selected && this.selected !== sq && this.dests(this.selected).includes(sq)) {
      e.preventDefault(); this._tryMove(this.selected, sq); return;
    }
    if (this._canMove(sq)) {
      e.preventDefault();
      this.selected = sq;
      this.drag = { from: sq, x: e.clientX, y: e.clientY, moved: false, ghost: null };
      this.render();
    } else if (this.selected) { this.selected = null; this.render(); }
  }

  _moveDrag(e) {
    const d = this.drag; if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 4) return;
    if (!d.moved) {
      d.moved = true;
      const g = document.createElement('div'); g.className = 'cb-ghost';
      const size = this.grid.getBoundingClientRect().width / 8;
      g.style.width = g.style.height = size + 'px';
      g.style.backgroundImage = `url("${PIECES[this.map[d.from]]}")`;
      document.body.appendChild(g); d.ghost = g; d.size = size; this.render();
    }
    d.ghost.style.transform = `translate(${e.clientX - d.size / 2}px,${e.clientY - d.size / 2}px)`;
  }

  _up(e) {
    if (e.button === 2 && this.rStart) {
      const to = this.sqFromPoint(e.clientX, e.clientY), from = this.rStart; this.rStart = null;
      if (!to) return;
      if (to === from) { this.userMarks.has(to) ? this.userMarks.delete(to) : this.userMarks.add(to); }
      else {
        const i = this.userArrows.findIndex(a => a.from === from && a.to === to);
        i >= 0 ? this.userArrows.splice(i, 1) : this.userArrows.push({ from, to });
      }
      this.drawSvg(); return;
    }
    const d = this.drag; if (!d) return;
    this.drag = null;
    if (d.ghost) d.ghost.remove();
    if (d.moved) {
      const to = this.sqFromPoint(e.clientX, e.clientY);
      if (to && to !== d.from && this.dests(d.from).includes(to)) { this._tryMove(d.from, to); return; }
      if (to !== d.from) this.selected = null;
    }
    this.render();
  }

  _tryMove(from, to) {
    const p = this.map[from];
    this.selected = null;
    if (p && p[1] === 'p' && (to[1] === '8' || to[1] === '1')) { this._promo(from, to, p[0]); return; }
    this.render();
    this.opts.onMove && this.opts.onMove(from, to);
  }

  _promo(from, to, color) {
    const pos = this.posOf(to);
    const el = this.promoEl; el.hidden = false;
    const top = pos.r === 0;
    el.style.left = (pos.c * 12.5) + '%';
    el.style.top = top ? '0' : 'auto'; el.style.bottom = top ? 'auto' : '0';
    el.innerHTML = ['q', 'n', 'r', 'b'].map(k =>
      `<button type="button" data-p="${k}" aria-label="Promote to ${{ q: 'queen', n: 'knight', r: 'rook', b: 'bishop' }[k]}" style="background-image:url('${PIECES[color + k]}')"></button>`).join('') +
      '<button type="button" data-p="x" class="x" aria-label="Cancel">×</button>';
    el.onclick = ev => {
      const b = ev.target.closest('button'); if (!b) return;
      el.hidden = true; el.innerHTML = '';
      this.render();
      if (b.dataset.p !== 'x') this.opts.onMove && this.opts.onMove(from, to, b.dataset.p);
    };
    this.render();
  }
}

/*
TOOL: Chess Studio – game tree, PGN reader and writer
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – move tree with variations, comments and NAGs; PGN parser (multi-game, RAV, {} and ; comments) and exporter
*/
import { Chess, validateFen, DEFAULT_POSITION } from './chess.js';

export const START = DEFAULT_POSITION;
export const NAG = { 1: '!', 2: '?', 3: '!!', 4: '??', 5: '!?', 6: '?!', 10: '=', 13: '∞', 14: '⩲', 15: '⩱', 16: '±', 17: '∓', 18: '+−', 19: '−+' };
const SUFFIX = { '!': 1, '?': 2, '!!': 3, '??': 4, '!?': 5, '?!': 6 };
const ROSTER = ['Event', 'Site', 'Date', 'Round', 'White', 'Black', 'Result'];
let nid = 0;

export function plyOf(fen) { const p = fen.split(' '); return (+(p[5] || 1) - 1) * 2 + (p[1] === 'b' ? 1 : 0); }

export class Game {
  constructor(fen = START) { this.headers = {}; this.reset(fen); }
  reset(fen = START) {
    this.root = { id: ++nid, parent: null, fen, san: null, uci: null, ply: plyOf(fen), children: [], comment: '', nags: [] };
    this.byId = new Map([[this.root.id, this.root]]);
    this.cur = this.root;
  }
  /** play a move (SAN string or {from,to,promotion}) from node; returns child node or null */
  play(node, mv) {
    const c = new Chess(node.fen);
    let m;
    try { m = c.move(mv); } catch { return null; }
    const uci = m.from + m.to + (m.promotion || '');
    let ch = node.children.find(x => x.uci === uci);
    if (ch) return ch;
    ch = { id: ++nid, parent: node, fen: c.fen(), san: m.san, uci, from: m.from, to: m.to, ply: node.ply + 1, children: [], comment: '', nags: [],
      check: c.inCheck(), mate: c.isCheckmate() };
    node.children.push(ch); this.byId.set(ch.id, ch);
    return ch;
  }
  mainline(from = this.root) { const out = []; let n = from; while (n.children[0]) { n = n.children[0]; out.push(n); } return out; }
  path(node) { const p = []; while (node && node.parent) { p.unshift(node); node = node.parent; } return p; }
  isMain(node) { while (node.parent) { if (node.parent.children[0] !== node) return false; node = node.parent; } return true; }
  promote(node) {           // move the variation containing node one level up
    let n = node;
    while (n.parent && n.parent.children[0] === n) n = n.parent;
    if (!n.parent) return false;
    const sib = n.parent.children; sib.splice(sib.indexOf(n), 1); sib.unshift(n); return true;
  }
  remove(node) {
    if (!node.parent) return null;
    const sib = node.parent.children; sib.splice(sib.indexOf(node), 1);
    const drop = x => { this.byId.delete(x.id); x.children.forEach(drop); }; drop(node);
    return node.parent;
  }
}

export function moveNo(node) { return Math.floor(node.parent.ply / 2) + 1; }
export function isWhiteMove(node) { return node.parent.ply % 2 === 0; }

/* ---------------- reading ---------------- */
export function splitGames(text) {
  text = text.replace(/\r/g, '').replace(/^\uFEFF/, '');
  const parts = text.split(/\n(?=\s*\[Event\s)/).map(s => s.trim()).filter(Boolean);
  return parts.length ? parts : [text.trim()];
}

export function gameLabel(txt, i) {
  const h = k => (txt.match(new RegExp('\\[' + k + '\\s+"([^"]*)"')) || [])[1] || '';
  const w = h('White') || '?', b = h('Black') || '?', y = (h('Date') || '').slice(0, 4);
  return `${i + 1}. ${w} – ${b}${y && !y.includes('?') ? ' (' + y + ')' : ''} ${h('Result')}`.trim();
}

export function parsePgn(text) {
  text = text.replace(/\r/g, '').replace(/^\uFEFF/, '');
  const headers = {};
  const body = text.replace(/^\s*\[(\w+)\s+"((?:[^"\\]|\\.)*)"\s*\]\s*$/gm, (_, k, v) => { headers[k] = v.replace(/\\(["\\])/g, '$1'); return ''; });
  let fen = START;
  if (headers.FEN) {
    const v = validateFen(headers.FEN);
    if (!v.ok) throw new Error('Bad FEN header: ' + v.error);
    fen = headers.FEN;
  }
  const g = new Game(fen); g.headers = headers;
  let node = g.root; const stack = [];
  let i = 0; const s = body;
  const isSpace = c => /\s/.test(c);
  while (i < s.length) {
    const c = s[i];
    if (isSpace(c)) { i++; continue; }
    if (c === '{') { const j = s.indexOf('}', i); const txt = s.slice(i + 1, j < 0 ? s.length : j).trim().replace(/\s+/g, ' ');
      node.comment = node.comment ? node.comment + ' ' + txt : txt; i = j < 0 ? s.length : j + 1; continue; }
    if (c === ';') { const j = s.indexOf('\n', i); const txt = s.slice(i + 1, j < 0 ? s.length : j).trim();
      node.comment = node.comment ? node.comment + ' ' + txt : txt; i = j < 0 ? s.length : j + 1; continue; }
    if (c === '(') { stack.push(node); node = node.parent || node; i++; continue; }
    if (c === ')') { node = stack.pop() || node; i++; continue; }
    let j = i; while (j < s.length && !isSpace(s[j]) && !'(){};'.includes(s[j])) j++;
    let tok = s.slice(i, j); i = j;
    if (/^\$\d+$/.test(tok)) { node.nags.push(+tok.slice(1)); continue; }
    if (/^(1-0|0-1|1\/2-1\/2|\*)$/.test(tok)) continue;
    tok = tok.replace(/^\d+\.+/, '');
    if (!tok || /^\.+$/.test(tok)) continue;
    const m = tok.match(/^(.*?)([!?]{1,2})$/); let suffix = null;
    if (m) { tok = m[1]; suffix = m[2]; }
    tok = tok.replace(/^0-0-0/, 'O-O-O').replace(/^0-0/, 'O-O').replace(/e\.p\.$/, '');
    const child = g.play(node, tok);
    if (!child) throw new Error(`Illegal or unreadable move "${tok}" after ${node.san ? (Math.floor(node.parent.ply / 2) + 1) + (node.parent.ply % 2 ? '...' : '.') + node.san : 'the start'}`);
    node = child;
    if (suffix && SUFFIX[suffix]) node.nags.push(SUFFIX[suffix]);
  }
  return g;
}

/* ---------------- writing ---------------- */
export function toPgn(g) {
  const h = { ...g.headers };
  ROSTER.forEach(k => { if (!h[k]) h[k] = k === 'Result' ? '*' : '?'; });
  if (g.root.fen !== START) { h.SetUp = '1'; h.FEN = g.root.fen; }
  const keys = [...ROSTER, ...Object.keys(h).filter(k => !ROSTER.includes(k))];
  const head = keys.map(k => `[${k} "${String(h[k]).replace(/(["\\])/g, '\\$1')}"]`).join('\n');
  const out = [];
  if (g.root.comment) out.push(`{${g.root.comment}}`);
  const mv = (n, force) => (isWhiteMove(n) ? moveNo(n) + '. ' : force ? moveNo(n) + '... ' : '') + n.san;
  const extras = n => { n.nags.forEach(x => out.push('$' + x)); if (n.comment) out.push(`{${n.comment.replace(/}/g, ')')}}`); };
  const walk = (parent, force) => {
    const [main, ...vars] = parent.children; if (!main) return;
    out.push(mv(main, force)); extras(main);
    for (const v of vars) { out.push('(' + mv(v, true)); extras(v); walk(v, !!v.comment); out[out.length - 1] += ')'; }
    walk(main, vars.length > 0 || !!main.comment);
  };
  walk(g.root, true);
  out.push(h.Result);
  // wrap at 80
  const lines = []; let line = '';
  for (const t of out) {
    const sep = line ? ' ' : '';
    if ((line + sep + t).length > 80 && line) { lines.push(line); line = t; } else line += sep + t;
  }
  if (line) lines.push(line);
  return head + '\n\n' + lines.join('\n') + '\n';
}

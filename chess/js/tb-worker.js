/*
TOOL: Chess Studio – endgame trainer worker
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – loads precomputed 4-piece tables (tb/*.bin.gz) or builds tables on the fly; answers start-position and move-evaluation requests
*/
import { getTable, loadTable, hasTable, keyOf, probe } from './tb.js';
import { Chess } from './chess.js';

const PRE = ['RRv', 'QRv', 'BBv', 'BNv', 'QvR'];
const post = (id, data) => self.postMessage({ id, ...data });

function subKeys(key) {
  const [w, b] = key.split('v'); const out = new Set();
  if (b) for (let i = 0; i < w.length; i++) { const w2 = w.slice(0, i) + w.slice(i + 1); if (w2) out.add(keyOf([...w2], [...b])); }
  for (let i = 0; i < b.length; i++) { const b2 = b.slice(0, i) + b.slice(i + 1); out.add(keyOf([...w], [...b2])); }
  return [...out];
}

async function prepare(key, id) {
  for (const k of subKeys(key)) await prepare(k, id);
  if (hasTable(key)) return getTable(key);
  if (PRE.includes(key) && typeof DecompressionStream !== 'undefined') {
    try {
      post(id, { type: 'progress', text: 'Downloading the ' + key + ' table…', p: 0.05 });
      const res = await fetch(new URL('../tb/' + key + '.bin.gz', import.meta.url));
      if (!res.ok) throw new Error(res.status);
      const ab = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      const all = new Uint8Array(ab), half = all.length / 2;
      return loadTable(key, all.subarray(0, half), all.subarray(half));
    } catch (e) { /* fall back to building */ }
  }
  return getTable(key, p => post(id, { type: 'progress', text: 'Working out every position of ' + key + '…', p }));
}

function piecesOf(fen) {
  const out = []; const rows = fen.split(' ')[0].split('/');
  rows.forEach((row, r) => { let f = 0; for (const ch of row) { if (/\d/.test(ch)) { f += +ch; continue; }
    out.push({ t: ch.toUpperCase(), c: ch === ch.toUpperCase() ? 'w' : 'b', s: (7 - r) * 8 + f }); f++; } });
  return out;
}
const FILES = 'abcdefgh';
function toFen(pieces) {
  const b = Array.from({ length: 8 }, () => Array(8).fill(''));
  for (const p of pieces) b[7 - (p.s >> 3)][p.s & 7] = p.c === 'w' ? p.t : p.t.toLowerCase();
  return b.map(r => { let s = '', e = 0; for (const x of r) { if (!x) e++; else { if (e) s += e; e = 0; s += x; } } return s + (e || ''); }).join('/') + ' w - - 0 1';
}
const val = fen => probe(piecesOf(fen), fen.split(' ')[1]);

self.onmessage = async ev => {
  const { id, type } = ev.data;
  try {
    if (type === 'prepare') {
      const T = await prepare(ev.data.key, id);
      post(id, { type: 'done', max: Math.ceil(T.maxPly / 2), wins: T.wins });
    } else if (type === 'start') {
      const T = await prepare(ev.data.key, id);
      const s = T.sample(ev.data.lo, ev.data.hi);
      post(id, { type: 'done', fen: s ? toFen(s.pieces) : null, moves: s && s.moves });
    } else if (type === 'eval') {
      const fen = ev.data.fen, c = new Chess(fen);
      const root = val(fen);
      const moves = c.moves({ verbose: true }).map(m => {
        const d = new Chess(fen); d.move(m);
        let v = d.isCheckmate() ? 1 : d.isStalemate() || d.isInsufficientMaterial() ? 0 : val(d.fen());
        return { uci: m.from + m.to + (m.promotion || ''), san: m.san, from: m.from, to: m.to, v };
      });
      post(id, { type: 'done', root, moves });
    }
  } catch (e) { post(id, { type: 'error', text: String(e && e.message || e) }); }
};

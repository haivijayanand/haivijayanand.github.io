/*
TOOL: Chess Studio – endgame tablebase builder (distance to mate)
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – retrograde analysis for pawnless endings up to 4 pieces (White attacks), 8-fold symmetry, captures into smaller tables; exact distance to mate for every position
*/
// White is always the side trying to mate. Values are stored as (plies to mate + 1); 0 = no forced mate; 255 = illegal.
const TYPES = 'QRBN';
const KM = [], NM = [], RAYS = [];
const DIRS = { Q: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]], R: [[1, 0], [-1, 0], [0, 1], [0, -1]], B: [[1, 1], [1, -1], [-1, 1], [-1, -1]] };
const DIR8 = DIRS.Q;
for (let s = 0; s < 64; s++) {
  const f = s & 7, r = s >> 3; KM[s] = []; NM[s] = []; RAYS[s] = [];
  for (const [df, dr] of DIR8) { const F = f + df, R = r + dr; if (F >= 0 && F < 8 && R >= 0 && R < 8) KM[s].push(R * 8 + F); }
  for (const [df, dr] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) { const F = f + df, R = r + dr; if (F >= 0 && F < 8 && R >= 0 && R < 8) NM[s].push(R * 8 + F); }
  DIR8.forEach(([df, dr], d) => { const ray = []; let F = f + df, R = r + dr; while (F >= 0 && F < 8 && R >= 0 && R < 8) { ray.push(R * 8 + F); F += df; R += dr; } RAYS[s][d] = ray; });
}
const DIRIDX = { Q: [0, 1, 2, 3, 4, 5, 6, 7], R: [0, 1, 2, 3], B: [4, 5, 6, 7] };
// symmetry: 8 transforms, choose the one that puts the white king in the a1–d1–d4 triangle
const TF = [];
for (let t = 0; t < 8; t++) {
  TF[t] = new Uint8Array(64);
  for (let s = 0; s < 64; s++) {
    let f = s & 7, r = s >> 3;
    if (t & 1) f = 7 - f; if (t & 2) r = 7 - r; if (t & 4) { const x = f; f = r; r = x; }
    TF[t][s] = r * 8 + f;
  }
}
const TRI = new Int8Array(64).fill(-1), TRISQ = [];
for (let s = 0; s < 64; s++) { const f = s & 7, r = s >> 3; if (f <= 3 && r <= f) { TRI[s] = TRISQ.length; TRISQ.push(s); } }
const CANON = new Uint8Array(64);
for (let s = 0; s < 64; s++) for (let t = 0; t < 8; t++) if (TRI[TF[t][s]] >= 0) { CANON[s] = t; break; }

export function keyOf(white, black) {
  const srt = a => [...a].sort((x, y) => TYPES.indexOf(x) - TYPES.indexOf(y)).join('');
  return srt(white) + 'v' + srt(black);
}

const tables = new Map();
export function hasTable(key) { return tables.has(key); }
/** register a precomputed table (W and B arrays, as written by build) */
export function loadTable(key, W, B) { tables.set(key, new Table(key, null, { W, B })); return tables.get(key); }
export function getTable(key, progress) {
  if (!tables.has(key)) tables.set(key, new Table(key, progress));
  return tables.get(key);
}

/** probe a position: pieces = [{t:'K'|'Q'..., c:'w'|'b', s:0..63}], stm 'w'|'b' → stored value (D+1, 0 = no win, 255 illegal) */
export function probe(pieces, stm, progress) {
  const w = pieces.filter(p => p.c === 'w' && p.t !== 'K'), b = pieces.filter(p => p.c === 'b' && p.t !== 'K');
  if (!w.length) return 0;
  if (w.length + b.length > 2) return 0;
  const key = keyOf(w.map(p => p.t), b.map(p => p.t));
  const T = getTable(key, progress);
  const sq = [pieces.find(p => p.c === 'w' && p.t === 'K').s];
  for (const t of T.wt) { const i = w.findIndex(p => p.t === t); sq.push(w[i].s); w.splice(i, 1); }
  sq.push(pieces.find(p => p.c === 'b' && p.t === 'K').s);
  for (const t of T.bt) { const i = b.findIndex(p => p.t === t); sq.push(b[i].s); b.splice(i, 1); }
  return (stm === 'w' ? T.W : T.B)[T.index(sq)];
}

class Table {
  constructor(key, progress, data) {
    const [w, b] = key.split('v');
    this.key = key; this.wt = [...w]; this.bt = [...b];
    this.types = ['K', ...this.wt, 'K', ...this.bt];
    this.color = ['w', ...this.wt.map(() => 'w'), 'b', ...this.bt.map(() => 'b')];
    this.n = this.types.length; this.bk = 1 + this.wt.length;
    this.size = 10 * 64 ** (this.n - 1);
    if (data) { this.W = data.W; this.B = data.B; this.stats(); } else this.build(progress);
  }
  stats() {
    let max = 0, wins = 0;
    for (let i = 0; i < this.size; i++) { const v = this.W[i]; if (v && v < 255) { wins++; if (v > max) max = v; } }
    this.maxPly = max - 1; this.wins = wins;
  }
  index(sq) {
    let t = CANON[sq[0]];
    const k = TF[t][sq[0]];
    if ((k & 7) === (k >> 3)) {                 // king on the a1–h8 diagonal: also try the mirror and keep the smaller
      const u = t ^ 4;
      for (let i = 1; i < this.n; i++) { const a = TF[t][sq[i]], b = TF[u][sq[i]]; if (a !== b) { if (b < a) t = u; break; } }
    }
    let idx = TRI[TF[t][sq[0]]];
    for (let i = 1; i < this.n; i++) idx = idx * 64 + TF[t][sq[i]];
    return idx;
  }
  decode(idx, out) {
    for (let i = this.n - 1; i >= 1; i--) { out[i] = idx & 63; idx = Math.floor(idx / 64); }
    out[0] = TRISQ[idx];
  }
  /* --- move helpers on a square array p (piece i at p[i]; -1 = captured) --- */
  occ(p, s) { for (let i = 0; i < this.n; i++) if (p[i] === s) return i; return -1; }
  targets(p, i, out) {          // squares piece i can move to (empty or enemy-occupied), ignoring own-king safety
    out.length = 0; const t = this.types[i], s = p[i];
    if (t === 'K' || t === 'N') { for (const x of (t === 'K' ? KM : NM)[s]) out.push(x); return out; }
    for (const d of DIRIDX[t]) for (const x of RAYS[s][d]) { out.push(x); if (this.occ(p, x) >= 0) break; }
    return out;
  }
  attacked(p, sq, by) {         // is square sq attacked by colour `by`
    for (let i = 0; i < this.n; i++) {
      if (this.color[i] !== by || p[i] < 0) continue;
      const t = this.types[i], s = p[i];
      if (t === 'K') { if (KM[s].includes(sq)) return true; continue; }
      if (t === 'N') { if (NM[s].includes(sq)) return true; continue; }
      for (const d of DIRIDX[t]) for (const x of RAYS[s][d]) { if (x === sq) return true; if (this.occ(p, x) >= 0) break; }
    }
    return false;
  }
  valid(p) {
    for (let i = 0; i < this.n; i++) for (let j = i + 1; j < this.n; j++) if (p[i] === p[j]) return false;
    return !KM[p[0]].includes(p[this.bk]);
  }
  /** sub-table value after a capture of piece j (its square taken by mover), returned for the side to move after */
  capProbe(p, j, stmAfter) {
    const pieces = [];
    for (let i = 0; i < this.n; i++) if (i !== j) pieces.push({ t: this.types[i], c: this.color[i], s: p[i] });
    return probe(pieces, stmAfter);
  }

  build(progress) {
    const N = this.size, n = this.n, W = new Uint8Array(N), B = new Uint8Array(N), cnt = new Uint8Array(N), cap = new Uint8Array(N);
    this.W = W; this.B = B;
    const buckets = []; const push = (L, v) => (buckets[L] ||= []).push(v);
    const p = new Array(n).fill(0), q = new Array(n), tg = [];
    const wIdx = [], bIdx = [];
    for (let i = 0; i < n; i++) (this.color[i] === 'w' ? wIdx : bIdx).push(i);
    let lastTick = 0;
    for (let idx = 0; idx < N; idx++) {
      if (progress && idx - lastTick > 200000) { lastTick = idx; progress(0.6 * idx / N); }
      this.decode(idx, p);
      if (!this.valid(p) || this.index(p) !== idx) { W[idx] = B[idx] = 255; continue; }
      // ---- white to move ----
      if (this.attacked(p, p[this.bk], 'w')) W[idx] = 255;
      else {
        let best = 0;
        for (const i of wIdx) {
          this.targets(p, i, tg);
          for (const to of tg) {
            const j = this.occ(p, to);
            if (j < 0 || this.color[j] === 'w' || j === this.bk) continue;
            for (let k = 0; k < n; k++) q[k] = p[k]; q[i] = to; q[j] = -1;
            if (this.attacked(q, q[0], 'b')) continue;
            const v = this.capProbe(q, j, 'b');            // black to move after the capture: D+1 if black is lost
            if (v > 0 && v < 255 && (!best || v < best)) best = v;
          }
        }
        if (best) push(best, idx * 4);                    // white mates in `best` plies via a capture
      }
      // ---- black to move ----
      if (this.attacked(p, p[0], 'b')) { B[idx] = 255; continue; }
      let legal = 0, capMax = 0, escape = false; const succ = new Set();
      for (const i of bIdx) {
        this.targets(p, i, tg);
        for (const to of tg) {
          const j = this.occ(p, to);
          if (j >= 0 && (this.color[j] === 'b' || j === 0)) continue;
          for (let k = 0; k < n; k++) q[k] = p[k]; q[i] = to; if (j >= 0) q[j] = -1;
          if (this.attacked(q, q[this.bk], 'w')) continue;
          legal++;
          if (j < 0) { succ.add(this.index(q)); continue; }
          const v = this.capProbe(q, j, 'w');              // white to move after black's capture
          if (v > 0 && v < 255) capMax = Math.max(capMax, v); else escape = true;
        }
      }
      if (!legal) {
        if (this.attacked(p, p[this.bk], 'w')) push(0, idx * 4 + 2);   // checkmate
        else cnt[idx] = 254;                                             // stalemate
      } else if (escape) cnt[idx] = 254;
      else { const quiet = succ.size; cnt[idx] = quiet; cap[idx] = capMax; if (!quiet) push(capMax, idx * 4 + 2); }
    }
    // ---- retrograde propagation, ply by ply ----
    for (let L = 0; L < buckets.length; L++) {
      const bk = buckets[L]; if (!bk) continue;
      if (progress) progress(0.6 + 0.4 * Math.min(1, L / 70));
      for (let e = 0; e < bk.length; e++) {
        const v = bk[e], idx = Math.floor(v / 4), kind = v & 3;
        if (kind === 0 || kind === 1) {                   // white to move, mate in L plies
          if (kind === 0) { if (W[idx]) continue; W[idx] = L + 1; }
          this.decode(idx, p);
          const preds = new Set();
          for (const i of bIdx) {                         // black un-moves → black-to-move predecessors
            this.targets(p, i, tg);
            for (const fr of tg) {
              if (this.occ(p, fr) >= 0) continue;
              for (let k = 0; k < n; k++) q[k] = p[k]; q[i] = fr;
              if (i === this.bk && KM[q[0]].includes(fr)) continue;
              if (this.attacked(q, q[0], 'b')) continue;   // white king may not be in check with black to move
              preds.add(this.index(q));
            }
          }
          for (const Q of preds) {                        // each distinct predecessor loses one escape
            if (B[Q] || cnt[Q] >= 254) continue;
            if (--cnt[Q] === 0) { const D = Math.max(L + 1, cap[Q]); push(D, Q * 4 + 2); }
          }
        } else {                                          // black to move, lost in L plies
          if (B[idx]) continue; B[idx] = L + 1;
          this.decode(idx, p);
          for (const i of wIdx) {                         // white un-moves → white-to-move predecessors
            this.targets(p, i, tg);
            for (const fr of tg) {
              if (this.occ(p, fr) >= 0) continue;
              for (let k = 0; k < n; k++) q[k] = p[k]; q[i] = fr;
              if (i === 0 && KM[fr].includes(q[this.bk])) continue;
              if (this.attacked(q, q[this.bk], 'w')) continue;
              const P = this.index(q);
              if (W[P]) continue;
              W[P] = L + 2; push(L + 1, P * 4 + 1);
            }
          }
        }
      }
      buckets[L] = null;
    }
    this.stats();
    if (progress) progress(1);
  }

  /** random white-to-move position whose mate distance (in moves) lies in [lo, hi] */
  sample(lo, hi, rnd = Math.random) {
    const p = new Array(this.n);
    for (let tries = 0; tries < 3e6; tries++) {
      const idx = Math.floor(rnd() * this.size), v = this.W[idx];
      if (!v || v === 255) continue;
      const moves = Math.ceil((v - 1) / 2);
      if (moves < lo || moves > hi) continue;
      this.decode(idx, p);
      if (this.wt.join('') === 'BB' && ((p[1] & 7) + (p[1] >> 3)) % 2 === ((p[2] & 7) + (p[2] >> 3)) % 2) continue;
      if (this.attacked(p, p[this.bk], 'w')) continue;      // do not start in check
      const t = Math.floor(rnd() * 8);                     // random symmetry so the king is not always in one corner
      return { pieces: p.map((s, i) => ({ t: this.types[i], c: this.color[i], s: TF[t][s] })), moves };
    }
    return null;
  }
}

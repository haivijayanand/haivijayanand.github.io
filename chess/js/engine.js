/*
TOOL: Chess Studio – Stockfish engine wrapper
FAMILY: chess
VERSION: 1.0.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: Initial – Web Worker wrapper for Stockfish 19 lite single-threaded WASM; cancellable searches, MultiPV, white-POV scores
*/
const ENGINE_URL = new URL('../engine/stockfish-19-lite-single.js', import.meta.url).href;

export class Engine {
  constructor() {
    this.listeners = new Set();
    this.token = 0; this.searching = false; this.idle = Promise.resolve();
    this.w = new Worker(ENGINE_URL);
    this.w.onmessage = e => { const l = String(e.data); for (const f of [...this.listeners]) f(l); };
    this.ready = this._init();
  }
  send(c) { this.w.postMessage(c); }
  waitFor(re) {
    return new Promise(res => { const f = l => { if (re.test(l)) { this.listeners.delete(f); res(l); } }; this.listeners.add(f); });
  }
  async _init() {
    this.send('uci'); await this.waitFor(/^uciok/);
    this.send('setoption name Hash value 32');
    this.send('isready'); await this.waitFor(/^readyok/);
    return true;
  }
  async option(name, value) {
    await this.ready; if (this.searching) await this.halt();
    this.send(`setoption name ${name} value ${value}`);
  }
  async newGame() { await this.ready; if (this.searching) await this.halt(); this.send('ucinewgame'); this.send('isready'); await this.waitFor(/^readyok/); }
  async halt() { this.token++; if (this.searching) { this.send('stop'); await this.idle; } }

  /** search(fen, 'depth 18' | 'movetime 800', {multipv, onInfo}) → {best, lines} | null when superseded */
  async search(fen, go, { multipv = 1, onInfo } = {}) {
    const token = ++this.token;
    await this.ready;
    if (this.searching) { this.send('stop'); await this.idle; }
    if (token !== this.token) return null;
    this.searching = true;
    let doneIdle; this.idle = new Promise(r => (doneIdle = r));
    const black = fen.split(' ')[1] === 'b';
    const lines = [];
    this.send(`setoption name MultiPV value ${multipv}`);
    this.send('position fen ' + fen);
    this.send('go ' + go);
    return new Promise(res => {
      const f = l => {
        if (l.startsWith('info ') && l.includes(' pv ') && !/bound/.test(l)) {
          const info = parseInfo(l, black);
          if (info) { lines[info.multipv - 1] = info; if (token === this.token && onInfo) onInfo(lines.filter(Boolean), info); }
        } else if (l.startsWith('bestmove')) {
          this.listeners.delete(f); this.searching = false; doneIdle();
          const best = l.split(' ')[1];
          res(token === this.token ? { best: best === '(none)' ? null : best, lines: lines.filter(Boolean) } : null);
        }
      };
      this.listeners.add(f);
    });
  }
}

function parseInfo(l, black) {
  const t = l.split(' ');
  const g = k => { const i = t.indexOf(k); return i >= 0 ? t[i + 1] : null; };
  const depth = +g('depth'), multipv = +(g('multipv') || 1);
  const si = t.indexOf('score'); if (si < 0) return null;
  let cp = null, mate = null;
  if (t[si + 1] === 'cp') cp = +t[si + 2]; else if (t[si + 1] === 'mate') mate = +t[si + 2];
  if (black) { if (cp !== null) cp = -cp; if (mate !== null) mate = -mate; }
  const pv = t.slice(t.indexOf('pv') + 1);
  return { depth, multipv, cp, mate, pv, nodes: +(g('nodes') || 0) };
}

/** White's winning chance in % (Lichess logistic curve) */
export function winPct(ev) {
  if (!ev) return 50;
  if (ev.mate !== null && ev.mate !== undefined) return ev.mate > 0 ? 100 : ev.mate < 0 ? 0 : (ev.matedSide === 'w' ? 0 : 100);
  const cp = Math.max(-1500, Math.min(1500, ev.cp));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
}
export function fmtEval(ev) {
  if (!ev) return '–';
  if (ev.mate !== null && ev.mate !== undefined) return ev.mate === 0 ? '#' : (ev.mate > 0 ? '+M' : '−M') + Math.abs(ev.mate);
  const v = ev.cp / 100; return (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
}

let shared = {};
/** lazily created engines, one per job so they never fight: live analysis, review, opponent */
export function engine(name) { return shared[name] || (shared[name] = new Engine()); }

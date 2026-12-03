/*
TOOL: Chess Studio – app shell (router, theme, full screen, keys)
FAMILY: chess
VERSION: 1.2.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: 1.2.0 – Openings view (#openings) and chess:load hand-off to the analyser; 1.1.0 – theme follows the site-wide choice (SiteTheme) when the page runs on the site; 1.0.0 – Initial – hash routes #analyse #play and roadmap views; theme and full-screen toggles; shared keyboard handling
*/
import { Analyser } from './analyse.js';
import { Player } from './play.js';
import { Openings } from './openings.js';

const $ = id => document.getElementById(id);
const views = { analyse: $('v-analyse'), play: $('v-play'), openings: $('v-openings'), road: $('v-road') };
let analyser = null, player = null, openings = null, current = null;

const ROAD = {
  endgames: {
    title: 'Endgame mates – in the fewest moves', phase: 'Phase 3',
    lead: 'Pick a set of pieces against a set of pieces and deliver mate against a perfect defender. The trainer knows the exact distance to mate from every position, so after each move it tells you whether you kept to the shortest route or lost time – and by how many moves.',
    cards: [
      ['Basic mates', ['King + Queen vs King (at most 10 moves)', 'King + Rook vs King (at most 16 moves)', 'King + two Rooks vs King – the ladder mate']],
      ['Minor-piece mates', ['King + two Bishops vs King', 'King + Bishop + Knight vs King – the hardest basic mate, W-manoeuvre', 'Why two Knights cannot force mate']],
      ['Material against material', ['Queen vs Rook', 'Queen vs pawn on the 7th rank', 'Your own choice: build any small material set and train it']],
      ['How the scoring works', ['Exact distance-to-mate computed in the browser for each set', 'Every move marked: optimal / one move lost / wrong idea', 'Final score: your moves against the minimum']]
    ]
  },
  puzzles: {
    title: 'Puzzles', phase: 'Phase 3',
    lead: 'Positions taken from real games in the public-domain Lichess puzzle database, graded by rating, plus turning points from the Legends.',
    cards: [
      ['Mate in 1', ['Find the single mating move', 'Rating bands from beginner to strong club player']],
      ['Mate in 2', ['Play the first move; Stockfish answers with the best defence; then mate', 'Teaches you to check every defence']],
      ['Best move', ['Win material, a tactical blow, or the only move that holds', 'Hint, solution, and “analyse this position”']],
      ['Legends puzzles', ['“Morphy to move – what did he play?”', 'Links straight to the annotated game']]
    ]
  },
  legends: {
    title: 'Legends of the game', phase: 'Phase 4',
    lead: 'Eleven great players, from Morphy to Carlsen. We start with a few games each, annotated in depth at the turning points – plans, sacrifices, mistakes, and the idea to take away – and add more famous games over time. Every note is checked with Stockfish.',
    cards: [
      ['Romantic and classical', ['Paul Morphy', 'Emanuel Lasker', 'José Raúl Capablanca', 'Alexander Alekhine']],
      ['The Soviet school', ['Mikhail Botvinnik', 'Anatoly Karpov', 'Garry Kasparov']],
      ['Modern era', ['Bobby Fischer', 'Viswanathan Anand', 'Vladimir Kramnik', 'Magnus Carlsen']],
      ['Each game page', ['Player card: era, style, title years', 'Deep notes in the scoresheet; engine on demand', 'Open any position in the analyser']]
    ]
  }
};

function route() {
  let v = (location.hash || '#analyse').slice(1);
  if (!['analyse', 'play', 'openings', ...Object.keys(ROAD)].includes(v)) v = 'analyse';
  document.querySelectorAll('nav.tabs a').forEach(a => a.classList.toggle('on', a.dataset.v === v));
  Object.values(views).forEach(el => (el.hidden = true));
  [analyser, player, openings].forEach(x => x && x.hide());
  if (v === 'analyse') { views.analyse.hidden = false; analyser ||= new Analyser(); analyser.show(); }
  else if (v === 'play') { views.play.hidden = false; player ||= new Player(); player.show(); }
  else if (v === 'openings') { views.openings.hidden = false; openings ||= new Openings(); openings.show(); }
  else { views.road.hidden = false; renderRoad(ROAD[v]); }
  current = v;
}

function renderRoad(r) {
  $('rTitle').textContent = r.title + ' — ' + r.phase;
  $('rLead').textContent = r.lead;
  $('rGrid').innerHTML = r.cards.map(([h, items]) =>
    `<div class="card"><h3>${h}</h3><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`).join('');
}

/* theme + full screen */
const themeNow = () => (window.SiteTheme && SiteTheme.get()) || document.documentElement.dataset.theme || 'light';
const paintTheme = () => { $('themeTxt').textContent = themeNow() === 'dark' ? 'Light' : 'Dark'; };
$('themeBtn').onclick = () => {
  if (window.SiteTheme) SiteTheme.toggle();
  else document.documentElement.dataset.theme = themeNow() === 'dark' ? 'light' : 'dark';
  paintTheme();
};
window.addEventListener('site-theme', paintTheme);
paintTheme();
$('fsBtn').onclick = async () => {
  try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen(); } catch (e) { }
};

/* keyboard */
document.addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,select') || e.ctrlKey || e.metaKey || e.altKey) return;
  const target = { analyse: analyser, play: player, openings }[current] || null;
  if (target && target.key(e)) e.preventDefault();
});

/* cross-view hand-offs */
window.addEventListener('chess:load', ev => { location.hash = '#analyse'; route(); analyser.loadText(ev.detail.pgn); });
window.addEventListener('chess:review', ev => { location.hash = '#analyse'; route(); analyser.loadText(ev.detail.pgn, { review: true }); });
window.addEventListener('chess:playfrom', ev => {
  location.hash = '#play';
  route();
  player.newGame({ fen: ev.detail.fen });
});

window.addEventListener('hashchange', route);
route();

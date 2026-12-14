/*
TOOL: Chess Studio – app shell (router, theme, full screen, keys)
FAMILY: chess
VERSION: 1.4.0
DATE: 2026-12-03
CHAT: Chess section for GitHub – board, analyser, play vs computer
CHANGES: 1.4.0 – Legends view (#legends); roadmap tabs retired; 1.3.0 – Endgame mates (#endgames) and Puzzles (#puzzles) views; 1.2.0 – Openings view (#openings) and chess:load hand-off to the analyser; 1.1.0 – theme follows the site-wide choice (SiteTheme) when the page runs on the site; 1.0.0 – Initial – hash routes #analyse #play and roadmap views; theme and full-screen toggles; shared keyboard handling
*/
import { Analyser } from './analyse.js';
import { Player } from './play.js';
import { Openings } from './openings.js';
import { Endgames } from './endgames.js';
import { Puzzles } from './puzzles.js';
import { Legends } from './legends.js';

const $ = id => document.getElementById(id);
const views = { analyse: $('v-analyse'), play: $('v-play'), openings: $('v-openings'), endgames: $('v-endgames'), puzzles: $('v-puzzles'), legends: $('v-legends'), road: $('v-road') };
let analyser = null, player = null, openings = null, endgames = null, puzzles = null, legends = null, current = null;

const ROAD = {
};

function route() {
  let v = (location.hash || '#analyse').slice(1);
  if (!['analyse', 'play', 'openings', 'endgames', 'puzzles', 'legends', ...Object.keys(ROAD)].includes(v)) v = 'analyse';
  document.querySelectorAll('nav.tabs a').forEach(a => a.classList.toggle('on', a.dataset.v === v));
  Object.values(views).forEach(el => (el.hidden = true));
  [analyser, player, openings, endgames, puzzles, legends].forEach(x => x && x.hide());
  if (v === 'analyse') { views.analyse.hidden = false; analyser ||= new Analyser(); analyser.show(); }
  else if (v === 'play') { views.play.hidden = false; player ||= new Player(); player.show(); }
  else if (v === 'openings') { views.openings.hidden = false; openings ||= new Openings(); openings.show(); }
  else if (v === 'endgames') { views.endgames.hidden = false; endgames ||= new Endgames(); endgames.show(); }
  else if (v === 'puzzles') { views.puzzles.hidden = false; puzzles ||= new Puzzles(); puzzles.show(); }
  else if (v === 'legends') { views.legends.hidden = false; legends ||= new Legends(); legends.show(); }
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
  const target = { analyse: analyser, play: player, openings, endgames, puzzles, legends }[current] || null;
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

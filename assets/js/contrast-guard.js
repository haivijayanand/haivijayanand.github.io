/*
TOOL:    assets/js/contrast-guard.js — keeps every line of text on haivijayanand.github.io readable against its background
FAMILY:  SITE
VERSION: 1.1.0
DATE:    2026-12-16
CHAT:    In dark mode also, make the font colour contrast to the background. Apply all over GitHub pages.
CHANGES: 1.1.0 - re-checks a button, tab or card when its own state changes (class, aria-pressed / selected / checked / current,
                 disabled); before, a text colour fixed at load stayed on after the background changed, so "Mark Day as
                 complete" and selected lab buttons became almost unreadable after a click
         1.0.0 - first release: checks the colour of every piece of text against the background it really sits on
                 (layers composited) and, where the contrast is below 7 : 1 (WCAG AAA), moves that text toward white on
                 dark backgrounds or toward black on light ones, keeping its hue; re-checks when the theme changes
                 (html / body class, data-theme, data-bs-theme, data-mode) and when the page draws new content;
                 opt out with <meta name="contrast-guard" content="off"> or data-cg-off on an element
STATUS:  working

Loaded by assets/js/site-theme.js and assets/js/site-progress.js, so nearly every page gets it with no change of its own.
A page can also add it directly:   <script src="/assets/js/contrast-guard.js" defer></script>
*/
(function () {
  "use strict";
  if (window.ContrastGuard) return;
  var m = document.querySelector('meta[name="contrast-guard"]');
  if (m && /off/i.test(m.content)) return;

  var TARGET = 7;                                   // WCAG AAA for normal text
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, CANVAS: 1, IMG: 1, VIDEO: 1, IFRAME: 1, OBJECT: 1, EMBED: 1, HTML: 1, HEAD: 1, META: 1, LINK: 1, TITLE: 1, BR: 1, HR: 1 };
  var FIELDS = { INPUT: 1, TEXTAREA: 1, SELECT: 1 };
  var orig = new Map();                             // element -> its own inline colour before we touched it
  var seen = new WeakSet();
  var bgCache = null;

  /* ---------- colour maths ---------- */
  function parse(c) {
    var x = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?/.exec(c || "");
    if (!x) return null;
    var a = x[4] === undefined ? 1 : (x[4].indexOf("%") > 0 ? parseFloat(x[4]) / 100 : +x[4]);
    return [+x[1], +x[2], +x[3], a];
  }
  function over(top, under) {                       // top (with alpha) painted over an opaque colour
    var a = top[3];
    return [top[0] * a + under[0] * (1 - a), top[1] * a + under[1] * (1 - a), top[2] * a + under[2] * (1 - a), 1];
  }
  function lum(c) {
    function ch(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * ch(c[0]) + 0.7152 * ch(c[1]) + 0.0722 * ch(c[2]);
  }
  function ratio(a, b) {
    var x = lum(a), y = lum(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }

  /* the solid colour behind an element, or null when a picture / gradient is behind it (then we leave it alone) */
  function bgOf(el) {
    var layers = [], e = el;
    while (e && e.nodeType === 1) {
      if (bgCache.has(e)) { var hit = bgCache.get(e); if (hit === null) return null; return flatten(layers, hit); }
      var cs = getComputedStyle(e);
      var bi = cs.backgroundImage;
      if (bi && bi !== "none") {
        var g = gradient(bi);
        if (!g) { remember(el, e, null); return null; }  // a picture behind the text: leave it alone
        layers.push(g);
        if (g[3] >= 0.999) { var rg = flatten(layers.slice(0, -1), g); bgCache.set(el, rg); return rg; }
      }
      var c = parse(cs.backgroundColor);
      if (c && c[3] > 0) {
        layers.push(c);
        if (c[3] >= 0.999) { var r = flatten(layers.slice(0, -1), [c[0], c[1], c[2], 1]); bgCache.set(el, r); return r; }
      }
      e = e.parentElement;
    }
    var res = flatten(layers, [255, 255, 255, 1]);  // browser canvas default
    bgCache.set(el, res);
    return res;
  }
  /* a gradient (no url) counts as the average of its colour stops */
  function gradient(bi) {
    if (/url\(/i.test(bi)) return null;
    var stops = bi.match(/rgba?\([^)]*\)/g);
    if (!stops) return null;
    var s = [0, 0, 0, 0], n = 0;
    stops.forEach(function (t) { var c = parse(t); if (c) { s[0] += c[0]; s[1] += c[1]; s[2] += c[2]; s[3] += c[3]; n++; } });
    return n ? [s[0] / n, s[1] / n, s[2] / n, s[3] / n] : null;
  }
  function remember(el, at, v) { bgCache.set(at, v); bgCache.set(el, v); }
  function flatten(layers, base) {
    var c = base;
    for (var i = layers.length - 1; i >= 0; i--) c = over(layers[i], c);
    return c;
  }

  function hasText(el) {
    if (FIELDS[el.tagName]) return true;
    for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && /\S/.test(n.nodeValue)) return true;
    return false;
  }

  function check(el) {
    if (seen.has(el)) return;
    seen.add(el);
    if (SKIP[el.tagName] || !hasText(el)) return;
    if (el.closest("svg,[data-cg-off]")) return;
    var cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return;
    var fill = parse(cs.webkitTextFillColor);
    if (fill && fill[3] === 0) return;              // gradient-clipped text
    var fg = parse(cs.color);
    if (!fg || fg[3] === 0) return;
    var bg = bgOf(el);
    if (!bg) return;
    var f = fg[3] < 1 ? over(fg, bg) : fg;
    if (ratio(f, bg) >= TARGET) return;
    var to = ratio([255, 255, 255], bg) >= ratio([0, 0, 0], bg) ? [255, 255, 255] : [0, 0, 0];
    var best = to;
    for (var t = 0.05; t <= 1.0001; t += 0.05) {
      var c = [f[0] + (to[0] - f[0]) * t, f[1] + (to[1] - f[1]) * t, f[2] + (to[2] - f[2]) * t];
      if (ratio(c, bg) >= TARGET) { best = c; break; }
    }
    if (!orig.has(el)) orig.set(el, [el.style.getPropertyValue("color"), el.style.getPropertyPriority("color")]);
    el.style.setProperty("color", "rgb(" + Math.round(best[0]) + "," + Math.round(best[1]) + "," + Math.round(best[2]) + ")", "important");
    el.setAttribute("data-cg", "");
  }

  /* ---------- scanning, in slices so long pages stay smooth ---------- */
  var queue = [], running = false;
  function scan(root) {
    if (!root || root.nodeType !== 1) return;
    queue.push(root);
    if (!running) { running = true; requestAnimationFrame(work); }
  }
  function work() {
    bgCache = new Map();
    var budget = 600, start = Date.now();
    while (queue.length && budget > 0) {
      var r = queue.shift();
      check(r);
      var all = r.getElementsByTagName("*");
      for (var i = 0; i < all.length; i++) check(all[i]);
      budget -= all.length + 1;
      if (Date.now() - start > 40) break;
    }
    bgCache = null;
    if (queue.length) requestAnimationFrame(work); else running = false;
  }

  function reset() {
    orig.forEach(function (v, el) {
      if (v[0]) el.style.setProperty("color", v[0], v[1]); else el.style.removeProperty("color");
      el.removeAttribute("data-cg");
    });
    orig.clear();
    seen = new WeakSet();
    queue = [];
  }

  /* an element changed state (selected, done, disabled): drop our colour from it and what is inside, then judge it again */
  function recheck(roots) {
    var keep = bgCache; bgCache = new Map();
    var all = new Set();
    roots.forEach(function (r) {
      if (!r.isConnected) return;
      all.add(r);
      var d = r.getElementsByTagName("*");
      for (var i = 0; i < d.length; i++) all.add(d[i]);
    });
    all.forEach(function (el) {
      var v = orig.get(el);
      if (v) {
        if (v[0]) el.style.setProperty("color", v[0], v[1]); else el.style.removeProperty("color");
        el.removeAttribute("data-cg"); orig.delete(el);
      }
      seen.delete(el);
    });
    all.forEach(check);
    bgCache = keep;
  }
  var changed = new Set(), tState = null;

  var tFull = null, tAdd = null, added = [];
  function full(delay) {                            // after a theme change: wait for colour transitions to end
    clearTimeout(tFull);
    tFull = setTimeout(function () { reset(); scan(document.body); }, delay);
  }
  function onAdded() {
    tAdd = null;
    var list = added; added = [];
    list.forEach(function (n) { if (n.isConnected) scan(n); });
  }

  function start() {
    if (!document.body) return;
    scan(document.body);
    var themeAttrs = ["class", "data-theme", "data-bs-theme", "data-mode"];
    var tm = new MutationObserver(function () { full(450); });   // theme switches live on <html> or <body>
    tm.observe(document.documentElement, { attributes: true, attributeFilter: themeAttrs });
    tm.observe(document.body, { attributes: true, attributeFilter: themeAttrs });
    var mo = new MutationObserver(function (recs) {
      for (var i = 0; i < recs.length; i++) {
        var r = recs[i];
        for (var j = 0; j < r.addedNodes.length; j++) {
          var n = r.addedNodes[j];
          if (n.nodeType === 1) added.push(n);
          else if (n.nodeType === 3 && r.target.nodeType === 1) { seen.delete(r.target); added.push(r.target); }
        }
      }
      if (added.length && !tAdd) tAdd = setTimeout(onAdded, 120);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    var sm = new MutationObserver(function (recs) {
      var now = new Set();
      recs.forEach(function (r) {
        if (r.target === document.body || r.target.closest("svg") || r.oldValue === r.target.getAttribute(r.attributeName)) return;
        now.add(r.target); changed.add(r.target);
      });
      if (!now.size) return;
      recheck(now);                                 // at once, so the click never shows a wrong colour
      if (!tState) tState = setTimeout(function () { var c = changed; changed = new Set(); tState = null; recheck(c); }, 450);  // again when colour transitions have ended
    });
    sm.observe(document.body, { subtree: true, attributes: true, attributeOldValue: true,
      attributeFilter: ["class", "aria-pressed", "aria-selected", "aria-checked", "aria-current", "disabled"] });
    window.addEventListener("site-theme", function () { full(450); });
    window.addEventListener("load", function () { full(300); });
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      if (mq.addEventListener) mq.addEventListener("change", function () { full(450); });
    }
  }

  window.ContrastGuard = { rescan: function () { full(0); }, target: TARGET };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

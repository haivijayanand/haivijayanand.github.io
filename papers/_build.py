#!/usr/bin/env python3
"""
TOOL:    papers/_build.py
FAMILY:  papers
VERSION: 1.15.0
DATE:    2027-01-01
CHAT:    FFT and envelope analysis technical paper
CHANGES: 1.15.0 - optional "files" in _papers.json (path, label, note) adds download buttons, e.g. the Python code of a paper
         1.14.0 - index: sort by subject / newest first / oldest first, and a "Titles only" view; choices remembered
         1.13.0 - links ppt/<slug>-talk-narrated.mp4 (video) and .pptx (voice on every slide) when present
         1.12.0 - new subject heading "AI" on the index
         1.11.0 - each paper page and index card links ppt/<slug>-talk.pptx (20-slide, 15-min talk) and
                  ppt/<slug>-detailed.pptx (teaching deck) when present
         1.10.0 - index lists papers under subject headings ("group" in _papers.json: Aerodynamics, Energy & Power,
                  Flexible Packaging & Gravure, General Studies), newest first in each, then articles; search hides empty groups
         1.9.0 - the first paper's "previous" link goes to the newest article (Jekyll post) older than it, so
                 articles and papers form one older / newer chain; falls back to "All technical papers"
         1.8.1 - PAGE_VERSION/DATE/CHANGES brought in step with the pages (1.5.1) so rebuilds no longer roll page headers back
         1.8.0 - every page loads assets/js/site-theme.js (site-wide light / dark)
         1.7.1 - numbers removed from all existing papers too (manifest, texts, PDFs)
         1.7.0 - paper numbers are optional (new papers carry none); "articles" in _papers.json lists the longer
                 site articles (former Engineering Articles page) on the same index, newest first
         1.6.0 - every page loads assets/js/site-progress.js (sign-in, reading progress, activity log)
         1.5.0 - optional "pdf": "supplied" in _papers.json keeps a hand-made PDF (e.g. IEEE layout) instead of printing the page
         1.4.0 - Aa reading settings (light/dark theme, text size, font, line spacing) on the paper (assets/js/reader.js): text size, font, line spacing; text, tables and maths wrap on phones
         1.3.0 - Listen button reads the paper aloud (assets/js/read-aloud.js); figures, tables, figure credits and references are skipped
         1.2.0 - figures: !fig[key] / !fig[a, b] markers, numbered captions with author/licence credit, auto Figure credits list
         1.1.0 - side panel: Hide button inside the panel, Hide/Show label on the top-bar button, choice remembered
         1.0.0 - renders each _content/<slug>.md into <slug>.html (title block, contents sidebar, theme, full screen),
                 prints an A4 PDF of it into pdf/<slug>.pdf, and rebuilds index.html from _papers.json
STATUS:  working

Run:  python3 papers/_build.py              (all papers: HTML + A4 PDF + index)
      python3 papers/_build.py --no-pdf     (HTML + index only; keeps existing PDFs)
Needs: pip install markdown pypdf playwright  &&  python3 -m playwright install chromium

Jekyll skips files and folders that start with "_", so this script, the manifest and the sources are not published.

Adding a paper:
  1. write _content/<slug>.md — start at "## Abstract"; no title, author or date lines (the page adds them)
     Figures (optional): put images in img/<slug>/<key>.jpg, describe them in _content/<slug>.figures.json
     (caption, author, licence, licence_url, source) and place them with a line "!fig[key]" or "!fig[a, b]" (side by side).
     Use only public-domain or Creative Commons images and copy the credit from the image's Commons page.
  2. add an entry at the end of _papers.json: slug, title, short, author, date (YYYY-MM-DD), tags, summary
     Do not add "no" — papers are not numbered (numbers removed from all papers and PDFs on 2026-11-16).
     Articles (Jekyll posts in _posts/) go in "articles": title, url, date, tags, summary — listed on the same index.
     Optional "pdf": "supplied" — put your own pdf/<slug>.pdf (e.g. IEEE two-column) and the build will not overwrite it.
  3. run this script, then git add papers/ && git commit && git push
"""
__version__ = "1.15.0"

PAGE_VERSION = "1.8.0"
PAGE_DATE = "2026-12-24"
INDEX_VERSION = "1.9.0"      # papers/index.html has its own version, so index-only changes leave the paper pages alone
INDEX_DATE = "2026-12-29"
PAGE_CHANGES = "1.8.0 - links the narrated talk (video and PPTX) when present; 1.7.0 - download links for the talk and teaching slide decks (PPTX); 1.6.0 - shorter paper titles; index grouped by subject; 1.5.1 - loads assets/js/site-theme.js (light by default, one light / dark choice for the whole site); 1.5.0 - no paper number on new papers; previous/next links by short title; index lists papers and articles together; 1.4.0 - Aa button: theme, text size, font, line spacing, wraps to phone screen; 1.3.0 - Listen button reads the paper aloud; 1.2.0 - numbered figures with credits (click to enlarge) and a Figure credits list; 1.1.0 - side panel can be hidden from inside it (Hide) or the top bar (Hide/Show contents, M); choice remembered; 1.0.0 - first page template: title block, contents sidebar (M), theme, full screen, A4 PDF download"

import datetime as dt
import html
import json
import os
import re
import sys
from pathlib import Path

import markdown

HERE = Path(__file__).resolve().parent
CONTENT = HERE / "_content"
MANIFEST = HERE / "_papers.json"
PDF_DIR = HERE / "pdf"
PPT_DIR = HERE / "ppt"
SITE = "https://haivijayanand.github.io"
CHAT = "Exoskeleton technical paper — Technical Papers section"


def esc(s):
    return html.escape(str(s), quote=True)


def num(pp):
    """' No. 05' for the numbered early papers, '' for the rest."""
    return f' No. {pp["no"]:02d}' if pp.get("no") else ""


def nice_date(iso):
    d = dt.date.fromisoformat(iso)
    return f"{d.day} {d.strftime('%B %Y')}"


# ---------------------------------------------------------------- shared look
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,600;0,700;1,400'
         '&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">')

THEME_CSS = """
  :root{--bg:#fbfaf7;--bg-2:#f2f0ea;--ink:#1d2127;--ink-soft:#4a515c;--ink-faint:#7b828d;
        --accent:#1d4e89;--accent-2:#2f6db3;--rule:#dcd8ce;--tint:rgba(29,78,137,.06)}
  @media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#15181d;--bg-2:#1d2128;--ink:#e6e8ec;
        --ink-soft:#b3b9c3;--ink-faint:#858c97;--accent:#7fb0ea;--accent-2:#9cc3f0;--rule:#323844;--tint:rgba(127,176,234,.08)}}
  :root[data-theme="dark"]{--bg:#15181d;--bg-2:#1d2128;--ink:#e6e8ec;--ink-soft:#b3b9c3;--ink-faint:#858c97;
        --accent:#7fb0ea;--accent-2:#9cc3f0;--rule:#323844;--tint:rgba(127,176,234,.08)}
  *{box-sizing:border-box}
  html{scroll-behavior:smooth;scroll-padding-top:70px}
  body{margin:0;background:var(--bg);color:var(--ink);font-family:Lora,Georgia,"DejaVu Serif",serif;
       font-size:18px;line-height:1.7;-webkit-font-smoothing:antialiased}
  .bar{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:10px;padding:10px 18px;
       background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(6px);border-bottom:1px solid var(--rule);
       font-family:Inter,system-ui,sans-serif;font-size:13px}
  .bar .brand{color:var(--ink);text-decoration:none;font-weight:600;margin-right:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .bar .brand span{color:var(--ink-faint);font-weight:400}
  .bar button,.bar a.btn{background:var(--bg-2);color:var(--ink-soft);border:1px solid var(--rule);border-radius:999px;
       padding:6px 12px;cursor:pointer;font:inherit;text-decoration:none;white-space:nowrap}
  .bar button:hover,.bar a.btn:hover{color:var(--ink);border-color:var(--ink-faint)}
  .bar a.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}
  :root[data-theme="dark"] .bar a.btn.primary{color:#0d1116}
  @media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .bar a.btn.primary{color:#0d1116}}
  @media (max-width:640px){.bar .hide-sm{display:none}}
"""

THEME_JS = """
(function(){
  var root=document.documentElement, KEY="papers-theme";
  try{var t=localStorage.getItem(KEY); if(t) root.setAttribute("data-theme",t);}catch(e){}
  var tb=document.getElementById("themeBtn");
  if(tb) tb.onclick=function(){
    var dark=root.getAttribute("data-theme")==="dark"||(!root.getAttribute("data-theme")&&matchMedia("(prefers-color-scheme: dark)").matches);
    var n=dark?"light":"dark"; root.setAttribute("data-theme",n);
    try{localStorage.setItem(KEY,n);}catch(e){}
  };
  var fb=document.getElementById("fsBtn");
  if(fb) fb.onclick=function(){
    if(!document.fullscreenElement){(root.requestFullscreen||function(){}).call(root);}
    else{document.exitFullscreen();}
  };
})();
"""

# ---------------------------------------------------------------- paper page
PAGE = """<!DOCTYPE html>
<!--
TOOL:    papers/@@SLUG@@.html — Technical Paper@@NO@@: @@TITLE_TXT@@
FAMILY:  papers
VERSION: @@PAGE_VERSION@@
DATE:    @@PAGE_DATE@@
CHAT:    @@CHAT@@
CHANGES: @@PAGE_CHANGES@@
STATUS:  generated by papers/_build.py v@@BUILD_VERSION@@ — edit _content/@@SLUG@@.md, not this file
-->
<html lang="en">
<head>
<script src="/assets/js/site-theme.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>@@TITLE@@ — K Vijay Anand</title>
<meta name="description" content="@@SUMMARY@@">
<meta name="author" content="@@AUTHOR@@">
<meta property="og:title" content="@@TITLE@@">
<meta property="og:description" content="@@SUMMARY@@">
<meta property="og:type" content="article">
<meta property="og:url" content="@@URL@@">
<link rel="canonical" href="@@URL@@">
@@FONTS@@
<style>
@@THEME_CSS@@
  .layout{display:grid;grid-template-columns:290px minmax(0,1fr);gap:0;max-width:1500px;margin:0 auto}
  body.toc-off .layout{grid-template-columns:minmax(0,1fr)}
  body.toc-off .toc{display:none}
  .toc{position:sticky;top:53px;align-self:start;max-height:calc(100vh - 53px);overflow:auto;padding:26px 14px 40px 22px;
       border-right:1px solid var(--rule);font-family:Inter,system-ui,sans-serif;font-size:13px;line-height:1.45}
  .toc .tochead{display:flex;align-items:center;justify-content:space-between;margin:0 0 12px}
  .toc .tochead b{margin:0}
  .toc .tochide{background:var(--bg-2);color:var(--ink-soft);border:1px solid var(--rule);border-radius:999px;padding:3px 10px;
       font:inherit;font-size:12px;cursor:pointer}
  .toc .tochide:hover{color:var(--ink);border-color:var(--ink-faint)}
  .toc b{display:block;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--ink-faint);margin:0 0 12px}
  .toc ul{list-style:none;margin:0;padding:0}
  .toc ul ul{padding-left:12px;margin:2px 0 6px}
  .toc a{display:block;padding:3px 8px;border-radius:6px;color:var(--ink-soft);text-decoration:none}
  .toc a:hover{background:var(--tint);color:var(--ink)}
  .toc a.on{color:var(--accent);background:var(--tint);font-weight:600}
  .paper{padding:40px 48px 70px;min-width:0}
  .paper>*{max-width:880px;margin-left:auto;margin-right:auto}
  .paper .wide{max-width:1120px}
  .kicker{font-family:Inter,system-ui,sans-serif;font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:var(--accent);margin-bottom:14px}
  h1{font-size:clamp(30px,4vw,44px);line-height:1.15;margin:0 0 18px;font-weight:700;letter-spacing:-.01em}
  .byline{font-family:Inter,system-ui,sans-serif;font-size:14px;color:var(--ink-soft);display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center}
  .byline .who{color:var(--ink);font-weight:600;font-size:15px}
  .tags{display:flex;flex-wrap:wrap;gap:6px;margin:14px auto 0}
  .tags span{font-family:Inter,sans-serif;font-size:12px;color:var(--ink-soft);border:1px solid var(--rule);border-radius:999px;padding:2px 10px}
  .actions{display:flex;flex-wrap:wrap;gap:10px;margin:22px auto 8px;font-family:Inter,sans-serif;font-size:14px}
  .actions a{border:1px solid var(--rule);border-radius:8px;padding:9px 14px;text-decoration:none;color:var(--ink)}
  .actions a.pdf{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}
  :root[data-theme="dark"] .actions a.pdf{color:#0d1116}
  @media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .actions a.pdf{color:#0d1116}}
  .actions small{display:block;font-weight:400;opacity:.85;font-size:12px}
  .print-only{display:none}
  hr.top{border:0;border-top:1px solid var(--rule);margin:26px auto 10px}
  article h2{font-size:27px;line-height:1.25;margin:48px auto 12px;padding-top:6px;border-top:2px solid var(--rule)}
  article h3{font-size:21px;margin:30px auto 8px;color:var(--ink)}
  article p,article li{color:var(--ink)}
  article a{color:var(--accent);text-decoration-thickness:1px;text-underline-offset:2px}
  article a.cite{font-family:Inter,sans-serif;font-size:.72em;vertical-align:super;line-height:0;text-decoration:none;padding:0 1px}
  article a.cite:hover{text-decoration:underline}
  article ul,article ol{padding-left:1.4em}
  article li{margin:4px 0}
  article #abstract + p, article .abstract{background:var(--tint);border-left:4px solid var(--accent);padding:16px 20px;border-radius:0 8px 8px 0}
  .figrow{display:flex;gap:18px;margin:26px auto 28px;align-items:flex-start}
  .figrow figure{flex:1 1 0;margin:0;min-width:0}
  .figrow img{display:block;width:100%;height:auto;max-height:560px;object-fit:contain;background:var(--bg-2);border:1px solid var(--rule);border-radius:8px}
  .figrow.one img{width:auto;max-width:100%;margin:0 auto}
  .figrow a.zoom{display:block;cursor:zoom-in}
  figcaption{font-family:Inter,system-ui,sans-serif;font-size:13.5px;line-height:1.5;color:var(--ink-soft);margin-top:8px}
  .figrow.one figcaption{text-align:center;max-width:640px;margin-left:auto;margin-right:auto}
  figcaption b{color:var(--ink)}
  figcaption .credit{display:block;font-size:12px;color:var(--ink-faint);margin-top:2px}
  figcaption .credit a{color:inherit}
  article ol.figcredits{font-size:14px;line-height:1.5}
  @media (max-width:640px){.figrow{flex-direction:column}}
  .tbl{overflow-x:auto;margin:18px auto 22px;border:1px solid var(--rule);border-radius:8px}
  table{border-collapse:collapse;width:100%;font-family:Inter,system-ui,sans-serif;font-size:14px;line-height:1.5}
  th,td{text-align:left;vertical-align:top;padding:9px 12px;border-bottom:1px solid var(--rule)}
  th{background:var(--bg-2);font-weight:600;color:var(--ink);white-space:nowrap}
  tr:last-child td{border-bottom:0}
  article h2#abstract{border-top:0;margin-top:20px}
  article ol.refs{font-size:15px;line-height:1.55;padding-left:2.4em}
  article ol.refs li{margin:6px 0;word-break:break-word}
  .endnav{display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;border-top:1px solid var(--rule);margin-top:50px;padding-top:20px;
       font-family:Inter,sans-serif;font-size:14px}
  .endnav a{color:var(--accent);text-decoration:none}
  footer.site{font-family:Inter,sans-serif;font-size:13px;color:var(--ink-faint);margin-top:26px}
  footer.site a{color:var(--ink-soft)}
  @media (max-width:1000px){
    .layout,body.toc-off .layout{grid-template-columns:minmax(0,1fr)}
    .toc{display:none;position:fixed;top:53px;left:0;bottom:0;width:min(300px,86vw);z-index:15;background:var(--bg);box-shadow:0 0 30px rgba(0,0,0,.25)}
    body.toc-open .toc{display:block}
    .paper{padding:28px 16px 60px}
    body{font-size:17px}
  }

  /* ---------- A4 print / PDF ---------- */
  @page{size:A4;margin:17mm 16mm 18mm 16mm}
  @media print{
    :root,:root[data-theme="dark"]{--bg:#fff;--bg-2:#f1f3f6;--ink:#111;--ink-soft:#333;--ink-faint:#666;--accent:#173f70;--rule:#c9ced6;--tint:#eef3f9}
    body{font-size:10.4pt;line-height:1.5;background:#fff}
    .bar,.toc,.actions,.endnav,footer.site,.screen-only{display:none!important}
    .layout{display:block}
    .paper{padding:0}
    .paper>*,.paper .wide{max-width:none}
    .print-only{display:block}
    .kicker{font-size:8pt;margin-bottom:6pt}
    h1{font-size:20pt;margin:0 0 8pt}
    .byline{font-size:9.5pt}
    .byline .who{font-size:10.5pt}
    .tags{display:none}
    .online{font-family:Inter,sans-serif;font-size:8.5pt;color:var(--ink-soft);margin-top:4pt}
    hr.top{margin:10pt 0 4pt}
    article h2{font-size:13.5pt;margin:16pt 0 5pt;padding-top:3pt;border-top:1.2pt solid var(--rule);break-after:avoid;page-break-after:avoid}
    article h3{font-size:11.2pt;margin:10pt 0 4pt;break-after:avoid;page-break-after:avoid}
    article p{margin:0 0 6pt;orphans:3;widows:3}
    article li{margin:2pt 0}
    article a{text-decoration:none;color:var(--accent)}
    article a.cite{font-size:6.8pt}
    article #abstract + p{padding:7pt 10pt}
    .tbl{border:0.6pt solid var(--rule);border-radius:0;margin:6pt 0 10pt;overflow:visible}
    table{font-size:7.9pt;line-height:1.35}
    th,td{padding:3.5pt 5pt;border-bottom:0.5pt solid var(--rule)}
    th{white-space:normal}
    tr{break-inside:avoid;page-break-inside:avoid}
    thead{display:table-header-group}
    article h2#abstract{border-top:0;margin-top:8pt}
    article h2#references{break-before:page;page-break-before:always}
    article ol.refs{font-size:8.3pt;line-height:1.4;padding-left:2.4em}
    .figrow{gap:8pt;margin:8pt 0 10pt;break-inside:avoid;page-break-inside:avoid}
    .figrow img{max-height:72mm;border:0.5pt solid var(--rule);border-radius:0}
    figcaption{font-size:7.8pt;margin-top:3pt}
    figcaption .credit{font-size:7pt}
    article ol.figcredits{font-size:7.8pt;line-height:1.4}
    article ol.refs li{margin:1.5pt 0}
  }
</style>
  <script type="module" src="/assets/js/site-progress.js"></script>
</head>
<body>
<div class="bar">
  <a class="brand" href="./">Technical Papers <span>· K Vijay Anand</span></a>
  <button id="tocBtn" title="Show or hide the side panel (M)" aria-controls="toc">☰ Hide contents</button>
  <button id="themeBtn" title="Toggle light / dark" class="hide-sm">◐ Theme</button>
  <button id="fsBtn" title="Full screen" class="hide-sm">⤢ Full screen</button>
  <a class="btn primary" href="pdf/@@SLUG@@.pdf" download>⬇ PDF (A4)</a>
</div>
<div class="layout">
  <nav class="toc" id="toc" aria-label="Contents">
    <div class="tochead"><b>Contents</b><button class="tochide" id="tocHide" title="Hide this panel (M)">✕ Hide</button></div>
@@TOC@@
  </nav>
  <main class="paper">
    <div class="kicker">Technical Paper@@NO@@</div>
    <h1>@@TITLE@@</h1>
    <div class="byline">
      <span class="who">@@AUTHOR@@</span>
      <span>@@DATE_NICE@@</span>
      <span class="screen-only">@@MINUTES@@ min read · @@WORDS@@ words</span>
    </div>
    <div class="online print-only">Online version: @@URL@@</div>
    <div class="tags">@@TAGS@@</div>
    <div class="actions">
      <a class="pdf" href="pdf/@@SLUG@@.pdf" download>Download PDF<small>A4 · @@PDF_INFO@@</small></a>
@@SLIDES@@      <a href="./">All technical papers<small>@@COUNT@@ in the series</small></a>
    </div>
    <hr class="top">
    <article>
@@BODY@@
    </article>
    <div class="endnav">
      <span>@@PREV@@</span>
      <span>@@NEXT@@</span>
    </div>
    <footer class="site">© @@YEAR@@ K Vijay Anand · <a href="/">haivijayanand.github.io</a> · <a href="./">Technical Papers</a></footer>
  </main>
</div>
<script>
@@THEME_JS@@
(function(){
  var b=document.body, mq=matchMedia("(max-width:1000px)");
  var btn=document.getElementById("tocBtn"), KEY="papers-toc";
  function shown(){ return mq.matches ? b.classList.contains("toc-open") : !b.classList.contains("toc-off"); }
  function label(){ btn.textContent = shown() ? "☰ Hide contents" : "☰ Show contents"; btn.setAttribute("aria-expanded", shown()); }
  function toggle(){
    if(mq.matches){ b.classList.toggle("toc-open"); }
    else { b.classList.toggle("toc-off"); try{localStorage.setItem(KEY, b.classList.contains("toc-off")?"off":"on");}catch(e){} }
    label();
  }
  try{ if(localStorage.getItem(KEY)==="off") b.classList.add("toc-off"); }catch(e){}
  label();
  if(mq.addEventListener) mq.addEventListener("change",label);
  btn.onclick=toggle;
  document.getElementById("tocHide").onclick=toggle;
  document.addEventListener("keydown",function(e){
    if((e.key==="m"||e.key==="M")&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){toggle();}
  });
  document.querySelectorAll(".toc a").forEach(function(a){a.addEventListener("click",function(){if(mq.matches){b.classList.remove("toc-open");label();}});});
  var links=[].slice.call(document.querySelectorAll(".toc a"));
  var heads=links.map(function(a){return document.getElementById(a.getAttribute("href").slice(1));}).filter(Boolean);
  function spy(){
    var cur=null; heads.forEach(function(h){ if(h.getBoundingClientRect().top<120) cur=h; });
    links.forEach(function(a){a.classList.toggle("on",cur&&a.getAttribute("href")==="#"+cur.id);});
  }
  addEventListener("scroll",spy,{passive:true}); spy();
})();
</script>
<script src="/assets/js/read-aloud.js" defer></script>
<script src="/assets/js/reader.js" defer></script>
</body>
</html>
"""

# ---------------------------------------------------------------- index page
GROUPS = ["Aerodynamics", "AI", "Energy & Power", "Flexible Packaging & Gravure", "General Studies"]

INDEX = """<!DOCTYPE html>
<!--
TOOL:    papers/index.html — list of Technical Papers
FAMILY:  papers
VERSION: @@INDEX_VERSION@@
DATE:    @@INDEX_DATE@@
CHAT:    @@CHAT@@
CHANGES: 1.9.0 - sort by subject, newest first or oldest first; "Titles only" view; both choices remembered
         1.2.0 - papers listed under subject headings, then articles; shorter paper titles
         1.1.0 - Engineering Articles merged in (papers and articles together, newest first); no paper numbers on cards
         1.0.0 - first list: Paper 01, Exoskeletons
STATUS:  generated by papers/_build.py v@@BUILD_VERSION@@ — edit _papers.json, not this file
-->
<html lang="en">
<head>
<script src="/assets/js/site-theme.js"></script>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Technical Papers &amp; Articles — K Vijay Anand</title>
<meta name="description" content="Technical Papers by K Vijay Anand: longer reviews of engineering topics, each readable online and downloadable as an A4 PDF.">
@@FONTS@@
<style>
@@THEME_CSS@@
  header{max-width:1100px;margin:0 auto;padding:64px 22px 26px}
  .kicker{font-family:Inter,system-ui,sans-serif;font-size:12px;letter-spacing:.28em;text-transform:uppercase;color:var(--accent);margin-bottom:14px}
  h1{font-size:clamp(36px,6vw,58px);line-height:1.05;margin:0 0 14px;font-weight:700;letter-spacing:-.015em}
  header p{color:var(--ink-soft);max-width:62ch;margin:0}
  .find{max-width:1100px;margin:0 auto;padding:6px 22px 18px;display:flex;gap:12px;align-items:center;font-family:Inter,sans-serif;font-size:14px}
  .find input{flex:1;max-width:420px;padding:10px 14px;border-radius:8px;border:1px solid var(--rule);background:var(--bg-2);color:var(--ink);font:inherit}
  .find span{color:var(--ink-faint)}
  .view{max-width:1100px;margin:0 auto;padding:0 22px 20px;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;
    font-family:Inter,sans-serif;font-size:14px;color:var(--ink-soft)}
  .view label{display:inline-flex;align-items:center;gap:8px;min-height:40px;cursor:pointer}
  .view select{padding:9px 12px;border-radius:8px;border:1px solid var(--rule);background:var(--bg-2);color:var(--ink);font:inherit;cursor:pointer}
  .view input{width:18px;height:18px;margin:0;accent-color:var(--accent);cursor:pointer}
  .view select:focus-visible,.view input:focus-visible{outline:2px solid var(--accent-2);outline-offset:2px}
  main{max-width:1100px;margin:0 auto;padding:6px 22px 50px;display:flex;flex-direction:column;gap:16px}
  .card{display:grid;grid-template-columns:86px minmax(0,1fr);gap:20px;border:1px solid var(--rule);border-radius:10px;padding:22px 24px;background:var(--bg-2)}
  .card .no{font-family:Inter,sans-serif;font-weight:600;font-size:26px;line-height:1;color:var(--accent);opacity:.9}
  .card .type{font-family:Inter,sans-serif;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--accent);margin-bottom:6px}
  .card .no small{display:block;font-size:10px;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-faint);font-weight:500;margin-bottom:6px}
  .card h2{font-size:24px;line-height:1.25;margin:0 0 6px}
  .card h2 a{color:var(--ink);text-decoration:none}
  .card h2 a:hover{color:var(--accent)}
  .meta{font-family:Inter,sans-serif;font-size:13px;color:var(--ink-faint);margin-bottom:10px}
  .card p{margin:0 0 14px;color:var(--ink-soft)}
  .tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}
  .tags span{font-family:Inter,sans-serif;font-size:12px;color:var(--ink-soft);border:1px solid var(--rule);border-radius:999px;padding:2px 10px}
  .links{display:flex;flex-wrap:wrap;gap:10px;font-family:Inter,sans-serif;font-size:14px}
  .links a{border:1px solid var(--rule);border-radius:8px;padding:8px 14px;text-decoration:none;color:var(--ink);background:var(--bg)}
  .links a.pdf{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}
  :root[data-theme="dark"] .links a.pdf{color:#0d1116}
  @media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .links a.pdf{color:#0d1116}}
  .group{display:flex;flex-direction:column;gap:16px}
  .group+.group{margin-top:18px}
  .group-head{font-family:Inter,sans-serif;font-size:13px;letter-spacing:.2em;text-transform:uppercase;color:var(--ink-soft);
    margin:4px 0 0;padding-bottom:8px;border-bottom:1px solid var(--rule);font-weight:600}
  .group-head span{color:var(--ink-faint);font-weight:500;letter-spacing:.1em}
  .by-date .card .type::after{content:" · " attr(data-subject)}
  .by-date .card .type[data-subject=""]::after{content:none}
  .titles .group{gap:0}
  .titles .card{display:block;border:0;border-bottom:1px solid var(--rule);border-radius:0;background:none;padding:0}
  .titles .card :is(.no,.type,.meta,p,.tags,.links){display:none}
  .titles .card h2{font-size:18px;line-height:1.4;font-weight:600;margin:0}
  .titles .card h2 a{display:block;padding:12px 0}
  .empty{display:none;color:var(--ink-faint);font-family:Inter,sans-serif}
  footer{max-width:1100px;margin:0 auto;padding:24px 22px 60px;border-top:1px solid var(--rule);font-family:Inter,sans-serif;font-size:13px;color:var(--ink-faint)}
  footer a{color:var(--ink-soft)}
  @media (max-width:640px){.card{grid-template-columns:1fr;gap:6px;padding:18px}.card .no{font-size:26px}}
</style>
  <script type="module" src="/assets/js/site-progress.js"></script>
</head>
<body>
<div class="bar">
  <a class="brand" href="/">K Vijay Anand <span>· haivijayanand.github.io</span></a>
  <button id="themeBtn" title="Toggle light / dark">◐ Theme</button>
  <button id="fsBtn" title="Full screen" class="hide-sm">⤢ Full screen</button>
</div>
<header>
  <div class="kicker">Technical Papers</div>
  <h1>Technical Papers &amp; Articles</h1>
  <p>Longer, referenced reviews of engineering and technology topics, and engineering articles with worked analysis, plots and code. Read online; papers also download as an A4 PDF to print or share.</p>
</header>
<div class="find">
  <input id="q" type="search" placeholder="Search titles, topics and tags" aria-label="Search papers and articles">
  <span id="count">@@COUNT_TEXT@@</span>
</div>
<div class="view">
  <label>Sort <select id="sort">
    <option value="subject">By subject</option>
    <option value="new">Newest first</option>
    <option value="old">Oldest first</option>
  </select></label>
  <label><input type="checkbox" id="titles"> Titles only</label>
</div>
<main id="list">
@@CARDS@@
  <p class="empty" id="empty">Nothing matches that search.</p>
</main>
<footer>© @@YEAR@@ K Vijay Anand · <a href="/">Home</a> · <a href="/tools/">Tools</a></footer>
<script>
@@THEME_JS@@
(function(){
  function $(id){return document.getElementById(id);}
  var MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
  var q=$("q"), list=$("list"), empty=$("empty"), count=$("count"), sort=$("sort"), titles=$("titles");
  var cards=[].slice.call(list.querySelectorAll(".card")), subjects=[].slice.call(list.querySelectorAll(".group"));
  var home=cards.map(function(c){return c.parentNode;});
  var text=cards.map(function(c){return c.textContent.toLowerCase();});

  function load(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function save(k,v){try{localStorage.setItem(k,v);}catch(e){}}

  function arrange(){                       // subject groups as built, or one group per month
    [].slice.call(list.querySelectorAll(".group")).forEach(function(g){list.removeChild(g);});
    var by=sort.value;
    list.classList.toggle("by-date",by!=="subject");
    if(by==="subject"){
      subjects.forEach(function(g){list.insertBefore(g,empty);});
      cards.forEach(function(c,i){home[i].appendChild(c);});
      return;
    }
    var sorted=cards.slice().sort(function(a,b){   // same day: later entry in the list counts as newer
      return b.dataset.date.localeCompare(a.dataset.date)||b.dataset.n-a.dataset.n;
    });
    if(by==="old") sorted.reverse();
    var month="", g;
    sorted.forEach(function(c){
      var m=c.dataset.date.slice(0,7);
      if(m!==month){
        month=m;
        g=document.createElement("div"); g.className="group";
        var h=document.createElement("h2"); h.className="group-head";
        h.textContent=MONTHS[+m.slice(5)-1]+" "+m.slice(0,4)+" ";
        h.appendChild(document.createElement("span"));
        g.appendChild(h); list.insertBefore(g,empty);
      }
      g.appendChild(c);
    });
  }
  function filter(){
    var t=q.value.trim().toLowerCase(), n=0;
    cards.forEach(function(c,i){ var hit=!t||text[i].indexOf(t)>=0; c.style.display=hit?"":"none"; if(hit)n++; });
    [].forEach.call(list.querySelectorAll(".group"),function(g){
      var k=[].filter.call(g.querySelectorAll(".card"),function(c){return c.style.display!=="none";}).length;
      g.style.display=k?"":"none";
      g.querySelector(".group-head span").textContent="· "+k;
    });
    empty.style.display=n?"none":"block";
    count.textContent=n+(n===1?" item":" items");
  }
  function show(){ list.classList.toggle("titles",titles.checked); }

  var s=load("papers-sort"); if(s==="new"||s==="old") sort.value=s; else sort.value="subject";
  titles.checked=load("papers-titles")==="1";
  sort.addEventListener("change",function(){save("papers-sort",sort.value); arrange(); filter();});
  titles.addEventListener("change",function(){save("papers-titles",titles.checked?"1":"0"); show();});
  q.addEventListener("input",filter);
  if(sort.value!=="subject") arrange();
  show(); filter();
})();
</script>
</body>
</html>
"""


def fill(tpl, values):
    for k, v in values.items():
        tpl = tpl.replace("@@" + k + "@@", str(v))
    left = re.findall(r"@@[A-Z_]+@@", tpl)
    if left:
        raise SystemExit(f"template placeholders not filled: {sorted(set(left))}")
    return tpl


def load_figures(slug):
    f = CONTENT / f"{slug}.figures.json"
    return json.loads(f.read_text(encoding="utf-8")) if f.exists() else {}


def apply_figures(slug, text):
    """Replace !fig[...] lines with numbered figure HTML and add a Figure credits list before References."""
    figs = load_figures(slug)
    order = []

    def one(key, n):
        meta = figs.get(key)
        if meta is None:
            raise SystemExit(f"{slug}: !fig[{key}] has no entry in {slug}.figures.json")
        img = HERE / "img" / slug / f"{key}.jpg"
        if not img.exists():
            raise SystemExit(f"{slug}: missing image img/{slug}/{key}.jpg")
        try:
            from PIL import Image
            w, h = Image.open(img).size
            wh = f' width="{w}" height="{h}"'
        except Exception:
            wh = ""
        lic = esc(meta["licence"])
        if meta.get("licence_url"):
            lic = f'<a href="{esc(meta["licence_url"])}" target="_blank" rel="noopener">{lic}</a>'
        src = f'img/{slug}/{key}.jpg'
        return (f'<figure id="fig-{n}"><a class="zoom" href="{src}" target="_blank" rel="noopener">'
                f'<img src="{src}" alt="{esc(meta["caption"])}" loading="lazy"{wh}></a>'
                f'<figcaption><b>Figure {n}.</b> {esc(meta["caption"])}'
                f'<span class="credit">{esc(meta["author"])} · {lic} · '
                f'<a href="{esc(meta["source"])}" target="_blank" rel="noopener">Wikimedia Commons</a></span></figcaption></figure>')

    out = []
    for line in text.split("\n"):
        m = re.fullmatch(r"\s*!fig\[([^\]]+)\]\s*", line)
        if not m:
            out.append(line)
            continue
        keys = [k.strip() for k in m.group(1).split(",") if k.strip()]
        parts = []
        for k in keys:
            order.append(k)
            parts.append(one(k, len(order)))
        cls = "figrow one" if len(keys) == 1 else "figrow"
        out.append(f'<div class="{cls}">' + "".join(parts) + "</div>")
    text = "\n".join(out)
    if order:
        lines = []
        for n, k in enumerate(order, 1):
            meta = figs[k]
            lic = f'[{meta["licence"]}]({meta["licence_url"]})' if meta.get("licence_url") else meta["licence"]
            lines.append(f'{n}. Figure {n}: {meta["author"]}, {lic}, via [Wikimedia Commons]({meta["source"]}); resized for the web.')
        credits = ("## Figure credits\n\nAll images are public domain or Creative Commons licensed and are used under the terms of "
                   "their licences. Share-alike images may be reused under the same licence.\n\n" + "\n".join(lines) + "\n\n")
        if "\n## References" in text:
            text = text.replace("\n## References", "\n" + credits + "## References", 1)
        else:
            text += "\n\n" + credits
    return text


def render_md(text):
    md = markdown.Markdown(extensions=["tables", "sane_lists", "toc"],
                           extension_configs={"toc": {"toc_depth": "2-3"}})
    body = md.convert(text)
    toc = md.toc
    # numbered citation links like [12] -> small superscript-style links
    body = re.sub(r'<a href="([^"]+)">\[(\d+)\]</a>',
                  r'<a class="cite" href="\1" target="_blank" rel="noopener" title="Source [\2]">[\2]</a>', body)
    # other external links open in a new tab
    body = re.sub(r'<a href="(https?://[^"]+)">', r'<a href="\1" target="_blank" rel="noopener">', body)
    # tables scroll sideways on small screens
    body = body.replace("<table>", '<div class="tbl wide"><table>').replace("</table>", "</table></div>")
    # the references list gets its own style
    body = re.sub(r'(<h2 id="references">References</h2>.*?)<ol>', r'\1<ol class="refs">', body, count=1, flags=re.S)
    body = re.sub(r'(<h2 id="figure-credits">Figure credits</h2>.*?)<ol>', r'\1<ol class="figcredits">', body, count=1, flags=re.S)
    toc = re.sub(r'^<div class="toc">\s*', "", toc.strip())
    toc = re.sub(r"\s*</div>$", "", toc)
    words = len(re.sub(r"<[^>]+>", " ", body).split())
    return body, toc, words


def ppt_size(path):
    kb = path.stat().st_size / 1024
    return f"{kb / 1024:.1f} MB" if kb >= 1024 else f"{kb:.0f} KB"


def slides_links(slug, index=False):
    """Download links for ppt/<slug>-talk.pptx (15-min talk) and ppt/<slug>-detailed.pptx (teaching deck)."""
    out = []
    for suffix, label, small in (("talk", "Talk slides", "20 slides · 15 min"),
                                 ("detailed", "Teaching slides", "every figure, equation and table")):
        p = PPT_DIR / f"{slug}-{suffix}.pptx"
        if not p.exists():
            continue
        if index:
            out.append(f'<a href="ppt/{slug}-{suffix}.pptx" download>{label} · PPTX · {ppt_size(p)}</a>')
        else:
            out.append(f'      <a href="ppt/{slug}-{suffix}.pptx" download>{label} (PPTX)<small>{small} · {ppt_size(p)}</small></a>')
    v, n = PPT_DIR / f"{slug}-talk-narrated.mp4", PPT_DIR / f"{slug}-talk-narrated.pptx"
    if v.exists():
        out.append(f'<a href="ppt/{v.name}">Watch the talk · MP4 · {ppt_size(v)}</a>' if index else
                   f'      <a href="ppt/{v.name}">Watch the talk (MP4)<small>computer-generated voice · {ppt_size(v)}</small></a>')
    if n.exists() and not index:
        out.append(f'      <a href="ppt/{n.name}" download>Narrated slides (PPTX)<small>voice on every slide · {ppt_size(n)}</small></a>')
    return ("" if index else "\n").join(out) + ("" if index or not out else "\n")


def file_links(pp, index=False):
    """Download links for the extra files of a paper (code, data) listed under "files" in _papers.json."""
    out = []
    for f in pp.get("files", []):
        p = HERE / f["path"]
        kind = f"{p.suffix[1:].upper()} · {ppt_size(p)}"
        out.append(f'<a href="{esc(f["path"])}" download>{esc(f["label"])} · {kind}</a>' if index else
                   f'      <a href="{esc(f["path"])}" download>{esc(f["label"])} ({p.suffix[1:].upper()})<small>{esc(f["note"])} · {ppt_size(p)}</small></a>\n')
    return "".join(out)


def pdf_info(path):
    if not path.exists():
        return "PDF"
    kb = path.stat().st_size / 1024
    size = f"{kb / 1024:.1f} MB" if kb >= 1024 else f"{kb:.0f} KB"
    try:
        from pypdf import PdfReader
        return f"{len(PdfReader(str(path)).pages)} pages · {size}"
    except Exception:
        return size


def make_pdfs(papers):
    from playwright.sync_api import sync_playwright
    if not os.environ.get("PLAYWRIGHT_BROWSERS_PATH") and Path("/opt/pw-browsers").exists():
        os.environ["PLAYWRIGHT_BROWSERS_PATH"] = "/opt/pw-browsers"
    PDF_DIR.mkdir(exist_ok=True)
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        for pp in papers:
            if pp.get("pdf") == "supplied":
                out = PDF_DIR / f"{pp['slug']}.pdf"
                if not out.exists():
                    raise SystemExit(f"{pp['slug']}: 'pdf': 'supplied' but pdf/{pp['slug']}.pdf is missing")
                print(f"  pdf  {out.relative_to(HERE.parent)}  (supplied, kept: {pdf_info(out)})")
                continue
            src = HERE / f"{pp['slug']}.html"
            out = PDF_DIR / f"{pp['slug']}.pdf"
            page.goto(src.as_uri(), wait_until="load", timeout=60000)
            page.emulate_media(media="print")
            page.evaluate("document.fonts.ready")
            foot = ('<div style="width:100%;font-family:Inter,sans-serif;font-size:7.5px;color:#666;padding:0 16mm;'
                    'display:flex;justify-content:space-between">'
                    f'<span>{esc(pp["author"])} · Technical Paper{num(pp)} · {esc(pp["short"])}</span>'
                    '<span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>')
            page.pdf(path=str(out), format="A4", print_background=True, prefer_css_page_size=True,
                     display_header_footer=True, header_template="<div></div>", footer_template=foot)
            print(f"  pdf  {out.relative_to(HERE.parent)}  ({pdf_info(out)})")
        browser.close()


def build(do_pdf=True):
    data = json.loads(MANIFEST.read_text(encoding="utf-8"))
    papers = data["papers"]
    seen = set()
    for pp in papers:
        for k in ("slug", "title", "short", "author", "date", "tags", "summary"):
            if k not in pp:
                raise SystemExit(f"paper {pp.get('slug', '?')}: missing '{k}' in _papers.json")
        if pp["slug"] in seen:
            raise SystemExit(f"duplicate slug {pp['slug']}")
        seen.add(pp["slug"])
        if not (CONTENT / f"{pp['slug']}.md").exists():
            raise SystemExit(f"missing _content/{pp['slug']}.md")
    year = dt.date.today().year
    count = len(papers)

    def page_for(i, pass_no):
        pp = papers[i]
        body, toc, words = render_md(apply_figures(pp["slug"], (CONTENT / f"{pp['slug']}.md").read_text(encoding="utf-8")))
        if i > 0:
            prev = f'<a href="{papers[i-1]["slug"]}.html">← {esc(papers[i-1]["short"])}</a>'
        else:
            older = sorted((a for a in data.get("articles", []) if a["date"] <= pp["date"]), key=lambda a: a["date"])
            prev = (f'<a href="{older[-1]["url"]}">← {esc(older[-1]["title"])}</a>' if older
                    else '<a href="./">← All technical papers</a>')
        nxt = f'<a href="{papers[i+1]["slug"]}.html">{esc(papers[i+1]["short"])} →</a>' if i + 1 < count else ""
        html_out = fill(PAGE, {
            "SLUG": pp["slug"], "NO": num(pp), "TITLE_TXT": pp["title"], "TITLE": esc(pp["title"]),
            "PAGE_VERSION": PAGE_VERSION, "PAGE_DATE": PAGE_DATE, "PAGE_CHANGES": PAGE_CHANGES, "CHAT": CHAT,
            "BUILD_VERSION": __version__, "SUMMARY": esc(pp["summary"]), "AUTHOR": esc(pp["author"]),
            "URL": f"{SITE}/papers/{pp['slug']}.html", "FONTS": FONTS, "THEME_CSS": THEME_CSS, "THEME_JS": THEME_JS,
            "TOC": toc, "DATE_NICE": nice_date(pp["date"]), "MINUTES": max(1, round(words / 230)),
            "WORDS": f"{words:,}", "TAGS": "".join(f"<span>{esc(t)}</span>" for t in pp["tags"]),
            "PDF_INFO": pdf_info(PDF_DIR / f"{pp['slug']}.pdf"), "SLIDES": slides_links(pp['slug']) + file_links(pp), "COUNT": f"{count} paper" + ("" if count == 1 else "s"),
            "BODY": body, "PREV": prev, "NEXT": nxt, "YEAR": year,
        })
        (HERE / f"{pp['slug']}.html").write_text(html_out, encoding="utf-8")
        if pass_no == 1:
            print(f"  html papers/{pp['slug']}.html  ({words:,} words)")
        return words

    words_by = {}
    for i in range(count):
        words_by[papers[i]["slug"]] = page_for(i, 1)
    if do_pdf:
        make_pdfs(papers)
        for i in range(count):          # second pass writes the real page count and size into each page
            page_for(i, 2)

    articles = data.get("articles", [])
    for a in articles:
        for k in ("title", "url", "date", "tags", "summary"):
            if k not in a:
                raise SystemExit(f"article {a.get('url', '?')}: missing '{k}' in _papers.json")
    # papers under subject headings (newest first in each), then articles (newest first)
    order = [g for g in GROUPS if any(pp.get("group", "General Studies") == g for pp in papers)]
    order += sorted({pp.get("group", "General Studies") for pp in papers} - set(order))
    sections = []
    for g in order:
        sel = [(i, pp) for i, pp in enumerate(papers) if pp.get("group", "General Studies") == g]
        sel.sort(key=lambda t: (t[1]["date"], t[0]), reverse=True)
        sections.append((g, [("paper", pp) for _, pp in sel]))
    if articles:
        sections.append(("Articles", [("article", a) for a in sorted(articles, key=lambda a: a["date"], reverse=True)]))
    items = [it for _, its in sections for it in its]

    def stamp(iso):
        d = dt.date.fromisoformat(iso)
        return f'<div class="no"><small>{d.strftime("%b")}</small>{d.year}</div>'

    serial = {id(pp): n for n, pp in enumerate(articles + papers)}   # order within one day
    group_html = []
    for g, its in sections:
      cards = []
      for kind, pp in its:
          tags = ''.join(f'<span>{esc(t)}</span>' for t in pp['tags'])
          if kind == "paper":
              w = words_by[pp["slug"]]
              cards.append(f"""  <section class="card" data-date="{pp['date']}" data-n="{serial[id(pp)]}">
      {stamp(pp['date'])}
      <div>
        <div class="type" data-subject="{esc(g)}">Technical paper</div>
        <h2><a href="{pp['slug']}.html">{esc(pp['title'])}</a></h2>
        <div class="meta">{esc(pp['author'])} · {nice_date(pp['date'])} · {max(1, round(w / 230))} min read</div>
        <p>{esc(pp['summary'])}</p>
        <div class="tags">{tags}</div>
        <div class="links"><a href="{pp['slug']}.html">Read online</a><a class="pdf" href="pdf/{pp['slug']}.pdf" download>Download PDF · A4 · {pdf_info(PDF_DIR / (pp['slug'] + '.pdf'))}</a>{slides_links(pp['slug'], index=True)}{file_links(pp, index=True)}</div>
      </div>
    </section>""")
          else:
              cards.append(f"""  <section class="card" data-date="{pp['date']}" data-n="{serial[id(pp)]}">
      {stamp(pp['date'])}
      <div>
        <div class="type" data-subject="">Article · analysis with plots and code</div>
        <h2><a href="{esc(pp['url'])}">{esc(pp['title'])}</a></h2>
        <div class="meta">{esc(pp.get('author', 'K Vijay Anand'))} · {nice_date(pp['date'])}</div>
        <p>{esc(pp['summary'])}</p>
        <div class="tags">{tags}</div>
        <div class="links"><a href="{esc(pp['url'])}">Read online</a></div>
      </div>
    </section>""")
      group_html.append(f'  <div class="group">\n  <h2 class="group-head">{esc(g)} <span>· {len(its)}</span></h2>\n' + "\n".join(cards) + "\n  </div>")
    total = len(items)
    count_text = f"{total} item" + ("" if total == 1 else "s")
    idx = fill(INDEX, {"INDEX_VERSION": INDEX_VERSION, "INDEX_DATE": INDEX_DATE, "CHAT": CHAT, "BUILD_VERSION": __version__,
                       "FONTS": FONTS, "THEME_CSS": THEME_CSS, "THEME_JS": THEME_JS, "YEAR": year,
                       "COUNT_TEXT": count_text, "CARDS": "\n".join(group_html)})
    (HERE / "index.html").write_text(idx, encoding="utf-8")
    print(f"  html papers/index.html  ({count} papers + {len(articles)} articles)")


if __name__ == "__main__":
    build(do_pdf="--no-pdf" not in sys.argv)

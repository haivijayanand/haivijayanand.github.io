"""
TOOL: build.py - builds mechanism-library.html from shell.html, list.txt, engine.js, anim*.js
FAMILY: engineering-tools
VERSION: 1.2.0
DATE: 2026-12-23
CHAT: Mechanism models and 500-mechanism library
CHANGES: 1.2.0 - adds study.txt and theory.txt for Study mode
         1.1.1 - loads anim files in number order (anim10 after anim9)
         1.1.0 - writes an offline copy and a site copy (site theme, sign-in, link to all tools)
"""
__version__="1.2.0"
import glob, os
from pathlib import Path
HERE=Path(__file__).resolve().parent; os.chdir(HERE)   # run from anywhere: python3 _scripts/mechanism-library/build.py
VER,CHG=open('version.txt').read().strip().split('\n',1)
base=open('shell.html').read()
for k,v in [('LIST',open('list.txt').read()),('STUDY',open('study.txt').read()),('THEORY',open('theory.txt').read()),('ENGINE',open('engine.js').read()),('ANIM','\n'.join(open(f).read() for f in sorted(glob.glob('anim*.js'),key=lambda f:int(f[4:-3] or 1)))),('VER',VER),('CHG',CHG)]: base=base.replace('@@%s@@'%k,v)
D='<meta name="description" content="Animated library of 500 mechanical mechanisms in 20 groups: linkages, cams, gears, planetary drives, Geneva and ratchet indexing, couplings, clutches, lifts, grippers, robots, engines, pumps, latches and landing gear. Play, step, change speed and adjust sizes.">\n'
open('mechanism-library.offline.html','w').write(base.replace('@@HEAD@@','').replace('@@HOME@@',''))
site=base.replace('@@HEAD@@','\n<meta name="contrast-guard" content="off">\n<script src="/assets/js/site-theme.js"></script>\n').replace('@@HOME@@','<a href="./">All tools</a>').replace('<style>\n:root{color',D+'<script type="module" src="/assets/js/site-progress.js"></script>\n<style>\n:root{color',1)
open(HERE.parent.parent/'tools'/'mechanism-library.html','w').write(site);print(VER,len(site))

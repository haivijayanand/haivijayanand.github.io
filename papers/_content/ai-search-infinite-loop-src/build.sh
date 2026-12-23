#!/bin/bash
# TOOL: build.sh | FAMILY: technical-papers/ai-search-infinite-loop | VERSION: 1.0.0 | DATE: 2026-12-23
# CHAT: Will AI search forever for what does not exist (article) | CHANGES: 1.0.0 - IEEE PDF, then site markdown + figures
set -e; cd "$(dirname "$0")"; S=ai-search-infinite-loop
python3 make_figures.py
pandoc paper.md -f markdown -t latex --template=ieee_template.tex --lua-filter=ieee.lua --number-sections --default-image-extension=pdf -o paper.tex
sed -i 's/\\textbf{\\textit{Abstract}---/\\textbf{\\textit{Abstract}---}\\textbf{/' paper.tex
pdflatex -interaction=nonstopmode paper.tex > build.log || { grep -A3 '^!' build.log; exit 1; }
pdflatex -interaction=nonstopmode paper.tex > build.log
mv paper.pdf $S.pdf; rm -f paper.aux paper.log paper.out build.log
python3 to_site.py

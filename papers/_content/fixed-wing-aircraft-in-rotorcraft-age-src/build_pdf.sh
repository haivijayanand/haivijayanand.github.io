#!/bin/bash
# TOOL: build_pdf.sh | FAMILY: technical-papers/fixed-wing-aircraft-in-rotorcraft-age | VERSION: 1.0.0 | DATE: 2026-12-08
# CHAT: Technical paper on the relevance of fixed-wing aircraft in the age of rotorcraft
# CHANGES: 1.0.0 - figures, assemble, pandoc+pdflatex build of the IEEE-style two-column A4 PDF
set -e; cd "$(dirname "$0")"
python3 make_figures.py
python3 assemble.py
pandoc paper.md -f markdown -t latex --template=ieee_template.tex --lua-filter=ieee.lua --number-sections --default-image-extension=pdf -o paper.tex
sed -i 's/\\textbf{\\textit{Abstract}---/\\textbf{\\textit{Abstract}---}\\textbf{/' paper.tex
pdflatex -interaction=nonstopmode paper.tex >/dev/null || true
pdflatex -interaction=nonstopmode paper.tex | grep -E "^!|Overfull|Output" || true
cp paper.pdf fixed-wing-aircraft-in-rotorcraft-age.pdf

#!/bin/bash
# TOOL: build_pdf.sh | FAMILY: technical-papers/fft-envelope-analysis-bearing-diagnostics | VERSION: 1.0.0 | DATE: 2027-01-01
# CHAT: FFT and envelope analysis technical paper
# CHANGES: 1.0.0 - figures from the published script, then pandoc + pdflatex (IEEE-style two-column A4 PDF)
set -e; cd "$(dirname "$0")"; SLUG=fft-envelope-analysis-bearing-diagnostics
python3 ../../files/$SLUG/fft_envelope_demo.py --figs fig > results.txt
pandoc paper.md -f markdown -t latex --no-highlight --template=ieee_template.tex --lua-filter=ieee.lua --number-sections -o paper.tex
sed -i 's/\\textbf{\\textit{Abstract}---/\\textbf{\\textit{Abstract}---}\\textbf{/' paper.tex
pdflatex -interaction=nonstopmode paper.tex >/dev/null || true
pdflatex -interaction=nonstopmode paper.tex | grep -E "^!|Overfull|Output" || true
mv paper.pdf $SLUG.pdf; rm -f paper.aux paper.log paper.out

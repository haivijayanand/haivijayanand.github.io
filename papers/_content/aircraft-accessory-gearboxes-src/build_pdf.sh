#!/bin/bash
# TOOL: build_pdf.sh | FAMILY: technical-papers/aircraft-accessory-gearboxes | VERSION: 1.0.0 | DATE: 2026-11-29
# CHAT: Technical paper on aircraft accessory gearboxes | CHANGES: 1.0.0 - pandoc+pdflatex build of IEEE-style PDF
set -e; cd "$(dirname "$0")"
python3 assemble.py
pandoc paper.md -f markdown -t latex --template=ieee_template.tex --lua-filter=ieee.lua --number-sections --default-image-extension=pdf -o paper.tex
sed -i 's/\\textbf{\\textit{Abstract}---/\\textbf{\\textit{Abstract}---}\\textbf{/' paper.tex
pdflatex -interaction=nonstopmode paper.tex >/dev/null || true
pdflatex -interaction=nonstopmode paper.tex | grep -E "^!|Overfull|Output" || true

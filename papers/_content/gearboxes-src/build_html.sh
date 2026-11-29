#!/bin/bash
# TOOL: build_html.sh | FAMILY: technical-papers/gearboxes | VERSION: 1.0.0 | DATE: 2026-11-29
# CHAT: Technical paper on gearboxes | CHANGES: 1.0.0 - pandoc HTML build; \tag{n} shown as (n) for MathML
set -e; cd "$(dirname "$0")"
sed -E 's/\\tag\{([0-9]+)\}/\\qquad\\qquad (\1)/' paper.md > _html.md
pandoc _html.md -f markdown -t html5 --template=html_template.html --mathml --embed-resources --standalone --default-image-extension=png -o gearboxes-history-applications-future.html
rm _html.md

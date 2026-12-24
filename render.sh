#!/bin/bash
# Re-exports the print menus to pdf/ (run again after changing prices or names in data.js).
cd "$(dirname "$0")"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p pdf
for l in ar he en; do
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=8000 \
    --print-to-pdf="$PWD/pdf/FUMO-menu-$l.pdf" "file://$PWD/print.html?lang=$l" 2>/dev/null
  echo "pdf/FUMO-menu-$l.pdf"
done

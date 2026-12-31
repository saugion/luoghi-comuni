#!/bin/sh
# Makes the missing sticker pictures (--tutte: all of them again). Needs Chrome: set CHROME if it lives elsewhere.
set -e
R=$(cd "$(dirname "$0")/.." && pwd)
T=$(mktemp -d)
cp "$R/strumenti/figurine.mjs" "$T/"
(cd "$T" && npm install --silent --no-audit --no-fund --no-save puppeteer-core@24 meshoptimizer@1 && node figurine.mjs "$R" "$@")
rm -rf "$T"

#!/bin/sh
# Checks on the built cities, in a temporary copy of the game. Needs Chrome: set CHROME if it lives elsewhere.
#   sh strumenti/controlli.sh <carica|cielo|piani|tremolio|foto> [city ids...]     (no city: all of them)
# Results and pictures go to $OUT (default: /tmp/controlli-luoghi-comuni). See controlli/README.md.
set -e
[ $# -gt 0 ] || { sed -n '2,4p' "$0"; exit 1; }
R=$(cd "$(dirname "$0")/.." && pwd)
T=$(mktemp -d)
trap 'rm -rf "$T"' EXIT
cp -r "$R/src" "$R/strumenti" "$R/package.json" "$R/package-lock.json" "$T/"
(cd "$T" && npm ci --silent --no-audit --no-fund && npm install --silent --no-audit --no-fund --no-save playwright-core@1 &&
  OUT="${OUT:-/tmp/controlli-luoghi-comuni}" node strumenti/controlli/avvia.mjs "$R" "$@")

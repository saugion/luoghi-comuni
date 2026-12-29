#!/bin/sh
# Builds index.html from src/ in a temporary folder, so node_modules never lands next to the sources.
set -e
R=$(cd "$(dirname "$0")/.." && pwd)
T=$(mktemp -d)
cp -r "$R/src" "$R/strumenti" "$R/package.json" "$R/package-lock.json" "$T/"
(cd "$T" && npm ci --silent --no-audit --no-fund && node strumenti/build.mjs "$R/index.html")
rm -rf "$T"
node "$R/strumenti/offline.mjs"

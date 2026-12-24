#!/bin/sh
# Compresses new models and splits the voices by city (see comprimi.mjs). Safe to run again.
set -e
R=$(cd "$(dirname "$0")/.." && pwd)
T=$(mktemp -d)
cp -r "$R/src" "$R/strumenti" "$R/package.json" "$R/package-lock.json" "$T/"
(cd "$T" && npm ci --silent --no-audit --no-fund && node strumenti/comprimi.mjs "$R")
rm -rf "$T"

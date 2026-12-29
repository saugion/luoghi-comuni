#!/bin/bash
# Rebuild one hand-written model: Sculta -> GLB -> ../models/<name>.json (then run strumenti/comprimi.sh).
#   SCULTA=<folder where sculta-3d is installed> bash sculta/modello.sh pigeon
set -e
H=$(cd "$(dirname "$0")" && pwd); SC=${SCULTA:-/tmp/sc}; T=$(mktemp -d)
for f in "$@"; do
  S=$(cd "$(dirname "$H/$f")" && pwd)/$(basename "$f").sculta; m=$(basename "$f")
  (cd "$SC" && npx sculta eval --scene --no-strict --out "$T/$m.glb" "$S" >"$T/log" 2>&1) || { cat "$T/log"; exit 1; }
  python3 "$H/glb2json.py" "$T/$m.glb" "$H/../models/$m.json"
done
rm -rf "$T"

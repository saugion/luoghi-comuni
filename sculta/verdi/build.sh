#!/bin/bash
# Rebuild the Piazza Verdi and Montagnola models: Sculta -> GLB -> glTF JSON (buffer inline) in ../../models/
set -e
H=$(cd "$(dirname "$0")" && pwd)
cd $H && python3 mkchar.py
for m in ${@:-studente laureato fattone}; do bash $H/../modello.sh verdi/$m; done

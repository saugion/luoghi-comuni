# Bari (prepared, NOT yet in the game; goes in after Firenze and Torino)
Saul's picks: no Cassano, no topino, no "Una parola è troppa e due sono poche", no boss.
Files: mkchar.py + build.sh (models -> ../../models/{signora,pescatore,parente,postofisso}.json, already built),
partA.js (plan after the street map, textures, data), partB.js (3D, burrata, boards, hooks), apply.py, voci_gen.py -> voci.json here.
## Integration
1. add `subprocess.run([sys.executable,'-I',H+'/../bari/apply.py'],check=True)` after the other cities in the current build's patch.py, then run that build.
2. merge sculta/bari/voci.json into models/voci.json (dict update).
3. publish the 4 new model files with the artifact (sky, ground and grading are set by apply.py).
4. test: every city still starts; Bari long run (memory: freezes show only after minutes).

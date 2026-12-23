# Torino (8th/9th city), ready but NOT yet in index.html
Integrate (after Firenze is in the private version):
1. build as usual (current build command), then `python3 -I sculta/torino/apply.py`
2. `python3 -I sculta/torino/voci_gen.py --merge`  (adds voices to models/voci.json)
3. publish models/{madama,satanista,umarell,ultra,scarabeo,toret}.json with the artifact
apply.py only inserts at two anchors, so it does not depend on which cities are already there.
Models: `bash sculta/torino/build.sh` (mkchar.py, needs sculta-3d in /tmp/sc).
Check after merging: menu card, start a game, 7 scarabei -> Mole door (49,10).

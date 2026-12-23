#!/bin/bash
# Rebuild all Venezia models: Sculta -> GLB -> glTF JSON (buffer inline) in ../../models/
set -e
H=$(cd "$(dirname "$0")" && pwd); OUT=$H/../../models; SC=${SCULTA:-/tmp/sc}
cd $H && python3 mkchar.py && python3 mkmon.py
for m in ${@:-murano ambulante turista turista2 guida maschera dama gondoliere basilica campanile ducale rialto ponte accademia colonne sospiri orologio gondola stivale}; do
  (cd $SC && npx sculta eval --scene --no-strict --out /tmp/$m.glb $H/$m.sculta >/dev/null 2>&1)
  python3 - /tmp/$m.glb $OUT/$m.json <<'PY'
import sys,struct,json,base64
b=open(sys.argv[1],'rb').read();jl=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+jl]);o=20+jl
bl=struct.unpack('<I',b[o:o+4])[0];bin_=b[o+8:o+8+bl]
j['buffers'][0]['uri']='data:application/octet-stream;base64,'+base64.b64encode(bin_).decode()
json.dump(j,open(sys.argv[2],'w'),separators=(',',':'))
print(sys.argv[2].split('/')[-1],len(json.dumps(j))//1024,'KB')
PY
done

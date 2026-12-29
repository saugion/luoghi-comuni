# GLB -> glTF JSON with the buffer inline, the format the game loads: python3 glb2json.py model.glb model.json
import sys,struct,json,base64
b=open(sys.argv[1],'rb').read();jl=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+jl]);o=20+jl
bl=struct.unpack('<I',b[o:o+4])[0]
j['buffers'][0]['uri']='data:application/octet-stream;base64,'+base64.b64encode(b[o+8:o+8+bl]).decode()
json.dump(j,open(sys.argv[2],'w'),separators=(',',':'))
print(sys.argv[2].split('/')[-1],len(json.dumps(j))//1024,'KB')

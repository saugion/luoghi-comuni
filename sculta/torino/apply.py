# Adds Torino to a built index.html. Run last (after v28/patch.py).
#   python3 -I sculta/torino/apply.py [path/to/index.html]
import os,sys
H=os.path.dirname(os.path.abspath(__file__));P=sys.argv[1] if len(sys.argv)>1 else H+'/../../index.html'
s=open(P).read()
def before(a,new):
    global s
    assert s.count(a)==1,(a[:90],s.count(a))
    s=s.replace(a,new+a)
assert 'CITIES.to=' not in s,'Torino is already in this file'
before("// ================= three difficulty levels =================",open(H+'/partA.js').read()+open(H+'/partB.js').read())
before("buildCards();\n(async()=>{try{",open(H+'/partC.js').read())
open(P,'w').write(s);print('torino',len(s))

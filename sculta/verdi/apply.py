# Adds Piazza Verdi + Montagnola to a built index.html. Run last (after v25/patch.py and scritte), needs CITIES.bo.zone.
#   python3 -I sculta/verdi/apply.py [path/to/index.html]
import os,sys
H=os.path.dirname(os.path.abspath(__file__));P=sys.argv[1] if len(sys.argv)>1 else H+'/../../index.html'
s=open(P).read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:90],s.count(a))
    s=s.replace(a,b)
one("// ================= three difficulty levels =================",open(H+'/verdi.js').read()+"// ================= three difficulty levels =================")
one("[['m','Monopattino ribelle'],['d','Drone Ragù Express'],['c','Piccione-drone']],'Il tram.'","[['m','Monopattino ribelle'],['d','Drone Ragù Express'],['c','Piccione-drone'],['su','Studenti ubriachi (bottiglie)'],['fz','Fattoni della Montagnola (siringhe)']],'Il tram.'")
one("pp.array[i*3+1]=p.z;","pp.array[i*3+1]=p.z+GH(p.x,p.y);")
open(P,'w').write(s);print('verdi',len(s))

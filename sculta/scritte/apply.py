# extra wall writing in all cities + the Maradona mural; run at the end of v25/patch.py
import os
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
s=open(R+'index.html').read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:90],s.count(a))
    s=s.replace(a,b)
one("if(C.extraTex)C.extraTex(C.ct)}","if(C.extraTex)C.extraTex(C.ct);placeScritte(m,T)}")
one("if(C.id==='ca')buildCagliari3d()}","if(C.id==='ca')buildCagliari3d();if(C.id==='na')buildMaradona()}")
one("buildCards();\n(async()=>{try{",open(H+'/scritte.js').read()+"buildCards();\n(async()=>{try{")
open(R+'index.html','w').write(s);print('scritte',len(s))

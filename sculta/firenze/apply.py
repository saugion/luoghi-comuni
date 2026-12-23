# Adds Firenze (eighth city) to a built index.html. Run last: see ../v29/patch.py
import os,sys
H=os.path.dirname(os.path.abspath(__file__));P=sys.argv[1] if len(sys.argv)>1 else H+'/../../index.html'
s=open(P).read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:90],s.count(a))
    s=s.replace(a,b)
new=open(H+'/partA.js').read()+open(H+'/partB.js').read()
one("// ================= three difficulty levels =================",new+"// ================= three difficulty levels =================")
one("if(C.id==='na')buildMaradona()}","if(C.id==='na')buildMaradona();if(C.id==='fi')buildFirenze3d()}")
one("it.m=C.id==='ca'?mkCaItem(it.k)","it.m=C.id==='fi'?mkFiItem(it.k):C.id==='ca'?mkCaItem(it.k)")
one("C.shot==='mur'?mkMurShot:mkShot","C.shot==='mur'?mkMurShot:C.shot==='cnt'?mkCntShot:mkShot")
one("C.bolt==='sa'?mkSandBall:mkBolt","C.bolt==='sa'?mkSandBall:C.bolt==='mn'?mkFiBolt:mkBolt")
one("P.hp=Math.min(100,P.hp+30);","P.hp=Math.min(100,P.hp+(C.id==='fi'&&it.k==='r'?100:30));")
one("const FXG={","const FXG={fi:{b:.2,th:1.25,lift:[.006,.004,.004],gain:[1.05,1.01,.96],sat:1.1,vig:.25},")
one("const SKYF={","const SKYF={fi:{g:[[0,74,134,200],[.5,160,196,228],[.85,246,222,184],[1,238,200,154]],top:0.5,o:0.57,col:[255,246,230],sh:[184,178,196],cov:.5,soft:.14,a:.92,sy:.85},")
one("const CENV={},ENVG={","const CENV={},ENVG={fi:'#c4ac8c',")
one("['mur','La murra: gridi un numero']]];","""['mur','La murra: gridi un numero']],
    ['fi','Firenze','Stacca i <em>7 lucchetti dell\\'amore</em>, poi entra in Duomo.',[['cal','Calciante del calcio storico'],['mac','Macellaio della fiorentina'],['pel','Pellettiere di San Lorenzo'],['ame','Studentessa in Erasmus']],'Le telecamere della ZTL. Fiorentina = salute piena.',[['lam','Lampredotto'],['bis','Fiorentina']],['cbx','Cantucci']]];""")
open(P,'w').write(s);print('firenze',len(s))

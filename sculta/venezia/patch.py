# Adds Venezia to Portici 2026: reads v18.html (Bologna/Napoli/Milano/Roma/Palermo) or the file given, writes index.html (or argv[2]).
import sys,os
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
src=sys.argv[1] if len(sys.argv)>1 else R+'v18.html'
dst=sys.argv[2] if len(sys.argv)>2 else R+'index.html'
s=open(src).read()
A=open(H+'/partA.js').read();B=open(H+'/partB.js').read()
def r(a,b,n=1):
  global s
  c=s.count(a)
  if c!=n: sys.exit(f'COUNT {c} for: {a[:100]}')
  s=s.replace(a,b)
r("const WAKE={m:",A+"\nconst WAKE={m:")
r("async function preloadGLB(){",B+"\nasync function preloadGLB(){")
# bridges ('B'): walkable, no floor, no walls; the water is drawn by the city
r("const isSolid=c=>!(c==='.'||c==='p'||c==='q'||c==='=');","const isSolid=c=>!(c==='.'||c==='p'||c==='q'||c==='='||c==='B');")
r("c==='='?3:c==='W'?4:9}","c==='='?3:c==='W'?4:c==='B'?0:9}")
r("if(ch==='A'||ch==='G'||ch==='W')continue;","if(ch==='A'||ch==='G'||ch==='W'||ch==='B')continue;")
# crowds and floods slow you down
r("const sp=3.4*dt;","const sp=3.4*dt*(P.slow||1);")
# shots fly over the canals (they are lower than the Naples sea wall)
r("if((isSolid(ch)&&!(ch==='W'&&s.z>.45))","if((isSolid(ch)&&!(ch==='W'&&s.z>(C.wz||.45)))")
r("if((isSolid(ch)&&!(ch==='W'&&b.z>.45))","if((isSolid(ch)&&!(ch==='W'&&b.z>(C.wz||.45)))")
# harmless walkers can be any model
r("n.m=MODELS.mo();","n.m=C.npcMdl?C.npcMdl(n):MODELS.mo();")
r("if(C.id==='pa')buildPalermo3d()}","if(C.id==='pa')buildPalermo3d();if(C.id==='ve')buildVenezia3d()}")
r("it.m=C.id==='pa'?mkPaItem(it.k):","it.m=C.id==='ve'?mkVeItem(it.k):C.id==='pa'?mkPaItem(it.k):")
r("C.shot==='ar'?mkArShot:mkShot","C.shot==='ar'?mkArShot:C.shot==='ci'?mkCiShot:mkShot")
r("C.bolt==='pl'?mkPallini:mkBolt","C.bolt==='pl'?mkPallini:C.bolt==='mg'?mkMurano:mkBolt")
r("'pnuova','pfelice']","'pnuova','pfelice','murano','ambulante','turista','turista2','guida','maschera','dama','gondoliere','basilica','campanile','ducale','rialto','ponte','accademia','colonne','sospiri','orologio','gondola','stivale']")
r("""  `<button class="city" data-city="pa"><span class="cn">Palermo 3D</span><small>${CITIES.pa.txt.tag}</small><p>${CITIES.pa.txt.blurb}</p>${leg(CITIES.pa.legend)}</button>`;""",
  """  `<button class="city" data-city="pa"><span class="cn">Palermo 3D</span><small>${CITIES.pa.txt.tag}</small><p>${CITIES.pa.txt.blurb}</p>${leg(CITIES.pa.legend)}</button>`+
  `<button class="city" data-city="ve"><span class="cn">Venezia 3D</span><small>${CITIES.ve.txt.tag}</small><p>${CITIES.ve.txt.blurb}</p>${leg(CITIES.ve.legend)}</button>`;""")
r(".city[data-city=pa]{",".city[data-city=ve]{background:linear-gradient(#2a8a86,#10282c);box-shadow:0 5px 0 #081416}.city[data-city=ve] small{color:#ffd08a}\n.city[data-city=pa]{")
open(dst,'w').write(s);print('ok',len(s))

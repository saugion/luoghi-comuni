# v25 = Cagliari, the seventh city; runs v24/patch.py first (which runs v23, v22 and v21)
# Edit cagliari/partA.js (plan, textures, data) and cagliari/partB.js (3D, murra, hooks), then run this.
import os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
subprocess.run([sys.executable,'-I',H+'/../v24/patch.py'],check=True)
s=open(R+'index.html').read()
def one(a,b):
    global s
    assert s.count(a)==1,(a[:90],s.count(a))
    s=s.replace(a,b)
new=open(H+'/../cagliari/partA.js').read()+open(H+'/../cagliari/partB.js').read()
one("// ================= three difficulty levels =================",new+"// ================= three difficulty levels =================")
one("if(C.id==='ve')buildVenezia3d()}","if(C.id==='ve')buildVenezia3d();if(C.id==='ca')buildCagliari3d()}")
one("it.m=C.id==='ve'?mkVeItem(it.k)","it.m=C.id==='ca'?mkCaItem(it.k):C.id==='ve'?mkVeItem(it.k)")
one("C.shot==='ci'?mkCiShot:mkShot","C.shot==='ci'?mkCiShot:C.shot==='mur'?mkMurShot:mkShot")
one("C.bolt==='mg'?mkMurano:mkBolt","C.bolt==='mg'?mkMurano:C.bolt==='sa'?mkSandBall:mkBolt")
one("s.dead=true;f.hp--;","s.dead=true;f.hp-=s.dmg||1;")
one("const FXG={","const FXG={ca:{b:.2,th:1.25,lift:[.004,.005,.008],gain:[1.04,1.02,.98],sat:1.1,vig:.24},")
one("[['spz','Spritz']],['ci','Cicchetti']]];","""[['spz','Spritz']],['ci','Cicchetti']],
    ['ca','Cagliari','Ritrova le <em>7 bottiglie di sabbia rubata</em>, poi entra nel Bastione.',[['pe','Pecora (carica a testa bassa)'],['pn','Pecora nera'],['ls','Turista ladro di sabbia']],'Il maestrale. Il pastore è innocuo, anche se urla.',[['fil','Filu ’e ferru']],['mur','La murra: gridi un numero']]];""")
open(R+'index.html','w').write(s);print('v25',len(s))
# wall writing and the Maradona mural
subprocess.run([sys.executable,'-I',H+'/../scritte/apply.py'],check=True)

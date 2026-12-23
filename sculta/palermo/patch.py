# Adds Palermo to Portici 2026: reads v17.html (Bologna/Napoli/Milano/Roma), writes index.html.
import sys,os
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
s=open(R+(sys.argv[1] if len(sys.argv)>1 else 'v17.html')).read()
A=open(H+'/partA.js').read();B=open(H+'/partB.js').read()
def r(a,b,n=1):
  global s
  c=s.count(a)
  if c!=n: sys.exit(f'COUNT {c} for: {a[:100]}')
  s=s.replace(a,b)
r("const WAKE={m:",A+"\nconst WAKE={m:")
r("async function preloadGLB(){",B+"\nasync function preloadGLB(){")
r("||BEH[k]==='k';","||BEH[k]==='k'||BEH[k]==='v';")
r("if(C.id==='rm')buildRoma3d()}","if(C.id==='rm')buildRoma3d();if(C.id==='pa')buildPalermo3d()}")
r("it.m=C.id==='rm'?mkRomaItem(it.k):","it.m=C.id==='pa'?mkPaItem(it.k):C.id==='rm'?mkRomaItem(it.k):")
r("C.shot==='gu'?mkGuaShot:mkShot","C.shot==='gu'?mkGuaShot:C.shot==='ar'?mkArShot:mkShot")
r("C.bolt==='bn'?mkBanco:mkBolt","C.bolt==='bn'?mkBanco:C.bolt==='pl'?mkPallini:mkBolt")
r("'arco','biglietto']","'arco','biglietto','mafioso','picciotto','motorino','cane','ape','teatro','qcanti','pretoria','pnuova','pfelice']")
# stray dogs are alive: their own animation instead of the spinning collectible
r("function mkColl(){const S=glbStatic(C.col.mdl);","function mkColl(){const S=glbStatic(C.col.mdl,C.col.keep);")
r("w.userData.coll=1;return w}","w.userData.coll=1;w.userData.nodes=S?S.nodes:{};return w}")
r("if(!it.got){if(it.k==='q'){","if(!it.got){if(it.k==='q'&&C.col.live)C.col.live(it,t);else if(it.k==='q'){")
# every Palermo driver speeds up when he sees you on the road
r("if(C.taxiRage&&c.type==='taxirm'&&ahead>2.2","if((C.taxiRage&&c.type==='taxirm'||C.rageAll)&&ahead>2.2")
# motorini: ride up and down the pavements, faster when you're in their way
r("    else if(B==='w'){","""    else if(B==='v'){mode='hold';const R=f.path;if(R){const ex=R[2]-R[0],ey=R[3]-R[1],L=Math.hypot(ex,ey),ux=ex/L,uy=ey/L,dr=f.mdir;if(f.hk>0)f.hk-=dt;
        if(f.pz>0){f.pz-=dt;f.mv=0}else{const ax=((P.x-f.x)*ux+(P.y-f.y)*uy)*dr,lat=Math.abs(-(P.x-f.x)*uy+(P.y-f.y)*ux),rage=ax>0&&ax<6&&lat<.8,tv=(rage?5.4:3.1)*(OPT.easy?.8:1);
          f.mv+=(tv-f.mv)*Math.min(1,dt*1.6);f.mu+=dr*f.mv*dt/L;if(rage&&f.hk<=0&&ax<4.5){f.hk=3;vespaHorn();const q=pick(C.mline);talk(q,'mt');if(msgT<=0)say('«'+q+'»',1.6)}
          if(f.mu>=1||f.mu<=0){f.mu=Math.max(0,Math.min(1,f.mu));f.mdir=-dr;f.pz=.7;noise(.35,.1,2400,600);snd(180,.3,'sawtooth',.04,120)}}
        f.x=R[0]+ex*f.mu;f.y=R[1]+ey*f.mu;
        if(d<.62&&f.cd<=0&&f.mv>1){f.cd=1.3;hurtP(f.dmg,f.x,f.y,.5);const sg=Math.sign(-(P.x-f.x)*uy+(P.y-f.y)*ux)||1;for(let i=0;i<8;i++)tryMove(P,-uy*sg*.08,ux*sg*.08,.22,false);vespaHorn();noise(.25,.2,1500,200);say(pick(C.motoHit),1.9)}}}
    else if(B==='w'){""")
# menu card and its colours (rosanero)
r("""  `<button class="city" data-city="rm"><span class="cn">Roma 3D</span><small>${CITIES.rm.txt.tag}</small><p>${CITIES.rm.txt.blurb}</p>${leg(CITIES.rm.legend)}</button>`;""",
  """  `<button class="city" data-city="rm"><span class="cn">Roma 3D</span><small>${CITIES.rm.txt.tag}</small><p>${CITIES.rm.txt.blurb}</p>${leg(CITIES.rm.legend)}</button>`+
  `<button class="city" data-city="pa"><span class="cn">Palermo 3D</span><small>${CITIES.pa.txt.tag}</small><p>${CITIES.pa.txt.blurb}</p>${leg(CITIES.pa.legend)}</button>`;""")
r(".city[data-city=rm]{",".city[data-city=pa]{background:linear-gradient(#d0508a,#241a20);box-shadow:0 5px 0 #120a10}.city[data-city=pa] small{color:#ffc0dc}\n.city[data-city=rm]{")
open(R+'index.html','w').write(s);print('ok',len(s))

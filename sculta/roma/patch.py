# Adds Roma to Portici 2026: reads v15.html (Bologna/Napoli/Milano with the collectibles rule), writes index.html.
import sys,os
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
s=open(R+'v15.html').read()
A=open(H+'/partA.js').read();B=open(H+'/partB.js').read()
def r(a,b,n=1):
  global s
  c=s.count(a)
  if c!=n: sys.exit(f'COUNT {c} for: {a[:100]}')
  s=s.replace(a,b)
r("const WAKE={m:",A+"\nconst WAKE={m:")
r("async function preloadGLB(){",B+"\nasync function preloadGLB(){")
r("const ground=k=>BEH[k]==='m'||BEH[k]==='w'||BEH[k]==='i';","const ground=k=>BEH[k]==='m'||BEH[k]==='w'||BEH[k]==='i'||BEH[k]==='k';")
r("if(C.id==='mi')buildMilano3d()}","if(C.id==='mi')buildMilano3d();if(C.id==='rm')buildRoma3d()}")
r("for(const [dx,dy]of N4){if(cell(x+dx,y+dy)!=='W')continue;","for(const [dx,dy]of N4){if(C.noBalu||cell(x+dx,y+dy)!=='W')continue;")
r("it.m=C.id==='mi'?(it.k==='a'?","it.m=C.id==='rm'?mkRomaItem(it.k):C.id==='mi'?(it.k==='a'?")
r("say(it.k==='r'?C.txt.hpPick2:C.txt.hpPick,1.4)","say(C.txt.hpPickK?C.txt.hpPickK[it.k]||C.txt.hpPick:it.k==='r'?C.txt.hpPick2:C.txt.hpPick,1.4)")
r("C.shot==='ct'?mkCotoShot:mkShot","C.shot==='ct'?mkCotoShot:C.shot==='gu'?mkGuaShot:mkShot")
r("'bici','cornetto','borsa']","'bici','cornetto','borsa','centurione','cinghiale','taxirm','colosseo','trevi','arco','biglietto']")
# hidden boars inside the bins
r("{if(f.dead)continue;","{if(f.dead||f.hid)continue;",2)
r("if(see&&!f.awake&&(ground(f.k)||!pc||d<5))","if(see&&!f.awake&&(ground(f.k)||!pc||d<5)&&(!f.hid||d<6.5))")
r("m.visible=fd<24;","m.visible=fd<24&&!f.hid;")
# per-city hooks
r("t0=performance.now();FLOW.cell=-1;","if(C.onNew)C.onNew();t0=performance.now();FLOW.cell=-1;")
r("  for(const p of parts){p.x+=p.vx*dt;","  if(C.onUpdate)C.onUpdate(dt);\n  for(const p of parts){p.x+=p.vx*dt;")
r("  const pp=PTS.geometry.attributes.position,","  if(ENTS&&C.onRender)C.onRender(t);\n  const pp=PTS.geometry.attributes.position,")
# the charging boar
r("    else if(B==='w'){","""    else if(B==='k'){if(f.hid){f.hid=false;burst(f.x,f.y,.5,30,[0xff2a2a2a,0xff3a6a4a,0xffd0d8e0,0xff2a5a8a],3,.7);noise(.3,.25,900,120);snd(160,.15,'square',.08,-60);grunt(1.3);addTrauma(.12);if(msgT<=0)say('Un cinghiale esce dal cassonetto!',1.8)}
      mode=(f.stun>0||f.chg>0||f.wind>0||(see&&d<2.6))?'hold':'path';
      if(f.stun>0)f.stun-=dt;
      else if(f.chg>0){f.chg-=dt;const v=(OPT.easy?5.4:6.6)*dt;if(!tryMove(f,f.cx*v,f.cy*v,.25,false)){f.chg=0;f.stun=1.1;f.cd=1.5;noise(.25,.22,500,80);snd(90,.2,'sine',.15,-30);burst(f.x+f.cx*.3,f.y+f.cy*.3,.3,10,[0xff8a9aa8,0xff5a6a7a],1.5,.4);if(d<6)addTrauma(.12)}
        else if(d<.75&&f.cd<=0){f.chg=0;f.cd=1.8;hurtP(f.dmg,f.x,f.y,.55);for(let i=0;i<8;i++)tryMove(P,f.cx*.1,f.cy*.1,.22,false);snd(120,.2,'square',.1,-60);say(pick(C.boarHit||['Travolto da un cinghiale!']),1.8)}}
      else if(f.wind>0){f.wind-=dt;if(f.wind<=0){f.chg=1.3;f.cx=dx/d;f.cy=dy/d;grunt(1.2)}}
      else if(see&&f.cd<=0&&d<8&&d>1){f.wind=OPT.easy?.8:.6;grunt(.7);noise(.5,.06,300,100)}
      else if(d<.8&&f.cd<=0){hurtP(f.dmg*.5,f.x,f.y,.3);f.cd=1.3}}
    else if(B==='w'){""")
# traffic, generalised for Roma (taxis that speed up when they see you)
r("type:pick(['taxi','suv','panda','lambo','taxi','panda'])","type:pick(C.carTypes||['taxi','suv','panda','lambo','taxi','panda'])")
r("c.type=pick(['taxi','suv','panda','lambo','taxi','panda','suv'])","c.type=pick(C.carTypes||['taxi','suv','panda','lambo','taxi','panda','suv'])")
r("const tv=ahead<1.7?0:ahead<3?c.vmax*.4:c.vmax;","let tv=ahead<1.7?0:ahead<3?c.vmax*.4:c.vmax;if(C.taxiRage&&c.type==='taxirm'&&ahead>2.2&&Math.abs(P.y-c.y)<.6&&(P.x-c.x)*c.dir>0&&(P.x-c.x)*c.dir<7)tv=c.vmax*1.6;")
r("P.y=P.y<24?22.55:26.45;","P.y=P.y<(C.laneMid||24)?(C.laneSafe||[22.55])[0]:(C.laneSafe||[0,26.45])[1];")
r("Math.abs(P.y-24)<7","Math.abs(P.y-(C.laneMid||24))<7")
r("killFoe(f,'Il traffico di Milano ha fatto giustizia')","killFoe(f,C.trafficKill||'Il traffico di Milano ha fatto giustizia')")
r("if(msgT<=0)say('BEEP BEEP! Occhio al traffico',1.4)","if(C.honkTxt){const q=pick(C.honkTxt);talk(q,'tx');if(msgT<=0)say(q,1.6)}else if(msgT<=0)say('BEEP BEEP! Occhio al traffico',1.4)")
r("for(const f of foes)if(!f.dead&&f.z<1&&Math.abs(f.y-c.y)<.5","for(const f of foes)if(!f.dead&&!f.hid&&f.z<1&&Math.abs(f.y-c.y)<.5")
# cars vanish into the wall at the ends of the road instead of poking through it (Roma: into a tunnel)
r("function carModel(type){const w=new THREE.Group(),src=GLB[type];w.userData={type,wheels:[]};","const CLIP=[new THREE.Plane(new THREE.Vector3(1,0,0),-1.02),new THREE.Plane(new THREE.Vector3(-1,0,0),MW-1.02)];\nfunction carModel(type){const w=new THREE.Group(),src=GLB[type];w.userData={type,wheels:[]};if(RND)RND.localClippingEnabled=true;")
r("for(const m of mergeByMat(st))g.add(m);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});g.scale.setScalar(.8);w.add(g);return w}","for(const m of mergeByMat(st))g.add(m);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;for(const x of[].concat(o.material))x.clippingPlanes=CLIP}});g.scale.setScalar(.8);w.add(g);return w}")
# menu card, style, help
r("""  `<button class="city" data-city="mi"><span class="cn">Milano 3D</span><small>${CITIES.mi.txt.tag}</small><p>${CITIES.mi.txt.blurb}</p>${leg(CITIES.mi.legend)}</button>`;""",
  """  `<button class="city" data-city="mi"><span class="cn">Milano 3D</span><small>${CITIES.mi.txt.tag}</small><p>${CITIES.mi.txt.blurb}</p>${leg(CITIES.mi.legend)}</button>`+
  `<button class="city" data-city="rm"><span class="cn">Roma 3D</span><small>${CITIES.rm.txt.tag}</small><p>${CITIES.rm.txt.blurb}</p>${leg(CITIES.rm.legend)}</button>`;""")
r(".city[data-city=mi]{",".city[data-city=rm]{background:linear-gradient(#9a2030,#5a0f1a);box-shadow:0 5px 0 #2e0810}.city[data-city=rm] small{color:#f6c840}\n.city[data-city=mi]{")
open(R+'index.html','w').write(s);print('ok',len(s))

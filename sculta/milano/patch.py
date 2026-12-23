import sys
src='/mnt/project-files/portici2026/v13.html';dst='/mnt/project-files/portici2026/index.html'
s=open(src).read()
A=open('/tmp/mi/partA.js').read();B=open('/tmp/mi/partB.js').read()
def r(a,b,n=1):
  global s
  c=s.count(a)
  if c!=n: sys.exit(f'COUNT {c} for: {a[:90]}')
  s=s.replace(a,b)
r("const WAKE={m:",A+"\nconst WAKE={m:")
r("async function preloadGLB(){",B+"\nasync function preloadGLB(){")
r("const ground=k=>BEH[k]==='m'||BEH[k]==='w';","const ground=k=>BEH[k]==='m'||BEH[k]==='w'||BEH[k]==='i';")
r("  items=C.pick.map(([k,x,y])=>({k,x:x+.5,y:y+.5}));","""  items=C.pick.map(([k,x,y])=>({k,x:x+.5,y:y+.5}));
  NPCS=(C.npcs||[]).map(([x0,y0,x1,y1],i)=>({x0,y0,x1,y1,u:(i*.37)%1,dir:1,pause:0,x:x0,y:y0}));CARS=[];if(C.lanes)C.lanes.forEach((L,li)=>{for(let k=0;k<4;k++)CARS.push({lane:li,y:L.y,dir:L.dir,x:L.dir>0?2+k*8:29-k*8,v:3,vmax:2.6+Math.random()*3.2,type:pick(['taxi','suv','panda','lambo','taxi','panda']),on:true,honk:0})});""")
r("if(it.k==='h'){if(P.hp>=100)continue;P.hp=Math.min(100,P.hp+30);say(C.txt.hpPick,1.4)}","if(it.k!=='a'){if(P.hp>=100)continue;P.hp=Math.min(100,P.hp+30);say(it.k==='r'?C.txt.hpPick2:C.txt.hpPick,1.4)}")
r("""say(n?`«Dottò, so' 2 euro!» Ti ha fregato ${n} ${C.txt.ammo.toLowerCase()}`:"«Dottò, so' 2 euro!»",1.8)""","""say(C.steal?C.steal(n):(n?`«Dottò, so' 2 euro!» Ti ha fregato ${n} ${C.txt.ammo.toLowerCase()}`:"«Dottò, so' 2 euro!»"),1.8)""")
r("    else if(B==='w'){","""    else if(B==='i'){if(see){mode=d>6?'path':d<3?'away':'hold'}
      if(f.wind>0){f.wind-=dt;if(f.wind<=0){const v=6,bz=.75;bolts.push({x:f.x,y:f.y,z:bz,vx:dx/d*v,vy:dy/d*v,vz:(.45-bz)/d*v,sx:f.x,sy:f.y,g:1});f.cd=(OPT.easy?3.2:2.2)+rnd()*1.2;snd(900,.12,'triangle',.06,-300);if(rnd()<.6){const q=pick(C.brag);talk(q,'i');if(msgT<=0)say('«'+q+'»',2.2)}}}
      else if(see&&f.cd<=0&&d<10){f.wind=.45;snd(1400,.08,'sine',.05);snd(1700,.08,'sine',.05,0,.1)}}
    else if(B==='w'){""")
r("||(ch==='p'&&b.z<1.05)||b.z<0)","||(ch==='p'&&b.z<1.05&&!b.g)||b.z<0)")
r("  if(C.hazard==='tram'){const nearTrack=Math.abs(P.y-(TR+.5))<5;","  if(C.hazard==='tram'||C.tramRow){const TR=C.tramRow||14,nearTrack=Math.abs(P.y-(TR+.5))<5;")
r("{P.tramCd=1.5;P.y=P.y<TR+.5?TR-.45:TR+1.45;boom(true);hitStop(.12);hurtP(30,sx,TR+.5,.9);say('Investito dal tram! Guarda prima di attraversare',2.2)}","{P.tramCd=1.5;if(C.tramSoft){P.y=TR+1.45;snd(1320,.2,'sine',.08);say('Il tram ti ha spostato con garbo: a Milano ci siamo abituati',2.4)}else{P.y=P.y<TR+.5?TR-.45:TR+1.45;boom(true);hitStop(.12);hurtP(30,sx,TR+.5,.9);say('Investito dal tram! Guarda prima di attraversare',2.2)}}")
r("for(const f of foes)if(!f.dead&&f.z<1&&Math.abs(f.x-sx)<.8&&Math.abs(f.y-(TR+.5))<.7)killFoe(f,'Il tram ha fatto giustizia')","if(!C.tramSoft)for(const f of foes)if(!f.dead&&f.z<1&&Math.abs(f.x-sx)<.8&&Math.abs(f.y-(TR+.5))<.7)killFoe(f,'Il tram ha fatto giustizia')")
r("  if(C.hazard==='tram'&&tram.on&&Math.abs(P.y-(TR+.5))<4&&","  if((C.hazard==='tram'||C.tramRow)&&tram.on&&Math.abs(P.y-((C.tramRow||TR)+.5))<4&&")
r("mg.fillRect(Math.min(tram.x,tram.x-tram.dir*3.15)*s|0,TR*s,13,s)","mg.fillRect(Math.min(tram.x,tram.x-tram.dir*3.15)*s|0,(C.tramRow||TR)*s,13,s)")
r("  // Vesuvius burps:","""  if(C.hazard==='traffico'){
    for(const c of CARS){let ahead=1e9;for(const o of CARS)if(o!==c&&o.lane===c.lane){const gp=(o.x-c.x)*c.dir;if(gp>0&&gp<ahead)ahead=gp}
      const tv=ahead<1.7?0:ahead<3?c.vmax*.4:c.vmax;c.v+=(tv-c.v)*Math.min(1,dt*(tv<c.v?4:1.2));c.x+=c.dir*c.v*dt;
      if((c.dir>0&&c.x>MW+3)||(c.dir<0&&c.x<-3)){let far=c.dir>0?1e9:-1e9;for(const o of CARS)if(o!==c&&o.lane===c.lane)far=c.dir>0?Math.min(far,o.x):Math.max(far,o.x);c.x=c.dir>0?Math.min(-3,far-2.2):Math.max(MW+3,far+2.2);c.vmax=2.6+Math.random()*3.2;c.type=pick(['taxi','suv','panda','lambo','taxi','panda','suv']);c.honk=0}
      const onLane=Math.abs(P.y-c.y)<.55,ax=(P.x-c.x)*c.dir;
      if(onLane&&ax>0&&ax<4.5&&c.v>1.5&&c.honk<=0){c.honk=2.5;honk(c.type);if(msgT<=0)say('BEEP BEEP! Occhio al traffico',1.4)}c.honk-=dt;
      if(onLane&&Math.abs(P.x-c.x)<.75&&P.tramCd<=0&&c.v>.8){P.tramCd=1.2;P.y=P.y<24?22.55:26.45;boom(true);hitStop(.1);hurtP(22,c.x,c.y,.85);say(C.hit[c.type],2.4)}
      for(const f of foes)if(!f.dead&&f.z<1&&Math.abs(f.y-c.y)<.5&&Math.abs(f.x-c.x)<.7&&c.v>1)killFoe(f,'Il traffico di Milano ha fatto giustizia')}
    if(Math.random()<dt*.45&&Math.abs(P.y-24)<7)honk(pick(['taxi','suv','panda']),.35)}
  if(NPCS.length){npcSay-=dt;for(const n of NPCS){if(n.pause>0)n.pause-=dt;else{const L=Math.hypot(n.x1-n.x0,n.y1-n.y0);n.u+=n.dir*dt*.75/L;if(n.u>=1||n.u<=0){n.u=Math.max(0,Math.min(1,n.u));n.dir*=-1;n.pause=1.6}}
    n.x=n.x0+(n.x1-n.x0)*n.u;n.y=n.y0+(n.y1-n.y0)*n.u;if(npcSay<=0&&msgT<=0&&Math.hypot(n.x-P.x,n.y-P.y)<1.1){npcSay=7;const q=pick(C.chic);talk(q,'mo');say(q,1.8)}}}
  // Vesuvius burps:""")
r("const day=DAY;HEMI.color.set(day?0xd8e8ff:0x8c7ad0);HEMI.groundColor.set(day?0xa08a68:0x3a2216);HEMI.intensity=day?1.55:1.25;MOON.color.set(day?0xfff0d8:0xc0c8ff);MOON.intensity=day?3.3:1.5;",
  "const day=DAY;HEMI.color.set(day?0xd8e8ff:0x8c7ad0);HEMI.groundColor.set(day?0xa08a68:0x3a2216);HEMI.intensity=day?(C.hemiI||1.55):1.25;MOON.color.set(day?0xfff0d8:0xc0c8ff);MOON.intensity=day?(C.sunI||3.3):1.5;")
r("SCN.background.set(day?0x86b8ea:0x0b0a24);SCN.fog.color.set(day?0xc8daee:0x2c1832);SCN.fog.near=day?12:5;SCN.fog.far=day?55:27;",
  "SCN.background.set(day?(C.bgC||0x86b8ea):0x0b0a24);SCN.fog.color.set(day?(C.fogC||0xc8daee):0x2c1832);SCN.fog.near=day?(C.fogN||12):5;SCN.fog.far=day?(C.fogF||55):27;")
r("if(C.id==='bo')buildBologna3d();if(C.id==='na')buildNapoli3d()}","if(C.id==='bo')buildBologna3d();if(C.id==='na')buildNapoli3d();if(C.id==='mi')buildMilano3d()}")
r("for(const it of items){it.m=C.id==='na'?(it.k==='h'?mkBaba():mkPizzaBox()):(it.k==='h'?mkMorta():bake(mkBox()));","for(const it of items){it.m=C.id==='mi'?(it.k==='a'?mkCotoBox():it.k==='r'?mkRisotto():mkPanettone()):C.id==='na'?(it.k==='h'?mkBaba():mkPizzaBox()):(it.k==='h'?mkMorta():bake(mkBox()));")
r("const gs=glowS(it.k==='h'?0xff90a0:0xffc060,.6);","const gs=glowS(it.k!=='a'?0xff90a0:0xffc060,.6);")
r("C.shot==='pz'?mkPizzaShot:mkShot","C.shot==='pz'?mkPizzaShot:C.shot==='ct'?mkCotoShot:mkShot")
r("C.bolt==='bt'?mkBotto:mkBolt","C.bolt==='bt'?mkBotto:C.bolt==='bn'?mkBanco:mkBolt")
r("    for(const it of items){it.m.visible=!it.got;","""    for(const n of NPCS){if(!n.m){n.m=MODELS.mo();n.m.traverse(o=>{if(o.isMesh)o.castShadow=true});ENTS.add(n.m)}const m=n.m,walk=n.pause<=0;m.position.set(n.x,0,n.y);
      const a=walk?Math.atan2((n.y1-n.y0)*n.dir,(n.x1-n.x0)*n.dir):Math.atan2(P.y-n.y,P.x-n.x);let da=-a-m.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));m.rotation.y+=da*.15;
      const u=m.userData;if(u.legs){const sw=walk?Math.sin(t*7+n.x0)*.45:0;u.legs[0].rotation.z=sw;u.legs[1].rotation.z=-sw;if(u.arms[1])u.arms[1].rotation.z=-sw*.6;if(u.arms[0])u.arms[0].rotation.z=sw*.4}}
    for(const c of CARS){if(!c.obj||c.obj.userData.type!==c.type){if(c.obj)ENTS.remove(c.obj);c.obj=carModel(c.type);ENTS.add(c.obj)}const o=c.obj;o.visible=c.x>-2.5&&c.x<MW+2.5;o.position.set(c.x,0,c.y);o.rotation.y=c.dir>0?0:Math.PI;for(const w of o.userData.wheels)w.rotation.z-=c.v*.06}
    if(DUOMO&&C.id==='mi'&&DUOMO.nodes.door_l){const n=DUOMO.nodes,tg=doorOpen?-1.3:0;n.door_l.rotation.y+=(tg-n.door_l.rotation.y)*.04;n.door_r.rotation.y=-n.door_l.rotation.y;if(n.glow_in)n.glow_in.visible=doorOpen}
    for(const it of items){it.m.visible=!it.got;""")
r("TRAM3.visible=C.hazard==='tram'&&tram.on;if(TRAM3.visible)TRAM3.children.forEach((s,i)=>{s.position.set(tram.x-tram.dir*i*1.05,0,TR+.5);s.rotation.y=tram.dir>0?0:Math.PI})",
  "const TRK=C.id==='mi'?(TRAM3M||(TRAM3M=buildTram(0xf09a20,0x3a3a3e,'TRAM 1928'))):TRAM3;TRAM3.visible=false;if(TRAM3M)TRAM3M.visible=false;TRK.visible=(C.hazard==='tram'||!!C.tramRow)&&tram.on;if(TRK.visible)TRK.children.forEach((s,i)=>{s.position.set(tram.x-tram.dir*i*1.05,0,(C.tramRow||TR)+.5);s.rotation.y=tram.dir>0?0:Math.PI})")
r("function buildTram(){const g=new THREE.Group(),red=lam(0xc4161c),dk=lam(0x8a0e12),","function buildTram(col=0xc4161c,dkc=0x8a0e12,label='LINEA ROSSA'){const g=new THREE.Group(),red=lam(col),dk=lam(dkc),")
r("LBL('LINEA ROSSA',80,14,'#111','#ff8a1a',10)","LBL(label,80,14,'#111','#ff8a1a',10)")
r("'petronio','neptune','church','castle'];","'petronio','neptune','church','castle','maranza','impr','modella','taxi','suv','panda','lambo','duomo'];")
r("""  `<button class="city" data-city="na"><span class="cn">Napoli 3D</span><small>${CITIES.na.txt.tag}</small><p>${CITIES.na.txt.blurb}</p>${leg(CITIES.na.legend)}</button>`;""",
  """  `<button class="city" data-city="na"><span class="cn">Napoli 3D</span><small>${CITIES.na.txt.tag}</small><p>${CITIES.na.txt.blurb}</p>${leg(CITIES.na.legend)}</button>`+
  `<button class="city" data-city="mi"><span class="cn">Milano 3D</span><small>${CITIES.mi.txt.tag}</small><p>${CITIES.mi.txt.blurb}</p>${leg(CITIES.mi.legend)}</button>`;""")
r(".city[data-city=bo]{background:linear-gradient(#c0421f,#8a2a16)}",".city[data-city=bo]{background:linear-gradient(#c0421f,#8a2a16)}\n.city[data-city=mi]{background:linear-gradient(#55627a,#2c3446);box-shadow:0 5px 0 #161b26}")
r("(portici di Bologna, Galleria Umberto e colonnato del Plebiscito a Napoli) droni, piccioni, gabbiani e lapilli non ti colpiscono. Monopattini, scooter e parcheggiatori ti vengono a prendere ovunque.",
  "(portici di Bologna, Galleria Umberto e colonnato del Plebiscito a Napoli, Galleria Vittorio Emanuele a Milano) droni, piccioni, gabbiani e lapilli non ti colpiscono. Monopattini, scooter, parcheggiatori e maranza ti vengono a prendere ovunque, e a Milano attento al traffico.")
s=s.replace("fogD:26,sunA:2.6,","fogD:26,sunA:2.6,fogC:0xc6ccd4,fogN:7,fogF:40,bgC:0xb4c0cc,sunI:2.3,hemiI:1.75,") if False else s
r("for(const it of items){it.m=C.id==='mi'?(it.k==='a'?mkCotoBox():it.k==='r'?mkRisotto():mkPanettone()):C.id==='na'?(it.k==='h'?mkBaba():mkPizzaBox()):(it.k==='h'?mkMorta():bake(mkBox()));it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k!=='a'?0xff90a0:0xffc060,.6);gs.position.y=.15;it.m.add(gs);ENTS.add(it.m)}","for(const it of items)mkItem3(it);")
r("P.ammo+=25;say(C.txt.ammoPick,1.4)","P.ammo+=C.ammoN||25;say(C.txt.ammoPick,1.4)")
r("function killFoe(f,why){f.dead=true;","function killFoe(f,why){f.dead=true;if(C.drop&&rnd()<C.drop){const it={k:'a',x:f.x,y:f.y};items.push(it);if(ENTS)mkItem3(it)}")
r("if(DUOMO&&C.id==='mi'&&DUOMO.nodes.door_l){const n=DUOMO.nodes,","if(DUOMO&&C.id==='mi'&&DUOMO.fx){const F=DUOMO.fx;F.visible=doorOpen;if(doorOpen){F.userData.ar.position.y=3.3+Math.sin(t*4)*.18;F.userData.ar.rotation.y=t*2;F.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}}if(DUOMO&&C.id==='mi'&&DUOMO.nodes.door_l){const n=DUOMO.nodes,")
r("const OPT={audio:true,music:true,shake:true,noflash:false,easy:true};","const OPT={audio:true,music:true,shake:true,noflash:false,easy:true,voci:true};")
r("['audio','Suoni'],","['audio','Suoni'],['voci','Voci dei personaggi'],")
open(dst,'w').write(s);print('ok',len(s))

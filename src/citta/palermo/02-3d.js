import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {WATER, CITIES} from '../bologna-napoli/01-dati.js';
import {pick} from '../milano/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, foes, items, AC, snd, noise} from '../../motore/04-stato-audio-input.js';
import {los, burst, COLS} from '../../motore/05-logica.js';
import {WORLD, lam, T3, glbStatic, LBL, geo, box, cyl, sph, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std, mesh, sphG, cylG, ctex} from '../../motore/07-nemici-3d.js';
import {honk, carModel} from '../milano/02-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';

function woof(v=1,at=0){noise(.09,.22*v,900,260,undefined,AC?AC.currentTime+at:0);snd(330,.1,'square',.06*v,-150,at);noise(.09,.18*v,800,220,undefined,AC?AC.currentTime+at+.17:0);snd(300,.1,'square',.05*v,-140,at+.17)}

export function vespaHorn(){for(const d of[0,.16]){snd(880,.12,'square',.05,0,d);snd(1110,.12,'square',.04,0,d)}}

// ---- food: arancine, cannoli, granite
const crumbT=()=>ctex('crumb',64,64,(g,w,h)=>{g.fillStyle='#d88a2a';g.fillRect(0,0,w,h);for(let i=0;i<700;i++){g.fillStyle=pick(['#f0b04a','#b86a1a','#e89a38','#ffd070','#a05a14']);g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}});

function arancina(r=.075){const m=mesh(sphG(r,18,14),std(0xffffff,.8,0,{map:crumbT(),emissive:0x3a1a00,emissiveIntensity:.35}));m.scale.set(1,1.08,1);return m}

function mkArTray(){const g=new THREE.Group(),paper=std(0xf6f2e8,.85),red=std(0xc8302a,.6);g.add(box(.46,.02,.3,paper,0,.01,0),box(.46,.04,.015,red,0,.03,.15),box(.46,.04,.015,red,0,.03,-.15));
  for(const [x,z]of[[-.15,-.06],[0,-.07],[.15,-.06],[-.08,.07],[.08,.07]]){const a=arancina();a.position.set(x,.095,z);g.add(a)}
  const h=arancina(.07);h.position.set(.16,.09,.08);h.scale.y=.8;g.add(h);const ins=mesh(sphG(.045,12,8),std(0xf0d050,.5,0,{emissive:0x403000,emissiveIntensity:.4}),.16,.12,.08);ins.scale.y=.5;g.add(ins);   // one bitten open: rice and ragù
  const lb=new THREE.Mesh(geo('arL',()=>new THREE.PlaneGeometry(.3,.08)),new THREE.MeshLambertMaterial({map:LBL('ARANCINE',90,24,'#f6f2e8','#c8302a',13)}));lb.position.set(0,.03,.158);g.add(lb);return bake(g)}

function cannolo(){const g=new THREE.Group(),shell=std(0xc07a30,.55,0,{emissive:0x2a1000,emissiveIntensity:.3}),ric=std(0xfff8ec,.6,0,{emissive:0x302a20,emissiveIntensity:.3});
  const s=mesh(cylG(.05,.05,.26,18),shell);s.rotation.z=Math.PI/2;g.add(s);for(const x of[-.13,.13]){const e=mesh(sphG(.052,14,10),ric,x,0,0);e.scale.set(.6,1,1);g.add(e)}
  for(let i=0;i<10;i++){const a=Math.random()*6.28;g.add(box(.012,.012,.012,std(pick([0x2a1408,0x1a0a04]),.6),.13*(Math.random()<.5?-1:1)+(Math.random()-.5)*.02,Math.cos(a)*.04,Math.sin(a)*.04))}
  g.add(box(.025,.022,.022,std(0xf07a10,.4),-.145,0,.0),box(.025,.022,.022,std(0x2a9a2a,.4),.145,0,0));for(let i=0;i<8;i++)g.add(box(.012,.004,.012,std(0xffffff,.3),(Math.random()-.5)*.24,.05,(Math.random()-.5)*.05));return g}

function mkCannolo(){const g=new THREE.Group(),plate=std(0xf6f4ee,.22);g.add(cyl(.2,.17,.025,plate,0,.012,0,24),cyl(.16,.15,.008,std(0xc8a0d8,.5),0,.028,0,24));const c=cannolo();c.position.set(0,.085,0);c.rotation.y=.4;g.add(c);const c2=cannolo();c2.scale.setScalar(.7);c2.position.set(-.04,.07,.1);c2.rotation.y=-.6;g.add(c2);return bake(g)}

function mkGranita(col){const g=new THREE.Group(),glass=new THREE.MeshStandardMaterial({color:0xddeeff,roughness:.05,metalness:.1,transparent:true,opacity:.45}),gr=std(col,.85,0,{emissive:col,emissiveIntensity:.18});
  g.add(cyl(.085,.065,.2,glass,0,.1,0,20));g.add(cyl(.08,.062,.17,gr,0,.09,0,20));const top=mesh(sphG(.08,18,10),gr,0,.18,0);top.scale.y=.55;g.add(top);g.add(cyl(.01,.01,.24,std(0xf04040,.4),.03,.24,0,6));
  const bri=std(0xd8902a,.5,0,{emissive:0x2a1000,emissiveIntensity:.3}),b=mesh(sphG(.09,16,12),bri,.2,.07,.02);b.scale.y=.75;g.add(b);g.add(mesh(sphG(.045,12,8),bri,.2,.14,.02));   // la brioscia col tuppo
  g.add(cyl(.17,.16,.015,std(0xf6f4ee,.3),.08,.008,0,22));return bake(g)}

export function mkPaItem(k){return k==='a'?mkArTray():k==='h'?mkCannolo():k==='r'?mkGranita(0xf6f0b0):mkGranita(0x6a1a4a)}

export const mkArShot=()=>{const g=new THREE.Group();g.add(arancina(.085),glowS(0xffb050,.32));return g};

export const mkPallini=()=>{const g=new THREE.Group(),m=std(0x2a2a2c,.3,.9);for(let i=0;i<7;i++)g.add(mesh(sphG(.025,8,6),m,(Math.random()-.5)*.14,(Math.random()-.5)*.1,(Math.random()-.5)*.14));g.add(glowS(0xff8a2a,.55));return g};

// ---- the city in 3D
let TEATRO=null;

let PRET=null;

export let PSEA=null;

function buildPalermo3d(){
  TEATRO=glbStatic('teatro',/^(door_|glow_in)/);if(TEATRO){TEATRO.g.position.set(stato.C.teatro[0],0,stato.C.teatro[1]);TEATRO.g.scale.setScalar(.95);   // the model is 13 wide and 6.1 deep: at .95 it stands inside its cells, with streets all round
    WORLD.add(TEATRO.g);if(TEATRO.nodes.glow_in){TEATRO.nodes.glow_in.visible=false;TEATRO.nodes.glow_in.traverse(o=>{if(o.isMesh)o.material=new THREE.MeshBasicMaterial({color:0xffc060})})}
    const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(16,1.3,4.2);const halo2=glowS(0xffd080,1.1);halo2.position.set(16,.9,4.5);F.add(halo,halo2);
    const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a});const cone=new THREE.Mesh(new THREE.ConeGeometry(.35,.6,4),gm);cone.rotation.x=Math.PI;ar.add(cone,box(.18,.5,.18,gm,0,.5,0));ar.position.set(16,2.6,6.5);F.add(ar);
    const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.5,.5,1);sg.position.set(16,3.6,6.5);F.add(sg);
    const lt=new THREE.PointLight(0xffa040,6,7,1.5);lt.position.set(16,1.2,5.6);F.add(lt);
    for(let k=0;k<6;k++){const s=new THREE.Mesh(new THREE.PlaneGeometry(.25,.6),new THREE.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.55-k*.07,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.set(16,.02,6.4+k*.45);F.add(s)}
    F.position.set(stato.C.teatro[0]-16,0,stato.C.teatro[1]-6);F.userData={ar,halo};F.visible=false;WORLD.add(F);TEATRO.fx=F}
  for(const [x,z,r]of[[-1.5,-2.5,Math.PI/4],[1.5,-2.5,-Math.PI/4],[-1.5,2.5,Math.PI*3/4],[1.5,2.5,-Math.PI*3/4]]){const Q=glbStatic('qcanti');if(Q){Q.g.position.set(stato.C.qc[0]+x,0,stato.C.qc[1]+z);Q.g.rotation.y=r;WORLD.add(Q.g)}}
  PRET=glbStatic('pretoria',/^water$/);if(PRET){PRET.g.position.set(stato.C.pret[0],0,stato.C.pret[1]);WORLD.add(PRET.g);const wt=T3(WATER).clone();wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(3,3);wt.needsUpdate=true;PRET.wt=wt;
    if(PRET.nodes.water)PRET.nodes.water.traverse(o=>{if(o.isMesh){o.material=new THREE.MeshStandardMaterial({map:wt,color:0x9ae4f0,roughness:.06,metalness:.15,transparent:true,opacity:.88,emissive:0x0a3a48,emissiveIntensity:.45});o.castShadow=false}})}
  const PN=glbStatic('pnuova');if(PN){PN.g.position.set(1,0,stato.C.laneMid);WORLD.add(PN.g)}
  const PF=glbStatic('pfelice');if(PF){PF.g.position.set(stato.MW-1,0,stato.C.laneMid);WORLD.add(PF.g)}
  // behind Porta Felice: the Foro Italico and the sea, with Monte Pellegrino on the left
  {const t=ctex('paSea',256,128,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7ab4e4');gr.addColorStop(.55,'#cfe4f2');gr.addColorStop(.56,'#2a74b0');gr.addColorStop(1,'#1a5a90');g.fillStyle=gr;g.fillRect(0,0,w,h);
      g.fillStyle='#a8927a';g.beginPath();g.moveTo(0,72);g.lineTo(30,40);g.lineTo(70,30);g.lineTo(110,46);g.lineTo(130,72);g.fill();for(let i=0;i<60;i++){g.fillStyle='#ffffff55';g.fillRect(Math.random()*w,74+Math.random()*50,4+Math.random()*8,1)}
      g.fillStyle='#f4f4f4';g.beginPath();g.moveTo(180,70);g.lineTo(200,70);g.lineTo(196,76);g.lineTo(182,76);g.fill();g.fillRect(189,58,1,12);g.beginPath();g.moveTo(190,58);g.lineTo(198,68);g.lineTo(190,68);g.fill();
      g.fillStyle='#d8c8a0';g.fillRect(0,110,w,18);for(let x=6;x<w;x+=26){g.fillStyle='#4a6a2a';g.fillRect(x,96,3,14);g.beginPath();g.ellipse(x+1,95,9,3,0,0,7);g.fill()}});
    PSEA=new THREE.Mesh(new THREE.PlaneGeometry(7,3.6),new THREE.MeshBasicMaterial({map:t,fog:false}));PSEA.position.set(stato.MW+2.5,1.8,stato.C.laneMid);PSEA.rotation.y=-Math.PI/2;WORLD.add(PSEA);
    WORLD.add(box(4,.02,4,std(0x8a8478,.9),stato.MW+1,0,stato.C.laneMid))}
  // the Corso: dashed centre line, edge lines and zebra crossings nobody respects
  const wh=lam(0xf0f0ee);for(let x=1.3;x<stato.MW-1.2;x+=.9)WORLD.add(box(.45,.01,.05,wh,x,.006,stato.C.laneMid));for(const z of[stato.C.laneMid-.97,stato.C.laneMid+.97])WORLD.add(box(stato.MW-2.2,.01,.04,wh,stato.MW/2-.1,.006,z));
  for(const x0 of[10,24,40])for(let k=0;k<6;k++)WORLD.add(box(.6,.012,.14,wh,x0,.007,stato.C.laneMid-.85+k*.32));
  // luminarie for Santa Rosalia over Via Maqueda
  const bulbs=[0xfff0b0,0xffc0e0,0xa0e0ff,0xffe060];for(const z of stato.C.lum){const arc=new THREE.Mesh(new THREE.TorusGeometry(1.05,.03,6,24,Math.PI),std(0xf0f0f0,.4,.3));arc.position.set(stato.C.qc[0],1.9,z);WORLD.add(arc);
    for(let i=0;i<=12;i++){const a=i/12*Math.PI;WORLD.add(sph(.045,new THREE.MeshBasicMaterial({color:bulbs[i%4]}),stato.C.qc[0]+Math.cos(a)*1.05,1.9+Math.sin(a)*1.05,z))}for(const s of[-1,1])WORLD.add(cyl(.025,.03,1.9,std(0xf0f0f0,.4,.3),stato.C.qc[0]+s*1.05,.95,z,6))}
  // two Apes parked any old how
  for(const [x,z,r]of stato.C.apes){const c=carModel('ape');c.position.set(x,0,z);c.rotation.y=r;WORLD.add(c)}}

// ---- the Corso's traffic never goes past Porta Felice, where there is only the sea: it makes a U-turn before the gate
// and comes back; having left through Porta Nuova, on the other side, it comes in again from there
function giraAllaMarina(c,dt){
  const [andata,ritorno]=stato.C.lanes,x=stato.MW-2.8,r=(ritorno.y-andata.y)/2;
  if(c.dir<0&&c.x>stato.MW){ // the engine sent a car that left westwards round to the sea side
    c.x=Math.min(-3,...stato.CARS.filter(o=>o!==c&&o.lane===0).map(o=>o.x-2.2));c.lane=0;c.dir=andata.dir;c.ly=andata.y}
  if(c.giro==null){if(c.dir<0||c.x<x)return;c.giro=0}
  c.giro=Math.min(Math.PI,c.giro+Math.max(c.v,1.2)*dt/r);
  c.x=x+Math.sin(c.giro)*r;c.y=andata.y+(1-Math.cos(c.giro))*r;
  if(c.giro===Math.PI){c.giro=null;c.x=x;c.lane=1;c.dir=ritorno.dir;c.ly=ritorno.y}}

// ---- the stray dogs: idle where you find them, then a wagging line behind you
const DOGC=[0xc8945a,0x2e2622,0xe8dcc6,0x9a6a3a,0xb8a080,0x5a4636,0xd8b070];

function paDogInit(it){const u=it.m.userData;u.init=1;const c=DOGC[it.di%DOGC.length];it.m.traverse(o=>{if(o.isMesh){const ms=[].concat(o.material).map(x=>{if(x.name==='fur'){x=x.clone();x.color.setHex(c)}else if(x.name==='furdk'&&it.di%3===1){x=x.clone();x.color.setHex(0xe8dcc6)}return x});o.material=Array.isArray(o.material)?ms:ms[0]}});u.h=Math.random()*6}

function paDogPose(it,t,mv,excite){const u=it.m.userData,n=u.nodes||{};if(n.tail)n.tail.rotation.y=Math.sin(t*(excite?24:9)+it.di)*(excite?.7:.4);
  const sw=mv?Math.sin(t*16+it.di)*.6:0;if(n.leg_fl){n.leg_fl.rotation.z=sw;n.leg_br.rotation.z=sw;n.leg_fr.rotation.z=-sw;n.leg_bl.rotation.z=-sw}if(n.head)n.head.rotation.x=mv?0:Math.sin(t*1.3+it.di)*.18}

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.buildPalermo3d=buildPalermo3d;
}

// run once, in the order listed in main.js
export function avvia(){
// ---------- Palermo: models, props, pickups, monuments, motorini, traffic and the stray dogs ----------
Object.assign(COLS,{mf:[0xff201c1c,0xff3a3a3a,0xfff0f0f0,0xff20a0ff],pc:[0xff141414,0xfff4f4f4,0xff40c0f0,0xff70a0d0],mt:[0xffe6e6ea,0xff2a20c0,0xff141414,0xff20c0f0],ar:[0xff30a0e8,0xff1a70c8,0xff70d0ff,0xff1a4a8a],pl:[0xff2aa0ff,0xff3a3a3a,0xff80e0ff]});
Object.assign(WAKE,{mf:()=>{snd(110,.3,'sawtooth',.06,-30);const q=frase(stato.C.brag);talk(q,'mf');if(stato.msgT<=0)stato.say('«'+q+'»',2.2)},
  pc:()=>{snd(1500,.08,'sine',.08);snd(1200,.14,'sine',.08,0,.1);if(Math.random()<.7){const q=frase(stato.C.pline);talk(q,'pc');if(stato.msgT<=0)stato.say('«'+q+'»',1.8)}},mt:()=>vespaHorn()});
{const PW=MODELS.w,PS=MODELS.s;Object.assign(MODELS,{
  mf:()=>fromGLB('mafioso',PW,1.08,true),
  pc:()=>fromGLB('picciotto',PW,1.02,true),
  mt:()=>fromGLB('motorino',PS,1.05)})}
// ---- props
Object.assign(PROPS,{
  pa(){const g=new THREE.Group(),bark=std(0x8a7458,.9),leaf=std(0x3e6e2a,.7),leaf2=std(0x5a8a34,.7);let x=0,y=0;for(let i=0;i<9;i++){const c=cyl(.085-i*.003,.1-i*.003,.4,bark,x,y+.2,0,10);g.add(c);g.add(cyl(.1-i*.003,.1-i*.003,.04,std(0x6a5640,.9),x,y+.38,0,10));y+=.38;x+=.012*i}
    for(let i=0;i<12;i++){const a=i/12*6.28,f=new THREE.Group();f.position.set(x,y+.05,0);f.rotation.y=a;const fr=box(.9,.02,.16,i%2?leaf:leaf2,.45,0,0);fr.rotation.z=-.5;f.add(fr);const tip=box(.5,.02,.1,i%2?leaf2:leaf,.98,-.33,0);tip.rotation.z=-1;f.add(tip);g.add(f)}
    for(let i=0;i<6;i++)g.add(sph(.04,std(0xd8902a,.6),x+Math.cos(i)*.12,y-.08,Math.sin(i)*.12));return g},
  ki(){const g=new THREE.Group(),grn=std(0x2a5a3a,.5,.3),wood=std(0x8a5a2a,.6),gold=std(0xd8b048,.3,.8),gl=new THREE.MeshStandardMaterial({color:0xcfe8f0,roughness:.05,transparent:true,opacity:.5});
    g.add(cyl(.62,.66,.1,std(0xd8ccb0,.8),0,.05,0,8),cyl(.56,.56,.9,wood,0,.55,0,8),cyl(.57,.57,.5,gl,0,1.2,0,8));for(let i=0;i<8;i++){const a=i/8*6.28+Math.PI/8;g.add(box(.04,1.5,.04,grn,Math.cos(a)*.57,.85,Math.sin(a)*.57))}
    g.add(cyl(.72,.62,.12,grn,0,1.5,0,8));const r=new THREE.Mesh(geo('kir',()=>new THREE.ConeGeometry(.75,.6,8)),grn);r.position.y=1.86;g.add(r);g.add(sph(.12,gold,0,2.2,0),cyl(.02,.02,.3,gold,0,2.35,0,6));
    const s=new THREE.Mesh(geo('kis',()=>new THREE.BoxGeometry(.9,.18,.02)),[grn,grn,grn,grn,new THREE.MeshLambertMaterial({map:LBL('SELTZ · LIMONE E SALE',128,26,'#2a5a3a','#f0d890',12)}),new THREE.MeshLambertMaterial({map:LBL('SELTZ · LIMONE E SALE',128,26,'#2a5a3a','#f0d890',12)})]);s.position.set(0,1.62,.62);g.add(s);
    for(let i=0;i<6;i++)g.add(cyl(.03,.03,.16,std([0xf0d040,0xe86a1a,0x9ad04a][i%3],.3),-.3+i*.12,1.06,.55,8));return g},
  st(o){const g=new THREE.Group(),wood=std(0x8a6a42,.8),tarp=std(pick([0xc8202a,0x2a5aa8,0xe8a020]),.8,0,{side:THREE.DoubleSide});
    g.add(box(1.1,.06,.6,wood,0,.62,0));for(const [x,z]of[[-.5,-.26],[.5,-.26],[-.5,.26],[.5,.26]])g.add(box(.05,.62,.05,wood,x,.31,z));for(const x of[-.52,.52])g.add(box(.04,1.5,.04,std(0x888888,.4,.6),x,.75,-.3));
    const aw=box(1.25,.02,.8,tarp,0,1.48,.05);aw.rotation.x=-.22;g.add(aw);
    const cols=[[0xf0d020,0xf0c010],[0xf07a10,0xe86a0a],[0x4a7a2a,0x3a6a20]];for(let k=0;k<3;k++){const cr=box(.32,.12,.44,std(0xb08a5a,.9),-.36+k*.36,.71,0);g.add(cr);const c=cols[k];for(let i=0;i<9;i++)g.add(sph(.045,std(c[i%2],.45),-.36+k*.36+(Math.random()-.5)*.22,.8+Math.random()*.03,(Math.random()-.5)*.32))}
    // a swordfish head pointing at the sky, the market's mascot
    const sw=new THREE.Group(),sk=std(0x6a7a8a,.35,.4);const hd=new THREE.Mesh(geo('swh',()=>new THREE.ConeGeometry(.12,.35,12)),sk);sw.add(hd);const sword=new THREE.Mesh(geo('sws',()=>new THREE.ConeGeometry(.025,.7,8)),sk);sword.position.y=.5;sw.add(sword);sw.add(sph(.025,std(0x101010,.2),.06,.03,.07));sw.position.set(.42,.92,-.18);g.add(sw);
    const sg=new THREE.Mesh(geo('stsg',()=>new THREE.PlaneGeometry(.34,.18)),new THREE.MeshLambertMaterial({map:LBL(pick(['€ 1 U CHILU','PREZZI BASSI','LIMUNI!','ACCATTATI!']),96,48,'#f8f4e8','#c8202a',14),side:THREE.DoubleSide}));sg.position.set(-.2,.98,.31);sg.rotation.x=-.3;g.add(sg);
    g.add(sph(.05,new THREE.MeshBasicMaterial({color:0xffe8a0}),0,1.36,.1));g.rotation.y=o&&o.rot||0;return g},
  tv(){const g=new THREE.Group(),w=std(0xf4f4f2,.4),t=std(0xd8d8d8,.35,.5);g.add(cyl(.22,.22,.02,t,0,.6,0,18),cyl(.02,.02,.6,t,0,.3,0,8),cyl(.14,.14,.02,t,0,.01,0,12));
    for(const s of[-1,1]){const c=new THREE.Group();c.add(box(.3,.03,.3,w,0,.36,0),box(.03,.34,.3,w,-.15,.55,0));for(const [x,z]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]])c.add(box(.025,.36,.025,w,x,.18,z));c.position.x=s*.42;c.rotation.y=s>0?Math.PI:0;g.add(c)}
    const gr=mkGranita(0xf6f0b0);gr.position.set(-.05,.61,0);gr.scale.setScalar(.8);g.add(gr);return g}});
CITIES.pa.col.live=function(it,t){const m=it.m,u=m.userData;if(!u.init)paDogInit(it);const dx=P.x-it.x,dy=P.y-it.y,d=Math.hypot(dx,dy),tg=d<6?Math.atan2(dy,dx):u.h;
  m.position.set(it.x,0,it.y);let da=-tg-m.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));m.rotation.y+=da*.06;paDogPose(it,t,false,d<4);
  m.children[0].position.y=d<3?Math.abs(Math.sin(t*8+it.di))*.06:0;m.children[2].material.opacity=.14+.1*Math.sin(t*4+it.x)};
CITIES.pa.onNew=function(){stato.PADOG=[];P.trail=[];P.dogSay=0;let k=0;for(const it of items)if(it.k==='q')it.di=k++;
  let i=0;for(const f of foes)if(f.k==='mt'){const R=stato.C.moto[i++%stato.C.moto.length];f.path=R;f.mu=0;f.mdir=1;f.mv=0;f.pz=.2+Math.random()*.6;f.x=R[0];f.y=R[1];f.awake=true;f.hk=0}
  // two more cars, coming in from Porta Nuova
  const [L]=stato.C.lanes;for(const x of[-7,-10])stato.CARS.push({lane:0,y:L.y,dir:L.dir,x,v:3,vmax:3+Math.random()*3,type:pick(stato.C.carTypes),on:true,honk:0});
  for(const c of stato.CARS){c.ly=stato.C.lanes[c.lane].y;c.ph=Math.random()*6;c.t2=Math.random()*3}};
CITIES.pa.onUpdate=function(dt){
  // chaos on the Corso: everyone swerves, brakes and floors it for no reason
  for(const c of stato.CARS){c.t2-=dt;if(c.t2<=0){c.t2=1.2+Math.random()*2.6;c.vmax=1.6+Math.random()*5.6;if(Math.random()<.25&&Math.abs(P.y-stato.C.laneMid)<6)honk(c.type,.5)}
    // the swerving dies down before the U-turn
    c.y=c.ly+Math.sin(c.x*.7+c.ph)*.17*Math.min(1,Math.max(0,stato.MW-2.8-c.x)/2);giraAllaMarina(c,dt)}
  // adopted dogs follow your footsteps
  const tr=P.trail,lp=tr[tr.length-1];if(!lp||Math.hypot(P.x-lp[0],P.y-lp[1])>.12){tr.push([P.x,P.y]);if(tr.length>600)tr.shift()}
  for(const it of items)if(it.k==='q'&&it.got&&!it.fol){it.fol={it,x:it.x,y:it.y,v:0,h:0};stato.PADOG.push(it.fol);woof(1);woof(.8,.45);burst(it.x,it.y,.5,30,[0xffb070ff,0xff8a50ff,0xffffffff],2.4,.9);P.dogSay=4}
  stato.PADOG.forEach((dg,i)=>{const j=tr.length-1-(i+1)*5;let tx=dg.x,ty=dg.y;if(j>=0){tx=tr[j][0];ty=tr[j][1]}const ex=tx-dg.x,ey=ty-dg.y,e=Math.hypot(ex,ey),sp=Math.min(e,Math.max(3.6,e*4)*dt);
    if(e>.02){dg.x+=ex/e*sp;dg.y+=ey/e*sp;dg.h=Math.atan2(ey,ex)}dg.v=sp/Math.max(dt,1e-4)});
  // strays bark when you come close
  P.dogSay-=dt;if(P.dogSay<=0)for(const it of items){if(it.k!=='q'||it.got)continue;const d=Math.hypot(it.x-P.x,it.y-P.y);if(d<4.5&&los(P.x,P.y,it.x,it.y)){P.dogSay=7;woof(.8);if(stato.msgT<=0)stato.say(`Un cane randagio ti scodinzola: avvicinati per adottarlo`,2);break}}};
CITIES.pa.onRender=function(t){
  if(PRET&&PRET.wt)PRET.wt.offset.set(t*.03,Math.sin(t*.6)*.04);
  if(TEATRO){if(TEATRO.fx){const F=TEATRO.fx;F.visible=stato.doorOpen;if(stato.doorOpen){F.userData.ar.position.y=2.6+Math.sin(t*4)*.18;F.userData.ar.rotation.y=t*2;F.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}}
    const n=TEATRO.nodes;if(n.door_l){const tg=stato.doorOpen?1.35:0;n.door_l.rotation.y+=(tg-n.door_l.rotation.y)*.04;n.door_r.rotation.y=-n.door_l.rotation.y;if(n.glow_in)n.glow_in.visible=stato.doorOpen}}
  // motorini face where they ride, lean a little, riders bounce
  for(const f of foes){if(f.k!=='mt'||f.dead||!f.m||!f.path)continue;const R=f.path,a=Math.atan2((R[3]-R[1])*f.mdir,(R[2]-R[0])*f.mdir);f.m.rotation.y=-a;f.m.rotation.x=0;f.m.position.y=Math.abs(Math.sin(t*14+f.ph))*.02*(f.mv>1?1:0)}
  for(const dg of stato.PADOG){const it=dg.it,m=it.m;if(!m)continue;if(!m.userData.init)paDogInit(it);m.visible=true;m.children[1].visible=false;m.children[2].visible=false;m.children[0].position.y=dg.v>.3?Math.abs(Math.sin(t*12+it.di))*.04:0;
    m.position.set(dg.x,0,dg.y);let da=-dg.h-m.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));m.rotation.y+=da*.2;paDogPose(it,t,dg.v>.3,true)}};
}

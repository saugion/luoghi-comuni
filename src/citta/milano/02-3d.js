import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {rnd} from '../../motore/01-opzioni.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {pick} from './01-dati.js';
import {talk} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {snd} from '../../motore/04-stato-audio-input.js';
import {COLS} from '../../motore/05-logica.js';
import {RND, WORLD, lam, glowM, glbStatic, LBL, geo, box, cyl, sph, mergeByMat, bake, MODELS, mkMorta, mkBox, PROPS} from '../../motore/06-render-base.js';
import {mkBaba, mkPizzaBox} from '../napoli/02-3d.js';
import {std, mesh, GLB} from '../../motore/07-nemici-3d.js';
import {mkRomaItem} from '../roma/02-3d.js';
import {mkPaItem} from '../palermo/02-3d.js';
import {mkVeItem, fromGLB, glowS} from '../venezia/02-3d.js';
import {mkCaItem} from '../cagliari/02-3d.js';
import {mkFiItem} from '../firenze/02-3d.js';
import {mkBaItem} from '../bari/02-3d.js';

export let DUOMO, CLIP;
export function honk(t,v=1){const f={taxi:440,suv:330,panda:520,lambo:600}[t]||440;for(const d of[0,.2]){snd(f,.15,'square',.05*v,0,d);snd(f*1.26,.15,'square',.04*v,0,d)}}

function buildMilano3d(){
  DUOMO=glbStatic('duomo',/^(door_|glow_in)/);if(DUOMO){DUOMO.g.position.set(stato.C.mpos[0],0,stato.C.mpos[1]);DUOMO.g.rotation.y=Math.PI;WORLD.add(DUOMO.g);if(DUOMO.nodes.glow_in){DUOMO.nodes.glow_in.visible=false;DUOMO.nodes.glow_in.traverse(o=>{if(o.isMesh)o.material=new THREE.MeshBasicMaterial({color:0xffb040})})}
    const F=new THREE.Group(),halo=glowS(0xffa030,3.2);halo.position.set(22.6,1.3,17.5);const halo2=glowS(0xffd080,1.6);halo2.position.set(22.4,.9,17.5);F.add(halo,halo2);
    const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a});const cone=new THREE.Mesh(new THREE.ConeGeometry(.35,.6,4),gm);cone.rotation.x=Math.PI;ar.add(cone,box(.18,.5,.18,gm,0,.5,0));ar.position.set(21.9,3.3,17.5);F.add(ar);
    const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.5,.5,1);sg.position.set(21.9,4.3,17.5);F.add(sg);
    const lt=new THREE.PointLight(0xffa040,6,7,1.5);lt.position.set(22.2,1.2,17.5);F.add(lt);
    for(let k=0;k<6;k++){const s=new THREE.Mesh(new THREE.PlaneGeometry(.6,.25),new THREE.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.55-k*.07,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.set(22.6-k*.45,.02,17.5);F.add(s)}
    F.position.set(stato.C.mpos[0]-23,0,stato.C.mpos[1]-17.5);F.userData={ar,halo};F.visible=false;WORLD.add(F);DUOMO.fx=F}
  const TRy=stato.C.tramRow+.5,rl=std(0x9a9aa2,.35,.8);for(const dz of[-.2,.2])WORLD.add(box(stato.MW-2.2,.025,.05,rl,stato.MW/2-.1,.013,TRy+dz));
  WORLD.add(box(stato.MW-1,.015,.015,lam(0x222222),stato.MW/2,1.75,TRy));for(let x=2;x<stato.MW-1;x+=4){const p=cyl(.035,.045,1.95,lam(0x2a2a30),x+.5,.97,TRy+1.1,6);p.castShadow=true;WORLD.add(p,box(.03,.03,1.15,lam(0x2a2a30),x+.5,1.82,TRy+.55))}
  const wh=lam(0xf0f0ee);for(let x=1.3;x<stato.MW-1.2;x+=.9)WORLD.add(box(.45,.01,.05,wh,x,.006,stato.C.laneMid-1+.0));for(const z of[stato.C.laneMid-1.97,stato.C.laneMid-.03])WORLD.add(box(stato.MW-2.2,.01,.04,wh,stato.MW/2-.1,.006,z));
  for(const x0 of stato.C.zebra)for(let k=0;k<6;k++)WORLD.add(box(.6,.012,.14,wh,x0,.007,stato.C.laneMid-1.85+k*.32));
  // a few cars parked in second row along the apse street, because of course
  for(const [x,z,ty,r]of stato.C.parked){const c=carModel(ty);c.position.set(x,0,z);c.rotation.y=r;WORLD.add(c)}}

function mkSfoglia(){const g=new THREE.Group(),gold=new THREE.MeshStandardMaterial({color:0xd89a48,roughness:.45,emissive:0x2a1400});g.add(cyl(.2,.2,.02,lam(0xf4f0ea),0,.01,0,24));for(let i=0;i<7;i++){const r=.16-i*.017,t=new THREE.Mesh(new THREE.TorusGeometry(r,.022,8,20,Math.PI),gold);t.rotation.x=-Math.PI/2;t.rotation.z=0;t.scale.set(1,1.35,1);t.position.set(0,.04+i*.012,-.06+i*.018);g.add(t)}for(let i=0;i<9;i++)g.add(sph(.012,lam(0xffffff,{emissive:0x505050}),(rnd()-.5)*.2,.12,(rnd()-.3)*.12));return bake(g)}

function mkColl(){const S=glbStatic(stato.C.col.mdl,stato.C.col.keep);let g;if(S){g=S.g;g.scale.setScalar(stato.C.col.sc);g.traverse(o=>{if(o.isMesh)o.castShadow=false})}else{g=new THREE.Group();g.add(sph(.15,lam(0xffd040,{emissive:0x604000}),0,.15,0))}const w=new THREE.Group();w.add(g);const halo=glowS(0xffe070,1.3);halo.position.y=.25;w.add(halo);const beam=new THREE.Mesh(new THREE.CylinderGeometry(.09,.2,3,16,1,true),new THREE.MeshBasicMaterial({color:0xffe070,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));beam.position.y=1.5;w.add(beam);w.userData.coll=1;w.userData.nodes=S?S.nodes:{};return w}

function mkItem3(it){if(it.k==='q'){it.m=mkColl();stato.ENTS.add(it.m);return}it.m=stato.C.id==='ba'?mkBaItem(it.k):stato.C.id==='fi'?mkFiItem(it.k):stato.C.id==='ca'?mkCaItem(it.k):stato.C.id==='ve'?mkVeItem(it.k):stato.C.id==='pa'?mkPaItem(it.k):stato.C.id==='rm'?mkRomaItem(it.k):stato.C.id==='mi'?(it.k==='a'?mkCotoBox():it.k==='r'?mkRisotto():mkPanettone()):stato.C.id==='na'?(it.k==='h'?mkBaba():it.k==='r'?mkSfoglia():mkPizzaBox()):(it.k==='h'?mkMorta():bake(mkBox()));it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k!=='a'?0xff90a0:0xffc060,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}

export function carModel(type){const w=new THREE.Group(),src=GLB[type];w.userData={type,wheels:[]};if(RND)RND.localClippingEnabled=true;
  if(!src){w.add(box(1.1,.35,.48,lam(0x888888),0,.28,0));return w}
  const root=src.clone(true);root.updateMatrixWorld(true);const g=new THREE.Group(),st=[];
  for(const c of[...root.children]){if(/^wheel_/.test(c.name)){g.add(c);w.userData.wheels.push(c);continue}c.traverse(o=>{if(o.isMesh)st.push([o,o.matrixWorld.clone()])})}
  for(const m of mergeByMat(st))g.add(m);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;for(const x of[].concat(o.material))x.clippingPlanes=CLIP}});g.scale.setScalar(.8);w.add(g);return w}

function mkPanettone(){const g=new THREE.Group(),paper=new THREE.MeshStandardMaterial({map:LBL('MILANO',96,32,'#4a2a60','#f0c040',12),roughness:.6}),crust=std(0xb8682a,.5),top=std(0xd8902e,.45);
  g.add(cyl(.15,.15,.16,paper,0,.08,0,24));const d=mesh(geo('pantop',()=>new THREE.SphereGeometry(.16,24,12,0,Math.PI*2,0,Math.PI/2)),crust,0,.16,0);d.scale.y=.85;g.add(d);
  for(let i=0;i<4;i++){const c=box(.16,.012,.03,top,0,.29,0);c.rotation.y=i*Math.PI/4;g.add(c)}for(let i=0;i<8;i++){const a=i*.8;g.add(sph(.012,lam(0x3a1a08),Math.cos(a)*.1,.22,Math.sin(a)*.1))}return bake(g)}

function mkRisotto(){const g=new THREE.Group(),plate=std(0xf6f4ee,.25),rice=std(0xf0c020,.55,0,{emissive:0x3a2a00,emissiveIntensity:.4});
  g.add(cyl(.22,.18,.03,plate,0,.015,0,28));const r=mesh(geo('rice',()=>new THREE.SphereGeometry(.16,24,10,0,Math.PI*2,0,Math.PI/2)),rice,0,.03,0);r.scale.y=.32;g.add(r);
  for(let i=0;i<14;i++){const a=Math.random()*6.28,d=Math.random()*.12;g.add(sph(.012,rice,Math.cos(a)*d,.06,Math.sin(a)*d))}g.add(box(.03,.008,.02,lam(0x2a8a2a),.03,.085,.02),box(.02,.008,.03,lam(0x2a8a2a),-.04,.08,-.03));return bake(g)}

function cotoletta(s=1){const g=new THREE.Group(),br=std(0xd28a2a,.7,0,{emissive:0x2a1000,emissiveIntensity:.3}),d=mesh(geo('coto',()=>new THREE.CylinderGeometry(.11,.11,.022,20)),br);d.scale.set(1.35*s,1,.9*s);g.add(d);
  const b=cyl(.012,.012,.12,std(0xf4efe4,.5),.17*s,0,0,8);b.rotation.z=Math.PI/2;g.add(b,sph(.018,std(0xf4efe4,.5),.23*s,0,0));for(let i=0;i<10;i++)g.add(sph(.009,std(0xa8621a,.8),(Math.random()-.5)*.24*s,.012,(Math.random()-.5)*.14*s));return g}

function mkCotoBox(){const g=new THREE.Group();g.add(box(.42,.025,.3,std(0xe8e4da,.4),0,.0125,0),box(.42,.04,.02,std(0xd8d4ca,.4),0,.03,-.15),box(.42,.04,.02,std(0xd8d4ca,.4),0,.03,.15));
  for(const [x,z,r]of[[-.08,-.03,.3],[.09,.04,-.2],[.0,.02,.1]]){const c=cotoletta(.75);c.position.set(x,.05+(x===0?.025:0),z);c.rotation.y=r;g.add(c)}g.add(sph(.035,std(0xf0e040,.4),.16,.06,-.1));return bake(g)}

export const mkCotoShot=()=>{const g=cotoletta(1);g.add(glowS(0xffb050,.3));return g};

export const mkBanco=()=>{const g=new THREE.Group();const m=new THREE.MeshLambertMaterial({map:LBL('€ 500',48,24,'#c898d8','#5a2a7a',10),emissive:0x301040});const bg=geo('bnote',()=>new THREE.BoxGeometry(.16,.01,.08));for(let i=0;i<3;i++){const b=new THREE.Mesh(bg,m);b.position.y=i*.014;b.rotation.y=i*.25;g.add(b)}g.add(glowS(0xe0a0ff,.25));return g};

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.buildMilano3d=buildMilano3d;
stato.mkItem3=mkItem3;
}

// run once, in the order listed in main.js
export function avvia(){
// ---------- Milano: props, pickups, cars, models, 3D extras ----------
Object.assign(COLS,{z:[0xff181818,0xfff0f0f0,0xff30c0ff],i:[0xff401c14,0xfff8f8f8,0xff30c0ff,0xffd080b0],ct:[0xff2a8ad8,0xff1a6ab0,0xff8ad8ff],bn:[0xffd080b0,0xfff0c0e0,0xffffffff]});
Object.assign(WAKE,{z:()=>{snd(300,.08,'square',.06);snd(240,.12,'square',.06,0,.1);if(Math.random()<.6){const q=pick(stato.C.zline);talk(q,'z');if(stato.msgT<=0)stato.say('«'+q+'»',1.8)}},i:()=>{[1319,1568,1319,1760].forEach((f,k)=>snd(f,.1,'sine',.05,0,k*.12));const q=pick(stato.C.brag);talk(q,'i');if(stato.msgT<=0)stato.say('«'+q+'»',2)}});
Object.assign(CITIES.mi,{hit:{taxi:'Investito da un taxi: e ti ha pure chiesto 30 euro',suv:'Investito da un SUV che cercava parcheggio in doppia fila',panda:'Investito da una utilitaria: piccola ma cattiva',lambo:"Investito da una supercar: era di un imprenditore"}});
DUOMO=null;
stato.TRAM3M=null;
CLIP=[new THREE.Plane(new THREE.Vector3(1,0,0),-1.02),new THREE.Plane(new THREE.Vector3(-1,0,0),stato.MW-1.02)];
Object.assign(PROPS,{
  xt(){const g=new THREE.Group(),gr=std(0x1f5a32,.8),gold=std(0xffd040,.3,.9,{emissive:0x6a4a00,emissiveIntensity:.6});g.add(cyl(.5,.6,.3,std(0x7a1a1a,.6),0,.15,0,16),cyl(.06,.08,.5,lam(0x5a3a1a),0,.45,0,8));
    for(let i=0;i<5;i++){const r=1.3-i*.24,c=new THREE.Mesh(geo('xtc'+i,()=>new THREE.ConeGeometry(r,.9,18)),gr);c.position.y=.95+i*.5;c.castShadow=true;g.add(c)}
    const cols=[0xff3030,0xffd040,0x40a0ff,0xffffff];for(let i=0;i<46;i++){const h=.6+Math.random()*2.4,r=(1.35-(h-.5)*.42)*.98,a=Math.random()*6.28;g.add(sph(.028,glowM(cols[i%4]),Math.cos(a)*r,h,Math.sin(a)*r))}
    const st=new THREE.Mesh(geo('star',()=>new THREE.OctahedronGeometry(.18)),gold);st.position.y=3.5;g.add(st,glowS(0xffe080,.9));g.children[g.children.length-1].position.y=3.5;return g},
  pn(){const g=new THREE.Group(),s=std(0xa8a49c,.85);g.add(cyl(.14,.15,.14,s,0,.07,0,18));const d=mesh(geo('pnd',()=>new THREE.SphereGeometry(.14,18,10,0,Math.PI*2,0,Math.PI/2)),s,0,.14,0);g.add(d);return g},
  ap(){const g=new THREE.Group(),met=std(0x2a2a2e,.4,.7),top=std(0xf4f0e8,.5),ora=new THREE.MeshStandardMaterial({color:0xff6a10,roughness:.1,transparent:true,opacity:.85,emissive:0x501800});
    g.add(cyl(.3,.3,.03,top,0,.5,0,20),cyl(.025,.025,.5,met,0,.25,0,8),cyl(.15,.15,.02,met,0,.01,0,16));
    for(const s of[-1,1]){const c=new THREE.Group();c.add(box(.26,.03,.26,std(0xc8b090,.7),0,.3,0),box(.03,.3,.26,met,-.13*s,.45,0));for(const [x,z]of[[-.11,-.11],[.11,-.11],[-.11,.11],[.11,.11]])c.add(box(.02,.3,.02,met,x,.15,z));c.position.set(s*.45,0,0);g.add(c)}
    for(const [x,z]of[[.1,.06],[-.08,-.1]]){g.add(cyl(.035,.025,.09,ora,x,.56,z,10),sph(.015,lam(0x40a030),x+.02,.61,z))}g.add(box(.12,.02,.12,lam(0xe8c060),.0,.52,.1));return g}});
{const PW=MODELS.w;Object.assign(MODELS,{z:()=>fromGLB('maranza',PW,1.02,true),i:()=>fromGLB('impr',PW,1.04,true),mo:()=>fromGLB('modella',PW,.85,true)})}
}

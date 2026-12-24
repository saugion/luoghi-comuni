import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {WATER, CITIES} from '../bologna-napoli/01-dati.js';
import {pick} from '../milano/01-dati.js';
import {talk} from '../../motore/03-voci.js';
import {WAKE, hsh} from '../../motore/03b-carica-mappa.js';
import {P, foes, snd, noise} from '../../motore/04-stato-audio-input.js';
import {burst, COLS} from '../../motore/05-logica.js';
import {CAM, WORLD, lam, T3, glbStatic, LBL, geo, box, cyl, sph, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std, mesh, sphG, rbox2, ctex} from '../../motore/07-nemici-3d.js';
import {carModel} from '../milano/02-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';

function grunt(v=1){noise(.3,.12*v,420,90);snd(95,.25,'sawtooth',.07*v,-35);snd(70,.3,'square',.05*v,-20,.12)}

const guanT=()=>ctex('guan',64,64,(g,w,h)=>{for(let i=0;i<8;i++){g.fillStyle=i%2?'#c85a62':'#f6eee2';g.fillRect(0,i*8,w,8)}g.fillStyle='#e89a9a';for(let i=0;i<30;i++)g.fillRect(Math.random()*w,Math.random()*h,3,1);g.fillStyle='#5a2e1a';g.fillRect(0,0,w,6);g.fillStyle='#1a1a1a';for(let i=0;i<40;i++)g.fillRect(Math.random()*w,Math.random()*6,1,1)});

function guanciale(l=.3,h=.09,d=.16){const t=guanT(),side=std(0xffffff,.55,0,{map:t}),top=std(0x6a3a22,.8),pep=std(0x141414,.9);const m=new THREE.Mesh(geo('gb'+l+h+d,()=>new THREE.BoxGeometry(l,h,d)),[side,side,top,side,side,side]);m.position.y=h/2;const g=new THREE.Group();g.add(m);return g}

function mkGuanBoard(){const g=new THREE.Group(),wood=std(0x9a6a3a,.7);g.add(box(.44,.03,.28,wood,0,.015,0),box(.08,.03,.06,wood,.26,.015,0));const s=guanciale(.26,.09,.15);s.position.set(-.04,.03,0);g.add(s);
  for(const [x,z,r]of[[.12,.07,.3],[.13,-.06,-.2]]){const c=guanciale(.12,.018,.05);c.position.set(x,.03,z);c.rotation.y=r;g.add(c)}const k=box(.16,.008,.03,std(0xd8d8dc,.2,.9),-.06,.04,-.11);k.rotation.y=.2;g.add(k);return bake(g)}

function pastaPlate(sauce,bits,spr,sprN){const g=new THREE.Group(),plate=std(0xf6f4ee,.22),rim=std(0x2a4a8a,.4),pm=std(sauce,.45,0,{emissive:sauce,emissiveIntensity:.15});
  g.add(cyl(.22,.17,.03,plate,0,.015,0,28));const r=mesh(geo('prim',()=>new THREE.TorusGeometry(.205,.007,6,32)),rim,0,.031,0);r.rotation.x=Math.PI/2;g.add(r);
  const nest=mesh(sphG(.13),pm,0,.04,0);nest.scale.set(1,.42,1);g.add(nest);
  for(let i=0;i<10;i++){const t=mesh(geo('pt'+i,()=>new THREE.TorusGeometry(.045+i*.009,.009,5,24,Math.PI*1.5)),pm,0,.06+Math.random()*.035,0);t.rotation.set(Math.PI/2+(Math.random()-.5)*.7,(Math.random()-.5)*.5,Math.random()*6);g.add(t)}
  if(bits)for(let i=0;i<6;i++){const a=i*1.1,d=.04+Math.random()*.06,c=guanciale(.035,.022,.03);c.position.set(Math.cos(a)*d,.09+Math.random()*.02,Math.sin(a)*d);c.rotation.y=a;g.add(c)}
  const sm=std(spr,.8);for(let i=0;i<sprN;i++){const a=Math.random()*6.28,d=Math.random()*.11;g.add(box(.008,.006,.008,sm,Math.cos(a)*d,.1+Math.random()*.02,Math.sin(a)*d))}
  const f=box(.012,.004,.16,std(0xc8c8cc,.2,.9),.13,.04,.02);f.rotation.y=.5;g.add(f);return bake(g)}

export function mkRomaItem(k){return k==='a'?mkGuanBoard():k==='r'?pastaPlate(0xc8361c,1,0xfff6e0,26):k==='e'?pastaPlate(0xf0e4c0,0,0x141414,60):pastaPlate(0xf0c850,1,0x141414,34)}

export const mkGuaShot=()=>{const g=new THREE.Group(),s=guanciale(.18,.03,.07);s.position.y=-.015;g.add(s,glowS(0xffc0a0,.3));return g};

let TREVI=null;

let COLO=null;

let ARCO=null;

function buildRoma3d(){
  TREVI=glbStatic('trevi',/^(water|cascade)$/);if(TREVI){TREVI.g.position.set(stato.C.trevi[0],0,stato.C.trevi[1]);WORLD.add(TREVI.g);
    const wt=T3(WATER).clone();wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(3,1.2);wt.needsUpdate=true;
    if(TREVI.nodes.water)TREVI.nodes.water.traverse(o=>{if(o.isMesh){o.material=new THREE.MeshStandardMaterial({map:wt,color:0x9ae4f0,roughness:.06,metalness:.15,transparent:true,opacity:.9,emissive:0x0a3a48,emissiveIntensity:.5});o.receiveShadow=true;o.castShadow=false}});
    const ct=ctex('cascT',32,64,(g,w,h)=>{g.fillStyle='rgba(220,245,255,.55)';g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.fillStyle=`rgba(255,255,255,${.4+Math.random()*.5})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,6+Math.random()*14)}});ct.wrapS=ct.wrapT=THREE.RepeatWrapping;
    if(TREVI.nodes.cascade)TREVI.nodes.cascade.traverse(o=>{if(o.isMesh){o.material=new THREE.MeshBasicMaterial({map:ct,transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide});o.castShadow=false}});TREVI.wt=wt;TREVI.ct=ct}
  ARCO=glbStatic('arco');if(ARCO){ARCO.g.position.set(stato.C.arco[0],0,stato.C.arco[1]);WORLD.add(ARCO.g)}
  COLO=glbStatic('colosseo',/^(door_|glow_in)/);if(COLO){COLO.g.position.set(stato.C.colo[0],0,stato.C.colo[1]);WORLD.add(COLO.g);if(COLO.nodes.glow_in){COLO.nodes.glow_in.visible=false;COLO.nodes.glow_in.traverse(o=>{if(o.isMesh)o.material=new THREE.MeshBasicMaterial({color:0xffb040})})}
    const F=new THREE.Group(),halo=glowS(0xffa030,3.2);halo.position.set(16.2,1.1,22.5);const halo2=glowS(0xffd080,1.6);halo2.position.set(16.3,.8,22.5);F.add(halo,halo2);
    const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a});const cone=new THREE.Mesh(new THREE.ConeGeometry(.35,.6,4),gm);cone.rotation.x=Math.PI;ar.add(cone,box(.18,.5,.18,gm,0,.5,0));ar.position.set(15.7,2.6,22.5);F.add(ar);
    const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.5,.5,1);sg.position.set(15.7,3.6,22.5);F.add(sg);
    const lt=new THREE.PointLight(0xffa040,6,7,1.5);lt.position.set(15.9,1.1,22.5);F.add(lt);
    for(let k=0;k<6;k++){const s=new THREE.Mesh(new THREE.PlaneGeometry(.6,.25),new THREE.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.55-k*.07,depthWrite:false}));s.rotation.x=-Math.PI/2;s.position.set(15.9-k*.45,.02,22.5);F.add(s)}
    F.position.set(stato.C.colo[0]-21.5,0,stato.C.colo[1]-22.5);F.userData={ar,halo};F.visible=false;WORLD.add(F);COLO.fx=F}
  // Via dei Fori Imperiali: lane lines and zebra crossings nobody respects
  const wh=lam(0xf0f0ee);for(let x=1.3;x<stato.MW-1.2;x+=.9)WORLD.add(box(.45,.01,.05,wh,x,.006,stato.C.laneMid));for(const z of[stato.C.laneMid-.97,stato.C.laneMid+.97])WORLD.add(box(stato.MW-2.2,.01,.04,wh,stato.MW/2-.1,.006,z));
  for(const x0 of stato.C.zebra)for(let k=0;k<6;k++)WORLD.add(box(.6,.012,.14,wh,x0,.007,stato.C.laneMid-.85+k*.32));
  // the potholes: dark craters, muddy water, chunks of asphalt; some fenced off since 2009
  const crM=std(0x141214,.95),muM=std(0x46525e,.08,.35),chM=std(0x4a484c,.9);
  for(const [x,y]of stato.C.buche){const sh=new THREE.Shape();for(let i=0;i<=16;i++){const a=i/16*6.283,r=.3+((hsh(x*10|0,i)%100)/100)*.1;i?sh.lineTo(Math.cos(a)*r,Math.sin(a)*r):sh.moveTo(Math.cos(a)*r,Math.sin(a)*r)}
    const c=new THREE.Mesh(new THREE.ShapeGeometry(sh),crM);c.rotation.x=-Math.PI/2;c.position.set(x,.008,y);c.receiveShadow=true;WORLD.add(c);
    const w=mesh(geo('bucW',()=>new THREE.CircleGeometry(.2,18)),muM,x+.03,.011,y+.02);w.rotation.x=-Math.PI/2;w.scale.set(1,.75,1);WORLD.add(w);
    for(let i=0;i<5;i++){const a=i*1.3+x,ch=box(.07,.03,.05,chM,x+Math.cos(a)*.36,.015,y+Math.sin(a)*.36);ch.rotation.y=a;WORLD.add(ch)}}
  for(const [i,k]of[[0,'B'],[5,'K'],[9,'K'],[13,'B']]){const b=stato.C.buche[i];if(!b||!PROPS[k])continue;const p=PROPS[k]();p.position.set(b[0]+.42,0,b[1]-.3);p.rotation.y=.6;p.scale.setScalar(.8);WORLD.add(p)}
  // a few parked cars in double row, of course
  for(const [x,z,ty,r]of stato.C.parked){const c=carModel(ty);c.position.set(x,0,z);c.rotation.y=r;WORLD.add(c)}}

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.grunt=grunt;
stato.buildRoma3d=buildRoma3d;
}

// run once, in the order listed in main.js
export function avvia(){
// ---------- Roma: models, props, pickups, monuments and hazards ----------
Object.assign(COLS,{cg:[0xff2c3a4a,0xff18202a,0xff6a7ab8,0xff3a3aa0],ga:[0xfff4f4f4,0xffb0a49a,0xff20c0f0],ce:[0xff2a20c8,0xffd4ccc8,0xff4890b8],gu:[0xffe0ecf4,0xff5a50c8,0xff2a3a5a]});
Object.assign(WAKE,{cg:()=>stato.grunt(1),ga:()=>{for(let i=0;i<4;i++)snd(1500-i*120,.09,'sawtooth',.045,-500,i*.11)},ce:()=>{snd(1900,.1,'sine',.08);snd(1600,.16,'sine',.08,0,.11);if(Math.random()<.7){const q=pick(stato.C.cline);talk(q,'ce');if(stato.msgT<=0)stato.say('«'+q+'»',2)}}});
{const PW=MODELS.w,PU=MODELS.u;Object.assign(MODELS,{
  ce:()=>fromGLB('centurione',PW,1.06,true),
  ga:()=>{const m=PU();m.scale.multiplyScalar(1.35);return m},
  cg:()=>{const w=fromGLB('cinghiale',()=>{const g=new THREE.Group();g.add(box(.9,.6,.42,lam(0x4a3a2c),0,.3,0));return g});w.userData.quad=['leg_fl','leg_br','leg_fr','leg_bl'].map(n=>w.getObjectByName(n)).filter(Boolean);return w}})}
Object.assign(PROPS,{
  cs(){const g=new THREE.Group(),body=std(0x56685a,.6,.1),dk=std(0x2a322c,.6);g.add(rbox2(.62,.5,.42,.04,body,0,.3,0));const lid=rbox2(.64,.05,.44,.02,dk,0,.58,0);lid.rotation.z=.18;lid.position.x=-.03;g.add(lid);
    for(const [x,z]of[[-.24,-.16],[.24,-.16],[-.24,.16],[.24,.16]])g.add(cyl(.04,.04,.03,dk,x,.04,z,10));
    const lb=new THREE.Mesh(geo('amaL',()=>new THREE.PlaneGeometry(.3,.1)),new THREE.MeshLambertMaterial({map:LBL('AMA',60,20,'#56685a','#ffffff',12)}));lb.position.set(0,.4,.212);g.add(lb);
    const bags=PROPS.mz();bags.position.set(.1,0,.38);bags.scale.setScalar(.8);g.add(bags);const b2=PROPS.mz();b2.position.set(-.42,0,.05);b2.scale.setScalar(.6);b2.rotation.y=1.3;g.add(b2);
    const mat=box(.5,.05,.8,std(0xe8e0d0,.9),.38,.42,-.1);mat.rotation.z=1.25;g.add(mat);g.add(box(.3,.18,.3,std(0xc8a070,.9),-.1,.68,.0));return g},
  ns(){const g=new THREE.Group(),ir=std(0x2c3034,.45,.6),w=new THREE.MeshStandardMaterial({color:0xbfe8ff,transparent:true,opacity:.6,roughness:.05});
    g.add(cyl(.075,.085,.48,ir,0,.24,0,14),sph(.08,ir,0,.48,0),cyl(.1,.1,.03,ir,0,.015,0,14));const sp=mesh(geo('nsp',()=>new THREE.TorusGeometry(.06,.014,6,12,Math.PI)),ir,.07,.36,0);g.add(sp);
    g.add(cyl(.006,.006,.3,w,.13,.17,0,6));const pd=mesh(geo('pud',()=>new THREE.CircleGeometry(.16,16)),std(0x3a4a5a,.05,.3),.12,.004,0);pd.rotation.x=-Math.PI/2;g.add(pd);return g},
  pi(){const g=new THREE.Group(),bark=lam(0x7a5038),leaf=lam(0x3e5e2c),leaf2=lam(0x4e6e34);let x=0,z=0,y=0;for(let i=0;i<4;i++){const c=cyl(.07-i*.01,.085-i*.01,.75,bark,x,y+.375,z,8);c.rotation.z=.08*(i%2?-1:1);g.add(c);y+=.72;x+=(i%2?-.05:.06)}
    for(const [a,b,c,r]of[[0,3.1,0,.75],[.5,2.95,.3,.55],[-.55,2.95,-.2,.6],[.2,3.25,-.35,.5],[-.3,3.2,.4,.5],[.7,2.85,-.3,.45],[-.75,2.8,.25,.45]]){const s=mesh(sphG(r,12,8),Math.random()<.5?leaf:leaf2,x+a,b,c);s.scale.y=.38;g.add(s)}
    for(const [a,b,c]of[[.35,2.75,.1],[-.35,2.7,-.05]]){const br=cyl(.03,.04,.6,bark,x+a*.6,b,c);br.rotation.z=a>0?-1:1;g.add(br)}return g},
  bk(){const g=new THREE.Group(),wood=std(0x8a6a42,.8);g.add(box(.9,.05,.55,wood,0,.62,0));for(const [x,z]of[[-.4,-.24],[.4,-.24],[-.4,.24],[.4,.24]])g.add(box(.04,.62,.04,wood,x,.31,z));
    for(const [x,z]of[[-.42,-.26],[.42,-.26]])g.add(box(.03,1.2,.03,std(0x888888,.4,.6),x,.6,z-.02));const aw=new THREE.Mesh(geo('awn',()=>new THREE.BoxGeometry(1,.02,.75)),std(0xffffff,.8,0,{map:ctex('awn',64,8,(q,w,h)=>{for(let i=0;i<8;i++){q.fillStyle=i%2?'#f4f0e8':'#c8202a';q.fillRect(i*8,0,8,h)}})}));aw.position.set(0,1.22,.05);aw.rotation.x=-.25;g.add(aw);
    const cols=[0xd8241a,0xf0c020,0x3a8a2a,0xe86a1a,0x8a2a6a];for(let k=0;k<3;k++){const cr=box(.26,.1,.36,std(0xb08a5a,.9),-.3+k*.3,.7,0);g.add(cr);for(let i=0;i<7;i++)g.add(sph(.035,std(cols[(k*2+i)%5],.5),-.3+k*.3+(Math.random()-.5)*.18,.77,(Math.random()-.5)*.26))}return g},
  fm(){const g=new THREE.Group(),p=std(0x7a7a80,.4,.7);g.add(cyl(.025,.03,1.4,p,0,.7,0,8));const s=new THREE.Mesh(geo('fmS',()=>new THREE.BoxGeometry(.36,.36,.03)),[p,p,p,p,new THREE.MeshLambertMaterial({map:LBL('ATAC 64',64,64,'#c8102e','#ffffff',12)}),new THREE.MeshLambertMaterial({map:LBL('ATAC 64',64,64,'#c8102e','#ffffff',12)})]);s.position.y=1.3;g.add(s);
    const d=new THREE.Mesh(geo('fmD',()=>new THREE.BoxGeometry(.42,.1,.04)),[p,p,p,p,new THREE.MeshBasicMaterial({map:LBL('ATTESA 47 MIN',96,22,'#111','#ffa020',11)}),new THREE.MeshBasicMaterial({map:LBL('ATTESA 47 MIN',96,22,'#111','#ffa020',11)})]);d.position.y=1.05;g.add(d);return g}});
CITIES.rm.onNew=function(){for(const f of foes)if(f.k===stato.C.hideIn)f.hid=true;P.bucaCd=0;P.dip=0};
CITIES.rm.onUpdate=function(dt){if(P.bucaCd>0)P.bucaCd-=dt;else for(const [x,y]of stato.C.buche)if(Math.hypot(P.x-x,P.y-y)<.34){P.bucaCd=1.5;stato.hurtP(8,x,y,.4);noise(.3,.25,500,80);snd(70,.28,'sine',.2,-30);burst(x,y,.05,18,[0xff5e5248,0xff3a3a3a,0xff8a9aa8],1.7,.5);stato.say(pick(stato.C.bucaTxt),2.2);P.dip=1;break}};
CITIES.rm.onRender=function(t){if(P.dip>0){CAM.position.y-=Math.sin(P.dip*Math.PI)*.16;P.dip=Math.max(0,P.dip-.05)}
  if(TREVI&&TREVI.wt){TREVI.wt.offset.set(t*.02,Math.sin(t*.7)*.03);TREVI.ct.offset.y=t*1.4}
  if(COLO){if(COLO.fx){const F=COLO.fx;F.visible=stato.doorOpen;if(stato.doorOpen){F.userData.ar.position.y=2.6+Math.sin(t*4)*.18;F.userData.ar.rotation.y=t*2;F.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}}
    const n=COLO.nodes;if(n.door_l){const tg=stato.doorOpen?1.3:0;n.door_l.rotation.y+=(tg-n.door_l.rotation.y)*.04;n.door_r.rotation.y=-n.door_l.rotation.y;if(n.glow_in)n.glow_in.visible=stato.doorOpen}}
  for(const f of foes){if(f.k!=='cg'||f.dead||!f.m)continue;const u=f.m.userData;if(f.chg>0){f.m.rotation.y=-Math.atan2(f.cy,f.cx)}
    if(u.quad&&u.quad.length===4){const sp=f.chg>0?22:f.awake?9:0,a=f.wind>0?Math.sin(t*18)*.5:Math.sin(t*sp+f.ph)*.5;u.quad[0].rotation.z=a;u.quad[1].rotation.z=a;u.quad[2].rotation.z=f.wind>0?0:-a;u.quad[3].rotation.z=f.wind>0?0:-a}
    if(f.stun>0)f.m.rotation.z=Math.sin(t*30)*.06;else f.m.rotation.z=0}};
}

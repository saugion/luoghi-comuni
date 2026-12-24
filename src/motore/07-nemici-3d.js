import * as THREE from '../../three/three.module.min.js';
import {RND, LBL, geo, bake, MODELS} from './06-render-base.js';

let CT;
// ================= detailed enemy models =================
export const std=(c,r=.6,m=0,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o});

export const stdE=(c,e,i=2)=>new THREE.MeshStandardMaterial({color:c,emissive:e,emissiveIntensity:i,roughness:.4});

export function mesh(g,m,x=0,y=0,z=0){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o}

const capG=(r,l)=>geo('cap'+r+l,()=>new THREE.CapsuleGeometry(r,l,4,10));

export const sphG=(r,ws=16,hs=12)=>geo('sp'+r+ws,()=>new THREE.SphereGeometry(r,ws,hs));

export const cylG=(a,b,h,s=16)=>geo('cy'+a+b+h+s,()=>new THREE.CylinderGeometry(a,b,h,s));

function rboxG(w,h,d,r){return geo('rb'+w+h+d+r,()=>{const s=new THREE.Shape(),x=-w/2+r,y=-d/2+r;s.moveTo(-w/2+r,-d/2);s.lineTo(w/2-r,-d/2);s.quadraticCurveTo(w/2,-d/2,w/2,-d/2+r);s.lineTo(w/2,d/2-r);s.quadraticCurveTo(w/2,d/2,w/2-r,d/2);s.lineTo(-w/2+r,d/2);s.quadraticCurveTo(-w/2,d/2,-w/2,d/2-r);s.lineTo(-w/2,-d/2+r);s.quadraticCurveTo(-w/2,-d/2,-w/2+r,-d/2);
  const b=Math.min(r,h/2)*.8,g=new THREE.ExtrudeGeometry(s,{depth:Math.max(.001,h-2*b),bevelEnabled:true,bevelThickness:b,bevelSize:b*.9,bevelSegments:3,curveSegments:5});g.rotateX(-Math.PI/2);g.translate(0,-(h-2*b)/2,0);g.computeVertexNormals();return g})}

export const rbox2=(w,h,d,r,m,x,y,z)=>mesh(rboxG(w,h,d,r),m,x,y,z);

function tire(r,t,mat,hub,x,y,z){const g=new THREE.Group();g.add(mesh(geo('tor'+r+t,()=>new THREE.TorusGeometry(r,t,10,24)),mat));const h=mesh(cylG(r*.62,r*.62,t*1.6,16),hub);h.rotation.x=Math.PI/2;g.add(h);for(let i=0;i<5;i++){const s=mesh(geo('spk'+r,()=>new THREE.BoxGeometry(r*1.2,r*.1,t*.6)),hub);s.rotation.z=i/5*Math.PI;g.add(s)}g.position.set(x,y,z);return g}

export function ctex(key,w,h,fn,em){if(CT.has(key))return CT.get(key);const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;CT.set(key,t);return t}

// feathers: soft noise with darker bands
const featherT=(base,band,key)=>ctex('fe'+key,128,128,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=Math.random()<.5?'#00000014':'#ffffff18';const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.ellipse(x,y,6,2.5,Math.random()*.4,0,7);g.fill()}if(band){g.fillStyle=band;g.fillRect(0,h*.55,w,h*.09);g.fillRect(0,h*.75,w,h*.09)}});

const wingT=(base,tip,key)=>ctex('wi'+key,128,64,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let x=0;x<w;x+=7){g.fillStyle='#0000001a';g.fillRect(x,0,1,h)}g.fillStyle=tip;g.fillRect(w*.72,0,w*.28,h);for(let i=0;i<5;i++){g.fillStyle='#ffffff';if(key==='gull'){g.beginPath();g.arc(w*.8+i*5,h*.8,1.6,0,7);g.fill()}}});

// ---------- people ----------
function human(o){const g=new THREE.Group(),sk=std(o.skin||0xe0a878,.55),sh=std(o.shirt,.85),pa=std(o.pants||0x2a3a5a,.9),shoe=std(0x18181a,.45),hr=std(o.hair||0x2a1a10,.95);
  const legs=[],arms=[];
  for(const s of[-1,1]){const L=new THREE.Group();L.position.set(0,.42,s*.055);L.add(mesh(capG(.042,.18),pa,0,-.11,0),mesh(capG(.036,.16),pa,0,-.3,0),rbox2(.12,.05,.07,.02,shoe,.025,-.41,0));g.add(L);legs.push(L)}
  const hip=mesh(capG(.075,.06),pa,0,.44,0);hip.scale.set(.8,1,1.2);g.add(hip);
  const tor=mesh(capG(.085,.16),sh,0,.6,0);tor.scale.set(.72,1,1.18);g.add(tor);
  if(o.vest){const v=mesh(capG(.088,.14),o.vest,0,.6,0);v.scale.set(.76,1,1.22);g.add(v);for(const y of[.55,.63]){const st=mesh(cylG(.091,.091,.018,20),std(0xd8d8d8,.3,.6,{emissive:0x505050,emissiveIntensity:.6}),0,y,0);st.scale.set(.77,1,1.23);g.add(st)}}
  if(o.chain){const c=mesh(geo('chain',()=>new THREE.TorusGeometry(.045,.006,6,20)),std(0xffd040,.25,1),.03,.7,0);c.rotation.z=Math.PI/2;c.rotation.y=Math.PI/2;g.add(c)}
  for(const s of[-1,1]){const A=new THREE.Group();A.position.set(0,.7,s*.115);A.add(mesh(capG(.03,.12),sh,0,-.08,0),mesh(capG(.026,.11),sk,0,-.21,0),mesh(sphG(.032,10,8),sk,0,-.29,0));g.add(A);arms.push(A)}
  g.add(mesh(cylG(.03,.034,.06,10),sk,0,.78,0));
  const H=new THREE.Group();H.position.y=.86;g.add(H);const head=mesh(sphG(.075,20,16),sk);head.scale.set(1,1.08,.95);H.add(head);
  const hairM=mesh(geo('hair',()=>new THREE.SphereGeometry(.079,20,12,0,Math.PI*2,0,Math.PI*.52)),hr,-.006,.01,0);hairM.rotation.z=.25;H.add(hairM);
  if(o.curly)for(let i=0;i<10;i++){const a=i/10*6.28;H.add(mesh(sphG(.025,8,6),hr,-.02+Math.cos(a)*.05,.06+Math.random()*.02,Math.sin(a)*.05))}
  for(const s of[-1,1]){H.add(mesh(sphG(.014,10,8),std(0xffffff,.3),.062,.012,s*.027),mesh(sphG(.008,8,6),std(0x1a120c,.2),.074,.012,s*.027),mesh(sphG(.016,8,6),sk,0,0,s*.074),rbox2(.006,.007,.03,.002,hr,.068,.034,s*.028))}
  const nose=mesh(capG(.012,.018),sk,.078,-.004,0);nose.rotation.z=.4;H.add(nose);H.add(rbox2(.006,.008,.034,.003,std(0x6a2a22,.6),.07,-.038,0));
  if(o.mustache)H.add(rbox2(.01,.012,.05,.005,hr,.074,-.024,0));
  if(o.glasses){const gl=std(0x0a0a0a,.15,.6);H.add(rbox2(.01,.024,.05,.006,gl,.078,.012,-.03),rbox2(.01,.024,.05,.006,gl,.078,.012,.03),rbox2(.008,.006,.02,.002,gl,.08,.016,0))}
  if(o.cap){const cm=std(o.cap,.8);H.add(mesh(geo('capH',()=>new THREE.SphereGeometry(.081,18,10,0,Math.PI*2,0,Math.PI*.45)),cm,0,.016,0),rbox2(.07,.008,.1,.004,cm,.07,.03,0))}
  g.userData={legs,arms,head:H};return g}

// seated pose for scooter riders
function sit(h,armsFwd=1.1){h.userData.legs.forEach(L=>{L.rotation.z=1.35});h.userData.arms.forEach(A=>{A.rotation.z=armsFwd});return h}

// deep merge: each group keeps its own pivot, static meshes inside it are merged by material
export function bakeDeep(g,keep=[]){const ks=new Set();for(const k of keep)k.traverse(o=>{ks.add(o);o.userData.spin=1});const walk=n=>{for(const c of[...n.children])if(c.isGroup&&!ks.has(c))walk(c);bake(n,[...n.children].filter(c=>ks.has(c)))};walk(g);return g}

// ---------- the enemies ----------
export const faceT=()=>ctex('ledface',128,128,(g,w,h)=>{g.fillStyle='#050505';g.fillRect(0,0,w,h);g.fillStyle='#ff2a10';g.shadowColor='#ff3010';g.shadowBlur=8;
  g.beginPath();g.moveTo(14,40);g.lineTo(54,54);g.lineTo(50,66);g.lineTo(18,58);g.fill();g.beginPath();g.moveTo(114,40);g.lineTo(74,54);g.lineTo(78,66);g.lineTo(110,58);g.fill();
  g.beginPath();g.moveTo(24,92);for(let i=0;i<=8;i++)g.lineTo(24+i*10,i%2?84:100);g.lineTo(104,106);g.lineTo(24,106);g.fill()});

// image based lighting so the glossy materials of the enemies catch real reflections
const ENVC={};

export function envFor(day){if(ENVC[day])return ENVC[day];const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);
  if(day){gr.addColorStop(0,'#5a9ae8');gr.addColorStop(.48,'#cfe4fa');gr.addColorStop(.52,'#b8a888');gr.addColorStop(1,'#6a5a48')}else{gr.addColorStop(0,'#0b0a24');gr.addColorStop(.45,'#5a2a50');gr.addColorStop(.52,'#3a2418');gr.addColorStop(1,'#1a100c')}
  g.fillStyle=gr;g.fillRect(0,0,512,256);if(day){const s=g.createRadialGradient(120,60,2,120,60,40);s.addColorStop(0,'#ffffff');s.addColorStop(1,'rgba(255,250,230,0)');g.fillStyle=s;g.fillRect(60,0,140,130)}
  else for(let i=0;i<14;i++){const x=i*37%512,s=g.createRadialGradient(x,118,1,x,118,16);s.addColorStop(0,'#ffd090');s.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=s;g.fillRect(x-16,100,32,36)}
  const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;const pm=new THREE.PMREMGenerator(RND);ENVC[day]=pm.fromEquirectangular(t).texture;pm.dispose();return ENVC[day]}

// ---------- enemies sculpted in Sculta (models/*.glb); the procedural models stay as size reference and fallback ----------
export const GLB={};

// run once, in the order listed in main.js
export function avvia(){
CT=new Map();
Object.assign(MODELS,{
  m(){const g=new THREE.Group(),body=std(0x1e2226,.45,.5),grn=std(0x13a878,.35,.1,{emissive:0x0a4a30,emissiveIntensity:.6}),rub=std(0x111111,.9),al=std(0xc8ccd2,.25,.9),blk=std(0x0c0c0e,.5);
    g.add(rbox2(.58,.05,.15,.025,body,0,.1,0),mesh(geo('grip',()=>new THREE.PlaneGeometry(.44,.12)),std(0x0a0a0a,.95),-.02,.127,0));g.children.at(-1).rotation.x=-Math.PI/2;
    for(const z of[-.077,.077]){const s=rbox2(.5,.018,.008,.004,grn,-.01,.1,z);g.add(s)}
    const lbl=new THREE.Mesh(geo('pl2',()=>new THREE.PlaneGeometry(.22,.035)),new THREE.MeshStandardMaterial({map:LBL('RENT',60,9,'#13a878','#fff',7),emissive:0xffffff,emissiveMap:LBL('RENT',60,9,'#13a878','#fff',7),emissiveIntensity:.4}));lbl.position.set(-.04,.1,.082);g.add(lbl);
    const w=[tire(.065,.022,rub,al,-.27,.075,0),tire(.065,.022,rub,al,.27,.075,0)];g.add(...w);g.add(rbox2(.16,.012,.06,.006,body,-.27,.15,0));
    for(const z of[-.03,.03]){const f=mesh(cylG(.008,.008,.2,8),al,.28,.17,z);f.rotation.z=-.15;g.add(f)}
    const stem=mesh(cylG(.019,.022,.56,14),al,.3,.44,0);stem.rotation.z=-.1;g.add(stem);
    const bar=mesh(cylG(.013,.013,.36,10),al,.33,.73,0);bar.rotation.x=Math.PI/2;g.add(bar);for(const z of[-.15,.15]){const gp=mesh(cylG(.018,.018,.07,10),rub,.33,.73,z);gp.rotation.x=Math.PI/2;g.add(gp)}
    g.add(rbox2(.055,.15,.22,.02,blk,.34,.63,0));const scr=new THREE.Mesh(geo('scr',()=>new THREE.PlaneGeometry(.2,.13)),new THREE.MeshStandardMaterial({map:faceT(),emissive:0xffffff,emissiveMap:faceT(),emissiveIntensity:1.6,roughness:.2}));scr.position.set(.369,.63,0);scr.rotation.y=Math.PI/2;g.add(scr);
    g.add(mesh(sphG(.02,10,8),stdE(0xffffff,0xfff0b0,2.5),.36,.5,0),mesh(sphG(.012,8,6),stdE(0xff2020,0xff2020,2),-.3,.13,0));
    const ks=mesh(cylG(.006,.006,.1,6),al,-.1,.05,.08);ks.rotation.x=.6;g.add(ks);
    g.userData={wheels:w,eyes:scr};return bakeDeep(g,w)},
  d(rack){const g=new THREE.Group(),shell=std(0xf2f4f7,.28,.1),org=std(0xff6a1a,.35),cf=std(0x1a1c20,.35,.6),glass=std(0x0a1420,.05,.8);
    g.add(rbox2(.3,.08,.22,.035,shell,0,0,0),rbox2(.31,.02,.225,.01,org,0,-.035,0));const dome=mesh(geo('dome',()=>new THREE.SphereGeometry(.09,18,10,0,Math.PI*2,0,Math.PI/2)),glass,0,.035,0);dome.scale.set(1.3,.6,1);g.add(dome);
    const rot=[];for(const [x,z,c]of[[-.2,-.17,0xff2020],[.2,-.17,0x20ff40],[-.2,.17,0xff2020],[.2,.17,0x20ff40]]){const arm=mesh(cylG(.012,.012,.27,8),cf,x/2,.01,z/2);arm.rotation.x=Math.PI/2;arm.rotation.z=0;arm.lookAt(new THREE.Vector3(0,.01,0));arm.rotateX(Math.PI/2);g.add(arm);
      g.add(mesh(cylG(.025,.028,.04,14),cf,x,.03,z),mesh(sphG(.01,8,6),stdE(c,c,3),x,.0,z));const p=new THREE.Group();p.position.set(x,.058,z);
      for(const s of[0,Math.PI]){const bl=rbox2(.11,.004,.022,.002,std(0x2a2a2e,.4),.055,0,0);bl.rotation.x=.25;const q=new THREE.Group();q.rotation.y=s;q.add(bl);p.add(q)}p.add(mesh(geo('blur',()=>new THREE.CylinderGeometry(.12,.12,.002,24)),new THREE.MeshBasicMaterial({color:0xc8d0d8,transparent:true,opacity:.18,depthWrite:false})));g.add(p);rot.push(p)}
    for(const z of[-.08,.08]){const l=mesh(cylG(.006,.006,.12,6),cf,0,-.09,z);l.rotation.x=z>0?-.3:.3;g.add(l);const ft=mesh(cylG(.006,.006,.18,6),cf,0,-.145,z*1.4);ft.rotation.z=Math.PI/2;g.add(ft)}
    const cam=mesh(sphG(.035,14,10),std(0x111111,.3,.5),.14,-.05,0);g.add(cam);const eye=mesh(geo('lens',()=>new THREE.CylinderGeometry(.018,.018,.012,16)),stdE(0xff2020,0xff2020,3),.172,-.05,0);eye.rotation.z=Math.PI/2;g.add(eye);
    if(!rack){const lab=LBL('RAGÙ EXPRESS',64,40,'#b07a40','#fff',8),kr=std(0xb07a40,.9),side=new THREE.MeshStandardMaterial({map:lab,roughness:.9});const pk=new THREE.Mesh(geo('pkg',()=>new THREE.BoxGeometry(.26,.2,.2)),[kr,kr,kr,kr,side,side]);pk.position.y=-.24;pk.rotation.y=Math.PI/2;g.add(pk);
      const tape=std(0xd8c8a0,.6);g.add(mesh(geo('tp1',()=>new THREE.BoxGeometry(.205,.205,.04)),tape,0,-.24,0),mesh(geo('tp2',()=>new THREE.BoxGeometry(.04,.205,.265)),tape,0,-.24,0));
      for(const x of[-.08,.08])g.add(mesh(cylG(.003,.003,.12,4),std(0x222222),x,-.1,0))}
    else{for(let i=0;i<6;i++){const x=-.08+(i%3)*.08,z=i<3?-.045:.045,t=mesh(cylG(.022,.022,.16,10),std(i%2?0xd02020:0xffd23a,.5),x,-.15,z);g.add(t,mesh(geo('rtip',()=>new THREE.ConeGeometry(.022,.05,10)),std(0xf4f4f4,.4),x,-.045,z),mesh(cylG(.003,.003,.04,4),stdE(0xffd23a,0xffa020,3),x,-.25,z))}
      g.add(rbox2(.26,.03,.16,.01,std(0x2a2a2e,.4),0,-.07,0));const lb=new THREE.Mesh(geo('botlb',()=>new THREE.PlaneGeometry(.22,.06)),new THREE.MeshStandardMaterial({map:LBL('BOTTI',64,18,'#d02020','#fff',12),side:THREE.DoubleSide}));lb.position.set(0,-.03,.115);g.add(lb)}
    g.userData={rot,eyes:eye};return bakeDeep(g,rot)},
  r(){return MODELS.d(true)},
  c(gull){const g=new THREE.Group(),body=std(0xffffff,.9,0,{map:featherT(gull?'#f2f2ee':'#7d8590',gull?null:'#5a6270',gull?'g':'p')}),neck=gull?std(0xf4f4f0,.85):std(0x3fa08a,.3,.55,{emissive:0x301850,emissiveIntensity:.4}),head=std(gull?0xf6f6f2:0x737b88,.8),beak=std(gull?0xf0c020:0x4a4a4e,.4),leg=std(gull?0xe8a070:0xd24a5a,.6);
    const b=mesh(sphG(.15,22,16),body);b.scale.set(1.45,.85,.88);g.add(b);const ch=mesh(sphG(.11,16,12),std(gull?0xffffff:0x8a8f9a,.85),.1,-.02,0);ch.scale.set(1,1,1.05);g.add(ch);
    const nk=mesh(sphG(.085,16,12),neck,.15,.08,0);nk.scale.set(1,1.1,1);g.add(nk);g.add(mesh(sphG(.072,18,14),head,.22,.15,0));
    const bk=mesh(geo('bk'+(gull?1:0),()=>new THREE.ConeGeometry(gull?.022:.016,gull?.11:.07,10)),beak,gull?.33:.31,.14,0);bk.rotation.z=-Math.PI/2-.08;g.add(bk);if(gull)g.add(mesh(sphG(.01,6,5),std(0xe02020),.33,.125,0));else g.add(mesh(sphG(.014,8,6),std(0xf0f0f0,.6),.275,.16,0));
    for(const s of[-1,1])g.add(mesh(sphG(.018,10,8),std(gull?0xf0d040:0xff7a20,.3),.265,.17,s*.05),mesh(sphG(.009,8,6),stdE(0xff1010,0xff1010,3),.28,.17,s*.058));
    const wt=wingT(gull?'#c4cad2':'#6a7280',gull?'#202020':'#4a5260',gull?'gull':'pig'),wm=std(0xffffff,.85,0,{map:wt,side:THREE.DoubleSide});
    const ws=geo('wingS',()=>{const s=new THREE.Shape();s.moveTo(0,.03);s.quadraticCurveTo(.12,.1,.27,.05);for(let i=0;i<6;i++){const x=.27-i*.035;s.lineTo(x-.01,-.07-i*.012);s.lineTo(x-.03,-.035-i*.01)}s.quadraticCurveTo(.06,-.13,0,-.08);s.lineTo(0,.03);const e=new THREE.ExtrudeGeometry(s,{depth:.012,bevelEnabled:true,bevelThickness:.008,bevelSize:.006,bevelSegments:2});e.computeBoundingBox();const bb=e.boundingBox,uv=e.attributes.uv,p=e.attributes.position;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)-bb.min.x)/(bb.max.x-bb.min.x),(p.getY(i)-bb.min.y)/(bb.max.y-bb.min.y));return e});
    const wings=[];for(const s of[-1,1]){const p=new THREE.Group();p.position.set(.02,.07,s*.09);const q=new THREE.Group();const w=mesh(ws,wm);w.rotation.set(-Math.PI/2+.75,0,0);if(s<0){w.scale.y=-1;w.rotation.x=-Math.PI/2-.75}q.add(w);q.rotation.set(0,-s*Math.PI/2,.0);q.position.set(.08,0,0);p.add(q);g.add(p);wings.push(p)}
    const tl=geo('tail',()=>{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(-.16,-.07);s.quadraticCurveTo(-.19,0,-.16,.07);s.lineTo(0,0);return new THREE.ExtrudeGeometry(s,{depth:.01,bevelEnabled:false})});const tail=mesh(tl,std(gull?0xf4f4f0:0x4a5260,.85,0,{side:THREE.DoubleSide}),-.16,.02,0);tail.rotation.x=Math.PI/2;tail.rotation.y=.15;g.add(tail);
    for(const s of[-1,1]){g.add(mesh(cylG(.006,.006,.1,6),leg,.02,-.16,s*.04));for(const a of[-.5,0,.5]){const t=mesh(cylG(.004,.004,.04,4),leg,.035,-.21,s*.04+a*.03);t.rotation.z=Math.PI/2;t.rotation.y=a;g.add(t)}}
    g.add(rbox2(.08,.035,.06,.012,std(0x15161a,.4,.5),-.02,.14,0),mesh(cylG(.006,.006,.09,6),std(0x9aa0a8,.3,.8),-.02,.2,0),mesh(sphG(.008,6,5),stdE(0x20ff40,0x20ff40,3),.02,.16,0));
    const r=new THREE.Group();r.position.set(-.02,.25,0);for(const a of[0,Math.PI]){const q=new THREE.Group();q.rotation.y=a;q.add(rbox2(.15,.004,.025,.002,std(0x2a2a2e,.4),.075,0,0));r.add(q)}r.add(mesh(geo('blur2',()=>new THREE.CylinderGeometry(.16,.16,.002,24)),new THREE.MeshBasicMaterial({color:0xc8d0d8,transparent:true,opacity:.16,depthWrite:false})));g.add(r);
    g.userData={wings,rot:[r]};return bakeDeep(g,[r,...wings])},
  u(){const g=MODELS.c(true);g.scale.setScalar(1.12);return g},
  s(){const g=new THREE.Group(),red=std(0xc8201c,.22,.35),chr=std(0xe0e0e0,.15,1),rub=std(0x111111,.9),seat=std(0x1a1414,.6);
    const prof=geo('vespa',()=>{const s=new THREE.Shape();s.moveTo(-.34,.12);s.quadraticCurveTo(-.36,.36,-.12,.34);s.lineTo(-.06,.2);s.lineTo(.14,.18);s.lineTo(.2,.2);s.lineTo(.22,.12);s.lineTo(-.34,.12);const e=new THREE.ExtrudeGeometry(s,{depth:.16,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:4,curveSegments:10});e.translate(0,0,-.08);e.computeVertexNormals();return e});
    g.add(mesh(prof,red));const shield=geo('shield',()=>{const s=new THREE.Shape();s.moveTo(.18,.14);s.lineTo(.26,.6);s.quadraticCurveTo(.28,.64,.24,.64);s.lineTo(.17,.2);s.lineTo(.18,.14);const e=new THREE.ExtrudeGeometry(s,{depth:.22,bevelEnabled:true,bevelThickness:.015,bevelSize:.015,bevelSegments:3});e.translate(0,0,-.11);e.computeVertexNormals();return e});g.add(mesh(shield,red));
    g.add(rbox2(.32,.06,.16,.03,seat,-.14,.38,0),rbox2(.2,.02,.2,.008,std(0x2a2a2a,.8),.06,.17,0));
    const head=mesh(sphG(.05,16,12),red,.27,.68,0);head.scale.set(1,.8,1.4);g.add(head);g.add(mesh(cylG(.012,.012,.36,10),chr,.27,.69,0));g.children.at(-1).rotation.x=Math.PI/2;
    const hl=mesh(geo('hl',()=>new THREE.CylinderGeometry(.03,.03,.02,16)),stdE(0xffffff,0xfff4c0,3),.32,.68,0);hl.rotation.z=Math.PI/2;g.add(hl);for(const z of[-.15,.15]){g.add(mesh(cylG(.004,.004,.1,5),chr,.26,.76,z),mesh(sphG(.018,10,8),chr,.26,.82,z))}
    const w=[tire(.07,.025,rub,chr,-.24,.07,0),tire(.07,.025,rub,chr,.3,.07,0)];g.add(...w);g.add(rbox2(.16,.03,.08,.015,red,.3,.16,0));
    const ex=mesh(cylG(.018,.014,.18,10),chr,-.28,.1,-.1);ex.rotation.z=Math.PI/2+.2;g.add(ex);const pl=new THREE.Mesh(geo('plate',()=>new THREE.PlaneGeometry(.1,.05)),new THREE.MeshStandardMaterial({map:LBL('NA 4X4',48,22,'#f4f4f4','#1a3a9a',9)}));pl.position.set(-.375,.24,0);pl.rotation.y=-Math.PI/2;g.add(pl);g.add(mesh(sphG(.014,8,6),stdE(0xff2020,0xff2020,2),-.37,.3,0));
    const r1=sit(human({shirt:0x3a6ad0,hair:0x3a2410,pants:0x1a2a4a}),1.25);r1.scale.setScalar(.82);r1.position.set(.0,.05,0);
    const r2=sit(human({shirt:0xe04a8a,hair:0x1a1008,curly:true,pants:0x3a2a2a}),.9);r2.scale.setScalar(.8);r2.position.set(-.13,.06,0);r2.userData.arms[1].rotation.set(-2.6,0,.4);
    const r3=sit(human({shirt:0xf0c020,hair:0x5a3010,pants:0x2a4a2a}),.7);r3.scale.setScalar(.62);r3.position.set(-.25,.17,0);
    g.add(r1,r2,r3);g.userData={wheels:w,wave:r2.userData.arms[1]};return bakeDeep(g,[...w,r2.userData.arms[1]])},
  w(){const h=human({shirt:0xf4f4f4,vest:std(0xf0d020,.6,0,{emissive:0x403400,emissiveIntensity:.5}),cap:0x1e1e22,glasses:true,mustache:true,chain:true,pants:0x2a2a34,skin:0xd89a6a,hair:0x1a1410});h.scale.setScalar(1.08);
    const A=h.userData.arms[0];const coin=mesh(cylG(.03,.03,.008,16),std(0xffd23a,.2,1,{emissive:0x403000,emissiveIntensity:.5}),.03,-.3,0);coin.rotation.x=Math.PI/2;A.add(coin);
    h.userData.arm=A;bakeDeep(h,[...h.userData.legs,...h.userData.arms]);return h}});
}

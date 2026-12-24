import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {OPT} from '../../motore/01-opzioni.js';
import {BEH, CITIES} from '../bologna-napoli/01-dati.js';
import {pick} from '../milano/01-dati.js';
import {talk} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, foes, snd, noise, updHud} from '../../motore/04-stato-audio-input.js';
import {WORLD, T3, glbStatic, LBL, geo, box, cyl, sph, mergeByMat, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std, mesh, sphG} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {panni} from '../../motore/09-architetture.js';
import {snapWalls} from '../bologna/01-pianta.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {FIWATER} from './01-dati.js';

// ---- pickups: bags of cantucci (ammunition), lampredotto rolls and the fiorentina (full health)
function mkCantucci(){const g=new THREE.Group(),bag=std(0xa8703a,.95),bis=std(0xe8b860,.8,0,{emissive:0x3a2008}),al=std(0xf4e4c0,.8);
  g.add(cyl(.15,.12,.2,bag,0,.11,0,14),cyl(.163,.155,.035,std(0xc89050,.9),0,.215,0,14));
  for(let i=0;i<9;i++){const b=mesh(sphG(.05,10,8),bis,Math.cos(i*2.4)*(.03+i*.008),.23+(i%3)*.03,Math.sin(i*2.4)*(.03+i*.008));b.scale.set(1.7,.6,.8);b.rotation.set(.3*(i%2),i*1.3,.4);g.add(b,sph(.014,al,b.position.x,b.position.y+.027,b.position.z))}
  return bake(g)}

function mkLampredotto(){const g=new THREE.Group(),bread=std(0xd89a48,.75,0,{emissive:0x301804}),meat=std(0x8a4a34,.6),green=std(0x3a9a3a,.5,0,{emissive:0x0a3a0a}),red=std(0xd8201a,.4);
  g.add(cyl(.19,.19,.008,std(0xf4f0e4,.9),0,.008,0,20),cyl(.14,.12,.055,bread,0,.04,0,18));
  for(let i=0;i<12;i++){const m=box(.07,.025,.05,meat,Math.cos(i*2.1)*.09,.082+(i%2)*.012,Math.sin(i*2.1)*.09);m.rotation.set(.3,i,.2);g.add(m)}
  for(let i=0;i<7;i++){const v=sph(.022,i%3?green:red,Math.cos(i*.9)*.11,.105,Math.sin(i*.9)*.11);v.scale.y=.4;g.add(v)}
  const top=mesh(sphG(.14,18,12),bread,0,.15,0);top.scale.set(1,.5,1);top.rotation.z=.12;g.add(top);return bake(g)}

function mkBistecca(){const g=new THREE.Group(),wood=std(0x8a5a2a,.8),crust=std(0x5a2a14,.55),pink=std(0xc8485a,.45,0,{emissive:0x4a0814}),bone=std(0xf4e8d0,.5);
  g.add(cyl(.23,.23,.035,wood,0,.02,0,24),box(.13,.03,.06,wood,.27,.02,0));const s=cyl(.165,.17,.075,crust,0,.075,0,18);s.scale.z=.78;g.add(s);const p=cyl(.1,.1,.008,pink,.03,.117,0,16);p.scale.z=.75;g.add(p);
  g.add(box(.035,.04,.27,bone,-.09,.122,0),box(.18,.04,.035,bone,-.02,.122,0),glowS(0xff6040,.55));g.children[g.children.length-1].position.y=.16;return g}

export const mkFiItem=k=>k==='a'?mkCantucci():k==='r'?mkBistecca():mkLampredotto();

// ---- what flies: cantucci from the launcher, cleavers and glasses of spritz at you
export const mkCntShot=()=>{const g=new THREE.Group(),a=mesh(sphG(.085,12,8),std(0xd8963c,.6,0,{emissive:0x6a3408,emissiveIntensity:.7}));a.scale.set(1.8,.55,.85);g.add(a);for(const [x,z]of[[-.07,.02],[.01,-.03],[.08,.01]]){const n=sph(.026,std(0xfff0cc,.5,0,{emissive:0x5a4a20}),x,.04,z);n.scale.set(1.3,.6,1);g.add(n)}g.add(glowS(0xffb040,.34));return g};

export const mkFiBolt=()=>{const g=new THREE.Group(),cl=new THREE.Group(),sp=new THREE.Group(),steel=std(0xd8e0ea,.15,1,{emissive:0x30384a});
  cl.add(box(.19,.15,.025,steel,.05,0,0),box(.14,.038,.038,std(0x6a3a18,.7),-.11,-.04,0),glowS(0xff5040,.45));
  sp.add(cyl(.075,.055,.12,std(0xff6a1a,.15,0,{emissive:0xc83a00,emissiveIntensity:.8,transparent:true,opacity:.9}),0,.04,0,14),cyl(.008,.008,.09,std(0xe8f4fa,.1,.3),0,-.06,0,6),cyl(.04,.04,.008,std(0xe8f4fa,.1,.3),0,-.105,0,12),glowS(0xff9030,.45));
  g.add(cl,sp);g.userData={cl,sp};return g};

const fiThrower=b=>{let k='ame',bd=1e9;for(const f of foes){if(f.dead||BEH[f.k]!=='i')continue;const d=Math.hypot(f.x-b.sx,f.y-b.sy);if(d<bd){bd=d;k=f.k}}return k};

const FISAY={mac:['Ben cotta?! In casa mia?!','La fiorentina si mangia al sangue!','Du’ dita alta, o nulla!','Ti fo a fette, bischero!','Ketchup sulla bistecca? Ora ti sistemo!'],
  ame:['Oh my God, so cute!','Ciao bella! Grazie mille!','Where is the Ponte Veccio?','One cappuccino after dinner, please!','I live here now! Since three weeks!','Spritz number seven!'],
  cal:['Fatti sotto!','Un si passa!','Forza Azzurri di Santa Croce!','Ti butto in Arno!'],
  pel:['Vera pelle, amico!','Prezzo da amico, guarda!','Tocca, tocca: morbidissima!']};

const fiCry=(k,p=1)=>{if(Math.random()>p)return;const q=pick(FISAY[k]);talk(q,k);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

// ---- the landmarks
let FIFX=null;

const FIZTL=[[21.5,45],[36.5,26],[57.5,34],[9.5,39.5]];

export function buildFirenze3d(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const white=std(0xf4efe4,.7),green=std(0x2e5a48,.7),pink=std(0xc8786a,.75),tile=std(0xc0532e,.75),stone=std(0xb89868,.9),stone2=std(0x9a7c52,.9),grey=std(0x8c8478,.85),dark=std(0x22262e,.9),gold=std(0xf0c040,.25,1,{emissive:0x403000}),roof=std(0xb86038,.85);
  const win=(x,y,z,w,h,ry=0,m=dark)=>{const b=box(w,h,.04,m,x,y,z);b.rotation.y=ry;put(b);const a=cyl(w/2,w/2,.04,m,x,y+h/2,z,16);a.rotation.set(Math.PI/2,0,ry,'YXZ');put(a)};
  // flat roofs: nobody must see the sky through a block
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){const c=stato.map[y][x];if('MXNKVUTw'.includes(c))put(box(1,.06,1,c==='M'||c==='X'?white:roof,x+.5,(stato.C.ht[c])+.03,y+.5))}
  // ---- Santa Maria del Fiore: the nave, the three tribunes, Brunelleschi's dome
  for(const s of[-1,1]){put(box(15,.16,.14,green,37.5,4.66,17+s*3.04));for(let x=31;x<39;x+=2){const t=cyl(.34,.34,.06,green,x+.5,3.9,17+s*3.02,20);t.rotation.x=Math.PI/2;put(t);const u=cyl(.24,.24,.08,dark,x+.5,3.9,17+s*3.02,20);u.rotation.x=Math.PI/2;put(u)}}
  put(box(9,1.5,3.2,white,34.6,5.35,17));for(const s of[-1,1]){const r=box(9,.12,1.95,roof,34.6,6.45,17+s*.82);r.rotation.x=s*.52;put(r);for(let x=31.5;x<39;x+=2){const t=cyl(.3,.3,.04,dark,x,5.3,17+s*1.62,18);t.rotation.x=Math.PI/2;put(t)}}
  const DX=42,DZ=17;put(cyl(3.25,3.25,2.6,white,DX,5.9,DZ,8));put(cyl(3.4,3.4,.18,green,DX,7.25,DZ,8));put(cyl(3.36,3.36,.14,pink,DX,5.2,DZ,8));
  for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8,r=3.02,t=cyl(.5,.5,.08,dark,DX+Math.sin(a)*r,6.35,DZ+Math.cos(a)*r,20);t.rotation.set(Math.PI/2,a,0,'YXZ');put(t);const q=new THREE.Mesh(new THREE.TorusGeometry(.52,.08,8,24),green);q.position.set(DX+Math.sin(a)*(r+.04),6.35,DZ+Math.cos(a)*(r+.04));q.rotation.y=a;put(q)}
  {const P0=[];for(let i=0;i<=14;i++){const t=i/14*1.3;P0.push(new THREE.Vector2(Math.max(.55,4.45*Math.cos(t)-1.2),7.3+4.2*Math.sin(t)))}
    put(new THREE.Mesh(new THREE.LatheGeometry(P0,8),std(0xc85a32,.7,0,{flatShading:true,side:THREE.DoubleSide})));
    for(let k=0;k<8;k++){const a=k*Math.PI/4,pts=P0.map(p=>new THREE.Vector3(DX+Math.sin(a)*p.x*1.01,p.y,DZ+Math.cos(a)*p.x*1.01));put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.11,6),white))}}
  list[list.length-9][1].setPosition(DX,0,DZ);
  put(cyl(.75,.75,.2,white,DX,11.45,DZ,8));put(cyl(.42,.46,1,white,DX,12,DZ,8));for(let i=0;i<8;i++){const a=i*Math.PI/4;put(box(.08,.75,.08,white,DX+Math.sin(a)*.62,11.9,DZ+Math.cos(a)*.62))}
  {const c=new THREE.Mesh(new THREE.ConeGeometry(.56,.9,8),white);c.position.set(DX,12.95,DZ);put(c);put(sph(.24,gold,DX,13.55,DZ));put(box(.05,.5,.05,gold,DX,13.95,DZ));put(box(.26,.05,.05,gold,DX,14,DZ))}
  // ---- Giotto's campanile beside the facade
  {const x=31,z=21;put(box(1.7,10.4,1.7,white,x,5.2,z));for(const y of[.9,2.6,4.3,6.2,8.4,10.4])put(box(1.86,.14,1.86,y>9?white:green,x,y,z));for(const y of[1.75,3.45,5.25])put(box(1.76,.1,1.76,pink,x,y,z));
    for(const sx of[-1,1])for(const sz of[-1,1])put(cyl(.14,.14,10.4,white,x+sx*.85,5.2,z+sz*.85,8));
    for(const [y,h]of[[4.9,.8],[7,1],[9.1,1.1]])for(const s of[-1,1])for(const o of(y>8?[0]:[-.34,.34])){win(x+o,y,z+s*.87,y>8?.8:.34,h);win(x+s*.87,y,z+o,y>8?.8:.34,h,Math.PI/2)}
    put(box(2.1,.22,2.1,white,x,10.55,z));for(const s of[-1,1]){put(box(2.1,.3,.08,white,x,10.8,z+s*1.0));put(box(.08,.3,2.1,white,x+s*1.0,10.8,z))}}
  // ---- the Baptistery of San Giovanni: the octagon in front of the facade
  {const x=24,z=17,oct=(r,h,m,y)=>{const o=cyl(r,r,h,m,x,y,z,8);o.rotation.y=Math.PI/8;return put(o)};oct(2.05,3.6,white,1.8);for(const y of[.2,1.9,3.55])oct(2.12,.16,green,y);oct(2.09,.07,pink,2.1);
    const c=new THREE.Mesh(new THREE.ConeGeometry(2.1,1.5,8),std(0xe8e0d0,.8,0,{flatShading:true}));c.position.set(x,4.35,z);c.rotation.y=Math.PI/8;put(c);oct(.24,.4,white,5.2);put(sph(.13,gold,x,5.52,z));
    for(let i=0;i<8;i++){const a=i*Math.PI/4,r=1.91;for(const o of[-.42,.42]){const px=x+Math.sin(a)*r+Math.cos(a)*o,pz=z+Math.cos(a)*r-Math.sin(a)*o;win(px,2.6,pz,.3,.55,a,green)}}
    // the gilded doors of Paradise, facing the cathedral
    put(box(.08,1.5,.95,std(0xc89028,.3,1,{emissive:0x302000}),x+1.93,.75,z));for(let j=0;j<5;j++)for(const s of[-.22,.22])put(box(.04,.2,.32,gold,x+1.98,.22+j*.28,z+s));put(box(.06,1.55,.04,std(0x6a4a10,.5,.8),x+1.99,.77,z))}
  // ---- Palazzo Vecchio: battlements and the tower of Arnolfo
  {const merl=(x0,x1,z0,z1,y)=>{put(box(x1-x0+.4,.34,z1-z0+.4,stone2,(x0+x1)/2,y+.17,(z0+z1)/2));for(let x=x0;x<=x1+.01;x+=.6)for(const z of[z0-.14,z1+.14])put(box(.3,.42,.14,stone,x,y+.55,z));for(let z=z0;z<=z1+.01;z+=.6)for(const x of[x0-.14,x1+.14])put(box(.14,.42,.3,stone,x,y+.55,z))};
    merl(36,42,36,43,5);const x=37.2,z=38;put(box(1.5,5,1.5,stone,x,7.9,z));put(box(2.05,.5,2.05,stone2,x,10.5,z));put(box(1.95,.8,1.95,stone,x,11.1,z));for(let i=-2;i<=2;i++)for(const [a,b]of[[i*.42,-.93],[i*.42,.93],[-.93,i*.42],[.93,i*.42]])put(box(.2,.34,.2,stone,x+a,11.65,z+b));
    for(const sx of[-1,1])for(const sz of[-1,1])put(cyl(.14,.14,1.5,stone,x+sx*.45,12.2,z+sz*.45,8));put(box(1.3,.36,1.3,stone2,x,13.1,z));{const c=new THREE.Mesh(new THREE.ConeGeometry(.7,1,4),roof);c.position.set(x,13.8,z);c.rotation.y=Math.PI/4;put(c)}put(box(.04,.9,.04,dark,x,14.6,z));put(box(.5,.24,.03,gold,x+.25,14.9,z));
    for(const s of[-1,1]){const t=cyl(.46,.46,.06,white,x+s*.77,9.3,z,24);t.rotation.z=Math.PI/2;put(t);put(box(.08,.34,.04,dark,x+s*.81,9.43,z))}
    // the copy of a marble lion, holding the shield with the lily
    const L=std(0xb8a888,.8);put(box(.7,.55,.5,grey,35.55,.28,36.4));const b=sph(.2,L,35.55,.72,36.4);b.scale.set(1,1.25,1.1);put(b);put(sph(.17,L,35.45,1.06,36.4));put(sph(.1,L,35.32,1.02,36.4));put(box(.06,.3,.24,std(0xc8102e,.6),35.2,.72,36.4))}
  // ---- the Loggia dei Lanzi on the south side of the square
  {const z=41.45;for(const x of[24.95,27.7,30.7,33.45]){put(box(.42,.3,.42,grey,x,.15,z));put(cyl(.13,.15,2.4,white,x,1.5,z,12));put(box(.44,.22,.44,white,x,2.8,z))}
    // one stone front with three round arches cut out of it
    {const f=new THREE.Shape();f.moveTo(-4.5,2.9);f.lineTo(-4.3,2.9);for(const c of[-3,0,3]){f.lineTo(c-1.28,2.9);f.absarc(c,2.9,1.28,Math.PI,0,true)}f.lineTo(4.5,2.9);f.lineTo(4.5,4.6);f.lineTo(-4.5,4.6);f.lineTo(-4.5,2.9);
      const m=new THREE.Mesh(new THREE.ExtrudeGeometry(f,{depth:.4,bevelEnabled:false,curveSegments:20}),stone);m.position.set(29.2,0,z-.2);put(m)}put(box(9.2,.16,.7,stone2,29.2,4.68,z))}
  // ---- Santa Maria Novella and Santa Croce, a gable over the facade
  for(const [x,z,w,face]of[[9.5,11.02,8,'s'],[52.98,35.5,6,'w']]){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,1.7);s.lineTo(-w/2,0);const p=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.16,bevelEnabled:false}),white);p.position.set(x,4.18,z);if(face==='w')p.rotation.y=-Math.PI/2;else p.position.z-=.16;put(p);
    const t=cyl(.45,.45,.06,green,x-(face==='w'?.2:0),4.95,z+(face==='s'?.02:0),24);t.rotation.set(Math.PI/2,face==='w'?-Math.PI/2:0,0,'YXZ');put(t);put(box(.08,.7,.08,gold,x,6.2,z));put(box(face==='s'?.4:.08,.08,face==='s'?.08:.4,gold,x,6.3,z))}
  // ---- the shops hanging off the Ponte Vecchio, over the water on both sides
  {const cols=[0xe2b86a,0xd89a62,0xc88060,0xe8d4a8].map(c=>std(c,.85));for(const s of[-1,1])for(let i=0;i<5;i++){const z=49.4+i*.78,x=22+s*2.6,h=1.3+(i*7+s+3)%3*.22;put(box(1.15,h,.74,cols[(i+s+4)%4],x,.2+h/2,z));put(box(1.28,.1,.8,roof,x,h+.25,z));
      for(const dz of[-.17,.17])put(box(.04,.34,.2,dark,x+s*.59,h*.7,z+dz));put(box(.04,.55,.5,std(0x5a3418,.8),x-s*.59,.55,z));put(box(.3,.08,.5,std(0x6a4020,.8),x-s*.7,.24,z));for(const dz of[-.2,0,.2])put(sph(.018,gold,x-s*.72,.3,z+dz));const br=box(.08,.7,.08,stone2,x+s*.3,-.05,z);br.rotation.z=s*.7;put(br)}
    for(const x of[20,24]){put(box(.14,.3,4,stone,x,.15,51))}for(const z of[49.2,52.8])put(box(4.4,.5,.4,stone2,22,-.3,z))}
  // parapets on the other bridges
  for(const [x0,x1]of[[6,8],[46,48]])for(const x of[x0+.08,x1-.08])put(box(.16,.36,4,stone,x,.18,51));
  for(const m of mergeByMat(list))WORLD.add(m);
  // the ZTL cameras
  const cams=FIZTL.map(([x,z])=>{const g=new THREE.Group();g.add(cyl(.03,.04,1.7,std(0x5a5e66,.4,.8),0,.85,0,8),box(.2,.13,.3,std(0xe8e8ec,.4),0,1.76,0));const l=glowS(0xff2020,.22);l.position.set(0,1.76,.17);g.add(l);
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ZTL',64,32,'#f4f4f4','#c8102e',20)}));s.scale.set(.5,.25,1);s.position.y=2.05;g.add(s);g.position.set(x+.36,0,z);WORLD.add(g);return{x,y:z,l,cd:0}});
  FIFX={cams};
  // the river
  const wt=T3(FIWATER).clone();wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(40,4);wt.needsUpdate=true;const sea=new THREE.Mesh(new THREE.PlaneGeometry(80,4.2),new THREE.MeshStandardMaterial({map:wt,roughness:.2,metalness:.15,emissive:0x16240e,emissiveIntensity:.5}));sea.rotation.x=-Math.PI/2;sea.position.set(30,-.1,51);sea.receiveShadow=true;WORLD.add(sea);FIFX.wt=wt;
  // the open door: glow, arrow and sign
  {const F=new THREE.Group(),halo=glowS(0xffa030,2.4);halo.position.set(29.8,1,17.5);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cone=new THREE.Mesh(new THREE.ConeGeometry(.35,.6,4),gm);cone.rotation.x=Math.PI;ar.add(cone,box(.18,.5,.18,gm,0,.5,0));ar.position.set(29.3,2.3,17.5);
    const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.5,.5,1);sg.position.set(29.3,3.3,17.5);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);FIFX.door=F}
  panni(.1,731)}

// ---- the life of the city
let FITUR=0;

let FIEYE=null;

function fiFlash(a){if(!FIEYE){FIEYE=document.createElement('div');FIEYE.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:3;background:#fff;opacity:0';document.body.appendChild(FIEYE)}FIEYE.style.opacity=a}

// run once, in the order listed in main.js
export function avvia(){
// ---------- Firenze: models, pickups, cantucci, cleavers, the ZTL cameras and the city in 3D ----------
CGLB.fi=['calciante','macellaio','pellettiere','studentessa','lucchetto','neptune','turista','turista2'];
{const W=MODELS.w,man=(n,h)=>()=>fromGLB(n,W,h,true);
  Object.assign(MODELS,{cal:man('calciante',1.05),mac:man('macellaio',1.02),pel:man('pellettiere',1),ame:man('studentessa',.99)})}
snapWalls(CITIES.fi);
CITIES.fi.vl=FISAY;
Object.defineProperty(CITIES.fi,'brag',{get:()=>FISAY[stato.bolts.length?fiThrower(stato.bolts[stato.bolts.length-1]):'ame'],configurable:true});
Object.assign(WAKE,{cal:()=>{stato.grunt(1.2);fiCry('cal')},mac:()=>{snd(1900,.1,'square',.05,-900);noise(.12,.08,3000,900);fiCry('mac')},pel:()=>{snd(300,.09,'square',.06);fiCry('pel')},ame:()=>{[1047,1319,1760].forEach((f,i)=>snd(f,.09,'sine',.06,0,i*.09));fiCry('ame')}});
// ---- props
Object.assign(PROPS,{
  fneptune(){const g=new THREE.Group(),S=glbStatic('neptune');if(S){S.g.scale.setScalar(.8);g.add(S.g)}else g.add(cyl(.7,.75,.3,std(0xf0ece0,.6),0,.15,0,8));return g},
  fcol(){const g=new THREE.Group(),st=std(0xd8d0bc,.8),br=std(0x8a7a50,.4,.6);g.add(cyl(.42,.46,.14,st,0,.07,0,16),box(.34,.4,.34,st,0,.34,0),cyl(.1,.12,2.3,st,0,1.68,0,14),box(.3,.12,.3,st,0,2.9,0),cyl(.05,.11,.34,br,0,3.14,0,10),sph(.07,br,0,3.38,0));return g},
  fbanco(o){const g=new THREE.Group(),wood=std(0x6a4020,.8),red=std(0xb8202a,.8),white=std(0xf0e8d8,.8),col=[0x8a4a20,0x5a2a10,0xa8202a,0x1a1a1a,0xc89040].map(c=>std(c,.45));
    g.add(box(.8,.06,.46,wood,0,.42,0));for(const x of[-.37,.37])for(const z of[-.2,.2])g.add(cyl(.02,.02,1.15,wood,x,.57,z,6));for(let i=0;i<6;i++){const t=box(.15,.025,.66,i%2?white:red,-.375+i*.15,1.17,.02);t.rotation.x=.16;g.add(t)}
    for(let i=0;i<6;i++){const x=-.28+(i%3)*.28,z=i<3?-.1:.11,c=col[(i+(o.x|0))%5];g.add(box(.17,.13,.09,c,x,.52,z),box(.08,.05,.012,wood,x,.61,z))}for(let i=0;i<4;i++)g.add(box(.1,.3,.03,col[i],-.27+i*.18,.9,-.2));return g},
  fcarro(){const g=new THREE.Group(),steel=std(0xd0d4da,.25,.9),green=std(0x2a5a3a,.6),white=std(0xf4f0e4,.8);g.add(box(1,.5,.56,green,0,.42,0),box(1.08,.05,.64,steel,0,.7,0));for(const x of[-.36,.36]){const w=cyl(.14,.14,.06,std(0x14141a,.8),x,.14,.3,14);w.rotation.x=Math.PI/2;g.add(w)}
    for(const x of[-.48,.48])g.add(cyl(.018,.018,.7,steel,x,1.05,-.24,6));const t=box(1.2,.04,.72,std(0xb8202a,.8),0,1.42,0);t.rotation.x=.12;g.add(t,cyl(.14,.12,.18,steel,.2,.82,0,16),cyl(.145,.145,.02,steel,.2,.92,0,16),box(.24,.06,.16,std(0xd89a48,.8),-.24,.76,.04));
    const s=new THREE.Mesh(geo('fics',()=>new THREE.PlaneGeometry(.9,.22)),new THREE.MeshLambertMaterial({map:LBL('LAMPREDOTTO',128,32,'#f4ecd8','#8a1a10',15),emissive:0x302418}));s.position.set(0,.44,.292);g.add(s);return g}});
CITIES.fi.npcMdl=()=>fromGLB((FITUR++)%2?'turista2':'turista',MODELS.w,1,true);
CITIES.fi.onNew=function(){for(const n of stato.NPCS)n.m=null;if(FIFX)for(const c of FIFX.cams)c.cd=0};
CITIES.fi.onUpdate=function(dt){if(!FIFX)return;for(const c of FIFX.cams){c.cd-=dt;if(c.cd<=0&&Math.hypot(c.x-P.x,c.y-P.y)<1.1){c.cd=25;const n=Math.min(P.ammo,5);P.ammo-=n;snd(2400,.05,'square',.08);snd(1800,.08,'square',.08,0,.08);FIFX.flash=.5;
      stato.say(n?`Flash! Multa della ZTL: ti sequestrano ${n} cantucci`:'Flash! Multa della ZTL, ma hai le tasche vuote',2.4);updHud()}}
  FIFX.flash=Math.max(0,(FIFX.flash||0)-dt*2)};
CITIES.fi.onRender=function(t){if(!FIFX)return;fiFlash(stato.state==='play'&&!OPT.noflash?FIFX.flash||0:0);
  FIFX.wt.offset.set(t*.03,Math.sin(t*.4)*.02);for(const c of FIFX.cams)c.l.material.opacity=.4+.6*(Math.sin(t*5+c.x)>0);
  const F=FIFX.door;F.visible=stato.doorOpen;if(stato.doorOpen){F.userData.ar.position.y=2.3+Math.sin(t*4)*.18;F.userData.ar.rotation.y=t*2;F.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}
  const B=stato.ENTS.userData.bolts;stato.bolts.forEach((b,i)=>{const m=B[i];if(!m||!m.userData.cl)return;if(!b.fk)b.fk=fiThrower(b);m.userData.cl.visible=b.fk==='mac';m.userData.sp.visible=b.fk!=='mac';m.userData.cl.rotation.z=t*11;m.rotation.y=Math.atan2(-b.vy,b.vx)})};
{const tm0=stato.toMenu;stato.toMenu=function(){if(FIEYE)fiFlash(0);tm0()}}
}

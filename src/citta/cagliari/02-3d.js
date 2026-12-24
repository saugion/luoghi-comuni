import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {OPT} from '../../motore/01-opzioni.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {pick} from '../milano/01-dati.js';
import {VBUF, b64ab, talk} from '../../motore/03-voci.js';
import {P, foes, items, obs, cell, covered, AC, SFX, noise, N4} from '../../motore/04-stato-audio-input.js';
import {RND, GSCN, GUN, WORLD, lam, T3, glbStatic, LBL, geo, box, cyl, sph, mergeByMat, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std, mesh, sphG} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {panni} from '../../motore/09-architetture.js';
import {blobMesh} from '../../motore/11-grafica.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {CAWATER, baa} from './01-dati.js';

let CANUM, numTex;
// ---- health: filu 'e ferru, the grappa that was hidden underground with a wire to find it again; breath: Cannonau
const caGlass=()=>new THREE.MeshStandardMaterial({color:0xddf2f6,roughness:.05,metalness:.15,transparent:true,opacity:.45});

function caLabel(s,w,y,z){const m=new THREE.Mesh(geo('cal'+w,()=>new THREE.PlaneGeometry(w,w*.42)),new THREE.MeshLambertMaterial({map:LBL(s,96,40,'#f6f0de','#7a1a10',s.length>9?11:14),emissive:0x302418}));m.position.set(0,y,z);return m}

function mkFilu(){const g=new THREE.Group(),gl=caGlass(),wire=std(0x8a8c90,.35,.9);g.add(cyl(.085,.085,.24,std(0xbfeaf2,.1,.1,{emissive:0x2a6a78,emissiveIntensity:.5,transparent:true,opacity:.85}),0,.13,0,18),cyl(.092,.092,.27,gl,0,.14,0,18),cyl(.032,.085,.07,gl,0,.3,0,14),cyl(.032,.032,.07,gl,0,.36,0,12),cyl(.036,.036,.05,std(0x9a6a38,.9),0,.41,0,12));
  g.add(caLabel('FILU E FERRU',.17,.14,.094));const t=mesh(geo('cawt',()=>new THREE.TorusGeometry(.062,.007,6,20)),wire,0,.34,0);t.rotation.x=1.35;g.add(t,box(.008,.17,.008,wire,.1,.37,0),box(.05,.008,.008,wire,.08,.45,0));return bake(g)}

function mkCannonau(){const g=new THREE.Group(),gl=caGlass(),wine=std(0x7a0c28,.2,0,{emissive:0x50041a,emissiveIntensity:.55}),green=std(0x1c3a1a,.15,.3);g.add(cyl(.16,.15,.02,std(0x9a6a3a,.75),0,.01,0,22));
  g.add(cyl(.055,.055,.23,green,-.06,.135,-.02,14),cyl(.022,.055,.05,green,-.06,.275,-.02,12),cyl(.022,.022,.09,green,-.06,.34,-.02,10),cyl(.025,.025,.02,std(0x8a1030,.4,.5),-.06,.39,-.02,10));
  const l=caLabel('CANNONAU',.1,.13,.037);l.position.x=-.06;g.add(l,cyl(.052,.038,.07,wine,.075,.14,.04,14),cyl(.062,.042,.1,gl,.075,.155,.04,14),cyl(.008,.008,.08,gl,.075,.065,.04,8),cyl(.042,.042,.008,gl,.075,.024,.04,14));return bake(g)}

export const mkCaItem=k=>k==='a'?mkCannonau():mkFilu();

export const mkMurShot=()=>{const g=new THREE.Group(),sp=new THREE.Sprite(new THREE.SpriteMaterial({map:numTex(5),depthWrite:false,transparent:true,fog:false}));sp.scale.set(.46,.23,1);g.add(sp,glowS(0xffc040,.3));return g};

export const mkSandBall=()=>{const g=new THREE.Group(),m=std(0xe8c474,1,0,{emissive:0x5a3a10,emissiveIntensity:.6});for(let i=0;i<7;i++)g.add(sph(.03+(i%3)*.012,m,Math.cos(i*2.4)*.06,Math.sin(i*1.7)*.05,Math.sin(i*2.4)*.06));g.add(glowS(0xffd070,.45));return g};

// ---- the hand that plays murra: one smooth sculpted hand for every count of fingers
function caHand(n){const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},
    cone=(x,y,z,a,b,ra,rb)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],t=Math.max(0,Math.min(1,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return Math.hypot(px-bx*t,py-by*t,pz-bz*t)-ra-(rb-ra)*t};
  // which fingers are out for 0..5: thumb, index, middle, ring, little
  const OUT=[[0,0,0,0,0],[0,1,0,0,0],[0,1,1,0,0],[1,1,1,0,0],[0,1,1,1,1],[1,1,1,1,1]][n],F=[];
  [-.034,-.012,.012,.034].forEach((x,i)=>{const len=[.078,.086,.08,.062][i],base=[x,.004,-.004];
    F.push(OUT[i+1]?[base,[x*1.3,len*.55+.004,-.012],[x*1.55,len+.008,-.02]]:[base,[x,.012,-.038],[x*.95,-.018,-.03]])});
  F.push(OUT[0]?[[-.036,-.05,0],[-.072,-.028,-.012],[-.096,-.002,-.02]]:[[-.036,-.05,0],[-.038,-.018,-.03],[-.006,-.012,-.038]]);
  const sdf=(x,y,z)=>{let d=cone(x,y,z,[0,-.07,.004],[0,-.008,-.002],.028,.022);for(const bx of[-.03,-.01,.01,.03])d=smin(d,cone(x,y,z,[bx*.5,-.072,.006],[bx,.0,-.004],.022,.015),.012);
    F.forEach((f,i)=>{const th=i===4;let q=smin(cone(x,y,z,f[0],f[1],th?.017:.0122,th?.0132:.0108),cone(x,y,z,f[1],f[2],th?.0132:.0108,th?.0108:.0088),.004);d=smin(d,q,th?.012:.005)});
    return smin(d,cone(x,y,z,[0,-.066,.004],[.004,-.13,.014],.027,.03),.014)};
  const paint=(x,y,z)=>{const v=.5+.5*Math.sin(x*190+Math.sin(z*130)*1.7)*Math.sin(y*170+x*60);return[.42+.04*v,.17+.025*v,.09+.018*v]};
  const g=new THREE.Group();g.add(blobMesh(sdf,paint,[-.115,-.145,-.062],[.07,.102,.045],.0042,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,envMapIntensity:.7})));return g}

let MUR=null;

const CAHANDS=[];

function buildMur(){MUR=new THREE.Group();for(let n=0;n<6;n++){const h=caHand(n);h.visible=false;MUR.add(h);CAHANDS.push(h)}
  // shirt cuff, and the sleeve of a brown velvet jacket
  const white=new THREE.MeshStandardMaterial({color:0xf2eee2,roughness:.85}),velvet=new THREE.MeshStandardMaterial({color:0x4a2a16,roughness:.95}),gold=new THREE.MeshStandardMaterial({color:0xd8a848,metalness:.8,roughness:.3});
  const sl=(r0,r1,a,b,m)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r0,d.length(),24),m);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());MUR.add(o)};
  sl(.033,.035,[.004,-.118,.012],[.01,-.158,.024],white);sl(.042,.07,[.009,-.15,.022],[.06,-.42,.2],velvet);
  for(const y of[-.19,-.22])MUR.add(new THREE.Mesh(new THREE.SphereGeometry(.006,10,8),gold).translateX(-.028).translateY(y).translateZ(.074));
  GSCN.add(MUR)}

// ---- the voice of the murra: its own channel, so it never silences the others
const CASH={2:'Dus!',3:'Tres!',4:'Cuatru!',5:'Cincu!',6:'Ses!',7:'Seti!',8:'Otu!',9:'Noi!',10:'Murra!'};

let CAEND=0;

function murSay(n){if(!OPT.voci||!OPT.audio||!AC||!stato.VCLIP)return;const k=CASH[n];if(!stato.VCLIP[k])return;const go=b=>{if(!b)return;VBUF[k]=b;if(AC.currentTime<CAEND)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=1.1;s.connect(g);g.connect(SFX);s.start();CAEND=AC.currentTime+Math.max(.42,b.duration)};
  if(VBUF[k])go(VBUF[k]);else{const p=AC.decodeAudioData(b64ab(stato.VCLIP[k]),go,()=>{});if(p&&p.catch)p.catch(()=>{})}}

// the two Pisan towers of Castello: three sides of white stone, the fourth open with its wooden galleries
function caTower(h,eleph){const g=new THREE.Group(),st=std(0xe6d8b0,.9),edge=std(0xf2e8c8,.85),wood=std(0x5a3418,.8),dark=std(0x2a1c10,.95);
  g.add(box(1.5,h,.16,st,0,h/2,-.67),box(.16,h,1.5,st,-.67,h/2,0),box(.16,h,1.5,st,.67,h/2,0),box(1.2,h-.3,.08,dark,0,h/2-.15,.42),box(1.5,3.0,.16,st,0,1.5,.67));
  for(let y=3.05;y<h-.4;y+=.75){g.add(box(1.34,.07,.5,wood,0,y,.55),box(1.34,.04,.04,wood,0,y+.3,.78));for(let x=-.6;x<=.61;x+=.2)g.add(box(.03,.3,.03,wood,x,y+.15,.78));g.add(box(.06,.72,.06,wood,-.62,y+.36,.7),box(.06,.72,.06,wood,.62,y+.36,.7))}
  g.add(box(1.7,.1,1.7,edge,0,h+.05,0),box(1.6,.09,1.6,edge,0,3.0,0));for(let i=-2;i<=2;i++)for(const [x,z]of[[i*.37,-.74],[i*.37,.74],[-.74,i*.37],[.74,i*.37]])g.add(box(.17,.24,.17,st,x,h+.22,z));
  if(eleph){const s=std(0xcfc0a0,.8);const b=mesh(sphG(.17,14,10),s,0,2.42,.86);b.scale.set(1.35,.9,.8);g.add(b,sph(.11,s,.24,2.5,.88),box(.34,.07,.2,edge,0,2.17,.84));const t=cyl(.025,.04,.24,s,.36,2.38,.88,8);t.rotation.z=.35;g.add(t);for(const x of[-.13,.1])g.add(cyl(.04,.045,.16,s,x,2.26,.86,8))}
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}

// ---- the city in 3D
let CAFX=null;

let CAFLAM=null;

export function buildCagliari3d(){const st=std(0xf2e8ca,.82),st2=std(0xdccda2,.9),list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()])};
  // the sea beyond the quay, with a few boats and the masts of the port
  const wt=T3(CAWATER).clone();wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(50,30);wt.needsUpdate=true;const sea=new THREE.Mesh(new THREE.PlaneGeometry(140,60),new THREE.MeshStandardMaterial({map:wt,roughness:.2,metalness:.1,emissive:0x063a48,emissiveIntensity:.5}));sea.rotation.x=-Math.PI/2;sea.position.set(25,-.08,75);sea.receiveShadow=true;WORLD.add(sea);CAFX={wt};
  const hull=std(0xf4f4f2,.4),blue=std(0x1a4a8a,.5);for(const [x,z,s]of[[6,46.4,1],[13,47.3,.7],[22,46.2,.85],[33,47.6,1.2],[41,46.3,.8],[48,47,1]]){put(box(1.6*s,.22*s,.55*s,hull,x,.04,z));put(box(1.5*s,.07,.58*s,blue,x,-.02,z));put(box(.6*s,.2*s,.36*s,hull,x-.2*s,.24*s,z));put(cyl(.015,.02,1.8*s,st2,x+.25*s,.9*s,z,6))}
  // Bastione di Saint Remy: the great arch with its twin columns, the two flights of steps and the terrace above
  const col=(x,z,h)=>{put(box(.3,.16,.24,st,x,.08,z));put(cyl(.085,.105,h,st,x,.16+h/2,z,14));put(box(.28,.2,.24,st,x,h+.26,z))};
  for(const x of[23.55,23.85,25.15,25.45])col(x,22.1,3.2);
  put(box(2.5,.3,.34,st,24.5,3.72,22.12));put(box(2.1,.18,.3,st2,24.5,3.96,22.1));
  {const a=new THREE.Mesh(new THREE.TorusGeometry(.66,.09,10,28,Math.PI),st);a.position.set(24.5,2.3,22.06);put(a);const s=new THREE.Shape();s.moveTo(-1.15,0);s.lineTo(1.15,0);s.lineTo(0,.6);s.lineTo(-1.15,0);const p=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.24,bevelEnabled:false}),st);p.position.set(24.5,4.05,21.96);put(p)}
  put(box(10.1,.22,.3,st,25,5.02,21.98));for(let x=20.15;x<30;x+=.24)put(cyl(.035,.05,.34,st,x,5.3,22.02,6));put(box(10,.09,.14,st,25,5.5,22.02));
  for(const x of[20.1,22,27,29.9]){put(box(.2,.56,.2,st2,x,5.4,22.02));put(sph(.12,st,x,5.78,22.02))}
  for(const dir of[-1,1])for(let i=0;i<12;i++){const x=24.5+dir*(1.2+i*.33);put(box(.34,.57+i*.33,.14,i%2?st:st2,x,(.57+i*.33)/2,22.05));put(box(.36,.07,.18,st,x,.57+i*.33,22.07));put(box(.04,.34,.04,st,x,.77+i*.33,22.13))}
  // white coping on the walls of Castello
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){if(stato.map[y][x]!=='w')continue;for(const [dx,dy]of N4){const n=cell(x+dx,y+dy);if(!(n==='.'||n==='q'))continue;put(box(dx?.18:1.02,.16,dx?1.02:.18,st,x+.5+dx*.52,3.62,y+.5+dy*.52));for(const u of[-.3,.2])put(box(dx?.16:.22,.24,dx?.22:.16,st2,x+.5+dx*.5+(dx?0:u),3.82,y+.5+dy*.5+(dx?u:0)))}}
  // the cathedral's bell tower and dome
  put(box(1.3,7.4,1.3,st2,33.6,3.7,7.2));for(const y of[3.6,5.2,6.6])put(box(1.42,.12,1.42,st,33.6,y,7.2));{const c=new THREE.Mesh(new THREE.ConeGeometry(.9,1.1,4),std(0xc86a40,.8));c.position.set(33.6,7.95,7.2);c.rotation.y=Math.PI/4;put(c)}
  put(cyl(1.2,1.2,1.0,st,33.6,5.2,10.6,8));{const d=mesh(sphG(1.15,20,14),std(0xd8743a,.6),33.6,5.7,10.6);d.scale.set(1,.85,1);put(d)}put(box(.05,.5,.05,st2,33.6,6.85,10.6));
  for(const m of mergeByMat(list))WORLD.add(m);
  // the open door: glow, arrow and sign
  {const F=new THREE.Group(),halo=glowS(0xffa030,2.4);halo.position.set(24.5,1.0,22.2);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cone=new THREE.Mesh(new THREE.ConeGeometry(.35,.6,4),gm);cone.rotation.x=Math.PI;ar.add(cone,box(.18,.5,.18,gm,0,.5,0));ar.position.set(24.5,2.3,22.7);
    const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.5,.5,1);sg.position.set(24.5,3.3,22.7);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);CAFX.door=F}
  panni(.16,919);
  // flamingos from the Molentargius ponds, flying over in a V
  {const fl=new THREE.Group(),pink=new THREE.MeshLambertMaterial({color:0xf49ab4,emissive:0x50202c,side:THREE.DoubleSide}),dark=new THREE.MeshLambertMaterial({color:0x2a1a20}),wings=[];
    for(let i=0;i<9;i++){const b=new THREE.Group(),body=sph(.1,pink);body.scale.set(2.2,.8,.8);b.add(body,box(.34,.03,.03,pink,.32,.04,0),sph(.045,pink,.5,.06,0),box(.08,.025,.025,dark,.56,.045,0),box(.4,.015,.015,pink,-.38,-.04,0));
      for(const s of[-1,1]){const w=new THREE.Group(),m=box(.2,.012,.42,pink,0,0,s*.24);w.add(m,box(.14,.012,.12,dark,-.02,0,s*.5));b.add(w);wings.push([w,s,i])}
      const k=Math.ceil(i/2),sd=i%2?1:-1;b.position.set(-k*.62,(i%3)*.06,sd*k*.55);fl.add(b)}
    fl.traverse(o=>{if(o.isMesh)o.castShadow=false});WORLD.add(fl);CAFLAM={g:fl,wings}}}

// ---- the shepherd, the men at the bar, the maestrale and the sand in your eyes
let CAW={st:'calm',t:14};

let CASH2=null;

let CAPS=null;

const caLine=(q,who,d=2.6)=>{talk(q,who);stato.say('«'+q+'»',d)};

let CAEYE=null;

function caEyes(a){if(!CAEYE){CAEYE=document.createElement('div');CAEYE.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:3;background:radial-gradient(circle at 50% 50%,#e8c47455 0,#d8a850cc 70%,#b8883aee 100%);opacity:0';document.body.appendChild(CAEYE)}CAEYE.style.opacity=a}

// run once, in the order listed in main.js
export function avvia(){
// ---------- Cagliari: models, props, pickups, the murra hand, the sheep, the shepherd and the maestrale ----------
CGLB.ca=['pecora','pecoranera','ladro','pastore','anziano','sabbia'];
{const PW=MODELS.w,sheepM=key=>{const w=fromGLB(key,()=>{const g=new THREE.Group();g.add(box(.88,.62,.42,lam(key==='pecora'?0xf2ecdc:0x222026),0,.31,0));return g});w.userData.quad=['leg_fl','leg_br','leg_fr','leg_bl'].map(n=>w.getObjectByName(n)).filter(Boolean);return w};
  Object.assign(MODELS,{pe:()=>sheepM('pecora'),pn:()=>sheepM('pecoranera'),ls:()=>fromGLB('ladro',PW,1.02,true)})}
// ---- the flying numbers of the murra and the handfuls of sand
CANUM=new Map();
numTex=n=>{let t=CANUM.get(n);if(!t){const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d'),s=n===10?'MURRA!':String(n);g.font=`900 ${n===10?62:108}px Rubik,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=16;g.strokeStyle='#5a1408';g.strokeText(s,128,68);g.fillStyle=n===10?'#ff5a2a':'#ffd23a';g.fillText(s,128,68);
    t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;CANUM.set(n,t)}return t};
{const r3=stato.render3d;stato.render3d=function(now){if(RND){const ca=stato.C.id==='ca';if(ca&&!MUR)buildMur();if(GUN)GUN.visible=!ca;if(MUR){MUR.visible=ca;
    if(ca){const k=Math.min(1,(P.kick||0)),n=k>.12?(P.mur||5):0,bob=Math.abs(Math.sin(P.bob))*.008;CAHANDS.forEach((h,i)=>h.visible=i===n);
      // the arm swings down and forward, as when you slap your number on the table
      MUR.position.set((GUN?GUN.userData.bx:.13)+.005+Math.cos(P.bob)*.006-k*.035,-.07-bob+k*.012,-.42-k*.07);MUR.rotation.set(-.5-k*.35,-.18,.12)}}}r3(now)}}
{const sh=stato.shoot;stato.shoot=function(){const before=stato.shots.length;sh();if(stato.C.id!=='ca'||stato.shots.length<=before)return;const a=1+(Math.random()*5|0),b=1+(Math.random()*5|0),murra=Math.random()<.13,mine=murra?5:a,tot=murra?10:Math.min(9,a+b),s=stato.shots[stato.shots.length-1];
  P.mur=mine;s.num=tot;s.dmg=tot===10?2:1;murSay(tot)}}
// ---- props
Object.assign(PROPS,{
  pal(){const g=new THREE.Group(),tr=std(0x7a5a34,.95),lf=std(0x3a7a2a,.8,0,{side:THREE.DoubleSide});for(let i=0;i<9;i++)g.add(cyl(.075-i*.003,.09-i*.003,.25,tr,0,.125+i*.24,0,9));
    for(let i=0;i<9;i++){const a=i/9*6.28,p=new THREE.Group();const l1=box(.5,.012,.17,lf,.25,0,0),l2=box(.42,.01,.1,lf,.66,-.1,0);l2.rotation.z=-.55;p.add(l1,l2);p.position.y=2.25;p.rotation.y=a;p.rotation.z=.25-(i%2)*.2;g.add(p)}
    g.add(sph(.14,std(0x8a6a2a,.9),0,2.22,0),cyl(.24,.27,.14,std(0xd8ccb0,.9),0,.07,0,14));return g},
  cf(){const g=new THREE.Group(),st=std(0xd8d0be,.75),br=std(0x5a7a68,.4,.7);g.add(box(.62,.2,.62,st,0,.1,0),box(.46,.7,.46,st,0,.55,0),box(.58,.08,.58,st,0,.94,0));
    const skin=std(0x6a8a76,.4,.7);for(const s of[-.07,.07])g.add(cyl(.05,.045,.34,br,s,1.15,0,8));g.add(cyl(.13,.17,.2,br,0,1.38,0,12),cyl(.15,.12,.3,br,0,1.62,0,12),sph(.1,skin,0,1.87,0),cyl(.105,.1,.05,br,0,1.96,0,12));
    const cape=box(.34,.7,.04,br,0,1.42,-.13);cape.rotation.x=.14;g.add(cape);const a=cyl(.035,.03,.42,br,.27,1.83,0,8);a.rotation.z=-.95;g.add(a,sph(.045,skin,.44,1.96,0),cyl(.03,.035,.4,br,-.19,1.53,.03,8));
    const pl=new THREE.Mesh(geo('cfpl',()=>new THREE.PlaneGeometry(.4,.14)),new THREE.MeshLambertMaterial({map:LBL('CARLO FELICE',96,32,'#e8e0cc','#3a2a1a',11)}));pl.position.set(0,.6,.232);g.add(pl);return g},
  tmur(){const g=new THREE.Group(),wood=std(0x8a5a2e,.75),dk=std(0x5a3a1c,.8);g.add(cyl(.27,.27,.035,wood,0,.47,0,20),cyl(.03,.03,.46,dk,0,.23,0,8),cyl(.14,.16,.03,dk,0,.015,0,14));
    g.add(cyl(.028,.028,.12,std(0x1c3a1a,.2,.3),.06,.55,.05,10),cyl(.024,.019,.05,std(0x7a0c28,.2),-.07,.51,-.04,10),cyl(.024,.019,.05,std(0x7a0c28,.2),-.02,.51,.09,10));
    for(const s of[-1,1]){const S=glbStatic('anziano');if(S){S.g.scale.setScalar(.52);S.g.position.set(s*.46,0,0);S.g.rotation.y=s<0?0:Math.PI;g.add(S.g)}else g.add(box(.2,.9,.24,std(0x2a2018,.9),s*.45,.45,0))}return g},
  tosp(){return caTower(5.6,0)},tele(){return caTower(5,1)}});
CITIES.ca.npcMdl=()=>fromGLB('pastore',MODELS.w,1.06,true);
CITIES.ca.onNew=function(){CAW={st:'calm',t:16+Math.random()*8};CAPS={say:0,gift:false,hit:0};P.blind=0;P.mur=5;for(const n of stato.NPCS)n.m=null};
{const h0=stato.hurtP;stato.hurtP=function(n,sx,sy,tier){if(stato.C.id==='ca'&&n===8&&stato.state==='play'){P.blind=1;if(stato.msgT<=0||Math.random()<.5)stato.say('Sabbia negli occhi! Ma dai!',1.4)}h0(n,sx,sy,tier)}}
CITIES.ca.onUpdate=function(dt){
  const W=CAW;W.t-=dt;const under=covered(P.x,P.y);
  if(W.t<=0){if(W.st==='calm'){W.st='warn';W.t=2;noise(2.2,.2,300,1600);stato.say('Arriva il maestrale! Riparati sotto i portici',2)}else if(W.st==='warn'){W.st='blow';W.t=4.5;noise(4.5,.32,1500,400);noise(4.5,.16,700,900)}else{W.st='calm';W.t=18+Math.random()*12}}
  if(W.st==='blow'){const wx=.75,wy=.66;if(!under)stato.tryMove(P,wx*.95*dt,wy*.95*dt,.22,false);
    for(const s of stato.shots){s.vx+=wx*3.5*dt;s.vy+=wy*3.5*dt}
    if(Math.random()<dt*34){const x=P.x-wx*3+(Math.random()-.5)*6,y=P.y-wy*3+(Math.random()-.5)*6;if(cell(x,y)!=='p')stato.parts.push({x,y,z:.1+Math.random()*.9,vx:wx*(5+Math.random()*3),vy:wy*(5+Math.random()*3),vz:Math.random()*1.2-.2,life:.9,col:[0xfff4f4f4,0xff58a8d8,0xff3a8a5a,0xff9ad0f0][Math.random()*4|0],g:1})}}
  // the shepherd: furious words, kind heart
  const n=stato.NPCS[0];if(n&&CAPS){CAPS.say-=dt;CAPS.hit-=dt;const d=Math.hypot(n.x-P.x,n.y-P.y);
    if(d<2.4&&CAPS.say<=0){CAPS.say=9;if(!CAPS.gift){CAPS.gift=true;caLine(stato.C.pgift,'ps');const it={k:'h',x:n.x+(P.x-n.x)*.45,y:n.y+(P.y-n.y)*.45};items.push(it);if(stato.ENTS)stato.mkItem3(it)}else caLine(pick(stato.C.pline),'ps',3.4)}
    if(CAPS.hit<=0&&stato.shots.some(s=>Math.hypot(s.x-n.x,s.y-n.y)<.4&&s.z<1.2)){CAPS.hit=6;CAPS.say=4;caLine(stato.C.phit,'ps')}}
  // the old men at the bar shout their own numbers
  P.barSay=(P.barSay||2)-dt;if(P.barSay<=0){P.barSay=1.6+Math.random()*2;if(obs.some(o=>o.k==='tmur'&&Math.hypot(o.x-P.x,o.y-P.y)<3.4)){const q=pick(stato.C.chic);talk(q,'mo');if(stato.msgT<=0)stato.say('Al bar: «'+q+'»',1.2)}}
  if(Math.random()<dt*.14&&foes.some(f=>!f.dead&&(f.k==='pe'||f.k==='pn')&&Math.hypot(f.x-P.x,f.y-P.y)<9))baa(.45);
  P.blind=Math.max(0,(P.blind||0)-dt*1.1)};
CITIES.ca.onRender=function(t){
  caEyes(stato.state==='play'?Math.min(.85,P.blind||0):0);
  if(CAFX){CAFX.wt.offset.set(t*.02,Math.sin(t*.4)*.02);const F=CAFX.door;if(F){F.visible=stato.doorOpen;if(stato.doorOpen){F.userData.ar.position.y=2.3+Math.sin(t*4)*.18;F.userData.ar.rotation.y=t*2;F.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}}}
  if(CAFLAM){const a=t*.11;CAFLAM.g.position.set(24+Math.cos(a)*13,5.6+Math.sin(t*.5)*.3,26+Math.sin(a)*11);CAFLAM.g.rotation.y=-a-Math.PI/2;for(const [w,s,i]of CAFLAM.wings)w.rotation.x=s*Math.sin(t*6+i*.5)*.6}
  for(const f of foes){const q=f.m&&f.m.userData.quad;if(!q||!q.length||f.dead)continue;const sw=f.awake?Math.sin(t*(f.chg>0?20:11)+f.ph)*(f.wind>0?.15:.6):0;q.forEach((l,i)=>l.rotation.z=i<2?sw:-sw)}
  const S=stato.ENTS.userData.shots;stato.shots.forEach((s,i)=>{if(!S[i])return;const sp=S[i].children[0],m=numTex(s.num||5);if(sp.material.map!==m){sp.material.map=m;sp.material.needsUpdate=true}S[i].rotation.set(0,0,0)})};
// leaving Cagliari must not leave sand on the screen
{const tm0=stato.toMenu;stato.toMenu=function(){caEyes(0);tm0()}}
}

import {mare, flotta} from '../../motore/31-mare.js';
import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, snd, noise, updHud} from '../../motore/04-stato-audio-input.js';
import {WORLD, T3, box, cyl, sph, mergeByMat, bake, LBL, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {quota} from '../../motore/28-rilievo.js';
import {piede} from '../../motore/29-case.js';
import {avviaCammello, muoviCammello, disegnaCammello} from './04-cammello.js';

const glow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});
const luce=(c,r=.55,k=.22)=>std(c,r,0,glow(c,k));
const cipolla=(m,paglia,r,x,y,z)=>{const g=new THREE.Group(),b=sph(r,m,0,0,0);b.scale.set(1,.9,1);g.add(b,cyl(r*.18,r*.34,r*.7,paglia,0,r*1.05,0,8));g.position.set(x,y,z);return g};

// ---- food: fileja with 'nduja, a granita, bread with 'nduja and onion; the crate of onions
function fileja(){const g=new THREE.Group(),pasta=luce(0xf0d070),sugo=luce(0xb81808,.4);g.add(cyl(.24,.19,.04,std(0xf4f0e4,.5),0,.025,0,24));
  for(let i=0;i<22;i++){const a=i*2.4,d=.02+(i%5)*.03,p=cyl(.018,.018,.13,pasta,Math.cos(a)*d,.06+(i%4)*.014,Math.sin(a)*d,6);p.rotation.set(Math.PI/2,0,a*1.7);g.add(p)}
  for(let i=0;i<8;i++){const a=i*.8;g.add(sph(.028,sugo,Math.cos(a)*.07,.11,Math.sin(a)*.07))}return bake(g)}
function granita(){const g=new THREE.Group(),vetro=new THREE.MeshStandardMaterial({color:0xdcf0f8,roughness:.08,transparent:true,opacity:.35,depthWrite:false});
  g.add(cyl(.075,.055,.18,luce(0xe83868,.4,.35),0,.1,0,18),sph(.078,luce(0xf8a0b8),0,.2,0),cyl(.09,.065,.2,vetro,0,.11,0,18),cyl(.01,.01,.22,std(0xffffff,.4),.04,.27,0,6));return bake(g)}
function paneNduja(){const g=new THREE.Group(),pane=luce(0xc88430,.7,.15),mollica=luce(0xf0d8a0),nduja=luce(0xc8200c,.4,.35),anello=luce(0x8a1450);
  g.add(cyl(.28,.24,.03,std(0x8a5a2a,.8),0,.02,0,24));for(const x of[-.1,.11]){g.add(box(.18,.07,.26,pane,x,.07,0),box(.16,.012,.24,mollica,x,.11,0),box(.11,.025,.17,nduja,x,.125,0));
    const t=new THREE.Mesh(new THREE.TorusGeometry(.045,.012,8,16),anello);t.rotation.x=-Math.PI/2;t.position.set(x,.145,.02);g.add(t)}return bake(g)}
function cassetta(){const g=new THREE.Group(),legno=luce(0xa8703a,.85,.15),m=luce(0x8a1450,.45,.3),paglia=std(0xd8b060,.9);
  g.add(box(.36,.02,.26,legno,0,.02,0));for(const z of[-.13,.13])g.add(box(.36,.05,.015,legno,0,.07,z),box(.36,.05,.015,legno,0,.14,z));for(const x of[-.18,.18])g.add(box(.015,.16,.26,legno,x,.09,0));
  for(let i=0;i<8;i++)g.add(cipolla(m,paglia,.055,-.12+(i%4)*.08,.14+(i>3?.02:0),-.05+(i/4|0)*.1));return g}
const CIBI={a:cassetta,h:fileja,f:granita,s:granita,r:paneNduja};

// ---- what flies from you (red onions) and at you: a sandal, an onion, a sunbed
const mkShot=()=>{const g=new THREE.Group();g.add(cipolla(std(0x8a1450,.35,0,glow(0x3a0420,.9)),std(0xd8b060,.8,0,glow(0x4a3a10,.8)),.085,0,0,0),glowS(0xff70b0,.32));return g};
const mkBolt=()=>{const g=new THREE.Group(),sandalo=new THREE.Group(),frutto=new THREE.Group(),lettino=new THREE.Group();
  const cuoio=std(0x8a5020,.6,0,glow(0x3a1a06,.7));sandalo.add(box(.26,.04,.12,cuoio),box(.03,.05,.125,cuoio,.04,.04,0),box(.03,.05,.125,cuoio,-.06,.04,0),glowS(0xffc080,.3));
  frutto.add(cipolla(std(0x8a1450,.35,0,glow(0x3a0420,.9)),std(0xd8b060,.8),.09,0,0,0),glowS(0xff70b0,.3));
  const telo=std(0x1a7ab8,.7,0,glow(0x083a58,.8)),bianco=std(0xf4f0e4,.7,0,glow(0x4a4a44,.7)),tubo=std(0xc8ccd4,.3,.8);for(let i=0;i<5;i++)lettino.add(box(.07,.025,.18,i%2?telo:bianco,-.16+i*.08,0,0));for(const z of[-.1,.1])lettino.add(box(.44,.02,.02,tubo,0,0,z));lettino.add(glowS(0x80d0ff,.34));
  g.add(sandalo,frutto,lettino);g.userData={tps:sandalo,tpv:frutto,tpb:lettino};return g};

// ---- the voices
export const GRIDA={tps:['Wunderbar! Scotto ma wunderbar!','Dov’è la mia sdraio?','Cappuccino, bitte, alle quattordici!'],
  tpv:['Cipolle di Tropea, quelle vere!','Dolci come il miele, signo’!','Vengono da qua dietro, giuro!'],
  tpb:['Ero qua dalle sei!','L’asciugamano è mio!','Questa fila è di famiglia!'],
  tpc:['A Milano si parcheggia meglio!','Fammi passare che ho fretta!','Sono di qua, eh!'],
  u:['U camiuzzu! Levati!','Arriva u camiuzzu!','Occhio al fuoco, figghiolu!']};
const grido=(k,quando=1)=>{if(Math.random()>quando)return;const q=frase(GRIDA[k]);talk(q);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

let FX=null;

// the whole front of the sanctuary, as it looks from the stairs: porch, blind arches, windows, stripes
function facciata(){const c=document.createElement('canvas');c.width=448;c.height=168;const g=c.getContext('2d');
  g.fillStyle='#f0e4c8';g.fillRect(0,0,448,168);
  g.fillStyle='#d2b484';for(const [x,w]of[[0,30],[88,22],[182,22],[244,22],[338,22],[418,30]])for(let y=24;y<168;y+=10)g.fillRect(x,y,w,5);
  for(let y=90;y<168;y+=10)g.fillRect(0,y,448,4);
  g.fillStyle='#e0cca4';g.fillRect(0,18,448,5);g.fillRect(0,78,448,7);
  const arco=(x,y,r,fondo,colore)=>{g.fillStyle=colore;g.fillRect(x-r,y,r*2,fondo-y);g.beginPath();g.arc(x,y,r,Math.PI,0);g.fill()};
  for(const x of[92,158,224,290,356]){arco(x,48,13,70,'#c4a474');arco(x,48,9,68,'#5a6a7a');g.fillStyle='#e8dcc0';g.fillRect(x-1,42,2,26);g.fillRect(x-9,54,18,2)}
  for(const [x,r]of[[158,27],[224,32],[290,27]]){arco(x,124,r+6,168,'#d8bc8c');arco(x,124,r,168,'#6a4228');arco(x,130,r-7,168,'#3a2414')}
  for(const x of[84,364]){arco(x,122,32,168,'#d8bc8c');arco(x,122,27,168,'#f0e4c8');g.fillStyle='#4a5260';g.fillRect(x-7,134,14,16)}
  const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshStandardMaterial({map:tex,roughness:.85})}

// a gabled roof, ridge along x
function tetto(m,w,h,d,x,y,z){const s=new THREE.Shape();s.moveTo(-d/2,0);s.lineTo(d/2,0);s.lineTo(0,h);s.lineTo(-d/2,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o}

export function buildTropea3d(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const bianco=std(0xf4ecda,.8),tufo=std(0xc89c60,.85),coppo=std(0xa8502e,.75),nero=std(0x2a2420,.9),bronzo=std(0x3a4a40,.45,.6),verde=std(0x3a6a24,.95),chiaro=std(0x6a9a38,.95),fico=std(0xd8402a,.6),schiuma=std(0xf8fcff,.6,0,glow(0x88aabb,.3));
  // ---- Santa Maria dell'Isola: the striped front with its three-arched porch, the bell gable and the pinnacles
  {const cx=24.5,z=3;put(tetto(coppo,2.4,.45,1.2,cx+1.8,2.6,1));
    const fronte=new THREE.Mesh(new THREE.PlaneGeometry(7,2.6),facciata());fronte.position.set(cx,1.3,z+.012);put(fronte);
    put(box(1.3,1,.3,bianco,cx,3.1,z-.2));for(const h of[2.85,3.1,3.35])put(box(1.32,.09,.32,tufo,cx,h,z-.2));
    for(const d of[-.27,.27]){put(box(.26,.42,.02,nero,cx+d,3.08,z-.04));const arco=cyl(.13,.13,.02,nero,cx+d,3.29,z-.04,12);arco.rotation.x=Math.PI/2;put(arco);put(sph(.08,bronzo,cx+d,3.12,z-.02))}
    put(tetto(bianco,.3,.35,1.3,cx,3.6,z-.2).rotateY(Math.PI/2));put(box(.04,.3,.04,nero,cx,4.35,z-.2));put(box(.18,.04,.04,nero,cx,4.41,z-.2));
    const guglia=(x,y,h)=>{put(cyl(.015,.09,h,bianco,x,y+h/2,z-.15,6));put(sph(.05,bianco,x,y+h+.02,z-.15))};
    for(const d of[-.6,-.34,.34,.6])guglia(cx+d,3.6,.34);guglia(cx,3.9,.3);
    put(box(7.04,.12,.14,bianco,cx,2.62,z-.03));for(const x of[21.1,21.45,22.55,23.2,25.8,26.45,27.55,27.9])guglia(x,2.66,.42)}
  // ---- the cathedral: tiled roof and its square tower at the corner
  {put(tetto(coppo,6,1.3,6,46,3.8,47));put(box(1.5,2.4,1.5,tufo,49.2,5,44.8));put(box(1.7,.14,1.7,bianco,49.2,6.25,44.8));put(tetto(coppo,1.6,.6,1.6,49.2,6.3,44.8));
    for(const d of[-.3,.3]){put(box(.26,.6,.04,nero,49.2+d,5.5,44.03));put(box(.04,.6,.26,nero,48.43,5.5,44.8+d))}}
  // ---- on the rock and along the top of the cliff: boulders, caper bushes and prickly pears
  const sasso=std(0xc6ae84,.95),ombra=std(0xae966e,.95),terra=std(0x7a8450,.95),alte={r:.9,R:2.4};
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){const su=alte[stato.map[y][x]];if(!su)continue;const h=(x*13+y*29)%10;
    put(box(1,.05,1,su<1?sasso:terra,x+.5,su,y+.5));if((x*7+y*3)%4===0)continue;
    const masso=sph(.3+(h%4)*.07,sasso,x+.3+(h%5)*.1,su-.08,y+.3+((h*3)%5)*.1);masso.scale.y=.55;put(masso);
    for(let i=0;i<2;i++){const b=sph(.2+(h%3)*.05,i?chiaro:verde,x+.25+((h+i*3)%7)*.08,su+.06,y+.25+((h+i*5)%6)*.1);b.scale.y=.6;put(b)}
    if(h<3)for(const [dx,dy,a]of[[0,.25,0],[.16,.46,.5],[-.14,.5,-.4]]){const pala=sph(.15,chiaro,x+.5+dx,su+dy,y+.5);pala.scale.set(.75,1,.22);pala.rotation.z=a;put(pala);put(sph(.035,fico,x+.5+dx*1.5,su+dy+.15,y+.5))}}
  // ---- the faces of the rock are not flat: spurs of stone jut from them, down to the sand, with tufts clinging on
  {let n=0;const caso=()=>{const v=Math.sin(++n*91.7)*43758.5;return v-Math.floor(v)},scoglio=new THREE.DodecahedronGeometry(1,0);
    for(let y=1;y<stato.MH-1;y++)for(let x=1;x<stato.MW-1;x++){const su=alte[stato.map[y][x]];if(!su)continue;
      for(const [dx,dy]of[[0,1],[0,-1],[1,0],[-1,0]]){// (or where the next stretch of rock stands lower, leaving a step bare)
        const sotto=quota(x+.5+dx*.6,y+.5+dy*.6);if('rRMP'.includes(stato.map[y+dy][x+dx])&&quota(x+.5,y+.5)-quota(x+.5+dx,y+.5+dy)<.15)continue;
        for(let i=0,q=su<1?3:5;i<q;i++){const lungo=caso()-.5,m=new THREE.Mesh(scoglio,caso()<.5?sasso:ombra);
          m.position.set(x+.5+dx*.47+(dy?lungo:0),caso()*(su+sotto)-sotto,y+.5+dy*.47+(dx?lungo:0));
          m.scale.set(dx?.13:.18+caso()*.22,.14+caso()*.26,dy?.13:.18+caso()*.22);m.rotation.set(caso()*.7,caso()*3,caso()*.7);put(m);
          if(caso()<.3){const c=sph(.1+caso()*.08,caso()<.5?chiaro:verde,m.position.x+dx*.1,m.position.y+.12,m.position.z+dy*.1);c.scale.y=.6;put(c)}}}}}
  // ---- the old storerooms dug into the foot of the Island
  for(const x of[20.2,27.6,29.7]){put(box(.5,.5,.06,nero,x,.25,9.14));const arco=cyl(.25,.25,.06,nero,x,.5,9.14,14);arco.rotation.x=Math.PI/2;put(arco);put(box(.66,.08,.1,bianco,x,.8,9.14))}
  // ---- the iron railing on the parapet of the balcony
  {const ferro=std(0x1c1c20,.5,.6);for(let x=29.1;x<41;x+=.2)put(box(.025,.3,.025,ferro,x,.6,18.85));put(box(12,.035,.05,ferro,35,.76,18.85))}
  // ---- the stairs: a stone lip for every step, across the two flights
  for(const [x,z0,z1]of[[15,12,23],[24,6,10]])for(let z=z0;z<z1;z+=.45)put(box(2,.045,.09,tufo,x,.012,z));
  // ---- foam where the sand meets the sea
  for(let y=1;y<stato.MH-1;y++)for(let x=1;x<stato.MW-1;x++){if(stato.map[y][x]!=='=')continue;
    for(const [dx,dy]of[[1,0],[-1,0],[0,-1]])if(stato.map[y+dy][x+dx]==='W')put(box(dx?.16:1,.02,dy?.16:1,schiuma,x+.5+dx*.52,.012,y+.5+dy*.52))}
  for(const m of mergeByMat(list))WORLD.add(m);
  // ---- the rock is solid down to the sea. Each cell of it stands level at the height of the highest street beside
  // it, so under its foot there is nothing: stone fills it, told it stands where the beach is level (row 9.5), so that it never rises
  {const pietra=new THREE.MeshStandardMaterial({color:0xd8c4a0,map:T3(stato.WT.R[1]),roughness:.95}),sotto=[];
    for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){if(!'rRMXP'.includes(stato.map[y][x]))continue;const h=quota(...piede(x,y));if(h<.05)continue;
      const b=box(.98,h+.15,.98,pietra,x+.5,(h-.15)/2,y+.5);b.updateMatrix();sotto.push([b,b.matrix.clone()])}
    for(const m of mergeByMat(sotto)){const n=m.geometry.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([0,9.5,1],i*3);m.geometry.setAttribute('aPiede',new THREE.BufferAttribute(a,3));WORLD.add(m)}}
  // ---- the Tyrrhenian: north, west and east of the beach. It lies level, outside the houses
  const acqua=mare(0x12b0bc,0x0a5a98,[.3,-1]),onde=[];
  for(const [x0,z0,x1,z1]of[[-120,-120,180,10],[-120,10,6,18],[56,10,180,18]]){const g=new THREE.PlaneGeometry(x1-x0,z1-z0),m=new THREE.Mesh(g,acqua);
    g.setAttribute('aPiede',new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3),3));
    m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,-.09,(z0+z1)/2);m.receiveShadow=true;WORLD.add(m);onde.push(m)}
  flotta(-.09,[['vela',6,-9,1.6,0xf6f4ee],['vela',38,-13,.4,0xd8302a],['gozzo',14,-6,3,0x1a5aaa],['gozzo',34,-7,.2,0xc83a2a],['nave',-6,-30,.1],['gozzo',47,-8,1.2,0x2a8a5a]]);
  // ---- the open door of the sanctuary: glow, arrow and sign
  const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(24.5,1,3.3);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cono=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cono.rotation.x=Math.PI;ar.add(cono,box(.15,.4,.15,gm,0,.4,0));ar.position.set(24.5,2,3.6);
  const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(24.5,3,3.6);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);
  FX={door:F,onde}}

// run once, in the order listed in main.js
export function avvia(){
CGLB.tp=['tedesco','venditore','bagnante','suvtp','materasso','treccia'];
{const W=MODELS.w,C0=MODELS.c,uomo=(n,h)=>()=>fromGLB(n,W,h,true),sagoma=(x,y,z,su)=>()=>box(x,y,z,std(0),0,su,0);
  Object.assign(MODELS,{tps:uomo('tedesco',1.2),tpv:uomo('venditore',1.2),tpb:uomo('bagnante',1.22),tpc:()=>fromGLB('suvtp',sagoma(1.15,.7,.62,.35),1),tpm:()=>fromGLB('materasso',C0,1.5)})}
const C=CITIES.tp;C.vl=GRIDA;C.mkShot=mkShot;C.mkBolt=mkBolt;
// ---- props: the old cannon of the square, the onion stall, beach umbrellas, café tables and palms
Object.assign(PROPS,{
  tpcannone(){const g=new THREE.Group(),ferro=std(0x26262a,.45,.7),legno=std(0x6a4420,.85),c=cyl(.09,.13,.85,ferro,0,.4,0,14);c.rotation.x=-Math.PI/2+.12;g.add(c,box(.3,.14,.5,legno,0,.24,.1));
    for(const x of[-.18,.18]){const r=cyl(.16,.16,.06,legno,x,.16,.12,16);r.rotation.z=Math.PI/2;g.add(r)}return bake(g)},
  tpbanco(){const g=new THREE.Group(),legno=std(0x8a5a2a,.8),m=luce(0x8a1450,.45,.25),paglia=std(0xd8b060,.9),rosso=std(0xc81a20,.7),bianco=std(0xf4f0e4,.8);g.add(box(.8,.08,.5,legno,0,.45,0));for(const x of[-.36,.36])for(const z of[-.2,.2])g.add(cyl(.025,.025,.45,legno,x,.22,z,6));
    for(let i=0;i<10;i++)g.add(cipolla(m,paglia,.07,-.3+(i%5)*.15,.55,-.1+(i/5|0)*.18));for(const x of[-.38,.38])g.add(cyl(.018,.018,.75,legno,x,.85,-.22,6));for(let i=0;i<8;i++)g.add(box(.11,.03,.62,i%2?rosso:bianco,-.385+i*.11,1.24,0));
    for(const x of[-.2,.2])for(let k=0;k<4;k++)g.add(cipolla(m,paglia,.05,x,1.12-k*.09,.28));return bake(g)},
  tpombrellone(){const g=new THREE.Group(),palo=std(0xe8e8ee,.4,.6),a=std(0xe8502a,.8,0,{side:THREE.DoubleSide}),b=std(0xf4f0e4,.8,0,{side:THREE.DoubleSide}),telo=std(0x1a7ab8,.8),legno=std(0xc8ccd4,.3,.8);g.add(cyl(.022,.022,1.2,palo,0,.6,0,8));
    for(let i=0;i<8;i++){const s=new THREE.Mesh(new THREE.ConeGeometry(.55,.24,2,1,true,i*Math.PI/4,Math.PI/4),i%2?a:b);s.position.y=1.24;g.add(s)}
    g.add(box(.62,.03,.24,telo,.12,.2,.3),box(.04,.3,.24,telo,-.2,.3,.3),box(.6,.02,.02,legno,.12,.16,.19),box(.6,.02,.02,legno,.12,.16,.41));return bake(g)},
  tptavolo(){const g=new THREE.Group(),m=std(0xc8ccd4,.3,.8),c=std(0xf8f8f4,.3),r=std(0x1a6a8a,.6);g.add(cyl(.26,.26,.03,m,0,.46,0,18),cyl(.025,.025,.46,m,0,.23,0,8),cyl(.15,.15,.025,m,0,.012,0,14),cyl(.04,.033,.06,c,.08,.505,.05,10));
    for(const x of[-.4,.4]){g.add(box(.2,.03,.22,r,x,.28,0),box(.03,.32,.22,r,x+Math.sign(x)*.1,.44,0));for(const a of[-.08,.08])for(const b of[-.09,.09])g.add(cyl(.012,.012,.28,m,x+a,.14,b,6))}return bake(g)},
  tppalma(){const g=new THREE.Group(),tronco=std(0x7a5a34,.95),foglia=std(0x3a7a2a,.8,0,{side:THREE.DoubleSide});for(let i=0;i<9;i++)g.add(cyl(.075-i*.003,.09-i*.003,.25,tronco,0,.125+i*.24,0,9));
    for(let i=0;i<9;i++){const a=i*.698,f=box(.75,.015,.17,foglia,Math.cos(a)*.33,2.2,Math.sin(a)*.33);f.rotation.set(0,-a,-.42,'YXZ');g.add(f)}return bake(g)}});
Object.assign(WAKE,{tps:()=>{snd(330,.2,'square',.05,-60);grido('tps')},tpv:()=>{snd(520,.16,'triangle',.07,200);grido('tpv')},tpb:()=>{noise(.15,.12,3000,900);grido('tpb')},tpc:()=>{snd(350,.3,'square',.08);snd(440,.3,'square',.06);grido('tpc')},tpm:()=>noise(.25,.1,4000,1500)});
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='tp'){const q=C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q)}}}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='tp'||it.k==='q')return mi(it);it.m=(CIBI[it.k]||fileja)();it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0xffc060:0xff90a0,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
C.pickUp=function(it){if(it.k!=='r'||P.hp>=100)return false;P.hp=100;it.got=true;stato.say(C.txt.full,2);[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
C.onNew=avviaCammello;
C.onUpdate=muoviCammello;
C.onRender=function(t){if(!FX)return;
  // too wide to be bent with the ground: the sea sinks as you climb
  // it must not bend with the street: every corner is told it stands where the player does
  for(const m of FX.onde){m.position.y=-.09-quota(P.x,P.y);const a=m.geometry.attributes.aPiede;for(let i=0;i<a.count;i++)a.setXYZ(i,P.x,P.y,1);a.needsUpdate=true}
  const D=FX.door;D.visible=stato.doorOpen;if(stato.doorOpen){D.userData.ar.position.y=2+Math.sin(t*4)*.18;D.userData.ar.rotation.y=t*2;D.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}
  disegnaCammello(t)};
}

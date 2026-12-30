import {mare, flotta} from '../../motore/31-mare.js';
import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, snd, noise, updHud} from '../../motore/04-stato-audio-input.js';
import {WORLD, LBL, box, cyl, sph, mergeByMat, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {quota} from '../../motore/28-rilievo.js';
import {cupola} from '../arredo.js';
import {avviaBora, muoviBora, disegnaBora, bitte} from './04-bora.js';

const glow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});
const luce=(c,r=.55,k=.22)=>std(c,r,0,glow(c,k));

// ---- food: presnitz, jota, capo in B, the plate of porzina; the sack of coffee beans
function presnitz(){const g=new THREE.Group(),crosta=luce(0xc07a24,.6,.18),noci=luce(0x5a2a0c);g.add(cyl(.23,.19,.03,std(0xf4f0e4,.5),0,.02,0,22));
  const t=new THREE.Mesh(new THREE.TorusGeometry(.11,.055,10,24,5.5),crosta);t.rotation.x=-Math.PI/2;t.position.y=.09;g.add(t);for(let i=0;i<9;i++){const a=i*.6;g.add(sph(.016,noci,Math.cos(a)*.11,.145,-Math.sin(a)*.11))}return bake(g)}
function jota(){const g=new THREE.Group(),coccio=std(0x9a4a22,.6),zuppa=luce(0xc86a1c,.4),fag=luce(0xf0dca0),crauti=luce(0xe8e0a0);
  g.add(cyl(.2,.13,.13,coccio,0,.07,0,22),cyl(.18,.18,.012,zuppa,0,.138,0,22));for(let i=0;i<12;i++){const a=i*2.4,d=.02+(i%4)*.04;g.add(sph(.022,i%3?fag:crauti,Math.cos(a)*d,.15,Math.sin(a)*d))}return bake(g)}
function capo(){const g=new THREE.Group(),vetro=new THREE.MeshStandardMaterial({color:0xdcf0f8,roughness:.08,transparent:true,opacity:.35,depthWrite:false}),
  caffe=luce(0x7a3c12,.4,.3),latte=luce(0xf4e4c8),piatto=std(0xf4f4f0,.4);g.add(cyl(.13,.13,.015,piatto,0,.01,0,20),cyl(.062,.052,.1,caffe,0,.07,0,18),cyl(.066,.063,.045,latte,0,.142,0,18),cyl(.075,.062,.19,vetro,0,.112,0,18),box(.14,.01,.014,std(0xc8ccd4,.3,.8),.1,.025,.06));return g}
function porzina(){const g=new THREE.Group(),crauti=luce(0xe8d878),carne=luce(0xd8786a),grasso=luce(0xf8e8d8),senape=luce(0xd8a418),kren=luce(0xfaf6e8);
  g.add(cyl(.28,.23,.04,std(0xf4f0e4,.5),0,.025,0,26));for(let i=0;i<22;i++){const a=i*2.4,c=box(.09,.014,.014,crauti,-.07+Math.cos(a)*.09,.055+(i%3)*.01,Math.sin(a)*.09);c.rotation.y=a*1.7;g.add(c)}
  for(let i=0;i<3;i++){const f=new THREE.Group();f.add(box(.035,.12,.16,carne),box(.037,.03,.162,grasso,0,.05,0));f.position.set(.04+i*.055,.11,0);f.rotation.z=-.5;g.add(...f.children.map(m=>{m.position.applyEuler(f.rotation).add(f.position);m.rotation.copy(f.rotation);return m}))}
  g.add(sph(.04,senape,.1,.06,.15),sph(.045,kren,.02,.065,.17));return bake(g)}
function chicco(m,taglio,r){const g=new THREE.Group(),a=sph(r,m,0,0,0);a.scale.set(1.35,.8,1);g.add(a,box(r*2.3,r*.16,r*.18,taglio,0,r*.76,0));return g}
function sacco(){const g=new THREE.Group(),juta=luce(0xb8905a,.95,.15),spago=std(0x6a4a22,.9),seme=luce(0x4a2008,.4),taglio=std(0xd8a860,.6);
  const s=sph(.15,juta,0,.15,0);s.scale.set(1,1.05,.85);g.add(s,cyl(.1,.085,.07,juta,0,.3,0,16),cyl(.092,.092,.022,spago,0,.29,0,16));const scritta=new THREE.Mesh(new THREE.PlaneGeometry(.18,.07),new THREE.MeshLambertMaterial({map:LBL('CAFFÈ',64,24,'#b8905a','#2a1404',15),emissive:0x2a1c0c}));scritta.position.set(0,.16,.135);g.add(scritta);
  for(let i=0;i<7;i++){const c=chicco(seme,taglio,.028);c.position.set(-.07+(i%4)*.045,.34+(i>3?.02:0),-.03+(i/4|0)*.05);c.rotation.y=i;g.add(c)}return g}
const CIBI={a:sacco,h:presnitz,f:jota,s:capo,r:porzina};

// ---- what flies from you (coffee beans) and at you: a slipper, a stamped form, a cup
const mkShot=()=>{const g=new THREE.Group(),c=chicco(std(0x6a3410,.45,0,glow(0x3a1a04,.9)),std(0xf0c080,.5,0,glow(0x6a4a10,.8)),.065);g.add(c,glowS(0xffb060,.3));return g};
const mkBolt=()=>{const g=new THREE.Group(),
  ciabatta=new THREE.Group(),modulo=new THREE.Group(),tazza=new THREE.Group();
  ciabatta.add(box(.26,.04,.12,std(0xffc814,.6,0,glow(0x6a4a04,.7))),box(.04,.06,.125,std(0x1a40c0,.5),.04,.04,0),glowS(0xffd040,.32));
  modulo.add(box(.2,.012,.26,std(0xfaf8ee,.8,0,glow(0x4a4a44,.8))),box(.13,.014,.015,std(0x222222,.8),0,0,-.07),box(.13,.014,.015,std(0x222222,.8),0,0,-.02),cyl(.04,.04,.016,std(0xc80a10,.6),.04,0,.06,14),glowS(0xfff0e0,.28));
  const bianco=std(0xf8f8f4,.25,0,glow(0x3a3a34,.7)),manico=new THREE.Mesh(new THREE.TorusGeometry(.045,.012,8,16),bianco);manico.position.x=.085;
  tazza.add(cyl(.075,.06,.11,bianco,0,0,0,16),cyl(.065,.065,.01,std(0x3a1a08,.3),0,.058,0,16),manico,glowS(0xfff0d0,.28));
  g.add(ciabatta,modulo,tazza);g.userData={tsm:ciabatta,tsv:modulo,tsb:tazza};return g};

// ---- the voices
export const GRIDA={tsm:['Muli, mi fazo il bagno e torno!','Non stame rovinar la tintarella!','A Barcola se ciapa el sol, no le botte!'],
  tsv:['No se pol!','Qua no se pol passar!','Ai tempi de Francesco Giuseppe!','Serve il modulo, xe scritto!'],
  tsb:['Un capo in B, no un cappuccino!','Qua el caffè se ordina ben!','Macchiato? Mai sentì!'],
  tsw:['Ocio al boma!','Viva l’A e po’ bon!','Largo che viro!']};
const grido=(k,quando=1)=>{if(Math.random()>quando)return;const q=frase(GRIDA[k]);talk(q);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

// ---- the landmarks
let FX=null;

const tela=(testo,w,h,sfondo,colore,corpo)=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:LBL(testo,128,Math.round(128*h/w),sfondo,colore,corpo),emissive:0x302418}));

// a gabled roof or a pediment, ridge along x
function tetto(m,w,h,d,x,y,z){const s=new THREE.Shape();s.moveTo(-d/2,0);s.lineTo(d/2,0);s.lineTo(0,h);s.lineTo(-d/2,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o}

function orologio(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#f8f4e8';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.strokeStyle='#2a1a0c';g.lineWidth=6;g.stroke();
  for(let i=0;i<12;i++){const a=i*Math.PI/6;g.lineWidth=4;g.beginPath();g.moveTo(64+Math.cos(a)*48,64+Math.sin(a)*48);g.lineTo(64+Math.cos(a)*57,64+Math.sin(a)*57);g.stroke()}
  g.lineWidth=7;g.beginPath();g.moveTo(64,64);g.lineTo(64,28);g.stroke();g.beginPath();g.moveTo(64,64);g.lineTo(90,78);g.stroke();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.Mesh(new THREE.CircleGeometry(.52,28),new THREE.MeshLambertMaterial({map:t,emissive:0x3a3428}))}

// a wedge of stone steps: the ring between two radii and two angles (0 points east), standing h tall
function spicchio(m,r0,r1,a0,a1,h,x,z){const s=new THREE.Shape();s.absarc(0,0,r1,a0,a1,false);s.absarc(0,0,r0,a1,a0,true);
  const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:8});g.rotateX(-Math.PI/2);const o=new THREE.Mesh(g,m);o.position.set(x,0,z);return o}

// the Arco di Riccardo: one massive block with a round opening, standing on its own two piers
function arco(m,x,z){const L=1,l=.62,su=1.35,alto=2.4,s=new THREE.Shape();s.moveTo(-L,0);s.lineTo(-l,0);s.lineTo(-l,su);s.absarc(0,su,l,Math.PI,0,true);s.lineTo(l,0);s.lineTo(L,0);s.lineTo(L,alto);s.lineTo(-L,alto);s.lineTo(-L,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:.5,bevelEnabled:false});g.translate(0,0,-.25);const o=new THREE.Mesh(g,m);o.position.set(x,0,z);return o}

// posts planted in the ground with one sagging chain from each to the next
function catena(put,ferro,pali){const su=([x,z],y)=>new THREE.Vector3(x,y,z);
  for(const [i,p]of pali.entries()){put(cyl(.03,.042,.4,ferro,p[0],.2,p[1],8));put(sph(.045,ferro,p[0],.42,p[1]));
    const q=pali[i+1];if(!q)continue;const a=su(p,.36),b=su(q,.36),mezzo=a.clone().lerp(b,.5).setY(.19);
    put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a,mezzo,b),10,.016,5),ferro))}}

// post positions along the four sides of a rectangle, back to the first one, about passo apart
function giro(x0,z0,x1,z1,passo){const angoli=[[x0,z0],[x1,z0],[x1,z1],[x0,z1],[x0,z0]],pali=[angoli[0]];
  for(let i=1;i<angoli.length;i++){const [ax,az]=angoli[i-1],[bx,bz]=angoli[i],n=Math.ceil(Math.hypot(bx-ax,bz-az)/passo);
    for(let j=1;j<=n;j++)pali.push([ax+(bx-ax)*j/n,az+(bz-az)*j/n])}
  return pali}

export function buildTrieste3d(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const pietra=std(0xe6dcc4,.85),scura=std(0xb0a48c,.9),bianco=std(0xf6f4ee,.7),nero=std(0x22242a,.8),bronzo=std(0x3a4a40,.45,.6),oro=std(0xd8a830,.35,.8),tegola=std(0xa8502e,.75),rame=std(0x5a9a8a,.5,.4),rosso=std(0xc81a20,.7);
  // ---- the Municipio: the clock tower with Micheze and Jacheze striking the hours
  {const x=27.9,z=35;for(const d of[-3.1,3.1])put(tetto(tegola,3.1,.9,2,28.5,4,z+d*.8));
    put(box(1.7,2.6,2.4,pietra,x,5.3,z));put(box(2,.18,2.7,bianco,x,6.65,z));
    const q=orologio();q.position.set(x-.86,5.5,z);q.rotation.y=-Math.PI/2;WORLD.add(q);
    put(cyl(.24,.34,.4,bronzo,x-.2,7.32,z,14));put(sph(.24,bronzo,x-.2,7.52,z));put(box(.06,.6,.06,scura,x-.2,7.9,z));
    for(const s of[-1,1]){put(cyl(.13,.19,.62,nero,x-.2,7.05,z+s*.72,10));put(sph(.15,nero,x-.2,7.5,z+s*.72));const b=box(.06,.06,.44,nero,x-.2,7.24,z+s*.48);put(b)}}
  // ---- Sant'Antonio: six columns, the pediment and the flat dome at the head of the canal
  {for(let i=0;i<6;i++){const z=13.5+i;put(cyl(.19,.22,3.3,bianco,35.62,1.65,z,16));put(box(.48,.14,.48,pietra,35.62,3.37,z));put(box(.52,.12,.52,pietra,35.62,.06,z))}
    put(box(.9,.55,6,pietra,35.75,3.72,16));put(tetto(pietra,.8,1.3,6,35.75,4,16));
    WORLD.add(cupola(38.8,16,.42,{pietra:0xe8e2d2,ombra:0xb8b0a0,calotta:0x8a9a94,costoloni:0x6a7a74}).translateY(1.9));}
  // ---- the cathedral of San Giusto with its squat tower
  {put(tetto(tegola,6,1.5,6,49,3.6,44));put(box(1.9,3,1.9,scura,47,4.9,41.9));put(box(2.1,.16,2.1,pietra,47,6.45,41.9));put(tetto(tegola,2,.8,2,47,6.5,41.9));
    for(const d of[-.4,.4]){put(box(.03,.8,.32,nero,46.04,5.2,41.9+d));put(box(.32,.8,.03,nero,47+d,5.2,40.94))}}
  // ---- the castle: battlements, two round bastions and the flag with the halberd of Trieste
  {for(let x=46.25;x<53;x+=.75)for(const z of[26.15,34.85])put(box(.4,.42,.3,scura,x,3.4,z));for(let z=26.9;z<34.5;z+=.75)for(const x of[46.15,52.85])put(box(.3,.42,.4,scura,x,3.4,z));
    // one round bastion and one pointed one, as the castle has
    for(const [z,lati]of[[27,18],[34,3]]){put(cyl(1.05,1.15,1.3,scura,47,3.85,z,lati));for(let i=0;i<(lati>3?10:0);i++){const a=i*.628;put(box(.3,.34,.3,pietra,47+Math.cos(a)*.95,4.66,z+Math.sin(a)*.95))}}
    put(box(.07,2.2,.07,nero,48,5.5,30.5));put(box(.04,.7,1.1,rosso,48,6.2,31.1));put(box(.05,.5,.07,bianco,48,6.18,31.1));put(box(.05,.07,.42,bianco,48,6.22,31.1))}
  // ---- the Roman theatre, after its photo: grey stone tiers, the grass of the hill above them inside the old wall,
  // the red earth of the orchestra with two fallen columns, and only the footings left of the stage
  // drawn a little small round its centre, so that it and its chain stay inside its solid cells
  {const x=34.9,z=33,cunei=4,passo=Math.PI/cunei,arco=[-Math.PI/2,Math.PI/2],
    stretto=new THREE.Matrix4().makeTranslation(x,0,z).scale(new THREE.Vector3(.87,1,.87)).multiply(new THREE.Matrix4().makeTranslation(-x,0,-z)),
    metti=m=>{m.updateMatrix();list.push([m,stretto.clone().multiply(m.matrix)])},erba=std(0x5f8a34,.95),terra=std(0xb06a44,.95),chiara=std(0xb4aa96,.9),cupa=std(0x8c8474,.9),antica=std(0x8a7a62,.95);
    metti(spicchio(terra,0,.66,...arco,.03,x,z));
    for(let c=0;c<cunei;c++){const a=-Math.PI/2+c*passo;
      for(let r=0;r<5;r++){const R=.66+r*.18;metti(spicchio(r%2?chiara:cupa,R,R+.18,a+.04,a+passo-.04,.1+r*.1,x,z))}
      for(let r=0;r<2;r++){const R=1.56+r*.23;metti(spicchio(erba,R,R+.23,a+.05,a+passo-.05,.56+r*.1,x,z))}}
    metti(spicchio(cupa,.66,2,...arco,.07,x,z));                                                // the stairs between the wedges
    metti(spicchio(antica,2.02,2.18,...arco,.8,x,z));metti(spicchio(cupa,2,2.22,...arco,.06,x,z).translateY(.8));
    metti(box(.16,.12,3.6,cupa,34.55,.06,z));for(let i=-4;i<=4;i++)metti(box(.14,.1,.14,chiara,34.3,.05,z+i*.42));
    for(const [dx,dz,g]of[[.14,-.28,.5],[.22,.3,-.9]]){const c=cyl(.07,.07,.4,bianco,x+dx,.1,z+dz,12);c.rotation.set(0,g,Math.PI/2,'YXZ');metti(c)}
    // the chain all round it, the same as the arch's
    catena(put,std(0x2c2e36,.45,.75),giro(34.05,31.05,36.95,34.95,.75))}
  // ---- the Arco di Riccardo in its little square: against one house, free on the other side
  {const x=36,z=45.5;put(arco(pietra,x,z));
    for(const [w,h,d,y,m]of[[2.06,.07,.56,1.93,scura],[2.06,.12,.64,2.45,scura],[2,.3,.48,2.66,pietra],[2.08,.1,.62,2.86,scura]])put(box(w,h,d,m,x,y,z));
    for(const d of[-.81,.81])put(box(.42,.14,.6,scura,x+d,.07,z))
    // the chain that keeps people from walking under it: low posts on the three free sides
    catena(put,std(0x2c2e36,.45,.75),[[35.08,45.03],[35.72,45.03],[36.36,45.03],[37.1,45.03],[37.1,45.97],[36.36,45.97],[35.72,45.97],[35.08,45.97]])}
  // ---- the Molo Audace and its wind rose; Miramare and the Victory lighthouse far out on the coast
  {const s=box(9,.16,2,scura,7.5,-.09,29);put(s);put(cyl(.22,.26,.5,bianco,3.5,.25,29,8));put(cyl(.3,.3,.05,bronzo,3.5,.53,29,16));for(let i=0;i<4;i++){const m=box(.56,.02,.05,oro,3.5,.57,29);m.rotation.y=i*Math.PI/4;put(m)}
    put(box(3.6,.7,3,scura,-16,.2,4));put(box(2,1.5,1.6,bianco,-16,1.3,4));put(box(.8,2.6,.8,bianco,-14.8,1.85,3.4));for(let i=0;i<4;i++)put(box(.2,.25,.84,bianco,-17+i*.6,2.15,4));
    put(cyl(.6,1,7,bianco,-9,3.5,-9,12));put(cyl(.75,.75,.35,scura,-9,7.1,-9,12));put(sph(.45,rame,-9,7.6,-9));put(box(.1,1.4,.5,oro,-9,8.6,-9))}
  // the stone edge of the quay and of the canal: low, to look over, and reaching down to the water
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){if(!'q.'.includes(stato.map[y][x]))continue;
    for(const [dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(stato.map[y+dy]?.[x+dx]==='W')put(box(dx?.14:1,.2,dy?.14:1,pietra,x+.5+dx*.43,-.01,y+.5+dy*.43))}
  for(const m of mergeByMat(list))WORLD.add(m);
  // ---- the sea in the west and the water of the Canal Grande; both lie in the flat part of town
  const acqua=mare(0x2f86b8,0x10416a,[-1,-.2]);
  const piano=(x0,z0,x1,z1,cx,cz)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(x1-x0,z1-z0,cx,cz),acqua);m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,-.09,(z0+z1)/2);m.receiveShadow=true;WORLD.add(m);return m};
  const sea=piano(-110,-60,12,130,1,1),canale=piano(12,15,34,18,22,3);
  flotta(-.09,[['nave',-8,20,1.6],['vela',-3,28,.4,0xf6f4ee],['vela',-9,40,2.6,0xf6f4ee],['vela',-4,47,1.1,0xd8302a],['gozzo',6,24,3,0x1a5aaa],['gozzo',7,39,.2,0xc83a2a],['vela',-14,55,2,0xf6f4ee],
    ['gozzo',18,15.9,0,0x1a5aaa],['gozzo',27.5,17.3,3.14,0x2a8a5a],['gozzo',31,15.9,0,0xc83a2a]]);
  bitte();
  // ---- the open door of the castle: glow, arrow and sign
  const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(45.7,1,31.5);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cono=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cono.rotation.x=Math.PI;ar.add(cono,box(.15,.4,.15,gm,0,.4,0));ar.position.set(45.3,2,31.5);
  const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(45.3,3,31.5);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);
  FX={door:F,sea,canale}}

// run once, in the order listed in main.js
export function avvia(){
CGLB.tr=['mula','vecio','barista','velista','cappello'];
{const W=MODELS.w,uomo=(n,h)=>()=>fromGLB(n,W,h,true);Object.assign(MODELS,{tsm:uomo('mula',1.18),tsv:uomo('vecio',1.15),tsb:uomo('barista',1.22),tsw:uomo('velista',1.24)})}
const C=CITIES.tr;C.vl=GRIDA;C.mkShot=mkShot;C.mkBolt=mkBolt;
// ---- props: the fountain of the Four Continents, Joyce on Ponte Rosso, Roman columns, bollards, café tables
Object.assign(PROPS,{
  trfontana(){const g=new THREE.Group(),st=std(0xe8e2d0,.8),sc=std(0xb8b0a0,.9),w=std(0x4aa8d8,.15,.1,glow(0x0a4a70,.5));g.add(cyl(.66,.72,.28,st,0,.14,0,8),cyl(.56,.56,.02,w,0,.29,0,8),cyl(.2,.34,.55,sc,0,.55,0,8));
    for(let i=0;i<4;i++){const a=i*Math.PI/2+.4,x=Math.cos(a)*.3,z=Math.sin(a)*.3;g.add(cyl(.05,.09,.24,st,x,.7,z,8),sph(.055,st,x,.87,z))}
    g.add(cyl(.09,.16,.4,st,0,1,0,10),cyl(.05,.09,.3,st,0,1.34,0,8),sph(.07,st,0,1.55,0));for(const s of[-1,1]){const l=box(.34,.14,.03,st,s*.2,1.42,0);l.rotation.z=s*.5;g.add(l)}return bake(g)},
  trjoyce(){const g=new THREE.Group(),br=std(0x4a7462,.4,.6),scuro=std(0x2c463c,.45,.6);for(const z of[-.06,.06])g.add(cyl(.034,.03,.46,scuro,0,.23,z,8),box(.11,.035,.055,scuro,.025,.018,z));
    g.add(cyl(.085,.13,.4,br,0,.65,0,12),sph(.088,br,0,.95,0),cyl(.15,.15,.016,scuro,0,1.01,0,18),cyl(.072,.082,.075,scuro,0,1.055,0,14),box(.02,.3,.035,scuro,.1,.66,0));
    for(const s of[-1,1]){const braccio=cyl(.028,.024,.34,br,.01,.66,s*.14,8);braccio.rotation.x=-s*.22;g.add(braccio)}g.add(box(.09,.11,.03,std(0xc8b060,.4,.7),.05,.5,.19));return bake(g)},
  trcolonna(){const g=new THREE.Group(),st=std(0xe0d8c4,.85);g.add(box(.36,.1,.36,st,0,.05,0),cyl(.1,.13,1.25,st,0,.72,0,12),box(.3,.09,.3,st,0,1.39,0));for(let i=0;i<8;i++){const a=i*.785;g.add(box(.018,1.2,.018,st,Math.cos(a)*.115,.72,Math.sin(a)*.115))}return bake(g)},
  trtavolo(){const g=new THREE.Group(),m=std(0xc8ccd4,.3,.8),legno=std(0x8a5a2a,.8),c=std(0xf8f8f4,.3);g.add(cyl(.26,.26,.03,m,0,.46,0,18),cyl(.025,.025,.46,m,0,.23,0,8),cyl(.15,.15,.025,m,0,.012,0,14),cyl(.04,.033,.06,c,.08,.505,.05,10),cyl(.04,.033,.06,c,-.1,.505,-.06,10));
    for(const x of[-.42,.42]){g.add(box(.2,.03,.22,legno,x,.28,0),box(.03,.32,.22,legno,x+Math.sign(x)*.1,.44,0));for(const a of[-.08,.08])for(const b of[-.09,.09])g.add(cyl(.012,.012,.28,legno,x+a,.14,b,6))}return bake(g)}});
Object.assign(WAKE,{tsm:()=>{snd(660,.16,'triangle',.07,200);grido('tsm')},tsv:()=>{snd(220,.2,'square',.05,-60);grido('tsv')},tsb:()=>{noise(.15,.12,3000,900);grido('tsb')},tsw:()=>{snd(392,.14,'triangle',.07,200);grido('tsw')}});
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='tr'){const q=C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q)}}}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='tr'||it.k==='q')return mi(it);it.m=(CIBI[it.k]||presnitz)();it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0xffc060:0xff90a0,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
C.pickUp=function(it){if(it.k!=='r'||P.hp>=100)return false;P.hp=100;it.got=true;stato.say(C.txt.full,2);[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
C.onNew=avviaBora;
C.onUpdate=muoviBora;
C.onRender=function(t){if(!FX)return;
  // too wide to be bent with the ground: the sea sinks as you climb
  FX.sea.position.y=FX.canale.position.y=-.09-quota(P.x,P.y);
  const D=FX.door;D.visible=stato.doorOpen;if(stato.doorOpen){D.userData.ar.position.y=2+Math.sin(t*4)*.18;D.userData.ar.rotation.y=t*2;D.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}
  disegnaBora()};
}

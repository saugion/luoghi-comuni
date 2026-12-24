import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {BEH, CITIES} from '../bologna-napoli/01-dati.js';
import {pick} from '../milano/01-dati.js';
import {talk} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, foes, items, obs, isSolid, cell, snd, noise, updHud, addTrauma} from '../../motore/04-stato-audio-input.js';
import {los, burst, killFoe} from '../../motore/05-logica.js';
import {WORLD, glowM, T3, glbStatic, LBL, geo, box, cyl, sph, mergeByMat, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std, mesh, sphG} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {setDims} from '../piante/01-comune.js';
import {FXG} from '../../motore/11-grafica.js';
import {hitScan} from '../../motore/12-collisioni.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {TOWATER} from './01-dati.js';

// ---- pickups and shots
function toLabel(s,w,y,z){const m=new THREE.Mesh(geo('tol'+w,()=>new THREE.PlaneGeometry(w,w*.34)),new THREE.MeshLambertMaterial({map:LBL(s,120,40,'#f6f0de','#5a1010',s.length>8?14:18),emissive:0x302418}));m.position.set(0,y,z);return m}

const toPlate=g=>g.add(cyl(.17,.13,.022,std(0xf4efe4,.3),0,.012,0,24),cyl(.172,.172,.006,std(0x2a4a8a,.4),0,.022,0,24),cyl(.155,.155,.008,std(0xf8f4ea,.3),0,.024,0,24));

function mkToItem(k){const g=new THREE.Group(),glass=new THREE.MeshStandardMaterial({color:0xe4f4f8,roughness:.05,metalness:.15,transparent:true,opacity:.4});
  if(k==='h'){g.add(cyl(.07,.05,.055,std(0x2a1208,.4,0,{emissive:0x180800}),0,.085,0,18),cyl(.08,.07,.05,std(0x7a4a20,.45,0,{emissive:0x2a1404}),0,.137,0,18),cyl(.084,.081,.045,std(0xf8ecd4,.6,0,{emissive:0x3a3020}),0,.185,0,18),cyl(.092,.062,.17,glass,0,.13,0,20),cyl(.012,.012,.05,glass,0,.025,0,8),cyl(.055,.055,.012,glass,0,.008,0,18));
    const t=new THREE.Mesh(geo('toh',()=>new THREE.TorusGeometry(.038,.01,8,18)),std(0xc0c4cc,.3,.9));t.position.set(.11,.13,0);g.add(t)}
  else if(k==='pl'){toPlate(g);const d=std(0xf0c860,.55,0,{emissive:0x3a2804});for(let i=0;i<9;i++){const x=((i%3)-1)*.07+(i>5?.02:0),z=((i/3|0)-1)*.065,b=box(.052,.028,.04,d,x,.044,z);b.rotation.y=i*.6;g.add(b,box(.062,.008,.012,d,x,.04,z))}
    g.add(box(.05,.006,.02,std(0x4a7a2a,.7),.01,.064,0))}
  else if(k==='vt'){toPlate(g);const m=std(0xc87468,.6,0,{emissive:0x301008}),s=std(0xe8d8a0,.5,0,{emissive:0x2a2408});for(let i=0;i<6;i++){const a=i*1.05,sl=cyl(.06,.06,.01,m,Math.cos(a)*.07,.034+i*.002,Math.sin(a)*.07,14);sl.rotation.z=.1;g.add(sl)}
    g.add(cyl(.085,.09,.012,s,0,.048,0,18));for(let i=0;i<5;i++)g.add(sph(.012,std(0x3a5a20,.6),Math.cos(i*2.4)*.05,.062,Math.sin(i*2.4)*.05))}
  else if(k==='bc'){g.add(cyl(.11,.06,.09,std(0x9a4a20,.8,0,{emissive:0x2a1004}),0,.1,0,20),cyl(.1,.1,.012,std(0xe8c878,.4,0,{emissive:0x5a3a08,emissiveIntensity:.8}),0,.146,0,20),cyl(.085,.11,.055,std(0x8a3a18,.85),0,.027,0,18),sph(.028,glowM(0xff8a20),0,.03,.085));
    const car=cyl(.004,.022,.2,std(0xf07a1a,.6,0,{emissive:0x501c00}),-.05,.22,0,8);car.rotation.z=.5;const pep=box(.03,.16,.05,std(0x3a8a2a,.6),.055,.21,.02);pep.rotation.z=-.4;g.add(car,pep,toLabel('BAGNA CAUDA',.2,.09,.098))}
  else if(k==='vm'){const red=std(0x5a0c18,.2,.3,{emissive:0x3a040c,emissiveIntensity:.7});g.add(cyl(.065,.065,.24,red,0,.14,0,16),cyl(.026,.065,.06,red,0,.29,0,14),cyl(.026,.026,.09,red,0,.36,0,10),cyl(.03,.03,.035,std(0xd8b048,.3,.9),0,.42,0,10),toLabel('VERMOUTH',.12,.15,.068))}
  else{const br=std(0x4a2810,.7),au=std(0xe8b830,.25,.75,{emissive:0x5a3a00,emissiveIntensity:.7});g.add(box(.3,.08,.2,br,0,.04,0),toLabel('TORINO',.2,.045,.103));for(let i=0;i<6;i++){const c=mkGia(.7);c.position.set((i%3-1)*.085,.095,(i/3|0)*.085-.042);g.add(c)}void au}
  return bake(g)}

// a gianduiotto: the little gold ingot, narrower at the top
function mkGia(k=1){const m=new THREE.Mesh(geo('gia',()=>{const g=new THREE.CylinderGeometry(.03,.052,.052,3,1);g.rotateY(Math.PI/6);g.scale(1,1,1);g.rotateX(0);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,p.getX(i)*1.7);g.computeVertexNormals();return g}),std(0xf0bc34,.22,.8,{emissive:0x6a4400,emissiveIntensity:.8}));m.scale.setScalar(k);return m}

function toShot(){const g=new THREE.Group(),gia=new THREE.Group(),gri=new THREE.Group(),ver=new THREE.Group();gia.add(mkGia(1.6),glowS(0xffc040,.32));
  const bread=std(0xe8b86a,.8,0,{emissive:0x5a3408,emissiveIntensity:.6}),stick=cyl(.014,.014,.5,bread,0,0,0,8);stick.rotation.z=Math.PI/2;gri.add(stick,sph(.022,bread,.25,0,0),sph(.02,bread,-.25,0,0),glowS(0xffd070,.2));
  const red=std(0x6a0c1c,.2,.3,{emissive:0x5a0614,emissiveIntensity:.9}),b=new THREE.Group();b.add(cyl(.045,.045,.15,red,0,0,0,12),cyl(.018,.045,.05,red,0,.095,0,10),cyl(.018,.018,.06,red,0,.145,0,8),sph(.028,glowM(0xff9a20),0,.19,0));ver.add(b,glowS(0xff4060,.4));
  g.add(gia,gri,ver);g.userData={gia,gri,ver,b};return g}

// the satanist's black candle and the umarell's bolts and nuts
function toBolt(){const g=new THREE.Group(),can=new THREE.Group(),nut=new THREE.Group(),steel=std(0xc8ccd4,.25,1,{emissive:0x303840});
  can.add(cyl(.03,.03,.17,std(0x241030,.5,0,{emissive:0x3a1060}),0,0,0,10),sph(.038,glowM(0xc040ff),0,.11,0),glowS(0xb040ff,.55));
  nut.add(cyl(.02,.02,.14,steel,0,0,0,10),cyl(.048,.048,.04,steel,0,.075,0,6),cyl(.035,.035,.025,steel,0,-.05,0,6),glowS(0x90d0ff,.3));
  g.add(can,nut);g.userData={can,nut};return g}

// ---- props of the streets
const toBronze=()=>std(0x3c5a48,.45,.65);

const toWhite=()=>std(0xe4ddcc,.75);

const toShadow=g=>(g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}}),g);

function toFigure(g,x,y,z,s,m,wings){const o=new THREE.Group();o.add(cyl(.05,.1,.36,m,0,.18,0,8),sph(.07,m,0,.44,0));for(const k of[-1,1]){const a=box(.04,.24,.04,m,k*.11,.36,0);a.rotation.z=k*(k>0?2.4:.5);o.add(a)}
  if(wings)for(const k of[-1,1]){const w=box(.3,.09,.025,m,k*.18,.4,-.07);w.rotation.z=k*.7;const w2=box(.2,.05,.02,m,k*.29,.5,-.07);w2.rotation.z=k*1.0;o.add(w,w2)}o.scale.setScalar(s);o.position.set(x,y,z);g.add(o)}

// ---- the monuments, each on its own 'Z' block
function toWin(g,W,D,rows,y0,dy,ww,wh,fr){const dark=std(0x1c1a24,.6),lit=glowM(0xd8a860,{emissiveIntensity:.8});for(const [len,off,rot]of[[W,D/2,0],[W,D/2,Math.PI],[D,W/2,Math.PI/2],[D,W/2,-Math.PI/2]]){const n=Math.max(1,Math.floor(len/(ww*2.1)));
  for(let r=0;r<rows;r++)for(let i=0;i<n;i++){const u=-len/2+(i+.5)*len/n,o=new THREE.Group();o.add(box(ww+.08,wh+.08,.05,fr),box(ww,wh,.07,(i*7+r*3)%5===0?lit:dark),box(ww+.14,.05,.09,fr,0,wh/2+.08,0));o.position.set(Math.sin(rot)*off+Math.cos(rot)*u,y0+r*dy,Math.cos(rot)*off-Math.sin(rot)*u);o.rotation.y=rot;g.add(o)}}}

function toBlock(x0,y0,x1,y1,face){const g=new THREE.Group(),w=x1-x0+1,d=y1-y0+1,side=face==='e'||face==='w';g.position.set(x0+w/2,0,y0+d/2);g.rotation.y={s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[face];return{g,W:side?d:w,D:side?w:d}}

function toPed(g,x,y,z,w,h,m){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();g.add(mesh(geo('toped'+w+h,()=>new THREE.ExtrudeGeometry(s,{depth:.16,bevelEnabled:false})),m,x,y,z-.08))}

function toCols(g,n,x0,x1,z,y,h,r,m){for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/(n-1);g.add(cyl(r*.84,r,h,m,x,y+h/2,z,12),box(r*2.7,.09,r*2.7,m,x,y+h,z),box(r*2.7,.11,r*2.7,m,x,y+.055,z))}}

// a four-sided piece of revolution (the Mole's square dome and roofs): [half side, height] pairs, stacked as frusta
const toSq=(key,pts,m)=>{const g=new THREE.Group();for(let i=0;i+1<pts.length;i++){const [r0,y0]=pts[i],[r1,y1]=pts[i+1],o=mesh(geo(key+i,()=>{const q=new THREE.CylinderGeometry(r1*Math.SQRT2,r0*Math.SQRT2,y1-y0,4,1,true);q.rotateY(Math.PI/4);return q}),m,0,(y0+y1)/2,0);g.add(o)}return g};

function toMole(){const {g,W,D}=toBlock(50,8,52,11,'w'),wall=std(0xd8ccb0,.8),trim=std(0xf0e8d4,.75),roof=std(0x6a7a86,.45,.55,{flatShading:true}),dark=std(0x1c1a24,.7),gold=std(0xe8c04a,.3,.85,{emissive:0x604000});
  // the temple front and the square body
  g.add(box(W-.1,3.3,D-.2,wall,0,1.65,0),box(W+.06,.18,D-.04,trim,0,3.3,0),box(W-.5,.9,D-.6,wall,0,3.85,0),box(W-.3,.14,D-.4,trim,0,4.34,0));
  toCols(g,6,-W/2+.35,W/2-.35,D/2+.02,.1,2.75,.1,trim);g.add(box(W-.3,.24,.34,trim,0,3.02,D/2));toPed(g,0,3.4,D/2-.02,W-.5,.75,trim);toWin(g,W-.5,D-.6,1,3.85,1,.22,.4,trim);
  // the great square dome with its ribs and little windows
  const prof=[[1.42,4.4],[1.38,5.2],[1.24,6.1],[1.0,6.9],[.72,7.45],[.5,7.65]];g.add(toSq('moledome',prof,roof));
  for(let i=0;i+1<prof.length;i++){const [r0,y0]=prof[i],[r1,y1]=prof[i+1],len=Math.hypot(r1-r0,y1-y0),ang=Math.atan2(r0-r1,y1-y0);
    for(let f=0;f<4;f++){const rib=new THREE.Group();for(const u of[-1,-.34,.34,1]){const b=box(.05,len+.02,.05,trim,u*(r0+r1)/2*.96,(y0+y1)/2,(r0+r1)/2+.015);b.rotation.x=-ang;rib.add(b)}rib.rotation.y=f*Math.PI/2;g.add(rib)}}
  // the little temple, the spire and the star
  g.add(box(1.12,.14,1.12,trim,0,7.7,0),box(.6,.85,.6,dark,0,8.2,0));for(const x of[-.44,-.15,.15,.44])for(const z of[-.44,.44]){g.add(cyl(.04,.045,.85,trim,x,8.2,z,8),cyl(.04,.045,.85,trim,z,8.2,x,8))}
  g.add(box(1.1,.16,1.1,trim,0,8.7,0),box(.74,.5,.74,wall,0,9.0,0),box(.86,.1,.86,trim,0,9.28,0),toSq('molecap',[[.34,9.3],[.24,9.9],[.2,10.1]],roof));
  for(const [y,r]of[[10.15,.26],[10.6,.19],[11.05,.14]])g.add(cyl(r,r,.07,trim,0,y,0,16),cyl(r*.62,r*.62,.4,wall,0,y+.22,0,12));
  g.add(cyl(.012,.09,2.1,roof,0,12.4,0,10),mesh(sphG(.07,10,8),gold,0,13.45,0));for(let i=0;i<5;i++){const b=box(.04,.44,.03,gold,0,13.75,0);b.rotation.z=i*Math.PI/5*2;g.add(b)}
  return g}

function toMonuments(){const M=(c,r=.85)=>std(c,r,0),white=M(0xe8e2d4,.75),cream=M(0xd8c8a0),red=M(0xa85a40),grey=M(0xb8b4ac),dark=M(0x1c1a24,.7),roof=std(0x5a6670,.5,.5),add=g=>WORLD.add(g);
  add(toMole());
  // Palazzo Reale, its long white front closing Piazza Castello, and the two riders at the gate
  {const {g,W,D}=toBlock(33,6,39,8,'s');g.add(box(W,2.9,D-.15,white,0,1.45,0),box(W+.12,.14,D,grey,0,2.92,0),box(W+.06,.1,D-.08,grey,0,.6,0));toWin(g,W,D-.15,2,1.15,1.0,.3,.52,grey);
    g.add(box(1.5,.7,D-.3,white,0,3.3,0));toPed(g,0,3.65,D/2-.2,1.7,.4,grey);for(const x of[-1.5,1.5]){g.add(box(.3,.5,.3,grey,x,.25,D/2+.28));toFigure(g,x,.5,D/2+.28,1.1,toBronze())}
    const i=box(.7,1.0,.06,dark,0,.5,D/2-.06);g.add(i);add(g)}
  // Palazzo Madama: medieval brick behind, Juvarra's white front with columns towards Via Garibaldi
  {const {g,W,D}=toBlock(35,11,36,13,'w');g.add(box(W,2.5,D*.45,white,0,1.25,D*.27),box(W+.1,.14,D*.5,grey,0,2.52,D*.27),box(W-.1,2.2,D*.5,red,0,1.1,-D*.23));
    toCols(g,6,-W/2+.22,W/2-.22,D/2+.04,.5,1.65,.075,white);g.add(box(W+.04,.2,.24,white,0,2.28,D/2-.02),box(W-.02,.5,.2,grey,0,.25,D/2-.04));for(let i=0;i<5;i++){const x=-W/2+.45+i*(W-.9)/4;g.add(box(.34,1.1,.06,dark,x,1.35,D/2-.02));toFigure(g,x,2.59,D/2-.1,.6,white)}
    for(const x of[-W/2+.3,W/2-.3]){g.add(cyl(.34,.36,2.9,red,x,1.45,-D*.4,10),cyl(0,.42,.6,M(0x7a3a2a),x,3.2,-D*.4,10))}add(g)}
  // the Duomo, plain white marble, its brick bell tower and the dark dome of the Guarini chapel
  {const {g,W,D}=toBlock(29,3,29,6,'w');g.add(box(2.6,2.3,D,white,-.6,1.15,0));toPed(g,-.6,2.3,D/2-.02,2.6,.6,white);g.add(box(.4,1.1,.05,dark,-.6,.55,D/2+.01));
    g.add(box(.7,4.6,D,red,1.62,2.3,0),box(.85,.14,D+.1,white,1.62,4.6,0),cyl(.05,.45,.8,roof,1.62,5.05,0,8));for(let i=0;i<6;i++)g.add(cyl(.5-i*.07,.55-i*.07,.24,roof,-1.4,2.5+i*.24,-.1,12));add(g)}
  // the Porte Palatine: two brick towers and the Roman gate between them
  {const {g,W}=toBlock(27,8,28,10,'e'),br=M(0x9a5a3a);const L=3;for(const x of[-1.05,1.05]){g.add(cyl(.46,.48,3.6,br,x,1.8,0,16),cyl(.52,.48,.14,grey,x,3.6,0,16),cyl(0,.5,.4,br,x,3.85,0,16));for(let i=0;i<8;i++){const a=i/8*6.283;g.add(box(.1,.24,.06,dark,x+Math.sin(a)*.46,2.8,Math.cos(a)*.46))}}
    g.add(box(1.5,2.9,.5,br,0,1.45,0),box(1.6,.12,.6,grey,0,2.9,0),box(1.6,.1,.6,grey,0,1.5,0));for(const x of[-.45,0,.45]){g.add(box(.3,x?.8:1.2,.54,dark,x,x?.4:.6,0));for(const y of[1.95,2.4])g.add(box(.24,.3,.54,dark,x,y,0))}void W;void L;add(g)}
  // Palazzo Carignano: the wavy brick front
  {const {g,W,D}=toBlock(41,16,43,17,'w');g.add(box(W,2.9,D-.3,red,0,1.45,-.05),box(W+.1,.14,D-.2,grey,0,2.92,-.05));toWin(g,W,D-.3,2,1.1,1.0,.24,.46,cream);
    g.add(cyl(.55,.55,3.2,red,0,1.6,D/2-.35,20),cyl(.6,.6,.14,grey,0,3.2,D/2-.35,20),box(.4,1,.1,dark,0,.5,D/2+.2));toPed(g,0,3.25,D/2+.1,1,.45,grey);add(g)}
  // the Museo Egizio, with two sphinxes and an obelisk at the door
  {const {g,W,D}=toBlock(35,19,39,21,'w');g.add(box(W,2.7,D-.3,M(0xc89a6a),0,1.35,-.1),box(W+.1,.14,D-.2,cream,0,2.72,-.1));{const w=new THREE.Group();w.position.z=-.1;toWin(w,W,D-.3,2,1.0,1.0,.28,.48,cream);g.add(w)}
    g.add(box(1.1,1.5,.14,cream,0,.75,D/2-.24),box(.6,1.15,.1,dark,0,.58,D/2-.16),box(1.7,.3,.06,dark,0,2.02,D/2-.22));const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.64,.24),new THREE.MeshLambertMaterial({map:LBL('MUSEO EGIZIO',192,28,'#1a1a24','#e8c860',18),emissive:0x302808}));sg.position.set(0,2.02,D/2-.18);g.add(sg);
    const gold=std(0xd8a848,.4,.7);for(const x of[-.95,.95]){g.add(box(.3,.16,.5,cream,x,.08,D/2-.02),box(.22,.18,.36,gold,x,.25,D/2-.08),box(.18,.22,.16,gold,x,.42,D/2+.1),box(.28,.16,.1,std(0x2a4a9a,.5,.4),x,.47,D/2+.07),box(.07,.05,.2,gold,x,.19,D/2+.2))}
    const ob=cyl(.06,.11,1.5,cream,-1.6,.75,D/2-.05,4);ob.rotation.y=Math.PI/4;g.add(ob,cyl(0,.07,.14,gold,-1.6,1.57,D/2-.05,4));add(g)}
  // the twin churches of San Carlo and Santa Cristina
  for(const [x0,x1,flames]of[[31,32,false],[35,36,true]]){const {g,W,D}=toBlock(x0,30,x1,30,'n');g.add(box(W,2.6,D,white,0,1.3,0),box(W+.1,.14,D+.08,grey,0,2.0,0),box(W*.66,1.0,D-.1,white,0,3.0,0));toPed(g,0,3.5,D/2-.04,W*.7,.45,grey);
    toCols(g,4,-W/2+.2,W/2-.2,D/2+.04,.15,1.75,.075,white);g.add(box(.45,1,.05,dark,0,.5,D/2+.02),box(.36,.5,.05,dark,0,2.95,D/2-.02));
    for(const x of[-W/2+.18,0,W/2-.18]){if(flames)g.add(sph(.08,grey,x,x?2.67:3.98,D/2-.1),cyl(0,.05,.22,std(0xd8a040,.4,.6),x,(x?2.67:3.98)+.16,D/2-.1,8));else toFigure(g,x,x?2.59:3.9,D/2-.1,.7,white)}add(g)}
  // the Gran Madre di Dio: steps, Pantheon portico and dome
  {const {g,W,D}=toBlock(70,19,71,23,'w');g.position.x+=1.6;for(let i=0;i<4;i++){const front=2.6-i*.2;g.add(box(W-.3-i*.2,.2,front+2,grey,0,.1+i*.2,(front-2)/2))}
    g.add(cyl(1.5,1.55,2.6,white,0,2.1,-.35,24));toCols(g,6,-1.5,1.5,D/2+.62,.8,2.1,.13,white);g.add(box(3.6,.3,1.0,white,0,3.02,D/2+.25));toPed(g,0,3.17,D/2+.68,3.6,.85,white);
    g.add(mesh(geo('gmd',()=>new THREE.SphereGeometry(1.45,28,12,0,Math.PI*2,0,Math.PI/2)),grey,0,3.4,-.35),cyl(.18,.2,.4,white,0,5.0,-.35,10),sph(.12,std(0xd8b048,.3,.8),0,5.3,-.35));
    for(const x of[-1.55,1.55]){g.add(box(.4,.5,.4,grey,x,1.05,D/2+.75));toFigure(g,x,1.3,D/2+.75,1.3,white)}add(g)}
  // Porta Nuova: the great arched glass front
  {const {g,W,D}=toBlock(29,42,38,43,'n'),st=M(0xd8c4a0),glass=glowM(0x8ab0c8,{emissiveIntensity:.35});g.add(box(W,2.4,D-.2,st,0,1.2,0),box(W+.1,.16,D,grey,0,2.42,0));
    for(let i=0;i<9;i++){const x=-W/2+.55+i*(W-1.1)/8;g.add(box(.62,1.0,.06,dark,x,.55,D/2-.08));const a=cyl(.31,.31,.06,dark,x,1.05,D/2-.08,16);a.rotation.x=Math.PI/2;g.add(a)}
    const arch=mesh(geo('pnarch',()=>new THREE.CircleGeometry(1.7,28,0,Math.PI)),glass,0,2.5,D/2-.12);g.add(arch,mesh(geo('pnring',()=>new THREE.TorusGeometry(1.72,.09,8,28,Math.PI)),st,0,2.5,D/2-.1));for(let i=1;i<6;i++){const r=box(.04,1.66,.04,st,0,0,0),h=new THREE.Group();r.position.y=.83;h.add(r);h.position.set(0,2.5,D/2-.09);h.rotation.z=Math.PI/2-i*Math.PI/6;g.add(h)}
    const sg=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.34),new THREE.MeshLambertMaterial({map:LBL('PORTA NUOVA',240,32,'#1a2a4a','#ffffff',22),emissive:0x101828}));sg.position.set(0,2.18,D/2+.02);g.add(sg);add(g)}}

// hundreds of small boxes become one mesh per material: same picture, far fewer draws
function toWeld(tops){const list=[];for(const t of tops){t.updateMatrixWorld(true);t.traverse(o=>{if(o.isMesh)list.push([o,o.matrixWorld.clone()])});WORLD.remove(t)}for(const m of mergeByMat(list)){m.castShadow=true;m.receiveShadow=true;WORLD.add(m);hitScan(m)}}

// run once, in the order listed in main.js
export function avvia(){
// ---------- Torino: models, pickups, gianduiotti, monuments, props and the rules of the city ----------
CGLB.to=['madama','satanista','umarell','ultra','scarabeo','toret'];
{const man=(n,h)=>()=>fromGLB(n,MODELS.w,h,true);Object.assign(MODELS,{tma:man('madama',.98),tst:man('satanista',1.04),tum:man('umarell',.96),tut:man('ultra',1)})}
FXG.to={b:.34,th:1.05,lift:[.012,.006,.024],gain:[1.04,1,1.04],sat:1.06,vig:.36};
Object.assign(PROPS,{
  // Emanuele Filiberto sheathing his sword on his horse: the Caval ëd Brons
  tocav(){const g=new THREE.Group(),st=toWhite(),br=toBronze();g.add(box(.9,.14,.6,st,0,.07,0),box(.66,.72,.4,st,0,.5,0),box(.76,.08,.48,st,0,.89,0));
    const body=sph(.24,br,0,1.42,0);body.scale.set(1.6,1,.8);g.add(body,sph(.2,br,.22,1.45,0),sph(.21,br,-.22,1.44,0));
    for(const [x,z,r,y]of[[.3,.09,1.1,1.3],[.26,-.09,0,1.12],[-.28,.09,0,1.12],[-.3,-.09,.25,1.12]]){const l=cyl(.05,.035,r>1?.28:.46,br,x+(r>1?.1:0),y,z,8);l.rotation.z=r;g.add(l)}
    {const s=cyl(.04,.035,.26,br,.55,1.14,.09,8);s.rotation.z=-.15;g.add(s)}
    const neck=cyl(.08,.14,.42,br,.4,1.68,0,10);neck.rotation.z=-.6;const hd=box(.28,.13,.12,br,.58,1.83,0);hd.rotation.z=-.55;g.add(neck,hd);for(const z of[-.04,.04])g.add(cyl(0,.025,.09,br,.52,1.96,z,6));
    const tail=cyl(.03,.08,.45,br,-.48,1.3,0,8);tail.rotation.z=-.5;g.add(tail,cyl(.07,.1,.34,br,-.02,1.78,0,10),sph(.085,br,0,2.04,0),box(.05,.1,.16,br,0,2.14,0));
    for(const z of[-.17,.17]){const l=cyl(.04,.035,.36,br,.04,1.46,z,8);l.rotation.z=.3;g.add(l)}const sw=box(.025,.4,.025,std(0xc8ccd4,.3,1),.2,1.66,.2);sw.rotation.z=-.7;g.add(sw);
    const pl=new THREE.Mesh(geo('tocpl',()=>new THREE.PlaneGeometry(.52,.14)),new THREE.MeshLambertMaterial({map:LBL('CAVAL ËD BRONS',128,34,'#e8e0cc','#3a2a1a',13)}));pl.position.set(0,.52,.202);g.add(pl);return toShadow(g)},
  // the Fréjus monument: the pile of boulders and the black angel on top
  tofrejus(){const g=new THREE.Group(),rk=std(0x6e6a70,1),br=std(0x23222c,.4,.7);for(let i=0;i<46;i++){const h=(i/46),a=i*2.4,r=(1-h)*.52,s=sph(.13+((i*7)%5)*.02,rk,Math.cos(a)*r,.08+h*1.5,Math.sin(a)*r);s.scale.set(1.15,.8,1);g.add(s)}
    for(const k of[-1,1])toFigure(g,k*.38,.42,.3,.8,toWhite());toFigure(g,0,1.62,0,1.45,br,true);const st=mesh(sphG(.035,8,6),glowM(0xffd040),0,2.36,0);g.add(st);return toShadow(g)},
  toang(){const g=new THREE.Group(),iron=std(0x1c1c22,.5,.7);g.add(cyl(.05,.08,1.2,iron,0,.6,0,8));for(const k of[-.18,0,.18])g.add(sph(.07,glowM(0xffd890),k,1.26+(k?0:.1),0));return g},
  totree(){const g=new THREE.Group(),bark=std(0x5a4a3a,.95),lf=[std(0x2e5a30,.9),std(0x46703a,.9),std(0x9a6a28,.9)];g.add(cyl(.09,.13,1.6,bark,0,.8,0,9));
    for(const [x,y,z,r,m]of[[0,2.1,0,.55,0],[.35,1.9,.15,.36,1],[-.33,1.95,-.18,.38,1],[0,2.55,0,.36,2]]){const s=mesh(sphG(r,12,9),lf[m],x,y,z);s.scale.y=.85;g.add(s)}return toShadow(g)},
  // a ring of black candles round a red pentacle
  tocand(){const g=new THREE.Group(),wax=std(0x1c0e22,.6),red=new THREE.MeshBasicMaterial({color:0xc01830});for(let i=0;i<5;i++){const a=i/5*6.283,x=Math.cos(a)*.3,z=Math.sin(a)*.3,b=a+2.513,x2=Math.cos(b)*.3,z2=Math.sin(b)*.3;
      g.add(cyl(.025,.028,.16,wax,x,.08,z,8),sph(.028,glowM(0xc050ff),x,.19,z));const l=box(Math.hypot(x2-x,z2-z),.006,.018,red,(x+x2)/2,.006,(z+z2)/2);l.rotation.y=-Math.atan2(z2-z,x2-x);g.add(l)}return g},
  // the toret: the green fountain with the bull's head
  toret(){const S=glbStatic('toret');const g=new THREE.Group();if(S){S.g.scale.setScalar(.82);g.add(S.g)}else g.add(cyl(.1,.12,.6,std(0x0c4c24,.4,.5),0,.3,0,14));return toShadow(g)}});
// ---- the rules of the city: who shouts what, vermouth, bagna cauda, the diving ultras and the toret
{const TO=CITIES.to;
const SAY={tma:['Cerea, neh!','Ma che maniere!','Si accomodi, prego. E prenda!','Lei non sa chi sono io!','Che bella giornata per una borsettata.','Con permesso... e tiè!','Mio nipote fa il Politecnico!'],
  tst:['Il Maestro ti aspetta!','Candela nera, mira buona!','Stanotte si fa il sabba!','Ti faccio il malocchio!','Piazza Statuto è la porta degli inferi!','Sei sulla mia mattonella esoterica!','Ti ho fatto la fattura. Senza IVA.'],
  tum:['Ai tempi dell’Avvocato!','Quel muro lì è fatto male!','Io in Fiat avvitavo anche di domenica!','Prendi il bullone, giovanotto!','Non è così che si spara!','Qui ci voleva una chiave del tredici!','La cassa integrazione mi ha reso cattivo!'],
  tut:['Rigore! Rigore!','Arbitro, mi ha toccato!','Il gol era buono!','Ahia, la caviglia!','Fino alla fine!','Chiedo il VAR!']};
TO.vl=SAY;
const kindAt=b=>{let k='tst',bd=1e9;for(const f of foes){if(f.dead||BEH[f.k]!=='i')continue;const d=Math.hypot(f.x-b.sx,f.y-b.sy);if(d<bd){bd=d;k=f.k}}return k};
Object.defineProperty(TO,'brag',{get:()=>SAY[stato.bolts.length?kindAt(stato.bolts[stato.bolts.length-1]):'tst'],configurable:true});
const whisper=()=>{noise(.5,.07,900,200);snd(98,.6,'sawtooth',.05,-12)};
Object.assign(WAKE,{tma:()=>{snd(660,.09,'sine',.08);snd(880,.14,'sine',.08,0,.1)},tst:whisper,tum:()=>{snd(1900,.05,'square',.05);snd(1500,.08,'square',.05,0,.09)},tut:()=>{snd(2100,.18,'square',.06);snd(2100,.3,'square',.06,0,.24)}});
// the satanists stay round Piazza Statuto and a few streets of the centre: half of them near the square
{const inZ=(z,x,y)=>x>=z[0]&&x<=z[2]&&y>=z[1]&&y<=z[3],Z=TO.zone.statuto,had=stato.C;setDims(TO);const free=TO.cells.filter(([x,y])=>inZ(Z,x,y)),used=new Set(TO.foes.map(f=>f[2]*stato.MW+f[1]));let n=4;
  for(const f of TO.foes){if(f[0]!=='tst'||!n)continue;const L=free.filter(([x,y])=>!used.has(y*stato.MW+x));if(!L.length)break;const c=L[(n*7)%L.length];f[1]=c[0];f[2]=c[1];used.add(c[1]*stato.MW+c[0]);n--}if(had)setDims(had)}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='to'||it.k==='q')return mi(it);it.m=mkToItem(it.k);it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0xffc060:it.k==='bc'?0xffa030:it.k==='vm'?0xff4060:0xff90a0,it.k==='bc'?.9:.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
// every fifth shot is a grissino (double damage); after a bottle of vermouth the next shots explode
{const sh=stato.shoot;stato.shoot=function(){const before=stato.shots.length;sh();if(stato.C.id!=='to'||stato.shots.length<=before)return;const s=stato.shots[stato.shots.length-1];P.shotN=(P.shotN||0)+1;
  if(P.verm>0){P.verm--;s.kind='v';s.dmg=3;snd(160,.12,'sine',.12,-60)}else if(P.shotN%5===0){s.kind='g';s.dmg=2;s.vx*=1.25;s.vy*=1.25;s.vz*=1.25;snd(1500,.06,'triangle',.07,900)}}}
function splash(s){burst(s.x,s.y,Math.max(.2,s.z),46,[0xff3040c0,0xff2060ff,0xffffffff,0xff50b0ff],3.6,.8);noise(.4,.3,2600,120);snd(70,.3,'sine',.16,-30);addTrauma(.2);
  for(const f of foes){if(f.dead||f.hid||Math.hypot(f.x-s.x,f.y-s.y)>1.6)continue;f.hp-=2;f.hurt=.2;f.awake=true;if(f.hp<=0)killFoe(f)}}
const JETS=[];
{const up=stato.update;stato.update=function(dt){if(stato.C!==TO)return up(dt);
  for(const it of items){if(it.got||(it.k!=='bc'&&it.k!=='vm')||Math.hypot(it.x-P.x,it.y-P.y)>=.6)continue;it.got=true;addTrauma(.05);snd(880,.1,'triangle',.12,400);snd(1320,.12,'triangle',.08,0,.08);
    if(it.k==='vm'){P.verm=(P.verm||0)+5;stato.say('Bottiglia di vermouth! I prossimi 5 colpi esplodono',2.2)}else{P.hp=100;P.aglio=7;stato.say('Bagna cauda! Salute piena, e con questo alito non ti si avvicina nessuno',3)}updHud()}
  const was=stato.shots.slice(),held=foes.filter(f=>f.k==='tut'&&f.dive>0).map(f=>[f,f.x,f.y]);up(dt);
  for(const s of was)if(s.kind==='v'&&s.dead&&!s.done){s.done=true;splash(s)}
  if(stato.state!=='play')return;
  // an ultra goes down the moment he is touched, and asks for a penalty
  for(const f of foes){if(f.k!=='tut'||f.dead)continue;f.diveT=(f.diveT||0)-dt;if(f.dive>0){f.dive-=dt;f.cd=Math.max(f.cd,.6);f.wind=0}else if(f.hurt>0&&f.diveT<=0){f.dive=1.6;f.diveT=5;f.cd=1.6;const q=pick(SAY.tut.slice(0,4));talk(q,'tut');stato.say('«'+q+'»',1.6);snd(2100,.4,'square',.05)}}
  for(const [f,x,y]of held){f.x=x;f.y=y}
  // garlic breath: they keep their distance
  if(P.aglio>0){P.aglio-=dt;for(const f of foes){if(f.dead)continue;const dx=f.x-P.x,dy=f.y-P.y,d=Math.hypot(dx,dy);if(d<3.4&&d>.01){stato.tryMove(f,dx/d*2.4*dt,dy/d*2.4*dt,.25,false);f.wind=0;f.cd=Math.max(f.cd,.5)}}
    if(Math.random()<dt*16)stato.parts.push({x:P.x+Math.cos(P.a)*.5,y:P.y+Math.sin(P.a)*.5,z:.3+Math.random()*.2,vx:Math.cos(P.a)*.8,vy:Math.sin(P.a)*.8,vz:.3,life:.7,col:0xff90e0b0,g:0})}
  // the toret squirt whoever walks past
  for(const o of obs){if(o.k!=='toret')continue;o.cd=(o.cd===undefined?1+Math.random()*2:o.cd)-dt;const d=Math.hypot(o.x-P.x,o.y-P.y);
    if(o.wind>0){o.wind-=dt;if(o.wind<=0){const a=Math.atan2(P.y-o.y,P.x-o.x);JETS.push({x:o.x,y:o.y,z:.5,vx:Math.cos(a)*5,vy:Math.sin(a)*5,life:1});noise(.6,.16,3200,900)}}
    else if(o.cd<=0&&d<4.2&&d>.5&&los(o.x,o.y,P.x,P.y)){o.wind=.55;o.cd=4.5+Math.random()*2;snd(300,.4,'sine',.06,500)}}
  for(const j of JETS){j.life-=dt;j.x+=j.vx*dt;j.y+=j.vy*dt;for(let i=0;i<3;i++)stato.parts.push({x:j.x+(Math.random()-.5)*.08,y:j.y+(Math.random()-.5)*.08,z:j.z+(Math.random()-.5)*.08,vx:j.vx*.2,vy:j.vy*.2,vz:0,life:.25,col:Math.random()<.5?0xffffe8c0:0xfff0b060,g:4});
    if(isSolid(cell(j.x,j.y)))j.life=0;else if(Math.hypot(j.x-P.x,j.y-P.y)<.4){j.life=0;stato.hurtP(4,j.x-j.vx,j.y-j.vy,.2);for(let i=0;i<5;i++)stato.tryMove(P,j.vx*.018,j.vy*.018,.22,false);stato.say('Il toret ti ha lavato!',1.4)}}
  for(let i=JETS.length-1;i>=0;i--)if(JETS[i].life<=0)JETS.splice(i,1)}}
TO.onNew=function(){P.verm=0;P.aglio=0;P.shotN=0;JETS.length=0};
TO.onRender=function(t){
  const S=stato.ENTS.userData.shots;stato.shots.forEach((s,i)=>{const o=S[i];if(!o)return;if(!o.userData.to){o.clear();const q=toShot();o.add(q);o.userData.to=q.userData}const u=o.userData.to;u.gia.visible=!s.kind;u.gri.visible=s.kind==='g';u.ver.visible=s.kind==='v';
    if(s.kind==='g')o.rotation.set(0,-Math.atan2(s.vy,s.vx),0);else o.rotation.set(t*9,t*7,0)});
  const B=stato.ENTS.userData.bolts;stato.bolts.forEach((b,i)=>{const o=B[i];if(!o)return;if(!o.userData.to){o.clear();const q=toBolt();o.add(q);o.userData.to=q.userData}const k=b.k||(b.k=kindAt(b)),u=o.userData.to;u.can.visible=k==='tst';u.nut.visible=k!=='tst';o.rotation.set(t*5,t*3,t*7)});
  for(const f of foes){const m=f.m;if(!m||f.dead||f.k!=='tut')continue;m.rotation.order='YXZ';const k=f.dive>0?Math.min(1,(1.6-f.dive)*6,f.dive*4):0;m.rotation.z=1.45*k;m.position.y+=.08*k;if(k>.5){const u=m.userData;if(u.legs){u.legs[0].rotation.z=Math.sin(t*18)*.5;u.legs[1].rotation.z=-u.legs[0].rotation.z}}}};
// the Po: a sheet of green water under every 'W' cell, a little below the banks
function toRiver(){const t=T3(TOWATER).clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.needsUpdate=true;const m=new THREE.MeshStandardMaterial({map:t,roughness:.15,metalness:.25,emissive:0x0a2a28,emissiveIntensity:.5}),flat=new THREE.PlaneGeometry(1,1),list=[];
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){if(stato.map[y][x]!=='W')continue;const p=new THREE.Mesh(flat,m);p.rotation.x=-Math.PI/2;p.position.set(x+.5,-.07,y+.5);p.updateMatrix();list.push([p,p.matrix.clone()])}
  for(const g of mergeByMat(list)){g.receiveShadow=true;WORLD.add(g)}TORIV=t}
let TORIV=null;{const r=TO.onRender;TO.onRender=function(t){r(t);if(TORIV)TORIV.offset.set(Math.sin(t*.3)*.05,t*.03)}}
{const bw=stato.buildWorld;stato.buildWorld=function(){bw();if(stato.C===TO){toRiver();const had=new Set(WORLD.children);toMonuments();toWeld(WORLD.children.filter(o=>!had.has(o)))}}}}
}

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
import {gravina} from './06-gravina.js';
import {avviaCiak, muoviCiak, chiudiCiak} from './04-ciak.js';

const glow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});
const luce=(c,r=.55,k=.22)=>std(c,r,0,glow(c,k));

// ---- food: a slice of the horn-shaped loaf, the crapiata in its clay pot; the basket of peperoni cruschi
function pane(){const g=new THREE.Group(),crosta=luce(0xb8701c,.7,.18),mollica=luce(0xf4dc98,.8,.2);
  const forma=sph(.15,crosta,0,.11,0);forma.scale.set(1.25,.75,.9);g.add(forma);for(const [x,a]of[[-.09,.5],[.02,0],[.12,-.5]]){const c=cyl(.035,.06,.1,crosta,x,.21,0,10);c.rotation.z=a;g.add(c)}
  const fetta=cyl(.09,.09,.035,mollica,.13,.09,.14,16);fetta.rotation.x=Math.PI/2-.3;g.add(fetta);return bake(g)}
function crapiata(){const g=new THREE.Group(),coccio=std(0x9a4a22,.6),brodo=luce(0xc89038,.5),semi=[luce(0xf0dca0),luce(0x7a4a20),luce(0x6a9a30)];
  g.add(cyl(.2,.13,.14,coccio,0,.08,0,22),cyl(.215,.215,.025,coccio,0,.155,0,22),cyl(.18,.18,.012,brodo,0,.17,0,22));for(let i=0;i<20;i++){const a=i*2.4,d=.02+(i%5)*.033;g.add(sph(.022,semi[i%3],Math.cos(a)*d,.182,Math.sin(a)*d))}
  for(const s of[-1,1])g.add(box(.05,.03,.08,coccio,s*.23,.12,0));return bake(g)}
function crusco(m,picciolo,k=1){const g=new THREE.Group(),c=new THREE.Mesh(new THREE.ConeGeometry(.035*k,.19*k,9),m);c.rotation.z=Math.PI/2+.15;g.add(c,cyl(.012*k,.012*k,.05*k,picciolo,.11*k,.015*k,0,6));return g}
function cesta(){const g=new THREE.Group(),vimini=luce(0x9a6a30,.95,.14),orlo=std(0x6a4218,.9),rosso=luce(0xb8140c,.4,.3),verde=std(0x3a6a1a,.6);
  g.add(cyl(.17,.12,.13,vimini,0,.07,0,18),cyl(.182,.182,.028,orlo,0,.14,0,18));for(let i=0;i<9;i++){const c=crusco(rosso,verde,1.1);c.position.set(Math.cos(i*2.4)*.07,.17+(i%3)*.025,Math.sin(i*2.4)*.07);c.rotation.set(0,i*.9,.3+(i%3)*.2);g.add(c)}return g}
const CIBI={a:cesta,h:pane,f:pane,s:pane,r:crapiata};

// ---- what flies from you (peperoni cruschi) and at you: a sandal from the extra, an olive from the agent, a clapperboard
const mkShot=()=>{const g=new THREE.Group();g.add(crusco(std(0xc81a0c,.4,0,glow(0x6a0a04,.9)),std(0x3a7a1a,.6,0,glow(0x1a3a08,.7)),1.3),glowS(0xff5030,.3));return g};
const mkBolt=()=>{const g=new THREE.Group(),sandalo=new THREE.Group(),oliva=new THREE.Group(),ciak=new THREE.Group();
  sandalo.add(box(.26,.035,.12,std(0x9a6a30,.7,0,glow(0x4a2a08,.7))),box(.02,.05,.125,std(0x5a3416,.6),.05,.04,0),box(.02,.05,.125,std(0x5a3416,.6),-.05,.04,0),glowS(0xffc870,.3));
  const polpa=sph(.075,std(0x8aa830,.35,0,glow(0x4a6010,.9)),0,0,0);polpa.scale.set(1.3,1,1);oliva.add(polpa,sph(.028,std(0xd81414,.4,0,glow(0x700808,1)),.095,0,0),cyl(.007,.007,.24,std(0xd8d4c8,.3,.8),-.02,.04,0,6),glowS(0xd8ff80,.3));
  ciak.add(box(.24,.16,.025,std(0x16161a,.7,0,glow(0x0a0a0c,.6))),box(.25,.045,.03,std(0xf4f4f0,.6,0,glow(0x6a6a68,.8)),0,.11,0),box(.2,.012,.028,std(0xf4f4f0,.6),0,0,0),glowS(0xfff4e0,.28));
  g.add(sandalo,oliva,ciak);g.userData={mco:sandalo,mag:oliva,map:ciak};return g};

// ---- the voices
export const GRIDA={mts:['Ma dov’è l’ascensore?','Scusi, i Sassi dove sono?','Sant’Eustachio, quante scale!','Ho il trolley con le ruote!'],
  mco:['Sant’Eustachio, fammi finire la scena!','Sto qui in sandali dalle cinque!','Mi pagano col panino!','Ero anche in quello di James Bond!'],
  mag:['Il mio nome è Eustachio. Sant’Eustachio.','Agitato, non mescolato.','Lei non mi ha visto.'],
  map:['Silenzio, si gira!','Lei non può stare qui!','Sant’Eustachio, aiutami tu!','Fuori dall’inquadratura!']};
const grido=(k,quando=1)=>{if(Math.random()>quando)return;const q=frase(GRIDA[k]);talk(q);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

// ---- the landmarks
let FX=null;
const tela=(testo,w,h,sfondo,colore,corpo)=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:LBL(testo,128,Math.round(128*h/w),sfondo,colore,corpo),emissive:0x302418}));
// a gabled roof, ridge along x
function tetto(m,w,h,d,x,y,z){const s=new THREE.Shape();s.moveTo(-d/2,0);s.lineTo(d/2,0);s.lineTo(0,h);s.lineTo(-d/2,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o}
const guglia=(m,r,h,x,y,z)=>{const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,4),m);o.position.set(x,y+h/2,z);o.rotation.y=Math.PI/4;return o};
function orologio(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#f8f4e8';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.strokeStyle='#4a3014';g.lineWidth=6;g.stroke();
  for(let i=0;i<12;i++){const a=i*Math.PI/6;g.lineWidth=4;g.beginPath();g.moveTo(64+Math.cos(a)*48,64+Math.sin(a)*48);g.lineTo(64+Math.cos(a)*57,64+Math.sin(a)*57);g.stroke()}
  g.lineWidth=7;g.beginPath();g.moveTo(64,64);g.lineTo(64,28);g.stroke();g.beginPath();g.moveTo(64,64);g.lineTo(90,78);g.stroke();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.Mesh(new THREE.CircleGeometry(.3,24),new THREE.MeshLambertMaterial({map:t,emissive:0x3a3428}))}
// a lump of bare rock
const masso=(m,r,x,y,z,sx=1,sy=1,sz=1,giro=0)=>{const o=new THREE.Mesh(new THREE.DodecahedronGeometry(r),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(giro*.7,giro,giro*.3);return o};

export function buildMatera3d(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const tufo=std(0xd9bd8a,.9),chiaro=std(0xefe2c0,.85),scuro=std(0xa89066,.95),buio=std(0x2a1e12,.95),coppo=std(0xa8603a,.8),ferro=std(0x2a2824,.5,.7),verde=std(0x55702c,.95),roccia=std(0xb29668,.98);
  // ---- the cathedral on the Civita: the roof of the nave, the tall square bell tower with its spire, the little saint on top
  {put(tetto(coppo,7,1.1,4,43.5,4.6,4.4));put(box(8.1,.14,.14,chiaro,44,4.55,7.02));
    const x=46.6,z=2.8;put(box(1.7,4.6,1.7,tufo,x,6.6,z));for(const y of[6.4,7.7,8.9])put(box(1.9,.14,1.9,chiaro,x,y,z));
    for(const y of[7.05,8.3])for(const [dx,dz]of[[.86,0],[-.86,0],[0,.86],[0,-.86]]){put(box(dx?.03:.52,.6,dz?.03:.52,buio,x+dx,y,z+dz));put(box(dx?.04:.07,.6,dz?.04:.07,chiaro,x+dx,y,z+dz))}
    put(guglia(chiaro,1.05,1.7,x,8.96,z));put(sph(.13,ferro,x,10.75,z));put(box(.04,.5,.04,ferro,x,11.05,z));put(box(.04,.04,.26,ferro,x,11.14,z))}
  // ---- the Palazzo del Sedile: its two little bell gables and the clock between them
  {const x=32.4;for(const z of[14.9,18.1]){put(box(.7,.9,.9,tufo,x,4.25,z));put(box(.03,.45,.4,buio,x-.36,4.25,z));put(guglia(chiaro,.55,.55,x,4.7,z))}
    put(box(.5,.8,1.2,chiaro,x,4.2,16.5));const q=orologio();q.position.set(x-.27,4.3,16.5);q.rotation.y=-Math.PI/2;WORLD.add(q)}
  // ---- San Francesco and San Domenico: baroque gables over their fronts
  {put(tetto(chiaro,.6,.9,3,23.7,3.6,27));put(tetto(chiaro,.6,.9,3,23.7,3.6,27));const t=tetto(chiaro,.6,.9,4,6,3.6,1.7);t.rotation.y=Math.PI/2;put(t);
    put(box(.6,1.4,.9,tufo,44.5,4.3,35.6));put(guglia(chiaro,.5,.7,44.5,5,35.6));
    // San Pietro Caveoso stands above the houses at its sides: dressed stone and a coping up there, like its bell gable
    for(const [z,fuori]of[[35,-1],[39,1]]){put(box(2,2.1,.04,tufo,45,2.55,z+fuori*.02));put(box(2,.14,.1,chiaro,45,3.53,z+fuori*.05))}}
  // ---- Santa Maria de Idris: the spur of the Monterrone rising behind its front, the bell gable and the iron cross
  {for(const [x,y,z,r,sx,sy,sz]of[[37.9,3.1,42,1.1,1.1,1.1,.8],[40.5,3.7,42.2,1.5,1.3,1.1,.9],[43,3,42,1.1,1,1.1,.8],[39.2,4.2,42.6,1,1,1.4,.8],[41.9,4.5,42.6,.9,1,1.5,.8],[36.9,1.2,42.4,1.2,1,1.4,1],[44,1.2,42.4,1.1,1,1.4,1]])put(masso(roccia,r,x,y,z,sx,sy,sz,x));
    for(let i=0;i<14;i++)put(masso(verde,.16+(i%3)*.05,37.4+i*.47,3.3+Math.sin(i*2.3)*.5+(i>4&&i<10?1.6:0),41.2+(i%2)*.4,1.2,.7,1,i));
    put(box(1.1,.8,.3,chiaro,40.5,3.6,40.2));put(box(.34,.42,.04,buio,40.5,3.6,40.04));put(sph(.11,ferro,40.5,3.58,40.02));put(tetto(chiaro,.34,.35,1.2,40.5,4,40.2).rotateY(Math.PI/2));
    // the tall iron cross of 1937 on top of the rock
    put(box(.11,2.6,.11,ferro,40.5,6.1,42.2));put(box(1,.11,.11,ferro,40.5,6.8,42.2))}
  for(const m of mergeByMat(list))WORLD.add(m);
  gravina();
  // ---- the open door of the church: glow, arrow and sign
  const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(40.5,1,39.7);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cono=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cono.rotation.x=Math.PI;ar.add(cono,box(.15,.4,.15,gm,0,.4,0));ar.position.set(40.5,2,39.4);
  const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(40.5,3,39.4);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);
  FX={door:F}}

// run once, in the order listed in main.js
export function avvia(){
CGLB.mt=['trolley','comparsa','agente','assistente','calessino','grillaio','cucu'];
{const W=MODELS.w,uomo=(n,h)=>()=>fromGLB(n,W,h,true);Object.assign(MODELS,{mts:uomo('trolley',1.18),mco:uomo('comparsa',1.2),mag:uomo('agente',1.22),map:uomo('assistente',1.2),
  mcl:()=>fromGLB('calessino',W,1.05,true),fgr:()=>fromGLB('grillaio',MODELS.ga,.8)})}
const C=CITIES.mt;C.vl=GRIDA;C.mkShot=mkShot;C.mkBolt=mkBolt;
// ---- props: the fountain of Piazza Vittorio Veneto, the stall of the cucù, café tables, the film camera and the director's chair
Object.assign(PROPS,{
  // the Fontana Ferdinandea: a rusticated stone arch with its crest, the round basin and the bowl inside it
  mtfontana(){const g=new THREE.Group(),st=std(0xe6dcc0,.85),sc=std(0xc4b490,.95),ferro=std(0x2a2824,.5,.7),w=std(0x4aa8d8,.15,.1,glow(0x0a4a70,.5));
    for(const x of[-.46,.46]){for(let i=0;i<7;i++)g.add(box(i%2?.2:.24,.19,i%2?.18:.22,st,x,.095+i*.2,-.16));g.add(box(.3,.06,.28,sc,x,1.43,-.16))}
    const arco=new THREE.Mesh(new THREE.TorusGeometry(.45,.1,4,20,Math.PI),st);arco.position.set(0,1.44,-.16);g.add(arco);
    g.add(box(1.24,.14,.26,sc,0,2.06,-.16),box(.24,.2,.1,st,0,2.23,-.16));
    const ruota=new THREE.Mesh(new THREE.TorusGeometry(.08,.022,6,14),sc);ruota.position.set(0,2.4,-.16);g.add(ruota);
    g.add(cyl(.4,.38,.42,st,0,.21,.04,24),cyl(.43,.43,.05,sc,0,.43,.04,24),cyl(.36,.36,.02,w,0,.455,.04,24),cyl(.04,.07,.34,sc,0,.62,.04,10),cyl(.24,.08,.1,st,0,.82,.04,18),cyl(.2,.2,.015,w,0,.875,.04,18));
    for(const a of[-.8,0,.8])g.add(sph(.05,sc,Math.sin(a)*.4,.24,.04+Math.cos(a)*.4));
    for(let x=-.3;x<.31;x+=.1)g.add(box(.012,.62,.012,ferro,x,.72,-.32));return bake(g)},
  mtcuchi(){const g=new THREE.Group(),legno=std(0x7a5030,.85),terra=std(0xf4ead0,.6),col=[std(0xc81a20,.6),std(0x1a6ab8,.6),std(0xe8a818,.6),std(0x2a8a3a,.6)];
    g.add(box(.56,.04,.36,legno,0,.42,0),box(.56,.04,.2,legno,0,.62,-.09));for(const x of[-.26,.26])g.add(box(.04,.62,.04,legno,x,.31,-.15),box(.04,.42,.04,legno,x,.21,.15));
    for(let i=0;i<7;i++){const x=-.21+(i%4)*.14,y=i<4?.44:.64,z=i<4?.04:-.09;g.add(cyl(.028,.048,.09,terra,x,y+.045,z,10),sph(.034,col[i%4],x,y+.11,z),sph(.012,col[(i+1)%4],x,y+.15,z),box(.04,.014,.014,col[(i+2)%4],x+.03,y+.11,z))}return bake(g)},
  mttavolo(){const g=new THREE.Group(),m=std(0x3a3a3c,.4,.7),legno=std(0x9a6a34,.8),c=std(0xf8f8f4,.3);g.add(cyl(.26,.26,.03,legno,0,.46,0,18),cyl(.025,.025,.46,m,0,.23,0,8),cyl(.15,.15,.025,m,0,.012,0,14),cyl(.04,.033,.06,c,.08,.505,.05,10),cyl(.025,.05,.14,std(0x2a5a1a,.3),-.09,.545,-.04,8));return bake(g)},
  mtmacchina(){const g=new THREE.Group(),nero=std(0x1a1a1e,.5,.4),grigio=std(0x8a8a90,.35,.8);for(let i=0;i<3;i++){const a=i*2.09,l=cyl(.016,.016,.8,grigio,Math.cos(a)*.14,.38,Math.sin(a)*.14,6);l.rotation.set(Math.sin(a)*.34,0,-Math.cos(a)*.34);g.add(l)}
    g.add(box(.36,.24,.2,nero,0,.9,0),cyl(.07,.085,.16,grigio,-.24,.9,0,14));g.children.at(-1).rotation.z=Math.PI/2;for(const x of[-.08,.12]){const r=cyl(.11,.11,.07,nero,x,1.12,0,18);r.rotation.x=Math.PI/2;g.add(r)}return bake(g)},
  mtsedia(){const g=new THREE.Group(),legno=std(0x6a4018,.8),tela=std(0x1a1a22,.9);for(const z of[-.17,.17])for(const s of[-1,1]){const l=box(.03,.56,.03,legno,0,.26,z);l.rotation.z=s*.5;g.add(l)}
    g.add(box(.3,.025,.36,tela,0,.5,0),box(.025,.14,.38,tela,-.15,.82,0));for(const z of[-.18,.18])g.add(box(.025,.44,.025,legno,-.15,.71,z),box(.32,.025,.04,legno,0,.62,z));
    const s=tela_('REGISTA');s.position.set(-.168,.82,0);s.rotation.y=-Math.PI/2;g.add(s);return g}});
const tela_=t=>tela(t,.34,.12,'#1a1a22','#f4ead0',17);
Object.assign(WAKE,{mts:()=>{snd(520,.14,'triangle',.07,200);grido('mts')},mco:()=>{snd(300,.16,'square',.05,-60);grido('mco')},mag:()=>{snd(180,.2,'sawtooth',.05,40);grido('mag')},map:()=>{noise(.2,.14,2400,900);grido('map')},mcl:()=>{snd(440,.1,'square',.07);snd(440,.1,'square',.07,0,.16)},fgr:()=>snd(1500,.22,'sawtooth',.05,-500)});
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='mt'){const q=C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q)}}}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='mt'||it.k==='q')return mi(it);it.m=(CIBI[it.k]||pane)();it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0xffc060:0xff90a0,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
C.pickUp=function(it){if(it.k!=='r'||P.hp>=100)return false;P.hp=100;it.got=true;stato.say(C.txt.full,2);[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
C.onNew=avviaCiak;
{const f=stato.frame;stato.frame=function(now){if(stato.state!=='play')chiudiCiak();f(now)}}
C.onUpdate=muoviCiak;
C.onRender=function(t){if(!FX)return;
  const D=FX.door;D.visible=stato.doorOpen;if(stato.doorOpen){D.userData.ar.position.y=2+Math.sin(t*4)*.18;D.userData.ar.rotation.y=t*2;D.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}};
}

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
import {cupola} from '../arredo.js';
import {avviaAquiloni, muoviAquiloni, disegnaAquiloni} from './04-aquiloni.js';

const glow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});
const luce=(c,r=.55,k=.22)=>std(c,r,0,glow(c,k));

// ---- food: crescia sfogliata, vincisgrassi, a glass of visciole wine, passatelli; a wheel of casciotta for ammunition
function crescia(){const g=new THREE.Group(),pasta=luce(0xd8942c,.7),dorato=luce(0x9a5414),rosa=luce(0xd8706a);g.add(cyl(.23,.19,.03,std(0xf4f0e4,.5),0,.02,0,22));
  const a=cyl(.17,.17,.045,pasta,0,.07,0,22);g.add(a,cyl(.14,.14,.02,rosa,0,.1,0,18),cyl(.165,.165,.035,pasta,.02,.13,0,22));for(let i=0;i<9;i++){const k=i*2.4;g.add(sph(.018,dorato,.02+Math.cos(k)*(.04+i*.012),.148,Math.sin(k)*(.04+i*.012)))}return bake(g)}
function vincisgrassi(){const g=new THREE.Group(),sfoglia=luce(0xf0c868),ragu=luce(0xa8301a),bescia=luce(0xf8ecc8);g.add(cyl(.25,.2,.035,std(0xf4f0e4,.5),0,.02,0,24));
  for(let i=0;i<4;i++){g.add(box(.24,.028,.18,sfoglia,0,.055+i*.045,0),box(.245,.014,.185,i%2?bescia:ragu,0,.077+i*.045,0))}return bake(g)}
function visciole(){const g=new THREE.Group(),vetro=new THREE.MeshStandardMaterial({color:0xdcf0f8,roughness:.08,transparent:true,opacity:.35,depthWrite:false}),vino=luce(0x8a0a2a,.3,.4),legno=std(0x6a4224,.8);
  g.add(cyl(.14,.14,.02,legno,0,.01,0,20),cyl(.065,.012,.08,vino,0,.19,0,16),cyl(.078,.015,.13,vetro,0,.22,0,16),cyl(.008,.008,.12,vetro,0,.085,0,8),cyl(.05,.05,.008,vetro,0,.025,0,14),sph(.025,vino,.09,.045,.02),sph(.025,vino,.1,.045,-.04));return g}
function passatelli(){const g=new THREE.Group(),coccio=std(0xf0ead8,.5),brodo=luce(0xe0a828,.3),pasta=luce(0xf8e090);
  g.add(cyl(.26,.17,.13,coccio,0,.07,0,26),cyl(.235,.235,.012,brodo,0,.138,0,24));for(let i=0;i<24;i++){const a=i*2.4,d=.02+(i%5)*.038,c=cyl(.014,.014,.09,pasta,Math.cos(a)*d,.152,Math.sin(a)*d,8);c.rotation.set(0,a*1.7,Math.PI/2,'YXZ');g.add(c)}return bake(g)}
function forma(r=.17,h=.12){const g=new THREE.Group(),crosta=luce(0xe0a840,.5),pasta=luce(0xf8e8a8);
  g.add(cyl(r,r,h,crosta,0,h/2,0,26),cyl(r*.92,r*.92,.012,pasta,0,h+.004,0,26));const s=new THREE.Mesh(new THREE.PlaneGeometry(r*1.5,h*.7),new THREE.MeshLambertMaterial({map:LBL('CASCIOTTA',96,32,'#f8f0d8','#7a1a12',14),emissive:0x302418}));s.position.set(0,h/2,r+.004);g.add(s);return bake(g)}
const CIBI={a:forma,h:crescia,f:vincisgrassi,s:visciole,r:passatelli};

// ---- what you throw (wedges of casciotta) and what comes at you: a flag of Pesaro, a big word, a page
const spicchio=()=>{const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(.17,-.07);s.quadraticCurveTo(.2,0,.17,.07);s.lineTo(0,0);const g=new THREE.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false});g.translate(-.1,0,-.035);return g};
const mkShot=()=>{const g=new THREE.Group(),c=new THREE.Mesh(spicchio(),std(0xf8e088,.6,0,glow(0x6a5010,.7)));c.rotation.x=-Math.PI/2;g.add(c,glowS(0xffd860,.3));return g};
const parola=testo=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL(testo,128,40,'#ffffff','#7a1a1a',22)}));s.scale.set(.46,.145,1);return s};
const mkBolt=()=>{const g=new THREE.Group(),bandiera=new THREE.Group(),paroloni=new THREE.Group(),foglio=new THREE.Group();
  bandiera.add(box(.02,.34,.02,std(0x8a8a92,.4,.8),-.08,0,0),box(.2,.07,.015,std(0xf8f8f4,.6,0,glow(0x6a6a60,.6)),.03,.12,0),box(.2,.07,.015,std(0xc81a20,.6,0,glow(0x4a0808,.8)),.03,.05,0),glowS(0xff9080,.28));
  paroloni.add(parola('CHIAROSCURO'),glowS(0xfff0e0,.3));
  foglio.add(box(.2,.012,.26,std(0xfaf8ee,.8,0,glow(0x4a4a44,.8))),box(.13,.014,.015,std(0x222222,.8),0,0,-.06),box(.13,.014,.015,std(0x222222,.8),0,0,0),glowS(0xfff0e0,.25));
  g.add(bandiera,paroloni,foglio);g.userData={ups:bandiera,ucr:paroloni,utz:foglio};return g};

// pages of a thesis, flying in a bunch: two wings of paper that the game flaps
function pagine(){const g=new THREE.Group(),carta=std(0xfbf8ee,.8,0,{side:THREE.DoubleSide,...glow(0x55524a,.5)}),riga=std(0x44465a,.8),cartella=std(0xb01a20,.6),wings=[];
  g.add(box(.2,.03,.26,cartella,0,0,0),box(.19,.012,.25,carta,0,.022,0));
  for(const s of[-1,1]){const w=new THREE.Group();w.position.set(0,.03,s*.12);for(let i=0;i<3;i++){const f=new THREE.Group();f.add(box(.19,.008,.24,carta,0,0,s*.13));for(let r=0;r<4;r++)f.add(box(.012,.01,.18,riga,-.06+r*.04,.006,s*.13));f.position.set(-i*.05,i*.03,0);f.rotation.y=(i-1)*.25*s;w.add(f)}g.add(w);wings.push(w)}
  g.userData={wings};return g}

// ---- the voices
export const GRIDA={uft:['Fate largo, parte la corriera!','Ho il frigo vuoto!','Domani ho l’appello!'],
  ups:['Il capoluogo è Pesaro!','Da noi c’è il mare!','Scendi a Pesaro, se hai coraggio!','Quassù si gela!'],
  ucr:['Guardi la prospettiva!','Che chiaroscuro!','Lei non coglie il Rinascimento!','È chiaramente un Raffaello!']};
const grido=(k,quando=1)=>{if(Math.random()>quando)return;const q=frase(GRIDA[k]);talk(q);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

// ---- the landmarks
let FX=null;

export function buildUrbino3d(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const mattone=std(0xc08a66,.9),scuro=std(0x9a6a4c,.9),pietra=std(0xe8e2d2,.8),piombo=std(0x3a3c46,.45,.6),tegola=std(0xa8502e,.75),nero=std(0x241c18,.8),bronzo=std(0x3a4a40,.45,.6),marmo=std(0xf2eee4,.6);
  // a gabled roof or a pediment, ridge along x
  const tetto=(m,w,h,d,x,y,z)=>{const s=new THREE.Shape();s.moveTo(-d/2,0);s.lineTo(d/2,0);s.lineTo(0,h);s.lineTo(-d/2,0);const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return put(o)};
  const merli=(x0,z0,x1,z1,y,m)=>{for(let x=x0+.2;x<x1;x+=.6)for(const z of[z0+.15,z1-.15])put(box(.32,.36,.3,m,x,y,z));for(let z=z0+.7;z<z1-.5;z+=.6)for(const x of[x0+.15,x1-.15])put(box(.3,.36,.32,m,x,y,z))};
  // ---- the Palazzo Ducale: its roof, and on the west front the two little towers with the three loggias between them
  {tetto(tegola,9,1.1,12,30.5,4.4,55);
    for(const z of[53.2,56.8]){put(cyl(.62,.66,8.4,mattone,26,4.2,z,20));for(const y of[4.6,6.4,8.1])put(cyl(.72,.72,.14,pietra,26,y,z,20));
      put(cyl(.56,.56,1.1,mattone,26,8.9,z,16));put(cyl(.66,.66,.12,pietra,26,9.45,z,16));put(cyl(.02,.56,1.8,scuro,26,10.4,z,16));put(sph(.1,piombo,26,11.35,z));put(box(.03,.4,.03,nero,26,11.6,z));
      for(const y of[5.5,7.2,8.9])put(box(.05,.5,.22,nero,25.36,y,z))}
    for(const y of[3.1,4.9,6.7]){put(box(.5,.14,2.5,pietra,25.85,y,55));put(box(.08,.32,2.4,pietra,25.62,y+.22,55));for(const z of[53.95,54.65,55.35,56.05])put(box(.12,1.4,.12,pietra,25.7,y+.85,z));
      for(const z of[54.3,55,55.7]){put(box(.06,1.1,.55,nero,26.02,y+.65,z));const a=new THREE.Mesh(new THREE.TorusGeometry(.3,.07,8,16,Math.PI),pietra);a.rotation.y=Math.PI/2;a.position.set(25.72,y+1.2,z);put(a)}}
    put(box(.5,4.2,3,mattone,26.15,6.4,55));}
  // ---- the cathedral: the pediment with its statues, the dome with the lantern and the bell tower
  {tetto(tegola,6,1.3,5,31.5,4,42.5);tetto(pietra,.5,1.5,5.2,34.8,4,42.5);
    // on the front the three theological virtues, with Saint Augustine and Saint John Chrysostom at the two ends
    for(const z of[40.2,41.3,42.5,43.7,44.8]){const y=4.1+1.5*Math.max(0,1-Math.abs(z-42.5)/2.6);put(cyl(.07,.13,.55,marmo,35,y+.3,z,8));put(sph(.1,marmo,35,y+.66,z))}
    put(cyl(1.7,1.7,1.6,mattone,30.5,5,42.5,8));put(cyl(1.85,1.85,.16,pietra,30.5,5.85,42.5,8));
    const cup=new THREE.Mesh(new THREE.SphereGeometry(1.65,20,10,0,Math.PI*2,0,Math.PI/2),piombo);cup.position.set(30.5,5.9,42.5);cup.scale.y=1.15;put(cup);
    put(cyl(.28,.28,.7,pietra,30.5,8.1,42.5,10));put(cyl(.02,.36,.45,piombo,30.5,8.65,42.5,10));put(sph(.09,nero,30.5,8.95,42.5));
    put(box(1.3,8.2,1.3,mattone,29,4.1,40.6));for(const y of[5.4,7.1,8.2])put(box(1.46,.13,1.46,pietra,29,y,40.6));
    for(const d of[-.66,.66]){put(box(.04,.7,.4,nero,29+d,7.65,40.6));put(box(.4,.7,.04,nero,29,7.65,40.6+d))}
    put(cyl(.55,.55,.5,mattone,29,8.5,40.6,8));const c=new THREE.Mesh(new THREE.SphereGeometry(.6,14,8,0,Math.PI*2,0,Math.PI/2),piombo);c.position.set(29,8.75,40.6);put(c);put(box(.04,.7,.04,nero,29,9.6,40.6));}
  // ---- Porta Valbona: the brick gate over Via Mazzini with the stone plaque above its round arch
  {const L=1.5,l=.95,su=1.15,alto=3,s=new THREE.Shape();s.moveTo(-L,0);s.lineTo(-l,0);s.lineTo(-l,su);s.absarc(0,su,l,Math.PI,0,true);s.lineTo(l,0);s.lineTo(L,0);s.lineTo(L,alto);s.lineTo(-L,alto);s.lineTo(-L,0);
    const g=new THREE.ExtrudeGeometry(s,{depth:.5,bevelEnabled:false});g.translate(0,0,-.25);const o=new THREE.Mesh(g,mattone);o.position.set(13.5,0,50.05);put(o);
    put(box(3.2,.12,.62,pietra,13.5,3.05,50.05));const a=new THREE.Mesh(new THREE.TorusGeometry(l+.06,.08,8,24,Math.PI),pietra);a.position.set(13.5,su,50.31);put(a);
    const t=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.42),new THREE.MeshLambertMaterial({map:LBL('PORTA VALBONA',192,48,'#e8e2d2','#3a2a1a',22),emissive:0x302418}));t.position.set(13.5,2.6,50.32);WORLD.add(t)}
  // ---- the Fortezza Albornoz: low brick bastions beyond the park, with their battlements
  {put(box(3,1.7,7,scuro,2.5,.85,14.5));put(box(3.15,.12,7.15,pietra,2.5,1.72,14.5));merli(1,11,4,18,1.95,scuro);
    for(const z of[11.4,17.6]){put(cyl(.8,1.05,2.3,mattone,3.3,1.15,z,18));put(cyl(.9,.9,.12,pietra,3.3,2.32,z,18));for(let i=0;i<8;i++)put(box(.24,.32,.24,mattone,3.3+Math.cos(i*.785)*.68,2.53,z+Math.sin(i*.785)*.68))}}
  // ---- the monument to Raffaello in Piazzale Roma (Luigi Belli, 1897): five steps, a tall marble pedestal with a bronze
  // relief and medallions, the painter with brush and palette, two bronze figures against the sides, three white boys in front
  {const x=9,z=4;
    for(let i=0;i<5;i++)put(box(1.95-i*.13,.08,1.95-i*.13,pietra,x,.04+i*.08,z));
    put(box(1.05,.42,1.05,marmo,x,.61,z));put(box(1.16,.1,1.16,pietra,x,.87,z));put(box(.82,1.15,.82,marmo,x,1.49,z));put(box(.98,.14,.98,pietra,x,2.13,z));put(box(.66,.22,.66,marmo,x,2.31,z));
    put(box(.62,.5,.04,bronzo,x,1.36,z+.42));for(const dx of[-.27,-.09,.09,.27]){const m=cyl(.07,.07,.03,bronzo,x+dx,1.86,z+.42,12);m.rotation.x=Math.PI/2;put(m)}
    for(const d of[-.42,.42])put(box(.04,.5,.5,bronzo,x+d,1.45,z));
    // the painter: long cloak and cap, the brush in his right hand and the palette in his left
    put(cyl(.17,.31,.68,bronzo,x,2.76,z,12));put(box(.42,.34,.25,bronzo,x,3.25,z));put(cyl(.06,.06,.1,bronzo,x,3.45,z,8));put(sph(.14,bronzo,x,3.6,z));put(cyl(.2,.17,.08,bronzo,x,3.74,z,14));
    for(const d of[-1,1]){const braccio=box(.1,.42,.12,bronzo,x+d*.27,3.2,z+.05);braccio.rotation.z=d*.35;put(braccio)}
    const pennello=box(.025,.3,.025,bronzo,x-.36,3.1,z+.16);pennello.rotation.z=.9;put(pennello);const tavolozza=cyl(.15,.15,.03,bronzo,x+.33,3.02,z+.17,14);tavolozza.rotation.x=Math.PI/2;put(tavolozza);
    // the two bronze figures leaning on the sides
    for(const d of[-1,1]){const gambe=box(.16,.55,.2,bronzo,x+d*.72,.72,z+.12);gambe.rotation.z=d*.75;put(gambe);const busto=box(.22,.5,.2,bronzo,x+d*.55,1.12,z);busto.rotation.z=d*.2;put(busto);put(sph(.11,bronzo,x+d*.51,1.48,z))}
    // the three boys of white marble, and the tablet with his name
    for(const dx of[-.48,0,.48]){put(cyl(.07,.11,.3,marmo,x+dx,.55,z+.76,8));put(sph(.09,marmo,x+dx,.79,z+.76))}put(box(.3,.16,.03,pietra,x,.56,z+.9))}
  // ---- a great dome and a tower seen over the roofs, so that the palace hill is found from afar
  WORLD.add(cupola(30.5,70,.34,{pietra:0xc89a74,ombra:0x9a6a4c,calotta:0x4a4c58,costoloni:0x30323a}).translateY(.5));
  for(const m of mergeByMat(list))WORLD.add(m);
  // ---- the open door of the palace: glow, arrow and sign
  const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(36.3,1,54.5);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cono=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cono.rotation.x=Math.PI;ar.add(cono,box(.15,.4,.15,gm,0,.4,0));ar.position.set(36.7,2,54.5);
  const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(36.7,3,54.5);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);
  FX={door:F}}

// run once, in the order listed in main.js
export function avvia(){
CGLB.ur=['fuorisede','pesarese','critico','brillo','pennello'];
{const W=MODELS.w,uomo=(n,h)=>()=>fromGLB(n,W,h,true);Object.assign(MODELS,{uft:uomo('fuorisede',1.2),ups:uomo('pesarese',1.2),ucr:uomo('critico',1.2),utz:pagine})}
const C=CITIES.ur;C.vl=GRIDA;C.npcMdl=()=>fromGLB('brillo',MODELS.w,1.1,true);C.mkShot=mkShot;C.mkBolt=mkBolt;
Object.assign(PROPS,{
  urobelisco(){const g=new THREE.Group(),base=std(0xe0d8c4,.85),rosso=std(0xa86a58,.7),ferro=std(0x2a2a30,.5,.7);g.add(box(.7,.16,.7,base,0,.08,0),box(.5,.6,.5,base,0,.46,0),box(.6,.08,.6,base,0,.8,0));
    const o=cyl(.09,.17,1.7,rosso,0,1.69,0,4),p=cyl(0,.09,.18,rosso,0,2.63,0,4);o.rotation.y=p.rotation.y=Math.PI/4;g.add(o,p,box(.02,.24,.02,ferro,0,2.82,0),box(.13,.02,.02,ferro,0,2.85,0));for(let i=0;i<6;i++)g.add(box(.05,.07,.012,ferro,0,1.1+i*.22,.15-i*.011));return bake(g)},
  urtavolo(){const g=new THREE.Group(),m=std(0xc8ccd4,.3,.8),legno=std(0x8a5a2a,.8),c=std(0x8a0a2a,.3);g.add(cyl(.26,.26,.03,m,0,.46,0,18),cyl(.025,.025,.46,m,0,.23,0,8),cyl(.15,.15,.025,m,0,.012,0,14),cyl(.04,.033,.08,c,.08,.515,.05,10),cyl(.04,.033,.08,c,-.1,.515,-.06,10));
    for(const x of[-.42,.42]){g.add(box(.2,.03,.22,legno,x,.28,0),box(.03,.32,.22,legno,x+Math.sign(x)*.1,.44,0));for(const a of[-.08,.08])for(const b of[-.09,.09])g.add(cyl(.012,.012,.28,legno,x+a,.14,b,6))}const o=bake(g);o.scale.setScalar(.65);return o}});
Object.assign(WAKE,{uft:()=>{snd(660,.16,'triangle',.07,200);grido('uft')},ups:()=>{snd(240,.2,'square',.05,-60);grido('ups')},ucr:()=>{noise(.15,.1,2600,900);grido('ucr')},utz:()=>{noise(.2,.12,5000,2000)}});
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='ur'){const q=C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q)}}}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='ur'||it.k==='q')return mi(it);it.m=(CIBI[it.k]||crescia)();it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0xffc060:0xff90a0,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
C.pickUp=function(it){if(it.k!=='r'||P.hp>=100)return false;P.hp=100;it.got=true;stato.say(C.txt.full,2);[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
C.onNew=()=>{for(const n of stato.NPCS)n.m=null;avviaAquiloni()};
C.onUpdate=muoviAquiloni;
C.onRender=function(t){if(!FX)return;
  const D=FX.door;D.visible=stato.doorOpen;if(stato.doorOpen){D.userData.ar.position.y=2+Math.sin(t*4)*.18;D.userData.ar.rotation.y=t*2;D.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}
  disegnaAquiloni(t)};
}

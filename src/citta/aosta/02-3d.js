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
import {avviaCani, muoviCani, chiudiCani} from './04-sanbernardo.js';
import {frontoneDuomo, frontoneOrso} from './07-facciate.js';
import {intorno} from './08-intorno.js';

const glow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});
const luce=(c,r=.55,k=.22)=>std(c,r,0,glow(c,k));

// ---- food: polenta concia in its copper pot, the valpellinentze soup; the basket of tegole
function polenta(){const g=new THREE.Group(),rame=luce(0xb8622a,.35,.2),gialla=luce(0xf0b820,.7,.25),formaggio=luce(0xfff0b0,.6,.3);
  g.add(cyl(.18,.14,.12,rame,0,.07,0,22),cyl(.195,.195,.022,rame,0,.135,0,22));const cupola=sph(.155,gialla,0,.12,0);cupola.scale.set(1,.6,1);g.add(cupola);
  for(let i=0;i<7;i++){const a=i*2.4;g.add(box(.05,.02,.04,formaggio,Math.cos(a)*.08,.2,Math.sin(a)*.08))}
  g.add(box(.22,.03,.035,rame,.27,.12,0));return bake(g)}
function zuppa(){const g=new THREE.Group(),coccio=std(0x9a4a22,.6),brodo=luce(0xd8a040,.5),pane=luce(0x9a6428,.8),fontina=luce(0xf8dc80,.6,.3);
  g.add(cyl(.21,.14,.14,coccio,0,.08,0,22),cyl(.225,.225,.025,coccio,0,.155,0,22),cyl(.19,.19,.012,brodo,0,.17,0,22));
  for(let i=0;i<9;i++){const a=i*2.4,d=.03+(i%3)*.05,p=box(.075,.03,.075,i%2?pane:fontina,Math.cos(a)*d,.188+(i%3)*.012,Math.sin(a)*d);p.rotation.y=a;g.add(p)}
  for(const s of[-1,1])g.add(box(.05,.03,.08,coccio,s*.24,.12,0));return bake(g)}
const tegola=(m,k=1)=>{const c=cyl(.11*k,.11*k,.022*k,m,0,0,0,18);c.rotation.z=.35;return c};
function cesta(){const g=new THREE.Group(),vimini=luce(0x9a6a30,.95,.14),orlo=std(0x6a4218,.9),biscotto=luce(0xc8862c,.6,.3);
  g.add(cyl(.17,.12,.13,vimini,0,.07,0,18),cyl(.182,.182,.028,orlo,0,.14,0,18));for(let i=0;i<8;i++){const t=tegola(biscotto);t.position.set(Math.cos(i*2.4)*.07,.17+i*.012,Math.sin(i*2.4)*.07);t.rotation.set(.3*Math.sin(i),i,.5+(i%3)*.2);g.add(t)}return g}
const CIBI={a:cesta,h:polenta,f:polenta,s:polenta,r:zuppa};

// ---- what flies from you (tegole) and at you: a chip from the croupier, a wooden clog from the woodcarver
const mkShot=()=>{const g=new THREE.Group();g.add(tegola(std(0xc8862c,.5,0,glow(0x6a3a08,.9)),1.1),glowS(0xffb040,.3));return g};
const mkBolt=()=>{const g=new THREE.Group(),fiche=new THREE.Group(),zoccolo=new THREE.Group();
  fiche.add(cyl(.09,.09,.03,std(0xc81a20,.4,0,glow(0x700808,.9)),0,0,0,20),cyl(.045,.045,.034,std(0xf4f4f0,.4,0,glow(0x6a6a68,.8)),0,0,0,20),glowS(0xff8080,.3));
  const legno=std(0x9a5a20,.65,0,glow(0x3a1a04,.9)),corpo=sph(.08,legno,0,0,0),punta=sph(.04,legno,.14,.03,0);corpo.scale.set(1.6,.75,.9);
  zoccolo.add(corpo,punta,box(.08,.02,.09,std(0x2a1406,.9),-.03,.06,0),glowS(0xffc870,.3));
  g.add(fiche,zoccolo);g.userData={ycr:fiche,yar:zoccolo};return g};

// ---- the voices
export const GRIDA={ycr:['Faites vos jeux!','Rien ne va plus!','Si accomodi, il banco aspetta.','Tout sur le rouge!'],
  ylz:['È carnevale, qui non si scappa!','Ti vedo in tutti gli specchietti!','Fai largo alla Coumba Freida!'],
  yar:['Legno di noce, mica plastica!','La Fiera è a gennaio, torna dopo!','Fatto a mano, e te lo tiro a mano!']};
const grido=(k,quando=1)=>{if(Math.random()>quando)return;const q=frase(GRIDA[k]);talk(q);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

// ---- the landmarks
let FX=null;
// a wall in the plane x=x1-spessore..x1, from z0 to z1, pierced by round arches [centre z, radius, spring height]
function muro(mat,x1,spessore,z0,z1,alto,archi){const s=new THREE.Shape();s.moveTo(z0,0);
  for(const [c,r,imposta]of archi){s.lineTo(c-r,0);s.lineTo(c-r,imposta);s.absarc(c,imposta,r,Math.PI,0,true);s.lineTo(c+r,0)}
  s.lineTo(z1,0);s.lineTo(z1,alto);s.lineTo(z0,alto);s.lineTo(z0,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:spessore,bevelEnabled:false,curveSegments:14}),m=new THREE.Mesh(g,mat);m.rotation.y=-Math.PI/2;m.position.x=x1;
  // the shape is drawn along z: turned a quarter, its x runs along +z and its depth towards -x
  return m}
// irregular stone: rounded pebbles and blocks of many greys in pale mortar (the extrusion maps it cell by cell)
function pietrame(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#a8a294';g.fillRect(0,0,128,128);
  let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let y=0;y<128;y+=13)for(let x=(y%2)*5;x<128;){const w=8+r()*14,v=138+r()*46|0;g.fillStyle=`rgb(${v},${v-4},${v-12})`;g.beginPath();g.roundRect(x+1,y+1+r()*3,w-2,9+r()*3,3+r()*3);g.fill();x+=w}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.55,.55);return t}
// the front of the theatre: a thin wall in the plane z, with rows of openings you see the sky through
function facciata(mat,x0,x1,z,spessore,alto,file){const s=new THREE.Shape();s.moveTo(x0,0);s.lineTo(x1,0);s.lineTo(x1,alto);s.lineTo(x0,alto);s.lineTo(x0,0);
  for(const [xs,y,largo,h]of file)for(const x of xs){const b=new THREE.Path(),r=largo/2;b.moveTo(x-r,y);b.lineTo(x+r,y);b.lineTo(x+r,y+h-r);b.absarc(x,y+h-r,r,0,Math.PI,false);b.lineTo(x-r,y);s.holes.push(b)}
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:spessore,bevelEnabled:false,curveSegments:10}),mat);m.position.z=z;return m}
// a gabled roof, ridge along x
function tetto(m,w,h,d,x,y,z){const s=new THREE.Shape();s.moveTo(-d/2,0);s.lineTo(d/2,0);s.lineTo(0,h);s.lineTo(-d/2,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o}
const guglia=(m,r,h,x,y,z,n=4)=>{const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,n),m);o.position.set(x,y+h/2,z);o.rotation.y=Math.PI/4;return o};
// a bell tower with its two rows of openings, the spire and the cross
function campanile(put,x,z,lato,alto,{pietra,cornice,buio,guglie,ferro}){
  put(box(lato,alto,lato,pietra,x,alto/2,z));for(const y of[alto*.55,alto*.78,alto])put(box(lato+.16,.12,lato+.16,cornice,x,y,z));
  for(const y of[alto*.66,alto*.89])for(const [dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]])for(const s of[-.16,.16]){const d=lato/2+.01;
    put(box(dx?.03:.2,.5,dz?.03:.2,buio,x+dx*d+(dz?s*lato/1.4:0),y,z+dz*d+(dx?s*lato/1.4:0)))}
  put(guglia(guglie,lato*.68,lato*1.5,x,alto+.06,z));const c=alto+.06+lato*1.5;put(sph(.09,ferro,x,c,z));put(box(.035,.4,.035,ferro,x,c+.25,z));put(box(.035,.035,.24,ferro,x,c+.3,z))}

export function buildAosta3d(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const pietra=std(0x8e836e,.95),chiara=std(0xb0a58e,.9),scura=std(0x6a675a,.98),bianco=std(0xeceae4,.8),ardesia=std(0x3e4450,.7),neve=std(0xf4f8ff,.8),buio=std(0x1a1610,.95),ferro=std(0x2a2824,.5,.7),legno=std(0x6a3a14,.8),erba=std(0x6a7a48,.95);
  // ---- the Arch of Augustus, dark stone: one great vault, half columns on tall pedestals, the Doric frieze,
  // the flat top with its three little flags, the crucifix on an iron bar under the vault
  {const grigia=std(0x77716a,.96),ombra=std(0x5a554f,.98),chiaro=std(0x8c867d,.95);
    put(muro(grigia,54,2,23,31,4.9,[[27,1.4,2.3]]));
    for(const x of[51.9,54.1]){
      for(const z of[23.35,24.95,29.05,30.65]){put(box(.46,1.3,.62,grigia,x,.65,z));put(box(.54,.16,.7,ombra,x,.08,z));put(box(.54,.1,.7,chiaro,x,1.32,z));
        put(cyl(.17,.2,2.65,chiaro,x,2.7,z,12));put(cyl(.27,.18,.34,chiaro,x,4.18,z,8));put(box(.5,.1,.5,chiaro,x,4.4,z))}
      for(const [r,t]of[[1.46,.08],[1.72,.06]]){const a=new THREE.Mesh(new THREE.TorusGeometry(r,t,6,28,Math.PI),chiaro);a.position.set(x,2.3,27);a.rotation.y=Math.PI/2;put(a)}
      for(const z of[25.55,28.45])put(box(.18,.16,.34,chiaro,x,2.28,z))}
    put(box(2.35,.14,8.2,chiaro,53,4.52,27));put(box(2.2,.46,8.02,grigia,53,4.82,27));
    for(let z=23.2;z<30.9;z+=.55)for(const x of[51.86,54.14])for(const d of[-.07,0,.07])put(box(.05,.34,.045,chiaro,x,4.82,z+d));
    put(box(2.5,.14,8.5,chiaro,53,5.12,27));put(box(2.75,.16,8.75,grigia,53,5.27,27));put(box(2.4,.08,8.4,ardesia,53,5.39,27));
    for(const [z,h]of[[24.4,.95],[27,1.25],[29.6,.95]]){put(box(.05,h,.05,ferro,54.1,5.4+h/2,z));put(box(.03,.3,.46,legno,54.1,5.26+h,z+.25))}
    put(box(.07,.07,2.8,ferro,53,2.3,27));put(box(.05,1.05,.07,ferro,53,2.83,27));put(box(.05,.07,.56,ferro,53,3.1,27));
    const cristo=std(0x4a443c,.7);put(box(.07,.4,.09,cristo,53,2.92,27));put(box(.07,.06,.48,cristo,53,3.09,27));put(sph(.065,cristo,53,3.2,27))}
  // ---- the Porta Praetoria: two walls of pale rough stone, three ways through, the court between them,
  // the ribbed upper storey in ruin and the medieval house built on one end
  {const conci=std(0xffffff,.97),lume=std(0xbab4a8,.95);
    conci.map=pietrame();
    for(const x1 of[32,38]){put(muro(conci,x1,1,22,32,3.7,[[24.5,.48,1.15],[27,1.2,1.75],[29.5,.48,1.15]]));
      for(const x of[x1-1.04,x1+.04])for(const [c,r,y]of[[24.5,.55,1.15],[27,1.3,1.75],[29.5,.55,1.15]])for(const d of[0,.16]){const a=new THREE.Mesh(new THREE.TorusGeometry(r+d,.07,5,22,Math.PI),d?conci:lume);a.position.set(x,y,c);a.rotation.y=Math.PI/2;put(a)}
      put(box(1.18,.16,10.1,lume,x1-.5,3.74,27));
      for(let z=25.4;z<31.9;z+=.62){const h=.55+(Math.sin(z*7.3)>.3?.3:0);put(box(.9,h,.2,conci,x1-.5,3.8+h/2,z));if(h<.6)put(box(.98,.12,.62,lume,x1-.5,4.46,z+.3))}
      // the house: four walls of older, darker stone with its little round headed windows and its eave
      put(box(1.1,3,3.2,pietra,x1-.5,5.3,23.6));put(box(1.5,.14,3.55,legno,x1-.5,6.86,23.6));put(box(1.3,.16,3.35,ardesia,x1-.5,7,23.6));
      for(const x of[x1-1.07,x1+.07])for(const y of[4.6,5.8])for(const z of[22.7,23.6,24.5]){put(box(.04,.46,.3,buio,x,y,z));const a=cyl(.15,.15,.04,buio,x,y+.23,z,14);a.rotation.z=Math.PI/2;put(a)}}
    // what is left of the marble that covered the east face
    for(const [z,y,w,h]of[[23.1,2.2,.9,.7],[30.6,1.3,.8,1.1],[25.4,3.2,.6,.4]])put(box(.05,h,w,bianco,38.03,y,z))}
  // ---- the theatre: the southern front, 22 metres of arches and windows between its buttresses
  {const vani=[27.5,30.15,32.85,35.5];
    put(facciata(pietra,26,37,16.5,.8,8,[[vani,0,1.3,1.95],[vani.flatMap(x=>[x-.3,x+.3]),2.7,.42,.85],[vani.flatMap(x=>[x-.3,x+.3]),4.05,.42,.85],[vani,5.6,.95,1.8]]));
    for(const x of[26.25,28.85,31.5,34.15,36.75]){put(box(.5,6.6,.7,chiara,x,3.3,17.55));put(box(.46,1.2,.5,chiara,x,7.2,17.45));put(box(.6,.12,.8,scura,x,6.64,17.55))}
    for(const y of[2.35,5.3,8])put(box(11,.12,.92,scura,31.5,y,16.9));
    // the seats of the cavea, the few lowest steps, beyond the front to the north
    for(let i=0;i<4;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(2+i*.55,.12,4,28,Math.PI),i%2?chiara:pietra);r.rotation.x=-Math.PI/2;r.position.set(31.5,.02+i*.035,12);put(r)}}
  // ---- the town hall: the pediment in the middle and the two flags
  {const t=tetto(bianco,.4,.9,4.4,15.5,3.4,16.85);t.rotation.y=Math.PI/2;put(t);   // the gable faces the squareput(box(11.1,.14,.16,bianco,15.5,3.42,17));
    for(const [x,cols]of[[14.6,[0x1a8a4a,0xf4f4f0,0xc81a20]],[16.4,[0x14141a,0xc81a20]]]){put(box(.03,.03,.7,ferro,x,2.45,17.35));cols.forEach((c,i)=>put(box(.03,.42,.56/cols.length,std(c,.8),x,2.22,17.15+(i+.5)*.56/cols.length)))}}
  // ---- the cathedral: the white porch on the west (07-facciate.js paints it), the roof of the nave, the two towers
  {WORLD.add(frontoneDuomo());
    for(const z of[3.6,4.55,8.45,9.4]){put(box(.16,4.3,.3,bianco,8.9,2.15,z));put(box(.24,.2,.4,bianco,8.88,4.36,z))}
    put(box(.3,.16,6.2,bianco,8.9,4.55,6.5));for(const s of[-1,1]){const r=box(.3,.16,3.34,bianco,8.9,5.36,6.5+s*1.52);r.rotation.x=s*.47;put(r)}
    put(tetto(ardesia,10,1.3,8,14,4.2,7));
    for(const z of[3.9,10.1])campanile(put,18.2,z,1.6,10.4,{pietra:chiara,cornice:bianco,buio,guglie:ardesia,ferro})}
  // ---- Sant'Orso: the ochre front with its tall terracotta gable over the door, the little turret, and the
  // great stone bell tower standing apart to the west
  {WORLD.add(frontoneOrso());const cotto=std(0x9a3e22,.8),ocra=std(0xe2c690,.85),z=8.1;
    for(const s of[-1,1]){const l=box(.16,3.95,.14,cotto,43+s*.72,3.36,z);l.rotation.z=s*.384;put(l);
      put(box(.24,1.9,.2,cotto,43+s*.88,.95,z));put(guglia(cotto,.14,.34,43+s*.88,1.9,z))}
    put(guglia(cotto,.15,.55,43,5.1,z));
    put(box(.5,1.5,.45,ocra,43,7.45,7.6));for(const y of[7.35,8.2])put(box(.62,.1,.56,cotto,43,y,7.6));put(box(.2,.42,.06,buio,43,7.8,7.86));put(guglia(cotto,.42,.7,43,8.25,7.6));
    put(box(.22,1.3,.22,cotto,45.2,6.3,7.9));put(guglia(cotto,.2,.4,45.2,6.95,7.9));
    put(tetto(ardesia,8,1.4,5,44,3.6,5.4));
    campanile(put,40,11,1.9,8.6,{pietra,cornice:chiara,buio,guglie:scura,ferro})}
  // ---- a little snow on the grass of the excavations
  for(const [x,z,w,d]of[[25.5,10,1.6,1],[36.5,9.6,2,1.2],[31,8.9,2.6,.5],[24.6,14.6,.8,1.4]]){put(box(w,.012,d,erba,x,.008,z));put(box(w*.6,.016,d*.55,neve,x+w*.1,.012,z-d*.1))}
  intorno(put);
  for(const m of mergeByMat(list))WORLD.add(m);
  // ---- the open door of the cathedral: glow, arrow and sign
  const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(8.6,1,6.5);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cono=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cono.rotation.x=Math.PI;ar.add(cono,box(.15,.4,.15,gm,0,.4,0));ar.position.set(8.3,2,6.5);
  const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(8.3,3,6.5);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);
  FX={door:F}}

// run once, in the order listed in main.js
export function avvia(){
CGLB.ao=['croupier','landzetta','sabotier','stambecco','gracchio','galletto','sanbernardo'];
{const W=MODELS.w,uomo=(n,h)=>()=>fromGLB(n,W,h,true);Object.assign(MODELS,{ycr:uomo('croupier',1.22),ylz:uomo('landzetta',1.34),yar:uomo('sabotier',1.2),
  ysb:()=>fromGLB('stambecco',W,1.05,true),yga:()=>fromGLB('gracchio',MODELS.ga,.8)})}
const C=CITIES.ao;C.vl=GRIDA;C.mkShot=mkShot;C.mkBolt=mkBolt;
// ---- props: the lime tree of Sant'Orso, the fountains of Piazza Chanoux, stumps of Roman walls, café tables
Object.assign(PROPS,{
  aotiglio(){const g=new THREE.Group(),tronco=std(0x5a3a22,.95),ramo=std(0x6a4a30,.95),neve=std(0xf4f8ff,.8),sasso=std(0x9a968c,.95);
    g.add(cyl(.52,.56,.22,sasso,0,.11,0,18),cyl(.2,.3,1.2,tronco,0,.8,0,10));
    for(let i=0;i<9;i++){const a=i*2.4,l=1.1+(i%3)*.35,r=new THREE.Group(),b=cyl(.03,.09,l,ramo,0,l/2,0,6);r.add(b,sph(.07,neve,0,l,0));r.position.y=1.2+(i%4)*.14;r.rotation.set(0,a,.35+(i%3)*.28);g.add(r)}return bake(g)},
  aofontana(){const g=new THREE.Group(),st=std(0xd8d4c8,.85),bronzo=std(0x3a5a4a,.4,.7),w=std(0x4aa8d8,.15,.1,glow(0x0a4a70,.5));
    g.add(cyl(.55,.6,.3,st,0,.15,0,24),cyl(.6,.6,.05,st,0,.32,0,24),cyl(.5,.5,.02,w,0,.35,0,24),box(.3,.55,.3,st,0,.58,0),box(.36,.06,.36,st,0,.88,0));
    const corpo=sph(.14,bronzo,0,1.04,0);corpo.scale.set(1.5,.85,.8);g.add(corpo,sph(.09,bronzo,.17,1.2,0),cyl(.03,.04,.3,bronzo,-.2,1,.05,8));return bake(g)},
  aorudere(){const g=new THREE.Group(),a=std(0xa8a498,.95),b=std(0x8a867a,.98);for(let i=0;i<6;i++)g.add(box(.17,.15+((i*7)%5)*.07,.26,i%2?a:b,-.4+i*.16,(.15+((i*7)%5)*.07)/2,0));return bake(g)},
  aorudere2(){const g=new THREE.Group(),a=std(0xa8a498,.95),n=std(0xf4f8ff,.8);g.add(cyl(.13,.15,.55,a,0,.27,0,12),cyl(.16,.16,.08,a,0,.58,0,12),sph(.09,n,0,.63,0),box(.24,.16,.22,a,.26,.08,.1));return bake(g)},
  aotavolo(){const g=new THREE.Group(),m=std(0x3a3a3c,.4,.7),legno=std(0x9a6a34,.8),c=std(0xf8f8f4,.3);g.add(cyl(.26,.26,.03,legno,0,.46,0,18),cyl(.025,.025,.46,m,0,.23,0,8),cyl(.15,.15,.025,m,0,.012,0,14),cyl(.04,.033,.06,c,.08,.505,.05,10),cyl(.08,.05,.07,std(0x8a5a2a,.6),-.07,.51,-.03,12));return bake(g)}});
Object.assign(WAKE,{ycr:()=>{snd(660,.1,'triangle',.07,200);grido('ycr')},ylz:()=>{for(let i=0;i<4;i++)snd(520+i%2*90,.12,'square',.05,-40,i*.09);grido('ylz')},yar:()=>{noise(.1,.16,900,200);grido('yar')},
  ysb:()=>{noise(.35,.14,500,120);snd(160,.3,'sawtooth',.07,-40)},yga:()=>snd(1900,.2,'triangle',.06,-700)});
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='ao'){const q=C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q)}}}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='ao'||it.k==='q')return mi(it);it.m=(CIBI[it.k]||polenta)();it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0xffc060:0xff90a0,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
C.pickUp=function(it){if(it.k!=='r'||P.hp>=100)return false;P.hp=100;it.got=true;stato.say(C.txt.full,2);[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
C.onNew=avviaCani;
{const f=stato.frame;stato.frame=function(now){if(stato.state!=='play')chiudiCani();f(now)}}
C.onUpdate=muoviCani;
C.onRender=function(t){if(!FX)return;
  const D=FX.door;D.visible=stato.doorOpen;if(stato.doorOpen){D.userData.ar.position.y=2+Math.sin(t*4)*.18;D.userData.ar.rotation.y=t*2;D.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}};
}

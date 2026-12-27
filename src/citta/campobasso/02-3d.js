import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, foes, cell, snd, noise, updHud, addTrauma} from '../../motore/04-stato-audio-input.js';
import {burst, COLS, killFoe} from '../../motore/05-logica.js';
import {WORLD, LBL, box, cyl, sph, mergeByMat, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {panni} from '../../motore/09-architetture.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {avviaMandrie, muoviMandrie, disegnaMandrie} from './04-transumanza.js';

const glow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});

// ---- food: caciocavallo, cavatelli, soppressata, pallotte cacio e ova; the sack of cavatelli
function caciocavallo(){const g=new THREE.Group(),c=std(0xe8b850,.45,0,glow(0x3a2404)),r=std(0x8a5a20,.9),a=sph(.11,c,0,.11,0),b=sph(.052,c,0,.26,0);a.scale.set(1,1.15,1);g.add(a,b,cyl(.03,.03,.04,r,0,.215,0,10),cyl(.008,.008,.12,r,0,.34,0,6));return bake(g)}
function cavatello(m,x,y,z,a){const c=cyl(.018,.018,.075,m,x,y,z,8);c.rotation.set(Math.PI/2,0,a);c.scale.set(1.2,1,.7);return c}
function piattoCavatelli(){const g=new THREE.Group(),p=std(0xf4f0e4,.5),pa=std(0xf4d478,.6,0,glow(0x4a3004)),su=std(0xb8301a,.5);g.add(cyl(.24,.2,.04,p,0,.025,0,22),cyl(.18,.18,.008,su,0,.048,0,22));
  for(let i=0;i<22;i++){const a=i*2.4,r=.02+(i%5)*.033;g.add(cavatello(pa,Math.cos(a)*r,.064+(i%3)*.012,Math.sin(a)*r,a*1.7))}return bake(g)}
function soppressata(){const g=new THREE.Group(),sk=std(0x8a2418,.6,0,glow(0x2a0804)),w=std(0xf4e8d8,.6),s=std(0xe8d8b0,.9),board=std(0x9a6a3a,.7);g.add(box(.42,.025,.26,board,0,.015,0));
  const l=cyl(.06,.06,.28,sk,-.04,.09,-.04,14);l.rotation.z=Math.PI/2;g.add(l);for(const x of[-.14,-.06,.02]){const t=cyl(.064,.064,.012,s,x,.09,-.04,14);t.rotation.z=Math.PI/2;g.add(t)}
  for(let i=0;i<3;i++){const x=.04+i*.06;g.add(cyl(.05,.05,.012,sk,x,.035+i*.008,.07,14),sph(.01,w,x,.045+i*.008,.06),sph(.008,w,x+.015,.045+i*.008,.085))}return bake(g)}
function pallotte(){const g=new THREE.Group(),p=std(0xf6f4ee,.25),su=std(0xb8301a,.4,0,glow(0x3a0a04)),b=std(0xe8b850,.6,0,glow(0x3a2004)),v=std(0x2a8a2a,.6);g.add(cyl(.26,.22,.04,p,0,.025,0,24),cyl(.2,.2,.012,su,0,.05,0,24));
  for(const [x,y,z]of[[-.09,.11,-.03],[.09,.11,-.02],[0,.11,.09],[0,.2,.01]]){g.add(sph(.075,b,x,y,z),sph(.04,su,x,y+.052,z),box(.03,.008,.018,v,x,y+.092,z))}return bake(g)}
function sacchetto(){const g=new THREE.Group(),j=std(0xd8c090,.95,0,glow(0x2a1a06,.6)),pa=std(0xf4d478,.6,0,glow(0x4a3004));const a=sph(.11,j,0,.1,0);a.scale.set(1,.95,1);g.add(a,cyl(.09,.06,.06,j,0,.21,0,12),cyl(.056,.056,.02,std(0x8a1a14,.6),0,.182,0,12));
  for(let i=0;i<6;i++)g.add(cavatello(pa,Math.cos(i*1.1)*.035,.245+(i%2)*.012,Math.sin(i*1.1)*.035,i));return bake(g)}
const CIBI={a:sacchetto,f:piattoCavatelli,s:soppressata,r:pallotte};

// ---- what flies from you (cavatelli) and at you (the zampogna's notes, the rubber stamp)
const mkShot=()=>{const g=new THREE.Group(),pa=std(0xf4d478,.5,0,glow(0x6a4a08,.7));for(let i=0;i<3;i++){const c=cavatello(pa,(i-1)*.055,(i%2)*.05-.02,(i%3-1)*.03,i*1.9);c.scale.multiplyScalar(1.5);g.add(c)}g.add(glowS(0xffd060,.3));return g};
const mkBolt=()=>{const g=new THREE.Group(),ink=std(0x1a1a22,.6),wood=std(0x8a5a2a,.6,0,glow(0x3a1a04,.6)),red=std(0xc81a14,.5,0,glow(0x5a0804,.7));
  const n=new THREE.Group(),head=sph(.07,ink,-.02,-.07,0);head.scale.set(1.25,.9,.9);n.add(head,box(.022,.22,.022,ink,.055,.04,0),box(.1,.05,.022,ink,.095,.13,0),glowS(0x6ac0ff,.55));
  const t=new THREE.Group();t.add(cyl(.035,.035,.1,wood,0,.08,0,10),sph(.052,wood,0,.15,0),box(.17,.07,.11,wood,0,0,0),box(.18,.025,.12,red,0,-.045,0),glowS(0xff6040,.35));g.add(n,t);g.userData={n,t};return g};

// ---- the voices
const GRIDA={zm:['Tu scendi dalle stelle… in Molise!','È Natale tutto l’anno!','Un’offerta per la novena!','Soffio io, che qui fa freddo!'],
  nn:['Mangia, che sei sciupato!','Solo un altro piatto!','Che fai, lasci la roba?','Ti vedo pallido, siediti!'],
  sm:['Scusi, il Molise è di qua?','Sul navigatore non c’è!','Ma siamo ancora in Abruzzo?','Ho girato tre volte la cartina!'],
  im:['Lei non risulta!','Il Molise? Mai sentito!','Serve il certificato di esistenza!','Ha preso il numerino?']};
const grido=(k,quando=1)=>{if(Math.random()>quando)return;const q=frase(GRIDA[k]);talk(q,k);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

const piano=(testo,w,h,sfondo,colore,corpo)=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:LBL(testo,128,Math.round(128*h/w),sfondo,colore,corpo),emissive:0x302418}));

// ---- the landmarks
let FX=null;

// where the eight porters stand under a platform: you walk round them, or under it, across or along
const PORTATORI=[-.74,-.52,.52,.74].flatMap(x=>[[x,-.44],[x,.44]]),SPALLE=.31;   // porter plus player
let MISTERI=[];

// a step that ends inside a porter is pushed out to their side, so one slides past them
function scansaPortatori(o,dx,dy){let x=o.x+dx,y=o.y+dy;
  for(const m of MISTERI){if(Math.hypot(x-m.x,y-m.z)>1.4)continue;
    for(const [px,pz]of PORTATORI){const ex=x-m.x-px,ey=y-m.z-pz,d=Math.hypot(ex,ey);if(d<SPALLE&&d>1e-4){x+=ex*(SPALLE/d-1);y+=ey*(SPALLE/d-1)}}}
  return[x-o.x,y-o.y]}

// one "mistero" of the Corpus Domini: porters, the platform, the iron stem and the children flying on it
function mistero(k){const g=new THREE.Group(),wood=std(0x7a4a22,.7),gold=std(0xe8b840,.3,.8,glow(0x3a2a04)),iron=std(0x2a2a30,.5,.6),skin=std(0xe8b090,.8),white=std(0xf4f0e8,.7),dark=std(0x1c222a,.9);
  const colori=[[0x2a6ad8,0xf0f0f0,0xd83a3a],[0xd83a3a,0xf0c040,0x2a8a4a],[0xf4f4f0,0x8a2ac8,0x2a6ad8]][k%3].map(c=>std(c,.7,0,glow(c,.12)));
  const figura=(x,y,z,m,ali)=>{const f=new THREE.Group();f.add(cyl(.04,.14,.34,m,0,.17,0,10),sph(.085,skin,0,.42,0),sph(.09,std(0x5a3018,.9),-.02,.45,0));for(const s of[-1,1]){const b=box(.04,.22,.04,m,0,.3,s*.14);b.rotation.x=-s*.9;f.add(b);
      if(ali){const a=box(.02,.3,.16,white,-.09,.34,s*.14);a.rotation.x=s*.6;f.add(a)}}f.position.set(x,y,z);return f};
  g.add(box(.95,.1,.98,wood,0,.72,0),box(1,.05,1.03,gold,0,.79,0),box(1.6,.05,.05,wood,0,.68,.44),box(1.6,.05,.05,wood,0,.68,-.44));
  for(const [x,z]of PORTATORI){for(const d of[-.05,.05])g.add(cyl(.035,.028,.34,dark,x,.17,z+d,8));
    g.add(cyl(.075,.09,.3,white,x,.49,z,10),cyl(.092,.092,.05,std(0xc81a20,.7),x,.36,z,10),sph(.072,skin,x,.71,z),sph(.074,std(0x2a1a10,.9),x-.01,.735,z))}
  g.add(cyl(.025,.035,2,iron,0,1.8,0,8));const volo=new THREE.Group();
  for(const [x,y,z,i]of[[0,2.75,0,0],[.04,1.9,.5,1],[-.04,2.2,-.52,2]]){volo.add(figura(x,y,z,colori[i],i===0));if(z){const s=Math.hypot(z,.35),b=cyl(.016,.016,s,iron,0,y-.17,z/2,6);b.rotation.x=Math.atan2(z,.35);volo.add(b)}}
  g.add(figura(0,.82,0,colori[2]),volo);g.userData={volo};return g}

export function buildCampobasso3d(){const colle=[],citta=[];let list=colle;   // merged apart: the hill's buildings stand upright on the slope
  const put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const st=std(0xb8ac92,.9),st2=std(0xa09478,.95),chiaro=std(0xd8ceb4,.85),dark=std(0x1c1814,.95),tile=std(0xa84a2a,.8),iron=std(0x2a2a30,.5,.6),flag=std(0x1a6a3a,.7),white=std(0xf4f0e8,.7),red=std(0xc81a20,.7);
  // square Guelph merlons round a rectangle
  const merli=(x0,z0,x1,z1,y)=>{for(let x=x0+.18;x<x1;x+=.62)for(const z of[z0+.14,z1-.14])put(box(.34,.42,.24,st,x,y,z));for(let z=z0+.62;z<z1-.4;z+=.62)for(const x of[x0+.14,x1-.14])put(box(.24,.42,.34,st,x,y,z))};
  // ---- Castello Monforte: the curtain wall, the two square towers and the keep, the door to the south
  {const top=2.6;put(box(11,.16,6,st2,26.5,top+.06,5));merli(21,2,32,8,top+.32);
    for(const x of[22.4,30.6]){put(box(2.4,2.2,2.6,st,x,top+1.1,4));put(box(2.6,.18,2.8,chiaro,x,top+2.2,4));merli(x-1.3,2.6,x+1.3,5.4,top+2.48);for(const dx of[-.5,.5])put(box(.16,.55,.04,dark,x+dx,top+1.2,5.31))}
    put(box(4.4,3.6,3.2,st,26.5,top+1.8,4.2));put(box(4.7,.2,3.5,chiaro,26.5,top+3.6,4.2));merli(24.15,2.45,28.85,5.95,top+3.9);for(const dx of[-1.2,0,1.2]){put(box(.26,.7,.04,dark,26.5+dx,top+1.9,5.82));put(box(.34,.1,.08,chiaro,26.5+dx,top+2.3,5.82))}
    put(cyl(.03,.03,1.8,iron,26.5,top+4.8,4.2,6));[flag,white,red].forEach((m,i)=>put(box(.26,.5,.03,m,26.66+i*.26,top+5.4,4.2)));
    const s=piano('CASTELLO MONFORTE',2.6,.36,'#d8ceb4','#3a2a1a',11);s.position.set(26.5,top-.38,8.03);WORLD.add(s)}
  // ---- the churches of the borgo: a bell tower and a tiled roof each
  for(const [x0,y0,x1,y1,tx,ty]of[[23,17,25,19,24.7,17.3],[9,23,12,25,9.3,23.3],[27,28,28,29,27.5,28.5]]){const cx=(x0+x1)/2,cz=(y0+y1)/2,h=4.4;
    put(box(x1-x0+.1,.14,y1-y0+.1,tile,cx,h+.05,cz));put(box(.8,2.2,.8,st,tx,h+1.1,ty));for(const d of[-.41,.41]){put(box(.3,.55,.03,dark,tx,h+1.6,ty+d));put(box(.03,.55,.3,dark,tx+d,h+1.6,ty))}
    const tetto=cyl(0,.66,.7,tile,tx,h+2.55,ty,4);tetto.rotation.y=Math.PI/4;put(tetto);put(box(.05,.5,.05,iron,tx,h+3.15,ty));put(box(.26,.05,.05,iron,tx,h+3.2,ty))}
  list=citta;
  // ---- the cathedral in Piazza Pepe: a portico of columns under a pediment
  {const X=36.5,Z=46,h=4.4;put(box(5.1,.14,2.1,chiaro,X,h+.05,45));for(let i=0;i<6;i++){const x=34.3+i*.88;put(cyl(.13,.15,2.9,white,x,1.45,Z+.12,12));put(box(.36,.14,.36,chiaro,x,2.95,Z+.12))}
    put(box(5.1,.34,.6,chiaro,X,3.2,Z+.1));const f=new THREE.Shape();f.moveTo(-2.55,0);f.lineTo(2.55,0);f.lineTo(0,1.1);f.lineTo(-2.55,0);const p=new THREE.Mesh(new THREE.ExtrudeGeometry(f,{depth:.3,bevelEnabled:false}),chiaro);p.position.set(X,3.36,Z);put(p)}
  // ---- the Prefettura and the station with their names
  for(const [x0,y0,x1,y1,h,nome]of[[21,45,25,48,2.8,'PREFETTURA'],[45,57,50,59,2.4,'STAZIONE']]){const cx=(x0+x1)/2,cz=(y0+y1)/2,w=x1-x0,d=y1-y0;
    put(box(w-.04,h,d-.04,std(0xc8947a,.85),cx,h/2,cz));put(box(w+.14,.18,d+.14,chiaro,cx,h,cz));for(let x=x0+.5;x<x1;x+=1)for(const [y,a]of[[.62,.9],[1.85,.6]]){put(box(.4,a,.02,dark,x,y,y0+.01));put(box(.48,.07,.07,chiaro,x,y+a/2+.05,y0))}
    const s=piano(nome,2.4,.34,'#f4f0e4','#1a3a6a',13);s.rotation.y=Math.PI;s.position.set(cx,h-.34,y0-.02);WORLD.add(s)}
  // ---- the rails behind the station
  for(const z of[59.3,59.7])put(box(7,.03,.05,iron,47.5,.02,z));
  for(const l of[colle,citta])for(const m of mergeByMat(l))WORLD.add(m);
  // ---- the three misteri going up and down the straight streets
  const misteri=MISTERI=[[5,42.5,52,.55],[52,52.5,5,.5],[30,42.5,5,.45]].map(([x,z,fino,v],k)=>{const g=mistero(k);g.position.set(x,0,z);WORLD.add(g);return{g,x,z,da:x,a:fino,v,dir:Math.sign(fino-x),volo:g.userData.volo}});
  // ---- the open door of the castle: glow, arrow and sign
  const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(26.5,1,8.2);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cono=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cono.rotation.x=Math.PI;ar.add(cono,box(.15,.4,.15,gm,0,.4,0));ar.position.set(26.5,2,8.7);
  const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(26.5,3,8.7);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);
  FX={door:F,misteri,t:null};
  panni(.3,733)}

// run once, in the order listed in main.js
export function avvia(){
CGLB.cb=['zampognaro','nonna','smarrito','impiegato','mucca','prova'];
{const W=MODELS.w,uomo=(n,h)=>()=>fromGLB(n,W,h,true);Object.assign(MODELS,{zm:uomo('zampognaro',1.14),nn:uomo('nonna',.96),sm:uomo('smarrito',1.06),im:uomo('impiegato',1.04)})}
const C=CITIES.cb;C.vl=GRIDA;C.mkShot=mkShot;C.mkBolt=mkBolt;
// ---- props: the trees of Villa de Capoa, the fountain, a market stall
Object.assign(PROPS,{
  cbalbero(){const g=new THREE.Group(),tr=std(0x6a4a2a,.95),a=std(0x3a6a2a,.95),b=std(0x4a7a30,.95);g.add(cyl(.08,.11,1.1,tr,0,.55,0,9));for(const [x,y,z,r,m]of[[0,1.6,0,.55,a],[.28,1.35,.1,.34,b],[-.25,1.4,-.15,.36,b],[.02,2.05,-.02,.36,a]])g.add(sph(r,m,x,y,z));return bake(g)},
  cbfontana(){const g=new THREE.Group(),st=std(0xc8bca0,.85),w=std(0x4aa8d8,.15,.1,glow(0x0a4a70,.5));g.add(cyl(.6,.64,.3,st,0,.15,0,24),cyl(.52,.52,.02,w,0,.3,0,24),cyl(.11,.15,.6,st,0,.6,0,10),cyl(.3,.14,.12,st,0,.95,0,18),sph(.09,st,0,1.1,0));return bake(g)},
  cbbanco(){const g=new THREE.Group(),wood=std(0x8a5a2a,.8),red=std(0x1a5a2a,.7),wh=std(0xf4ecd8,.8),cc=std(0xe8b850,.5);g.add(box(.6,.05,.4,wood,0,.42,0));for(const x of[-.26,.26])for(const z of[-.16,.16])g.add(cyl(.018,.018,.42,wood,x,.21,z,6));
    for(const x of[-.28,.28])g.add(cyl(.012,.012,.62,wood,x,.75,-.17,6));g.add(box(.62,.02,.02,wood,0,1.02,-.17));for(let i=0;i<4;i++){const x=-.21+i*.14,a=sph(.05,cc,x,.86,-.17);a.scale.y=1.2;g.add(a,sph(.025,cc,x,.935,-.17),cyl(.004,.004,.07,wood,x,.985,-.17,4))}
    for(let i=0;i<6;i++)g.add(box(.11,.02,.46,i%2?red:wh,-.275+i*.11,1.1,0));return g}});
Object.assign(WAKE,{zm:()=>{snd(196,.6,'sawtooth',.06,6);snd(392,.6,'sawtooth',.03,-4);grido('zm',.6)},nn:()=>{snd(700,.15,'triangle',.07,-200);grido('nn')},sm:()=>{snd(1300,.12,'sine',.07,300);grido('sm')},im:()=>{noise(.08,.2,600,100);grido('im')}});
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='cb'){const q=C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q,'za')}}}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='cb'||it.k==='q')return mi(it);it.m=(CIBI[it.k]||caciocavallo)();it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0xffd060:0xff90a0,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
C.pickUp=function(it){if(it.k!=='r'||P.hp>=100)return false;P.hp=100;it.got=true;stato.say(C.txt.full,2);[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
{const tm=stato.tryMove;stato.tryMove=function(o,dx,dy,r,fly){if(o===P&&stato.C.id==='cb')[dx,dy]=scansaPortatori(o,dx,dy);return tm(o,dx,dy,r,fly)}}
C.onNew=function(){P.pieno=0;P.slow=1;avviaMandrie()};
C.onUpdate=function(dt){
  muoviMandrie(dt);
  P.pieno=Math.max(0,(P.pieno||0)-dt);P.slow=P.pieno?.6:1;
  for(const f of foes){if(f.dead||f.stordito>0)continue;
    // a blow has just landed: the cooldown jumped up
    const colpito=f.cd>(f.prima??f.cd)+.3&&Math.hypot(f.x-P.x,f.y-P.y)<1;f.prima=f.cd;if(!colpito)continue;
    if(f.k==='nn'){P.pieno=2.5;stato.say('La nonna ti ha ingozzato: sei pieno e cammini piano',2);snd(160,.3,'sine',.14,-60)}}
  // no jumping through the platform from underneath
  if(MISTERI.some(m=>Math.abs(P.x-m.x)<.6&&Math.abs(P.y-m.z)<.6))P.jz=Math.min(P.jz||0,.08);
  for(const b of stato.bolts)if(!b.kind){b.kind=b.by==='im'?'t':'n';if(b.kind==='n')snd(330+Math.random()*200,.35,'sawtooth',.04,4)}};
C.onRender=function(t){if(!FX)return;
  const dt=FX.t===null?0:Math.min(.05,t-FX.t);FX.t=t;
  for(const m of FX.misteri){const play=stato.state==='play';
    if(play&&Math.hypot(P.x-m.x,P.y-m.z)>1.9){m.x+=m.dir*m.v*dt;if((m.x-m.a)*m.dir>0){[m.da,m.a]=[m.a,m.da];m.dir=-m.dir}}
    m.g.position.set(m.x,Math.abs(Math.sin(t*3+m.v*9))*.04,m.z);m.g.rotation.y=m.dir>0?0:Math.PI;m.volo.position.y=Math.sin(t*1.7+m.v*20)*.09;m.volo.rotation.x=Math.sin(t*1.2+m.v*11)*.05}
  const D=FX.door;D.visible=stato.doorOpen;if(stato.doorOpen){D.userData.ar.position.y=2+Math.sin(t*4)*.18;D.userData.ar.rotation.y=t*2;D.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}
  const K=stato.ENTS.userData.bolts;stato.bolts.forEach((s,i)=>{const u=K[i]&&K[i].userData;if(!u||!u.n)return;u.n.visible=s.kind!=='t';u.t.visible=s.kind==='t'});
  // stunned by the bells: little stars round the head
  for(const f of foes)if(!f.dead&&f.stordito>0&&Math.random()<.25){const a=t*6+f.ph;burst(f.x+Math.cos(a)*.22,f.y+Math.sin(a)*.22,f.z+f.hs+.1,1,[0xff60e0ff,0xffffffff],.15,.35,0)}
  disegnaMandrie(t)};
}

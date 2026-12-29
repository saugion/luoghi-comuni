import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, snd, noise, updHud} from '../../motore/04-stato-audio-input.js';
import {WORLD, LBL, box, cyl, sph, mergeByMat, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {panni} from '../../motore/09-architetture.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {quota} from '../../motore/28-rilievo.js';
import {avviaSciatori, muoviSciatori, disegnaSciatori} from './04-sciatori.js';
import {stendiGhiaccio, disegnaGhiaccio, scivola} from './05-ghiaccio.js';

const glow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});
const luce=(c,r=.55,k=.22)=>std(c,r,0,glow(c,k));

// ---- food: spätzle, strudel, vin brulé, the pan of spätzle with speck; the tray of canederli
function spatzle(g,n,y,raggio){const p=luce(0xe8c050),v=luce(0x6a9a2a);for(let i=0;i<n;i++){const a=i*2.4,d=.02+(i%6)*raggio,s=sph(.022,i%4?p:v,Math.cos(a)*d,y+(i%3)*.014,Math.sin(a)*d);s.scale.set(2.1,.7,.8);s.rotation.y=i*1.7;g.add(s)}}
function piatto(){const g=new THREE.Group();g.add(cyl(.23,.19,.04,std(0xf4f0e4,.5),0,.025,0,22));spatzle(g,26,.058,.026);return bake(g)}
function strudel(){const g=new THREE.Group(),crosta=luce(0xc07a24,.6,.18),mela=luce(0xe8b860),zucchero=std(0xffffff,.9);g.add(box(.44,.025,.24,std(0x9a6a3a,.7),0,.015,0));
  const r=cyl(.07,.07,.3,crosta,-.03,.095,0,16);r.rotation.z=Math.PI/2;r.scale.set(1,1,1.2);const t=cyl(.055,.055,.012,mela,.125,.095,0,16);t.rotation.z=Math.PI/2;g.add(r,t);
  for(const x of[-.12,-.05,.02,.08]){const s=box(.014,.012,.13,luce(0x8a4a14),x,.165,0);s.rotation.y=.4;g.add(s)}for(let i=0;i<14;i++)g.add(sph(.006,zucchero,-.16+i*.02,.17,((i*7)%5-2)*.02));return bake(g)}
function brule(){const g=new THREE.Group(),tazza=std(0xf4f0e8,.4),vino=luce(0x8a1a2a,.3,.4);g.add(cyl(.085,.07,.19,tazza,0,.1,0,20),cyl(.07,.07,.01,vino,0,.197,0,20),cyl(.089,.087,.04,luce(0xc81a20),0,.11,0,20));
  const m=new THREE.Mesh(new THREE.TorusGeometry(.05,.014,8,18,Math.PI),tazza);m.position.set(.082,.1,0);m.rotation.z=-Math.PI/2;g.add(m);const c=cyl(.008,.008,.16,luce(0x8a4a1a),-.03,.24,0,6);c.rotation.z=.35;g.add(c,sph(.02,luce(0xe88a14),.03,.2,.02));return bake(g)}
function padella(){const g=new THREE.Group(),ferro=std(0x26262a,.45,.7);g.add(cyl(.27,.22,.05,ferro,0,.03,0,26),box(.22,.022,.05,ferro,.36,.05,0));spatzle(g,44,.066,.034);
  const speckino=luce(0x9a2418);for(let i=0;i<10;i++){const a=i*1.9,d=.05+(i%3)*.05,c=box(.035,.022,.028,speckino,Math.cos(a)*d,.11,Math.sin(a)*d);c.rotation.y=i;g.add(c)}return bake(g)}
function canederlo(m,x,y,z,r){const g=new THREE.Group(),speckino=luce(0x8a2a18),erba=luce(0x2a7a2a);g.add(sph(r,m,0,0,0));
  for(let i=0;i<9;i++){const a=i*2.4,b=(i%3-1)*.8,c=box(r*.28,r*.28,r*.28,i%3?speckino:erba,Math.cos(a)*Math.cos(b)*r,Math.sin(b)*r,Math.sin(a)*Math.cos(b)*r);c.rotation.set(a,b,0);g.add(c)}g.position.set(x,y,z);return g}
function vassoio(){const g=new THREE.Group(),legno=luce(0x8a5a2a,.7,.12),p=luce(0xd8b87a);g.add(box(.36,.03,.28,legno,0,.02,0));
  for(const [x,y,z]of[[-.1,.095,-.06],[.02,.095,-.07],[.13,.095,-.03],[-.07,.095,.06],[.07,.095,.07],[0,.19,0]])g.add(canederlo(p,x,y,z,.062));return bake(g)}
const CIBI={a:vassoio,f:strudel,s:brule,r:padella};

// ---- what flies from you (canederli) and at you (apples)
const mkShot=()=>{const g=new THREE.Group();g.add(canederlo(std(0xd8b87a,.6,0,glow(0x5a4008,.7)),0,0,0,.09),glowS(0xffd890,.28));return g};
const mkBolt=()=>{const g=new THREE.Group(),r=std(0xd01810,.25,.1,glow(0x6a0804,.8)),a=sph(.085,r,0,0,0);a.scale.set(1,.92,1);
  const foglia=sph(.035,std(0x3a9a20,.6),.035,.11,0);foglia.scale.set(1.5,.35,.8);g.add(a,cyl(.008,.008,.07,std(0x5a3414,.9),0,.105,0,6),foglia,glowS(0xff5030,.35));return g};

// ---- the voices
const GRIDA={tl:['Qui non siamo in Italia!','Viva l’Austria!','Noi non siamo italiani!','Si dice Bozen!','Però l’autonomia ce la teniamo!'],
  di:['Si dice Bozen, tesoro!','Prima il canederlo, poi si parla!','Viva l’Austria, e pulisciti le scarpe!','A casa mia si parla tedesco!'],
  co:['Fuori dal mio meleto!','Le mele sono contate!','Qui si lavora, mica come giù!','Nix capire italiano!']};
const grido=(k,quando=1)=>{if(Math.random()>quando)return;const q=frase(GRIDA[k]);talk(q);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

const piano=(testo,w,h,sfondo,colore,corpo)=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:LBL(testo,128,Math.round(128*h/w),sfondo,colore,corpo),emissive:0x302418}));

// the glazed tiles of the cathedral roof, in diamonds
function rombi(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#2a7a3a';g.fillRect(0,0,128,128);
  for(let y=0;y<9;y++)for(let x=0;x<9;x++){g.fillStyle=['#e8b820','#b82418','#f0e8d0','#2a7a3a'][(x+y*2)%4];g.beginPath();g.moveTo(x*16,y*16-8);g.lineTo(x*16+8,y*16);g.lineTo(x*16,y*16+8);g.lineTo(x*16-8,y*16);g.fill()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}

// ---- the landmarks
let FX=null;

// a gabled roof, ridge along x
function tetto(m,w,h,d,x,y,z){const s=new THREE.Shape();s.moveTo(-d/2,0);s.lineTo(d/2,0);s.lineTo(0,h);s.lineTo(-d/2,0);
  const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);g.rotateY(Math.PI/2);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);return o}

// snow where the ground climbs, one small sheet for each cell of street
function neve(){const celle=[];for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if('.qp'.includes(stato.map[y][x])&&quota(x+.5,y+.5)>.3)celle.push([x,y]);
  const g=new THREE.PlaneGeometry(1,1,4,4);g.rotateX(-Math.PI/2);const m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0xf4f8ff,roughness:.85,transparent:true,opacity:.86,depthWrite:false}),celle.length),M=new THREE.Matrix4();
  celle.forEach(([x,y],i)=>m.setMatrixAt(i,M.makeTranslation(x+.5,.03,y+.5)));m.receiveShadow=true;WORLD.add(m)}

export function buildBolzano3d(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const porfido=std(0xa86a54,.95),arenaria=std(0xd8a868,.85),chiaro=std(0xe8dcc0,.85),dark=std(0x1c1814,.95),tile=std(0xa8341e,.75),ferro=std(0x2a2a30,.5,.6),bianco=std(0xf4f6fa,.8),verde=std(0x2a6a3a,.7);
  // ---- Castel Roncolo: the walls on their porphyry rock, three towers with red roofs
  {for(let i=0;i<16;i++){const x=22.4+i*.9;put(box(.5,.4,.22,porfido,x,2.8,6.95))}
    for(const [x,w,h,d]of[[24,2.6,4.2,3],[29.5,4.4,3.6,3.4],[34.6,2.6,4.6,2.8]]){put(box(w,h-2.4,d,porfido,x,2.4+(h-2.4)/2,4));put(tetto(tile,w+.3,1.2,d+.3,x,h,4));put(box(w+.34,.08,.3,bianco,x,h+1.18,4));
      for(let k=0;k<3;k++)put(box(.22,.5,.04,dark,x-w/2+.5+k*(w-1)/2,h-.6,4+d/2+.01))}
    const s=piano('CASTEL RONCOLO',2.8,.4,'#e8dcc0','#4a1a10',13);s.position.set(29.5,3.85,7.03);WORLD.add(s)}
  // ---- the Duomo: coloured tiles on the roof and the tall pierced spire by the square
  {const X=31,Z=42,h=4.4,mat=new THREE.MeshLambertMaterial({map:rombi()});mat.map.repeat.set(1.6,1.6);
    WORLD.add(tetto(mat,6,2,4.1,X,h,Z));
    put(box(1.3,3.4,1.3,arenaria,33.2,h+1.7,40.8));for(const d of[-.66,.66]){put(box(.4,.9,.03,dark,33.2,h+2.4,40.8+d));put(box(.03,.9,.4,dark,33.2+d,h+2.4,40.8))}
    put(box(1.5,.16,1.5,chiaro,33.2,h+3.45,40.8));const punta=cyl(0,.72,3.2,arenaria,33.2,h+5.1,40.8,8);put(punta);for(let k=0;k<5;k++)put(cyl(.62-k*.11,.64-k*.11,.07,chiaro,33.2,h+3.9+k*.55,40.8,8));
    put(box(.05,.5,.05,ferro,33.2,h+6.9,40.8));put(box(.28,.05,.05,ferro,33.2,h+6.95,40.8))}
  // ---- the Domenicani, the station and the cable car station
  put(tetto(tile,3.1,1.1,2.2,22,4.4,37.5));
  for(const [x0,y0,x1,y1,h,nome]of[[49,49,54,51,2.8,'BOLZANO · BOZEN'],[51,29,54,32,2.6,'FUNIVIA DEL RENON']]){const cx=(x0+x1)/2,cz=(y0+y1)/2;
    put(tetto(tile,x1-x0+.2,.8,y1-y0+.2,cx,4.4,cz));const s=piano(nome,2.6,.36,'#f4f0e4','#1a3a6a',11);s.position.set(cx,h,y0-.02);s.rotation.y=Math.PI;WORLD.add(s)}
  // ---- the rails south-east of the station
  // (in short pieces, so that they follow the slope under them)
  for(const z of[53.1,53.5])for(let x=50.25;x<55;x+=.5)put(box(.5,.03,.05,ferro,x,.02,z));
  // ---- the cable up to the Renon
  for(const [x,h]of[[54,5],[60,9]]){put(box(.2,h,.2,ferro,x,h/2,30));put(box(.2,.14,1.6,ferro,x,h,30))}
  for(const z of[29.4,30.6]){const c=box(10.4,.025,.025,ferro,57,7,z);c.rotation.z=Math.atan2(4,6);put(c)}
  for(const m of mergeByMat(list))WORLD.add(m);
  const cabine=[29.4,30.6].map((z,k)=>{const g=new THREE.Group(),rosso=std(0xc81a20,.4,.2,glow(0x3a0404)),vetro=std(0x8ac8e8,.1,.4);g.add(box(.05,.4,.05,ferro,0,-.2,0),box(.8,.55,.55,rosso,0,-.66,0),box(.82,.22,.57,vetro,0,-.58,0),box(.84,.06,.6,bianco,0,-.36,0));const b=bake(g);b.position.z=z;WORLD.add(b);return{g:b,fase:k*.5}});
  neve();
  // ---- the open door of the castle: glow, arrow and sign
  const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(29.5,1,7.2);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cono=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cono.rotation.x=Math.PI;ar.add(cono,box(.15,.4,.15,gm,0,.4,0));ar.position.set(29.5,2,7.7);
  const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(29.5,3,7.7);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);
  FX={door:F,cabine};
  panni(.15,411)}

// run once, in the order listed in main.js
export function avvia(){
CGLB.bz=['tirolese','dirndl','contadino','sciatore','tubista','speck'];
{const W=MODELS.w,uomo=(n,h)=>()=>fromGLB(n,W,h,true);Object.assign(MODELS,{tl:uomo('tirolese',1.1),di:uomo('dirndl',1.26),co:uomo('contadino',1.22)})}
const C=CITIES.bz;C.vl=GRIDA;C.mkShot=mkShot;C.mkBolt=mkBolt;
// ---- props: firs under the snow, the Neptune of Piazza Erbe, Walther on his pedestal, the market stalls
Object.assign(PROPS,{
  bzabete(){const g=new THREE.Group(),a=std(0x1e4a30,.95),n=std(0xf4f8ff,.85);g.add(cyl(.08,.11,.5,std(0x5a3a22,.95),0,.25,0,8));
    for(const [r,y]of[[.55,.75],[.42,1.25],[.3,1.72]]){g.add(cyl(.02,r,.7,a,0,y,0,11),cyl(.01,r*.45,.26,n,0,y+.24,0,11))}return bake(g)},
  bzfontana(){const g=new THREE.Group(),st=std(0xc89878,.85),br=std(0x3a6a5a,.4,.7),w=std(0x4aa8d8,.15,.1,glow(0x0a4a70,.5));g.add(cyl(.55,.6,.32,st,0,.16,0,8),cyl(.47,.47,.02,w,0,.33,0,8),cyl(.09,.13,.7,st,0,.68,0,10),
    cyl(.05,.08,.34,br,0,1.2,0,8),sph(.065,br,0,1.43,0),cyl(.012,.012,.6,br,.13,1.3,0,6),box(.02,.02,.16,br,.13,1.6,0));for(const z of[-.07,0,.07])g.add(cyl(.004,.012,.1,br,.13,1.65,z,6));return bake(g)},
  bzstatua(){const g=new THREE.Group(),m=std(0xf4f2ec,.5),p=std(0xd8d0c4,.8);g.add(box(1,.24,1,p,0,.12,0),box(.62,.9,.62,m,0,.7,0),box(.76,.14,.76,p,0,1.22,0),cyl(.14,.27,.62,m,0,1.6,0,14),cyl(.11,.14,.26,m,0,2.02,0,12),sph(.11,m,0,2.28,0),sph(.115,p,-.03,2.3,0));
    for(const s of[-1,1]){const l=sph(.1,m,s*.42,.4,0);l.scale.set(1,1.5,1);g.add(l)}return bake(g)},
  bzbanco(){const g=new THREE.Group(),legno=std(0x8a5a2a,.8),rosso=std(0xb81a1a,.7),wh=std(0xf4ecd8,.8),mela=std(0xd01810,.35),giallo=std(0xd8b020,.4);g.add(box(.62,.05,.42,legno,0,.42,0));
    for(const x of[-.27,.27])for(const z of[-.17,.17])g.add(cyl(.018,.018,.42,legno,x,.21,z,6));for(const x of[-.29,.29])g.add(cyl(.012,.012,.62,legno,x,.75,-.18,6));
    for(let i=0;i<12;i++)g.add(sph(.045,i%5?mela:giallo,-.22+(i%6)*.09,.485+(i>5?.02:0),-.09+(i/6|0)*.15));for(let i=0;i<6;i++)g.add(box(.11,.02,.48,i%2?rosso:wh,-.275+i*.11,1.08,0));return bake(g)}});
Object.assign(WAKE,{tl:()=>{snd(392,.14,'triangle',.07,200);snd(523,.2,'triangle',.06,-100,.14);grido('tl')},di:()=>{snd(660,.18,'triangle',.07,220);grido('di')},co:()=>{noise(.1,.2,500,90);grido('co',.8)}});
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='bz'){const q=C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q)}}}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='bz'||it.k==='q')return mi(it);it.m=(CIBI[it.k]||piatto)();it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0xffd060:0xff90a0,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
C.pickUp=function(it){if(it.k!=='r'||P.hp>=100)return false;P.hp=100;it.got=true;stato.say(C.txt.full,2);[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
C.onNew=function(){avviaSciatori();stendiGhiaccio()};
// the ice first: it answers to the steps just taken, not to the knock of a skier
C.onUpdate=function(dt){scivola(dt);muoviSciatori(dt)};
C.onRender=function(t){if(!FX)return;
  // two cabins that pass each other on the way up to the Renon
  for(const c of FX.cabine){const u=Math.abs((t*.045+c.fase)%2-1),x=54+u*6;c.g.position.x=x;c.g.position.y=5+u*4}
  const D=FX.door;D.visible=stato.doorOpen;if(stato.doorOpen){D.userData.ar.position.y=2+Math.sin(t*4)*.18;D.userData.ar.rotation.y=t*2;D.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}
  disegnaGhiaccio();disegnaSciatori()};
}

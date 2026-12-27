import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {$} from '../../motore/00-base.js';
import {ST, CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, foes, isSolid, cell, snd, noise, updHud} from '../../motore/04-stato-audio-input.js';
import {los, burst, COLS, killFoe} from '../../motore/05-logica.js';
import {WORLD, SCN, T3, LBL, geo, box, cyl, sph, mergeByMat, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std, mesh, sphG} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {panni} from '../../motore/09-architetture.js';
import {FREEC} from '../../motore/13-casualita.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {quota} from '../../motore/28-rilievo.js';
import {appoggia} from '../../motore/29-case.js';
import {GEWATER} from './01-dati.js';

const glow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});

// ---- food: focaccia, farinata, pansoti, trofie al pesto; pesto jars, the mortar, the pestle and a cappuccino
function geFocaccia(){const g=new THREE.Group(),d=std(0xd89c30,.6,0,glow(0x3a1e04)),t=std(0xf0c060,.5,0,glow(0x3a2808)),h=std(0xa86a18,.6);
  g.add(box(.36,.05,.26,d,0,.035,0),box(.32,.012,.22,t,0,.066,0));for(let i=0;i<12;i++)g.add(sph(.014,h,-.12+(i%4)*.08,.072,-.07+(i/4|0)*.07));return bake(g)}
function geFarinata(){const g=new THREE.Group(),pan=std(0xb8603a,.35,.6),f=std(0xf4c43a,.5,0,glow(0x4a3000)),b=std(0xb8781a,.7);
  g.add(cyl(.24,.22,.035,pan,0,.025,0,24),cyl(.22,.22,.012,f,0,.048,0,24));for(let i=0;i<9;i++){const a=i*2.4,r=.04+(i%3)*.06,s=sph(.03,b,Math.cos(a)*r,.052,Math.sin(a)*r);s.scale.y=.2;g.add(s)}return bake(g)}
function gePansoti(){const g=new THREE.Group(),p=std(0xf4f0e4,.5),pa=std(0xf0d890,.6,0,glow(0x3a2a08)),sa=std(0xc8a880,.5);g.add(cyl(.23,.2,.03,p,0,.018,0,22),cyl(.19,.19,.008,sa,0,.036,0,22));
  for(let i=0;i<7;i++){const a=i*2.4,r=i?.11:0,s=sph(.055,pa,Math.cos(a)*r,.06,Math.sin(a)*r);s.scale.set(1.2,.5,.8);s.rotation.y=a;g.add(s)}return bake(g)}
function geTrofie(){const g=new THREE.Group(),p=std(0xf4f0e4,.5),gr=std(0x5aa82a,.45,0,glow(0x1a4a08,.6));g.add(cyl(.25,.21,.05,p,0,.03,0,22));
  for(let i=0;i<20;i++){const a=i*2.4,r=.02+(i%5)*.038,c=cyl(.016,.008,.09,gr,Math.cos(a)*r,.075+(i%3)*.012,Math.sin(a)*r,7);c.rotation.set(1.3,a,.4);g.add(c)}g.add(glowS(0x8aff4a,.7));g.children[g.children.length-1].position.y=.16;return g}
function geVasetto(){const g=new THREE.Group(),gr=std(0x3a8a1a,.15,.1,glow(0x123a04,.8)),lid=std(0xe8b840,.3,.8),lab=std(0xf4f0e0,.6);g.add(cyl(.085,.085,.17,gr,0,.095,0,18),cyl(.088,.088,.035,lid,0,.2,0,18),cyl(.087,.087,.07,lab,0,.09,0,18));return bake(g)}
function geMortaio(){const g=new THREE.Group(),m=std(0xe8e4da,.35),gr=std(0x4a9a24,.5,0,glow(0x123a04)),w=std(0xc89048,.6);g.add(cyl(.17,.11,.15,m,0,.085,0,20),cyl(.15,.15,.012,gr,0,.162,0,20));
  const p=cyl(.03,.045,.26,w,.06,.24,0,10);p.rotation.z=-.6;g.add(p,glowS(0x8aff4a,.8));g.children[g.children.length-1].position.y=.2;return g}
function gePestello(){const g=new THREE.Group(),w=std(0xd8a058,.55,0,glow(0x4a2a08,.6)),a=cyl(.035,.035,.3,w,0,0,0,10);a.rotation.z=Math.PI/2;g.add(a,sph(.07,w,.17,0,0),sph(.045,w,-.16,0,0));return g}
function geMazzaPick(){const g=new THREE.Group(),p=gePestello();p.position.y=.18;p.rotation.z=.7;g.add(p,glowS(0xffc040,.8));g.children[1].position.y=.18;return g}
function geCappuccino(){const g=new THREE.Group(),c=std(0xf8f8f4,.3),f=std(0xc89868,.6),fo=std(0xd89c30,.6);g.add(cyl(.14,.14,.015,c,0,.01,0,20),cyl(.095,.065,.11,c,0,.072,0,18),cyl(.088,.088,.008,f,0,.128,0,18));
  const h=mesh(geo('gehdl',()=>new THREE.TorusGeometry(.038,.01,8,16)),c,.11,.075,0);const s=box(.04,.12,.012,fo,-.02,.17,0);s.rotation.z=.4;g.add(h,s,glowS(0xfff0c0,.6));g.children[g.children.length-1].position.y=.2;return g}
export const mkGeItem=k=>k==='a'?geVasetto():k==='f'?geFarinata():k==='s'?gePansoti():k==='r'?geTrofie():k==='o'?geMortaio():k==='x'?geMazzaPick():k==='c'?geCappuccino():geFocaccia();

// ---- what flies from you (pesto or trofie) and at you (a bucket of water, a crate, a sack of coffee)
const mkPestoShot=()=>{const g=new THREE.Group(),gr=std(0x5ab82a,.3,0,glow(0x2a7a08,.8)),pa=std(0xf0d890,.6,0,glow(0x6a4a08,.6));
  const p=new THREE.Group();p.add(sph(.085,gr,0,0,0),sph(.045,gr,.07,.04,0),sph(.04,gr,-.06,-.05,.03),glowS(0x8aff4a,.34));
  const t=new THREE.Group();for(let i=0;i<3;i++){const c=cyl(.02,.008,.11,pa,(i-1)*.04,(i%2)*.04,0,7);c.rotation.set(i,.5,1+i);t.add(c)}t.add(glowS(0x8aff4a,.25));g.add(p,t);g.userData={p,t};return g};
const mkGeBolt=()=>{const g=new THREE.Group(),wa=new THREE.MeshStandardMaterial({color:0x5ab0e8,roughness:.1,emissive:0x0a3a6a,transparent:true,opacity:.85}),wd=std(0xb07a38,.7,0,glow(0x3a1a04,.6)),dk=std(0x6a4418,.8),ju=std(0xb89058,.95,0,glow(0x2a1a06,.6));
  const w=new THREE.Group();w.add(sph(.11,wa,0,0,0),sph(.07,wa,.1,.08,.04),sph(.055,wa,-.08,.11,-.05),sph(.04,wa,.02,.18,.02),glowS(0x6ac0ff,.4));
  const c=new THREE.Group();c.add(box(.18,.18,.18,wd,0,0,0),box(.19,.03,.19,dk,0,.05,0),box(.19,.03,.19,dk,0,-.05,0),glowS(0xffa040,.3));
  const s=new THREE.Group();const b=sph(.11,ju,0,0,0);b.scale.set(1,1.3,.9);s.add(b,sph(.035,dk,0,.15,0),glowS(0xffa040,.3));g.add(w,c,s);g.userData={w,c,s};return g};

// ---- the voices
const GESAY={ve:['Belin, che casino!','Silenzio, che c’è gente che dorme!','Ai miei tempi si mugugnava meglio!','Tieni, rinfrescati!'],
  fo:['Ketchup?! Vieni qui!','Nella focaccia il ketchup? Mai!','Ti do la pala in testa!','La focaccia si intinge nel cappuccino!'],
  br:['Che non si sa mai!','Questi li metto da parte','Chi offre? Silenzio','Costa troppo, belin!',
    'Belin, me li tengo io che è più sicuro','Sprecone! Sparare costa!','Te li rendo a Pasqua. Forse']};
const geCry=(k,p=1)=>{if(Math.random()>p)return;const q=frase(GESAY[k]);talk(q,k);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

let GEST={};

// ---- the window the old lady leans from
function geFinestra(){const g=new THREE.Group(),frame=std(0xf4ead0,.8),dark=std(0x1a1410,.95),sh=std(0x2f6a48,.7),stone=std(0xd8d0c0,.7),pot=std(0xb8602a,.8),leaf=std(0x4a8a3a,.8);
  // local x points out of the wall
  g.add(box(.02,.78,.56,dark,.012,1.44,0),box(.04,.07,.7,frame,.02,1.87,0),box(.04,.8,.05,frame,.02,1.44,.3),box(.04,.8,.05,frame,.02,1.44,-.3),box(.22,.08,.74,stone,.11,1.02,0),box(.1,.12,.66,stone,.05,.93,0));
  for(const s of[-1,1]){const p=box(.03,.76,.24,sh,.055,1.45,s*.45);p.rotation.y=s*.25;g.add(p);for(let i=0;i<6;i++){const l=box(.012,.025,.22,dark,.075,1.16+i*.11,s*.45);l.rotation.y=s*.25;g.add(l)}}
  g.add(cyl(.05,.035,.08,pot,.14,1.1,.29,8),sph(.06,leaf,.14,1.18,.29));bake(g);g.position.y=-.18;const w=new THREE.Group();w.add(g);return w}

// ---- props
const gePlane=(name,label,w,h,bg,fg,fs)=>new THREE.Mesh(geo(name,()=>new THREE.PlaneGeometry(w,h)),new THREE.MeshLambertMaterial({map:LBL(label,128,Math.round(128*h/w),bg,fg,fs),emissive:0x302418}));

// ---- the landmarks
let GEFX=null;

export function buildGenova3d(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const st=std(0xeae4d4,.82),st2=std(0xc8c0ae,.9),slate=std(0x4a4c56,.8),dark=std(0x1c222a,.9),white=std(0xf6f6f2,.6),red=std(0xc81a20,.7),ochre=std(0xe0a848,.8),brick=std(0xc2523a,.8),wood=std(0x4a2e18,.8),copper=std(0x6a9a8a,.5,.5),bronze=std(0x4a6a58,.4,.7),gold=std(0xf0c040,.25,1,{emissive:0x403000}),sand=std(0xd8c490,.98),water=std(0x4aa8d8,.15,.1,glow(0x0a4a70,.5));
  const arch=(x,y,z,w,h,m=dark)=>{put(box(.05,h,w,m,x,y,z));const c=cyl(w/2,w/2,.05,m,x,y+h/2,z,18);c.rotation.z=Math.PI/2;put(c)};
  // a flag of Saint George on a wall that faces east (x) 
  const croce=(x,y,z,w,h)=>{put(box(.04,h,w,white,x,y,z));put(box(.05,h,w*.18,red,x+.005,y,z));put(box(.05,h*.2,w,red,x+.012,y,z))};
  const gable=(x,y,z,w,h,m,d=.3)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.lineTo(-w/2,0);const p=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),m);p.rotation.y=Math.PI/2;p.position.set(x,y,z);put(p)};
  // ---- the Lanterna: two square stages on its bastion, the cross of the city, the light on top
  {const X=5,Z=49;put(box(4.04,.14,4.04,st,X,2.44,Z));
    put(box(2.5,5.6,2.5,st,X,2.4+2.8,Z));put(box(2.8,.28,2.8,st2,X,8.1,Z));
    for(const [a,b]of[[-1,-1],[1,-1],[-1,1],[1,1]])put(box(.2,.45,.2,st2,X+a*1.28,8.45,Z+b*1.28));
    put(box(1.9,4.6,1.9,st,X,8.24+2.3,Z));put(box(2.2,.26,2.2,st2,X,12.95,Z));
    croce(X+1.27,5.6,Z,1.4,1.7);for(const y of[3.6,7.3])put(box(.03,.32,.16,dark,X+1.26,y,Z-.8));for(const y of[9.6,11.6])put(box(.03,.34,.16,dark,X+.96,y,Z));
    put(cyl(.7,.75,.2,slate,X,13.2,Z,12));const lamp=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.8,12),new THREE.MeshBasicMaterial({color:0xfff2a0}));lamp.position.set(X,13.7,Z);WORLD.add(lamp);
    for(let i=0;i<8;i++){const a=i/8*6.283;put(box(.05,.82,.05,dark,X+Math.cos(a)*.57,13.7,Z+Math.sin(a)*.57))}
    const d=mesh(sphG(.66,14,8),copper,X,14.1,Z);d.scale.y=.6;put(d);put(cyl(.02,.02,.8,dark,X,14.8,Z,6));
    const s=gePlane('gelnt','LANTERNA',1.7,.34,'#f4f0e4','#8a1a1a',16);s.rotation.y=Math.PI/2;s.position.set(X+2.03,1.95,48.5);WORLD.add(s)}
  // ---- San Lorenzo: the striped front with its three portals and the two lions
  {const X=39.98,Z=32.5,top=4.6;put(box(5.9,.1,4.9,slate,43,top,Z));gable(X-.02,top,Z,3.6,1.3,st);for(let y=top+.1;y<top+1;y+=.3)put(box(.04,.13,3.6*(1-(y-top)/1.3),slate,X-.04,y,Z));
    const t=cyl(.5,.5,.05,dark,X-.03,3.55,Z,24);t.rotation.z=Math.PI/2;put(t);const q=new THREE.Mesh(new THREE.TorusGeometry(.5,.08,8,28),st);q.position.set(X-.06,3.55,Z);q.rotation.y=Math.PI/2;put(q);for(let i=0;i<6;i++){const s=box(.03,1,.035,st,X-.06,3.55,Z);s.rotation.x=i*Math.PI/6;put(s)}
    for(const [z,w,h]of[[31,.7,1.1],[32.5,1.1,1.6],[34,.7,1.1]]){arch(X-.015,h/2,z,w,h,wood);for(const k of[0,.11]){const a=new THREE.Mesh(new THREE.TorusGeometry(w/2+.06+k,.04,8,20,Math.PI),k?slate:st);a.position.set(X-.04,h,z);a.rotation.y=Math.PI/2;put(a)}}
    // the lions, on the steps either side of the great door
    for(const z of[31.62,33.38]){put(box(.55,.24,.3,st2,39.62,.12,z));const b=sph(.14,st,39.66,.36,z);b.scale.set(1.5,.9,.9);put(b);put(sph(.11,st,39.46,.5,z));put(sph(.14,st2,39.52,.48,z));for(const u of[-.07,.07])put(box(.2,.07,.07,st,39.42,.27,z+u))}
    put(box(1.3,8,1.3,st,41.2,4,30.7));for(const y of[3,5,6.6,8])put(box(1.42,.16,1.42,slate,41.2,y,30.7));arch(40.53,6.9,30.7,.4,.6);const d=mesh(sphG(.72,14,8),copper,41.2,8.1,30.7);d.scale.y=1.1;put(d);put(cyl(.03,.03,.7,gold,41.2,9.2,30.7,6));
    put(cyl(1.1,1.15,.9,st2,44,top+.5,32.5,10));const c=mesh(sphG(1,18,10),slate,44,top+.95,32.5);c.scale.y=.9;put(c)}
  // ---- Palazzo Ducale: the white front with its columns and statues
  {put(box(4,3.6,3,st,47,1.8,38.5));put(box(4.2,.2,3.2,st2,47,3.65,38.5));for(let i=0;i<5;i++){const x=45.35+i*.82;put(cyl(.09,.11,2.3,white,x,1.75,36.93,10));put(box(.26,.12,.2,st2,x,2.95,36.93));put(cyl(.07,.11,.5,st2,x,4,37.1,8));put(sph(.085,st2,x,4.33,37.1))}
    for(let i=0;i<4;i++){const x=45.76+i*.82;put(box(.4,.9,.03,dark,x,.65,36.985));put(box(.34,.6,.03,dark,x,2.1,36.985))}
    const s=gePlane('geduc','PALAZZO DUCALE',2.4,.32,'#eae4d4','#3a2a1a',11);s.rotation.y=Math.PI;s.position.set(47,3.25,36.82);WORLD.add(s)}
  // ---- Palazzo San Giorgio, painted front towards the harbour
  {put(box(2,3.4,2,brick,31,1.7,24));put(box(2.1,.16,2.1,st,31,3.4,24));for(let z=23.2;z<=24.8;z+=.4)put(box(.16,.3,.16,brick,30.08,3.62,z));
    for(const z of[23.45,24,24.55]){arch(29.985,.5,z,.34,.8,wood);put(box(.02,.6,.26,ochre,29.985,1.75,z));put(box(.03,.42,.16,dark,29.975,1.75,z));put(box(.02,.45,.26,ochre,29.985,2.7,z));put(box(.03,.3,.16,dark,29.975,2.7,z))}
    for(const z of[23.08,23.72,24.28,24.92])put(box(.025,3.1,.1,st,29.98,1.7,z));for(const y of[1.3,2.3])put(box(.02,.16,2,ochre,29.982,y,24));
    put(box(.02,.45,.45,white,29.96,3.05,24));put(box(.025,.45,.08,red,29.955,3.05,24));put(box(.03,.08,.45,red,29.95,3.05,24))}
  // ---- Piazza De Ferrari: the great bronze bowl and its jets
  {const X=54,Z=36;put(cyl(1.02,1.04,.3,st2,X,.15,Z,32));put(cyl(.92,.92,.02,water,X,.3,Z,32));put(cyl(.25,.32,.5,st,X,.55,Z,12));put(cyl(.72,.4,.2,bronze,X,.86,Z,28));put(cyl(.66,.66,.02,water,X,.965,Z,28));put(cyl(.1,.13,.4,bronze,X,1.15,Z,10));put(cyl(.3,.12,.1,bronze,X,1.38,Z,16))}
  // ---- Teatro Carlo Felice, on the north side of the square: the Doric pronaos, the glass cone, the tall fly tower behind
  {const X=51.5;put(box(3,3,3.3,st,X,1.5,30.65));put(box(3.1,.14,3.4,st2,X,3.05,30.65));
    put(box(3,.12,.8,st2,X,.06,32.65));for(let i=0;i<6;i++){const x=50.25+i*.5;put(cyl(.1,.13,2.1,white,x,1.17,32.8,10));put(box(.3,.1,.3,st2,x,2.27,32.8))}
    put(box(3.05,.36,.85,st,X,2.5,32.6));
    const t=new THREE.Shape();t.moveTo(-1.55,0);t.lineTo(1.55,0);t.lineTo(0,.7);t.lineTo(-1.55,0);const f=new THREE.Mesh(new THREE.ExtrudeGeometry(t,{depth:.8,bevelEnabled:false}),st);f.position.set(X,2.68,32.2);put(f);
    for(const x of[50.5,51.5,52.5]){put(box(.55,1.3,.03,dark,x,.65,32.31));put(box(.45,.3,.03,dark,x,1.75,32.31))}
    const s=gePlane('gecfe','TEATRO CARLO FELICE',2.6,.26,'#eae4d4','#3a2a1a',10);s.position.set(X,2.5,33.035);WORLD.add(s);
    put(cyl(.06,.5,1.5,std(0x9ac8d8,.2,.4,glow(0x1a3a4a,.4)),52.2,3.85,31.6,16));
    put(box(2.6,4.2,1.9,st,X,5.1,30));for(const y of[4.1,5,5.9,6.7])for(let i=0;i<5;i++){const x=50.5+i*.5,a=y>6?.14:.22;put(box(a,a,.03,dark,x,y,30.96));for(const u of[-1,1])put(box(.03,a,a,dark,X+u*1.31,y,29.3+i*.35))}
    put(box(3,.3,2.3,st2,X,7.35,30));put(box(2.7,.14,2,slate,X,7.57,30))}
  // ---- Porta Soprana: two tall towers with battlements and the pointed arch between them
  {for(const x of[47,52]){const Z=45;put(cyl(.98,1.02,6,st2,x,3,Z,16));put(cyl(1.1,1.0,.25,st,x,6.05,Z,16));for(let i=0;i<9;i++){const a=i/9*6.283,m=box(.3,.4,.22,st2,x+Math.cos(a)*.92,6.36,Z+Math.sin(a)*.92);m.rotation.y=-a+Math.PI/2;put(m)}
      for(const y of[3.4,4.9]){put(box(.14,.5,.04,dark,x,y,Z-1.0));put(box(.14,.5,.04,dark,x,y,Z+1.0))}}
    const h=new THREE.Shape();h.moveTo(-1.6,0);h.lineTo(-1.45,0);h.lineTo(-1.45,1.6);h.quadraticCurveTo(-1.4,2.7,0,3.15);h.quadraticCurveTo(1.4,2.7,1.45,1.6);h.lineTo(1.45,0);h.lineTo(1.6,0);h.lineTo(1.6,4.3);h.lineTo(-1.6,4.3);h.lineTo(-1.6,0);
    const k=new THREE.Mesh(new THREE.ExtrudeGeometry(h,{depth:.6,bevelEnabled:false,curveSegments:16}),st);k.position.set(49.5,0,44.7);put(k);for(let x=48.2;x<=50.8;x+=.52)put(box(.3,.36,.5,st2,x,4.48,45));
    for(const [z,ry]of[[44.68,Math.PI],[45.32,0]]){const s=gePlane('gesop','PORTA SOPRANA',1.6,.28,'#eae4d4','#3a2a1a',11);s.rotation.y=ry;s.position.set(49.5,3.7,z);WORLD.add(s)}}
  // ---- the Aquarium on its pier, and the white arms of the Bigo
  {put(box(7,1.7,2,std(0x2a6a9a,.5),16.5,.85,20));put(box(7.1,.2,2.1,white,16.5,1.75,20));for(let i=0;i<7;i++){const r=cyl(.55,.55,2,white,13.5+i,1.82,20,14);r.rotation.x=Math.PI/2;r.scale.set(1,1,.45);put(r)}
    for(let i=0;i<9;i++){const w=cyl(.22,.22,.04,std(0xa8e0f4,.2,.3,glow(0x1a5a7a,.5)),13.5+i*.75,.95,21.02,16);w.rotation.x=Math.PI/2;put(w)}
    const s=gePlane('geacq','ACQUARIO DI GENOVA',4,.42,'#f6f6f2','#0a4a7a',11);s.position.set(16.5,1.45,21.03);WORLD.add(s)}
  {const X=21.5,Z=29.5;const beam=(a,b,r=.07)=>{const d=new THREE.Vector3().subVectors(b,a),m=cyl(r,r,1,white,0,0,0,8);m.scale.y=d.length();m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());put(m)};
    const V=(x,y,z)=>new THREE.Vector3(x,y,z),top=V(X,.2,Z);put(cyl(.35,.45,.3,st2,X,.15,Z,10));
    for(const [x,y,z]of[[X-5,5.5,Z-2],[X-6,4,Z+.5],[X-4.5,6.5,Z+2],[X-1.5,8,Z-3],[X+.5,7,Z+2.5]]){beam(top,V(x,y,z),.09);beam(V(x,y,z),V(x+1.6,.3,z),.02)}
    put(box(.7,.5,.7,std(0xd8e8f0,.3,.3),X-4.5,3.2,Z+2));beam(V(X-4.5,6.5,Z+2),V(X-4.5,3.4,Z+2),.012)}
  // ---- the little beach of Boccadasse
  {const s=box(9.9,.02,4,sand,58.5,.006,54);put(s);for(const [x,c]of[[55.5,0xe8a0a0],[57.5,0xf0d080],[61,0xa8c8e0]]){const u=cyl(.012,.012,.7,wood,x,.35,55.3,6);put(u);put(cyl(.01,.42,.2,std(c,.8),x,.75,55.3,10))}}
  // ---- the sea, a ferry in port and the boats
  const wt=T3(GEWATER).clone();wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(90,90);wt.needsUpdate=true;
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(220,220),new THREE.MeshStandardMaterial({map:wt,roughness:.2,metalness:.1,emissive:0x062c48,emissiveIntensity:.5}));sea.rotation.x=-Math.PI/2;sea.position.set(34,-.09,32);sea.receiveShadow=true;WORLD.add(sea);
  {const X=8,Z=9;put(box(9,1,2.6,std(0x14284a,.6),X,.4,Z));put(box(7.6,.8,2.3,white,X-.4,1.3,Z));put(box(5.4,.6,2,white,X-.8,2,Z));for(let y of[1.3,2])put(box(y>1.5?5.45:7.65,.14,2.35-(y>1.5?.3:0),dark,y>1.5?X-.8:X-.4,y,Z));for(const d of[-1.6,.2])put(cyl(.3,.36,1,ochre,X+d,2.8,Z,10))}
  const hull=std(0xf4f4f2,.4),blue=std(0x1a5aaa,.5);let n=0;
  for(const [x,z]of[[18,11],[20,17],[23,19],[24,18],[18,25],[15,26],[5,18],[3,30],[16,43],[20,47],[10,58],[30,57],[50,61],[64,58]]){if(cell(x,z)!=='W')continue;const c=n++%3===2?red:blue;put(box(1.1,.2,.42,hull,x+.5,.02,z+.5));put(box(1.14,.07,.46,c,x+.5,.11,z+.5));put(cyl(.012,.012,1.1,wood,x+.7,.65,z+.5,6))}
  for(const m of mergeByMat(list))WORLD.add(m);
  // the open door: glow, arrow and sign
  {const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(7.5,1.0,48.5);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cone=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cone.rotation.x=Math.PI;ar.add(cone,box(.15,.4,.15,gm,0,.4,0));ar.position.set(8.1,2,48.5);
    const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(8.1,3,48.5);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);GEFX={wt,sea,door:F,gulls:[]}}
  panni(.25,611);
  // gulls over the harbour
  {const wh=new THREE.MeshLambertMaterial({color:0xf8f8f8,emissive:0x303038,side:THREE.DoubleSide}),grey=new THREE.MeshLambertMaterial({color:0x8a929c,side:THREE.DoubleSide});
    for(let i=0;i<7;i++){const b=new THREE.Group(),body=sph(.09,wh);body.scale.set(2,.8,.8);b.add(body,sph(.055,wh,.2,.04,0));const wings=[];for(const s of[-1,1]){const w=new THREE.Group();w.add(box(.16,.01,.34,wh,0,0,s*.2),box(.12,.011,.16,grey,-.02,0,s*.43));b.add(w);wings.push([w,s])}b.traverse(o=>{if(o.isMesh)o.castShadow=false});WORLD.add(b);GEFX.gulls.push({g:b,wings,i})}}}

// ---- where an old lady can lean out: a free street cell against a house front
function geFinestre(){const L=FREEC.ge||stato.C.cells,used=[];
  const walls=([x,y])=>[[1,0],[-1,0],[0,1],[0,-1]].find(([dx,dy])=>'abcd'.includes((stato.map[y+dy]||[])[x+dx]||'#'));
  const spots=L.filter(c=>stato.map[c[1]][c[0]]==='.'&&walls(c)&&!(stato.C.lampAt||[]).some(([a,b])=>Math.floor(a)===c[0]&&Math.floor(b)===c[1]));
  for(const f of foes){if(f.k!=='ve')continue;let best=null,bd=1e9;for(const c of spots){const d=Math.hypot(c[0]+.5-f.x,c[1]+.5-f.y);if(d<bd&&!used.some(u=>Math.hypot(u[0]-c[0],u[1]-c[1])<4)&&Math.hypot(c[0]+.5-P.x,c[1]+.5-P.y)>9){bd=d;best=c}}
    if(!best)continue;used.push(best);const [dx,dy]=walls(best);f.x=best[0]+.5+dx*.34;f.y=best[1]+.5+dy*.34;f.wx=dx;f.wy=dy;f.tc=.6+Math.random()}}

const BASE=()=>({n:14,f:52,c:new THREE.Color(0xd2e0e6)}),MACAIA=new THREE.Color(0xb4bcb6);

// run once, in the order listed in main.js
export function avvia(){
// ---------- Genova: models, pickups, pesto and pestle, windows, buckets, macaia and the city in 3D ----------
CGLB.ge=['vecchietta','camallo','focacciaio','braccino','cinghiale','mazzo'];
{const W=MODELS.w,man=(n,h)=>()=>fromGLB(n,W,h,true);
  Object.assign(MODELS,{ve:man('vecchietta',.66),cm:man('camallo',1.06),fo:man('focacciaio',1.12),br:man('braccino',.98)})}
CITIES.ge.vl=GESAY;
CITIES.ge.mkShot=mkPestoShot;CITIES.ge.mkBolt=mkGeBolt;
Object.assign(WAKE,{ve:()=>{snd(520,.12,'square',.05,-200);geCry('ve',.6)},cm:()=>{noise(.2,.14,500,80);const q=frase(stato.C.brag);talk(q,'i');if(stato.msgT<=0)stato.say('«'+q+'»',1.8)},fo:()=>{snd(200,.2,'sawtooth',.07,-60);geCry('fo')},br:()=>{snd(1500,.1,'sine',.07);geCry('br')}});
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='ge'){const q=stato.C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q,'za')}}}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='ge'||it.k==='q')return mi(it);it.m=mkGeItem(it.k);it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0x80d040:it.k==='c'?0xfff0c0:0xff90a0,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
CITIES.ge.pickUp=function(it){const k=it.k;
  if(k==='o'){P.raf=11;P.boom=0;stato.say('Mortaio: trofie a raffica!',2)}else if(k==='x'){P.boom=12;P.raf=0;stato.say('Pestello boomerang: va e torna!',2)}
  else if(k==='c'){P.calm=9;stato.say('Cappuccino! I focacciai si fermano a intingere',2.4)}else if(k==='r'&&P.hp<100){P.hp=100;stato.say('Trofie al pesto: salute piena!',2)}else return false;
  it.got=true;[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
// what the tight-fisted one takes, he gives back when you catch him
{const steal=CITIES.ge.steal;CITIES.ge.steal=n=>{const f=foes.find(f=>f.k==='br'&&!f.dead&&f.flee===1.6);if(f)f.loot=(f.loot||0)+n;const q=n?frase(GESAY.br):'';if(n)talk(q,'br');return steal(n,q)}}
{const sh=stato.shoot;stato.shoot=function(){const n=stato.shots.length;sh();if(stato.C.id!=='ge'||stato.shots.length<=n)return;const s=stato.shots[stato.shots.length-1];
  if(P.boom>0){stato.shots.pop();P.aimT=0/* the pestle flies level */;if(GEST.pest){P.ammo++;updHud();return}const v=Math.hypot(s.vx,s.vy)||1;GEST.pest={x:s.x,y:s.y,z:.45,dx:s.vx/v,dy:s.vy/v,t:0,hit:new Set()};P.cd=.3;return}
  s.kind=P.raf>0?'o':'p';s.dmg=P.raf>0?1:2;
  if(s.kind==='p'){P.cd=.3;GEST.live.push(s);noise(.1,.08,500,100)}else{P.cd=.075;P.ammo++;const a=(Math.random()-.5)*.09,c=Math.cos(a),q=Math.sin(a),vx=s.vx;s.vx=vx*c-s.vy*q;s.vy=vx*q+s.vy*c;updHud()}}}
CITIES.ge.onNew=function(){GEST={live:[],water:[],pest:null,fog:{t:24,on:0,lv:0},n:0};P.raf=P.boom=P.calm=0;geFinestre()};
CITIES.ge.onUpdate=function(dt){
  if(P.raf>0){P.raf-=dt;if(P.raf<=0)stato.say('Trofie finite: si torna al pesto',1.6)}if(P.boom>0){P.boom-=dt;if(P.boom<=0){GEST.pest=null;stato.say('Pestello riposto: si torna al pesto',1.6)}}P.calm=Math.max(0,(P.calm||0)-dt);
  // the pesto splashes whoever stands close
  GEST.live=GEST.live.filter(s=>{if(stato.shots.includes(s))return true;const x=s.x-s.vx*.012,y=s.y-s.vy*.012,z=Math.max(.05,s.z);burst(x,y,z,22,COLS.pst,2.2,.6);
    for(const f of foes){if(f.dead||f.hid||Math.hypot(f.x-x,f.y-y)>1.1||Math.hypot(f.x-s.x,f.y-s.y)<.45||!los(x,y,f.x,f.y))continue;f.hp-=1;f.hurt=.15;f.awake=true;if(f.hp<=0)killFoe(f)}return false});
  // the pestle: out, and back to your hand
  const B=GEST.pest;if(B){B.t+=dt;const back=B.t>.55;if(back){const dx=P.x-B.x,dy=P.y-B.y,d=Math.hypot(dx,dy)||1;B.dx=dx/d;B.dy=dy/d;if(!B.turned){B.turned=true;B.hit.clear()}if(d<.45||B.t>3)GEST.pest=null}
    const v=(back?10:8.5)*dt;B.x+=B.dx*v;B.y+=B.dy*v;const c=cell(B.x,B.y);if(!back&&isSolid(c)&&c!=='W'){B.x-=B.dx*v;B.y-=B.dy*v;B.t=.56}
    for(const f of foes){if(f.dead||f.hid||B.hit.has(f)||Math.hypot(f.x-B.x,f.y-B.y)>.6)continue;B.hit.add(f);f.hp-=3;f.hurt=.15;f.awake=true;burst(f.x,f.y,f.z+f.hs/2,12,COLS.pst,1.8,.4);snd(200,.1,'square',.09,-80);if(f.hp<=0)killFoe(f)}}
  for(const f of foes){
    if(f.k==='br'&&f.dead&&f.loot){P.ammo+=f.loot;stato.say(`Ti ha ridato tutto: ${f.loot} colpi, senza interessi`,2.4);f.loot=0;updHud()}
    if(f.dead)continue;
    if(f.k==='fo'){if(P.calm>0){if(f.bx===undefined){f.bx=f.x;f.by=f.y}f.x=f.bx;f.y=f.by;f.cd=Math.max(f.cd,.6)}else f.bx=undefined}
    // the old lady empties her bucket on your head; the porticoes keep you dry
    if(f.k==='ve'){f.cd=9;if(!f.awake)continue;const dx=P.x-f.x,dy=P.y-f.y,d=Math.hypot(dx,dy);
      if(f.wind>0){f.wind-=dt;if(f.wind<=0){const v=5,z=1.3,b={x:f.x,y:f.y,z,vx:dx/d*v,vy:dy/d*v,vz:(.5-z)/d*v,sx:f.x,sy:f.y,kind:'w'};stato.bolts.push(b);GEST.water.push(b);f.tc=3+Math.random()*1.5;noise(.3,.12,1800,300)}}
      else{f.tc-=dt;if(f.tc<=0&&f.see&&d<9){f.wind=.7;const q=frase(GESAY.ve);talk(q,'ve');if(stato.msgT<=0)stato.say('«'+q+'»',1.6)}}}}
  for(const b of stato.bolts)if(!b.kind)b.kind=GEST.n++%2?'s':'c';
  GEST.water=GEST.water.filter(b=>{if(stato.bolts.includes(b))return true;burst(b.x,b.y,Math.max(.1,b.z),26,[0xffe8b060,0xffffd8a0,0xfffff0d8],2.2,.6);noise(.35,.16,1400,200);return false});
  // the macaia: a damp grey haze that comes and goes
  const F=GEST.fog;F.t-=dt;if(F.t<=0){F.on=!F.on;F.t=F.on?7:24+Math.random()*12;if(F.on){stato.say('Arriva la macaia: non si vede un belino',2.4);noise(1.2,.05,300,80)}}
  F.lv+=((F.on?1:0)-F.lv)*Math.min(1,dt*1.2)};
Object.assign(PROPS,{
  gebarca(){const g=new THREE.Group(),h=std(0xf4f4f2,.45),c=std(0x1a5aaa,.5),w=std(0x8a5a2a,.8);const a=sph(.2,h,0,.13,0);a.scale.set(2.5,.7,1);const b=sph(.2,c,0,.19,0);b.scale.set(2.55,.22,1.04);const i=sph(.17,w,0,.22,0);i.scale.set(2.4,.18,.9);g.add(a,b,i,box(.07,.03,.34,w,-.14,.27,0),box(.07,.03,.34,w,.16,.27,0));const p=cyl(.014,.014,.8,w,.05,.3,.12,6);p.rotation.z=1.45;g.add(p);return g},
  gecassa(){const g=new THREE.Group(),w=std(0xb07a38,.8),d=std(0x6a4418,.9),j=std(0xb89058,.95);g.add(box(.36,.36,.36,w,-.1,.18,0),box(.375,.05,.375,d,-.1,.3,0),box(.375,.05,.375,d,-.1,.06,0),box(.28,.28,.28,w,.02,.5,.02));const s=sph(.16,j,.22,.2,.1);s.scale.set(1,1.3,1);g.add(s,sph(.05,d,.22,.43,.1));return g},
  gepalma(){const g=new THREE.Group(),tr=std(0x7a5a34,.95),lf=std(0x3a7a2a,.8,0,{side:THREE.DoubleSide});for(let i=0;i<9;i++)g.add(cyl(.075-i*.003,.09-i*.003,.25,tr,0,.125+i*.24,0,9));
    for(let i=0;i<9;i++){const a=i/9*6.28,p=new THREE.Group(),l1=box(.5,.012,.17,lf,.25,0,0),l2=box(.42,.01,.1,lf,.66,-.1,0);l2.rotation.z=-.55;p.add(l1,l2);p.position.y=2.25;p.rotation.y=a;p.rotation.z=.25-(i%2)*.2;g.add(p)}g.add(sph(.14,std(0x8a6a2a,.9),0,2.22,0));return g},
  gebanco(){const g=new THREE.Group(),wood=std(0x8a5a2a,.8),gr=std(0x2a7a2a,.7),wh=std(0xf4f0e4,.8),jar=std(0x4a9a24,.2);g.add(box(.6,.05,.4,wood,0,.42,0));for(const x of[-.26,.26])for(const z of[-.16,.16])g.add(cyl(.018,.018,.42,wood,x,.21,z,6));
    for(let i=0;i<5;i++)g.add(cyl(.04,.04,.1,jar,-.2+i*.1,.5,0,10));for(const x of[-.28,.28])g.add(cyl(.012,.012,.55,wood,x,.72,-.17,6));for(let i=0;i<6;i++)g.add(box(.11,.02,.46,i%2?gr:wh,-.275+i*.11,1.02,0));return g}});
// the haze over the screen, for the sky that the fog does not reach
const veil=document.createElement('div');veil.style.cssText='position:fixed;inset:0;pointer-events:none;background:#b4bcb6;opacity:0;z-index:1';document.body.insertBefore(veil,$('hud'));
{const r3=stato.render3d;stato.render3d=function(now){if(stato.C.id!=='ge')veil.style.opacity=0;r3(now)}}
CITIES.ge.onRender=function(t){if(!GEFX)return;
  GEFX.sea.position.y=-.09-quota(P.x,P.y);   // too wide to be bent with the ground: it sinks as you climb
  GEFX.wt.offset.set(t*.015,Math.sin(t*.4)*.02);const D=GEFX.door;D.visible=stato.doorOpen;if(stato.doorOpen){D.userData.ar.position.y=2+Math.sin(t*4)*.18;D.userData.ar.rotation.y=t*2;D.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}
  for(const q of GEFX.gulls){const a=t*(.14+q.i*.012)+q.i*1.7,r=7+q.i*1.3;q.g.position.set(20+Math.cos(a)*r,4.5+q.i*.35+Math.sin(t*.7+q.i)*.3,28+Math.sin(a)*r*1.4);q.g.rotation.y=-a-Math.PI/2;for(const [w,s]of q.wings)w.rotation.x=s*Math.sin(t*5+q.i)*.55}
  const lv=GEST.fog&&(stato.state==='play'||stato.state==='pause')?GEST.fog.lv:0,b=BASE();SCN.fog.near=b.n+(1.2-b.n)*lv;SCN.fog.far=b.f+(10-b.f)*lv;SCN.fog.color.copy(b.c).lerp(MACAIA,lv);veil.style.opacity=(lv*.22).toFixed(2);
  for(const f of foes){if(f.k!=='ve'||f.wx===undefined)continue;if(!f.win||f.win.parent!==stato.ENTS){f.win=geFinestra();f.win.position.set(f.x+f.wx*.16,0,f.y+f.wy*.16);f.win.rotation.y=Math.atan2(f.wy,-f.wx);appoggia(f.win,f.x+f.wx*.5,f.y+f.wy*.5);stato.ENTS.add(f.win)}if(f.m&&!f.awake&&!f.dead)f.m.rotation.y=Math.atan2(f.wy,-f.wx)}
  const S=stato.ENTS.userData.shots;stato.shots.forEach((s,i)=>{const u=S[i]&&S[i].userData;if(!u||!u.p)return;const o=s.kind==='o';u.p.visible=!o;u.t.visible=o});
  const K=stato.ENTS.userData.bolts;stato.bolts.forEach((s,i)=>{const u=K[i]&&K[i].userData;if(!u||!u.w)return;const k=s.kind||'c';u.w.visible=k==='w';u.c.visible=k==='c';u.s.visible=k==='s'});
  if(!GEST.mesh||GEST.mesh.parent!==stato.ENTS){GEST.mesh=gePestello();GEST.mesh.scale.setScalar(1.3);stato.ENTS.add(GEST.mesh)}const B=GEST.pest;GEST.mesh.visible=!!B;if(B){GEST.mesh.position.set(B.x,B.z,B.y);GEST.mesh.rotation.set(0,t*18,0)}};
}

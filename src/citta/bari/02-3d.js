import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {ST, CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, foes, isSolid, cell, snd, noise, updHud} from '../../motore/04-stato-audio-input.js';
import {los, burst, COLS, killFoe} from '../../motore/05-logica.js';
import {WORLD, T3, LBL, geo, box, cyl, sph, mergeByMat, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std, mesh, sphG} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {panni} from '../../motore/09-architetture.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {BAWATER} from './01-dati.js';

// ---- food: focaccia, panzerotto, sgagliozze, riso patate e cozze; taralli (burrate), orecchiette and ricci (ten seconds of glory)
const baGlow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});

function baFocaccia(){const g=new THREE.Group(),crust=std(0xd89838,.7,0,baGlow(0x3a1e04)),top=std(0xf0c060,.6,0,baGlow(0x3a2808)),red=std(0xc82a1a,.35,0,baGlow(0x400804)),ol=std(0x2a3a14,.3);
  g.add(cyl(.22,.2,.06,crust,0,.04,0,20),cyl(.19,.19,.012,top,0,.074,0,20));for(let i=0;i<7;i++){const a=i*2.4,r=.04+(i%3)*.05,t=sph(.035,i%3===2?ol:red,Math.cos(a)*r,.085,Math.sin(a)*r);t.scale.y=.55;g.add(t)}return bake(g)}

function baPanzerotto(){const g=new THREE.Group(),d=std(0xe0a040,.55,0,baGlow(0x3a1e04)),edge=std(0xc07820,.6),paper=std(0xf4ecd8,.9);
  g.add(box(.3,.008,.26,paper,0,.008,0));const half=new THREE.Mesh(geo('bapz',()=>new THREE.SphereGeometry(.17,20,12,0,Math.PI)),d);half.rotation.x=-Math.PI/2;half.scale.set(1,1,.55);half.position.set(0,.03,.06);g.add(half);
  for(let i=0;i<11;i++){const a=Math.PI*i/10;g.add(sph(.022,edge,Math.cos(a)*.17,.035,.06-Math.sin(a)*.17))}return bake(g)}

function baSgagliozze(){const g=new THREE.Group(),p=std(0xf4c028,.55,0,baGlow(0x4a3000)),paper=std(0xb8905a,.95);g.add(cyl(.12,.08,.14,paper,0,.08,0,8));
  for(let i=0;i<6;i++){const m=box(.14,.035,.1,p,Math.cos(i*2.1)*.035,.17+i*.022,Math.sin(i*2.1)*.035);m.rotation.set(.25*(i%2),i*1.1,.3);g.add(m)}return bake(g)}

function baTiella(){const g=new THREE.Group(),pot=std(0xb8603a,.5),riso=std(0xf4e4a8,.7,0,baGlow(0x403000)),shell=std(0x14202e,.25,.3),meat=std(0xf09030,.5,0,baGlow(0x3a1600)),pat=std(0xe8c060,.6);
  g.add(cyl(.24,.2,.09,pot,0,.05,0,22),cyl(.215,.215,.012,riso,0,.097,0,22));for(let i=0;i<9;i++){const a=i*2.4,r=.04+(i%4)*.045,c=sph(.04,shell,Math.cos(a)*r,.115,Math.sin(a)*r);c.scale.set(.6,.35,1.1);c.rotation.y=a;g.add(c,sph(.018,meat,Math.cos(a)*r,.128,Math.sin(a)*r))}
  for(let i=0;i<5;i++)g.add(cyl(.035,.035,.014,pat,Math.cos(i*1.3)*.13,.11,Math.sin(i*1.3)*.13,10));g.add(glowS(0xffd060,.55));g.children[g.children.length-1].position.y=.18;return g}

function baTaralli(){const g=new THREE.Group(),bag=std(0xe8d8a8,.8),red=std(0xc82a1a,.7),t=std(0xd89030,.6,0,baGlow(0x4a2400));g.add(box(.24,.2,.14,bag,0,.11,0),box(.245,.07,.145,red,0,.09,0));
  for(const [x,y,z,r]of[[-.06,.24,0,.3],[.06,.25,.02,-.4],[0,.29,-.02,.1],[.16,.03,.1,0],[-.17,.03,.08,0]]){const m=mesh(geo('batar',()=>new THREE.TorusGeometry(.055,.018,8,18)),t,x,y,z);m.rotation.set(y<.1?Math.PI/2:.3,r,r);g.add(m)}return bake(g)}

const baOreMesh=(s,m)=>{const o=mesh(geo('baore',()=>new THREE.SphereGeometry(.06,12,6,0,6.29,0,1.5)),m,0,0,0);o.scale.set(s,s*.6,s);return o};

function baOrePick(){const g=new THREE.Group(),wood=std(0x9a6a38,.8),p=std(0xf4d878,.6,0,{emissive:0x5a4000,side:THREE.DoubleSide});g.add(box(.42,.035,.3,wood,0,.02,0));
  for(let i=0;i<12;i++){const o=baOreMesh(.9,p);o.position.set(-.14+(i%4)*.095,.05,-.09+(i/4|0)*.09);o.rotation.set(.4*(i%3),i,0);g.add(o)}g.add(glowS(0xffe060,.8));g.children[g.children.length-1].position.y=.16;return g}

function baRiccioMesh(r){const g=new THREE.Group(),m=std(0x3a1446,.4,0,baGlow(0x2a0838,.6));g.add(sph(r,m,0,0,0));const up=new THREE.Vector3(0,1,0);
  for(let i=0;i<34;i++){const y=1-2*(i+.5)/34,q=Math.sqrt(1-y*y),a=i*2.39996,d=new THREE.Vector3(Math.cos(a)*q,y,Math.sin(a)*q),s=mesh(geo('basp'+r,()=>new THREE.ConeGeometry(r*.09,r*1.5,4)),m,d.x*r*1.55,d.y*r*1.55,d.z*r*1.55);s.quaternion.setFromUnitVectors(up,d);g.add(s)}return g}

function baRicPick(){const g=new THREE.Group(),p=std(0xf4f0e4,.6),o=std(0xf08a20,.4,0,baGlow(0x6a2a00));g.add(cyl(.22,.2,.025,p,0,.015,0,20));
  const a=baRiccioMesh(.07);a.position.set(-.08,.12,0);const b=baRiccioMesh(.055);b.position.set(.11,.1,.06);g.add(a,b,cyl(.05,.05,.02,o,.06,.04,-.1,10),glowS(0xb060ff,.8));g.children[g.children.length-1].position.y=.16;return g}

export const mkBaItem=k=>k==='a'?baTaralli():k==='f'?baPanzerotto():k==='s'?baSgagliozze():k==='r'?baTiella():k==='o'?baOrePick():k==='x'?baRicPick():baFocaccia();

// ---- what flies: a burrata (or a flurry of orecchiette, or a sea urchin) from you, a rolling pin at you
export const mkBuShot=()=>{const g=new THREE.Group(),white=std(0xfdfaee,.25,0,baGlow(0x8a8678,.55)),leaf=std(0x5a9a3a,.6,0,baGlow(0x14300a));
  const b=new THREE.Group(),body=sph(.095,white,0,0,0);body.scale.set(1,.92,1);b.add(body,cyl(.012,.045,.07,white,0,.11,0,10),box(.09,.014,.02,leaf,0,.085,0),sph(.03,white,0,.155,0),glowS(0xffffff,.34));
  const o=new THREE.Group(),p=std(0xf4d878,.6,0,{emissive:0x8a6000,emissiveIntensity:.7,side:THREE.DoubleSide});o.add(baOreMesh(1.15,p),glowS(0xffd040,.3));
  const x=baRiccioMesh(.065);x.add(glowS(0xb060ff,.4));g.add(b,o,x);g.userData={b,o,x};return g};

export const mkMatt=()=>{const g=new THREE.Group(),w=std(0xd8a058,.55,0,baGlow(0x4a2a08,.6)),a=cyl(.045,.045,.24,w,0,0,0,12),h=cyl(.018,.018,.38,w,0,0,0,8);a.rotation.z=h.rotation.z=Math.PI/2;g.add(a,h,glowS(0xffa040,.4));return g};

// ---- the voices of the three, and Lino's school of swearing when you get hit
const BASAY={pp:['Polpo fresco, tiè!','Crudo appena pescato!','Il polpo se lo arricci è più buono!','Fermo lì, che ti sbatto!'],
  pa:['Mangia, sei sciupato!','È solo la diciottesima portata!','E il secondo non lo vuoi?','Che fai, mi offendi?','Ancora un pezzo, dai!'],
  banfi:['Porca puttena!','Ti spezzo i menischi!','Madonna benedetta dell’Incoroneta!','Ti spezzo la noce del capocollo!']};

// shouted when the orecchiette get splashed
const BAORE=['Le orecchiette! Porca miseria!','Le ho fatte una per una, disgraziato!',"Mo' chiamo mio figlio!"];
const baCry=(k,p=1)=>{if(Math.random()>p)return;const q=frase(BASAY[k]);talk(q,k);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

let BAST={};

function baSplash(s){const x=s.x-s.vx*.012,y=s.y-s.vy*.012,z=Math.max(.05,s.z),d=Math.hypot(x-P.x,y-P.y);burst(x,y,z,34,COLS.bur,2.6,.8);noise(.3,.26*Math.max(.2,1-d/12),1400,90);snd(150,.18,'sine',.12,-90);
  for(const f of foes){if(f.dead||f.hid||Math.hypot(f.x-x,f.y-y)>1.35||!los(x,y,f.x,f.y))continue;if(!(f.blind>0)){f.bx=f.x;f.by=f.y}f.blind=1.7;f.awake=true;
    if(Math.hypot(f.x-s.x,f.y-s.y)>=.45){f.hp-=1;f.hurt=.15;if(f.hp<=0)killFoe(f)}}
  if(stato.ENTS&&!isSolid(cell(x,y))){const m=new THREE.Mesh(geo('bapanna',()=>new THREE.PlaneGeometry(.4,.4)),new THREE.MeshBasicMaterial({map:baPanna(),color:0xf2ecdc,transparent:true,depthWrite:false}));
    m.rotation.set(-Math.PI/2,0,Math.random()*6.28);m.position.set(x,.025+Math.random()*.01,y);stato.ENTS.add(m);BAST.splats.push({m,t:1.2});
    // a few at most, however fast you fire
    while(BAST.splats.length>4){const o=BAST.splats.shift();if(o.m.parent)o.m.parent.remove(o.m);o.m.material.dispose()}}}

// the little puddle of cream: a blob with a shaded rim, its shreds of stracciatella and the drops around it
let BAPTEX=null;

function baPanna(){if(BAPTEX)return BAPTEX;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.lineJoin=g.lineCap='round';
  const blob=()=>{g.beginPath();for(let i=0;i<=8;i++){const a=i/8*6.283,r=i%2?28:34,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r;if(!i)g.moveTo(x,y);else{const b=a-.393,q=i%2?41:33;g.quadraticCurveTo(64+Math.cos(b)*q,64+Math.sin(b)*q,x,y)}}g.closePath()};
  const drops=[[18,40,7],[104,30,6],[110,86,8],[40,112,5],[70,12,4]],dot=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke()};
  g.fillStyle='#fffaea';g.strokeStyle='#b9a875';g.lineWidth=4;blob();g.stroke();g.fill();for(const d of drops)dot(...d);
  g.strokeStyle='#d9cc9c';g.lineWidth=3;for(const [a,b,d,e,f,h]of[[46,58,60,44,78,56],[50,74,66,86,80,70],[56,64,64,58,72,66]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(d,e,f,h);g.stroke()}
  g.fillStyle='#ffffff';g.beginPath();g.ellipse(52,52,9,5,-.6,0,7);g.fill();
  BAPTEX=new THREE.CanvasTexture(c);BAPTEX.colorSpace=THREE.SRGBColorSpace;return BAPTEX}

// ---- the orecchiette drying on their boards: step on them and the whole lane knows
const BABOARDS=[[17.5,32.5],[20.5,33.5],[24.5,32.5],[27.5,28.5],[20.5,37.5],[31.5,30.5]];

function baBoard(){const g=new THREE.Group(),wood=std(0xa87840,.85),frame=std(0x5a3a1c,.85),p=std(0xf4dc90,.7,0,{emissive:0x3a2a08,side:THREE.DoubleSide});g.add(box(.66,.02,.46,wood,0,.012,0),box(.7,.035,.03,frame,0,.02,.24),box(.7,.035,.03,frame,0,.02,-.24));
  for(let i=0;i<30;i++){const o=baOreMesh(.62,p);o.position.set(-.27+(i%6)*.108,.026,-.16+(i/6|0)*.08);o.rotation.y=i;g.add(o)}return bake(g)}

// ---- props
const baPlane=(name,label,w,h,bg,fg,fs)=>new THREE.Mesh(geo(name,()=>new THREE.PlaneGeometry(w,h)),new THREE.MeshLambertMaterial({map:LBL(label,128,Math.round(128*h/w),bg,fg,fs),emissive:0x302418}));

// ---- the landmarks
let BAFX=null;

export function buildBari3d(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const st=std(0xf2e8d0,.82),st2=std(0xdccca4,.9),st3=std(0xc4b08a,.9),dark=std(0x22262e,.9),wood=std(0x3a2414,.8),roof=std(0xb86a42,.85),red=std(0xb8403a,.75),cream=std(0xf4e4c4,.8),copper=std(0x6a9a8a,.5,.5),gold=std(0xf0c040,.25,1,{emissive:0x403000});
  // an arched opening on a west-facing wall
  const arch=(x,y,z,w,h,m=dark)=>{put(box(.05,h,w,m,x,y,z));const c=cyl(w/2,w/2,.05,m,x,y+h/2,z,18);c.rotation.z=Math.PI/2;put(c)};
  const rose=(x,y,z,r)=>{const t=cyl(r,r,.05,dark,x,y,z,24);t.rotation.z=Math.PI/2;put(t);const q=new THREE.Mesh(new THREE.TorusGeometry(r,r*.16,8,28),st2);q.position.set(x-.03,y,z);q.rotation.y=Math.PI/2;put(q);for(let i=0;i<6;i++){const s=box(.03,r*2,.035,st2,x-.03,y,z);s.rotation.x=i*Math.PI/6;put(s)}};
  const gable=(x,y,z,w,h,m,d=.3)=>{const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.lineTo(-w/2,0);const p=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false}),m);p.rotation.y=Math.PI/2;p.position.set(x,y,z);put(p)};
  const pyr=(x,y,z,r,h,m=roof)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,4),m);c.position.set(x,y+h/2,z);c.rotation.y=Math.PI/4;put(c)};
  // ---- San Nicola: the Romanesque front, its two towers, the portal between the oxen
  {const X=25.98,Z=16,top=5.4;put(box(6.02,.1,6.02,roof,29,top,Z));
    gable(X-.02,top,Z,3.2,1.5,st);put(box(5.8,1.1,2.7,st2,29,top+.55,Z));for(const s of[-1,1]){const r=box(5.9,.08,1.55,roof,29,top+1.3,Z+s*.66);r.rotation.x=s*.42;put(r)}
    for(const [z,h]of[[13.51,7.6],[18.49,6.7]]){put(box(1.1,h,1.1,st,26.5,h/2,z));for(const y of[top,h])put(box(1.24,.14,1.24,st2,26.5,y,z));arch(25.93,h-1,z-.2,.26,.55);arch(25.93,h-1,z+.2,.26,.55);arch(25.93,3.6,z,.3,.6);pyr(26.5,h+.07,z,.82,.7)}
    for(const z of[14.55,17.45])put(box(.1,top,.2,st2,X-.02,top/2,z));
    rose(X-.04,4.65,15.5,.42);for(const z of[14.75,16.6,17.0])arch(X-.02,3.0,z,.24,.6);for(const z of[13.6,18.3])arch(X-.02,2.0,z,.3,.5);
    // the portal: canopy on two columns, each standing on an ox
    for(const s of[-1,1]){const z=15.5+s*.64;put(box(.34,.2,.2,st3,25.76,.28,z));put(sph(.11,st3,25.58,.38,z));for(const u of[-.07,.07])put(cyl(.012,.018,.12,st2,25.55,.49,z+u,6));for(const u of[-.06,.06])put(box(.07,.18,.06,st3,25.82,.09,z+u));put(cyl(.06,.07,1.4,st,25.78,1.08,z,12));put(box(.2,.1,.2,st2,25.78,1.82,z))}
    {const t=new THREE.Mesh(new THREE.TorusGeometry(.64,.08,8,24,Math.PI),st2);t.position.set(25.9,1.86,15.5);t.rotation.y=Math.PI/2;put(t)}gable(25.68,2.55,15.5,1.7,.55,st,.3);
    for(let z=13.4;z<=18.6;z+=.34)put(box(.08,.2,.12,st3,X-.03,top-.14,z));put(box(.05,.55,.05,gold,26,7.2,16));put(box(.05,.05,.3,gold,26,7.32,16))}
  // ---- the cathedral of San Sabino
  {const X=20.98,Z=29,top=3.9;put(box(4.9,top,3.9,st,23.5,top/2,Z));gable(X-.02,top,Z,3.9,1.2,st);put(box(4.6,.9,1.9,st2,23.7,top+.45,Z));for(const s of[-1,1]){const r=box(4.7,.08,1.15,roof,23.7,top+1.05,Z+s*.48);r.rotation.x=s*.45;put(r)}
    rose(X-.04,3.75,Z,.44);for(const z of[27.9,29,30.1]){arch(X-.01,z===29?.62:.48,z,z===29?.7:.46,z===29?1.24:.96,wood);const t=new THREE.Mesh(new THREE.TorusGeometry(z===29?.4:.27,.06,8,20,Math.PI),st2);t.position.set(X-.03,z===29?1.24:.96,z);t.rotation.y=Math.PI/2;put(t)}
    for(const z of[28.1,29.9])arch(X-.01,2.5,z,.26,.55);
    put(box(1,7.4,1,st2,25.3,3.7,27.6));for(const y of[4,5.6,7.4])put(box(1.14,.12,1.14,st,25.3,y,27.6));arch(24.77,6.3,27.6,.34,.6);pyr(25.3,7.46,27.6,.76,1,st3);
    put(cyl(1.05,1.1,.9,st,24.2,top+1.2,29,8));{const d=mesh(sphG(.95,18,10),st3,24.2,top+1.55,29);d.scale.y=.6;put(d)}}
  // ---- the Norman-Swabian castle: scarp walls, square towers, battlements and the bridge
  {const x0=4.15,x1=9.85,z0=28.15,z1=35.85,h=3;put(box(x1-x0,h,z1-z0,st3,(x0+x1)/2,h/2,(z0+z1)/2));
    const merl=(ax,bx,az,bz,y)=>{for(let x=ax;x<=bx+.01;x+=.5)for(const z of[az,bz])put(box(.24,.32,.16,st2,x,y+.16,z));for(let z=az+.5;z<=bz-.4;z+=.5)for(const x of[ax,bx])put(box(.16,.32,.24,st2,x,y+.16,z))};
    merl(x0+.1,x1-.1,z0+.1,z1-.1,h);for(const [x,z]of[[x0+.55,z0+.55],[x1-.55,z0+.55],[x0+.55,z1-.55],[x1-.55,z1-.55]]){put(box(1.34,h+1.3,1.34,st2,x,(h+1.3)/2,z));merl(x-.55,x+.55,z-.55,z+.55,h+1.3);arch(x+(x>7?.68:-.68),h+.5,z,.14,.36)}
    arch(x1+.02,.7,32,.9,1.4,wood);put(box(.12,.16,1.5,st,x1+.03,1.95,32));for(const z of[31.2,32.8])put(box(.16,2.1,.18,st,x1+.04,1.05,z));
    put(box(2,.05,1.2,std(0x8a8272,.9),x1+1.1,.03,32));for(const z of[31.4,32.6])for(let x=10.1;x<=12;x+=.45)put(box(.05,.34,.05,wood,x,.2,z));
    for(const z of[30.2,33.8])arch(x1+.02,1.9,z,.22,.5)}
  // ---- Teatro Petruzzelli: red front, white arches, the great dome
  {const X=40.98,Z=59.5,h=3.6;put(box(5.8,h,6.8,red,44,h/2,Z));put(box(5.95,.18,6.95,cream,44,h,Z));put(box(.1,.14,6.8,cream,X-.02,1.7,Z));
    for(let i=0;i<5;i++){const z=Z-2.6+i*1.3;arch(X-.04,.62,z,.8,1.2,wood);arch(X-.03,2.5,z,.56,.7);put(box(.12,1.6,.14,cream,X-.05,2.6,z-.6))}put(box(.12,1.6,.14,cream,X-.05,2.6,Z+3.2));
    put(box(.3,.9,4,red,X+.15,h+.45,Z));gable(X-.02,h+.9,Z,4.2,.8,cream,.3);
    const s=baPlane('bapet','TEATRO PETRUZZELLI',3.4,.5,'#f4e4c4','#8a1a1a',11);s.rotation.y=-Math.PI/2;s.position.set(X-.03,h+.42,Z);WORLD.add(s);
    put(cyl(2.7,2.8,1,red,44.2,h+.5,Z,20));{const d=mesh(sphG(2.6,24,12),copper,44.2,h+.9,Z);d.scale.y=.55;put(d)}put(cyl(.3,.34,.5,cream,44.2,h+2.45,Z,10));put(sph(.16,gold,44.2,h+2.85,Z))}
  // ---- Teatro Margherita, standing in the water of the old port
  {const X=40.98,Z=42,h=2.8;put(box(3.9,h,3.9,red,43,h/2,Z));put(box(4.05,.16,4.05,cream,43,h,Z));for(const z of[40.45,43.55]){put(box(.7,h+.9,.7,cream,41.3,(h+.9)/2,z));const d=mesh(sphG(.36,14,8),copper,41.3,h+.95,z);put(d)}
    for(let i=0;i<3;i++){const z=Z-.9+i*.9;arch(X-.04,.6,z,.6,1.15,wood);arch(X-.03,1.83,z,.44,.4)}for(const z of[40.2,41.3,42.6,43.8])for(const x of[41.3,43,44.6])put(cyl(.08,.08,.5,wood,x,-.15,z,6));
    const c=mesh(sphG(1.4,18,9),cream,43,h,Z);c.scale.y=.5;put(c);const s=baPlane('bamar','TEATRO MARGHERITA',2.4,.34,'#f4e4c4','#8a1a1a',10);s.rotation.y=-Math.PI/2;s.position.set(X-.06,h-.25,Z);WORLD.add(s)}
  // ---- Arco Basso: a low stone arch bridging the narrowest point of the orecchiette lane
  {const open=(x,y)=>!isSolid(cell(x+.5,y+.5));let best=null;for(let x=14;x<=20;x++){let a=32;if(!open(x,a))a=open(x,31)?31:33;if(!open(x,a))continue;let b=a;while(open(x,a-1)&&a>28)a--;while(open(x,b+1)&&b<37)b++;if(!best||b-a<best.b-best.a)best={x,a,b}}
    if(best){const x=best.x,z0=best.a,z1=best.b+1,w=z1-z0,c=(z0+z1)/2,h=w/2+.2,sh=new THREE.Shape();sh.moveTo(-h,0);sh.lineTo(-w/2+.08,0);sh.lineTo(-w/2+.08,1.25);sh.quadraticCurveTo(-w/2+.08,1.85,0,1.85);sh.quadraticCurveTo(w/2-.08,1.85,w/2-.08,1.25);sh.lineTo(w/2-.08,0);sh.lineTo(h,0);sh.lineTo(h,2.75);sh.lineTo(-h,2.75);sh.lineTo(-h,0);
      const k=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:false,curveSegments:16}),st2);k.rotation.y=Math.PI/2;k.position.set(x+.25,0,c);put(k);put(box(.66,.12,w+.5,st,x+.5,2.8,c));
      for(const [px,ry]of[[x+.24,-Math.PI/2],[x+.76,Math.PI/2]]){const sg=baPlane('baarc','ARCO BASSO',.9,.26,'#f8f4ea','#1a1a3a',18);sg.rotation.y=ry;sg.position.set(px,2.3,c);WORLD.add(sg)}}}
  // ---- the orecchiette boards
  for(const b of BAST.boards){const m=baBoard();m.position.set(b.x,0,b.y);WORLD.add(m)}
  // ---- the sea, and the blue and white boats of N'derr'a la lanza
  const wt=T3(BAWATER).clone();wt.wrapS=wt.wrapT=THREE.RepeatWrapping;wt.repeat.set(60,60);wt.needsUpdate=true;
  const sea=new THREE.Mesh(new THREE.PlaneGeometry(130,150),new THREE.MeshStandardMaterial({map:wt,roughness:.2,metalness:.1,emissive:0x063a58,emissiveIntensity:.5}));sea.rotation.x=-Math.PI/2;sea.position.set(95,-.09,20);sea.receiveShadow=true;WORLD.add(sea);
  const hull=std(0xf4f4f2,.4),blue=std(0x1a5aaa,.5),redh=std(0xc83a2a,.5);let n=0;
  for(const [x,z]of[[46.2,45.5],[46.8,49.6],[48.3,48.4],[45.6,43.3],[50.5,46],[52.5,44],[47,39],[49.5,37],[14,4],[9,9],[52,15],[47,10]]){if(x<stato.MW&&z<stato.MH&&cell(x,z)!=='W')continue;const c=n++%3===2?redh:blue;put(box(1.1,.2,.42,hull,x,.02,z));put(box(1.14,.07,.46,c,x,.11,z));put(box(.3,.12,.3,c,x-.25,.2,z));put(cyl(.012,.012,.9,wood,x+.2,.55,z,6))}
  for(const m of mergeByMat(list))WORLD.add(m);
  // the open door: glow, arrow and sign
  {const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(25.5,1.0,15.5);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cone=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cone.rotation.x=Math.PI;ar.add(cone,box(.15,.4,.15,gm,0,.4,0));ar.position.set(24.9,2,15.5);
    const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(24.9,3,15.5);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);BAFX={wt,door:F,gulls:[]}}
  panni(.22,523);
  // gulls over the old port
  {const white=new THREE.MeshLambertMaterial({color:0xf8f8f8,emissive:0x303038,side:THREE.DoubleSide}),grey=new THREE.MeshLambertMaterial({color:0x8a929c,side:THREE.DoubleSide});
    for(let i=0;i<7;i++){const b=new THREE.Group(),body=sph(.09,white);body.scale.set(2,.8,.8);b.add(body,sph(.055,white,.2,.04,0));const wings=[];for(const s of[-1,1]){const w=new THREE.Group();w.add(box(.16,.01,.34,white,0,0,s*.2),box(.12,.011,.16,grey,-.02,0,s*.43));b.add(w);wings.push([w,s])}b.traverse(o=>{if(o.isMesh)o.castShadow=false});WORLD.add(b);BAFX.gulls.push({g:b,wings,i})}}}

// run once, in the order listed in main.js
export function avvia(){
// ---------- Bari: models, pickups, burrata, rolling pins, the orecchiette boards and the city in 3D ----------
CGLB.ba=['signora','pescatore','parente','postofisso'];
{const W=MODELS.w,man=(n,h)=>()=>fromGLB(n,W,h,true);
  Object.assign(MODELS,{si:man('signora',1.22),pp:man('pescatore',1.04),pa:man('parente',1.05)})}
CITIES.ba.vl=BASAY;
Object.assign(WAKE,{si:()=>{snd(320,.09,'square',.07);snd(280,.1,'square',.06,0,.12);const q=frase(stato.C.brag);talk(q,'i');if(stato.msgT<=0)stato.say('«'+q+'»',1.8)},pp:()=>{noise(.18,.12,900,100);baCry('pp')},pa:()=>{[523,659,784].forEach((f,i)=>snd(f,.12,'triangle',.08,0,i*.1));baCry('pa')}});
// Checco's lines are spoken too, whenever a permanent job is picked up
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='ba'){const q=stato.C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q,'za')}}}
{const h0=stato.hurtP;stato.hurtP=function(n,sx,sy,tier){h0(n,sx,sy,tier);if(stato.C.id!=='ba'||stato.state!=='play')return;const f=foes.find(f=>!f.dead&&Math.hypot(f.x-sx,f.y-sy)<.05);
  if(f&&f.k==='pa'){P.fed=2.4;stato.say('Ti ha infilato un piatto di pasta: adesso vai piano!',1.8)}else if(f&&f.k==='pp')noise(.25,.2,1200,80);
  if((BAST.cry||0)<=0&&Math.random()<.5){BAST.cry=6;const q=frase(BASAY.banfi);talk(q,'banfi');stato.say('«'+q+'»',1.8)}}}
CITIES.ba.pickUp=function(it){const k=it.k;if(k==='o'||k==='x'){P.raf=k==='o'?11:0;P.ric=k==='x'?11:0;stato.say(k==='o'?'Orecchiette a raffica!':'Ricci di mare: pungono il triplo!',2)}else if(k==='r'&&P.hp<100){P.hp=100;stato.say('Riso, patate e cozze: salute piena!',2)}else return false;
  it.got=true;[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
// ---- the burrata: whoever is near the splash gets a face full of cream and sees nothing for a while
{const sh=stato.shoot;stato.shoot=function(){const n=stato.shots.length;sh();if(stato.C.id!=='ba'||stato.shots.length<=n)return;const s=stato.shots[stato.shots.length-1],k=P.ric>0?'x':P.raf>0?'o':'b';s.kind=k;s.dmg=k==='x'?3:k==='o'?1:2;
  if(k==='b'){P.cd=.34;BAST.live.push(s);noise(.12,.08,700,120)}else if(k==='o'){P.cd=.075;P.ammo++;const a=(Math.random()-.5)*.09,c=Math.cos(a),q=Math.sin(a),vx=s.vx;s.vx=vx*c-s.vy*q;s.vy=vx*q+s.vy*c;updHud()}else P.cd=.24}}
CITIES.ba.onNew=function(){BAST={cry:3,live:[],splats:[],boards:[]};P.raf=P.ric=P.fed=0;P.slow=1;
  const used=[];for(const [hx,hy]of BABOARDS){let best=null,bd=9;for(let y=(hy|0)-2;y<=(hy|0)+2;y++)for(let x=(hx|0)-2;x<=(hx|0)+2;x++){const d=Math.hypot(x+.5-hx,y+.5-hy);if(d<bd&&!isSolid(cell(x,y))&&!used.some(u=>Math.hypot(u[0]-x,u[1]-y)<1.5)){bd=d;best=[x,y]}}
    if(best){used.push(best);BAST.boards.push({x:best[0]+.5,y:best[1]+.5,done:false,m:null})}}};
CITIES.ba.onUpdate=function(dt){BAST.cry-=dt;P.fed=Math.max(0,(P.fed||0)-dt);P.slow=P.fed>0?.6:1;
  if(P.raf>0){P.raf-=dt;if(P.raf<=0)stato.say('Orecchiette finite: si torna alla burrata',1.6)}if(P.ric>0){P.ric-=dt;if(P.ric<=0)stato.say('Ricci finiti: si torna alla burrata',1.6)}
  BAST.live=BAST.live.filter(s=>{if(stato.shots.includes(s))return true;baSplash(s);return false});
  for(const f of foes){if(f.dead||!(f.blind>0))continue;f.blind-=dt;f.cd=Math.max(f.cd,.6);f.wind=0;f.x=f.bx;f.y=f.by;if(Math.random()<dt*9)stato.parts.push({x:f.x+(Math.random()-.5)*.2,y:f.y+(Math.random()-.5)*.2,z:f.z+f.hs*.9,vx:0,vy:0,vz:-.2,life:.4,col:0xffffffff,g:2})}
  for(const b of BAST.boards){if(b.done||Math.hypot(b.x-P.x,b.y-P.y)>.42)continue;b.done=true;noise(.3,.22,800,90);snd(160,.2,'square',.07,-80);burst(b.x,b.y,.1,22,[0xff90dcf4,0xff70c0e8],1.8,.6);
    for(const f of foes)if(!f.dead&&f.k==='si'&&Math.hypot(f.x-b.x,f.y-b.y)<13){f.awake=true;f.sp=ST.si.sp*1.5}const q=frase(BAORE);talk(q,'i');stato.say('«'+q+'» Le signore sono furiose',2.6)}
  for(const s of BAST.splats){s.t-=dt;s.m.material.opacity=Math.min(1,s.t*2.5);if(s.t<=0){if(s.m.parent)s.m.parent.remove(s.m);s.m.material.dispose()}}BAST.splats=BAST.splats.filter(s=>s.t>0)};
Object.assign(PROPS,{
  bapal(){const g=new THREE.Group(),tr=std(0x7a5a34,.95),lf=std(0x3a7a2a,.8,0,{side:THREE.DoubleSide});for(let i=0;i<9;i++)g.add(cyl(.075-i*.003,.09-i*.003,.25,tr,0,.125+i*.24,0,9));
    for(let i=0;i<9;i++){const a=i/9*6.28,p=new THREE.Group(),l1=box(.5,.012,.17,lf,.25,0,0),l2=box(.42,.01,.1,lf,.66,-.1,0);l2.rotation.z=-.55;p.add(l1,l2);p.position.y=2.25;p.rotation.y=a;p.rotation.z=.25-(i%2)*.2;g.add(p)}
    g.add(sph(.14,std(0x8a6a2a,.9),0,2.22,0),cyl(.22,.25,.14,std(0xece2c8,.9),0,.07,0,14));return g},
  batav(){const g=new THREE.Group(),top=std(0xd8d0c0,.5),steel=std(0x8a9098,.4,.8),red=std(0xc82a1a,.6),beer=std(0x6a3a10,.15,.2,{emissive:0x2a1400}),lab=std(0xf4f0e0,.6);
    g.add(cyl(.26,.26,.03,top,0,.47,0,20),cyl(.025,.025,.46,steel,0,.23,0,8),cyl(.13,.15,.025,steel,0,.012,0,14));for(const [x,z]of[[.09,.04],[-.07,-.08],[-.04,.11]])g.add(cyl(.028,.028,.13,beer,x,.55,z,10),cyl(.012,.026,.05,beer,x,.64,z,8),cyl(.029,.029,.04,lab,x,.55,z,10));
    for(const s of[-1,1]){g.add(box(.24,.03,.24,red,s*.45,.28,0),box(.03,.34,.24,red,s*.57,.46,0));for(const z of[-.1,.1])for(const x of[-.1,.1])g.add(cyl(.012,.012,.28,steel,s*.45+x,.14,z,5))}return g},
  basedia(){const g=new THREE.Group(),wood=std(0x6a4020,.8),straw=std(0xd8b868,.95);g.add(box(.3,.04,.3,straw,0,.3,0),box(.3,.2,.03,wood,0,.55,-.14));for(const x of[-.13,.13])for(const z of[-.13,.13])g.add(cyl(.018,.018,z<0?.68:.3,wood,x,z<0?.34:.15,z,6));return g},
  baape(){const g=new THREE.Group(),blue=std(0x1a6ab8,.45),tyre=std(0x14141a,.8),glass=std(0x9ac8e0,.1,.5),ice=std(0xeaf6fc,.3),oct=std(0x8a2a5a,.35),fish=std(0x9ab0c0,.3,.5);
    g.add(box(.36,.42,.5,blue,-.38,.4,0),box(.02,.18,.38,glass,-.57,.5,0),box(.7,.2,.54,blue,.18,.3,0),box(.64,.04,.48,ice,.18,.42,0));for(const [x,z]of[[-.44,0],[.3,.27],[.3,-.27]]){const w=cyl(.12,.12,.07,tyre,x,.12,z,14);w.rotation.x=Math.PI/2;g.add(w)}
    for(let i=0;i<9;i++){const b=sph(.045,i%2?oct:fish,-.08+(i%3)*.2,.46,-.14+(i/3|0)*.14);b.scale.set(1.6,.6,.8);b.rotation.y=i;g.add(b)}
    const s=baPlane('baap','CRUDO DI MARE',.66,.16,'#f4ecd8','#1a3a8a',14);s.position.set(.18,.3,.276);g.add(s);return g},
  baprem(){const g=new THREE.Group(),post=std(0x3a3a40,.6,.4);for(const x of[-.9,.9])g.add(cyl(.025,.03,1.9,post,x,.95,0,8));const s=baPlane('baprm','N’DERR’A LA LANZA',1.9,.3,'#1a4a8a','#ffffff',13);s.position.set(0,1.85,0);const b=s.clone();b.rotation.y=Math.PI;g.add(s,b);return g}});
CITIES.ba.onRender=function(t){if(!BAFX)return;BAFX.wt.offset.set(t*.018,Math.sin(t*.4)*.02);const F=BAFX.door;F.visible=stato.doorOpen;if(stato.doorOpen){F.userData.ar.position.y=2+Math.sin(t*4)*.18;F.userData.ar.rotation.y=t*2;F.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}
  for(const q of BAFX.gulls){const a=t*(.14+q.i*.012)+q.i*1.7,r=7+q.i*1.3;q.g.position.set(40+Math.cos(a)*r,4.5+q.i*.35+Math.sin(t*.7+q.i)*.3,34+Math.sin(a)*r*1.4);q.g.rotation.y=-a-Math.PI/2;for(const [w,s]of q.wings)w.rotation.x=s*Math.sin(t*5+q.i)*.55}
  const S=stato.ENTS.userData.shots;stato.shots.forEach((s,i)=>{const u=S[i]&&S[i].userData;if(!u||!u.b)return;const k=s.kind||'b';u.b.visible=k==='b';u.o.visible=k==='o';u.x.visible=k==='x';if(k==='b')S[i].rotation.set(Math.sin(t*14)*.2,t*3,Math.cos(t*14)*.2)})};
}

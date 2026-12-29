import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {rnd, TS, speck} from './01-opzioni.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';
import {pick} from '../citta/milano/01-dati.js';
import {hsh} from './03b-carica-mappa.js';
import {WORLD, warm, fBox, fQuad, balcone, mulC, geo, box, cyl, sph, mergeByMat, PROPS} from './06-render-base.js';
import {std, mesh} from './07-nemici-3d.js';
import {roofQuad} from './11-grafica.js';
import {FORME} from './30-strada.js';

// ================= v21: one architecture per city (upper floors drawn over the ground floors we already had) =================
function upper(t,base,fn){const g=t.c.getContext('2d');g.save();g.setTransform(TS,0,0,TS,0,0);g.clearRect(0,0,64,64);g.fillStyle=base;g.fillRect(0,0,64,64);speck(g,0,0,64,64,420,['#0002','#fff2']);fn(g);g.restore();return t}

const R0=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};

// Milano: sober stone palazzi, three tall windows per floor, rustication and heavy cornices
const MIC={'#e2b866':'#c9b48a','#c8c2b6':'#b9b8b4','#dca690':'#bfae9c','#e8dcc4':'#d6cfc0'};

// ---- the matching relief
const floors=(h,fn)=>{for(let k=stato.primoPiano||1;k<Math.floor(h);k++)fn(k+1,k)};

const eaveBrackets=(D,x,y,dx,dy,h,col)=>{for(let i=0;i<6;i++){const u=(i+.5)/6;fBox(D,x,y,dx,dy,u-.022,u+.022,h-.2,h-.1,0,.12,col)}};

const tiles=(D,RF,x,y,dx,dy,h,w,h2)=>{roofQuad(RF,x,y,dx,dy,h,mulC([1,1,1],w),[[0,0],[2,0],[2,1.4],[0,1.4]]);if(h2%5===0){const u=.3+(h2>>4)%4*.12;fBox(D,x,y,dx,dy,u-.06,u+.06,h+.1,h+.72,-.42,-.3,mulC([.62,.3,.2],w))}};

// ---- washing strung across the narrow alleys
const PEZZI=new Map(),TELE=new Map();
// one piece of washing, one unit wide and high, with its hem on the line
function capo(i,colore){let g=PEZZI.get(i),m=TELE.get(colore);
  if(!g){g=new THREE.ShapeGeometry(new THREE.Shape(FORME[i][1].map(([x,y])=>new THREE.Vector2(x/64,(64-y)/60))));PEZZI.set(i,g)}
  if(!m)TELE.set(colore,m=new THREE.MeshStandardMaterial({color:colore,side:THREE.DoubleSide,roughness:.95}));
  return new THREE.Mesh(g,m)}
export function panni(dens,sd){const list=[],line=std(0xdddddd,.6),lay=new Set(stato.C.facades);stato.seed=sd;for(let y=1;y<stato.MH-1;y++)for(let x=1;x<stato.MW-1;x++){if(stato.map[y][x]!=='.'||rnd()>dens)continue;
    const ew=lay.has(stato.map[y][x-1])&&lay.has(stato.map[y][x+1]),ns=lay.has(stato.map[y-1][x])&&lay.has(stato.map[y+1][x]);if(!ew&&!ns)continue;
    const h=1.9+rnd()*.7,w=new THREE.Group();w.add(box(1,.008,.008,line,0,h,0));for(let i=0;i<4;i++){const ph=.18+rnd()*.14,m=capo((rnd()*FORME.length)|0,pick([0xf4f4f4,0xd83a3a,0x3a7ad8,0xf0d040,0xf0a0c0,0x3aa05a,0xf4f4f4]));m.scale.set(.19,ph,1);m.position.set(-.45+i*.24,h-ph,0);w.add(m)}
    w.position.set(x+.5,0,y+.5);w.rotation.y=ew?0:Math.PI/2;w.updateMatrixWorld(true);w.traverse(o=>{if(o.isMesh)list.push([o,o.matrixWorld.clone()])})}
  for(const m of mergeByMat(list)){m.castShadow=false;WORLD.add(m)}}

// run once, in the order listed in main.js
export function avvia(){
// Venezia: Gothic ogee arches, the quadrifora of the piano nobile, white Istrian stone, brick showing through
{const old=stato.veFacade_;stato.veFacade_=(base,lower)=>upper(old(base,lower),base,g=>{
  for(let i=0;i<3;i++){const x=rnd()*48|0,y=rnd()*52|0;for(let j=0;j<4;j++)R0(g,'#9a4a34',x+(j%2)*3,y+j*3,8,2)}
  R0(g,'#f0ebdf',0,0,64,2);R0(g,'#f0ebdf',0,33,64,2);
  const ogee=(x,y,w,h)=>{const path=(d)=>{g.beginPath();g.moveTo(x-d,y+h+d);g.lineTo(x-d,y+w*.6);g.quadraticCurveTo(x-d,y+w*.1,x+w/2,y-w*.45-d*1.6);g.quadraticCurveTo(x+w+d,y+w*.1,x+w+d,y+w*.6);g.lineTo(x+w+d,y+h+d);g.closePath()};
    g.fillStyle='#f4efe4';path(1.6);g.fill();g.fillStyle=rnd()<.25?'#f0b860':'#1c2a34';path(0);g.fill();R0(g,'#f4efe4',x+w/2-.4,y+2,.8,h-2)};
  R0(g,'#f4efe4',9,9,46,2);for(const x of[11,22.5,34,45.5])ogee(x,14,8,15);R0(g,'#f4efe4',8,29,48,3);for(let x=10;x<56;x+=4)R0(g,'#b8b0a0',x,30,1.4,2);
  for(const x of[9,43]){ogee(x,44,11,14);R0(g,'#f4efe4',x-3,58,17,2.5);if(rnd()<.45){R0(g,'#8a2a22',x-4.5,45,3,13);R0(g,'#8a2a22',x+12.5,45,3,13)}}
  g.fillStyle='#f4efe4';g.beginPath();g.arc(32,48,5,0,7);g.fill();g.fillStyle='#1c2a34';g.beginPath();g.arc(32,48,3.4,0,7);g.fill();R0(g,'#f4efe4',31.6,44.6,.8,6.8);R0(g,'#f4efe4',28.6,47.6,6.8,.8)})}
{const old=stato.miFacade_;stato.miFacade_=(base,lower)=>{const b=MIC[base]||base;return upper(old(b,lower),b,g=>{
  for(let y=3;y<64;y+=5)R0(g,'#0000001c',0,y,64,.7);R0(g,'#eae6dc',0,0,64,4);R0(g,'#0004',0,4,64,1);R0(g,'#eae6dc',0,32,64,3);R0(g,'#0003',0,35,64,1);
  for(const y of[10,41])for(const x of[7,27,47]){R0(g,'#e8e3d8',x-2,y-2,14,22);g.fillStyle='#e8e3d8';g.beginPath();g.moveTo(x-3,y-2);g.lineTo(x+5,y-6);g.lineTo(x+13,y-2);g.fill();R0(g,'#26333f',x,y,10,19);R0(g,'#7c94a8',x,y,10,5);R0(g,'#e8e3d8',x+4.6,y,.8,19);R0(g,'#e8e3d8',x,y+7,10,.8);
    for(let i=0;i<=10;i+=2)R0(g,'#2a2a2c',x+i,y+13,.6,6);R0(g,'#2a2a2c',x-1,y+13,12,.8)}})}}
// Roma: warm ochre and terracotta, travertine frames, green persiane, the odd ivy
{const old=stato.rmFacade_;stato.rmFacade_=(base,lower)=>upper(old(base,lower),base,g=>{
  for(let i=0;i<7;i++){g.fillStyle=rnd()<.5?'#0000000f':'#ffffff14';g.beginPath();g.ellipse(rnd()*64,rnd()*64,5+rnd()*9,3+rnd()*7,0,0,7);g.fill()}
  R0(g,'#efe4cc',0,0,64,5);R0(g,'#c8b894',0,5,64,1.5);R0(g,'#efe4cc',0,33,64,2);
  for(const y of[11,40])for(const x of[11,40]){R0(g,'#efe4cc',x-3,y-5,19,3);R0(g,'#efe4cc',x-1.5,y-2,16,22);const shut=rnd()<.3;R0(g,shut?'#3f6a48':'#2a2420',x,y,13,19);
    if(shut){for(let i=y+1;i<y+19;i+=2)R0(g,'#2c4c34',x,i,13,.8);R0(g,'#24402c',x+6,y,1,19)}else{R0(g,'#e8dcc0',x+6,y,1,19);R0(g,'#e8dcc0',x,y+8,13,1);for(const sx of[x-6.5,x+14.5]){R0(g,'#3f6a48',sx,y,5,19);for(let i=y+1;i<y+19;i+=2)R0(g,'#2c4c34',sx,i,5,.8)}}
    R0(g,'#efe4cc',x-3,y+20,19,2.5)}
  if(rnd()<.45){const x=rnd()<.5?2:58;for(let i=0;i<110;i++){g.fillStyle=rnd()<.5?'#3c6a2a':'#58883a';g.fillRect(x+rnd()*6-2+Math.sin(i*.1)*2,rnd()*64,2.2,2.2)}}})}
// Palermo: peeling plaster over tufa, tall balcony doors, pot-bellied wrought iron, washing
{const old=stato.paFacade_;stato.paFacade_=(base,lower)=>upper(old(base,lower),base,g=>{
  for(let i=0;i<4;i++){const x=rnd()*52,y=rnd()*52;g.save();g.beginPath();g.ellipse(x+6,y+6,4+rnd()*8,3+rnd()*6,rnd()*3,0,7);g.clip();R0(g,'#b89a6a',x-8,y-8,30,30);for(let j=-6;j<22;j+=4)for(let k=-8;k<22;k+=7)R0(g,'#a2845a',x+k+(j%8?3:0),y+j,6,3);g.restore()}
  R0(g,'#e8d8b4',0,0,64,3);
  for(const y of[6,37])for(const x of[10,40]){R0(g,'#e6d4ae',x-2,y-2,18,27);R0(g,rnd()<.5?'#5a7a5a':'#6a4a30',x,y,14,24);for(let i=y+2;i<y+24;i+=2.4)R0(g,'#0005',x,i,14,.7);R0(g,'#1c140c',x+6.6,y,.8,24);
    g.strokeStyle='#1a1a1c';g.lineWidth=.8;for(let i=-4;i<=18;i+=2.6){g.beginPath();g.moveTo(x+i,y+13);g.bezierCurveTo(x+i,y+17,x+i+(i<7?-3:3),y+22,x+i,y+25);g.stroke()}R0(g,'#1a1a1c',x-5,y+12.5,24,1);R0(g,'#cbb890',x-6,y+25,26,2)
    if(rnd()<.35)for(let k=0;k<4;k++){g.fillStyle=['#e84a4a','#4a8ae8','#f4f4f4','#f0d040'][rnd()*4|0];g.fillRect(x-2+k*5,y+14,3.6,5+rnd()*4)}}})}
CITIES.ve.lay=CITIES.mi.lay=CITIES.rm.lay=CITIES.pa.lay='na';
CITIES.ve.det=(D,RL,RF,x,y,dx,dy,h,l,eave)=>{const w=warm(l),st=mulC([.97,.95,.9],w),h2=hsh(x*3+dx,y*5+dy);
  floors(h,yt=>{fBox(D,x,y,dx,dy,0,1,yt-.04,yt,0,.035,st);if(balcone(x,y,dx,dy,yt,true)){fBox(D,x,y,dx,dy,.12,.88,yt-.52,yt-.47,0,.13,st);
    for(let u=.15;u<.86;u+=.1)fBox(D,x,y,dx,dy,u,u+.03,yt-.47,yt-.37,.09,.12,st);fBox(D,x,y,dx,dy,.12,.88,yt-.37,yt-.345,.08,.13,st);}
    for(const a of[9/64,43/64])fBox(D,x,y,dx,dy,a-.05,a+.22,yt-.945,yt-.915,0,.07,st)});
  if(eave){eaveBrackets(D,x,y,dx,dy,h,st);tiles(D,RF,x,y,dx,dy,h,w,h2)}};
CITIES.mi.det=(D,RL,RF,x,y,dx,dy,h,l,eave)=>{const w=warm(l),st=mulC([.92,.9,.86],w),ir=mulC([.14,.14,.15],w);
  floors(h,yt=>{fBox(D,x,y,dx,dy,0,1,yt-.52,yt-.47,0,.07,st);for(const r of[10,41])for(const wx of[7,27,47]){const a=wx/64,b=(wx+10)/64,top=yt-(r-2)/64;fBox(D,x,y,dx,dy,a-.04,b+.04,top,top+.035,0,.06,st);fBox(D,x,y,dx,dy,a-.035,b+.035,yt-(r+21)/64,yt-(r+19)/64,0,.05,st);
      fBox(D,x,y,dx,dy,a-.02,b+.02,yt-(r+13)/64,yt-(r+12)/64,.04,.055,ir)}});
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.12,h,0,.16,st);fBox(D,x,y,dx,dy,0,1,h,h+.3,-.1,.02,st);fBox(D,x,y,dx,dy,0,1,h+.3,h+.34,-.12,.05,st)}};
CITIES.rm.det=(D,RL,RF,x,y,dx,dy,h,l,eave)=>{const w=warm(l),st=mulC([.95,.9,.78],w),gr=mulC([.24,.42,.28],w),h2=hsh(x*3+dx,y*5+dy);
  floors(h,yt=>{for(const r of[11,40])for(const wx of[11,40]){const a=wx/64,b=(wx+13)/64,top=yt-(r-2)/64,bot=yt-(r+20)/64;fBox(D,x,y,dx,dy,a-.05,b+.05,top+.02,top+.06,0,.08,st);fBox(D,x,y,dx,dy,a-.04,b+.04,bot-.035,bot,0,.07,st);
      if((h2>>(r+wx))&1){fBox(D,x,y,dx,dy,a-.11,a-.02,bot,top-.03,0,.035,gr);fBox(D,x,y,dx,dy,b+.02,b+.11,bot,top-.03,0,.035,gr)}}});
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.14,h-.02,0,.14,st);eaveBrackets(D,x,y,dx,dy,h-.04,st);tiles(D,RF,x,y,dx,dy,h,w,h2)}};
CITIES.pa.det=(D,RL,RF,x,y,dx,dy,h,l,eave)=>{const w=warm(l),st=mulC([.9,.82,.64],w),ir=mulC([.13,.12,.12],w),h2=hsh(x*3+dx,y*5+dy);
  floors(h,yt=>{for(const r of[6,37])for(const wx of[10,40]){const a=wx/64-.08,b=(wx+14)/64+.08,by=yt-(r+27)/64,m=(a+b)/2;if(!balcone(x,y,dx,dy,r+wx*3+yt*7,((h2>>(r+wx))&7)!==0))continue;
      fBox(D,x,y,dx,dy,a,b,by-.03,by,0,.17,st);for(const s of[-.55,.55])fBox(D,x,y,dx,dy,m+s*(b-a)/2-.03,m+s*(b-a)/2+.03,by-.08,by-.03,0,.1,st);
      // the railing swells out at knee height
      const c=[1,1,1],rows=[[by,.15],[by+.05,.215],[by+.11,.2],[by+.19,.16]];for(let i=0;i<3;i++)fQuad(RL,x,y,dx,dy,a+.005,b-.005,rows[i][0],rows[i+1][0],rows[i][1],rows[i+1][1],c,[[0,i/3],[3,i/3],[3,(i+1)/3],[0,(i+1)/3]]);
      fBox(D,x,y,dx,dy,a,b,by+.19,by+.205,0,.17,ir)}});
  if(eave){fBox(D,x,y,dx,dy,0,1,h,h+.16,-.1,.04,st);if(h2%6===0)fBox(D,x,y,dx,dy,.3,.7,h+.16,h+.5,-.55,-.3,st)}};
{const o=stato.buildNapoli3d;stato.buildNapoli3d=()=>{o();panni(.42,616)}}
{const o=stato.buildPalermo3d;stato.buildPalermo3d=()=>{o();panni(.14,617)}}
// ---- Milano's skyline, above the roofs: the Unicredit spire, the Pirellone, the Bosco Verticale, Torre Velasca
{const o=stato.buildMilano3d;stato.buildMilano3d=()=>{o();const flat=c=>new THREE.MeshBasicMaterial({color:c,fog:false}),glass=flat(0x8fa6bc),gl2=flat(0xa9bccd),conc=flat(0x9a948c),green=flat(0x6f8a6a),red=flat(0xa89088);
  const tower=(x,z,fn)=>{const g=new THREE.Group();fn(g);g.position.set(x,0,z);WORLD.add(g)};
  tower(20,-16,g=>{g.add(cyl(1.6,2.2,13,glass,0,6.5,0,18),cyl(.05,.5,6,gl2,0,16,0,8),cyl(1.4,1.8,9,gl2,3,4.5,1,14));for(let y=1;y<13;y+=1.1)g.add(cyl(2.15-y*.045,2.17-y*.045,.1,gl2,0,y,0,18))});
  tower(42,-15,g=>{g.add(box(4.2,13,1.4,gl2,0,6.5,0),box(3.4,.2,1.8,conc,0,13.6,0));for(let x=-1.8;x<2;x+=.6)g.add(box(.07,13,1.45,glass,x,6.5,0))});
  tower(2,-12,g=>{for(const [dx,h]of[[0,12],[3.4,9]]){g.add(box(2.4,h,2.4,conc,dx,h/2,0));for(let y=1;y<h;y+=.8)for(let k=0;k<6;k++){const s=((k*7+y*13)|0)%5;g.add(sph(.28+s*.04,green,dx-1.3+(k%3)*1.3,y+s*.08,k<3?1.35:-1.35))}}});
  tower(60,18,g=>{g.add(box(2.6,9,2.6,red,0,4.5,0),box(3.8,4,3.8,red,0,11,0),cyl(0,2.6,2,conc,0,14,0,4));for(const s of[-1,1])g.add(box(.2,3,.2,conc,s*1.6,8.2,1.6),box(.2,3,.2,conc,s*1.6,8.2,-1.6))})}}
// ---- and Roma's: the dome of San Pietro far to the west
{const o=stato.buildRoma3d;stato.buildRoma3d=()=>{o();const m=new THREE.MeshBasicMaterial({color:0xc9b8a6,fog:false}),g=new THREE.Group();g.add(cyl(4,4.2,4,m,0,6,0,20),mesh(geo('spd',()=>new THREE.SphereGeometry(3.8,20,10,0,6.29,0,1.6)),m,0,8,0),cyl(.8,.8,1.8,m,0,12.4,0,10),cyl(0,.7,1.4,m,0,14,0,10),box(12,5,4,m,0,2.5,0));g.position.set(-28,0,10);WORLD.add(g)}}
// ---- rubbish bags that look like rubbish bags, not cannonballs
PROPS.mz=()=>{const g=new THREE.Group();g.userData.salta=true;const cols=[0x39566a,0x3f6a48,0x55565e,0x39566a],bag=(x,z,r,i)=>{const m=std(cols[i%4],.38,.15);const b=mesh(geo('bag'+r,()=>{const q=new THREE.IcosahedronGeometry(r,2),p=q.attributes.position;for(let k=0;k<p.count;k++){const vx=p.getX(k),vy=p.getY(k),vz=p.getZ(k),n=1+.13*Math.sin(vx*47+vz*31)*Math.cos(vy*39),top=vy>r*.55?1+(vy-r*.55)/r*.9:1;p.setXYZ(k,vx*n/top,Math.max(vy,-r*.7)*(vy>0?top:1),vz*n/top)}q.computeVertexNormals();return q}),m,x,r*.68,z);b.rotation.y=i*1.7;g.add(b);
    const kn=cyl(r*.2,r*.06,r*.28,std(0xe8c020,.6),x,r*1.9,z,7);g.add(kn)};
  bag(-.15,.05,.17,0);bag(.13,-.08,.19,1);bag(.03,.17,.14,2);bag(.24,.16,.12,3);g.add(box(.12,.04,.08,std(0xd03a2a,.6),-.3,.02,.2),box(.14,.1,.12,std(0xc8a070,.9),-.26,.05,-.18));return g};
CITIES.mi.expo=.9;
CITIES.mi.hemiI=1.45;
CITIES.mi.sunI=2.1;
}

import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {WORLD} from './06-render-base.js';
import {isSolid, cell, obs} from './04-stato-audio-input.js';
import {quota} from './28-rilievo.js';

// ================= what stands on sloping streets =================
// The second half of the rules of 28-rilievo.js: each triangle of a building, and each thing that moves, is told where
// it stands (`aPiede`), so it rises in one piece instead of bending with the ground. It works for any city with
// `rilievo`. All of `rilievo.case` is optional: `piani` (rectangles to keep in one piece, for what the plan does not
// show, like the towers of a gate), `fianchi` (side wall colour per wall letter), `zoccolo` (stone of the bases) and `inMezzo` (keep the rectangles at the
// height of their middle, for wide monuments that would otherwise stand on a tall wall).

const LATI=[[1,0],[-1,0],[0,1],[0,-1]];
const SPORTO=.35;    // how far balconies, cornices and shutters stick out of their wall

const scelte=()=>stato.C.rilievo.case||{};
const monumento=c=>c==='Z'||c==='M'||!!stato.C.mdl?.[c];
let PIANI=[];       // the rectangles of the city on screen: its own first, then one around each monument of the plan

function trovaPiani(){const visti=new Set(),out=[...(scelte().piani||[])];
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){if(!monumento(cell(x,y))||visti.has(y*stato.MW+x))continue;
    const r=[x,y,x+1,y+1],da=[[x,y]];visti.add(y*stato.MW+x);
    while(da.length){const [i,j]=da.pop();r[0]=Math.min(r[0],i);r[1]=Math.min(r[1],j);r[2]=Math.max(r[2],i+1);r[3]=Math.max(r[3],j+1);
      for(const [dx,dy]of LATI){const k=(j+dy)*stato.MW+i+dx;if(monumento(cell(i+dx,j+dy))&&!visti.has(k)){visti.add(k);da.push([i+dx,j+dy])}}}
    out.push(r)}
  return out}
const muro=(x,y)=>{const c=cell(x,y);return isSolid(c)&&c!=='W'&&c!=='#'};
const casa=(x,y)=>muro(x,y)||cell(x,y)==='p';
const piano=(x,z)=>PIANI.find(([x0,y0,x1,y1])=>x>x0-SPORTO&&x<x1+SPORTO&&z>y0-SPORTO&&z<y1+SPORTO);

// the highest point of the street along a building (a cell or a rectangle of them): standing there, no door, window
// or sign ends up under the road, and the stone base shows where the street is lower
function soglia([x0,y0,x1,y1]){let su=[(x0+x1)/2,(y0+y1)/2],h=-1;
  const prova=(fx,fy,a,b)=>{if(casa(fx,fy))return;for(const q of[a,b])if(quota(...q)>h){h=quota(...q);su=q}};
  for(let x=x0;x<x1;x++){prova(x,y0-1,[x,y0],[x+1,y0]);prova(x,y1,[x,y1],[x+1,y1])}
  for(let y=y0;y<y1;y++){prova(x0-1,y,[x0,y],[x0,y+1]);prova(x1,y,[x1,y],[x1,y+1])}
  return su}

// the point of the plan whose height the house of cell (x,y) stands at. A portico stands on its own middle, and the
// shops behind it stand level with it
const PIEDI=new Map();
export function piede(x,y){const k=y*stato.MW+x;let p=PIEDI.get(k);if(!p)PIEDI.set(k,p=cercaPiede(x,y));return p}
function cercaPiede(x,y){const r=piano(x+.5,y+.5);if(r)return scelte().inMezzo?[(r[0]+r[2])/2,(r[1]+r[3])/2]:soglia(r);
  if(cell(x,y)==='p')return[x+.5,y+.5];
  const portici=LATI.filter(([dx,dy])=>cell(x+dx,y+dy)==='p').map(([dx,dy])=>[x+dx+.5,y+dy+.5]);
  return portici.length?portici.reduce((a,b)=>quota(...b)>quota(...a)?b:a):soglia([x,y,x+1,y+1])}

// ---- the stone base: wherever a building reaches the ground, a plinth goes down from its level foot to the street
const SOTTO=.15;
const PILA=10/64;     // how much of each end of an arch picture is the pillar: the rest is the opening
function basi(){const tinta={muro:0x9a989c,pilastro:stato.C.colCol||0xd8d4cc,filo:0x6a6870,...scelte().zoccolo},pos=[],nor=[],col=[],piedi=[],k=new THREE.Color();
  const lungo=(a,b,l)=>{const d=Math.hypot(b.x-a.x,b.z-a.z)||1;return[(b.x-a.x)/d*l,(b.z-a.z)/d*l]};
  // the top stays with the house, the bottom follows the street; a darker ledge marks the level line
  const quadro=(a,b,n,p,y,sotto,su,sporge,c)=>{if((b.x-a.x)*n.z<(b.z-a.z)*n.x)[a,b]=[b,a];
    // it runs past both ends by as much as it stands out: at a corner the two sides meet, with no slit to the sky
    const [tx,tz]=lungo(a,b,sporge),u=[a.x+n.x*sporge-tx,a.z+n.z*sporge-tz],v=[b.x+n.x*sporge+tx,b.z+n.z*sporge+tz];k.set(c);
    for(const [[x,z],alto]of[[u,0],[v,0],[v,1],[u,0],[v,1],[u,1]]){pos.push(x,alto?y[1]:y[0],z);nor.push(n.x,0,n.z);col.push(k.r,k.g,k.b);piedi.push(p[0],p[1],alto?su:sotto)}};
  // the top of the ledge: without it, looking down you see into the house between the ledge and the wall
  const tappo=(a,b,n,p,y,sporge,c)=>{k.set(c);const [tx,tz]=lungo(a,b,sporge);for(const [q,d]of[[a,0],[b,0],[b,1],[a,0],[b,1],[a,1]]){const s=q===a?-d:d;pos.push(q.x+n.x*sporge*d+tx*s,y,q.z+n.z*sporge*d+tz*s);nor.push(0,1,0);col.push(k.r,k.g,k.b);piedi.push(p[0],p[1],1)}};
  // the stone goes a little under the road, which curves where the stone's own bottom edge runs straight
  const lato=(a,b,n,p,pietra)=>{quadro(a,b,n,p,[-SOTTO,0],0,1,.008,pietra);quadro(a,b,n,p,[-.035,.012],1,1,.018,tinta.filo);tappo(a,b,n,p,.012,.018,tinta.filo)};
  return{ // the bottom edge a-b of a wall of the house at p, facing n
    muro(a,b,n,p,arco){if(!arco)return lato(a,b,n,p,tinta.muro);const t=new THREE.Vector3(),q=new THREE.Vector3();
      for(const [da,al]of[[0,PILA],[1-PILA,1]])lato(t.lerpVectors(a,b,da),q.lerpVectors(a,b,al),n,p,tinta.pilastro)},
    pilastro(a,b,n,p){lato(a,b,n,p,tinta.pilastro)},
    mesh(){const g=new THREE.BufferGeometry();for(const [k,a]of[['position',pos],['normal',nor],['color',col],['aPiede',piedi]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,3));
      const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));m.receiveShadow=true;m.frustumCulled=false;return m}}}

// the house a point belongs to: the cell it is in, or the wall it sticks out of; null in the open street
function diChi(x,z){const i=Math.floor(x),j=Math.floor(z);if(casa(i,j))return piede(i,j);
  // the nearest wall, not the first one found: a cornice must not take the height of the house beside its own
  let vicino=SPORTO,p=null;for(const [dx,dy]of LATI){const u=dx?(dx>0?i+1-x:x-i):(dy>0?j+1-z:z-j);if(u<vicino&&casa(i+dx,j+dy)){vicino=u;p=piede(i+dx,j+dy)}}
  return p||(piano(x,z)?piede(i,j):null)}

const A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),D=new THREE.Vector3(),N=new THREE.Vector3(),M=new THREE.Matrix4();

const AL_SUOLO=.002;

// a mesh can hold monuments from all over the city (they are merged by material), so it is looked at triangle by triangle
function segna(o,zoccolo){const g=o.geometry;
  if(g.attributes.aPiede)return;   // whoever built it has already stood it with its house
  if(o.isInstancedMesh){if(!g.boundingBox)g.computeBoundingBox();const a=new Float32Array(o.count*3),box=new THREE.Box3();
    for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);A.setFromMatrixPosition(M);const p=diChi(A.x,A.z);if(!p)continue;a.set([p[0],p[1],1],i*3);
      const {min,max}=box.copy(g.boundingBox).applyMatrix4(M);if(min.y>AL_SUOLO)continue;   // the pillars of the porticoes
      const v=[[min.x,min.z],[max.x,min.z],[max.x,max.z],[min.x,max.z]].map(([x,z])=>new THREE.Vector3(x,0,z));
      [[0,-1],[1,0],[0,1],[-1,0]].forEach(([x,z],k)=>zoccolo.pilastro(v[k],v[(k+1)%4],N.set(x,0,z),p))}
    o.geometry=g.clone();o.geometry.setAttribute('aPiede',new THREE.InstancedBufferAttribute(a,3));return}
  o.updateWorldMatrix(true,false);const pos=g.attributes.position,idx=g.index,n=idx?idx.count:pos.count,a=new Float32Array(pos.count*3);
  for(let t=0;t<n;t+=3){const v=[0,1,2].map(k=>idx?idx.getX(t+k):t+k),P=[A,B,C];
    P.forEach((q,k)=>q.fromBufferAttribute(pos,v[k]).applyMatrix4(o.matrixWorld));
    if(Math.max(A.y,B.y,C.y)<.05)continue;                      // paving follows the slope
    N.subVectors(C,B).cross(D.subVectors(A,B)).normalize();
    const x=(A.x+B.x+C.x)/3,z=(A.z+B.z+C.z)/3;
    if(cell(Math.floor(x-N.x*.15),Math.floor(z-N.z*.15))==='W')continue;   // a river parapet follows the street, even next to a house
    const p=diChi(x-N.x*.15,z-N.z*.15)||diChi(x,z);
    if(!p)continue;for(const i of v)a.set([p[0],p[1],1],i*3);
    const giu=P.filter(q=>q.y<AL_SUOLO);if(giu.length===2&&Math.abs(N.y)<.3)zoccolo.muro(giu[0],giu[1],N,p,o.material.alphaTest>0)}
  o.geometry=g.clone();o.geometry.setAttribute('aPiede',new THREE.BufferAttribute(a,3))}

// for things added after the city is built: they stand with the house at (x,z)
export function appoggia(obj,x,z){const p=stato.C.rilievo&&diChi(x,z);if(!p)return;
  obj.traverse(o=>{if(!o.isMesh)return;const n=o.geometry.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([p[0],p[1],1],i*3);
    o.geometry=o.geometry.clone();o.geometry.setAttribute('aPiede',new THREE.BufferAttribute(a,3))})}

// people, pickups and things thrown stand upright: each part keeps the height at its own centre. Vehicles and flat
// shadows are left to lie on the road
const inPiedi=new WeakSet();
// the fixed props are merged across the whole city: each triangle stands on the spot of the prop it belongs to
function arreda(m){const g=m.geometry,pos=g.attributes.position,idx=g.index,n=idx?idx.count:pos.count,a=new Float32Array(pos.count*3);
  for(let t=0;t<n;t+=3){const v=[0,1,2].map(k=>idx?idx.getX(t+k):t+k);let x=0,z=0;for(const i of v){x+=pos.getX(i)/3;z+=pos.getZ(i)/3}
    let p=null,vicino=1e9;for(const o of obs){const d=(o.x-x)**2+(o.y-z)**2;if(d<vicino){vicino=d;p=o}}
    for(const i of v)a.set([p.x,p.y,1],i*3)}
  g.setAttribute('aPiede',new THREE.BufferAttribute(a,3))}
function raddrizza(){const mezzi=new Set(stato.CARS.map(c=>c.obj));
  for(const o of stato.ENTS?.children||[]){if(mezzi.has(o)||inPiedi.has(o))continue;
    if(o.userData.fermi){arreda(o);inPiedi.add(o);continue}
    o.traverse(m=>{if(!m.isMesh||m.isInstancedMesh)return;const g=m.geometry;if(g.attributes.aPiede)return;
      if(!g.boundingBox)g.computeBoundingBox();if(g.boundingBox.max.y-g.boundingBox.min.y<.01)return;
      const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a[i*3+2]=2;g.setAttribute('aPiede',new THREE.BufferAttribute(a,3))});
    if(o.children.length||o.isMesh)inPiedi.add(o)}}

// where two neighbours stand at different heights a strip is left open: the side wall above the lower roof, and
// under the porticoes the step between a ceiling and the next one or the shop front
function fianchi(){const tinte={other:0xb8b0a0,volta:0x8a5a30,...scelte().fianchi},volta=stato.C.portici||1,
  // the height the house was really built at: taken from its letter, a two storey house would get strips up to a third one, in the air
  alt=(c,x,y)=>stato.CIME.get(y*stato.MW+x)??(stato.C.alti?.includes(c)?stato.C.piani(x,y):stato.C.ht?.[c]||stato.C.wh?.[c]||3),pos=[],col=[],nor=[],piedi=[],k=new THREE.Color();
  const striscia=(x,y,dx,dy,giu,su,tinta)=>{const p=piede(x,y),cx=x+.5+dx*.5,cz=y+.5+dy*.5,rx=dy*.5,rz=-dx*.5;
    const l=[cx-rx,giu,cz-rz],r=[cx+rx,giu,cz+rz],R=[cx+rx,su,cz+rz],L=[cx-rx,su,cz-rz];k.set(tinta);
    for(const v of[l,r,R,l,R,L]){pos.push(...v);nor.push(dx,0,dy);col.push(k.r,k.g,k.b);piedi.push(p[0],p[1],1)}};
  for(let y=1;y<stato.MH-1;y++)for(let x=1;x<stato.MW-1;x++){const c=cell(x,y);if(!casa(x,y)||c==='Z')continue;
    // a house with no face on any street was never built: a strip on it would hang in the air
    if(c!=='p'&&!stato.CIME.has(y*stato.MW+x))continue;const h=quota(...piede(x,y));
    for(const [dx,dy]of LATI){const n=cell(x+dx,y+dy);if(!casa(x+dx,y+dy))continue;const salto=h-quota(...piede(x+dx,y+dy));
      if(c==='p'){if(salto>=.02)striscia(x,y,dx,dy,volta-salto,volta,n==='p'?tinte.volta:tinte[n]??tinte.other)}
      // a house or a church taller than its neighbour has a side to show even where the street is level
      else if(n!=='p'){const mio=alt(c,x,y),giu=Math.max(0,Math.min(mio,alt(n,x+dx,y+dy)-salto));if(mio-giu>.02)striscia(x,y,dx,dy,giu,mio,tinte[c]??tinte.other)}}}
  const g=new THREE.BufferGeometry();for(const [n,a]of[['position',pos],['normal',nor],['color',col],['aPiede',piedi]])g.setAttribute(n,new THREE.Float32BufferAttribute(a,3));
  return new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}))}

// run once, in the order listed in main.js: after the blocks are merged
export function avvia(){
  const costruisci=stato.buildWorld;
  stato.buildWorld=function(){costruisci();if(!stato.C.rilievo)return;PIANI=trovaPiani();PIEDI.clear();
    const zoccolo=basi();for(const o of[...WORLD.children])o.traverse(m=>{if(m.isMesh)segna(m,zoccolo)});
    WORLD.add(zoccolo.mesh(),fianchi())};
  const r3=stato.render3d;stato.render3d=function(now){if(stato.C.rilievo)raddrizza();r3(now)};
}

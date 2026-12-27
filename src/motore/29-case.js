import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {WORLD} from './06-render-base.js';
import {isSolid, cell} from './04-stato-audio-input.js';
import {quota} from './28-rilievo.js';

// ================= upright houses on sloping streets =================
// On its own the slope of 28-rilievo.js bends every vertex, so floors, balconies and arches lean with the street.
// Here each triangle of a building is told which house it belongs to (`aPiede`), and the house stays level.
// A city asks for it with `rilievo.case:{piani,fianchi}`.

const LATI=[[1,0],[-1,0],[0,1],[0,-1]];
const GRANDE=30;     // wider than this is scenery (the sea), not a building
const SPORTO=.35;    // how far balconies, cornices and shutters stick out of their wall

const piani=()=>stato.C.rilievo.case.piani;
const muro=(x,y)=>{const c=cell(x,y);return isSolid(c)&&c!=='W'&&c!=='#'};
const casa=(x,y)=>muro(x,y)||cell(x,y)==='p';
const piano=(x,z)=>piani().find(([x0,y0,x1,y1])=>x>x0-SPORTO&&x<x1+SPORTO&&z>y0-SPORTO&&z<y1+SPORTO);

// the point of the plan on which the house of cell (x,y) stands; a portico stands with the house behind it
function piede(x,y){const r=piano(x+.5,y+.5);if(r)return[(r[0]+r[2])/2,(r[1]+r[3])/2];
  if(cell(x,y)==='p'){const d=LATI.find(([dx,dy])=>muro(x+dx,y+dy));if(d)return[x+d[0]+.5,y+d[1]+.5]}
  return[x+.5,y+.5]}

// the house a point belongs to: the cell it is in, or the wall it sticks out of; null in the open street
function diChi(x,z){const i=Math.floor(x),j=Math.floor(z);if(casa(i,j))return piede(i,j);
  for(const [dx,dy]of LATI){const u=dx?(dx>0?i+1-x:x-i):(dy>0?j+1-z:z-j);if(u<SPORTO&&casa(i+dx,j+dy))return piede(i+dx,j+dy)}
  return piano(x,z)?piede(i,j):null}

const A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3(),N=new THREE.Vector3(),M=new THREE.Matrix4();

function segna(o){const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox;if(b.max.x-b.min.x>GRANDE)return;
  if(o.isInstancedMesh){const a=new Float32Array(o.count*3);for(let i=0;i<o.count;i++){o.getMatrixAt(i,M);A.setFromMatrixPosition(M);const p=diChi(A.x,A.z);if(p)a.set([p[0],p[1],1],i*3)}
    o.geometry=g.clone();o.geometry.setAttribute('aPiede',new THREE.InstancedBufferAttribute(a,3));return}
  o.updateWorldMatrix(true,false);const pos=g.attributes.position,idx=g.index,n=idx?idx.count:pos.count,a=new Float32Array(pos.count*3);
  for(let t=0;t<n;t+=3){const v=[0,1,2].map(k=>idx?idx.getX(t+k):t+k);
    [A,B,C].forEach((P,k)=>P.fromBufferAttribute(pos,v[k]).applyMatrix4(o.matrixWorld));
    if(Math.max(A.y,B.y,C.y)<.05)continue;                      // paving follows the slope
    N.subVectors(C,B).cross(A.clone().sub(B)).normalize();
    const x=(A.x+B.x+C.x)/3,z=(A.z+B.z+C.z)/3,p=diChi(x-N.x*.15,z-N.z*.15)||diChi(x,z);
    if(p)for(const i of v)a.set([p[0],p[1],1],i*3)}
  o.geometry=g.clone();o.geometry.setAttribute('aPiede',new THREE.BufferAttribute(a,3))}

// for things added after the city is built: they stand with the house at (x,z)
export function appoggia(obj,x,z){const p=stato.C.rilievo?.case&&diChi(x,z);if(!p)return;
  obj.traverse(o=>{if(!o.isMesh)return;const n=o.geometry.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([p[0],p[1],1],i*3);
    o.geometry=o.geometry.clone();o.geometry.setAttribute('aPiede',new THREE.BufferAttribute(a,3))})}

// two neighbouring houses at different heights leave a strip of side wall in sight above the lower roof
function fianchi(){const {fianchi:tinte}=stato.C.rilievo.case,alt=c=>stato.C.ht?.[c]||stato.C.wh?.[c]||3,pos=[],col=[],nor=[],piedi=[],k=new THREE.Color();
  for(let y=1;y<stato.MH-1;y++)for(let x=1;x<stato.MW-1;x++){if(!muro(x,y))continue;const c=cell(x,y),p=piede(x,y),h=quota(...p);
    for(const [dx,dy]of LATI){if(!muro(x+dx,y+dy))continue;const q=piede(x+dx,y+dy),salto=h-quota(...q);if(salto<.02)continue;
      const top=alt(c),giu=Math.max(0,Math.min(top,alt(cell(x+dx,y+dy)))-salto),cx=x+.5+dx*.5,cz=y+.5+dy*.5,rx=dy*.5,rz=-dx*.5;
      const l=[cx-rx,giu,cz-rz],r=[cx+rx,giu,cz+rz],R=[cx+rx,top,cz+rz],L=[cx-rx,top,cz-rz];k.set(tinte[c]??tinte.other);
      for(const v of[l,r,R,l,R,L]){pos.push(...v);nor.push(dx,0,dy);col.push(k.r,k.g,k.b);piedi.push(p[0],p[1],1)}}}
  const g=new THREE.BufferGeometry();for(const [n,a]of[['position',pos],['normal',nor],['color',col],['aPiede',piedi]])g.setAttribute(n,new THREE.Float32BufferAttribute(a,3));
  return new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}))}

// run once, in the order listed in main.js: after the blocks are merged
export function avvia(){
  const costruisci=stato.buildWorld;
  stato.buildWorld=function(){costruisci();if(!stato.C.rilievo?.case)return;
    for(const o of[...WORLD.children])o.traverse(m=>{if(m.isMesh)segna(m)});
    WORLD.add(fianchi())};
}

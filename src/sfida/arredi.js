import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {box, cyl, geo} from '../motore/06-render-base.js';

// ================= what the challenges put in the streets. It all lives in stato.ENTS, which every new game empties =================
const stoffa=(colore,extra)=>new THREE.MeshLambertMaterial({color:colore,side:THREE.DoubleSide,...extra});
const M={};
const mat=(colore,extra)=>M[colore]||=stoffa(colore,extra);

// is the cell a street you walk on?
export const strada=(x,y)=>'.q'.includes(stato.map[y]?.[x]??'#');

// cells across a narrow street: [[x,y],...] from wall to wall, or null where the street is wider than `largo`
export function strettoia(x,y,dx,dy,largo=3){
  const aperta=(i,j)=>'.pqB='.includes(stato.map[j]?.[i]??'#');
  let a=0,b=0;while(a<=largo&&aperta(x-(a+1)*dx,y-(a+1)*dy))a++;while(b<=largo&&aperta(x+(b+1)*dx,y+(b+1)*dy))b++;
  if(a+b+1>largo)return null;
  return Array.from({length:a+b+1},(_,i)=>[x+(i-a)*dx,y+(i-a)*dy])}

// a fan in sky blue, arms up, every other one with a flag; it faces +x
export function tifoso(i){
  const g=new THREE.Group(),azzurro=mat(0x2a9ae8),bianco=mat(0xf4f4f4),pelle=mat(0xd8a078),jeans=mat(0x2a3a5a);
  for(const z of[-.07,.07])g.add(cyl(.045,.05,.34,jeans,0,.17,z,8));
  g.add(cyl(.1,.12,.32,azzurro,0,.5,0,10),cyl(.104,.11,.05,bianco,0,.52,0,10),cyl(.085,.085,.14,pelle,0,.75,0,10),cyl(.09,.09,.05,azzurro,0,.84,0,10));
  for(const z of[-1,1]){const b=cyl(.028,.028,.3,pelle,0,.74,z*.17,6);b.rotation.x=z*.5;g.add(b)}
  if(i%2===0){g.add(cyl(.01,.01,.7,bianco,0,1.1,.24,5),box(.34,.22,.01,azzurro,-.18,1.34,.24),box(.34,.07,.014,bianco,-.18,1.34,.24))}
  stato.ENTS.add(g);return g}

// washing on a line, from above the head down to the knees
const PANNI=[0xf6f2ea,0xc8382a,0x3a6ab8,0xf0c040,0x4a9a6a,0xe890a8];
export function bucato(cella,dx,caso){
  const g=new THREE.Group();
  g.add(box(1,.012,.012,mat(0x3a3a3a),0,1.08,0));
  for(const k of[-.25,.25]){const h=.55+caso()*.3,m=new THREE.Mesh(geo('sf-panno',()=>new THREE.PlaneGeometry(.46,1)),mat(PANNI[caso()*PANNI.length|0]));m.scale.y=h;m.position.set(k,1.08-h/2,(caso()-.5)*.04);g.add(m)}
  g.position.set(cella[0]+.5,0,cella[1]+.5);g.rotation.y=dx?0:Math.PI/2;stato.ENTS.add(g)}

// one sheet of lagoon over the whole town
export function allagamento(){
  const m=new THREE.Mesh(geo(`sf-acqua${stato.MW}`,()=>new THREE.PlaneGeometry(stato.MW,stato.MH)),mat(0x3a8a80,{transparent:true,opacity:.42,depthWrite:false}));
  m.rotation.x=-Math.PI/2;m.position.set(stato.MW/2,.07,stato.MH/2);stato.ENTS.add(m)}

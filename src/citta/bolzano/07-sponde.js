// The far banks of the Talvera and the Isarco, beyond the edge of the map: without them the two rivers looked like
// open sea. A stone embankment, a strip of meadow with firs and poplars, and a row of Tyrolean houses behind.
// Rivers and far banks lie level while the street climbs: a wall under the street makes up the difference.
import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {texOf, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {T3} from '../../motore/06-render-base.js';

const ALTO=.22;   // the meadow stands this much above the street, over the water

let ERBA;
const prato=()=>ERBA||(ERBA=new THREE.MeshLambertMaterial({map:T3(texOf(64,64,g=>{g.fillStyle='#6f9446';g.fillRect(0,0,64,64);speck(g,0,0,64,64,900,['#3f6a2a66','#a8c46655','#2f4f2033'])}))}));

// a point of the plan where the street is flat: whatever stands "on" it stays level (see 28-rilievo.js)
const fermo=()=>[0,stato.MH];

// everything here goes into one mesh
function arreda(world){const W=stato.MW,H=stato.MH,pos=[],nor=[],col=[],piedi=[],tinta=new THREE.Color(),forme=new Map();
  const forma=(k,f)=>{let g=forme.get(k);if(!g){g=f().toNonIndexed();forme.set(k,g)}return g};
  const metti=(g,colore,x,y,z,sx,sy,sz)=>{const q=g.clone().applyMatrix4(new THREE.Matrix4().makeScale(sx,sy,sz).setPosition(x,y,z)),piede=fermo();
    tinta.set(colore);const P=q.attributes.position,N=q.attributes.normal;for(let i=0;i<P.count;i++){pos.push(P.getX(i),P.getY(i),P.getZ(i));nor.push(N.getX(i),N.getY(i),N.getZ(i));col.push(tinta.r,tinta.g,tinta.b);piedi.push(...piede,1)}};
  const cubo=forma('cubo',()=>new THREE.BoxGeometry(1,1,1)),cono=forma('cono',()=>new THREE.ConeGeometry(.5,1,7)),palla=forma('palla',()=>new THREE.IcosahedronGeometry(.5,1)),
    tetto=forma('tetto',()=>new THREE.ConeGeometry(.75,1,4).rotateY(Math.PI/4));
  // the embankment with its coping
  const argine=(x,z,lungoX)=>{metti(cubo,0x9a948a,x,(ALTO-.14)/2,z,lungoX?1:.16,ALTO+.14,lungoX?.16:1);metti(cubo,0xc8c2b4,x,ALTO+.02,z,lungoX?1:.22,.05,lungoX?.22:1)};
  for(let z=0;z<H;z++)argine(-.08,z+.5,false);
  for(let x=0;x<W;x++)argine(x+.5,H+.08,true);
  // `su(along, back)` gives the point of the plan `back` units behind a bank
  const sponda=(lungo,su,seme)=>{
    for(let a=-6,i=0;a<lungo+6;a+=1.5,i++){const h=hsh(i,seme)>>>3,[x,z]=su(a+(h%7)/10,.8+(h%23)/12),k=.8+(h%5)/8;
      if(h%3){metti(cubo,0x5a4030,x,ALTO+.15,z,.09,.3,.09);for(let j=0;j<3;j++)metti(cono,j%2?0x2f6a3a:0x285c34,x,ALTO+(.5+j*.32)*k,z,(.85-j*.2)*k,.6*k,(.85-j*.2)*k)}
      else{metti(cubo,0x6a5040,x,ALTO+.25,z,.1,.5,.1);metti(palla,h%2?0x5c8a38:0x76a040,x,ALTO+.85*k,z,.9*k,1.2*k,.9*k)}}
    for(let a=-8,i=0;a<lungo+8;a+=3.1,i++){const h=hsh(seme,i)>>>3,[x,z]=su(a+(h%9)/10,4.6+(h%31)/10),alto=1.3+(h%11)/9,
        muro=[0xf0d890,0xe8a890,0xb8d0b0,0xf0e8d8,0xd8c0a0][h%5];
      metti(cubo,muro,x,ALTO+alto/2,z,2,alto,2);metti(tetto,h%4?0xa84a30:0x6a3a28,x,ALTO+alto+.45,z,2.2,.9,2.2);
      for(let piano=.4;piano<alto-.2;piano+=.55)for(const d of[-.55,0,.55]){const [fx,fz]=su(a+(h%9)/10+d,3.58+(h%31)/10);metti(cubo,0x3a4a5a,fx,ALTO+piano,fz,.26,.3,.26)}}};
  // the city's own side of the Talvera: a wall from the water up to the street, wherever the street is above it
  const x=5,pietra=tinta.set(0x8c867c).toArray(),north=-8;
  for(let z=north;z<H-3;z+=.25)for(const [dz,y,suStrada]of[[0,-.12,0],[.25,-.12,0],[.25,0,1],[0,-.12,0],[.25,0,1],[0,0,1]]){
    pos.push(x,y,z+dz);nor.push(-1,0,0);col.push(...pietra);piedi.push(...fermo(),suStrada?0:1)}
  sponda(H,(a,d)=>[-d,a],3);
  sponda(W,(a,d)=>[a,H+d],11);
  const g=new THREE.BufferGeometry();for(const [n,a]of[['position',pos],['normal',nor],['color',col]])g.setAttribute(n,new THREE.Float32BufferAttribute(a,3));
  if(stato.C.rilievo)g.setAttribute('aPiede',new THREE.Float32BufferAttribute(piedi,3));
  const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));m.castShadow=m.receiveShadow=true;m.frustumCulled=false;world.add(m)}

// `qui(x,z)`: is this water cell outside the map part of a far bank? Upstream and downstream the rivers go on
export const sponde={qui:(x,z)=>x<0||z>=stato.MH,alto:ALTO,prato,arreda,fermo};

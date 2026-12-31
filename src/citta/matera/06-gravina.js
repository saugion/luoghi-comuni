// The Gravina: along the eastern edge of the plan the ground stops at a low wall, the rock drops to the stream and
// across the gorge rises the bare tableland of the Murgia, with the mouths of its old cave churches.
// The near wall follows the street as it climbs; the far side lies level.
import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {WORLD} from '../../motore/06-render-base.js';
import {BORDO} from './01-dati.js';

const FONDO=-7;

export function gravina(){const H=stato.MH,pos=[],nor=[],col=[],piedi=[],tinta=new THREE.Color(),forme=new Map();
  const forma=(k,f)=>{let g=forme.get(k);if(!g){g=f();g=g.index?g.toNonIndexed():g;forme.set(k,g)}return g};
  const cubo=forma('cubo',()=>new THREE.BoxGeometry(1,1,1)),masso=forma('masso',()=>new THREE.DodecahedronGeometry(.5));
  // `fermo` keeps a piece level while the street climbs: it is tied to the flat low end of town
  const metti=(g,colore,x,y,z,sx,sy,sz,fermo,giro=0)=>{const q=g.clone().applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,giro,0)),new THREE.Vector3(sx,sy,sz)));
    tinta.set(colore);const Pa=q.attributes.position,N=q.attributes.normal;for(let i=0;i<Pa.count;i++){pos.push(Pa.getX(i),Pa.getY(i),Pa.getZ(i));nor.push(N.getX(i),N.getY(i),N.getZ(i));col.push(tinta.r,tinta.g,tinta.b);if(fermo)piedi.push(0,H-1,1);else piedi.push(0,0,0)}};
  const ROCCE=[0xc2a878,0xb29668,0xd0b888,0xa48a5e],VERDI=[0x56702c,0x6a8238,0x485e24,0x7a8a44];
  // the near side: the low wall to look over, then the rock going down, rougher as it gets deeper
  for(let y=-6;y<H+6;y++){const x=BORDO[Math.max(0,Math.min(H-1,y))],prima=BORDO[Math.max(0,Math.min(H-1,y-1))],h=hsh(y,77)>>>3;
    metti(cubo,0xc8ac7c,x+.1,.13,y+.5,.2,.26,1,false);metti(cubo,0xe0cca0,x+.1,.28,y+.5,.28,.05,1,false);
    metti(cubo,ROCCE[h%4],x+.25,(FONDO)/2,y+.5,.5,-FONDO,1,false);
    if(prima!==x)metti(cubo,ROCCE[(h>>2)%4],(x+prima)/2+.2,FONDO/2,y,Math.abs(x-prima)+.4,-FONDO,.3,false);
    for(let k=0;k<6;k++){const q=hsh(y*7+k,19)>>>4;metti(masso,ROCCE[q%4],x+.55+k*.55+(q%5)/10,-.9-k*1.05,y+(q%9)/9,1.3+(q%3)*.3,1.2+(q%4)*.25,1.4,false,q)}
    if(h%2)metti(masso,VERDI[h%4],x+1+(h%13)/6,-1.3-(h%13)/4,y+.5,.9,.6,.9,false,h)}
  // the bottom of the gorge and the stream
  metti(cubo,0x6a7c3c,66,FONDO-.2,H/2,52,.4,H+220,true);metti(cubo,0x3a7488,66,FONDO+.03,H/2,1.6,.05,H+220,true);
  // across: the cliff of the Murgia, level with the city, and the plateau behind it
  for(let z=-30,i=0;z<H+30;z+=1.8,i++)for(let k=0;k<6;k++){const q=hsh(i*11+k,41)>>>4,x=75-k*1.35+Math.sin(z*.13)*2.5+(q%7)/6;
    metti(masso,ROCCE[q%4],x,-.6-k*1.15+(q%5)/8,z+(q%3)/3,3.2,2+(q%4)*.3,2.8,true,q);
    if(q%3===0)metti(masso,VERDI[q%4],x-1.1,-.2-k*1.15,z,1.4,.9,1.3,true,q);
    if(k>0&&k<4&&q%13===0){metti(cubo,0x1a120a,x-1.55,-.6-k*1.15,z,.3,.55,.7,true);metti(cubo,0xd8c498,x-1.55,-.28-k*1.15,z,.36,.12,.85,true)}}
  metti(cubo,0x8c8c54,98,-.75,H/2,48,1.2,H+220,true);
  for(let i=0;i<150;i++){const q=hsh(i,5)>>>3,r=hsh(i,9)>>>3,x=77+(q%380)/10,z=-28+(r%(H*10+560))/10;
    metti(masso,i%3?VERDI[q%4]:ROCCE[r%4],x,-.1+(q%5)/20,z,.5+(q%4)*.25,.35+(r%3)*.2,.5+(r%4)*.25,true,q)}
  const g=new THREE.BufferGeometry();for(const [n,a]of[['position',pos],['normal',nor],['color',col],['aPiede',piedi]])g.setAttribute(n,new THREE.Float32BufferAttribute(a,3));
  const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true}));m.receiveShadow=true;m.frustumCulled=false;WORLD.add(m)}

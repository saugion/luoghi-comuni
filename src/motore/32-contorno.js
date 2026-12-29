// Beyond the edge of the map: the ground (or the river) goes on to the horizon, so a street never ends in the void.
// A city asks for it with `contorno:{}`; with `contorno:{acqua:()=>material}` it also gets water on its 'W' cells
// (only north of `seaY`, where the city has no sea of its own). With `sponde` a river gets its far bank: where
// `sponde.qui(x,z)` says so there is meadow instead of water, and `sponde.arreda(world)` builds what stands on it.
import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {lmAt} from './04-stato-audio-input.js';
import {warm, GB} from './06-render-base.js';

const FUORI=40,VICINO=8;   // how far the ground goes, and how far it is laid cell by cell (slopes need it)

// `terra(floor)` gives the builder that draws with that floor's texture
export function contorno(world,terra){const c=stato.C.contorno;if(!c)return;
  const W=stato.MW,H=stato.MH,acqua=new GB(),prato=new GB(),stretto=(v,n)=>Math.max(0,Math.min(n-1,v));
  const lastra=(x0,z0,x1,z1)=>{const x=stretto(x0,W),y=stretto(z0,H),ch=stato.map[y][x],dentro=x0>=0&&z0>=0&&x0<W&&z0<H;
    if(dentro&&ch!=='W')return;
    if(ch==='W'&&!dentro&&c.sponde?.qui(x0,z0)){const col=[1,1,1],y=c.sponde.alto;
      prato.quad([x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0],[[x0,-z1],[x1,-z1],[x1,-z0],[x0,-z0]],[col,col,col,col]);return}
    if(ch==='W'){if(c.acqua&&z0<(stato.C.seaY??Infinity)){const col=[1,1,1];acqua.quad([x0,-.08,z1],[x1,-.08,z1],[x1,-.08,z0],[x0,-.08,z0],[[0,0],[1,0],[1,1],[0,1]],[col,col,col,col])}return}
    const col=warm(lmAt(x+.5,y+.5)*.9);
    terra(stato.FT[y*W+x]).quad([x0,0,z1],[x1,0,z1],[x1,0,z0],[x0,0,z0],[[x0,-z1],[x1,-z1],[x1,-z0],[x0,-z0]],[col,col,col,col])};
  for(let z=-VICINO;z<H+VICINO;z++)for(let x=-VICINO;x<W+VICINO;x++)lastra(x,z,x+1,z+1);
  // the far ring, in wide slabs
  const passo=(a,n)=>a<-VICINO||a>=n+VICINO?FUORI-VICINO:4;
  for(let z=-FUORI;z<H+VICINO;z+=z<-VICINO?FUORI-VICINO:4)for(let x=-FUORI;x<W+VICINO;x+=x<-VICINO?FUORI-VICINO:4){
    const x1=x+passo(x,W),z1=z+passo(z,H);if(x>=-VICINO&&x<W+VICINO&&z>=-VICINO&&z<H+VICINO)continue;lastra(x,z,x1,z1)}
  // on a slope the ground follows the street, but a river with its far bank lies level
  const posa=(gb,mat)=>{if(!gb.p.length)return;const m=gb.mesh(mat);
    if(c.sponde&&stato.C.rilievo){const f=c.sponde.fermo();m.geometry.setAttribute('aPiede',new THREE.Float32BufferAttribute(Array.from({length:gb.p.length/3},()=>[...f,1]).flat(),3));m.frustumCulled=false}
    world.add(m)};
  if(acqua.p.length)posa(acqua,c.acqua());
  if(prato.p.length)posa(prato,c.sponde.prato());
  c.sponde?.arreda(world)}

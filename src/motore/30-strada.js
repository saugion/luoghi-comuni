import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {texOf} from './01-opzioni.js';
import {hsh} from './03b-carica-mappa.js';
import {cell, N4} from './04-stato-audio-input.js';
import {WORLD, GB, fBox} from './06-render-base.js';
import {hitScan} from './12-collisioni.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';

// A city's street: houses that differ from their neighbours, small cobbles, shop signs and whatever hangs on the walls.
// Everything is plain coloured boxes welded into one mesh per square of the city, plus one for the solid things and one for the signs.
// Each city describes its own street: {muri, tinte, pavimento(), insegne, fondi, quota, arreda(B,pali,f,insegna)}

const LATO=13,CASA=3;                       // side of a square, and width of a house front, in cells
export const PIETRA=[.45,.4,.33],FERRO=[.05,.05,.06],LEGNO=[.16,.07,.03],FOGLIE=[.06,.2,.05],COTTO=[.42,.13,.06],VETRO=[.04,.03,.06],LUCE=[1,.62,.22];
const STRADA=c=>c==='.'||c==='q'||c==='=';

// which house a face belongs to: the same for CASA cells in a row
const casa=(x,y,dx,dy)=>hsh(((dx?y:x)/CASA|0)+(dx?x:y)*31,dx*3+dy*7+11)>>>3;

// street fronts: the portico arches, and the house walls that look straight onto the street
function fronti(muri){const out=[];for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){const c=cell(x,y),portico=c==='p';
  if(!portico&&!muri.includes(c))continue;
  for(const [dx,dy]of N4)if(STRADA(cell(x+dx,y+dy)))out.push({x,y,dx,dy,portico,cella:(dx?y:x)%CASA,n:casa(x,y,dx,dy),h:hsh(x*5+dx,y*9+dy)>>>2})}
  return out}

// ---- each house gets its own shade: the colours of the picture are multiplied, at no cost
function tingi(tinte){for(const o of WORLD.children){const m=o.material;if(!o.isMesh||o.isInstancedMesh||!m.map||!m.isMeshStandardMaterial)continue;
  const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,c=o.geometry.attributes.color;if(!c||p.count%4)continue;
  for(let i=0;i<p.count;i+=4){const nx=Math.round(n.getX(i)),nz=Math.round(n.getZ(i));if(!nx&&!nz)continue;
    let cx=0,cz=0;for(let k=0;k<4;k++){cx+=p.getX(i+k)/4;cz+=p.getZ(i+k)/4}
    let x=Math.floor(cx-nx*.2),y=Math.floor(cz-nz*.2);const t=tinte[casa(x,y,nx,nz)%tinte.length];
    for(let k=0;k<4;k++)c.setXYZ(i+k,c.getX(i+k)*t[0],c.getY(i+k)*t[1],c.getZ(i+k)*t[2])}}}

// all the signs of a city share one picture, one row each
const ATLANTI=new Map();
function atlante(stile){let a=ATLANTI.get(stile);if(a)return a;const {insegne,fondi}=stile,t=texOf(96,24*insegne.length,g=>insegne.forEach((s,i)=>{const y=i*24;g.fillStyle=fondi[i%fondi.length];g.fillRect(0,y,96,24);
    g.strokeStyle='#e8c46a';g.lineWidth=1.5;g.strokeRect(2,y+2,92,20);g.fillStyle='#ffe4a0';g.font=`900 ${s.length>8?11:13}px Rubik,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,48,y+13,86)}));
  a=new THREE.CanvasTexture(t.c);a.colorSpace=THREE.SRGBColorSpace;a.anisotropy=8;ATLANTI.set(stile,a);return a}

function vesti(stile){
  tingi(stile.tinte);
  const quadrati=new Map(),pali=new GB(),segni=new GB(),N=stile.insegne.length,q0=stile.quota,q1=q0+.245;
  // a sign that sticks out from the wall; its two faces are drawn from opposite ends, so neither reads backwards
  const insegna=({x,y,dx,dy},i)=>{const cx=x+.5+dx*.5,cz=y+.5+dy*.5,P=(d,v)=>[cx+dx*d,v,cz+dy*d],v0=1-(i+1)/N,v1=1-i/N,uno=[1,1,1];
    for(const [a,b]of[[.04,.52],[.52,.04]])segni.quad(P(a,q0),P(b,q0),P(b,q1),P(a,q1),[[0,v0],[1,v0],[1,v1],[0,v1]],[uno,uno,uno,uno])};
  for(const f of fronti(stile.muri)){const k=(f.y/LATO|0)*16+(f.x/LATO|0);let b=quadrati.get(k);if(!b)quadrati.set(k,b=new GB());
    const su=g=>(...a)=>fBox(g,f.x,f.y,f.dx,f.dy,...a);stile.arreda(su(b),su(pali),f,insegna)}
  const tinta=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85});
  // whatever is already bright (lit panes, lanterns) shines by itself
  tinta.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vColor.rgb*step(.95,vColor.r)*step(vColor.b,.4)*1.1;')};
  tinta.customProgramCacheKey=()=>'strada';
  for(const b of quadrati.values()){const m=b.mesh(tinta);m.receiveShadow=true;m.castShadow=!matchMedia('(pointer:coarse)').matches;WORLD.add(m)}
  if(pali.p.length){const solidi=pali.mesh(tinta);solidi.receiveShadow=true;WORLD.add(solidi);hitScan(solidi)}
  const a=atlante(stile),m=segni.mesh(new THREE.MeshStandardMaterial({map:a,emissive:0xffffff,emissiveMap:a,emissiveIntensity:.45,roughness:.7}));m.castShadow=false;WORLD.add(m)}

// dresses the street of one city every time its world is built
export function installa(id,stile){
  const costruisci=stato.buildWorld;let fatto=false;
  stato.buildWorld=function(){
    const qui=stato.C.id===id;
    if(qui&&!fatto){fatto=true;CITIES[id].floors[0]=stile.pavimento();stato.FT&&(stato.C.floors=CITIES[id].floors)}
    costruisci();if(qui)vesti(stile)};
}

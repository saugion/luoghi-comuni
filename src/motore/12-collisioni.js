import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {VBR} from '../citta/venezia/01-dati.js';
import {P, obs} from './04-stato-audio-input.js';
import {blocked} from './05-logica.js';
import {WORLD, PROPS} from './06-render-base.js';

// ================= solid things: whatever is drawn between shin and chest height stops the player =================
// The finished city is rasterised once into a fine grid, so columns, statues, stalls and lamp posts are solid exactly where they look solid.
const HQ=16;

const HLO=.13;

const HHI=.55;

const HR=.16;

// in HIT: 1 is solid; 2 is low rubbish, solid to walk into but a jump gets over it (its model says userData.salta)
const FISSO=1,BASSO=2;
// the kinds of obstacle found to be low rubbish
export const BASSI=new Set();

let HIT=null;

export let HITC=null;

function hitMesh(o,M,tipo){const g=o.geometry,p=g.attributes.position;if(!g.boundingBox)g.computeBoundingBox();const bb=g.boundingBox.clone().applyMatrix4(M);if(bb.min.y>HHI||bb.max.y<HLO)return;
  const ix=g.index,n=ix?ix.count:p.count,e=M.elements,A=p.array,S=p.isInterleavedBufferAttribute?0:3,W=stato.MW*HQ,H=stato.MH*HQ,T=[0,0,0,0,0,0,0,0,0],line=(x0,z0,x1,z1)=>{const k=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(z1-z0))*HQ*1.5)||1;if(k>2000)return;for(let i=0;i<=k;i++){const x=(x0+(x1-x0)*i/k)*HQ|0,z=(z0+(z1-z0)*i/k)*HQ|0;if(x>=0&&z>=0&&x<W&&z<H)HIT[z*W+x]=tipo===FISSO?FISSO:HIT[z*W+x]||BASSO}};
  for(let i=0;i<n;i+=3){let lo=1e9,hi=-1e9;for(let k=0;k<3;k++){const v=ix?ix.array[i+k]:i+k,a=S?A[v*3]:p.getX(v),b=S?A[v*3+1]:p.getY(v),c=S?A[v*3+2]:p.getZ(v),y=e[1]*a+e[5]*b+e[9]*c+e[13];T[k*3]=e[0]*a+e[4]*b+e[8]*c+e[12];T[k*3+1]=y;T[k*3+2]=e[2]*a+e[6]*b+e[10]*c+e[14];if(y<lo)lo=y;if(y>hi)hi=y}
    if(lo>HHI||hi<HLO)continue;const q=[];   // the outline of the triangle inside the height band
    for(let k=0;k<3;k++){const a=k*3,b=(k+1)%3*3,ya=T[a+1],yb=T[b+1],d=yb-ya;let t0=0,t1=1;if(Math.abs(d)<1e-6){if(ya<HLO||ya>HHI)continue}else{const u=(HLO-ya)/d,v=(HHI-ya)/d;t0=Math.max(0,Math.min(u,v));t1=Math.min(1,Math.max(u,v));if(t0>t1)continue}
      q.push([T[a]+(T[b]-T[a])*t0,T[a+2]+(T[b+2]-T[a+2])*t0],[T[a]+(T[b]-T[a])*t1,T[a+2]+(T[b+2]-T[a+2])*t1])}
    for(let k=0;k<q.length;k++){const a=q[k],b=q[(k+1)%q.length];line(a[0],a[1],b[0],b[1])}}}

export function hitScan(root){root.updateMatrixWorld(true);const I4=new THREE.Matrix4();(function walk(o,tipo){if(!o.visible||/^(door_|glow_in|water|cascade)/.test(o.name))return;
  if(o.userData.salta)tipo=BASSO;
  if(o.isMesh&&o.geometry.attributes.position){const m=[].concat(o.material)[0];if(!(m.transparent||m.alphaTest>0)){if(o.isInstancedMesh)for(let i=0;i<o.count;i++){o.getMatrixAt(i,I4);hitMesh(o,I4.premultiply(o.matrixWorld),tipo)}else hitMesh(o,o.matrixWorld,tipo)}}o.children.forEach(c=>walk(c,tipo))})(root,FISSO)}

function hitBuild(){HIT=new Uint8Array(stato.MW*stato.MH*HQ*HQ);HITC=stato.C.id;hitScan(WORLD);for(const o of obs){const f=PROPS[o.k];if(!f)continue;const m=f(o);if(m.userData.salta)BASSI.add(o.k);m.position.set(o.x,o.z||0,o.y);hitScan(m)}
  const W=stato.MW*HQ;for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if(stato.map[y][x]==='B')for(let j=0;j<HQ;j++)HIT.fill(0,(y*HQ+j)*W+x*HQ,(y*HQ+j)*W+(x+1)*HQ);
  // bridges have their own shape and parapets: the deck and its landings stay clear
  if(stato.C.id==='ve')for(const b of VBR){const e=.6,ex=b.ax==='y'?0:e,ey=b.ax==='y'?e:0,x0=Math.max(0,(b.x0-ex)*HQ|0),x1=Math.min(W,Math.ceil((b.x1+ex)*HQ));for(let j=Math.max(0,(b.y0-ey)*HQ|0);j<Math.min(stato.MH*HQ,(b.y1+ey)*HQ);j++)HIT.fill(0,j*W+x0,j*W+x1)}}

// how many solid points are within r of x,y; `sopra` leaves out what can be jumped over
export function hits(x,y,r=HR,sopra=false){if(HITC!==stato.C.id)return 0;const W=stato.MW*HQ,H=stato.MH*HQ,R=r*HQ,cx=x*HQ,cy=y*HQ;let n=0;for(let j=Math.max(0,Math.floor(cy-R));j<=Math.min(H-1,cy+R);j++)for(let i=Math.max(0,Math.floor(cx-R));i<=Math.min(W-1,cx+R);i++)if(HIT[j*W+i]&&!(sopra&&HIT[j*W+i]===BASSO)){const dx=i+.5-cx,dy=j+.5-cy;if(dx*dx+dy*dy<R*R)n++}return n}

// run once, in the order listed in main.js
export function avvia(){
{const bw=stato.buildWorld;stato.buildWorld=function(){bw();hitBuild()};
  const tm=stato.tryMove;stato.tryMove=function(o,dx,dy,r,fly){if(o!==P)return tm(o,dx,dy,r,fly);
    // in the air, or having landed in the middle of it, low rubbish does not stop you
    stato.scavalco=P.jz>.02||hits(P.x,P.y)>hits(P.x,P.y,HR,true);
    const solid=(x,y)=>hits(x,y,HR,stato.scavalco),n0=solid(P.x,P.y),free=(x,y)=>{const n=solid(x,y);return n===0||n<n0};let moved=false;
    if(dx&&free(P.x+dx,P.y))moved=tm(P,dx,0,r,fly)||moved;if(dy&&free(P.x,P.y+dy))moved=tm(P,0,dy,r,fly)||moved;
    // walking straight into something round: slip past its side
    if(!moved&&n0===0){const l=Math.hypot(dx,dy);if(l>1e-5)for(const s of[.9,-.9]){const c=Math.cos(s),q=Math.sin(s),ax=(dx*c-dy*q)*.6,ay=(dx*q+dy*c)*.6;if(free(P.x+ax,P.y+ay)&&!blocked(P.x+ax,P.y+ay,r,fly,P.x,P.y)){P.x+=ax;P.y+=ay;moved=true;break}}}
    stato.scavalco=false;
    return moved}}
}

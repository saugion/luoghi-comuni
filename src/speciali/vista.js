import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {P, foes, cell, opaque} from '../motore/04-stato-audio-input.js';
import {CAM} from '../motore/06-render-base.js';
import {quota} from '../motore/28-rilievo.js';
import {DISEGNO} from '../citta/venezia/02-3d.js';

// ================= what the player has in front of their eyes: the targets of a special weapon =================
// cells with no height of their own count as houses, as in the baked light; a city lists in `bassi` the blocks
// ([x0,y0,x1,y1]) that are solid to walk into but low enough to see over
const PASSO=.2,ALTEZZA_CASE=2,ALTEZZA_BASSI=.35;
const altezza=(x,y,c)=>stato.C.bassi?.some(([x0,y0,x1,y1])=>x>=x0&&x<x1+1&&y>=y0&&y<y1+1)?ALTEZZA_BASSI:stato.WH[c]??ALTEZZA_CASE;

// a straight line from the eye to a point of the picture; only what rises above it hides what is behind
function scoperto(x,y,z){
  const ex=CAM.position.x,ey=CAM.position.z,ez=CAM.position.y+quota(P.x,P.y),tz=z+quota(x,y),d=Math.hypot(x-ex,y-ey);
  for(let s=PASSO;s<d-.35;s+=PASSO){const u=s/d,cx=ex+(x-ex)*u,cy=ey+(y-ey)*u,c=cell(cx,cy);
    if(opaque(c)&&altezza(cx,cy,c)+quota(cx,cy)>ez+(tz-ez)*u)return false}
  return true}

const punto=new THREE.Vector3();
// true when the point falls inside the screen; hills move the picture, so they count
function nelQuadro(x,y,z){
  punto.set(x,z+quota(x,y)-quota(P.x,P.y),y).applyMatrix4(CAM.matrixWorldInverse);
  if(punto.z>=0)return false;
  punto.applyMatrix4(CAM.projectionMatrix);
  return Math.abs(punto.x)<=1&&Math.abs(punto.y)<=1}

// seen if any of head, middle, feet or either side is both on screen and uncovered
function visto(f){
  const dx=f.x-P.x,dy=f.y-P.y,d=Math.hypot(dx,dy)||1,l=(f.ws||.5)*.4,lx=-dy/d*l,ly=dx/d*l,h=f.hs||.6,z=f.z||0;
  return[[0,0,h*.55],[0,0,h*.92],[0,0,h*.15],[lx,ly,h*.55],[-lx,-ly,h*.55]].some(([ox,oy,oz])=>
    nelQuadro(f.x+ox,f.y+oy,z+oz)&&scoperto(f.x+ox,f.y+oy,z+oz))}

// every foe the player can see, nearest first: not the ones too far to be drawn, nor those still in disguise
export function inquadrati(){
  CAM.updateMatrixWorld();
  return foes.filter(f=>!f.dead&&!f.hid&&Math.hypot(f.x-P.x,f.y-P.y)<DISEGNO&&visto(f)).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))}

// how far the street or square goes on in front of the player
export function fondo(){
  let lontano=6;
  for(let i=-3;i<=3;i++){const a=P.a+i*.12,c=Math.cos(a),s=Math.sin(a);let d=0;while(d<45&&!(opaque(cell(P.x+c*(d+.5),P.y+s*(d+.5)))))d+=.5;lontano=Math.max(lontano,d)}
  return lontano}

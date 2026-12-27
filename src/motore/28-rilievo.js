import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {P} from './04-stato-audio-input.js';

// ================= streets that climb and drop =================
// The game still plays on a flat plan: only the picture is bent, in the vertex shader, so walls, foes, shots and
// shadows need nothing of their own. Everything is drawn relative to the height under the player's feet.
// A city asks for it with `rilievo:{verso:[x,y],da,a,alto}`: the ground rises by `alto` going from `da` to `a`,
// both measured along the direction `verso` on the plan. A second slope `fianco:{verso,da,a}` rises to the same
// height along another side (a valley with mountains on two sides).
const U=new Float32Array(10);   // alto, da, a, verso x, verso y, height under the player, fianco: da, a, verso x, verso y
const SENZA_FIANCO={verso:[0,0],da:1,a:2};

const salita=(x,y,{verso,da,a})=>{const t=Math.max(0,Math.min(1,(x*verso[0]+y*verso[1]-da)/(a-da)));return t*t*(3-2*t)};
export function quota(x,y){const r=stato.C?.rilievo;return r?r.alto*Math.max(salita(x,y,r),salita(x,y,r.fianco||SENZA_FIANCO)):0}

// how much of a step the player really takes on it: less uphill, more downhill
export function pendenza(x,y,dx,dy){const l=stato.C?.rilievo?Math.hypot(dx,dy):0;return l?Math.max(.75,Math.min(1.2,1-(quota(x+dx,y+dy)-quota(x,y))/l*.8)):1}

// the sky (60 cells away) and the gun (its camera sits at the origin) are not part of the ground
const PIEGA=`
  if(uRil[0]!=0.&&cameraPosition!=vec3(0.)){vec4 rp=vec4(PUNTO,1.);
    #ifdef USE_INSTANCING
      rp=instanceMatrix*rp;
    #endif
    rp=modelMatrix*rp;
    if(length(rp.xz-cameraPosition.xz)<55.){mvPosition+=viewMatrix*vec4(0.,uRil[0]*max(smoothstep(uRil[1],uRil[2],dot(rp.xz,vec2(uRil[3],uRil[4]))),smoothstep(uRil[6],uRil[7],dot(rp.xz,vec2(uRil[8],uRil[9]))))-uRil[5],0.,0.);gl_Position=projectionMatrix*mvPosition;}}`;

// run once, in the order listed in main.js
export function avvia(){
  const C=THREE.ShaderChunk,L=THREE.ShaderLib;
  C.common='uniform float uRil[10];\n'+C.common;
  C.project_vertex+=PIEGA.replace('PUNTO','transformed');
  L.sprite.vertexShader=L.sprite.vertexShader.replace('mvPosition.xy += rotatedPosition;',PIEGA.replace('PUNTO','vec3(0.)').replace('gl_Position=projectionMatrix*mvPosition;','')+'\n\tmvPosition.xy += rotatedPosition;');
  // the depth materials are left out on purpose: shadows are worked out on the flat plan, where they are sampled
  for(const k of['basic','lambert','phong','standard','physical','points','sprite'])L[k].uniforms.uRil={value:U};

  const r3=stato.render3d;stato.render3d=function(now){const r=stato.C.rilievo;
    if(r){const v=r.fianco||SENZA_FIANCO;U.set([r.alto,r.da,r.a,...r.verso,quota(P.x,P.y),v.da,v.a,...v.verso])}else U[0]=0;
    r3(now)};
  // uphill is slower, downhill faster
  const tm=stato.tryMove;stato.tryMove=function(o,dx,dy,ra,fly){if(o===P){const k=pendenza(o.x,o.y,dx,dy);dx*=k;dy*=k}return tm(o,dx,dy,ra,fly)}}

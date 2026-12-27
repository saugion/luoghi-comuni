import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {P} from './04-stato-audio-input.js';

// ================= streets that climb and drop =================
// One set of rules for every city with slopes; a city only gives its heights, `rilievo:{verso:[x,y],da,a,alto}`:
// the ground rises by `alto` going from `da` to `a`, both measured along the direction `verso` on the plan. A second
// edge `riva:{verso,da,a}` keeps the ground low along another side too (a coast that turns a corner); a second slope
// `fianco:{verso,da,a}` climbs to the same height from another side (a valley with mountains on two sides);
// with `primo` (0 to 1) the first slope stops at that share of `alto`, so the second climbs above it.
//  - The game still plays on a flat plan: only the picture is moved, in the vertex shader.
//  - Only the ground slopes. Houses, porticoes, pillars and monuments are level and upright, with a stone base that
//    goes down to the street (29-case.js). Nothing with a picture on it is ever stretched.
//  - People and things stand upright on the slope; vehicles lie on it.
//  - The view tilts with the street; shots are not affected. Uphill is slower, downhill faster.
const U=new Float32Array(15);   // alto, da, a, verso x, verso y, height under the player, then da, a, verso x, verso y
                                // of the riva and of the fianco, and primo
const SENZA_RIVA={verso:[0,0],da:-2,a:-1},SENZA_FIANCO={verso:[0,0],da:1,a:2};

const salita=(x,y,{verso,da,a})=>{const t=Math.max(0,Math.min(1,(x*verso[0]+y*verso[1]-da)/(a-da)));return t*t*(3-2*t)};
export function quota(x,y){const r=stato.C?.rilievo;return r?r.alto*Math.max((r.primo??1)*salita(x,y,r),salita(x,y,r.fianco||SENZA_FIANCO))*salita(x,y,r.riva||SENZA_RIVA):0}

// how much of a step the player really takes on it: less uphill, more downhill
export function pendenza(x,y,dx,dy){const l=stato.C?.rilievo?Math.hypot(dx,dy):0;return l?Math.max(.75,Math.min(1.2,1-(quota(x+dx,y+dy)-quota(x,y))/l*.8)):1}

// Where buildings stand upright (see 29-case.js) a vertex carries `aPiede`, the point of the plan its house stands
// on: the whole house rises by the height there, rigid, so nothing on it leans or stretches.
const ALTEZZA=`attribute vec3 aPiede;
  float rilSalita(vec2 p,float da,float a,float x,float y){return smoothstep(da,a,dot(p,vec2(x,y)));}
  float rilAlt(vec2 p){return uRil[0]*max(uRil[14]*rilSalita(p,uRil[1],uRil[2],uRil[3],uRil[4]),rilSalita(p,uRil[10],uRil[11],uRil[12],uRil[13]))*rilSalita(p,uRil[6],uRil[7],uRil[8],uRil[9]);}
`;
// the sky (60 cells away) and the gun (its camera sits at the origin) are not part of the ground
const PIEGA=`
  if(uRil[0]!=0.&&cameraPosition!=vec3(0.)){vec4 rp=vec4(PUNTO,1.);
    #ifdef USE_INSTANCING
      rp=instanceMatrix*rp;
    #endif
    rp=modelMatrix*rp;
    if(length(rp.xz-cameraPosition.xz)<55.){vec2 dove=aPiede.z>1.5?modelMatrix[3].xz:aPiede.z>.5?aPiede.xy:rp.xz;
      float h=rilAlt(dove);
      mvPosition+=viewMatrix*vec4(0.,h-uRil[5],0.,0.);gl_Position=projectionMatrix*mvPosition;}}`;

// the eyes follow the street: up before a climb, down before a descent. Only the camera tilts, so shots keep flying
// along the ground (which is drawn bent) and a drag still looks up and down from there
let prima=0;
function inclina(now){const r=stato.C.rilievo,dt=Math.min(.1,Math.max(0,(now-prima)/1000));prima=now;
  if(!r){stato.inclina=0;return}
  const c=Math.cos(P.a),s=Math.sin(P.a),salto=quota(P.x+c*2,P.y+s*2)-quota(P.x-c*.5,P.y-s*.5);
  stato.inclina+=(Math.atan2(salto,2.5)-stato.inclina)*(1-Math.exp(-dt*6))}

// run once, in the order listed in main.js
export function avvia(){
  const C=THREE.ShaderChunk,L=THREE.ShaderLib;
  C.common='uniform float uRil[15];\n'+C.common;
  C.clipping_planes_pars_vertex+='\n'+ALTEZZA;
  C.project_vertex+=PIEGA.replace('PUNTO','transformed');
  L.sprite.vertexShader=L.sprite.vertexShader.replace('mvPosition.xy += rotatedPosition;',PIEGA.replace('PUNTO','vec3(0.)').replace('gl_Position=projectionMatrix*mvPosition;','')+'\n\tmvPosition.xy += rotatedPosition;');
  // the depth materials are left out on purpose: shadows are worked out on the flat plan, where they are sampled
  for(const k of['basic','lambert','phong','standard','physical','points','sprite'])L[k].uniforms.uRil={value:U};

  stato.inclina=0;
  const r3=stato.render3d;stato.render3d=function(now){const r=stato.C.rilievo;
    if(r){const v=r.riva||SENZA_RIVA,w=r.fianco||SENZA_FIANCO;U.set([r.alto,r.da,r.a,...r.verso,quota(P.x,P.y),v.da,v.a,...v.verso,w.da,w.a,...w.verso,r.primo??1])}else U[0]=0;
    inclina(now);r3(now)};
  // uphill is slower, downhill faster
  const tm=stato.tryMove;stato.tryMove=function(o,dx,dy,ra,fly){if(o===P){const k=pendenza(o.x,o.y,dx,dy);dx*=k;dy*=k}return tm(o,dx,dy,ra,fly)}}

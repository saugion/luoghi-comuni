import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {P, foes, cell, isSolid, covered, snd, noise, boom, addTrauma} from '../../motore/04-stato-audio-input.js';
import {burst, killFoe} from '../../motore/05-logica.js';
import {std} from '../../motore/07-nemici-3d.js';
import {talk, frase} from '../../motore/03-voci.js';

// ================= the sassaiola: every now and then stones rain down from the palaces =================
// The idea comes from the stone fights the Perugini really held every first of March. Each stone shows its shadow on
// the ground before it lands: step aside, jump clear, or get under an arch or a vault.
export const URLI=['Sassaiola!','Occhio alla testa!','Piovono sassi!','Sotto l’arco, lesti!'];
const AVVISO=1.5,RAGGIO=.55;
let S=null;

// the daily challenge has its own trouble, so the stones keep their normal pace there
const pausa=()=>9+Math.random()*6;
const libera=(x,y)=>{const c=cell(x,y);return c!=='W'&&!isSolid(c)&&!covered(x,y)};

export function avviaSassi(){S={t:12,sassi:[],scarica:0,prossimo:0}}

function lancia(){
  // the first one of each volley comes for you, the others around the way ahead
  const mira=S.prima,d=mira?0:1+Math.random()*4,a=P.a+(Math.random()-.5)*2.4,x=mira?P.x:P.x+Math.cos(a)*d,y=mira?P.y:P.y+Math.sin(a)*d;
  S.prima=false;if(libera(x,y))S.sassi.push({x,y,t:0,m:null,ombra:null})}

export function muoviSassi(dt){
  if(!S)return;
  if(S.scarica>0){S.scarica-=dt;if((S.prossimo-=dt)<=0){S.prossimo=.28;lancia()}}
  else if((S.t-=dt)<=0){
    S.t=pausa();if(covered(P.x,P.y)){S.t=2;return}
    S.scarica=2.2;S.prossimo=0;S.prima=true;const q=frase(URLI);talk(q);stato.say('«'+q+'» Guarda le ombre!',2);snd(300,.3,'square',.05,-120)}
  for(const s of S.sassi){s.t+=dt;if(s.t<AVVISO)continue;
    s.fatto=true;noise(.12,.2,500,80);addTrauma(.12);burst(s.x,s.y,.08,9,[0xff708090,0xff90a0b0,0xff506070],1.6,.45);
    if(P.tramCd<=0&&!(P.jz>.3)&&Math.hypot(s.x-P.x,s.y-P.y)<RAGGIO){P.tramCd=1;boom(true);stato.hurtP(8,s.x,s.y,.5);stato.say('Sassata! Guarda le ombre',1.4)}
    for(const f of foes)if(!f.dead&&Math.hypot(f.x-s.x,f.y-s.y)<RAGGIO)killFoe(f,'Colpito dalla sassaiola')}}

let ombraGeo,sassoGeo,ombraMat,sassoMat;
export function disegnaSassi(){
  if(!S)return;
  ombraGeo||=new THREE.CircleGeometry(RAGGIO,24);sassoGeo||=new THREE.IcosahedronGeometry(.19,0);
  ombraMat||=new THREE.MeshBasicMaterial({color:0x200c04,transparent:true,opacity:.5,depthWrite:false});sassoMat||=std(0x8a8278,.95);
  for(const s of S.sassi){
    if(s.fatto){if(s.m)stato.ENTS.remove(s.m,s.ombra);continue}
    if(!s.m){s.m=new THREE.Mesh(sassoGeo,sassoMat);s.ombra=new THREE.Mesh(ombraGeo,ombraMat);s.ombra.rotation.x=-Math.PI/2;stato.ENTS.add(s.m,s.ombra)}
    const k=Math.min(1,s.t/AVVISO);s.ombra.position.set(s.x,.025,s.y);s.ombra.scale.setScalar(.4+.6*k);
    s.m.position.set(s.x,.15+5*(1-k*k),s.y);s.m.rotation.set(s.t*6,s.t*4,0)}
  S.sassi=S.sassi.filter(s=>!s.fatto)}

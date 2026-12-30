import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {P, foes, cell, isSolid, covered, snd, noise, boom, addTrauma} from '../../motore/04-stato-audio-input.js';
import {FREEC} from '../../motore/13-casualita.js';
import {std} from '../../motore/07-nemici-3d.js';
import {box, cyl, sph, bake, WORLD} from '../../motore/06-render-base.js';
import {hitScan} from '../../motore/12-collisioni.js';
import {talk, frase} from '../../motore/03-voci.js';
import {velo} from '../../sfida/velo.js';

// ================= the bora: a whistle, then a gust that shoves you and bends the shots =================
// You are out of it behind a wall, under a portico or holding on to the ropes. It never pushes you into the sea.
// In the daily challenge (bora scura) it hardly ever stops, and throws tables, bins and umbrellas about.
export const VERSO=[-.4,.92];        // where it blows to, on the plan: down the waterfront and a little towards the sea
const SPINTA=2,DEVIA=5.5,FISCHIO=1.3,CORDA=1.6;
export const URLI=['Xe bora!','Tegnite forte!','Ocio al refolo!','La riva la xe tua, ciapela!'];
// the posts with their ropes, where there is nothing to hide behind
export const CORDE=[[17.5,32.5],[17.5,37.5],[21,30.5],[21,39.5],[12.4,10.5],[12.4,28],[12.4,41],[12.4,51.5],[8,33.5],[24.5,20.5],[34.5,16],[43,34]];
let B=null,roba=[];

const calma=()=>stato.sfida?1+Math.random():7+Math.random()*5;
const durata=()=>stato.sfida?5+Math.random()*2.5:3+Math.random();

// is there something between you and the wind?
export function riparato(x,y){
  if(covered(x,y)||CORDE.some(([a,b])=>Math.hypot(a-x,b-y)<CORDA))return true;
  for(let d=.4;d<=1.7;d+=.3){const c=cell(x-VERSO[0]*d,y-VERSO[1]*d);if(isSolid(c)&&c!=='W')return true}
  return false}

// the ropes: red posts with two sagging cords; built with the city
export function corde(){const palo=std(0xb81a1a,.6),oro=std(0xd8a830,.35,.8),canapa=std(0x6a4a24,.95),g=new THREE.Group();
  for(const [x,y]of CORDE){const p=new THREE.Group();p.add(cyl(.03,.045,.62,palo,0,.31,0,8),sph(.045,oro,0,.65,0));
    // the cords hang out on both sides, along the wind
    for(const s of[-1,1])for(const h of[.5,.3])for(let i=0;i<5;i++){const u=(i+.5)/5,q=.62*s,c=box(.018,.018,q*s/5+.012,canapa,0,h-Math.sin(u*Math.PI)*.07,q*u);p.add(c)}
    p.position.set(x,0,y);p.rotation.y=Math.atan2(VERSO[0],VERSO[1]);g.add(bake(p))}
  WORLD.add(g);hitScan(g)}

export function avviaBora(){B={fase:'calma',t:stato.sfida?3:9,detto:false};roba=[];if(stato.sfida)velo('#8aa0b8',.1)}

// what the wind carries: hats, newspapers and umbrellas, and in the challenge café tables and bins too
const COSE={
  cappello(){const g=new THREE.Group(),f=std(0x5a3418,.9);g.add(cyl(.17,.17,.02,f,0,0,0,18),cyl(.09,.11,.1,f,0,.05,0,16),cyl(.112,.112,.025,std(0xc81a20,.6),0,.02,0,16));return bake(g)},
  giornale(){const g=new THREE.Group();g.add(box(.3,.01,.22,std(0xf4f0e4,.9)),box(.26,.012,.02,std(0x222222,.9),0,0,-.07),box(.26,.012,.012,std(0x666666,.9),0,0,0));return bake(g)},
  ombrello(){const g=new THREE.Group(),t=std(0x1a2a6a,.7,0,{side:THREE.DoubleSide});const c=new THREE.Mesh(new THREE.ConeGeometry(.3,.16,8,1,true),t);c.position.y=.14;g.add(c,cyl(.01,.01,.34,std(0x8a8a92,.4,.8),0,.02,0,6));return bake(g)},
  tavolo(){const g=new THREE.Group(),m=std(0xc8ccd4,.3,.8);g.add(cyl(.24,.24,.03,m,0,.14,0,16),cyl(.025,.025,.28,m,0,0,0,8),cyl(.14,.14,.025,m,0,-.14,0,12));return bake(g)},
  bidone(){const g=new THREE.Group();g.add(cyl(.15,.13,.36,std(0x2a7a3a,.6),0,0,0,14),cyl(.165,.165,.04,std(0x1a4a24,.6),0,.2,0,14));return bake(g)}};
const PESANTI=['tavolo','bidone','ombrello'],LEGGERE=['cappello','giornale','ombrello'];

function lancia(){
  const pesante=stato.sfida&&Math.random()<.55,nomi=pesante?PESANTI:LEGGERE,cosa=nomi[Math.random()*nomi.length|0],
    lato=(Math.random()-.5)*(pesante?1.6:6),da=3+Math.random()*5,
    x=P.x-VERSO[0]*da-VERSO[1]*lato,y=P.y-VERSO[1]*da+VERSO[0]*lato;
  if(isSolid(cell(x,y))&&cell(x,y)!=='W')return;
  roba.push({cosa,pesante,x,y,z:pesante?.4:.5+Math.random()*.9,v:pesante?4.5:6,t:0,m:null})}

export function muoviBora(dt){
  if(!B)return;
  B.t-=dt;
  if(B.fase==='calma'){if(B.t<=0){B.fase='fischio';B.t=FISCHIO;snd(500,FISCHIO,'sine',.06,700);noise(FISCHIO,.1,1800,700);const q=frase(URLI);talk(q);stato.say('«'+q+'» Arriva la bora!',FISCHIO+.6)}}
  else if(B.fase==='fischio'){if(B.t<=0){B.fase='soffia';B.t=durata();B.detto=false;noise(B.t,.3,700,160);addTrauma(.15)}}
  else if(B.t<=0){B.fase='calma';B.t=calma()}
  const soffia=B.fase==='soffia',[vx,vy]=VERSO;
  if(soffia){
    if(!riparato(P.x,P.y))stato.tryMove(P,vx*SPINTA*dt,vy*SPINTA*dt,.22,false);
    else if(!B.detto){B.detto=true;stato.say('Al riparo: la bora non ti muove',1.4)}
    for(const s of stato.shots){s.vx+=vx*DEVIA*dt;s.vy+=vy*DEVIA*dt}
    for(const b of stato.bolts){b.vx+=vx*DEVIA*dt;b.vy+=vy*DEVIA*dt}
    for(const f of foes)if(!f.dead&&f.awake&&!riparato(f.x,f.y))stato.tryMove(f,vx*.5*dt,vy*.5*dt,.25,false);
    if(Math.random()<dt*(stato.sfida?5:2.5))lancia();
    for(let i=0;i<2;i++)if(Math.random()<dt*30)stato.parts.push({x:P.x-vx*3+(Math.random()-.5)*5,y:P.y-vy*3+(Math.random()-.5)*5,z:.1+Math.random()*1.2,vx:vx*8,vy:vy*8,vz:.1,life:.7,col:0xfff4f0ea,g:.3})}
  for(const o of roba){o.t+=dt;o.x+=vx*o.v*dt;o.y+=vy*o.v*dt;const c=cell(o.x,o.y);if(o.t>2.6||(isSolid(c)&&c!=='W'))o.fatto=true;
    if(o.pesante&&!o.fatto&&P.urtoCd<=0&&!(P.jz>.3)&&Math.hypot(o.x-P.x,o.y-P.y)<.5){P.urtoCd=3;o.fatto=true;boom(true);stato.hurtP(4,o.x-vx,o.y-vy,.5);stato.say('Colpito dalla roba che vola!',1.4)}}
  P.urtoCd=Math.max(0,(P.urtoCd||0)-dt)}

export function disegnaBora(){
  for(const o of roba){
    if(o.fatto){if(o.m)stato.ENTS.remove(o.m);continue}
    if(!o.m){o.m=COSE[o.cosa]();o.m.traverse(m=>{if(m.isMesh)m.castShadow=false});stato.ENTS.add(o.m)}
    o.m.position.set(o.x,o.z+Math.sin(o.t*9)*.08,o.y);o.m.rotation.set(o.t*7,o.t*4,o.t*5)}
  roba=roba.filter(o=>!o.fatto)}

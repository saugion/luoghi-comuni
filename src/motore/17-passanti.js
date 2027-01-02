import {stato} from '../stato.js';
import {BEH, ground} from '../citta/bologna-napoli/01-dati.js';
import {P, foes, snd, updHud} from './04-stato-audio-input.js';
import {veWalk, vePath} from '../citta/venezia/02-3d.js';
import {hits} from './12-collisioni.js';

// ================= extras and street enemies are solid: nobody gets walked through =================
const ER=.46;
// street enemies take the room of their figure (f.raggio, set when it is built)
const room=e=>e.raggio||ER;

function bodies(){const L=stato.NPCS.filter(n=>!(n.run>0));if(stato.C.id==='ve')L.push(...stato.VTOUR.filter(t=>!(t.run>0)));for(const f of foes)if(!(f.ghost>0)&&!f.dead&&!f.hid&&f.z<(ground(f.k)?.6:.9)&&BEH[f.k]!=='v')L.push(f);return L}

const standable=(x,y)=>veWalk(x,y)&&hits(x,y,.1)===0;

// ...and they do not walk into you either: who is strolling turns round, a tourist steps aside
// ---- nobody can pen you in: a shot, or a long push against somebody, sends the extras running (passable while they run)
const extras=()=>stato.C.id==='ve'?stato.NPCS.concat(stato.VTOUR):stato.NPCS.slice();

const shepherd=e=>stato.C.id==='ca'&&!e.grp;

const RUNTXT={ve:e=>e.grp?'I turisti scappano: «Run! Run!»':'La maschera se la svigna',mi:()=>'La modella scappa sui tacchi',ca:()=>'Il pastore si scansa brontolando'};

function scare(e){const g=e.grp?stato.VTOUR.filter(t=>t.grp===e.grp):[e];if(!(e.run>0)){stato.say((RUNTXT[stato.C.id]||(()=>'Via di corsa!'))(e),1.6);snd(900,.18,'sawtooth',.05,500)}for(const t of g){t.run=3;if(t.x0!==undefined)t.pause=0}}

function runOff(e,x,y,u,dt){const v=2.6*dt,a=Math.atan2(y-P.y,x-P.x);
  if(e.x0!==undefined){const rx=e.x1-e.x0,ry=e.y1-e.y0,L=Math.hypot(rx,ry)||1;e.dir=rx*(x-P.x)+ry*(y-P.y)>=0?1:-1;e.u=Math.max(0,Math.min(1,u+e.dir*v/L));e.x=e.x0+rx*e.u;e.y=e.y0+ry*e.u;return}
  e.x=x;e.y=y;for(const o of[0,.7,-.7,1.4,-1.4,2.3,-2.3,3.14]){const nx=x+Math.cos(a+o)*v,ny=y+Math.sin(a+o)*v;if(standable(nx,ny)){e.x=nx;e.y=ny;e.h=a+o;e.mv=1;break}}}

// run once, in the order listed in main.js
export function avvia(){
{const tm=stato.tryMove;stato.tryMove=function(o,dx,dy,r,fly){if(o!==P||stato.state!=='play')return tm(o,dx,dy,r,fly);
  const L=bodies(),hit=(x,y)=>L.find(e=>{const d=Math.hypot(e.x-x,e.y-y);return d<room(e)&&d<Math.hypot(e.x-P.x,e.y-P.y)-1e-6});
  let moved=false;const go=(mx,my)=>{const e=hit(P.x+mx,P.y+my);if(!e){if(tm(P,mx,my,r,fly))moved=true;return}
    P.jamT=.35;   // somebody is in the way: see the update below
    // a tourist or the guide gives way a little when pushed, so a crowd can never wall you into a calle
    if(e.grp&&standable(e.x+mx*.6,e.y+my*.6)){e.x+=mx*.6;e.y+=my*.6}};
  if(dx)go(dx,0);if(dy)go(0,dy);
  if(!moved){const l=Math.hypot(dx,dy);if(l>1e-5)for(const s of[1.2,-1.2]){const c=Math.cos(s),q=Math.sin(s),ax=(dx*c-dy*q)*.7,ay=(dx*q+dy*c)*.7;go(ax,0);go(0,ay);if(moved)break}}
  return moved}}
{const up=stato.update;stato.update=function(dt){const was=[...new Set(bodies().concat(extras()))].map(e=>[e,e.x,e.y,e.u]);up(dt);if(stato.state!=='play')return;
  // shots make the extras run (the shepherd only shouts)
  for(const s of stato.shots)for(const e of extras()){if(s.dead||shepherd(e)||s.z>1.2)continue;const ax=s.x-s.vx*dt,ay=s.y-s.vy*dt,dx=s.x-ax,dy=s.y-ay,k=Math.max(0,Math.min(1,((e.x-ax)*dx+(e.y-ay)*dy)/(dx*dx+dy*dy||1)));
    if(Math.hypot(ax+dx*k-e.x,ay+dy*k-e.y)<.3){s.dead=true;scare(e)}}
  stato.shots=stato.shots.filter(s=>!s.dead);
  // pushing for most of a second without getting anywhere: whoever is around clears off
  if(P.jamT>0){P.jamT-=dt;if(!P.anchor||Math.hypot(P.x-P.anchor[0],P.y-P.anchor[1])>.45){P.anchor=[P.x,P.y];P.jam=0}P.jam+=dt;
    if(P.jam>.8){P.jam=0;for(const e of bodies())if(Math.hypot(e.x-P.x,e.y-P.y)<1.4){if(foes.includes(e))e.ghost=2;else scare(e)}}}else P.anchor=null;
  for(const f of foes)if(f.ghost>0)f.ghost-=dt;
  // never stuck with an empty launcher: after a few seconds someone hands you a bit more
  P.dry=P.ammo>0?0:(P.dry||0)+dt;if(P.dry>6){P.dry=0;P.ammo=15;stato.say(`Un passante impietosito: +15 ${stato.C.txt.ammo.toLowerCase()}`,2.2);updHud()}
  for(const [e,x,y,u]of was){
    if(e.run>0){e.run-=dt;runOff(e,x,y,u,dt);
      // the group stops where it ended up, and the guide picks a new way from there
      if(e.run<=0&&e.lead){e.grp.path=[];e.grp.wait=2.5;e.grp.trail=[]}continue}
    // after scattering, a tourist rejoins the guide along the calli, never through a wall or over water
    if(e.grp&&!e.lead&&!veWalk(e.x,e.y)&&veWalk(x,y)){e.x=x;e.y=y;const q=vePath(x,y,e.grp.lead.x,e.grp.lead.y);if(q&&q.length){const ex=q[0][0]-x,ey=q[0][1]-y,l=Math.hypot(ex,ey)||1,v=Math.min(l,1.2*dt);e.x+=ex/l*v;e.y+=ey/l*v}}
    if(e.ghost>0)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>=room(e))continue;
    if(e.grp){const k=d>1e-3?ER/d:0,nx=P.x+dx*k,ny=P.y+dy*k;if(k&&standable(nx,ny)){e.x=nx;e.y=ny}else if(d<Math.hypot(x-P.x,y-P.y)){e.x=x;e.y=y}}
    else if(d<Math.hypot(x-P.x,y-P.y)-1e-6){e.x=x;e.y=y;if(e.x0!==undefined){e.u=u;e.dir*=-1;e.pause=.4}}}}}
}

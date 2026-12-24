import {stato} from '../stato.js';
import {$} from './00-base.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';
import {P, K, snd, noise} from './04-stato-audio-input.js';
import {CAM} from './06-render-base.js';

// ================= the hop: only the eyes and the shots go up. Walking collisions never change, so no wall,
// parapet or stall can be jumped over; it gets you over things lying on the ground (potholes, a charging boar)
const DUR=.55,H=.28;
let t=-1,want=false,pad=false;

export function avvia(){
  const btn=$('jump'),fire=$('fire'),ask=()=>{if(stato.state==='play')want=true};
  btn.addEventListener('touchstart',e=>{ask();e.preventDefault();e.stopPropagation()},{passive:false});
  // the thumb that is holding FUOCO can slide onto SALTA and jump without ceasing fire
  let over=false;
  fire.addEventListener('touchmove',e=>{const f=e.changedTouches[0],on=document.elementFromPoint(f.clientX,f.clientY)===btn;if(on&&!over)ask();over=on});
  addEventListener('keydown',e=>{if((e.code==='ShiftLeft'||e.code==='ShiftRight')&&!e.repeat)ask()});

  const ng=stato.newGame;stato.newGame=function(){t=-1;want=false;ng.apply(this,arguments);P.jz=0};
  const up=stato.update;stato.update=function(dt){
    const g=navigator.getGamepads?[...navigator.getGamepads()].find(x=>x):null,b=!!g?.buttons[1]?.pressed;if(b&&!pad)ask();pad=b;
    if(want&&t<0){t=0;snd(260,.14,'triangle',.07,240)}want=false;
    if(t>=0){t+=dt;if(t>=DUR){t=-1;noise(.07,.12,600,150)}}
    const u=t<0?0:t/DUR;P.jz=4*H*u*(1-u);
    up(dt)};
  // the city's own camera work (bridges, the Montagnola, potholes) runs first, the hop adds on top
  for(const C of Object.values(CITIES)){const r=C.onRender;C.onRender=function(now){if(r)r.apply(this,arguments);CAM.position.y+=P.jz||0}}
  // in the air nobody falls into a Roman pothole
  const rm=CITIES.rm,ru=rm.onUpdate;rm.onUpdate=function(dt){if(P.jz>.08)P.bucaCd=Math.max(P.bucaCd||0,dt+.001);ru.apply(this,arguments)}}

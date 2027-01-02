import {stato} from '../stato.js';
import {P, noise} from './04-stato-audio-input.js';

// ================= sidestep on the phone =================
// The joystick walks and turns. A flick of it to one side (touch, swipe, lift) is a quick step that way, without
// turning: it gets you out of the line of a shot.
const LAMPO=250,STRAPPO=30;   // a flick: over within these milliseconds, at least these pixels to the side
export const SOGLIA=160;      // the joystick starts turning only after these milliseconds, so a flick does not turn
const DUR=.2,LUNGO=1,RIPOSO=.35;   // seconds of the step, cells covered, seconds before the next one

let dito=null,verso=0,t=0,attesa=0;

export function avvia(){
  addEventListener('touchstart',e=>{for(const f of e.changedTouches)if(stato.stick?.id===f.identifier)dito={id:f.identifier,x:f.clientX,y:f.clientY,t:e.timeStamp}},{passive:true});
  addEventListener('touchend',e=>{for(const f of e.changedTouches){if(f.identifier!==dito?.id)continue;
    const dx=f.clientX-dito.x,dy=f.clientY-dito.y;
    if(stato.state==='play'&&attesa<=0&&e.timeStamp-dito.t<LAMPO&&Math.abs(dx)>STRAPPO&&Math.abs(dx)>Math.abs(dy)*1.5){verso=Math.sign(dx);t=DUR;attesa=RIPOSO;noise(.08,.14,1800,300)}
    dito=null}},{passive:true});

  const ng=stato.newGame;stato.newGame=function(){t=attesa=0;dito=null;ng.apply(this,arguments)};
  const up=stato.update;stato.update=function(dt){attesa-=dt;
    if(t>0){const passo=verso*LUNGO*Math.min(dt,t)/DUR;t-=dt;stato.tryMove(P,-Math.sin(P.a)*passo,Math.cos(P.a)*passo,.22,false)}
    up(dt)}}

import {stato} from '../stato.js';
import {cv, $} from './00-base.js';
import {renderOpts} from './01-opzioni.js';
import {loadCity} from './03b-carica-mappa.js';
import {P, foes, initAudio, stickEl, knobEl, drawMini, stopUntil, pause} from './04-stato-audio-input.js';

function frame(now){const rdt=Math.min(.05,(now-stato.last)/1000);stato.last=now;
  if(stato.state==='play'){const dt=now<stopUntil?0:rdt;stato.update(dt);stato.render3d(now);drawMini();$('cross').classList.toggle('lock',foes.some(f=>!f.dead&&f.hurt>0))}else if(stato.state==='menu'&&P){P.a+=rdt*.12;stato.render3d(now)}
  else if(stato.state==='pause'){const gp=navigator.getGamepads?[...navigator.getGamepads()].find(g=>g):null;if(gp&&gp.buttons[9]&&gp.buttons[9].pressed){if(!stato.gpPause){stato.gpPause=true;pause(false)}}else stato.gpPause=false}
  stato.trauma=Math.max(0,stato.trauma-1.5*rdt);stato.shakeT+=rdt*30;const sh=stato.trauma*stato.trauma;cv.style.transform=sh>0?`scale(1.04) translate(${(14*sh*(.6*Math.sin(stato.shakeT*1.7)+.4*Math.sin(stato.shakeT*3.1))).toFixed(1)}px,${(9*sh*(.6*Math.sin(stato.shakeT*2.3)+.4*Math.sin(stato.shakeT*4.3))).toFixed(1)}px) rotate(${(.025*sh*Math.sin(stato.shakeT*1.1)).toFixed(4)}rad)`:'';
  if(stato.dmgT>0){stato.dmgT-=rdt;if(stato.dmgT<=0)$('dmg').style.opacity=0}
  requestAnimationFrame(stato.frame)}

function start(id){initAudio();if(id&&id!==stato.C.id)loadCity(id);stato.newGame();stato.state='play';stato.fireTap=false;$('start').classList.add('hide');$('end').classList.add('hide');$('pause').classList.add('hide');stato.say(stato.C.txt.go,2)}

function preview(id){if(stato.C.id!==id){loadCity(id);stato.newGame()}else if(!P)stato.newGame();Object.assign(P,stato.C.menu)}

function toMenu(){stato.state='menu';for(const i of['pause','end'])$(i).classList.add('hide');$('start').classList.remove('hide');$('lowhp').classList.remove('on');stato.fireHeld=false;stato.stick=null;stickEl.style.display=knobEl.style.display='none';try{document.exitPointerLock()}catch(_){}stato.newGame();Object.assign(P,stato.C.menu)}

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.frame=frame;
stato.start=start;
stato.toMenu=toMenu;
}

// run once, in the order listed in main.js
export function avvia(){
// ================= loop =================
stato.last=performance.now();
stato.gpFire=false;
stato.gpPause=false;
stato.fireTap=false;
$('again').addEventListener('click',()=>stato.start());
$('restart').addEventListener('click',()=>{$('pause').classList.add('hide');stato.start()});
$('menu1').addEventListener('click',stato.toMenu);
$('menu2').addEventListener('click',stato.toMenu);
$('resume').addEventListener('click',()=>pause(false));
$('pauseBtn').addEventListener('click',()=>pause(true));
$('pauseBtn').addEventListener('touchstart',e=>{e.stopPropagation()},{passive:true});
renderOpts();
}

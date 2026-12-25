import {stato} from '../stato.js';
import {$} from './00-base.js';
import {snd} from './04-stato-audio-input.js';

// ================= combo: foes taken one after the other are worth more, and fill the bar of the city's special =================
// The same numbers are checked by the leaderboard (supabase/combo.sql): PREMIO_MAX is the most one foe can add.
const FINESTRA=8;            // seconds to the next foe before the chain breaks
const PREMIO=50,PREMIO_MAX=250;
const PIENA=8;               // charge needed: about six foes in a row, eight one at a time
let catena=0,resta=0,premi=0,migliore=0,carica=0,hud,cifra,tempo,piu;

export const puntiCombo=()=>premi;
export const comboMigliore=()=>migliore;
export const caricaPiena=()=>carica>=PIENA;
export const livelloCarica=()=>carica/PIENA;
export const svuotaCarica=()=>{carica=0};

// daSpeciale: foes taken by the special count in the chain but do not charge the next one
export function contaNemico(daSpeciale){
  catena++;resta=FINESTRA;migliore=Math.max(migliore,catena);
  const premio=Math.min(PREMIO_MAX,(catena-1)*PREMIO);premi+=premio;
  if(!daSpeciale&&!caricaPiena()){carica=Math.min(PIENA,carica+1+Math.min(catena-1,4)*.25);
    if(caricaPiena())[523,784,1046].forEach((f,i)=>snd(f,.14,'square',.07,0,.15+i*.08))}
  if(catena<2)return;
  snd(440+Math.min(catena,9)*90,.1,'triangle',.1,200,.05);
  cifra.textContent=`×${catena}`;piu.textContent=`+${premio}`;
  hud.classList.remove('botto');void hud.offsetWidth;hud.classList.add('on','botto')}

export function azzeraCombo(){catena=resta=premi=migliore=carica=0;hud.classList.remove('on','botto')}

export function scorriCombo(dt){
  if(resta<=0)return;
  resta-=dt;tempo.style.transform=`scaleX(${Math.max(0,resta/FINESTRA)})`;
  if(resta<=0){catena=0;hud.classList.remove('on')}}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`#combo{position:fixed;left:max(14px,env(safe-area-inset-left));bottom:max(150px,calc(env(safe-area-inset-bottom) + 138px));width:104px;text-align:center;pointer-events:none;opacity:0;transition:opacity .25s;font-family:Bungee,Impact,sans-serif;text-shadow:0 3px 0 #000,0 0 10px #000}
#combo.on{opacity:1}
#combo b{display:block;font-weight:400;font-size:34px;line-height:1;color:#ffd23a;font-variant-numeric:tabular-nums}
#combo span{display:block;font-size:13px;color:#fbeedd}
#combo i{display:block;height:4px;margin-top:4px;border-radius:2px;background:#ff7a2a;transform-origin:center}
@media(orientation:landscape) and (max-height:500px){#combo{bottom:auto;top:40%}}
#combo.botto b{animation:pop .25s cubic-bezier(.34,1.8,.64,1)}`;
document.head.appendChild(css);
hud=document.createElement('div');hud.id='combo';hud.innerHTML='<b></b><span></span><i></i>';document.body.appendChild(hud);
cifra=hud.querySelector('b');piu=hud.querySelector('span');tempo=hud.querySelector('i');
{const ng=stato.newGame;stato.newGame=function(){azzeraCombo();ng()}}
}

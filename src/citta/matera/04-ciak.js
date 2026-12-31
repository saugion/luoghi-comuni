// "Ciak, si gira!": the city is a film set. A countdown, the clapper, and for the length of the take you neither
// move nor shoot, or the director flies off the handle. The foes hold still too, and whatever was in the air is gone.
// In the daily challenge (the perfectionist director) one take follows another.
import {stato} from '../../stato.js';
import {P, foes, snd, noise, updHud} from '../../motore/04-stato-audio-input.js';
import {talk, frase} from '../../motore/03-voci.js';
import {velo} from '../../sfida/velo.js';

const AVVISO=3,RIPRESA=3,GRAZIA=.45,MULTA=12;
export const REGISTA=['Stop! Rifacciamo!','Chi è quello che si muove?','Sant’Eustachio, che cane di attore!','Buona, ma non la prossima!'];
export const CHIAMATA=['Motore, azione!','Silenzio sul set!'];
let C=null,cartello;

const pausa=()=>stato.sfida?3+Math.random()*2:16+Math.random()*9;

function scritta(testo){
  if(!cartello){cartello=document.createElement('div');cartello.id='ciak';cartello.setAttribute('role','status');
    cartello.style.cssText='position:fixed;left:50%;top:43%;transform:translate(-50%,-50%);z-index:5;pointer-events:none;padding:8px 18px;border:3px solid #f4f0e8;border-radius:8px;background:#16161ae6;color:#f4f0e8;font:400 26px/1.2 Bungee,Impact,sans-serif;text-align:center;white-space:pre-line';
    document.body.appendChild(cartello)}
  cartello.hidden=!testo;if(testo&&cartello.textContent!==testo)cartello.textContent=testo}

export function avviaCiak(){C={fase:'pausa',t:stato.sfida?4:11,multato:false,x:0,y:0,colpi:0};scritta('');velo()}

export function muoviCiak(dt){
  if(!C)return;
  C.t-=dt;
  if(C.fase==='pausa'){
    if(C.t<=0){C.fase='avviso';C.t=AVVISO;const q=frase(CHIAMATA);talk(q);stato.say('«'+q+'»',1.6)}}
  else if(C.fase==='avviso'){
    scritta(`SI GIRA TRA ${Math.ceil(C.t)}`);
    if(Math.ceil(C.t)!==C.tic){C.tic=Math.ceil(C.t);snd(880,.09,'square',.05)}
    if(C.t<=0){C.fase='ripresa';C.t=RIPRESA;C.multato=false;C.grazia=GRAZIA;noise(.09,.4,3200,900);velo('#000',.18);stato.bolts.length=0}}
  else{
    scritta('🎬 CIAK!\nFERMO E ZITTO');
    for(const f of foes)if(!f.dead){f.stordito=Math.max(f.stordito||0,.1);f.wind=0;f.chg=0}
    // a moment to take the fingers off the screen, then whatever you do is in the picture
    if(C.grazia>0){C.grazia-=dt;C.x=P.x;C.y=P.y;C.colpi=P.ammo}
    else if(!C.multato&&(Math.hypot(P.x-C.x,P.y-C.y)>.06||P.ammo<C.colpi)){C.multato=true;const q=frase(REGISTA);talk(q);stato.say('«'+q+'»',2);P.hp-=MULTA;snd(140,.35,'sawtooth',.12,-60);velo('#c81a10',.3);updHud()}
    if(C.t<=0){C.fase='pausa';C.t=pausa();scritta('');velo();if(!C.multato){stato.say('Buona la prima!',1.4);snd(660,.12,'triangle',.1);snd(990,.16,'triangle',.1,0,.1)}}}}

// the board leaves the screen whenever the game is not running
export function chiudiCiak(){if(cartello&&!cartello.hidden){scritta('');velo()}}

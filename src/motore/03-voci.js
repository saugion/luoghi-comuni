import {stato} from '../stato.js';
import {OPT} from './01-opzioni.js';
import {AC, SFX, DUCK} from './04-stato-audio-input.js';

let VBUF, VEND;
function b64ab(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}

// lines are drawn from the half of the list heard longest ago: still random, but none comes back soon
const USATE=new Map();let giro=0;
export function frase(L){const eta=q=>USATE.get(q)||0,u=[...new Set(L)],lim=u.map(eta).sort((a,b)=>a-b)[(u.length-1)>>1],c=u.filter(q=>eta(q)<=lim);
  const q=c[Math.random()*c.length|0];USATE.set(q,++giro);return q}

// a sentence just spoken is not spoken again for a while, also for characters that only have that one
const DETTE=new Map(),PAUSA=15000,fresca=k=>performance.now()-(DETTE.get(k)??-1e9)<PAUSA,detta=k=>DETTE.set(k,performance.now());

// Bologna/Napoli: enemies with a C.vl list shout one of their lines when they spot you
export function vlWake(k){const L=stato.C.vl&&stato.C.vl[k];if(!L||Math.random()>.85)return;const q=frase(L);talk(q,k);if(stato.msgT<=0)stato.say('«'+q+'»',2)}

export function talk(text){if(!OPT.voci||!OPT.audio)return;const k=text.replace(/[«»]/g,'');if(!fresca(k))riproduci(k)}

// Plays a recorded line. One voice at a time: what arrives while another is sounding is only written on screen.
// A line with no recording (or not downloaded yet) stays silent: the phone's own synthesiser has a single voice,
// usually a woman's, and talks over the recordings.
export function riproduci(k,{gain=1.6,duck=true}={}){const clip=stato.VCLIP&&stato.VCLIP[k];if(!AC||!clip)return;if(AC.state==='suspended')AC.resume();
  const go=buf=>{VBUF[k]=buf;if(AC.currentTime<VEND)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=buf;g.gain.value=gain;s.connect(g);g.connect(SFX);s.start();detta(k);VEND=AC.currentTime+buf.duration+.15;
    if(duck&&DUCK){const t=AC.currentTime;DUCK.gain.cancelScheduledValues(t);DUCK.gain.setTargetAtTime(.35,t,.05);DUCK.gain.setTargetAtTime(1,t+buf.duration,.3)}};
  if(VBUF[k])go(VBUF[k]);else{const p=AC.decodeAudioData(b64ab(clip),go,()=>{});if(p&&p.catch)p.catch(()=>{})}}

// decoded lines are bulky: they go with their city, and are decoded again if it is played again
export function scordaVoci(){VBUF={}}

// run once, in the order listed in main.js
export function avvia(){
// voices: recorded clips for every spoken line, downloaded city by city (see 14-caricamento.js)
stato.VCLIP=null;
VBUF={};
VEND=0;
}

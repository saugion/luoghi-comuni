import {stato} from '../stato.js';
import {OPT} from './01-opzioni.js';
import {pick} from '../citta/milano/01-dati.js';
import {AC, SFX, DUCK} from './04-stato-audio-input.js';

export let VBUF;
let VOX, VEND;
export function b64ab(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}

function playClip(k){const go=buf=>{if(buf)VBUF[k]=buf;if(!buf||AC.currentTime<VEND)return;const s=AC.createBufferSource();s.buffer=buf;const g=AC.createGain();g.gain.value=1.6;s.connect(g);g.connect(SFX);s.start();VEND=AC.currentTime+buf.duration+.15;
    if(DUCK){const t=AC.currentTime;DUCK.gain.cancelScheduledValues(t);DUCK.gain.setTargetAtTime(.35,t,.05);DUCK.gain.setTargetAtTime(1,t+buf.duration,.3)}};
  if(VBUF[k]){go(VBUF[k]);return true}
  const p=AC.decodeAudioData(b64ab(stato.VCLIP[k]),go,()=>{});if(p&&p.catch)p.catch(()=>{});return true}

// Bologna/Napoli: enemies with a C.vl list shout one of their lines when they spot you
export function vlWake(k){const L=stato.C.vl&&stato.C.vl[k];if(!L||Math.random()>.85)return;const q=pick(L);talk(q,k);if(stato.msgT<=0)stato.say('«'+q+'»',2)}

export function talk(text,who){try{if(!OPT.voci||!OPT.audio)return;const k=text.replace(/[«»]/g,'');
  if(AC&&stato.VCLIP&&stato.VCLIP[k]){if(AC.state==='suspended')AC.resume();playClip(k);return}
  if(!window.speechSynthesis)return;const S=speechSynthesis;if(S.speaking)return;
  if(!VOX){const v=S.getVoices().filter(v=>/^it/i.test(v.lang));VOX=v.length?v:null}
  const u=new SpeechSynthesisUtterance(k);u.lang='it-IT';const P={i:[.72,1.08],z:[1.2,1.28],mo:[1.45,.95]}[who]||[1,1];u.pitch=P[0];u.rate=P[1];u.volume=1;
  if(VOX){u.voice=VOX[who==='mo'?Math.min(1,VOX.length-1):who==='z'?VOX.length-1:0]}S.speak(u)}catch(_){}}

// run once, in the order listed in main.js
export function avvia(){
// voices: the phone/browser speech synthesis reads the lines aloud, each character with its own pitch and speed
VOX=null;
stato.VCLIP=null;
VBUF={};
VEND=0;
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{VOX=null};
}

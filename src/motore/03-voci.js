// voices: the phone/browser speech synthesis reads the lines aloud, each character with its own pitch and speed
let VOX=null,VCLIP=null,VBUF={},VEND=0;
function b64ab(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
function playClip(k){const go=buf=>{if(buf)VBUF[k]=buf;if(!buf||AC.currentTime<VEND)return;const s=AC.createBufferSource();s.buffer=buf;const g=AC.createGain();g.gain.value=1.6;s.connect(g);g.connect(SFX);s.start();VEND=AC.currentTime+buf.duration+.15;
    if(DUCK){const t=AC.currentTime;DUCK.gain.cancelScheduledValues(t);DUCK.gain.setTargetAtTime(.35,t,.05);DUCK.gain.setTargetAtTime(1,t+buf.duration,.3)}};
  if(VBUF[k]){go(VBUF[k]);return true}
  const p=AC.decodeAudioData(b64ab(VCLIP[k]),go,()=>{});if(p&&p.catch)p.catch(()=>{});return true}
// Bologna/Napoli: enemies with a C.vl list shout one of their lines when they spot you
function vlWake(k){const L=C.vl&&C.vl[k];if(!L||Math.random()>.85)return;const q=pick(L);talk(q,k);if(msgT<=0)say('«'+q+'»',2)}
function talk(text,who){try{if(!OPT.voci||!OPT.audio)return;const k=text.replace(/[«»]/g,'');
  if(AC&&VCLIP&&VCLIP[k]){if(AC.state==='suspended')AC.resume();playClip(k);return}
  if(!window.speechSynthesis)return;const S=speechSynthesis;if(S.speaking)return;
  if(!VOX){const v=S.getVoices().filter(v=>/^it/i.test(v.lang));VOX=v.length?v:null}
  const u=new SpeechSynthesisUtterance(k);u.lang='it-IT';const P={i:[.72,1.08],z:[1.2,1.28],mo:[1.45,.95]}[who]||[1,1];u.pitch=P[0];u.rate=P[1];u.volume=1;
  if(VOX){u.voice=VOX[who==='mo'?Math.min(1,VOX.length-1):who==='z'?VOX.length-1:0]}S.speak(u)}catch(_){}}
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{VOX=null};


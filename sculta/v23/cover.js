// ---- nothing is shown to be touched before it can answer: a loading screen covers the menu until the city behind it is drawn
const COVER=$('boot'),settled=()=>new Promise(res=>{const end=performance.now()+8000;let last=performance.now(),n=0,good=0;const f=now=>{const d=now-last;last=now;n++;good=d<200?good+1:0;if((n>6&&good>=4)||now>end)res();else requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(res,9000)});
{const s1=start;start=async function(id){const menu=state==='menu';if(menu)COVER.classList.remove('hide');try{await s1(id);if(menu&&state==='play')await settled()}finally{if(menu&&!wanted)COVER.classList.add('hide')}}}
// the background picture of the menu rests while a finger is moving the list
{const f1=frame;frame=function(now){if(state==='menu'&&now<MHOLD){PR.last=0;last=now;requestAnimationFrame(frame)}else f1(now)}}

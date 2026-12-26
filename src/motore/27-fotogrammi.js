import {RND} from './06-render-base.js';

// ================= frame counter for trying the game on a real phone: add ?fps to the address =================
// Shows frames per second, the longest pause of the last second, and what the automatic quality has chosen.

// run once, in the order listed in main.js
export function avvia(){
  if(!new URLSearchParams(location.search).has('fps'))return;
  const d=document.createElement('div');d.id='fps';
  d.style.cssText='position:fixed;left:50%;bottom:2px;transform:translateX(-50%);z-index:50;pointer-events:none;white-space:nowrap;padding:3px 9px;border-radius:8px;background:#000b;color:#fff;font:700 11px/1.4 monospace';
  document.body.appendChild(d);
  let prima=performance.now(),inizio=prima,quanti=0,peggiore=0;
  const conta=ora=>{quanti++;peggiore=Math.max(peggiore,ora-prima);prima=ora;
    if(ora-inizio>=1000){const q=RND?` · nitidezza ${RND.getPixelRatio().toFixed(2)} · effetti ${document.body.classList.contains('fx')?'sì':'no'}`:'';
      d.textContent=`${Math.round(quanti*1000/(ora-inizio))} fps · scatto ${Math.round(peggiore)} ms${q}`;inizio=ora;quanti=peggiore=0}
    requestAnimationFrame(conta)};
  requestAnimationFrame(conta);
}

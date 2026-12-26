import {$} from '../motore/00-base.js';

// a tint over the picture, under the controls: fog and hot wind reach the sky too
let el=null;
export function velo(colore,quanto=0){
  if(!el){el=document.createElement('div');el.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:1';document.body.insertBefore(el,$('hud'))}
  el.style.background=colore||'none';el.style.opacity=quanto}

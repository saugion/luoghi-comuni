// The corner of the home screen for the app's own buttons (install, download), and the look they share.
import {$} from '../motore/00-base.js';

export const crea=(tag,testo,classe)=>{const e=document.createElement(tag);if(testo!=null)e.textContent=testo;if(classe)e.className=classe;return e};
export const tasto=(testo,fn,classe)=>{const b=crea('button',testo,classe);b.type='button';b.addEventListener('click',fn);return b};

const STILE=`#app-tasti{display:flex;flex-wrap:wrap;gap:8px;width:100%;flex:none}
#app-tasti>[hidden]{display:none}
#app-tasti>button:not(#condividiBtn){flex:1;margin:0;padding:4px 2px;font-size:14px;line-height:1.15;min-height:50px;background:#1d5a78;box-shadow:0 3px 0 #0008}
#app-tasti>button:disabled{cursor:default;opacity:.85}
#app-tasti small{display:block;font:600 11px Rubik,system-ui,sans-serif;color:#f3dcc4}
.app-domanda{width:min(92vw,380px);padding:22px;text-align:center;color:var(--ink);background:var(--night);border:3px solid var(--ochre);border-radius:14px}
.app-domanda[open]{display:flex;flex-direction:column;gap:14px;align-items:center}
.app-domanda::backdrop{background:#170c12cc}
.app-domanda h2{margin:0;font:400 26px/1.15 Bungee,Impact,sans-serif;color:var(--ochre)}
.app-domanda p{margin:0}.app-domanda [hidden]{display:none}
button.app-link{font:600 14px Rubik,system-ui,sans-serif;background:none;border:0;box-shadow:none;color:#ffe3b0;text-decoration:underline;min-height:44px;padding:6px}
#app-tasti>#condividiBtn{flex:1 0 100%}
/* short screens have no room for a second row: sharing moves next to the others */
@media(max-height:760px){#app-tasti{flex-wrap:nowrap;gap:6px}#app-tasti>button:not(#condividiBtn){min-height:44px;font-size:12px}
#app-tasti>#condividiBtn{flex:1 1 0;font-size:12px;line-height:1.15;padding:4px 2px}#app-tasti small{font-size:10px}}`;

// a two line button: what it does, and a few words under it
export const scrivi=(bottone,titolo,sotto)=>bottone.replaceChildren(titolo,crea('small',sotto));

let box=null;
export function riquadro(){
  if(box)return box;
  document.head.appendChild(crea('style',STILE));
  box=crea('div');box.id='app-tasti';const condividi=$('condividiBtn');condividi.before(box);box.append(condividi);
  return box}

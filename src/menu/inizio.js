import {$} from '../motore/00-base.js';

// ================= the start screen: what to do, the map, the other ways to play, and the panels behind the small buttons =================
// The markup is in pagina/inizio.html. The daily challenge and the album add their own buttons to it.

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`body:has(#start:not(.hide)) :is(#hud,#compass,#obj,#mm,#cross,#hint,#stickrest,#fire,#jump){visibility:hidden}
#start{padding:max(12px,env(safe-area-inset-top)) 14px max(8px,env(safe-area-inset-bottom));touch-action:pan-y}
#start .card{display:flex;flex-direction:column;align-items:center;gap:8px;max-width:520px;min-height:100%}
#start h1{font-size:clamp(30px,9.4vw,52px);margin:0}
#start .sub{margin:0;font-size:15px}
#start .testa{display:flex;justify-content:space-between;gap:8px;width:100%}
#start .testa button{font:800 13px Rubik,system-ui,sans-serif;background:#170c12aa;border:2px solid #e3a43c99;border-radius:20px;padding:0 13px;min-height:44px;box-shadow:none;color:#ffe3b0}
#start .invito{margin:0;font:400 17px Bungee,Impact,sans-serif;text-shadow:0 2px 0 #000}
#start .mappa{flex:1;width:100%;min-height:290px;container-type:size;display:flex;justify-content:center;align-items:center}
#sfidaPosto,#start .modi,#condividiBtn{width:100%;flex:none}
#sfidaBtn{width:100%;font-size:16px;padding:6px;min-height:52px;line-height:1.2}
#start .modi{display:flex;gap:8px}
#start .modi>button{flex:1;margin:0;padding:6px 2px;font-size:14px;line-height:1.15;min-height:52px;background:#170c12cc;box-shadow:0 3px 0 #0008}
#start .modi>button[hidden]{display:none}
#start .modi small{display:block;font:600 11px Rubik,system-ui,sans-serif;color:#f3dcc4}
#arcadeBtn{order:1}#classificaBtn{order:2}#albumBtn{order:3}
#condividiBtn{font-size:15px;padding:4px;min-height:46px;background:#1f8a4c;box-shadow:0 3px 0 #0008}
#start .ironia{margin:0;font-size:12px;line-height:1.35;color:#f3dcc4;max-width:52ch;text-wrap:balance}
#start .ironia button{font-size:inherit;line-height:inherit;min-height:0;padding:8px 4px;margin:-8px 0}
@media(orientation:portrait) and (max-height:700px){#start .card{gap:5px}#start h1{font-size:30px}#start .invito{font-size:15px}
#start .testa button{min-height:36px}#start .mappa{min-height:280px}#sfidaBtn,#start .modi>button{min-height:44px}#condividiBtn{min-height:40px}}
@media(orientation:landscape) and (max-height:620px){#start .card{gap:4px;max-width:860px;display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:24px;align-content:center}
#start .card>*{grid-column:2;justify-self:center}#start h1{font-size:30px}#start .invito{font-size:14px}#start .testa button{min-height:36px}
#sfidaBtn,#start .modi>button{min-height:42px}#condividiBtn{min-height:38px}#start .ironia{font-size:11px}
#start .mappa{grid-column:1;grid-row:1/span 9;width:calc((100dvh - 32px)*.93);min-width:270px;height:calc(100dvh - 32px);min-height:290px}}
.pannello{width:min(100%,560px);max-width:100%;max-height:100%;margin:auto;padding:0 16px;border:2px solid var(--ochre);border-radius:14px;background:#170c12;color:var(--ink);text-align:center}
.pannello[open]{display:flex;flex-direction:column}
.pannello::backdrop{background:#170c12ee}
.pannello .testo{flex:1;min-height:0;overflow:auto;padding:16px 0 4px;touch-action:pan-y}
.pannello h2{font-family:Bungee,Impact,sans-serif;font-weight:400;font-size:26px;margin:0 0 8px;color:var(--ochre)}
.pannello h3{margin:0 0 6px;font-size:17px}
.pannello p{margin:0 0 10px;font-size:15px}
.pannello a{color:#ffe3b0}
.pannello .keys{margin:12px 0}
.pannello .opts{margin:4px 0 14px}
.pannello form{display:flex;justify-content:center;gap:10px;flex-wrap:wrap;padding:8px 0 16px}
.pannello .primo{background:#2f6a4a}`;
document.head.appendChild(css);
for(const b of document.querySelectorAll('[data-pannello]'))b.addEventListener('click',()=>{const d=$(b.dataset.pannello);d.showModal();d.firstElementChild.scrollTop=0})}

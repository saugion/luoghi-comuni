import {stato} from '../stato.js';
import {$} from '../motore/00-base.js';
import {ITALIA, proietta} from '../arcade/italia.js';
import {PERCORSO} from '../arcade/percorso.js';

// ================= free play: every city at once on the map of Italy; a tap opens its card, with Gioca and a close button =================
// where the name of each city sits, in the units of the map outline: spread out so that a finger can hit one at a time
const NOMI={pa:[204,390],ca:[74,350],na:[196,276],ba:[322,276],cb:[306,205],rm:[126,210],fi:[202,150],bo:[198,104],
  ge:[58,142],to:[0,68],mi:[88,28],ve:[234,60],bz:[186,6],tr:[326,114],
  pg:[320,160],ur:[292,150],tp:[336,346],mt:[318,322],ao:[-18,14],aq:[268,222]};
const QUADRO={x:-34,y:-12,w:420,h:450};
const percento=(v,da,lungo)=>`${((v-da)/lungo*100).toFixed(2)}%`;
let scelta,scheda;

function apri(id){
  scelta=id;
  for(const c of $('cities').children)c.hidden=c.dataset.city!==id;
  scheda.setAttribute('aria-labelledby',`cn-${id}`);
  scheda.showModal();$('cities').scrollTop=0}

function cartina(){
  const punti=PERCORSO.map(c=>({...c,qui:proietta(c.lon,c.lat).map(v=>+v.toFixed(1)),nome_:NOMI[c.id]}));
  const righe=punti.map(({qui:[x,y],nome_:[a,b]})=>`<path class="filo" d="M${x} ${y}L${a} ${b}"/><circle cx="${x}" cy="${y}" r="5"/>`).join('');
  const nomi=punti.map(({id,nome,nome_:[x,y]})=>`<button type="button" data-apri="${id}" style="left:${percento(x,QUADRO.x,QUADRO.w)};top:${percento(y,QUADRO.y,QUADRO.h)}">${nome}</button>`).join('');
  return `<svg viewBox="${Object.values(QUADRO).join(' ')}" aria-hidden="true"><path class="terra" d="${ITALIA}"/>${righe}</svg>${nomi}`}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`#cartina{position:relative;flex:none;aspect-ratio:${QUADRO.w}/${QUADRO.h};width:max(270px,min(100cqw,100cqh*${(QUADRO.w/QUADRO.h).toFixed(3)}))}
#cartina svg{display:block;width:100%;height:100%}
#cartina .terra{fill:#7a4a34;stroke:#e3a43c;stroke-width:1.5;stroke-linejoin:round}
#cartina .filo{stroke:#fbeedd;stroke-width:1.5;opacity:.7}
#cartina circle{fill:#ffd23a;stroke:#170c12;stroke-width:2}
#cartina button{-webkit-tap-highlight-color:transparent;position:absolute;transform:translate(-50%,-50%);min-height:32px;padding:4px 9px;font:800 13px/1.2 Rubik,system-ui,sans-serif;white-space:nowrap;border-width:2px;border-radius:16px;box-shadow:0 3px 0 #0008}
#cartina button::after{content:"";position:absolute;inset:-5px}
@media(max-width:380px){#cartina button{font-size:12px;padding:3px 7px;min-height:30px}}
@media(max-width:340px){#cartina button{font-size:11px;padding:2px 5px;min-height:28px}}
#cartina button:active{transform:translate(-50%,calc(-50% + 2px));box-shadow:0 1px 0 #0008}
#scheda{width:min(100%,560px);height:100%;max-width:100%;max-height:100%;margin:auto;padding:0 12px;border:0;background:#170c12;color:var(--ink)}
#scheda[open]{display:flex;flex-direction:column}
#scheda::backdrop{background:#170c12ee}
#cities{flex:1;min-height:0;overflow:auto;padding:12px 0}
#chiudiScheda{position:absolute;z-index:1;top:20px;right:22px;width:44px;min-height:44px;padding:0;font:800 20px/1 Rubik,system-ui,sans-serif;background:#170c12cc;border-width:2px;box-shadow:none}
#scheda .sotto{padding:4px 0 max(14px,env(safe-area-inset-bottom));text-align:center}
#scheda .liv{margin:0 auto 10px}
#gioca{width:100%;max-width:520px}
@media(max-height:620px){#scheda .liv>b,#scheda .liv small{display:none}#scheda .liv button{min-height:40px}}`;
document.head.appendChild(css);
scheda=$('scheda');$('cartina').innerHTML=cartina();
$('cartina').addEventListener('click',e=>{const b=e.target.closest('[data-apri]');if(b)apri(b.dataset.apri)});
$('chiudiScheda').addEventListener('click',()=>scheda.close());
$('gioca').addEventListener('click',()=>{scheda.close();stato.start(scelta)})}

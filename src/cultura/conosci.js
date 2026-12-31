import {stato} from '../stato.js';
import {$} from '../motore/00-base.js';
import {nomeCitta} from '../menu/schede.js';
import {CULTURA} from './testi.js';

// ================= "Conosci la città": the button on the map card and at the end of a game, and the card it opens =================
// The texts are in testi.js and travel inside the page, so the card works offline; only the links to the sources need the network.
let dlg,fine;

const crea=(tag,testo,classe)=>{const e=document.createElement(tag);if(testo)e.textContent=testo;if(classe)e.className=classe;return e};

function fonte([nome,url]){const a=crea('a',nome);a.href=url;a.target='_blank';a.rel='noopener';return a}

function voce(v){
  const s=crea('section'),p=crea('p',null,'fonti');
  p.append('Fonti: ',...v.fonti.flatMap((f,i)=>i?[' · ',fonte(f)]:[fonte(f)]));
  s.append(crea('h3',v.titolo),crea('p',v.testo),p);return s}

function apri(id){
  const testo=dlg.querySelector('.testo'),{voci,regione}=CULTURA[id];
  testo.replaceChildren(crea('h2',nomeCitta(id)),...voci.map(voce),
    ...(regione?[crea('h2',regione.nome,'regione'),...regione.voci.map(voce)]:[]));
  dlg.showModal();testo.scrollTop=0}

function bottone(testo,quando){const b=crea('button',testo,'conosci');b.type='button';b.addEventListener('click',quando);return b}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`button.conosci{font:800 14px/1.2 Rubik,system-ui,sans-serif;min-height:44px;padding:8px 18px;background:#fbeedd;color:#3a2410;border:2px solid var(--ochre);border-radius:22px;box-shadow:0 3px 0 #0008}
.city .conosci{align-self:center;flex:none}
#end .row .conosci{font-size:14px;min-height:46px;padding:8px 18px}
#end .row .conosci[hidden]{display:none}
#conosci{width:min(100%,560px);height:100%;max-width:100%;max-height:100%;margin:auto;padding:0 16px;border:0;background:#fbeedd;color:#2a1a10}
#conosci[open]{display:flex;flex-direction:column}
#conosci::backdrop{background:#170c12ee}
#conosci .testo{flex:1;min-height:0;overflow:auto;padding:16px 0;touch-action:pan-y;user-select:text;-webkit-user-select:text}
#conosci h2{font-family:Bungee,Impact,sans-serif;font-weight:400;font-size:30px;line-height:1.1;margin:0 0 4px;color:#8a2a16;text-align:center}
#conosci h2.regione{font-size:22px;margin:28px 0 0}
#conosci section{border-top:2px solid #e3a43c88;margin-top:14px;padding-top:10px}
#conosci h3{font-size:17px;margin:0 0 4px;color:#8a2a16}
#conosci p{margin:0;font-size:16px;line-height:1.5}
#conosci .fonti{font-size:12px;margin-top:2px;color:#6a5030}
#conosci a{color:inherit;overflow-wrap:anywhere;display:inline-block;padding:6px 0}
#conosci form{flex:none;text-align:center;padding:8px 0 max(14px,env(safe-area-inset-bottom))}`;
document.head.appendChild(css);
dlg=crea('dialog');dlg.id='conosci';dlg.setAttribute('aria-label','Conosci la città');
dlg.innerHTML='<div class="testo"></div><form method="dialog"><button>Chiudi</button></form>';
document.body.appendChild(dlg);
for(const id of Object.keys(CULTURA))
  document.querySelector(`.city[data-city="${id}"] small`).after(bottone('Conosci la città',()=>apri(id)));
fine=bottone('Conosci la città',()=>apri(stato.C.id));fine.hidden=true;
$('menu2').parentNode.appendChild(fine);
{const f=stato.onFinish;stato.onFinish=vinta=>{f(vinta);fine.hidden=!CULTURA[stato.C.id]}}
}

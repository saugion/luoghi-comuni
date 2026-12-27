import {stato} from '../stato.js';
import {$} from '../motore/00-base.js';
import {OPT} from '../motore/01-opzioni.js';
import {P} from '../motore/04-stato-audio-input.js';
import {LIV} from '../motore/16-difficolta.js';
import {secondi} from '../motore/21-cartolina.js';
import {puntiCombo} from '../motore/25-combo.js';
import {salvaArcade, classificaRaggiungibile, mostraClassifica} from '../motore/24-classifica.js';
import {PERCORSO} from './percorso.js';
import {mappa} from './mappa.js';
import {leggi, scrivi, nuovo, prossima, totale} from './viaggio.js';

// ================= arcade mode: all the cities in a row on the map of Italy, one difficulty from start to end =================
// While an arcade city is being played stato.arcade holds the journey; in free play it is null.
let viaggio=null,schermo,corpo,scelto,nota;

const cifre=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const punteggio=()=>totale(viaggio,LIV[viaggio.livello].n);
const crea=(tag,testo,classe)=>{const e=document.createElement(tag);if(testo!=null)e.textContent=testo;if(classe)e.className=classe;return e};
const tasto=(testo,fn,classe)=>{const b=crea('button',testo,classe);b.type='button';b.addEventListener('click',fn);return b};

// ---------- the map screen ----------
function sceltaLivello(){
  const box=crea('div',null,'liv'),riga=crea('div'),spiega=crea('small',LIV[scelto].d);
  const tasti=Object.entries(LIV).map(([chiave,l])=>{const b=tasto(l.n,()=>{scelto=chiave;spiega.textContent=LIV[chiave].d;for(const t of tasti)t.setAttribute('aria-pressed',t===b)});b.setAttribute('aria-pressed',chiave===scelto);return b});
  riga.append(...tasti);box.append(crea('b','Livello, fino alla fine'),riga,spiega);return box}

// a second tap confirms: a journey is long to redo
function daCapo(testo){
  let sicuro=false;
  const b=tasto(testo,()=>{if(!sicuro){sicuro=true;b.textContent='Tocca ancora per cancellare il viaggio';return}viaggio=null;scrivi(null);disegna()},'ar-link');
  return b}

function parti(){
  if(!viaggio){viaggio=nuovo(scelto);scrivi(viaggio)}
  stato.arcade=viaggio;stato.start(prossima(viaggio).id)}

function disegna(){
  const fatte=viaggio?.tappe.length??0,citta=viaggio?prossima(viaggio):PERCORSO[0],cartina=crea('div',null,'ar-mappa');
  cartina.innerHTML=mappa(fatte);
  const nodi=[crea('h2',citta?'Arcade':'Italia liberata!')];
  if(!viaggio)nodi.push(crea('p',`Da ${PERCORSO[0].nome} a ${PERCORSO.at(-1).nome}: ${PERCORSO.length} città di fila. Se ti abbattono rifai la città, i punti già fatti restano.`,'ar-testo'),sceltaLivello());
  else nodi.push(crea('p',`${LIV[viaggio.livello].n} · ${fatte}/${PERCORSO.length} città · ${cifre(punteggio())} punti`+(viaggio.morti?` · abbattuto ${viaggio.morti} ${viaggio.morti===1?'volta':'volte'}`:''),'ar-conto'));
  nodi.push(cartina);
  if(citta)nodi.push(tasto(viaggio?`Gioca a ${citta.nome}`:`Parti da ${citta.nome}`,parti));
  nota=crea('p','','ar-testo');nota.setAttribute('role','status');
  const altro=crea('div',null,'ar-riga');
  if(viaggio)altro.append(daCapo(citta?'Ricomincia da capo':'Nuovo viaggio'));
  const classifica=tasto('Classifica Arcade',()=>mostraClassifica('arcade',LIV[viaggio?.livello??scelto].n),'ar-link');classifica.hidden=true;
  classificaRaggiungibile().then(si=>classifica.hidden=!si);
  altro.append(classifica,tasto('Modalità libera',chiudi,'ar-link'));
  corpo.replaceChildren(...nodi,nota,altro);
  if(fatte)invia()}

// the whole journey is sent every time, so a city missed while offline is recovered with the next one
async function invia(){
  const v=viaggio,dove=nota;
  try{const r=await salvaArcade(LIV[v.livello].n,v.tappe),io=r?.classifica.io;
    if(io&&v===viaggio)dove.textContent=`In classifica Arcade sei ${io.posto}° su ${r.classifica.totale}.`}
  catch(e){console.warn(e)}}

function apri(){viaggio=leggi();scelto=viaggio?.livello??OPT.lvl;disegna();schermo.classList.remove('hide');schermo.scrollTop=0}
function chiudi(){schermo.classList.add('hide')}

// ---------- pause and end of a city ----------
function etichette(){
  const a=stato.arcade;
  $('menu1').textContent=a?'Torna alla mappa':'Cambia città';
  $('menu2').textContent='Cambia città';$('again').textContent='Rigioca';$('again').hidden=false;
  document.querySelector('[data-liv=pause]').hidden=!!a;
  $('ar-fine').hidden=true}

function fine(vinta){
  const citta=prossima(viaggio);
  if(citta?.id!==stato.C.id)return;
  // kept inside what salva_arcade accepts, or one odd city would keep the whole journey off the leaderboard
  if(vinta)viaggio.tappe.push({secondi:Math.max(30,secondi()),nemici:stato.kills,salute:Math.max(1,Math.round(P.hp)),combo:puntiCombo()});else viaggio.morti++;
  scrivi(viaggio);
  const dopo=prossima(viaggio),riga=$('ar-fine');
  riga.textContent=`Arcade: ${viaggio.tappe.length}/${PERCORSO.length} città, ${cifre(punteggio())} punti in tutto.`;riga.hidden=false;
  $('again').hidden=vinta;$('again').textContent=`Riprova ${citta.nome}`;
  $('menu2').textContent=!vinta?'Torna alla mappa':dopo?`Avanti: ${dopo.nome}`:'Guarda l’Italia';
  if(vinta)invia()}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`#arcade{z-index:11;background:linear-gradient(180deg,#170c12,#3a1430 60%,#5a1a20)}
#arcade .card{max-width:440px;display:flex;flex-direction:column;align-items:center;gap:10px}
#arcade h2{font-family:Bungee,Impact,sans-serif;font-weight:400;font-size:clamp(30px,9vw,44px);line-height:1.05;margin:0;color:var(--ochre)}
#arcade p{margin:0}#arcade .liv{margin:0;width:100%}
.ar-testo{font-size:14px;line-height:1.4;color:#f3dcc4;text-wrap:pretty}.ar-testo:empty{display:none}
.ar-conto,#ar-fine{font-weight:800;color:#ffd23a;font-variant-numeric:tabular-nums}
.ar-riga{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 16px}
button.ar-link{font:600 14px Rubik,system-ui,sans-serif;background:none;border:0;box-shadow:none;color:#ffe3b0;text-decoration:underline;padding:6px 4px;min-height:44px}
.ar-mappa{width:100%}.ar-mappa svg{display:block;margin:0 auto;width:100%;height:auto;max-height:52vh;font:800 13px Rubik,system-ui,sans-serif}
.ar-mappa .terra{fill:#7a4a34;stroke:#e3a43c;stroke-width:1.5;stroke-linejoin:round}
.ar-mappa polyline{fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.ar-mappa .da-fare{stroke:#fbeedd99;stroke-dasharray:2 7}.ar-mappa .fatta-strada{stroke:#ffd23a}
.ar-mappa text{fill:#fbeedd;stroke:#170c12;stroke-width:3.5;paint-order:stroke}
.ar-mappa circle{stroke:#170c12;stroke-width:2}.ar-mappa .dopo circle{fill:#fbeedd}.ar-mappa .fatta circle{fill:#5ac46a}
.ar-mappa .qui circle{fill:#ffd23a;stroke:#fff;animation:ar-qui 1.2s ease-in-out infinite alternate}.ar-mappa .qui text{fill:#ffd23a;font-size:16px}
@keyframes ar-qui{to{stroke-width:7}}
@media(prefers-reduced-motion:reduce){.ar-mappa .qui circle{animation:none}}
@media(orientation:landscape) and (max-height:620px){#arcade .card{max-width:860px;display:grid;grid-template-columns:auto 1fr;column-gap:24px;align-content:center}
#arcade .card>*{grid-column:2;justify-self:center}#arcade .ar-mappa{grid-column:1;grid-row:1/span 7;width:42vw}.ar-mappa svg{max-height:88vh}}
#arcadeBtn{width:100%;max-width:520px;margin:0 auto 4px;display:block}#arcadeBtn small{display:block;font:600 13px Rubik,system-ui,sans-serif}
#ar-fine{margin:0 auto 12px}`;
document.head.appendChild(css);
schermo=$('arcade');corpo=schermo.firstElementChild;stato.arcade=null;
const riga=crea('p');riga.id='ar-fine';riga.hidden=true;$('endS').after(riga);
$('arcadeBtn').addEventListener('click',apri);
// a city chosen on the map is always free play
document.addEventListener('click',e=>{if(e.target.closest('#gioca'))stato.arcade=null},true);
// these run after the game's own handlers, which have already gone back to the menu
for(const id of['menu1','menu2'])$(id).addEventListener('click',()=>{if(!stato.arcade)return;stato.arcade=null;etichette();apri()});
{const ng=stato.newGame;stato.newGame=function(){ng();etichette()}}
{const f=stato.onFinish;stato.onFinish=vinta=>{f(vinta);if(stato.arcade)fine(vinta)}}
// the map stays on screen while the city loads and leaves when the game starts
{const f=stato.frame;stato.frame=function(now){if(stato.state==='play'&&!schermo.classList.contains('hide'))chiudi();f(now)}}
}

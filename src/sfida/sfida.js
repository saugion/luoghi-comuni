import {stato} from '../stato.js';
import {$} from '../motore/00-base.js';
import {SCN} from '../motore/06-render-base.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';
import {REGOLE, GIRO} from './regole.js';
import {oggi, seme} from './giorno.js';
import {velo} from './velo.js';

// ================= the daily challenge: one city a day with its trouble, the same streets for everybody, its own board =================
// While it is being played stato.sfida holds the day; otherwise it is null.
const PUBBLICO='luoghi-comuni.vercel.app';
const parametri=new URLSearchParams(location.search);
// ?prova=to plays another city's challenge to try it out; its score is not saved. Not on the public site
const prova=location.hostname===PUBBLICO?null:parametri.get('prova');
let tasto,nebbia=null,ricarica;

function diOggi(){
  const o=oggi(),citta=REGOLE[prova]?prova:GIRO[o.numero%GIRO.length];
  return{...o,citta,...REGOLE[citta],prova:citta===prova,livello:'medio',penalita:0}}

const nomeCitta=id=>document.querySelector(`.city[data-city=${id}] .cn`).textContent.replace(' 3D','');

function etichetta(){
  const s=diOggi(),sotto=document.createElement('small'),che=document.createElement('small');
  sotto.textContent=`${parametri.has('sfida')?'Ti hanno sfidato! ':''}Oggi ${nomeCitta(s.citta)}: ${s.nome.toLowerCase()}${s.prova?' (prova)':''}`;
  che.textContent=s.testo;che.className='sf-testo';
  tasto.replaceChildren('Sfida del giorno',sotto,che)}

// what a challenge changed on things that outlive the game goes back before the next city is built
function ripristina(){
  velo();
  if(nebbia){Object.assign(SCN.fog,nebbia);nebbia=null}
  if(ricarica){ricarica.citta.ammoN=ricarica.prima;ricarica=null}}

function esci(){stato.sfida=null;ripristina();etichetta()}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`#sfidaBtn{width:100%;max-width:520px;margin:10px auto 4px;display:block;background:#2f6a4a}
#sfidaBtn small{display:block;font:800 14px Rubik,system-ui,sans-serif}#sfidaBtn .sf-testo{font-weight:400;font-size:13px}`;
document.head.appendChild(css);
stato.sfida=null;
tasto=document.createElement('button');tasto.type='button';tasto.id='sfidaBtn';$('arcadeBtn').after(tasto);etichetta();
tasto.addEventListener('click',()=>{stato.arcade=null;stato.sfida=diOggi();stato.start(stato.sfida.citta)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)etichetta()});
// any other way of playing leaves the challenge
document.addEventListener('click',e=>{if(e.target.closest('.city, #arcadeBtn'))esci()},true);
for(const id of['menu1','menu2'])$(id).addEventListener('click',()=>{if(stato.sfida)esci()});

// the same streets for everybody: the draw of foes and pickups runs on the day's numbers
{const mischia=stato.shuffleCity;stato.shuffleCity=function(){
  if(!stato.sfida)return mischia();
  const caso=Math.random;Math.random=seme(stato.sfida.giorno+stato.sfida.citta);
  try{mischia()}finally{Math.random=caso}}}

{const ng=stato.newGame;stato.newGame=function(){
  ripristina();const s=stato.sfida;
  if(s){s.penalita=0;
    if(s.ricarica){const citta=CITIES[s.citta];ricarica={citta,prima:citta.ammoN};citta.ammoN=s.ricarica}}
  ng();
  if(!s||s.citta!==stato.C.id)return;
  if(SCN){const {near,far}=SCN.fog;nebbia={near,far}}
  s.inizia?.(seme(`${s.giorno}-${s.citta}-arredi`));
  document.querySelector('[data-liv=pause]').hidden=true}}

{const f=stato.onFinish;stato.onFinish=vinta=>{f(vinta);if(stato.sfida)velo()}}
{const su=stato.update;stato.update=function(dt){
  const s=stato.sfida;
  if(s&&stato.state==='play')s.passo?.(dt);
  su(dt);
  if(s&&stato.state==='play')s.dopo?.(dt)}}
}

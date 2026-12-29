import {stato} from '../stato.js';
import {$} from '../motore/00-base.js';
import {SCN} from '../motore/06-render-base.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';
import {REGOLE, GIRO} from './regole.js';
import {oggi, seme} from './giorno.js';
import {nomeCitta} from '../menu/schede.js';
import {velo} from './velo.js';

// ================= the daily challenge: one city a day with its trouble, the same streets for everybody, its own board =================
// While it is being played stato.sfida holds the day; otherwise it is null.
const PUBBLICO='luoghi-comuni.vercel.app';
const parametri=new URLSearchParams(location.search);
// ?prova=to plays another city's challenge to try it out; its score is not saved. Not on the public site
const prova=location.hostname===PUBBLICO?null:parametri.get('prova');
let tasto,nebbia=null,ricarica;
const dialogo=document.createElement('dialog');

function diOggi(){
  const o=oggi(),citta=REGOLE[prova]?prova:GIRO[o.numero%GIRO.length];
  return{...o,citta,...REGOLE[citta],prova:citta===prova,livello:'medio',penalita:0}}


function etichetta(){
  const s=diOggi(),sotto=document.createElement('small');
  sotto.textContent=`${parametri.has('sfida')?'Ti hanno sfidato! ':''}Oggi ${nomeCitta(s.citta)}: ${s.nome.toLowerCase()}${s.prova?' (prova)':''}`;
  tasto.replaceChildren('Sfida del giorno',sotto)}

// today's trouble is told before the game starts
function racconta(){
  const s=diOggi(),crea=(tag,testo)=>{const e=document.createElement(tag);e.textContent=testo;return e};
  const testo=document.createElement('div');testo.className='testo';
  testo.append(crea('h2','Sfida del giorno'),crea('h3',`Oggi ${nomeCitta(s.citta)}: ${s.nome.toLowerCase()}`),crea('p',s.testo));
  const gioca=crea('button','Gioca'),chiudi=crea('button','Chiudi'),modulo=document.createElement('form');
  gioca.type='button';gioca.className='primo';modulo.method='dialog';modulo.append(gioca,chiudi);
  gioca.addEventListener('click',()=>{dialogo.close();stato.arcade=null;stato.sfida=diOggi();stato.start(stato.sfida.citta)});
  dialogo.replaceChildren(testo,modulo);dialogo.showModal()}

// what a challenge changed on things that outlive the game goes back before the next city is built
function ripristina(){
  velo();
  if(nebbia){Object.assign(SCN.fog,nebbia);nebbia=null}
  if(ricarica){ricarica.citta.ammoN=ricarica.prima;ricarica=null}}

function esci(){stato.sfida=null;ripristina();etichetta()}

// run once, in the order listed in main.js
export function avvia(){
// the leaderboard says which city today's board is about
stato.cittaDiOggi=()=>nomeCitta(diOggi().citta);
const css=document.createElement('style');css.textContent=`#sfidaBtn{background:#2f6a4a}
#sfidaBtn small{display:block;font:800 11px Rubik,system-ui,sans-serif}`;
document.head.appendChild(css);
stato.sfida=null;
tasto=document.createElement('button');tasto.type='button';tasto.id='sfidaBtn';$('sfidaPosto').append(tasto);etichetta();
dialogo.className='pannello';dialogo.setAttribute('aria-label','Sfida del giorno');document.body.append(dialogo);
tasto.addEventListener('click',racconta);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)etichetta()});
// any other way of playing leaves the challenge
document.addEventListener('click',e=>{if(e.target.closest('#gioca, #arcadeBtn'))esci()},true);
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

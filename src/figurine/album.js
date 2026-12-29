// ================= the sticker album: its screen, and the two moments when stickers are won =================
import {stato} from '../stato.js';
import {$} from '../motore/00-base.js';
import {foes} from '../motore/04-stato-audio-input.js';
import {LV} from '../motore/16-difficolta.js';
import {CITTA, FIGURE} from './elenco.js';
import {COLPI, avuta, colpite, quante, abbattuto, vinta, regalo} from './raccolta.js';
import {disegna, manda} from './invio.js';
import {STILE} from './stile.js';

let schermo,corpo,scheda,avviso,fine,tastoMenu,nuove=[],timer=0,turno=0;
const contati=new WeakSet();

const crea=(tag,classe,testo)=>{const e=document.createElement(tag);if(classe)e.className=classe;if(testo!=null)e.textContent=testo;return e};
const tasto=(testo,fn,classe)=>{const b=crea('button',classe,testo);b.type='button';b.addEventListener('click',fn);return b};
const foto=(f,alt)=>{const i=crea('img');i.src=`./figurine/${f.img}.webp`;i.alt=alt;i.loading='lazy';return i};

// ---------- the album ----------
const comeAverla=f=>f.tipo==='comune'?`Abbattuti ${colpite(f)} su ${COLPI}`:f.tipo==='rara'?`Libera ${f.luogo}`:'Vinci in Difficile';

function casella(f){
  const mia=avuta(f),b=tasto(null,()=>apriScheda(f),`fg ${f.tipo}${mia?'':' manca'}`),arte=crea('span','fg-arte');
  arte.append(foto(f,''));
  b.disabled=!mia;
  b.append(crea('span','fg-num',f.numero),arte,crea('b',null,mia?f.nome:'???'),crea('small',null,mia?(mia==='regalo'?'Regalo':f.tipo):comeAverla(f)));
  return b}

function riempi(){
  const n=quante(),barra=crea('div','fg-barra'),pieno=crea('i');
  pieno.style.width=`${n/FIGURE.length*100}%`;barra.append(pieno);
  const pagine=CITTA.flatMap(c=>{const titolo=crea('h3',null,c.nome),griglia=crea('div','fg-griglia');
    titolo.append(crea('small',null,` ${quante(c.figure)}/${c.figure.length}`));griglia.append(...c.figure.map(casella));return[titolo,griglia]});
  corpo.replaceChildren(crea('h2',null,'L’album'),crea('p',null,`${n} figurin${n===1?'a':'e'} su ${FIGURE.length}`),barra,...pagine,tasto('Chiudi l’album',chiudi))}

function apri(){
  riempi();schermo.classList.remove('hide');schermo.scrollTop=0;
  try{if(!history.state?.album)history.pushState({album:true},'')}catch(_){}}

// closed from the page: take back the history entry that was there for the back button
function chiudi(){if(history.state?.album)history.back();else nascondi()}
function nascondi(){scheda.close();schermo.classList.add('hide')}

// ---------- one sticker, large ----------
function apriScheda(f){
  const mio=++turno,carta=crea('div',`fg-carta ${f.tipo}`),testa=crea('div','fg-testa');
  testa.append(crea('span',null,`N. ${f.numero}`),crea('span',null,f.tipo));
  carta.append(testa,foto(f,f.nome),crea('h2',null,f.nome),crea('small',null,f.luogo),crea('p',null,f.battuta));
  const nodi=[carta],nota=crea('p','fg-nota');nota.setAttribute('role','status');
  if(f.tipo==='rara'){nota.textContent=avuta(f)==='regalo'?'Te l’ha regalata un amico.':'La tua resta nell’album: all’amico arriva una copia.'}
  if(f.tipo!=='comune'){
    let file=null;disegna(f).then(x=>{if(mio===turno)file=x}).catch(e=>console.warn(e));
    nodi.push(tasto(f.tipo==='rara'?'Mandala a un amico':'Mostrala agli amici',async()=>{const detto=await manda(f,file);if(detto)nota.textContent=detto}))}
  nodi.push(nota,tasto('Chiudi',()=>scheda.close(),'fg-link'));
  scheda.replaceChildren(...nodi);scheda.showModal()}

// ---------- winning ----------
function annuncia(f){
  nuove.push(f);
  avviso.textContent=`Nuova figurina: ${f.nome}`;avviso.classList.add('su');
  clearTimeout(timer);timer=setTimeout(()=>avviso.classList.remove('su'),2600)}

// every foe that has fallen since the last frame, whatever brought it down (a shot, a tram, a volcano)
function conta(){
  for(const n of foes)if(n.dead&&!contati.has(n)){contati.add(n);const f=abbattuto(stato.C.id,n.k);if(f)annuncia(f)}}

function aggiornaMenu(){tastoMenu.replaceChildren('Album',crea('small',null,`${quante()}/${FIGURE.length} figurine`))}

function fineCitta(haVinto){
  conta();
  if(haVinto)nuove.push(...vinta(stato.C.id,LV.n==='Difficile'));
  avviso.classList.remove('su');aggiornaMenu();
  fine.textContent=nuove.length===1?`Nuova figurina: ${nuove[0].nome}`:`${nuove.length} figurine nuove: guarda l’album`;
  fine.hidden=!nuove.length}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=STILE;document.head.appendChild(css);
schermo=crea('div','screen hide');schermo.id='album';corpo=crea('div','card');schermo.append(corpo);
scheda=crea('dialog');scheda.id='fg-scheda';
avviso=crea('div');avviso.id='fg-avviso';avviso.setAttribute('role','status');
document.body.append(schermo,scheda,avviso);
tastoMenu=tasto('',apri);tastoMenu.id='albumBtn';$('arcadeBtn').after(tastoMenu);aggiornaMenu();
fine=tasto('',apri,'fg-link');fine.id='fg-fine';fine.hidden=true;$('endS').after(fine);
addEventListener('popstate',()=>{if(!schermo.classList.contains('hide'))nascondi()});
{const ng=stato.newGame;stato.newGame=function(){nuove=[];fine.hidden=true;ng()}}
{const f=stato.frame;stato.frame=function(now){f(now);if(stato.state==='play')conta()}}
{const f=stato.onFinish;stato.onFinish=haVinto=>{f(haVinto);fineCitta(haVinto)}}
// a friend's gift link: take it in, open the album on it, and clean the address
const q=new URLSearchParams(location.search),img=q.get('figurina'),dono=img&&regalo(img);
if(img){q.delete('figurina');try{history.replaceState(history.state,'',location.pathname+(q.size?'?'+q:'')+location.hash)}catch(_){}}
if(dono){aggiornaMenu();apri();apriScheda(dono)}
}

// Installing the game. A phone is asked once: Android at the end of the first game, when Chrome is ready to install,
// iPhone at the first visit. Who says no still finds the button on the home screen.
// Chrome hands out its install window (`beforeinstallprompt`) only after a tap and some seconds on the page,
// and iPhones never do: until then, or there, the same dialog says where to tap in the browser.
import {$} from '../motore/00-base.js';
import {stato} from '../stato.js';
import {crea, tasto, scrivi as etichetta, riquadro} from './riquadro.js';

const CASSA='lc-installa';   // 'no': do not ask again; 'si': installed
const ua=navigator.userAgent;
const iphone=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1;
const dentroUnaApp=/; wv\)|FBAN|FBAV|Instagram/.test(ua);
const aperta=()=>navigator.standalone||matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
const leggi=()=>{try{return localStorage.getItem(CASSA)}catch(_){return null}};
const scrivi=v=>{try{localStorage.setItem(CASSA,v)}catch(_){}};

let finestra=null,dlg,testo,si,bottone;

const passi=()=>iphone?'In Safari tocca il tasto Condividi, poi «Aggiungi alla schermata Home».'
  :'Nel browser tocca ⋮ in alto a destra, poi «Installa app» o «Aggiungi a schermata Home».';

async function installa(){
  if(!finestra){testo.textContent=passi();si.hidden=true;return}
  const f=finestra;finestra=null;dlg.close();
  f.prompt();
  if((await f.userChoice).outcome==='accepted')installata()}
function installata(){scrivi('si');bottone.hidden=true;dlg.close()}

function chiedi(){
  testo.textContent='Si apre dalla schermata Home, a tutto schermo, come un’app. Non occupa quasi niente.';
  si.hidden=false;dlg.showModal()}

// long enough to read the result; who has already moved on is asked after the next game
function dopoLaPartita(){
  const finita=stato.onFinish;
  stato.onFinish=vinta=>{finita(vinta);
    setTimeout(()=>{if(!leggi()&&!dlg.open&&!$('end').classList.contains('hide'))chiedi()},2500)}}

// after the loading screen, so the question is not covered by it
function dopoIlCaricamento(fn){
  const boot=$('boot');
  if(!boot||boot.classList.contains('hide'))return fn();
  new MutationObserver((_,o)=>{if(boot.classList.contains('hide')){o.disconnect();fn()}}).observe(boot,{attributes:true})}

export function avvia(){
  if(!location.protocol.startsWith('http'))return;
  if(aperta()){scrivi('si');return}
  if(!matchMedia('(pointer: coarse)').matches||dentroUnaApp)return;
  testo=crea('p');testo.setAttribute('role','status');
  si=tasto('Sì, installa',installa);
  dlg=crea('dialog',null,'app-domanda');
  dlg.append(crea('h2','Installare il gioco?'),testo,si,tasto('No, gioco nel browser',()=>{scrivi('no');dlg.close()},'app-link'));
  document.body.appendChild(dlg);
  bottone=tasto('',()=>{if(finestra)return installa();chiedi();installa()});etichetta(bottone,'Installa','il gioco');
  bottone.hidden=leggi()==='si';
  riquadro().prepend(bottone);
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();finestra=e;bottone.hidden=false;
    // the window is here: a dialog already showing the steps goes back to the one-tap button
    if(dlg.open&&si.hidden){dlg.close();chiedi()}});
  addEventListener('appinstalled',installata);
  if(!iphone)return dopoLaPartita();
  // a gift or challenge link has its own screen to show first
  if(!leggi()&&!location.search)dopoIlCaricamento(chiedi)}

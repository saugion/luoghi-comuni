import {stato} from '../stato.js';
import {$} from './00-base.js';
import {P, initAudio} from './04-stato-audio-input.js';
import {LV} from './16-difficolta.js';
import {secondi} from './21-cartolina.js';
import {puntiCombo} from './25-combo.js';
import {PERCORSO} from '../arcade/percorso.js';

// ================= nickname and leaderboard =================
// The player is a secret code made by the server and kept in this browser; the same code brings the name back on another phone.
// The key below is the public one, meant to sit in the page: the tables are closed and only a few functions answer it.
const API='https://rkgsdarizichzuvubnyl.supabase.co/rest/v1/rpc/', KEY='sb_publishable_l39LZvVmWGav_mphNX6cPA_xQ4huF2G';
const CASSA='lc-giocatore', LIVELLI=['Facile','Medio','Difficile'];
const ERRORI={NICK_PRESO:'Questo nickname è già preso, provane un altro.',NICK_NON_VALIDO:'Da 3 a 16 caratteri: lettere, numeri, spazio, punto, trattino.',
  CODICE_ERRATO:'Codice non riconosciuto.',TROPPE_ISCRIZIONI:'Troppe iscrizioni in questo momento, riprova più tardi.',PARTITA_NON_VALIDA:'Questa partita non entra in classifica.',SFIDA_SCADUTA:'Questa sfida è scaduta: oggi ce n’è una nuova.'};
let io=null,online=null,saltato=false,dlg,corpo,fine,riga,turno=0,ritorno=null;

async function chiama(fn,dati){
  const stop=new AbortController(),t=setTimeout(()=>stop.abort(),6000);
  try{const r=await fetch(API+fn,{method:'POST',signal:stop.signal,headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(dati)});
    const j=await r.json();if(!r.ok)throw Object.assign(new Error(j.message),{codice:j.message,tipo:j.code});return j}
  finally{clearTimeout(t)}}
const spiega=e=>ERRORI[e?.codice]||'La classifica non risponde. Controlla la connessione e riprova.';
// a database still without supabase/combo.sql does not know the combo: the score goes in without it
const salvaPunteggio=async({p_combo,...partita})=>{
  try{return await chiama('salva_punteggio',{...partita,p_combo})}
  catch(e){if(e?.tipo!=='PGRST202')throw e;return chiama('salva_punteggio',partita)}};
// is there a leaderboard to talk to? (not in the private preview, which cannot reach other sites)
export const classificaRaggiungibile=()=>online??=chiama('classifica',{p_citta:'bo',p_livello:'Medio'}).then(()=>true,()=>{setTimeout(()=>online=null,60000);return false});

const ricorda=g=>{io=g;try{localStorage.setItem(CASSA,JSON.stringify(g))}catch(_){}aggiornaRiga()};
const crea=(tag,testo,classe)=>{const e=document.createElement(tag);if(testo!=null)e.textContent=testo;if(classe)e.className=classe;return e};
const tasto=(testo,fn,classe)=>{const b=crea('button',testo,classe);b.type='button';b.addEventListener('click',fn);return b};
const cifre=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const orario=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;
const nomeCitta=id=>document.querySelector(`.city[data-city=${id}] .cn`)?.textContent.replace(' 3D','')||id;

function campo(etichetta,attr){const l=crea('label',etichetta),i=document.createElement('input');Object.assign(i,{type:'text',autocomplete:'off',spellcheck:false},attr);
  // letters typed here are not game commands
  i.addEventListener('keydown',e=>e.stopPropagation());l.appendChild(i);return[l,i]}

function apri(...nodi){corpo.replaceChildren(...nodi);dlg.classList.remove('hide');dlg.scrollTop=0}
function chiudi(){turno++;dlg.classList.add('hide')}

// ---------- first game: choose a nickname (or bring back an old one) ----------
function chiediNome(poi){
  const nota=crea('p',io?`Prima di cambiare, segnati il codice di ${io.nickname}: ${io.codice}`:'Il nickname è pubblico in classifica: meglio non usare nome e cognome.','cl-nota');nota.setAttribute('role','status');
  const [l,i]=campo('Il tuo nickname',{maxLength:16,autocapitalize:'words',enterKeyHint:'go'});
  const ok=tasto('Gioca',async()=>{ok.disabled=true;nota.textContent='Un momento…';const mio=turno;
    try{const g=await chiama('registra',{p_nickname:i.value});ricorda({nickname:g.nickname,codice:g.codice});if(mio===turno)mostraCodice(poi)}
    catch(e){nota.textContent=spiega(e);ok.disabled=false}});
  i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!ok.disabled)ok.click()});
  const altro=crea('div',null,'cl-riga');altro.append(tasto('Ho già un codice',()=>chiediCodice(poi),'cl-link'),tasto(poi?'Gioca senza classifica':'Chiudi',()=>{if(poi)saltato=true;chiudi();poi?.()},'cl-link'));
  apri(crea('h2','Chi sei?'),l,ok,nota,altro)}

function chiediCodice(poi){
  const nota=crea('p','','cl-nota');nota.setAttribute('role','status');
  const [l,i]=campo('Il tuo codice di recupero',{maxLength:20,autocapitalize:'characters',placeholder:'XXXX-XXXX-XXXX'});
  const ok=tasto('Entra',async()=>{ok.disabled=true;nota.textContent='Un momento…';const mio=turno;
    try{const g=await chiama('accedi',{p_codice:i.value});ricorda({nickname:g.nickname,codice:i.value.trim().toUpperCase()});if(mio===turno){chiudi();poi?.()}}
    catch(e){nota.textContent=spiega(e);ok.disabled=false}});
  i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!ok.disabled)ok.click()});
  apri(crea('h2','Bentornato'),l,ok,nota,tasto('Indietro',()=>chiediNome(poi),'cl-link'))}

function mostraCodice(poi){
  const nota=crea('p','Conservalo: serve a ritrovare il tuo nome se cambi telefono o cancelli i dati del browser.','cl-nota');nota.setAttribute('role','status');
  const copia=tasto('Copia il codice',async()=>{try{await navigator.clipboard.writeText(io.codice);nota.textContent='Codice copiato.'}catch(_){nota.textContent='Non riesco a copiarlo: segnalo o fai uno screenshot.'}},'cl-link');
  apri(crea('h2',`Ciao, ${io.nickname}!`),crea('p','Il tuo codice di recupero'),crea('p',io.codice,'cl-codice'),nota,tasto(poi?'Gioca':'Chiudi',()=>{chiudi();poi?.()}),copia)}

// ---------- the board ----------
function tabella(c){
  const t=crea('table');
  const righe=c.primi.slice();if(c.io&&!righe.some(r=>r.posto===c.io.posto))righe.push(c.io);
  for(const r of righe){const tr=crea('tr',null,c.io&&r.posto===c.io.posto?'io':'');// a city shows the time, the arcade journey how far it got
    tr.append(crea('td',`${r.posto}°`),crea('td',r.nickname),crea('td',r.tappe?`${r.tappe}/${PERCORSO.length} città`:orario(r.secondi)),crea('td',cifre(r.punti)));t.appendChild(tr)}
  return righe.length?t:crea('p','Ancora nessuno: il primo posto è tuo.','cl-nota')}

export function mostraClassifica(citta=stato.sfida?'sfida':stato.C.id,livello=LV.n){
  const scelta=(voci,val,label)=>{const s=document.createElement('select');s.setAttribute('aria-label',label);for(const [v,n] of voci){const o=crea('option',n);o.value=v;s.appendChild(o)}s.value=val;return s};
  const sc=scelta([['sfida','Sfida di oggi'],['arcade','Arcade'],...[...document.querySelectorAll('.city[data-city]')].map(b=>[b.dataset.city,nomeCitta(b.dataset.city)])],citta,'Città'),sl=scelta(LIVELLI.map(l=>[l,l]),livello,'Livello');
  const lista=crea('div');lista.setAttribute('role','status');
  const carica=async()=>{const mio=++turno;lista.replaceChildren(crea('p','Carico…','cl-nota'));
    const dati={p_livello:sl.value,p_codice:io?.codice??null};
    // the daily challenge is at one level for everybody
    sl.hidden=sc.value==='sfida';
    try{const c=await(sc.value==='sfida'?chiama('classifica_sfida',{p_codice:dati.p_codice}):sc.value==='arcade'?chiama('classifica_arcade',dati):chiama('classifica',{p_citta:sc.value,...dati}));if(mio===turno)lista.replaceChildren(tabella(c))}
    catch(e){if(mio===turno)lista.replaceChildren(crea('p',spiega(e),'cl-nota'))}};
  sc.addEventListener('change',carica);sl.addEventListener('change',carica);
  const sel=crea('div',null,'cl-riga');sel.append(sc,sl);
  apri(crea('h2','Classifica'),sel,lista,tasto('Chiudi',chiudi));carica()}

function aggiornaRiga(){
  riga.replaceChildren();
  if(io)riga.append(crea('span',`Giochi come ${io.nickname}`),tasto('Il mio codice',()=>mostraCodice(),'cl-link'),tasto('Cambia giocatore',()=>chiediNome(),'cl-link'));
  else riga.append(tasto('Scegli il nickname',()=>chiediNome(),'cl-link'));
  riga.append(tasto('Classifica',()=>mostraClassifica()))}

// ---------- the arcade journey ----------
// null without a nickname
export const salvaArcade=async(livello,tappe)=>io?chiama('salva_arcade',{p_codice:io.codice,p_livello:livello,p_tappe:tappe}):null;

// ---------- end of a level ----------
async function salva(partita,mio){
  fine.replaceChildren(crea('p','Salvo il punteggio…','cl-nota'));fine.hidden=false;
  try{const sfida='p_giorno'in partita;
    const r=await(sfida?chiama('salva_sfida',partita):salvaPunteggio(partita));if(mio!==ritorno)return;
    const c=r.classifica,dove=sfida?'nella sfida di oggi':`a ${nomeCitta(partita.p_citta)} (${partita.p_livello.toLowerCase()})`,posto=c.io?`Sei ${c.io.posto}° su ${c.totale} ${dove}.`:'';
    fine.replaceChildren(crea('p',(r.record?'Nuovo record personale! ':'Il tuo record resta migliore. ')+posto,'cl-posto'),tabella(c))}
  catch(e){if(mio!==ritorno)return;const p=crea('p',spiega(e),'cl-nota');fine.replaceChildren(p);
    if(!ERRORI[e?.codice])fine.appendChild(tasto('Riprova',()=>salva(partita,mio),'cl-link'))}}

// run once, in the order listed in main.js
export function avvia(){
try{const g=JSON.parse(localStorage.getItem(CASSA));if(g?.codice&&g?.nickname)io=g}catch(_){}
const css=document.createElement('style');css.textContent=`#cl{z-index:40;background:#170c12}
#cl .card{max-width:420px;display:flex;flex-direction:column;align-items:center;gap:12px}
#cl h2{font-family:Bungee,Impact,sans-serif;font-weight:400;font-size:32px;margin:0;color:var(--ochre)}
#cl label{display:flex;flex-direction:column;gap:6px;width:100%;font-weight:800}
#cl input,#cl select{font:800 18px Rubik,system-ui,sans-serif;min-height:48px;border-radius:10px;border:2px solid #e8a83a;background:#fbeedd;color:#2a1020;padding:6px 12px;text-align:center;user-select:text;-webkit-user-select:text}
#cl p{margin:0}.cl-nota{font-size:13px;color:#f3dcc4;min-height:1.4em}
.cl-codice{font:800 26px ui-monospace,Menlo,monospace;letter-spacing:.06em;color:#ffd23a;user-select:all;-webkit-user-select:all}
.cl-riga{display:flex;flex-wrap:wrap;gap:8px 16px;justify-content:center;align-items:center}
button.cl-link{font:600 14px Rubik,system-ui,sans-serif;background:none;border:0;box-shadow:none;color:#ffe3b0;text-decoration:underline;padding:6px 4px;min-height:44px}
#cl-io{margin:0 auto 12px;font-size:14px;color:#f3dcc4}#cl-io>button:not(.cl-link){font-size:16px;padding:8px 18px;min-height:44px}
#cl table,#cl-fine table{width:100%;max-width:420px;margin:8px auto 0;border-collapse:collapse;font:600 14px Rubik,system-ui,sans-serif;color:#fbeedd;font-variant-numeric:tabular-nums}
#cl td,#cl-fine td{padding:5px 6px;border-bottom:1px solid #e3a43c33;text-align:right}
#cl td:nth-child(2),#cl-fine td:nth-child(2){text-align:left;width:100%}
#cl td:nth-child(3){white-space:nowrap}
#cl tr.io td,#cl-fine tr.io td{background:#ffd23a;color:#2a1020}
#cl-fine{margin-top:14px}.cl-posto{margin:0;font-weight:800;color:#ffd23a}
@media(orientation:landscape) and (max-height:620px){#end.vinto #cl-fine{grid-column:2}}`;
document.head.appendChild(css);
dlg=crea('div',null,'screen hide');dlg.id='cl';dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');corpo=crea('div',null,'card');dlg.appendChild(corpo);document.body.appendChild(dlg);
riga=crea('div',null,'cl-riga');riga.id='cl-io';riga.hidden=true;$('cities').before(riga);aggiornaRiga();
fine=crea('div');fine.id='cl-fine';fine.hidden=true;fine.setAttribute('role','status');$('endS').parentNode.appendChild(fine);
classificaRaggiungibile().then(si=>riga.hidden=!si);

// the first game starts after the nickname; with no leaderboard reachable it just starts
{const start0=stato.start;let attesa=false;stato.start=async id=>{
  if(io||saltato)return start0(id);
  if(attesa)return;initAudio();attesa=true;const si=await classificaRaggiungibile();attesa=false;
  if(!si)return start0(id);
  riga.hidden=false;chiediNome(()=>start0(id))}}
{const f=stato.onFinish;stato.onFinish=win=>{f(win);ritorno=++turno;fine.hidden=true;fine.replaceChildren();
  if(!win||!io||stato.sfida?.prova)return;
  const partita={p_codice:io.codice,p_secondi:secondi(),p_nemici:stato.kills,p_salute:Math.max(0,Math.round(P.hp)),p_combo:puntiCombo()};
  salva(stato.sfida?{...partita,p_giorno:stato.sfida.giorno,p_penalita:stato.sfida.penalita}:{...partita,p_citta:stato.C.id,p_livello:LV.n},ritorno)}}
{const ng=stato.newGame;stato.newGame=function(){ritorno=null;ng()}}
}

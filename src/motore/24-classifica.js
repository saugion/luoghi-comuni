import {stato} from '../stato.js';
import {$} from './00-base.js';
import {P, initAudio} from './04-stato-audio-input.js';
import {LV} from './16-difficolta.js';
import {secondi} from './21-cartolina.js';
import {puntiCombo} from './25-combo.js';
import {SCHEDE, nomeCitta} from '../menu/schede.js';
import {PERCORSO} from '../arcade/percorso.js';
import {apriPrivacy} from '../menu/privacy.js';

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

function campo(etichetta,attr){const l=crea('label',etichetta),i=document.createElement('input');Object.assign(i,{type:'text',autocomplete:'off',spellcheck:false},attr);
  // letters typed here are not game commands
  i.addEventListener('keydown',e=>e.stopPropagation());l.appendChild(i);return[l,i]}

function apri(...nodi){corpo.replaceChildren(...nodi);dlg.classList.remove('hide');dlg.scrollTop=0}
function chiudi(){turno++;dlg.classList.add('hide')}

// ---------- first game: choose a nickname (or bring back an old one) ----------
// a recovery code typed as a nickname logs its owner in; true if it did. Written with its dashes it is never taken as a name
async function rientra(testo){
  if(testo.replace(/[^a-z0-9]/gi,'').length!==12)return false;
  try{const g=await chiama('accedi',{p_codice:testo});ricorda({nickname:g.nickname,codice:testo.trim().toUpperCase()});return true}
  catch(e){if(e?.codice!=='CODICE_ERRATO'||/^\s*[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}\s*$/i.test(testo))throw e;return false}}

function chiediNome(poi){
  const nota=crea('p',io?`Prima di cambiare, segnati il codice di ${io.nickname}: ${io.codice}`:'Il nickname è pubblico in classifica: meglio non usare nome e cognome.','cl-nota');nota.setAttribute('role','status');
  const [l,i]=campo('Il tuo nickname',{maxLength:16,autocapitalize:'words',enterKeyHint:'go'});
  const ok=tasto('Gioca',async()=>{ok.disabled=true;nota.textContent='Un momento…';const mio=turno;
    try{if(await rientra(i.value)){if(mio===turno){chiudi();poi?.()}return}
      const g=await chiama('registra',{p_nickname:i.value});ricorda({nickname:g.nickname,codice:g.codice});if(mio===turno)mostraCodice(poi)}
    catch(e){nota.textContent=spiega(e);ok.disabled=false}});
  i.addEventListener('keydown',e=>{if(e.key==='Enter'&&!ok.disabled)ok.click()});
  const altro=crea('div',null,'cl-riga');altro.append(tasto('Ho già un codice',()=>chiediCodice(poi),'cl-link'),tasto(poi?'Gioca senza classifica':'Chiudi',()=>{if(poi)saltato=true;chiudi();poi?.()},'cl-link'));
  apri(crea('h2','Chi sei?'),l,ok,nota,altro,tasto('Cosa salviamo di te: privacy',apriPrivacy,'cl-link'))}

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
// what goes under the name: cities summed, arcade journey or time, according to the board
const sotto=r=>r.giorni!=null?`${r.giorni} ${r.giorni===1?'giorno':'giorni'}${r.oggi!=null?` · oggi +${cifre(r.oggi)}`:''}`:r.citta!=null?`${r.citta} città su ${SCHEDE.length}`:r.tappe?`${r.tappe}/${PERCORSO.length} città`:r.secondi==null?'':`in ${orario(r.secondi)}`;
// who has points, in order; everybody still at 0 shares one box at the bottom
function elenco(c){
  const righe=c.primi.slice();if(c.io&&!righe.some(r=>r.posto===c.io.posto))righe.push(c.io);
  const mio=r=>c.io&&r.posto===c.io.posto,conPunti=righe.filter(r=>r.punti>0),zero=righe.filter(r=>!r.punti);
  const lista=crea('ol',null,'cl-lista');
  for(const r of conPunti){const li=crea('li',null,mio(r)?'io':''),chi=crea('span',null,'cl-chi');
    chi.append(crea('b',r.nickname),crea('small',sotto(r)));li.append(crea('b',`${r.posto}°`),chi,crea('b',cifre(r.punti)));lista.appendChild(li)}
  const nodi=[conPunti.length?lista:crea('p','Ancora nessuno: il primo posto è tuo.','cl-nota')];
  if(zero.length){const box=crea('div',null,'cl-zero'),nomi=crea('p');
    zero.forEach((r,i)=>nomi.append(i?' · ':'',mio(r)?crea('mark',r.nickname):r.nickname));
    box.append(crea('b',`Ancora a 0 punti (${zero.length})`),nomi);nodi.push(box)}
  return nodi}

const SCHEDE_CL=[['generale','Generale'],['citta','Città'],['sfida','Sfida'],['arcade','Arcade']];

// `quale` is 'generale', 'sfida', 'sfida-oggi' (today only), 'arcade' or a city id
export function mostraClassifica(quale='generale',livello=LV.n){
  const scelta=(voci,val,label)=>{const s=document.createElement('select');s.setAttribute('aria-label',label);for(const [v,n] of voci){const o=crea('option',n);o.value=v;s.appendChild(o)}s.value=val;return s};
  const soloOggi=quale==='sfida-oggi';if(soloOggi)quale='sfida';
  const fissa=['generale','sfida','arcade'].includes(quale);
  const sc=scelta(SCHEDE.map(c=>[c.id,c.nome]),fissa?stato.C.id:quale,'Città'),sl=scelta(LIVELLI.map(l=>[l,l]),livello,'Livello');
  // the challenge opens on all its days summed, with today's ranking one tap away
  let scheda=fissa?quale:'citta',giorni=soloOggi?'oggi':'tutti';
  const nota=crea('p','','cl-nota'),lista=crea('div',null,'cl-corpo');lista.setAttribute('role','status');
  const carica=async()=>{const mio=++turno,p_codice=io?.codice??null;
    for(const t of tasti)t.setAttribute('aria-pressed',t.dataset.scheda===scheda);
    for(const t of quando)t.setAttribute('aria-pressed',t.dataset.giorni===giorni);
    filtro.hidden=scheda!=='sfida';
    sc.hidden=scheda!=='citta';sl.hidden=scheda!=='citta'&&scheda!=='arcade';
    nota.textContent={generale:'Il miglior punteggio di ogni città, sommati.',citta:'Solo le partite normali in questa città.',
      sfida:giorni==='oggi'?`Solo oggi: ${stato.cittaDiOggi()}, uguale per tutti.`:'I punti di ogni Sfida del giorno, sommati.',arcade:'Il viaggio per tutta l’Italia.'}[scheda];
    lista.replaceChildren(crea('p','Carico…','cl-nota'));
    try{const c=await(scheda==='generale'?chiama('classifica_generale',{p_codice}):scheda==='sfida'?chiama(giorni==='oggi'?'classifica_sfida':'classifica_sfida_totale',{p_codice})
        :scheda==='arcade'?chiama('classifica_arcade',{p_livello:sl.value,p_codice}):chiama('classifica',{p_citta:sc.value,p_livello:sl.value,p_codice}));
      if(mio===turno)lista.replaceChildren(...elenco(c))}
    catch(e){if(mio===turno)lista.replaceChildren(crea('p',spiega(e),'cl-nota'))}};
  const tasti=SCHEDE_CL.map(([id,nome])=>{const t=tasto(nome,()=>{scheda=id;carica()},'cl-scheda');t.dataset.scheda=id;return t});
  const quando=[['tutti','Totale'],['oggi','Oggi']].map(([id,nome])=>{const t=tasto(nome,()=>{giorni=id;carica()},'cl-scheda');t.dataset.giorni=id;return t});
  const filtro=crea('div',null,'cl-schede cl-giorni');filtro.append(...quando);
  sc.addEventListener('change',carica);sl.addEventListener('change',carica);
  const schede=crea('div',null,'cl-schede'),sel=crea('div',null,'cl-riga');schede.append(...tasti);sel.append(sc,sl);
  apri(crea('h2','Classifica'),schede,filtro,sel,nota,lista,riga,tasto('Chiudi',chiudi));carica()}

function aggiornaRiga(){
  riga.replaceChildren();
  if(io)riga.append(crea('span',`Giochi come ${io.nickname}`),tasto('Il mio codice',()=>mostraCodice(),'cl-link'),tasto('Cambia giocatore',()=>chiediNome(),'cl-link'));
  else riga.append(tasto('Scegli il nickname',()=>chiediNome(),'cl-link'));
}

// ---------- the arcade journey ----------
// null without a nickname
export const salvaArcade=async(livello,tappe)=>io?chiama('salva_arcade',{p_codice:io.codice,p_livello:livello,p_tappe:tappe}):null;

// ---------- scores made without a connection ----------
// kept in this browser and sent when the connection is back; the daily challenge is accepted only on its own day
const ATTESA='lc-inattesa';
const inAttesa=()=>{try{return JSON.parse(localStorage.getItem(ATTESA))??[]}catch(_){return[]}};
const metti=coda=>{try{localStorage.setItem(ATTESA,JSON.stringify(coda.slice(-40)))}catch(_){}};
const manda=partita=>'p_giorno'in partita?chiama('salva_sfida',partita):salvaPunteggio(partita);
let spedisco=false;
async function spedisci(){
  if(spedisco)return;spedisco=true;
  try{for(let partita;(partita=inAttesa()[0]);){
    // a score the server refuses is dropped; with no answer it waits for the next time
    try{await manda(partita)}catch(e){if(!ERRORI[e?.codice])break}
    metti(inAttesa().slice(1))}}
  finally{spedisco=false}}

// ---------- end of a level ----------
async function salva(partita,mio){
  fine.replaceChildren(crea('p','Salvo il punteggio…','cl-nota'));fine.hidden=false;
  try{const sfida='p_giorno'in partita;
    const r=await manda(partita);if(mio!==ritorno)return;
    const c=r.classifica,dove=sfida?'nella Sfida di oggi':`a ${nomeCitta(partita.p_citta)} (${partita.p_livello.toLowerCase()})`;
    fine.replaceChildren(crea('p',c.io?`Sei ${c.io.posto}° ${dove}!`:'Punteggio salvato.','cl-posto'),
      crea('p',r.record?'Nuovo record personale.':'Il tuo record resta migliore.','cl-nota'),
      tasto('Vedi la classifica',()=>mostraClassifica(sfida?'sfida-oggi':partita.p_citta,partita.p_livello),'cl-link'))}
  catch(e){
    if(!ERRORI[e?.codice])metti([...inAttesa(),partita]);
    if(mio!==ritorno)return;
    fine.replaceChildren(crea('p',ERRORI[e?.codice]??`Non c’è rete: il punteggio resta sul telefono e parte da solo appena torni online${'p_giorno'in partita?' (la Sfida vale solo se è ancora oggi)':''}.`,'cl-nota'))}}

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
#cl-io{font-size:14px;color:#f3dcc4}
.cl-schede{display:flex;gap:6px;width:100%}
#cl button.cl-scheda{flex:1;min-width:0;min-height:44px;padding:8px 2px;font:800 14px Rubik,system-ui,sans-serif;border:2px solid #e8a83a;border-radius:10px;background:none;box-shadow:none;color:#ffe3b0}
#cl button.cl-scheda[aria-pressed=true]{background:#e8a83a;color:#2a1020}
#cl select[hidden],.cl-giorni[hidden]{display:none}
.cl-giorni{max-width:220px}
.cl-corpo{width:100%;display:flex;flex-direction:column;gap:12px}
.cl-lista{list-style:none;margin:0;padding:0;font:600 15px Rubik,system-ui,sans-serif;color:#fbeedd;font-variant-numeric:tabular-nums}
.cl-lista li{display:grid;grid-template-columns:36px 1fr auto;gap:8px;align-items:center;padding:8px 10px;border-bottom:1px solid #e3a43c33}
.cl-lista li.io{background:#ffd23a;color:#2a1020;border-radius:8px}
.cl-chi{display:flex;flex-direction:column;text-align:left;min-width:0;overflow-wrap:anywhere}.cl-chi small{font-size:12px;opacity:.8}
.cl-zero{text-align:left;font:600 13px/1.5 Rubik,system-ui,sans-serif;color:#f3dcc4;border:1px dashed #e3a43c66;border-radius:10px;padding:10px 12px;overflow-wrap:anywhere}
.cl-zero mark{background:#ffd23a;color:#2a1020;border-radius:4px;padding:0 4px}
#cl-fine{margin-top:14px}.cl-posto{margin:0;font-weight:800;color:#ffd23a}
@media(orientation:landscape) and (max-height:620px){#end.vinto #cl-fine{grid-column:2}}`;
document.head.appendChild(css);
dlg=crea('div',null,'screen hide');dlg.id='cl';dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');corpo=crea('div',null,'card');dlg.appendChild(corpo);document.body.appendChild(dlg);
riga=crea('div',null,'cl-riga');riga.id='cl-io';aggiornaRiga();
// the board and the nickname show up only where the leaderboard can be reached
const mostraTasto=si=>$('classificaBtn').hidden=!si;
$('classificaBtn').addEventListener('click',()=>mostraClassifica());
fine=crea('div');fine.id='cl-fine';fine.hidden=true;fine.setAttribute('role','status');$('endS').parentNode.appendChild(fine);
classificaRaggiungibile().then(mostraTasto);

// the first game starts after the nickname; with no leaderboard reachable it just starts
{const start0=stato.start;let attesa=false;stato.start=async id=>{
  if(io||saltato)return start0(id);
  if(attesa)return;initAudio();attesa=true;const si=await classificaRaggiungibile();attesa=false;
  if(!si)return start0(id);
  mostraTasto(true);chiediNome(()=>start0(id))}}
{const f=stato.onFinish;stato.onFinish=win=>{f(win);ritorno=++turno;fine.hidden=true;fine.replaceChildren();
  if(!win||!io||stato.sfida?.prova)return;
  const partita={p_codice:io.codice,p_secondi:secondi(),p_nemici:stato.kills,p_salute:Math.max(0,Math.round(P.hp)),p_combo:puntiCombo()};
  salva(stato.sfida?{...partita,p_giorno:stato.sfida.giorno,p_penalita:stato.sfida.penalita}:{...partita,p_citta:stato.C.id,p_livello:LV.n},ritorno)}}
{const ng=stato.newGame;stato.newGame=function(){ritorno=null;ng()}}
}

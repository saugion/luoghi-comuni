import {stato} from '../stato.js';
import {$, cv} from './00-base.js';
import {P} from './04-stato-audio-input.js';
import {RND, CAM, GUN, resize3d} from './06-render-base.js';
import {LV} from './16-difficolta.js';
import {puntiCombo, comboMigliore} from './25-combo.js';
import {nomeCitta} from '../menu/schede.js';
import {sito} from '../figurine/invio.js';

// ================= the postcard at the end of a level: time, points and a dare for friends =================
const SITE='https://luoghi-comuni.vercel.app';
const BATTUTA={mt:'Buona la prima, senza controfigura.',ao:'Polenta per tutti, e merci.',aq:'Novantanove cannelle, e nemmeno un bicchiere.',bo:'Tortellini in brodo per tutti.',na:'Il caffè è pagato. Il parcheggio no.',mi:'Fatturato, e senza neanche una call.',
  rm:'Il biglietto dell’autobus c’era davvero.',pa:'Arancina, non arancino. Si sappia.',ve:'Con gli stivali, e senza comprare gondoline.',
  ca:'Il pastore ti aspetta a pranzo.',fi:'Bistecca al sangue, senza discussioni.',to:'Che bella figura, neh.',ba:'Sette posti fissi, e nessun concorso.',ge:'E adesso chi paga il caffè?',cb:'Il Molise esiste. Ho le prove.',bz:'Sette speck, e il passaporto è ancora italiano.',tr:'Sette cappelli, e la bora ne vuole uno indietro.',pg:'Sette pacchi di sale: il pane resta sciapo lo stesso.',ur:'Sette pennelli, e un posto letto a 400 euro.',tp:'Sette trecce, e nessuno ha pianto.'};
const RANGHI=[[22000,'Leggenda del quartiere'],[17000,'Sindaco di notte'],[12000,'Gente del posto'],[8000,'Fuorisede'],[0,'Turista smarrito']];
const MOLT={Facile:1,Medio:1.5,Difficile:2};
// where a city's menu spot makes a poor picture
const VEDUTE={mt:{x:49.5,y:9.7,a:-2.1},ao:{x:4.2,y:7.6,a:-.2},aq:{x:47,y:44,a:.05},fi:{x:27,y:13,a:1},ge:{x:12.5,y:41.5,a:2.3},cb:{x:26.5,y:11.8,a:-1.5708},bz:{x:39.5,y:41,a:-2.28},tr:{x:17.5,y:36.5,a:-.12},pg:{x:25.5,y:40.5,a:-2.5},tp:{x:34.5,y:27,a:-1.5708}};
let played=0,last=0,box,img,note,grande,dl=null,card=null,turn=0;

// finishing always counts; being quick, thorough, unhurt and taking foes in a row counts more, and so does a harder level
export function punti({secondi,nemici,salute,livello,combo=0,penalita=0}){return Math.round(Math.max(0,5000+nemici*100+Math.max(0,900-secondi)*5+Math.max(0,salute)*20+combo-penalita)*(MOLT[livello]??1)/10)*10}
// seconds actually played: pauses and the phone in a pocket do not count
export const secondi=()=>Math.round(played);

const cifre=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const orario=s=>`${s/60|0}:${String(s%60).padStart(2,'0')}`;

// the city seen from its postcard spot (or the one of its menu card), without the launcher (Cagliari's murra hand stays: it is the postcard)
function veduta(){
  const c=document.createElement('canvas');c.width=1000;c.height=690;
  if(!RND)return c;
  const keep={x:P.x,y:P.y,a:P.a,bob:P.bob,flash:P.flash,pitch:P.pitch},parts=stato.parts,pr=RND.getPixelRatio(),gun=GUN?.scale.x;
  try{Object.assign(P,VEDUTE[stato.C.id]??stato.C.menu,{bob:0,flash:0,pitch:0});stato.parts=[];GUN?.scale.setScalar(0);
    RND.setPixelRatio(1);RND.setSize(c.width,c.height,false);CAM.aspect=c.width/c.height;CAM.fov=70;CAM.updateProjectionMatrix();
    stato.render3d(performance.now());c.getContext('2d').drawImage(cv,0,0,c.width,c.height)}
  finally{Object.assign(P,keep);stato.parts=parts;GUN?.scale.setScalar(gun);RND.setPixelRatio(pr);resize3d();stato.render3d(performance.now())}
  return c}

function disegna(d){
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d');
  const scrivi=(s,x,y,size,col,font='800',max=1000,fam='Rubik,Arial,sans-serif')=>{g.font=`${font} ${size}px ${fam}`;g.fillStyle=col;g.fillText(s,x,y,max)};
  const titolo=(s,x,y,size,max)=>{g.font=`400 ${size}px Bungee,Impact,sans-serif`;g.lineJoin='round';g.lineWidth=size*.16;g.strokeStyle='#5a1a14';g.strokeText(s,x,y+6,max);g.strokeText(s,x,y,max);g.fillStyle='#ffd23a';g.fillText(s,x,y,max)};
  g.textAlign='center';g.textBaseline='alphabetic';
  g.fillStyle='#fbeedd';g.fillRect(0,0,c.width,c.height);
  g.drawImage(d.foto,40,40);
  const ombra=g.createLinearGradient(0,430,0,730);ombra.addColorStop(0,'#170c1200');ombra.addColorStop(1,'#170c12cc');g.fillStyle=ombra;g.fillRect(40,430,1000,300);
  g.textAlign='left';scrivi('Saluti da',76,590,52,'#fbeedd','italic 800',600);titolo(d.citta.toUpperCase(),72,696,112,930);g.textAlign='center';
  // the stamp
  g.save();g.translate(915,160);g.rotate(.12);g.fillStyle='#fbeedd';g.fillRect(-88,-104,176,208);
  g.fillStyle='#fbeedd';g.globalCompositeOperation='destination-out';for(let i=-88;i<=88;i+=22)for(const j of[-104,104]){g.beginPath();g.arc(i,j,7,0,7);g.fill()}for(let j=-104;j<=104;j+=26)for(const i of[-88,88]){g.beginPath();g.arc(i,j,7,0,7);g.fill()}
  g.globalCompositeOperation='source-over';g.fillStyle='#b8361f';g.fillRect(-72,-88,144,176);scrivi('LIVELLO',0,-34,24,'#fbeedd','800',130);scrivi(d.livello.toUpperCase(),0,18,34,'#ffd23a','800',130);scrivi('★'.repeat(['Facile','Medio','Difficile'].indexOf(d.livello)+1),0,66,30,'#fbeedd');g.restore();
  scrivi(cifre(d.punti),540,880,150,'#b8361f','400',1000,'Bungee,Impact,sans-serif');
  scrivi('PUNTI',540,930,34,'#8a5a2e');
  scrivi(`Tempo ${orario(d.secondi)}  ·  Nemici ${d.nemici}/${d.totale}  ·  Salute ${d.salute}%${d.catena>1?`  ·  Combo ×${d.catena}`:''}`,540,1000,38,'#2a1020');
  scrivi(d.rango,540,1070,48,'#2a1020','400',1000,'Bungee,Impact,sans-serif');
  scrivi(d.battuta,540,1122,34,'#6a3a2a','italic 600');
  g.fillStyle='#8f2a1a';g.fillRect(0,1170,1080,180);
  scrivi('Fai di meglio, se sei capace!',540,1246,46,'#ffd23a','400',1000,'Bungee,Impact,sans-serif');
  scrivi(SITE.replace('https://','')+(d.sfida?' · Sfida del giorno':''),540,1306,36,'#fbeedd');
  return c}

const sfida=d=>d.sfida?`${d.battuta}. L’ho superata in ${orario(d.secondi)} con ${cifre(d.punti)} punti: riesci a fare di meglio? ${sito()}?sfida`:`Ho salvato ${d.citta} in ${orario(d.secondi)} e ho fatto ${cifre(d.punti)} punti (livello ${d.livello.toLowerCase()}) su Luoghi Comuni. Riesci a fare di meglio? ${SITE}`;

async function copia(testo){
  try{await navigator.clipboard.writeText(testo);return true}catch(_){}
  const t=document.createElement('textarea');t.value=testo;t.readOnly=true;t.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.appendChild(t);t.select();
  let ok=false;try{ok=document.execCommand('copy')}catch(_){}t.remove();return ok}

function bottone(label,fn){const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',fn);box.querySelector('.cbtn').appendChild(b);return b}

// share sheet where the viewer has one; otherwise save the picture or copy the words
function bottoni(){
  const bar=box.querySelector('.cbtn');bar.textContent='';
  const {blob,dati,nome}=card,testo=sfida(dati),file=new File([blob],nome,{type:blob.type});
  const copiaSfida=async()=>{if(await copia(testo))note.textContent='Sfida copiata: incollala ai tuoi amici.';
    else{note.textContent='';const t=document.createElement('textarea');t.readOnly=true;t.value=testo;note.appendChild(t);t.select()}};
  if(navigator.share){const s=bottone('Sfida gli amici',async()=>{
    try{await navigator.share(navigator.canShare?.({files:[file]})?{files:[file],text:testo}:{text:testo})}
    catch(e){if(e?.name==='AbortError')return;s.remove();await copiaSfida();note.prepend('Qui il pannello di condivisione non c’è. ')}})}
  if(dl)bottone('Salva',async()=>{try{await dl.save({filename:nome,data:blob});note.textContent='Cartolina salvata.'}
    catch(e){if(e?.code!=='declined')note.textContent='Qui non si può salvare: fai uno screenshot della cartolina.'}});
  else if(!window.claude)bottone('Salva',()=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nome;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);note.textContent='Cartolina salvata.'});
  bottone('Copia sfida',copiaSfida)}

// the postcard full screen: a tap anywhere, the Chiudi button, Esc and the phone's back button all close it
function ingrandisci(){
  if(!card)return;
  grande.querySelector('img').src=img.src;grande.querySelector('img').alt=img.alt;grande.showModal();
  try{history.pushState({cartolina:true},'')}catch(_){}}

async function cartolina(){
  const mio=++turn,dati={citta:nomeCitta(stato.C.id),
    secondi:secondi(),nemici:stato.kills,totale:stato.total(),salute:Math.max(0,Math.round(P.hp)),livello:LV.n,combo:puntiCombo(),catena:comboMigliore(),penalita:stato.sfida?.penalita??0,
    battuta:stato.sfida?`Sfida del ${stato.sfida.data}: ${stato.sfida.nome}`:BATTUTA[stato.C.id]||'',sfida:!!stato.sfida};
  dati.punti=punti(dati);dati.rango=RANGHI.find(r=>dati.punti>=r[0])[1];
  try{dati.foto=veduta()}catch(e){console.warn(e);dati.foto=document.createElement('canvas')}
  $('end').classList.add('vinto');box.hidden=false;img.removeAttribute('src');card=null;box.querySelector('.cbtn').textContent='';note.textContent=`${cifre(dati.punti)} punti. Preparo la cartolina…`;
  // the web fonts, if they arrive quickly
  try{await Promise.race([Promise.all([document.fonts.load('400 80px Bungee'),document.fonts.load('800 40px Rubik')]),new Promise(r=>setTimeout(r,1500))])}catch(_){}
  const c=disegna(dati),blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));
  if(mio!==turn||!blob)return;
  card={blob,dati,nome:`saluti-da-${dati.citta.toLowerCase()}.jpg`};
  img.src=c.toDataURL('image/jpeg',.9);img.alt=`Cartolina da ${dati.citta}: ${dati.punti} punti in ${orario(dati.secondi)}`;
  note.textContent='Tocca la cartolina per vederla grande.';bottoni()}

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.onFinish=win=>{if(win)cartolina();else{turn++;$('end').classList.remove('vinto');box.hidden=true}};
}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`#cartolina{margin:0 auto 12px;font-family:Rubik,system-ui,sans-serif}
#cartolina img{display:block;margin:0 auto;height:min(46vh,112vw);aspect-ratio:4/5;border-radius:6px;box-shadow:0 8px 24px #000a;transform:rotate(-1.2deg);cursor:zoom-in;background:#fbeedd}
#cartolina-grande{padding:0;border:0;background:none;max-width:100vw;max-height:100vh;overflow:visible;text-align:center;cursor:zoom-out}
#cartolina-grande::backdrop{background:#000e}
#cartolina-grande img{display:block;margin:0 auto;height:min(80vh,115vw);aspect-ratio:4/5;border-radius:6px}
#cartolina-grande button{margin-top:12px;min-height:48px;font-size:17px;padding:8px 24px}
#cartolina .cbtn{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px}
#cartolina button{font-size:15px;padding:8px 14px;min-height:44px}
#cartolina p{margin:8px 0 0;font-size:13px;color:#f3dcc4;min-height:1.4em}
#cartolina textarea{display:block;width:100%;height:4.6em;margin-top:6px;font:13px Rubik,system-ui,sans-serif;user-select:text;-webkit-user-select:text}
#end.vinto h1{font-size:clamp(26px,7vw,48px)}
#end.vinto .sub{font-size:13px;line-height:1.35;margin-bottom:10px}
#end.vinto .row button{font-size:17px;padding:8px 18px;min-height:46px}
@media(orientation:landscape) and (max-height:620px){#end.vinto .card{display:grid;grid-template-columns:auto 1fr;column-gap:20px;align-items:center;align-content:center;max-width:900px}
#end.vinto .card>*{grid-column:2}#end.vinto #cartolina{display:contents}#cartolina img{grid-column:1;grid-row:1/span 6;height:min(88vh,48vw)}#cartolina .cbtn,#cartolina p{grid-column:2}#cartolina p{margin:6px 0}}`;
document.head.appendChild(css);
box=document.createElement('div');box.id='cartolina';box.hidden=true;box.innerHTML='<img alt=""><div class="cbtn"></div><p role="status"></p>';
$('endS').after(box);img=box.querySelector('img');note=box.querySelector('p');
grande=document.createElement('dialog');grande.id='cartolina-grande';grande.innerHTML='<img alt=""><button type="button">✕ Chiudi</button>';
document.body.appendChild(grande);
img.addEventListener('click',ingrandisci);
grande.addEventListener('click',()=>grande.close());
// closed from the page: take back the history entry that was there for the back button
grande.addEventListener('close',()=>{if(history.state?.cartolina)history.back()});
addEventListener('popstate',()=>grande.close());
window.claude?.use?.('downloads').then(d=>{dl=d;if(d&&card)bottoni()}).catch(()=>{});
{const ng=stato.newGame;stato.newGame=function(){played=0;turn++;card=null;grande.close();ng()}}
{const f=stato.frame;stato.frame=function(now){if(stato.state==='play'&&last)played+=Math.min(.25,Math.max(0,now-last)/1000);last=now;f(now)}}
}

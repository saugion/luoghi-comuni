import {$} from '../motore/00-base.js';
import {SITO} from '../figurine/invio.js';

// ================= "send the game to a friend" on the start screen =================
// Always the public address, also from a preview or from inside the Claude app.
const FRASE='L’Italia è impazzita e tocca a noi: spara ai luoghi comuni e vedi se fai meglio di me 🤌';
const MESSAGGIO=`${FRASE} ${SITO}`;

// the phone's share sheet where there is one; otherwise copy the message and offer WhatsApp
async function condividi(){
  if(navigator.share)try{await navigator.share({title:'Luoghi Comuni',text:FRASE,url:SITO});return}
    catch(e){if(e?.name==='AbortError')return}
  let detto='Messaggio copiato: incollalo dove vuoi.';
  try{await navigator.clipboard.writeText(MESSAGGIO)}catch(_){detto='Copia il messaggio e mandalo a chi vuoi.'}
  $('condividiNota').textContent=detto;$('condividi').showModal()}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`#condividiTesto{user-select:text;-webkit-user-select:text;overflow-wrap:anywhere;border:1px dashed #e3a43c66;border-radius:10px;padding:10px}
#condividiWa{display:inline-block;background:#1f8a4c;color:#fff;border-radius:10px;padding:12px 18px;font-weight:800;text-decoration:none}`;
document.head.appendChild(css);
$('condividiTesto').textContent=MESSAGGIO;
$('condividiWa').href=`https://wa.me/?text=${encodeURIComponent(MESSAGGIO)}`;
$('condividiBtn').addEventListener('click',condividi)}

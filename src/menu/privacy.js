import {$} from '../motore/00-base.js';

// ================= privacy note: the text is in pagina/inizio.html; keep it true to what the game and supabase/ really store =================
export const apriPrivacy=()=>{$('privacy').showModal();$('privacy').firstElementChild.scrollTop=0};

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`#start .ironia{font-size:13px;max-width:46ch;text-wrap:balance}
button.apriPrivacy{font:inherit;background:none;border:0;box-shadow:none;color:#ffe3b0;text-decoration:underline;padding:6px 4px;min-height:44px}
#privacy{width:min(100%,560px);height:100%;max-width:100%;max-height:100%;margin:auto;padding:0 16px;border:0;background:#170c12;color:var(--ink)}
#privacy[open]{display:flex;flex-direction:column}
#privacy::backdrop{background:#170c12ee}
#privacy .testo{flex:1;min-height:0;overflow:auto;padding:16px 0;touch-action:pan-y;font-size:15px;user-select:text;-webkit-user-select:text}
#privacy h2{font-family:Bungee,Impact,sans-serif;font-weight:400;font-size:28px;margin:0 0 8px;color:var(--ochre)}
#privacy h3{font-size:16px;margin:16px 0 4px;color:var(--ochre)}
#privacy p{margin:0 0 8px}
#privacy a{color:#ffe3b0;overflow-wrap:anywhere}
#chiudiPrivacy{flex:none;margin:8px 0 max(14px,env(safe-area-inset-bottom))}`;
document.head.appendChild(css);
for(const b of document.getElementsByClassName('apriPrivacy'))b.addEventListener('click',apriPrivacy);
$('chiudiPrivacy').addEventListener('click',()=>$('privacy').close())}

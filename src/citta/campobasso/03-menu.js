import {stato} from '../../stato.js';
import {$} from '../../motore/00-base.js';
import {canvasOf} from '../../motore/01-opzioni.js';
import {SP} from '../../motore/02-grafica-2d.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG, SKYF} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Campobasso: menu card, wall writing, sky and colour grading ----------
SCRITTE.cb=[['MOLISE','LIBERO!'],['JAMME!'],['QUI NON','SUCCEDE','NIENTE'],['CAVATELLI','O MORTE'],['VENDESI','MANDRIA'],['ESISTO,','CREDIMI']];
INK.cb='#1a5a2a';ENVG.cb='#b4a888';FXG.cb=FXG.ba;SKYF.cb={...SKYF.ba,cov:.55};
{const bc=stato.buildCards;stato.buildCards=function(){bc();const it=([k,t])=>`<span class="it" data-k="${k}">${t}</span>`,sec=(h,x)=>`<span class="sec"><b>${h}</b>${x}</span>`,b=document.createElement('button');
  b.className='city';b.dataset.city='cb';b.innerHTML=`<span class="cn">Campobasso 3D</span><small>${CITIES.cb.txt.tag}</small>${sec('Obiettivo','Trova le <em>7 prove che il Molise esiste</em>, poi sali al Castello Monforte.')}${sec('Nemici',CITIES.cb.legend.map(it).join('')+'<span class="note">Occhio anche a: la transumanza, che non dà la precedenza. E si cammina in salita.</span>')}${sec('Vite (salute)',[['ccv','Caciocavallo, cavatelli, soppressata'],['pal','Pallotte cacio e ova (tutta la vita)']].map(it).join(''))}${sec('Colpi',[['cvt','Cavatelli']].map(it).join(''))}`;
  $('cities').appendChild(b);b.querySelectorAll('.it').forEach(s=>{const sp=SP[s.dataset.k];if(sp)s.prepend(canvasOf(64,64,g=>g.drawImage(sp.can[0],0,0)))});b.addEventListener('click',()=>stato.start('cb'))}}
stato.buildCards();
}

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
// ---------- Bolzano: menu card, wall writing, sky and colour grading ----------
SCRITTE.bz=[['BOZEN!'],['LOS VON','ROM'],['SERVUS!'],['KNÖDEL','O MORTE'],['QUI','NON SIAMO','IN ITALIA'],['AUTONOMIA','FOREVER']];
INK.bz='#8a1a14';ENVG.bz='#c4bcb0';FXG.bz=FXG.ba;SKYF.bz={...SKYF.ba,cov:.45};
{const bc=stato.buildCards;stato.buildCards=function(){bc();const it=([k,t])=>`<span class="it" data-k="${k}">${t}</span>`,sec=(h,x)=>`<span class="sec"><b>${h}</b>${x}</span>`,b=document.createElement('button');
  b.className='city';b.dataset.city='bz';b.innerHTML=`<span class="cn">Bolzano 3D</span><small>${CITIES.bz.txt.tag}</small>${sec('Obiettivo','Trova <em>7 speck</em>, poi sali a Castel Roncolo.')}${sec('Nemici',CITIES.bz.legend.map(it).join('')+'<span class="note">Occhio anche a: gli sciatori in discesa libera e le lastre di ghiaccio.</span>')}${sec('Vite (salute)',[['spt','Spätzle, strudel, vin brulé'],['pad','Padellata di spätzle (tutta la vita)']].map(it).join(''))}${sec('Colpi',[['cnd','Canederli']].map(it).join(''))}`;
  $('cities').appendChild(b);b.querySelectorAll('.it').forEach(s=>{const sp=SP[s.dataset.k];if(sp)s.prepend(canvasOf(64,64,g=>g.drawImage(sp.can[0],0,0)))});b.addEventListener('click',()=>stato.start('bz'))}}
stato.buildCards();
}

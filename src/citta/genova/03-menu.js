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
// ---------- Genova: menu card, wall writing, sky and colour grading ----------
SCRITTE.ge=[['BELIN!'],['MACAIA,','SCIMMIA','DI LUCE'],['AFFITTASI?','NO, TENGO'],['FOCACCIA','O MORTE'],['SEMPRE IN','SALITA'],['FORESTI,','PAGATE VOI']];
INK.ge='#8a1010';ENVG.ge='#c4b49c';FXG.ge=FXG.ba;SKYF.ge={...SKYF.ba,cov:.6};
{const bc=stato.buildCards;stato.buildCards=function(){bc();const it=([k,t])=>`<span class="it" data-k="${k}">${t}</span>`,sec=(h,x)=>`<span class="sec"><b>${h}</b>${x}</span>`,b=document.createElement('button');
  b.className='city';b.dataset.city='ge';b.innerHTML=`<span class="cn">Genova 3D</span><small>${CITIES.ge.txt.tag}</small>${sec('Obiettivo','Trova i <em>7 mazzi di banconote</em>, poi entra nella Lanterna.')}${sec('Nemici',CITIES.ge.legend.map(it).join('')+'<span class="note">Occhio anche a: i cinghiali del Bisagno e la macaia.</span>')}${sec('Vite (salute)',[['fcc','Focaccia, farinata, pansoti'],['trf','Trofie al pesto (tutta la vita)']].map(it).join(''))}${sec('Colpi',[['pst','Pesto: schizza di verde'],['trf','Trofie a raffica'],['pst2','Pestello boomerang'],['cap','Cappuccino: ferma i focacciai']].map(it).join(''))}`;
  $('cities').appendChild(b);b.querySelectorAll('.it').forEach(s=>{const sp=SP[s.dataset.k];if(sp)s.prepend(canvasOf(64,64,g=>g.drawImage(sp.can[0],0,0)))});b.addEventListener('click',()=>stato.start('ge'))}}
stato.buildCards();
}

import {stato} from '../../stato.js';
import {$} from '../../motore/00-base.js';
import {canvasOf} from '../../motore/01-opzioni.js';
import {SP} from '../../motore/02-grafica-2d.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {RND} from '../../motore/06-render-base.js';
import {nap, cityGLB, loadVoices, wanted, boot3d} from '../../motore/14-caricamento.js';
import {COVER, settled} from '../../motore/15-ottimizzazione.js';
import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG} from '../../motore/19-grafica-2.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Torino: menu card, wall writing, sky ----------
SCRITTE.to=[['BÔGIA','NEN'],['MAGIA NERA,','BUONE','MANIERE'],['CERCASI','PARCHEGGIO','DAL 1998'],['JUVE','O TORO?'],['NEH!'],['FA FREDDO','MA ELEGANTE'],['SABBA','OGNI','GIOVEDÌ']];
INK.to='#3a1a6a';
ENVG.to='#b4a6a8';
{const bc=stato.buildCards;stato.buildCards=function(){bc();const it=([k,t])=>`<span class="it" data-k="${k}">${t}</span>`,sec=(h,x)=>`<span class="sec"><b>${h}</b>${x}</span>`,b=document.createElement('button');
  b.className='city';b.dataset.city='to';b.innerHTML=`<span class="cn">Torino 3D</span><small>${CITIES.to.txt.tag}</small>${sec('Obiettivo','Ritrova i <em>7 scarabei</em> del Museo Egizio, poi entra nella Mole.')}${sec('Nemici',CITIES.to.legend.map(it).join('')+'<span class="note">Occhio anche a: i toret, che spruzzano.</span>')}${sec('Vite (salute)',[['bic','Bicerin'],['agn','Agnolotti del plin'],['vit','Vitello tonnato'],['bag','Bagna cauda (tutta la vita)']].map(it).join(''))}${sec('Colpi',[['gdt','Gianduiotti e grissini'],['ver','Vermouth esplosivo']].map(it).join(''))}`;
  $('cities').appendChild(b);b.querySelectorAll('.it').forEach(s=>{const sp=SP[s.dataset.k];if(sp)s.prepend(canvasOf(64,64,g=>g.drawImage(sp.can[0],0,0)))});b.addEventListener('click',()=>stato.start('to'))}}
{const bc=stato.buildCards;stato.buildCards=function(){bc();const it=([k,t])=>`<span class="it" data-k="${k}">${t}</span>`,sec=(h,x)=>`<span class="sec"><b>${h}</b>${x}</span>`,b=document.createElement('button');
  b.className='city';b.dataset.city='ba';b.innerHTML=`<span class="cn">Bari 3D</span><small>${CITIES.ba.txt.tag}</small>${sec('Obiettivo','Trova i <em>7 posti fissi</em>, poi entra in San Nicola.')}${sec('Nemici',CITIES.ba.legend.map(it).join('')+'<span class="note">Occhio anche a: le orecchiette stese, non calpestarle.</span>')}${sec('Vite (salute)',[['bol','Focaccia, panzerotto, sgagliozze'],['bol','Riso, patate e cozze (tutta la vita)']].map(it).join(''))}${sec('Colpi',[['bur','Burrata: acceca di panna'],['ore','Orecchiette a raffica'],['rcc','Ricci di mare']].map(it).join(''))}`;
  $('cities').appendChild(b);b.querySelectorAll('.it').forEach(s=>{const sp=SP[s.dataset.k];if(sp)s.prepend(canvasOf(64,64,g=>g.drawImage(sp.can[0],0,0)))});b.addEventListener('click',()=>stato.start('ba'))}}
stato.buildCards();
(async()=>{try{await nap(60);await cityGLB('bo');if(!RND&&!wanted){boot3d('bo');await settled()}}finally{if(!wanted)COVER.classList.add('hide');loadVoices('bo')}})();
}

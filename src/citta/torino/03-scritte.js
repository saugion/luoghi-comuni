import {RND} from '../../motore/06-render-base.js';
import {nap, cityGLB, loadVoices, wanted, boot3d} from '../../motore/14-caricamento.js';
import {COVER, settled} from '../../motore/15-ottimizzazione.js';
import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG} from '../../motore/19-grafica-2.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Torino: wall writing, sky, first city on screen ----------
SCRITTE.to=[['BÔGIA','NEN'],['MAGIA NERA,','BUONE','MANIERE'],['CERCASI','PARCHEGGIO','DAL 1998'],['JUVE','O TORO?'],['NEH!'],['FA FREDDO','MA ELEGANTE'],['SABBA','OGNI','GIOVEDÌ']];
INK.to='#3a1a6a';
ENVG.to='#b4a6a8';
(async()=>{try{await nap(60);await cityGLB('bo');if(!RND&&!wanted){boot3d('bo');await settled()}}finally{if(!wanted)COVER.classList.add('hide');loadVoices('bo')}})();
}

import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG, SKYF} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- L'Aquila: wall writing, sky and colour grading ----------
SCRITTE.aq=[['JEMO!'],['QUATRÀ'],['99 E NON','PIÙ 99'],['FA','FRICCHIO'],['FORZA','L’AQUILA'],['ARROSTICINI!']];
INK.aq='#22304a';ENVG.aq='#c8d8e8';FXG.aq=FXG.ba;SKYF.aq={...SKYF.ba,cov:.3};
}

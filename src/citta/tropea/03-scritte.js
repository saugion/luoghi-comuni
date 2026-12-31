import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG, SKYF} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Tropea: wall writing, sky and colour grading ----------
SCRITTE.tp=[['CIPOLLA IGP'],['AGOSTO!'],['NDUJA'],['FORZA','TROPEA'],['OCCUPATO'],['VISTA MARE']];
INK.tp='#7a1244';ENVG.tp='#d8c4a0';FXG.tp=FXG.ba;SKYF.tp={...SKYF.ba,cov:.2};
}

import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG, SKYF} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Trieste: wall writing, sky and colour grading ----------
SCRITTE.tr=[['NO SE POL'],['VIVA L’A'],['XE BORA'],['CAPO IN B'],['FORZA','UNIÓN'],['A BARCOLA!']];
INK.tr='#1a3a7a';ENVG.tr='#c4bcb0';FXG.tr=FXG.ba;SKYF.tr={...SKYF.ba,cov:.4};
}

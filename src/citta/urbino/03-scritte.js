import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG, SKYF} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Urbino: wall writing, sky and colour grading ----------
SCRITTE.ur=[['URBINO','CAPOLUOGO'],['FUORISEDE'],['28 E LODE'],['CERCASI','STANZA'],['FE·DUX'],['SALITA!']];
INK.ur='#1a3a7a';ENVG.ur='#c4a890';FXG.ur=FXG.ba;SKYF.ur={...SKYF.ba,cov:.38};
}

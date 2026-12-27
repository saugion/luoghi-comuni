import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG, SKYF} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Bolzano: wall writing, sky and colour grading ----------
SCRITTE.bz=[['BOZEN!'],['LOS VON','ROM'],['SERVUS!'],['KNÖDEL','O MORTE'],['QUI','NON SIAMO','IN ITALIA'],['AUTONOMIA','FOREVER']];
INK.bz='#8a1a14';ENVG.bz='#c4bcb0';FXG.bz=FXG.ba;SKYF.bz={...SKYF.ba,cov:.45};
}

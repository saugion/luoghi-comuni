import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG, SKYF} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Campobasso: wall writing, sky and colour grading ----------
SCRITTE.cb=[['MOLISE','LIBERO!'],['JAMME!'],['QUI NON','SUCCEDE','NIENTE'],['CAVATELLI','O MORTE'],['VENDESI','MANDRIA'],['ESISTO,','CREDIMI']];
INK.cb='#1a5a2a';ENVG.cb='#b4a888';FXG.cb=FXG.ba;SKYF.cb={...SKYF.ba,cov:.55};
}

import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG, SKYF} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Perugia: wall writing, sky and colour grading ----------
SCRITTE.pg=[['FORZA','GRIFO'],['PANE','SCIAPO'],['1540'],['JAZZ'],['UN BACIO'],['SALITE!']];
INK.pg='#7a1a1a';ENVG.pg='#c8b8a0';FXG.pg=FXG.ba;SKYF.pg={...SKYF.ba,cov:.4};
}

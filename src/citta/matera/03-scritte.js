import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG, SKYF} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Matera: wall writing, sky and colour grading ----------
SCRITTE.mt=[['CIAK!'],['VIVA LA','BRUNA'],['SI GIRA'],['CRUSCHI!'],['W S.','EUSTACHIO'],['BOND','È STATO QUI']];
INK.mt='#7a2a12';ENVG.mt='#d8c49c';FXG.mt=FXG.ba;SKYF.mt={...SKYF.ba,cov:.35};
}

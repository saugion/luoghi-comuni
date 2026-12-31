import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Aosta: wall writing and colour grading. The sky keeps its own painted mountains ----------
SCRITTE.ao=[['BONJOUR'],['FONTINA','LIBERA'],['W LA','FOIRE'],['POLENTA!'],['MERCI'],['BUONI','BENZINA']];
INK.ao='#8a1a14';ENVG.ao='#c4d4e8';FXG.ao=FXG.ba;
}

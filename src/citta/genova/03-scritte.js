import {SCRITTE, INK} from '../../motore/18-scritte-muri.js';
import {ENVG, SKYF} from '../../motore/19-grafica-2.js';
import {FXG} from '../../motore/11-grafica.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Genova: wall writing, sky and colour grading ----------
SCRITTE.ge=[['BELIN!'],['MACAIA,','SCIMMIA','DI LUCE'],['AFFITTASI?','NO, TENGO'],['FOCACCIA','O MORTE'],['SEMPRE IN','SALITA'],['FORESTI,','PAGATE VOI']];
INK.ge='#8a1010';ENVG.ge='#c4b49c';FXG.ge=FXG.ba;SKYF.ge={...SKYF.ba,cov:.6};
}

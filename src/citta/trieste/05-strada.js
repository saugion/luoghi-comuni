import {installa, FERRO, PIETRA, VETRO} from '../../motore/30-strada.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {cubetti, lanterna} from '../arredo.js';

// Trieste's street: tall neoclassical fronts in quiet colours, rusticated corners, striped awnings, iron
// lanterns and big pale stones underfoot. Everything stays on the wall, because the street climbs.

const TINTE=[[1.16,1.1,.94],[1.2,.98,.82],[1.14,.94,.9],[1.04,1.08,1.08],[1.22,1.2,1.12],[1.1,1.04,.84]];
const STUCCO=[.84,.8,.68],BIANCO=[.9,.88,.82];
const TENDE=[[.5,.05,.05],[.05,.14,.42],[.05,.3,.18]];
const INSEGNE=['BUFFET','CAFFÈ','LIBRERIA','DROGHERIA','TABACCHI','OSTERIA','PEK','GELATI'];
const FONDI=['#4a1a14','#1a2a44','#14382a','#3a2812'];

function arreda(box,palo,f,insegna){const {cella,n,h,alto,portico}=f,
    arco=(f.x===35||f.x===37)&&f.y>=42&&f.y<=48;   // the fronts round the Arco di Riccardo stay bare, to see it
  if(cella===0)for(let v=.06,k=0;v<alto-.14;v+=.15,k++)box(0,k%2?.08:.12,v,v+.12,0,.022,STUCCO);
  box(0,1,.99,1.05,0,.04,BIANCO);
  // a striped awning over some shops
  if(!portico&&!arco&&h%4===1){const c=TENDE[n%TENDE.length];for(let i=0;i<6;i++)box.cuneo(.14+i*.12,.26+i*.12,.91,.82,.97,0,.3,i%2?c:BIANCO)}
  if(h%6===2&&!arco)lanterna(box);
  if(cella===1&&n%3!==1&&!arco){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,(h>>>5)%INSEGNE.length)}
  if(cella===2&&alto>=3&&hsh(h,3)%5===0){box(.2,.8,alto-.06,alto+.34,-.25,.02,STUCCO);box(.42,.58,alto+.04,alto+.24,.02,.03,VETRO);box(.17,.83,alto+.34,alto+.4,-.28,.06,PIETRA)}}

// run once, in the order listed in main.js
export function avvia(){
  installa('tr',{muri:'abcd',tinte:TINTE,pavimento:()=>cubetti('#6a6660','#b4aea2'),insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

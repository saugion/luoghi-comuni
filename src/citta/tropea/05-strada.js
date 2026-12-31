import {installa, FERRO, PIETRA, VETRO, FOGLIE} from '../../motore/30-strada.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {cubetti, lanterna} from '../arredo.js';

// Tropea's street: warm palazzi with tufa corners, onion braids hanging by the doors, striped awnings and pots of
// chillies on the sills. Everything stays on the wall, because the street climbs.

const TINTE=[[1.16,1.06,.8],[1.2,.96,.76],[1.2,1.16,1.02],[1.14,.88,.72],[1.08,1.02,.86],[1.22,1.1,.9]];
const TUFO=[.6,.45,.24],CIPOLLA=[.22,.02,.1],PAGLIA=[.55,.4,.14],PEPERONE=[.6,.03,.01];
const TENDE=[[.5,.05,.05],[.03,.22,.42],[.55,.32,.03]];
const INSEGNE=['CIPOLLE','GELATI','NDUJA','CORALLI','TABACCHI','OSTERIA','FILEJA','SOUVENIR'];
const FONDI=['#5a0c34','#14405a','#5a1208','#3a2812'];

function arreda(box,palo,f,insegna){const {cella,n,h,alto,portico}=f;
  if(cella===0)for(let v=.05,k=0;v<alto-.14;v+=.16,k++)box(0,k%2?.08:.13,v,v+.13,0,.022,TUFO);
  if(!portico&&h%5===1){const c=TENDE[n%TENDE.length];for(let i=0;i<6;i++)box.cuneo(.14+i*.12,.26+i*.12,.91,.82,.97,0,.3,i%2?c:[.85,.82,.72])}
  // braids of red onions by the shop door
  if(!portico&&cella===2&&h%3===0){box(.86,.87,.5,1.02,.02,.035,PAGLIA);for(let k=0;k<5;k++)for(const [u,dv]of[[.815,0],[.87,.045]])box(u,u+.05,.5+k*.09+dv,.56+k*.09+dv,.03,.08,CIPOLLA)}
  if(h%6===2)lanterna(box);
  if(cella===1&&n%3!==1){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,(h>>>5)%INSEGNE.length)}
  // chillies in pots under an upper window
  if(cella===1&&hsh(h,7)%4===0){box(.2,.34,1.5,1.58,.04,.13,[.42,.13,.06]);box(.21,.33,1.58,1.66,.05,.12,FOGLIE);for(const u of[.22,.26,.3])box(u,u+.018,1.56,1.63,.12,.14,PEPERONE)}
  if(cella===2&&alto>=3&&hsh(h,3)%6===0){box(.2,.8,alto-.06,alto+.34,-.25,.02,TUFO);box(.42,.58,alto+.04,alto+.24,.02,.03,VETRO);box(.17,.83,alto+.34,alto+.4,-.28,.06,PIETRA)}}

// run once, in the order listed in main.js
export function avvia(){
  installa('tp',{muri:'abcd',tinte:TINTE,pavimento:()=>cubetti('#6e6458','#bcb09c'),insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

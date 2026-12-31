import {installa, FERRO, PIETRA, LEGNO} from '../../motore/30-strada.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {cubetti, lanterna} from '../arredo.js';

// Perugia's street: tall fronts of warm stone and brick, iron lanterns, rings and torch holders by the doors, wooden
// shop canopies and worn paving. Everything stays on the wall, because the street climbs.

const TINTE=[[1.1,1.04,.92],[1.16,.98,.84],[.98,.95,.88],[1.08,.9,.8],[1.04,1.02,.98],[1.14,1.06,.9]];
const MATTONE=[.34,.14,.08],CHIARA=[.62,.55,.42];
const INSEGNE=['TORTA AL TESTO','PASTICCERIA','LIBRERIA','ENOTECA','NORCINERIA','CAFFÈ','TABACCHI','CIOCCOLATO'];
const FONDI=['#4a2412','#2a1a0c','#3a1020','#1c3020'];

function arreda(box,palo,f,insegna){const {cella,n,h,alto,portico}=f;
  box(0,1,.99,1.05,0,.04,CHIARA);
  if(cella===0)for(let v=.06,k=0;v<alto-.14;v+=.17,k++)box(0,k%2?.07:.11,v,v+.14,0,.025,CHIARA);
  if(!portico&&h%5===1){box(.1,.9,.93,.97,0,.24,LEGNO);for(const u of[.14,.84])box(u,u+.025,.82,.95,0,.16,LEGNO)}
  if(h%5===2)lanterna(box);
  if(!portico&&h%7===3){box(.06,.085,.62,.66,0,.09,FERRO);box(.05,.095,.56,.62,.07,.11,FERRO)}
  if(cella===1&&n%3!==1){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,(h>>>5)%INSEGNE.length)}
  if(cella===2&&alto>=3&&hsh(h,3)%4===0){box(.18,.82,alto-.05,alto+.28,-.25,.02,MATTONE);box(.15,.85,alto+.28,alto+.34,-.28,.05,PIETRA)}}

// run once, in the order listed in main.js
export function avvia(){
  installa('pg',{muri:'abcd',tinte:TINTE,pavimento:()=>cubetti('#6e6256','#b0a08c'),insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

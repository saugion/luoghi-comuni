import {installa, FERRO, COTTO, PIETRA} from '../../motore/30-strada.js';
import {finestre, gerani, coppi, corpo, cubetti, torre, difronte} from '../arredo.js';

// Cagliari's street: pastel houses up in Castello, the banner of the four Moors, bougainvillea, flamingos
// flying over the roofs, granite cubes and the limestone tower at the end of the view.

const TINTE=[[1,1,1],[1.18,.94,.88],[1.18,1.1,.82],[.92,1.02,1.08],[1.2,1.04,.9],[1.02,1.1,.94]];
const INTONACI=[[.74,.42,.34],[.78,.6,.26],[.72,.68,.56],[.42,.55,.66],[.68,.3,.16]];
const BIANCO=[.86,.86,.86],ROSSO=[.7,.04,.04],NERO=[.03,.02,.02],ROSA=[.85,.24,.36];
const INSEGNE=['BOTTARGA','PANE CARASAU','CORALLO','MIRTO','FREGOLA','SEADAS','BAR','TABACCHI'];
const FONDI=['#7a3a08','#5a1410','#8a1420','#3a1844','#6a5008','#4a2c12','#14486a','#14285c'];

// the white flag with the red cross and the four heads, hung down a front
function quattroMori(box){box(.16,.84,1.72,2.62,0,.19,BIANCO);box(.46,.54,1.72,2.62,.19,.198,ROSSO);box(.16,.84,2.13,2.21,.19,.199,ROSSO);box(.12,.88,2.62,2.66,.1,.22,FERRO);
  for(const u of[.25,.63])for(const v of[1.84,2.3]){box(u,u+.12,v,v+.17,.19,.2,NERO);box(u-.01,u+.13,v+.11,v+.14,.2,.205,BIANCO)}}

// a flamingo crossing the sky above the street, `d` cells out from the wall
function fenicottero(box,d,v){box(.36,.66,v,v+.11,d,d+.14,ROSA);box(.66,.7,v+.05,v+.2,d+.05,d+.09,ROSA);box(.68,.8,v+.18,v+.23,d+.045,d+.095,ROSA);box(.79,.85,v+.15,v+.19,d+.055,d+.085,NERO);
  box(.42,.56,v+.09,v+.11,d-.2,d+.34,ROSA);box(.46,.52,v+.11,v+.2,d-.3,d-.14,ROSA);box(.46,.52,v+.11,v+.2,d+.28,d+.44,ROSA);box(.14,.36,v+.03,v+.045,d+.06,d+.075,ROSA)}

function arreda(box,palo,f,insegna,pittura){const {cella,n,h,alto}=f;
  corpo(box,f,INTONACI[n%INTONACI.length]);
  coppi(box,alto+.22,.14);box(0,1,alto-.02,alto+.03,0,.09,PIETRA);
  if(n%8===3){if(cella===1)pittura(f,'buganvillea',-.6,1.6,Math.max(1.3,alto-2.4),alto+.3,.19)}
  else if(n%8===6&&cella===1)quattroMori(box);
  else finestre(alto,w=>{if((h>>>((w.piano*2+w.i)*3+w.j*2))%13===0)gerani(box,pittura,f,w,!((h>>>w.j)%3))});
  const largo=difronte(f);if(largo&&h%23===0)for(let k=0;k<3;k++)fenicottero(box,.1+k*(largo-.4)/3,3.1+((h>>>k)%3)*.35+k*.12);
  if(h%11===2)box(.3,.6,alto+.3,alto+.5,-.45,-.2,COTTO);
  if(cella===1&&n%3!==2){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,n%INSEGNE.length)}}

// run once, in the order listed in main.js
export function avvia(){
  installa('ca',{muri:'abcd',piani:[3,4,2,3,4,3],tinte:TINTE,pavimento:()=>cubetti('#6e5c52','#b09488'),insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda,
    sfondo:()=>torre(2.5,-7,{pietra:0xe8d4a4,ombra:0xb89c70})});
}

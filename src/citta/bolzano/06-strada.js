import {installa, FERRO, LEGNO, VETRO} from '../../motore/30-strada.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {gerani, lanterna, cubetti} from '../arredo.js';

// Bolzano's street: pastel Tyrolean fronts with tall bay windows, red geraniums everywhere, wrought
// iron signs and porphyry underfoot.

const TINTE=[[1.2,1.14,.82],[1.2,.92,.84],[.96,1.14,.94],[.92,1.04,1.22],[1.24,1.22,1.12],[1.22,1,.62]];
const INTONACO=[[.82,.62,.22],[.7,.28,.2],[.34,.52,.36],[.8,.76,.64]];
const BIANCO=[.86,.84,.74],TEGOLA=[.3,.07,.045],ORO=[.85,.55,.08];
const INSEGNE=['SPECK','STRUDEL','LODEN','BRÄU','BÄCKEREI','WEINSTUBE','APOTHEKE','KNÖDEL'];
const FONDI=['#5a1a10','#7a4a10','#12482a','#3a2412','#8a3a08','#5a1028','#14486a','#4a2810'];
const FINESTRE=[10/64,41/64],LARGA=13/64,DAVANZALI=[5/64,35/64];

// the Erker: a bay window two floors tall with its own pointed roof
function erker(box,alto,muro){const su=Math.min(alto-.1,2.72);
  box(.34,.66,1.06,1.14,0,.1,LEGNO);box(.28,.72,1.14,1.22,0,.16,BIANCO);box(.26,.74,1.22,su,0,.19,muro);
  for(let v=1.34;v<su-.3;v+=.7)for(const u of[.31,.52]){box(u-.015,u+.185,v-.02,v+.4,.19,.198,BIANCO);box(u,u+.17,v,v+.38,.198,.204,VETRO);box(u+.08,u+.09,v,v+.38,.204,.208,BIANCO)}
  for(let k=0;k<6;k++)box(.22+k*.047,.78-k*.047,su+k*.06,su+.06+k*.06,0,.23-k*.03,TEGOLA);
  box(.49,.51,su+.36,su+.5,.03,.05,ORO)}

function arreda(box,palo,f,insegna,pittura){const {cella,n,h,alto,portico}=f,muro=INTONACO[n%INTONACO.length];
  box(0,1,.99,1.04,0,.03,BIANCO);
  if(cella===1&&n%2===0&&alto>=3&&!portico)erker(box,alto,muro);
  for(let piano=1;piano<alto-.5;piano++)for(const [i,sill]of DAVANZALI.entries())for(const [j,u]of FINESTRE.entries()){
    if((hsh(h+piano*7+i*3+j,9)>>>6)%5===0&&!(cella===1&&n%2===0))gerani(box,pittura,f,{u,b:u+LARGA,basso:piano+sill},false)}
  if(portico&&h%2)lanterna(box);
  if(cella!==1&&h%3===0){box(.488,.512,1.47,1.485,0,.45,FERRO);for(let k=0;k<5;k++)box(.49,.51,1.485+k*.03,1.515+k*.03,.36-k*.08,.4-k*.08,ORO);insegna(f,(h>>>5)%INSEGNE.length)}}

// run once, in the order listed in main.js
export function avvia(){
  installa('bz',{muri:'abcd',tinte:TINTE,pavimento:()=>cubetti('#4a3230','#a2685c'),insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

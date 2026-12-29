import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, PIETRA, FERRO, VETRO, LUCE} from '../../motore/30-strada.js';
import {gerani, corpo, cubetti, difronte} from '../arredo.js';

// Milan's street: tall sober houses with deep cornices, leafy tower balconies, glass penthouses, tram wires,
// porphyry cubes in the fog.
// The towers of the skyline are already there (motore/09-architetture.js).

const TINTE=[[1,1,1],[.9,.93,1],[1.14,1.04,.76],[.82,.83,.88],[1.06,.92,.84],[.92,.98,.92]];
const INTONACI=[[.62,.44,.12],[.3,.29,.29],[.44,.19,.11],[.54,.49,.4],[.2,.27,.23]];
const SOLETTA=[.07,.07,.08],ACCIAIO=[.3,.33,.36];
const INSEGNE=['APERITIVO','PANETTERIA','EDICOLA','ALTA MODA','BAR','FARMACIA','DESIGN','TRATTORIA'];
const FONDI=['#5a1430','#4a2c12','#14285c','#101014','#3a2412','#0c5a34','#2a2a32','#5a1410'];

// a front turned into a hanging wood: a deep balcony on every floor, spilling over with green
function bosco(box,f){for(let v=1.02;v<f.alto;v+=1){box(-.3,1.3,v,v+.09,0,.27,SOLETTA)}
  return pittura=>{for(let k=0;1.02+k<f.alto;k++){const v=1.1+k;pittura(f,'edera',-.25+(k&1)*.5,.55+(k&1)*.7,v,v+.62,.25);pittura(f,'edera',.75-(k&1)*.6,1.2-(k&1)*.3,v,v+.4,.2)}}}

// a penthouse of glass, set back, with its lights on
function attico(box,{h,alto}){const t=alto+.34;box(0,1,t,t+.75,-.65,-.18,SOLETTA);
  for(let i=0;i<4;i++){const u=i*.25+.03;box(u,u+.2,t+.08,t+.64,-.18,-.16,(h>>>i)&1?LUCE:VETRO)}box(-.02,1.02,t+.75,t+.82,-.68,-.1,ACCIAIO)}

function arreda(box,palo,f,insegna,pittura){const {cella,n,h,alto}=f;
  corpo(box,f,INTONACI[n%INTONACI.length]);
  if(n%7===3){if(cella===1)bosco(box,f)(pittura)}
  else{if(n%5===1)attico(box,f);
    // a window box here and there, under one of the three windows of a floor
    for(let piano=1;piano<alto;piano++){const q=hsh(h+piano,3)>>>5,u=(7+(q%3)*20)/64;if(q%7===0)gerani(box,pittura,f,{u,b:u+10/64,basso:piano+.08},q&8)}}
  const largo=difronte(f);if(largo&&h%4===0){box(.5,.508,2.36,2.37,0,largo,FERRO);box(.47,.54,2.24,2.36,largo/2-.04,largo/2+.04,LUCE)}   // a lamp hung over the middle of the street
  if(cella===1&&n%3!==2){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,n%INSEGNE.length)}}

// run once, in the order listed in main.js
export function avvia(){
  installa('mi',{muri:'fjvb',piani:[4,5,3,6,4,5],tinte:TINTE,pavimento:()=>cubetti('#3c3636','#75645f'),insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

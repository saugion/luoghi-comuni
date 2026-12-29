import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, PIETRA, FERRO, LEGNO, COTTO, VETRO, LUCE} from '../../motore/30-strada.js';
import {finestre, gerani, coppi, lanterna, corpo, cubetti, cupola, madonnella} from '../arredo.js';

// Roma's street: sampietrini laid in arches, buildings of different heights with attics, loggias and terraces,
// ivy and bougainvillea down the walls, shrines, wall lanterns and the dome of San Pietro at the end of the view.
// Nothing stands on the ground.

const TINTE=[[1,1,1],[1.12,.98,.76],[.9,.74,.68],[1.18,1.12,.94],[1.02,.82,.6],[.86,.88,.92]];
const INTONACI=[[.58,.24,.07],[.68,.43,.13],[.74,.6,.36],[.46,.11,.06],[.62,.32,.13]];
const TENDE=[[.55,.05,.04],[.06,.2,.12],[.66,.5,.26]];
const PANNI=[[.8,.8,.82],[.1,.22,.5],[.6,.06,.08],[.7,.5,.08]];
const EDERA=[[.05,.17,.04],[.09,.25,.05],[.03,.11,.03]];
const INSEGNE=['TRATTORIA','TABACCHI','FORNO','GELATERIA','ENOTECA','ALIMENTARI','PIZZA AL TAGLIO','BARBIERE'];
const FONDI=['#5a1410','#14285c','#4a2c12','#6a2440','#34141c','#12382a','#7a2a08','#1c2448'];

// what stands above the parapet: a house keeps the same kind of roof along its whole front
function tetto(box,f,muro,pittura){
  const {cella,n,h,alto}=f,tipo=n%5,TETTO=alto+.24;     // the top of the parapet
  if(tipo===1){                                                     // an attic floor, set back
    box(0,1,TETTO,TETTO+.55,-.6,-.2,muro);
    for(const u of[.2,.62]){box(u-.02,u+.2,TETTO+.1,TETTO+.4,-.22,-.185,PIETRA);box(u,u+.18,TETTO+.12,TETTO+.38,-.2,-.175,h&1?VETRO:LUCE)}
    coppi(box,TETTO+.55,-.08)}
  else if(tipo===2){                                                // an altana: a loggia with its own little roof
    if(cella===1){for(const u of[.06,.47,.88])box(u,u+.06,TETTO,TETTO+.7,-.3,-.22,muro);
      box(.02,.98,TETTO+.7,TETTO+.78,-.55,-.18,PIETRA);coppi(box,TETTO+.78,-.1);box(.06,.94,TETTO+.22,TETTO+.25,-.23,-.21,FERRO)}}
  else if(tipo===3){                                                // a terrace with plants and a pergola
    for(const [i,u]of[.08,.38,.7].entries())if((h>>>i)&1){box(u,u+.16,TETTO,TETTO+.11,-.1,.02,COTTO);
      pittura(f,(h>>>(i+3))&1?'geranio':'rosa',u-.09,u+.25,TETTO+.09,TETTO+.3,.025)}
    if(cella===1){for(const u of[.05,.9])box(u,u+.04,TETTO,TETTO+.62,-.5,-.46,LEGNO);for(let i=0;i<5;i++)box(i*.2+.02,i*.2+.08,TETTO+.62,TETTO+.66,-.56,-.12,LEGNO)}
    for(let i=0;i<9;i++){const q=hsh(h+i,n)>>>5,u=i/9,giu=(q%7)*.11;if(giu)box(u,u+.1,TETTO-.04-giu,TETTO,.03,.05+(q&1)*.02,EDERA[q%3])}}   // ivy over the edge
  else if(tipo===4){                                                // one more floor, under coppi
    box(0,1,TETTO,TETTO+.8,-.5,-.04,muro);
    for(const u of[.18,.64]){box(u-.02,u+.2,TETTO+.14,TETTO+.56,-.06,-.02,PIETRA);box(u,u+.18,TETTO+.16,TETTO+.54,-.04,-.01,VETRO);
      for(const s of[u-.1,u+.2])box(s,s+.08,TETTO+.16,TETTO+.54,-.04,-.015,[.07,.19,.1])}
    coppi(box,TETTO+.8,.12)}
  if(h%9===0)box(.42,.54,TETTO,TETTO+(tipo===1||tipo===4?1.1:.34),-.5,-.38,COTTO)}   // chimney

// one front: its roof, its windows and what hangs on the wall
function arreda(box,palo,f,insegna,pittura){const {cella,n,h,alto}=f,muro=INTONACI[n%INTONACI.length],
    rampicante=[null,'edera',null,null,'buganvillea',null,null][n%7];
  tetto(box,f,muro,pittura);
  corpo(box,f,muro);
  // a climber takes over the whole front; otherwise flowers, sun curtains and washing at the windows
  if(rampicante){if(cella===1)pittura(f,rampicante,-.75,1.75,Math.max(1.25,alto-2.6),alto+.3,.19)}
  else finestre(alto,w=>{const {piano,i,j,u,b,basso,cima}=w,z=(h>>>((piano*2+i)*3+j*2))%11;
    if(z===0)gerani(box,pittura,f,w,!((h>>>j)%5));
    else if(z===1)box(u-.02,b+.02,cima-.08,cima+.02,.03,.12,TENDE[n%TENDE.length]);
    else if(z===2&&piano===0&&i===0){box(u-.05,b+.05,basso-.03,basso-.022,.17,.18,FERRO);for(let k=0;k<3;k++){const s=u-.03+k*.1;box(s,s+.08,basso-.2-(k&1)*.06,basso-.03,.17,.182,PANNI[(k+h)%PANNI.length])}}});
  if(h%13===4)madonnella(box);
  else if(h%6===2)lanterna(box);
  // shop signs that stick out from the wall
  if(cella===1&&n%3!==2){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,n%INSEGNE.length)}}

// run once, in the order listed in main.js
export function avvia(){
  installa('rm',{muri:'abcd',piani:[2,3,4,3,5,4],tinte:TINTE,pavimento:()=>cubetti('#3b342e','#66605c'),insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda,
    sfondo:()=>cupola(3.5,-7,1.45,{pietra:0xe6c9a4,ombra:0x9c8270,calotta:0x8fa3b4,costoloni:0xe6c9a4})});
}

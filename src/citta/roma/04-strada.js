import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, PIETRA, FERRO, LEGNO, FOGLIE, COTTO, VETRO, LUCE} from '../../motore/30-strada.js';

// Roma's street: sampietrini laid in arches, roofs with attics, loggias and terraces, ivy, shrines and wall lanterns.
// Nothing stands on the ground.

const TINTE=[[1,1,1],[1.12,.98,.76],[.9,.74,.68],[1.18,1.12,.94],[1.02,.82,.6],[.86,.88,.92]];
const INTONACI=[[.58,.24,.07],[.68,.43,.13],[.74,.6,.36],[.46,.11,.06],[.62,.32,.13]];
const TENDE=[[.55,.05,.04],[.06,.2,.12],[.66,.5,.26]];
const PANNI=[[.8,.8,.82],[.1,.22,.5],[.6,.06,.08],[.7,.5,.08]];
const EDERA=[[.05,.17,.04],[.09,.25,.05],[.03,.11,.03]];
const CIELO=[.04,.09,.3],GERANIO=[.6,.03,.05];
const INSEGNE=['TRATTORIA','TABACCHI','FORNO','GELATERIA','ENOTECA','ALIMENTARI','PIZZA AL TAGLIO','BARBIERE'];
const FONDI=['#5a1410','#14285c','#4a2c12','#6a2440','#34141c','#12382a','#7a2a08','#1c2448'];
const TETTO=3.24,FINESTRE=[1.59,2.27],LATI=[8/64,40/64],LARGA=16/64;   // top of the parapet, window sills and sides

// a row of roof tiles sticking out, at height v and depth d
function coppi(box,v,d){box(0,1,v,v+.045,-.5,d-.03,COTTO);for(let i=0;i<8;i++)box(i/8+.02,i/8+.1,v+.02,v+.075,-.2,d,COTTO)}

// what stands above the parapet: a house keeps the same kind of roof along its whole front
function tetto(box,{cella,n,h},muro){
  const tipo=n%5;
  if(tipo===1){                                                     // an attic floor, set back
    box(0,1,TETTO,TETTO+.55,-.6,-.2,muro);
    for(const u of[.2,.62]){box(u-.02,u+.2,TETTO+.1,TETTO+.4,-.22,-.185,PIETRA);box(u,u+.18,TETTO+.12,TETTO+.38,-.2,-.175,h&1?VETRO:LUCE)}
    coppi(box,TETTO+.55,-.08)}
  else if(tipo===2){                                                // an altana: a loggia with its own little roof
    if(cella===1){for(const u of[.06,.47,.88])box(u,u+.06,TETTO,TETTO+.7,-.3,-.22,muro);
      box(.02,.98,TETTO+.7,TETTO+.78,-.55,-.18,PIETRA);coppi(box,TETTO+.78,-.1);box(.06,.94,TETTO+.22,TETTO+.25,-.23,-.21,FERRO)}}
  else if(tipo===3){                                                // a terrace with plants and a pergola
    for(const [i,u]of[.08,.38,.7].entries())if((h>>>i)&1){box(u,u+.16,TETTO,TETTO+.11,-.1,.02,COTTO);
      box(u-.02,u+.18,TETTO+.11,TETTO+.24,-.12,.04,EDERA[i]);box(u+.03,u+.12,TETTO+.24,TETTO+.34,-.09,.01,(h>>>(i+3))&1?GERANIO:EDERA[1])}
    if(cella===1){for(const u of[.05,.9])box(u,u+.04,TETTO,TETTO+.62,-.5,-.46,LEGNO);for(let i=0;i<5;i++)box(i*.2+.02,i*.2+.08,TETTO+.62,TETTO+.66,-.56,-.12,LEGNO)}
    for(let i=0;i<9;i++){const q=hsh(h+i,n)>>>5,u=i/9,giu=(q%7)*.11;if(giu)box(u,u+.1,3.2-giu,3.24,.03,.05+(q&1)*.02,EDERA[q%3])}}   // ivy over the edge
  else if(tipo===4){                                                // one more floor, under coppi
    box(0,1,TETTO,TETTO+.8,-.5,-.04,muro);
    for(const u of[.18,.64]){box(u-.02,u+.2,TETTO+.14,TETTO+.56,-.06,-.02,PIETRA);box(u,u+.18,TETTO+.16,TETTO+.54,-.04,-.01,VETRO);
      for(const s of[u-.1,u+.2])box(s,s+.08,TETTO+.16,TETTO+.54,-.04,-.015,[.07,.19,.1])}
    coppi(box,TETTO+.8,.12)}
  if(h%9===0)box(.42,.54,TETTO,TETTO+(tipo===1||tipo===4?1.1:.34),-.5,-.38,COTTO)}   // chimney

// a street shrine: the Madonnella, with its little lamp, between the two windows
function madonnella(box){
  box(.41,.59,1.66,2,0,.045,PIETRA);box(.39,.61,2,2.04,0,.08,PIETRA);box(.45,.55,2.04,2.07,0,.06,PIETRA);
  box(.44,.56,1.7,1.96,.04,.055,CIELO);box(.475,.525,1.72,1.86,.055,.065,[.55,.06,.08]);box(.482,.518,1.86,1.92,.055,.07,[.7,.45,.3]);
  box(.46,.54,1.62,1.66,0,.07,PIETRA);box(.485,.515,1.6,1.66,.07,.1,LUCE)}

// a lantern on an iron arm, high up on the wall as in the centre of Rome: nobody can bump into it
function lanterna(box){
  box(.485,.515,1.5,1.72,0,.015,FERRO);box(.494,.506,1.66,1.68,0,.2,FERRO);box(.492,.508,1.62,1.66,.17,.19,FERRO);
  box(.45,.55,1.59,1.62,.13,.23,FERRO);box(.46,.54,1.46,1.59,.14,.22,LUCE);box(.475,.525,1.43,1.46,.155,.205,FERRO)}

// one front: its roof, its windows and what hangs on the wall
function arreda(box,palo,f,insegna){const {cella,n,h}=f,muro=INTONACI[n%INTONACI.length];
  tetto(box,f,muro);
  if(cella===0)box(0,.035,0,TETTO,0,.05,muro);                      // the joint between two houses
  for(const [piano,basso]of FINESTRE.entries())for(const [j,u]of LATI.entries()){const z=(h>>>(piano*3+j*5))%9,b=u+LARGA,alto=basso+.47;
    if(z<2){box(u,b,basso-.07,basso,.04,.12,COTTO);for(let i=0;i<4;i++){const s=u+.01+i*.06;box(s,s+.05,basso,basso+.05+(i&1)*.03,.05,.12,i%3===z?GERANIO:FOGLIE)}}
    else if(z===2){const t=TENDE[n%TENDE.length];box(u-.02,b+.02,alto-.1,alto+.02,.03,.11,t);box(u-.02,b+.02,alto-.2,alto-.1,.1,.13,t.map(q=>q*.8))}
    else if(z===3&&piano===0){box(u-.05,b+.05,basso-.03,basso-.022,.13,.14,FERRO);for(let i=0;i<3;i++){const s=u-.03+i*.11;box(s,s+.085,basso-.17-(i&1)*.05,basso-.03,.13,.142,PANNI[(i+h)%PANNI.length])}}}
  if(h%13===4)madonnella(box);
  else if(h%6===2)lanterna(box);
  // shop signs that stick out from the wall
  if(cella===1&&n%3!==2){box(.49,.51,1.465,1.48,0,.53,FERRO);insegna(f,n%INSEGNE.length)}}

// sampietrini: small dark basalt cubes in sandy joints, laid in two arches for every cell of street
function sampietrini(){const N=14,L=64/N;return texOf(64,64,g=>{g.fillStyle='#3b342e';g.fillRect(0,0,64,64);
  for(let x=0;x<N;x++){const arco=-7*Math.abs(Math.sin(Math.PI*(x+.5)*L/32));
    for(let r=0;r<=N+2;r++){const v=(hsh(x,r%N)>>>4)%30-15,px=x*L+.45,py=r*L+arco+.45;
      g.fillStyle=hex('#66605c',v);g.beginPath();g.roundRect(px,py,L-.9,L-.9,1.1);g.fill();g.fillStyle='#ffffff18';g.fillRect(px+.8,py+.5,L-2.6,.9)}}
  speck(g,0,0,64,64,260,['#0002','#fff1'])})}

// run once, in the order listed in main.js
export function avvia(){
  installa('rm',{muri:'abcd',tinte:TINTE,pavimento:sampietrini,insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, PIETRA, FERRO, LEGNO, FOGLIE, COTTO, VETRO, LUCE} from '../../motore/30-strada.js';

// Bologna's street: ochre and red plasters, porticoes with curtains and lanterns, small cobbles, street lamps.

const TINTE=[[1,1,1],[1.14,1.04,.8],[.86,.8,.82],[1.1,.92,.86],[1.2,1.14,.96],[.95,.86,.72]];
const INTONACI=[[.42,.13,.08],[.56,.33,.09],[.5,.2,.14],[.66,.47,.22],[.38,.1,.07],[.6,.27,.1]];
const TENDE=[[.55,.05,.04],[.72,.3,.04],[.1,.26,.14],[.62,.52,.34]];
const INSEGNE=['OSTERIA','FORNO','SFOGLIA','BAR SPORT','DROGHERIA','CARTOLERIA','SALUMI','GELATI'];

// a street lamp in front of the wall; it is solid, so it goes in its own mesh and into the grid of obstacles
function lampione(box,u){const b=(a,z,v0,v1,d0,d1,col)=>box(u+a,u+z,v0,v1,d0,d1,col);
  b(-.012,.012,0,1.2,.13,.154,FERRO);b(-.04,.04,0,.08,.11,.175,FERRO);
  b(-.05,.05,1.2,1.34,.092,.192,LUCE);b(-.07,.07,1.34,1.37,.08,.205,FERRO);b(-.03,.03,1.37,1.41,.12,.165,FERRO)}

// one front: what stands above it, at its windows, and at its foot
function arreda(box,palo,f,insegna){const {portico,cella,n,h}=f;
  // rooflines: some houses have one more low floor, under its own eave
  const sopra=[0,.55,.95,0,.35][n%5],muro=INTONACI[n%INTONACI.length];
  if(sopra){box(0,1,3,3+sopra,-.45,.03,muro);box(0,1,3,3.045,0,.08,PIETRA);
    if(sopra>.5)for(const u of[.24,.68]){box(u-.02,u+.14,3.14,3.14+sopra*.5,.02,.045,PIETRA);box(u,u+.12,3.16,3.12+sopra*.5,.03,.05,h&1?VETRO:LUCE)}
    box(0,1,3+sopra,3+sopra+.05,-.5,.16,LEGNO);box(0,1,3+sopra+.05,3+sopra+.11,-.5,.1,COTTO)}
  if(cella===0){box(0,.035,0,3+sopra,0,.05,muro)}                 // the joint between two houses
  if(h%11===0)box(.42,.54,3+sopra,3.34+sopra,-.4,-.28,COTTO);                  // chimney
  // windows: flowers, sun curtains, washing
  for(let piano=1;piano<3;piano++)for(const [j,a]of[[0,8/64],[1,38/64]].entries()){const w=a[1],z=(h>>>(piano*3+j*5))%9,b=w+18/64,basso=piano+.29,alto=piano+.69;
    if(z<2){box(w,b,basso-.07,basso,.03,.11,COTTO);for(let i=0;i<4;i++){const u=w+.02+i*.065;box(u,u+.055,basso,basso+.05+(i&1)*.025,.04,.11,i%3===z?[.6,.04,.06]:FOGLIE)}}
    else if(z===2){const t=TENDE[n%TENDE.length];box(w-.01,b+.01,alto-.13,alto+.02,.04,.09,t);box(w-.01,b+.01,basso+.1,alto-.13,.085,.1,t.map(q=>q*.8))}
    else if(z===3&&piano===1){box(w-.03,b+.05,basso-.02,basso-.012,.13,.14,FERRO);for(let i=0;i<3;i++){const u=w+i*.11;box(u,u+.08,basso-.14-(i&1)*.06,basso-.02,.13,.142,[[.8,.8,.82],[.1,.22,.5],[.6,.06,.08]][(i+h)%3])}}}
  if(portico){
    // the curtains hung in the arches, and a lantern under some of them
    if(n%3===0){const t=TENDE[(n>>>2)%2];box(.1,.9,1.1,1.36,-.03,-.01,t);for(let i=0;i<5;i++)box(.12+i*.16,.2+i*.16,1.04,1.1,-.03,-.01,t)}
    else if(h%3===0){box(.496,.504,1.16,1.34,-.05,-.04,FERRO);box(.45,.55,1.04,1.16,-.09,0,LUCE);box(.44,.56,1.16,1.185,-.1,.01,FERRO)}
  }
  // on the portico side the lamp stands by the column, so the arch stays free
  if(h%(portico?7:11)===6)lampione(palo,portico?.07:.5);
  // shop signs that stick out from the wall
  if(cella===1&&n%3!==2){box(.49,.51,1.245,1.26,0,.53,FERRO);insegna(f,n%INSEGNE.length)}}

// small cobbles with soft joints, four times as many as before
function ciottoli(){return texOf(64,64,g=>{g.fillStyle='#4a403d';g.fillRect(0,0,64,64);
  for(let y=0;y<16;y++){const q=(y*7)%4;for(let x=-1;x<14;x++){const i=(x+14)%13,v=(hsh(i,y)>>>4)%26-13;g.fillStyle=hex('#6d615c',v);g.beginPath();g.roundRect(x*(64/13)+q+.3,y*4+.3,64/13-.6,3.4,1.1);g.fill()}}
  speck(g,0,0,64,64,260,['#0002','#fff1'])})}

// run once, in the order listed in main.js
export function avvia(){
  installa('bo',{muri:'#oy',tinte:TINTE,pavimento:ciottoli,insegne:INSEGNE,fondi:['#5a1410','#12382a','#1c2448','#3a2412'],quota:1,arreda});
}

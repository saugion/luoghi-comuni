import {installa, FERRO, PIETRA, VETRO, LEGNO} from '../../motore/30-strada.js';
import {texOf, hex, speck, rnd} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {lanterna} from '../arredo.js';

// Aosta's street: houses in soft plaster and bare stone, stone slab roofs with snow, wooden galleries, piles of
// firewood by the door, and small grey cobbles with two tracks of smooth stone.

const TINTE=[[1.08,1,.9],[1.04,.9,.82],[1.14,1.12,1.06],[.92,.9,.86],[1.1,1.04,.84],[.96,.98,1.04]];
const LOSA=[.09,.1,.12],NEVE=[.92,.95,1],CEPPO=[.5,.32,.14],SASSO=[.34,.33,.3];
const INSEGNE=['FONTINA','LARD D’ARNAD','SABOTS','GÉNÉPY','OSTERIA','CASINÒ INFO','BOULANGERIE','SCI E SCARPONI'];
const FONDI=['#4a2a10','#3a1a14','#1a2a3a','#1a3420'];

const cubetti=()=>texOf(64,64,g=>{g.fillStyle='#4e4a44';g.fillRect(0,0,64,64);for(let y=0;y<8;y++)for(let x=-1;x<8;x++){g.fillStyle=hex('#9a968c',(rnd()*28-14)|0);g.beginPath();g.roundRect(x*8+(y%2)*4+.6,y*8+.6,6.8,6.8,2.5);g.fill()}speck(g,0,0,64,64,800,['#2a2a2a33','#ffffff33','#0001'])});

function arreda(box,palo,f,insegna){const {cella,n,h,alto,portico}=f;
  if(cella===0)box(0,.06,0,alto,0,.03,SASSO);
  // the slab roof sticking out, with its snow
  box(0,1,alto-.05,alto+.04,-.2,.2,LOSA);if(h%3)box(.04,.96,alto+.04,alto+.09,-.18,.14,NEVE);
  // firewood stacked by the wall
  if(!portico&&cella===2&&h%5===1)for(let i=0;i<9;i++){const u=.14+(i%5)*.15+(i>4?.07:0),v=i>4?.13:0;box(u,u+.12,v,v+.12,0,.13,CEPPO)}
  if(h%6===3)lanterna(box);
  // a low stone bench with snow on it
  if(!portico&&h%8===5){box(.2,.8,.14,.2,0,.16,PIETRA);box(.24,.76,.2,.23,0,.14,NEVE);for(const u of[.26,.68])box(u,u+.06,0,.14,0,.14,PIETRA)}
  if(h%11===4){box(.4,.6,1.02,1.26,0,.015,VETRO);box(.37,.63,1.26,1.31,0,.05,PIETRA)}
  if(cella===1&&n%3!==1){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,(h>>>5)%INSEGNE.length)}
  if(!portico&&cella===1&&hsh(n,3)%9===2){box(.12,.88,.94,1,0,.14,LEGNO)}}

// run once, in the order listed in main.js
export function avvia(){
  installa('ao',{muri:'abcd',piani:[2,2,2,2,2,2],tinte:TINTE,pavimento:cubetti,insegne:INSEGNE,fondi:FONDI,targa:['#8a6a34','#f4f0e4','Georgia,serif'],quota:1.22,arreda});
}

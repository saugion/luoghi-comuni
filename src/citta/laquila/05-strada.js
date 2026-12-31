import {installa, FERRO, PIETRA, VETRO, COTTO, LEGNO, FOGLIE} from '../../motore/30-strada.js';
import {texOf, hex, speck, rnd} from '../../motore/01-opzioni.js';
import {lanterna, coppi, madonnella} from '../arredo.js';

// L'Aquila's street: two and three storeys of pastel plaster with white stone frames, stone portals, iron balconies,
// and squared paving underfoot. Everything stays on the wall, because the street climbs.

const TINTE=[[1.08,1,.9],[1,.96,.94],[1.14,1.1,1.02],[.98,.92,.84],[1.1,1.04,.92],[1.04,1.04,1.08]];
const BIANCO=[.82,.77,.66],ROSA=[.6,.3,.25];
const INSEGNE=['TORRONE','ZAFFERANO','ARROSTICINI','CAFFÈ','FORNO','OSTERIA','FERRATELLE','LIBRERIA'];
const FONDI=['#4a1a14','#3a1a4a','#14342a','#1a2a44'];

const selciato=()=>texOf(64,64,g=>{g.fillStyle='#857d72';g.fillRect(0,0,64,64);for(let y=0,r=0;y<64;y+=16,r++)for(let x=-12*(r%2);x<64;x+=24){g.fillStyle=hex('#c2bab0',(rnd()*24-12)|0);g.fillRect(x+.7,y+.7,22.6,14.6)}speck(g,0,0,64,64,900,['#3a3a3a22','#fff8e833'])});

function arreda(box,palo,f,insegna){const {cella,n,h,alto,portico}=f;
  if(cella===0)box(0,.07,0,alto,0,.03,BIANCO);
  if(h%3===0)coppi(box,alto-.03,.18);else box(0,1,alto-.05,alto+.05,0,.08,BIANCO);
  // a pot by a door
  if(!portico&&h%5===2){box(.05,.18,0,.13,0,.13,COTTO);box(.03,.2,.13,.25,.01,.15,FOGLIE)}
  if(h%6===3)lanterna(box);
  if(h%23===4)madonnella(box);
  if(cella===1&&n%3!==1){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,(h>>>5)%INSEGNE.length)}
  if(!portico&&cella===1&&h%19===5){box(.1,.9,.94,1,0,.13,LEGNO)}
  // the string course of stone under the first floor
  if(!portico)box(0,1,.99,1.035,0,.03,h%4?BIANCO:ROSA)}

// run once, in the order listed in main.js
export function avvia(){
  installa('aq',{muri:'abcd',piani:[2,3,2,2,3,2],tinte:TINTE,pavimento:selciato,insegne:INSEGNE,fondi:FONDI,targa:['#d8ceb4','#fff4d8','Georgia,serif'],quota:1.22,arreda});
}

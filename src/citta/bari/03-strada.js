import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, FERRO, LEGNO, FOGLIE} from '../../motore/30-strada.js';
import {finestre, gerani, corpo, madonnella, arco, difronte, stesi} from '../arredo.js';

// Old Bari's street: whitewashed houses joined by stone arches, shrines, strings of tomatoes and polished chianche.

const TINTE=[[1.2,1.2,1.18],[1.26,1.2,1.04],[1.14,1.16,1.2],[1.22,1.14,.98],[1.26,1.24,1.2],[1.1,1.06,.94]];
const INTONACI=[[.82,.8,.72],[.78,.7,.54],[.86,.85,.8],[.72,.62,.46],[.8,.74,.62]];
const PIETRA_BARI=[.66,.58,.42],POMODORO=[.7,.05,.02];
const INSEGNE=['FOCACCIA','ORECCHIETTE','PANIFICIO','CRUDO DI MARE','SGAGLIOZZE','ALIMENTARI','PESCHERIA','BAR'];
const FONDI=['#8a3a08','#14486a','#5a1410','#0c3c5a','#6a5008','#12482a','#14285c','#3a2412'];

// bunches of small tomatoes hung on the wall to last the winter
function pomodori(box){box(.42,.58,1.93,1.945,0,.05,LEGNO);for(const [i,u]of[.43,.49,.55].entries())for(let k=0;k<5-(i&1);k++){box(u,u+.035,1.86-k*.065,1.92-k*.065,.015,.065,POMODORO);box(u+.012,u+.022,1.915-k*.065,1.93-k*.065,.03,.05,FOGLIE)}}

function arreda(box,palo,f,insegna,pittura,capo){const {cella,n,h,alto}=f;
  corpo(box,f,INTONACI[n%INTONACI.length]);
  box(0,1,alto+.24,alto+.3,-.5,.08,PIETRA_BARI);
  finestre(alto,w=>{if((h>>>((w.piano*2+w.i)*3+w.j*2))%11===0)gerani(box,pittura,f,w,!((h>>>w.j)%3))});
  const largo=difronte(f),passo=(f.dx?f.y:f.x);
  if(largo&&passo%4===2)arco(box,largo,1.72,PIETRA_BARI);
  else if(largo&&passo%4===0&&h%2)stesi(box,capo,f,largo,Math.min(alto-.2,1.95));
  if(h%9===4)madonnella(box);else if(h%5===1)pomodori(box);
  if(cella===1&&n%3!==2){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,n%INSEGNE.length)}}

// chianche: square blocks of white limestone on the diagonal
function chianche(){return texOf(64,64,g=>{for(let y=0;y<64;y++)for(let x=0;x<64;x++){const a=(x+y)/16,b=(x-y+64)/16,i=Math.floor(a)%4,j=Math.floor(b)%4,giunto=a%1<.06||b%1<.06,v=(hsh(i,j)>>>5)%20-10;
    g.fillStyle=giunto?'#a2967c':hex('#d8ccae',v);g.fillRect(x,y,1,1)}
  speck(g,0,0,64,64,500,['#0002','#fff3'])})}

// run once, in the order listed in main.js
export function avvia(){
  installa('ba',{muri:'abcd',piani:[2,3,3,2,4,3],tinte:TINTE,pavimento:chianche,insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

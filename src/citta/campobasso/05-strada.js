import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, PIETRA, FERRO, LEGNO, COTTO} from '../../motore/30-strada.js';
import {gerani, lanterna, madonnella} from '../arredo.js';

// Old Campobasso: houses of bare stone and warm plaster, dressed corner stones, drying peppers and cobbles.

const TINTE=[[1.16,1.06,.88],[1.02,.98,.9],[1.2,.94,.78],[1.22,1.16,.96],[.94,.92,.88],[1.14,.86,.68]];
const CONCI=[[.55,.47,.34],[.46,.4,.3],[.62,.54,.4]];
const INSEGNE=['CACIOCAVALLO','PASTA FRESCA','COLTELLI','BAR','OSTERIA','FORNO','TARTUFI','SALUMI'];
const FONDI=['#6a5008','#8a3a08','#2a3440','#5a1410','#3a2412','#8a2410','#12482a','#4a2810'];
const FINESTRE=[10/64,41/64],LARGA=13/64,DAVANZALI=[5/64,35/64];

function arreda(box,palo,f,insegna,pittura){const {cella,n,h,alto}=f;
  // the dressed stones of the corner, large and uneven
  if(cella===0)for(let v=0,k=0;v<alto-.16;v+=.16,k++)box(0,k%2?.09:.15,v+.006,v+.152,0,.028,CONCI[(n+k)%3]);
  for(let piano=1;piano<alto-.5;piano++)for(const [i,sill]of DAVANZALI.entries())for(const [j,u]of FINESTRE.entries()){const q=hsh(h+piano*7+i*3+j,3)>>>6;
    if(q%10===0)gerani(box,pittura,f,{u,b:u+LARGA,basso:piano+sill},false)}
  if(h%8===2)madonnella(box);else if(h%5===0)lanterna(box);
  // strings of red peppers drying by the door
  if(h%6===4){box(.42,.58,1.92,1.93,0,.05,LEGNO);for(const u of[.44,.5,.56])for(let k=0;k<4;k++)box(u,u+.022,1.86-k*.055,1.915-k*.055,.015,.05,[.62,.03,.01])}
  if(cella===1&&n%2){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,(h>>>5)%INSEGNE.length)}
  if(h%9===0){box(.28,.72,1.02,1.06,0,.07,PIETRA);box(.45,.55,1.06,1.13,0,.04,COTTO)}}

// river cobbles, rounded and of many shades
function ciottoli(){return texOf(64,64,g=>{g.fillStyle='#5e5446';g.fillRect(0,0,64,64);
  for(let j=0;j<10;j++)for(let i=0;i<10;i++){const q=hsh(i,j)>>>4,x=i*6.4+(j%2)*3.2+q%3-1,y=j*6.4+(q>>>3)%3-1;
    g.fillStyle=hex(['#b4a890','#998c76','#c4b498','#8a8478'][q%4],(q>>>5)%20-10);for(const o of[0,-64,64]){g.beginPath();g.ellipse(x+3+o,y+3,3.1,2.7,q%3,0,7);g.fill()}}
  speck(g,0,0,64,64,300,['#0002','#fff2'])})}

// run once, in the order listed in main.js
export function avvia(){
  installa('cb',{muri:'abcd',tinte:TINTE,pavimento:ciottoli,insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

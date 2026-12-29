import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, PIETRA, FERRO, LEGNO, COTTO} from '../../motore/30-strada.js';
import {finestre, gerani, coppi, lanterna, corpo, difronte, stesi} from '../arredo.js';

// Venice's street: red and pink plasters with the brick showing through, wooden roof terraces, bell-shaped
// chimneys, washing from house to house and grey trachyte paving.

const TINTE=[[1,1,1],[1.14,.9,.86],[1.1,1,.78],[.95,.96,1],[1.12,.82,.74],[1.14,1.08,.96]];
const INTONACI=[[.48,.1,.07],[.66,.34,.1],[.64,.27,.2],[.72,.55,.32],[.36,.13,.1]];
const MATTONE=[.42,.13,.07];
const INSEGNE=['BÀCARO','MURANO','MASCHERE','CICCHETTI','OSTERIA','SPRITZ','MERLETTI','SQUERO'];
const FONDI=['#5a1410','#0c3c5a','#4a1848','#3a2412','#12382a','#7a3008','#4a1830','#14285c'];

// the altana: a wooden platform on stilts above the roof
function altana(box,t){for(const u of[.08,.86])for(const d of[-.6,-.14])box(u,u+.06,t,t+.55,d,d+.05,LEGNO);
  box(0,1,t+.55,t+.61,-.68,-.02,LEGNO);for(let i=0;i<7;i++)box(i*.16,i*.16+.025,t+.61,t+.88,-.05,-.02,LEGNO);box(0,1,t+.88,t+.92,-.07,0,LEGNO)}

// the chimney that widens like a bell at the top
function camino(box,t){box(.42,.58,t,t+.62,-.45,-.29,MATTONE);for(let i=0;i<4;i++){const s=i*.045;box(.42-s,.58+s,t+.62+i*.07,t+.69+i*.07,-.45-s,-.29+s,i===3?PIETRA:MATTONE)}}

function arreda(box,palo,f,insegna,pittura,capo){const {cella,n,h,alto}=f,t=alto+.34;
  corpo(box,f,INTONACI[n%INTONACI.length]);
  if(n%4===1)altana(box,t);else if(h%4===0)camino(box,t);
  finestre(alto,w=>{if((h>>>((w.piano*2+w.i)*3+w.j*2))%13===0)gerani(box,pittura,f,w,!((h>>>w.j)%3))});
  const largo=difronte(f);
  if(largo&&h%5===0)stesi(box,capo,f,largo,Math.min(alto-.2,1.9));
  if(h%9===2)lanterna(box);
  if(cella===1&&n%3!==2){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,n%INSEGNE.length)}}

// masegni: long blocks of grey trachyte, set in staggered courses
function masegni(){return texOf(64,64,g=>{g.fillStyle='#4c4a50';g.fillRect(0,0,64,64);
  for(let r=0;r<4;r++)for(let k=-1;k<2;k++){const x=k*32+(r&1)*16+((r*5)%7),y=r*16,v=(hsh((k+2)%2,r)>>>4)%22-11;g.fillStyle=hex('#8c8a90',v);g.beginPath();g.roundRect(x+.7,y+.7,30.6,14.6,2);g.fill()}
  speck(g,0,0,64,64,900,['#0002','#fff2','#0001'])})}

// run once, in the order listed in main.js
export function avvia(){
  installa('ve',{muri:'abcd',piani:[3,2,4,3,3,4],tinte:TINTE,pavimento:masegni,insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

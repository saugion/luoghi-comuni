import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, PIETRA, LEGNO, VETRO} from '../../motore/30-strada.js';
import {finestre, gerani, coppi, lanterna, corpo, cupola} from '../arredo.js';

// Florence's street: deep wooden eaves, stone tower houses, coats of arms, big uneven flagstones and the red dome.

const TINTE=[[1,1,1],[1.1,.98,.78],[.88,.83,.78],[1.14,1.1,.98],[1.02,.88,.68],[.9,.91,.9]];
const INTONACI=[[.52,.36,.14],[.38,.28,.19],[.62,.46,.23],[.3,.24,.18],[.56,.3,.12]];
const TORRE=[.36,.28,.17],ROSSO=[.55,.04,.03],BIANCO=[.75,.72,.62];
const INSEGNE=['PELLETTERIA','LAMPREDOTTO','VINAINO','SCHIACCIATA','GELATERIA','TRATTORIA','ANTIQUARIO','CARTOLAIO'];
const FONDI=['#3a2412','#5a1410','#4a1830','#5a3a10','#14385c','#2c1a10','#12382a','#4a2c12'];

// the wide wooden eave on its rafters that shades every Florentine street
function gronda(box,alto){for(let i=0;i<5;i++)box(i*.2+.07,i*.2+.12,alto-.1,alto+.02,0,.3,LEGNO);box(0,1,alto+.02,alto+.07,-.4,.33,LEGNO);coppi(box,alto+.07,.38)}

// a medieval tower house rising above its neighbours
function torre(box,alto){const cima=alto+2.6;
  box(-.15,1.15,alto,cima,-.95,-.03,TORRE);
  for(const v of[alto+.55,alto+1.55])for(const u of[.12,.66]){box(u-.02,u+.22,v,v+.5,-.03,-.005,PIETRA);box(u,u+.2,v,v+.46,-.02,.005,VETRO);box(u+.04,u+.16,v+.46,v+.53,-.02,.005,VETRO)}
  box(-.22,1.22,cima,cima+.1,-1.02,.08,PIETRA);coppi(box,cima+.1,.14)}

// a coat of arms in stone, with the red lily on its shield
function stemma(box){box(.38,.62,1.62,1.96,0,.04,PIETRA);box(.43,.57,1.62,1.68,0,.05,PIETRA);box(.41,.59,1.69,1.91,.04,.055,BIANCO);
  box(.488,.512,1.72,1.89,.055,.065,ROSSO);box(.445,.555,1.76,1.8,.055,.065,ROSSO);box(.455,.475,1.8,1.86,.055,.065,ROSSO);box(.525,.545,1.8,1.86,.055,.065,ROSSO)}

function arreda(box,palo,f,insegna,pittura){const {cella,n,h,alto}=f;
  corpo(box,f,INTONACI[n%INTONACI.length]);
  if(n%9===2){if(cella===1)torre(box,alto)}else gronda(box,alto);
  finestre(alto,w=>{if((h>>>((w.piano*2+w.i)*3+w.j*2))%19===0)gerani(box,pittura,f,w,false)});
  if(h%7===2)stemma(box);else if(h%8===3)lanterna(box);
  if(cella===1&&n%3!==2){box(.49,.51,1.465,1.48,0,.45,LEGNO);insegna(f,n%INSEGNE.length)}}

// big flagstones of pietraforte, no two alike: each pixel belongs to the nearest of a jittered grid of stones
function lastrico(){const N=4,L=64/N,seme=[...Array(N*N)].map((_,i)=>[(i%N+.2+(hsh(i,5)>>>6)%60/100)*L,((i/N|0)+.2+(hsh(i,9)>>>6)%60/100)*L,(hsh(i,2)>>>5)%30-15]);
  return texOf(64,64,g=>{for(let y=0;y<64;y++)for(let x=0;x<64;x++){let a=1e9,b=1e9,v=0;
      for(const [sx,sy,t]of seme){let dx=Math.abs(x-sx),dy=Math.abs(y-sy);dx=Math.min(dx,64-dx);dy=Math.min(dy,64-dy);const d=Math.hypot(dx,dy);if(d<a){b=a;a=d;v=t}else if(d<b)b=d}
      g.fillStyle=b-a<1.1?'#4c4438':hex('#948874',v);g.fillRect(x,y,1,1)}
    speck(g,0,0,64,64,300,['#0002','#fff1'])})}

// run once, in the order listed in main.js
export function avvia(){
  installa('fi',{muri:'abcd',piani:[3,3,4,3,2,4],tinte:TINTE,pavimento:lastrico,insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda,
    sfondo:()=>cupola(2.5,-8,1.45,{pietra:0xe8ddc8,ombra:0x8c9c80,calotta:0xb0482a,costoloni:0xf4ecdc})});
}

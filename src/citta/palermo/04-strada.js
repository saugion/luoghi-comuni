import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, FERRO, COTTO, LUCE} from '../../motore/30-strada.js';
import {finestre, gerani, corpo, madonnella, cupola, difronte, stesi} from '../arredo.js';

// Palermo's street: the arches of light of the feast, bougainvillea, shrines, pale limestone slabs and a
// majolica dome at the end of the view.

const TINTE=[[1,1,1],[1.14,1,.72],[1.04,.82,.68],[1.18,1.12,.94],[1.1,.9,.6],[.94,.94,.9]];
const INTONACI=[[.72,.48,.18],[.62,.28,.12],[.76,.62,.36],[.52,.16,.08],[.68,.4,.2]];
const LAMPADE=[LUCE,[1,.12,.06],[.1,.75,.2],[1,.85,.3]];
const INSEGNE=['ARANCINE','PANI CA MEUSA','CANNOLI','STIGGHIOLA','PUPI','CASSATA','FRUTTA','TABACCHI'];
const FONDI=['#8a3a08','#5a1410','#4a1830','#3a2412','#14285c','#0c5a34','#6a5008','#1c2448'];

// the luminarie: an arch of coloured bulbs across the street, with a rosette at its top
function luminarie(box,largo){const n=largo*9;for(let i=0;i<=n;i++){const d=i*largo/n,t=i/n*2-1,v=1.75+.6*(1-t*t);
    box(.49,.515,v,v+.055,d-.028,d+.028,LAMPADE[i%2?0:1+(i>>1)%3]);box(.497,.508,v-.16,v-.135,d-.012,d+.012,LAMPADE[0])}
  for(let k=0;k<12;k++){const a=k*Math.PI/6,d=largo/2+Math.cos(a)*.17,v=2.55+Math.sin(a)*.17;box(.49,.515,v-.025,v+.025,d-.025,d+.025,LAMPADE[k%2?1:3])}
  box(.49,.515,2.51,2.59,largo/2-.04,largo/2+.04,LUCE);box(.5,.506,1.75,1.76,0,largo,FERRO)}

function arreda(box,palo,f,insegna,pittura,capo){const {cella,n,h,alto}=f;
  corpo(box,f,INTONACI[n%INTONACI.length]);
  if(n%8===5){if(cella===1)pittura(f,'buganvillea',-.6,1.6,Math.max(1.3,alto-2.4),alto+.3,.23)}
  else finestre(alto,w=>{if((h>>>((w.piano*2+w.i)*3+w.j*2))%17===0)gerani(box,pittura,f,w,false)});
  if(h%6===0)box(.2,.5,alto+.16,alto+.34,-.4,-.15,COTTO);
  const largo=difronte(f);if(largo&&(f.dx?f.y:f.x)%4===1)luminarie(box,largo);
  else if(largo&&h%7===0)stesi(box,capo,f,largo,Math.min(alto-.2,2.1));
  if(h%11===4)madonnella(box);
  if(cella===1&&n%3!==2){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,n%INSEGNE.length)}}

// balate: big slabs of pale limestone, polished by centuries of steps
function balate(){return texOf(64,64,g=>{g.fillStyle='#8a7a62';g.fillRect(0,0,64,64);
  for(let r=0;r<3;r++){const y=[0,21,43][r],a=[21,22,21][r];for(let k=-1;k<2;k++){const x=k*32+[4,20,11][r],v=(hsh((k+2)%2,r+3)>>>4)%26-13;g.fillStyle=hex('#cdbb98',v);g.beginPath();g.roundRect(x+.6,y+.6,30.8,a-1.2,3);g.fill();g.fillStyle='#ffffff1c';g.fillRect(x+5,y+4,18,3)}}
  speck(g,0,0,64,64,700,['#0002','#fff2'])})}

// run once, in the order listed in main.js
export function avvia(){
  installa('pa',{muri:'abcd',piani:[3,4,3,2,4,3],tinte:TINTE,pavimento:balate,insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda,
    sfondo:()=>cupola(2.5,-8,1.35,{pietra:0xd8b070,ombra:0xa47c48,calotta:0x2f8a62,costoloni:0xf0c83c})});
}

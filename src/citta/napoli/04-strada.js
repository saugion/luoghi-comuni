import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, PIETRA, FERRO, VETRO} from '../../motore/30-strada.js';
import {finestre, gerani, corpo, madonnella, difronte} from '../arredo.js';

// Naples' street: washing strung from house to house, blue banners, water tanks on the roofs, shrines and lava paving.

const TINTE=[[1,1,1],[1.14,.92,.8],[.93,1,1.08],[1.16,1.08,.88],[1.04,.84,.84],[1.1,1.02,.72]];
const INTONACI=[[.55,.07,.05],[.76,.48,.07],[.72,.25,.2],[.78,.62,.3],[.56,.16,.06]];
const PANNI=[[.85,.85,.88],[.04,.22,.75],[.75,.05,.06],[.85,.6,.05],[.05,.45,.35],[.85,.85,.88],[.8,.3,.45]];
const AZZURRO=[.03,.32,.82],BIANCO=[.85,.85,.88],CISTERNA=[.16,.28,.42],TENDE=[[.04,.2,.55],[.55,.06,.05],[.1,.3,.14]];
const INSEGNE=['PIZZERIA','FRIGGITORIA','SFOGLIATELLE','CAFFÈ','TABACCHI','LOTTO','PESCHERIA','PRESEPI'];
const FONDI=['#8a1410','#8a4a08','#5a2a10','#3a1c10','#14285c','#12482a','#0c4a6a','#4a1830'];

// washing on a line from this house to the one across: the sheets face whoever walks down the street
function stesi(box,{h,alto},largo){const v=Math.min(alto-.15,1.85+((h>>>4)%3)*.4);
  box(.497,.505,v,v+.012,0,largo,FERRO);
  for(let d=.1,i=0;d<largo-.25;i++){const q=hsh(h+i,7)>>>5,w=.17+(q%3)*.06;box(.49,.512,v-.24-(q%4)*.08,v,d,d+w,PANNI[q%PANNI.length]);d+=w+.05}}

// a long blue banner for the football team, with its white number
function striscione(box){box(.22,.78,1.55,2.75,0,.19,AZZURRO);box(.18,.82,2.75,2.79,.1,.22,FERRO);
  for(const [u0,u1,v0,v1]of[[.33,.39,1.9,2.45],[.47,.53,1.9,2.45],[.61,.67,1.9,2.45],[.47,.67,2.39,2.45],[.47,.67,1.9,1.96]])box(u0,u1,v0,v1,.19,.2,BIANCO)}   // the 10

// the flat roof: a water tank, an aerial, a low parapet room
function tetto(box,{cella,n,h,alto}){const t=alto+.24;
  if(n%4===1){box(0,1,t,t+.6,-.6,-.2,INTONACI[(n>>>2)%INTONACI.length]);box(.3,.66,t+.12,t+.45,-.22,-.19,VETRO);box(0,1,t+.6,t+.65,-.62,-.16,PIETRA)}
  if(h%5===0){box(.2,.52,t+(n%4===1?.65:.08),t+(n%4===1?1:.43),-.55,-.28,CISTERNA)}
  if(h%3===0){box(.72,.735,t,t+.75,-.3,-.285,FERRO);for(const v of[.55,.68])box(.64,.82,t+v,t+v+.012,-.3,-.285,FERRO)}}

function arreda(box,palo,f,insegna,pittura){const {cella,n,h,alto}=f;
  corpo(box,f,INTONACI[n%INTONACI.length]);
  tetto(box,f);
  const fiorita=n%9===4;
  if(fiorita){if(cella===1)pittura(f,'buganvillea',-.6,1.6,Math.max(1.3,alto-2.4),alto+.3,.19)}
  else if(n%9===7&&cella===1)striscione(box);
  else finestre(alto,w=>{const z=(h>>>((w.piano*2+w.i)*3+w.j*2))%11;
    if(z===0)gerani(box,pittura,f,w,!((h>>>w.j)%4));
    else if(z===1)box(w.u-.02,w.b+.02,w.cima-.08,w.cima+.02,.03,.13,TENDE[n%TENDE.length])});
  const largo=difronte(f);if(largo&&h%3===0)stesi(box,f,largo);
  if(h%13===4)madonnella(box);
  if(cella===1&&n%3!==2){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,n%INSEGNE.length)}}

// basoli: big blocks of dark lava laid on the diagonal
function basoli(){return texOf(64,64,g=>{for(let y=0;y<64;y++)for(let x=0;x<64;x++){const b=(x-y+64)/16,j=Math.floor(b)%4,a=(x+y)/32+(j&1)/2,i=Math.floor(a)%4,fa=a%1,fb=b%1,
      giunto=fa<.035||fb<.07,v=(hsh(i,j)>>>5)%26-13;
    g.fillStyle=giunto?'#34323a':hex(fa<.07||fb<.14?'#66646e':'#58565f',v);g.fillRect(x,y,1,1)}
  speck(g,0,0,64,64,420,['#0003','#fff1'])})}

// run once, in the order listed in main.js
export function avvia(){
  installa('na',{muri:'nrke',piani:[3,4,5,4,3,4],tinte:TINTE,pavimento:basoli,insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

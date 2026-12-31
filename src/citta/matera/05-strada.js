import {installa, FERRO, PIETRA, VETRO, COTTO, LEGNO, FOGLIE} from '../../motore/30-strada.js';
import {texOf, hex, speck, rnd} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {lanterna, coppi} from '../arredo.js';

// Matera's street: low houses of tufa in the colours of the rock, outside stairs, a few small iron balconies, clay pots,
// and big pale slabs underfoot. Everything stays on the wall, because the street climbs.

const TINTE=[[1.1,1.02,.86],[1.02,.94,.8],[1.18,1.1,.94],[.94,.88,.76],[1.12,1.06,.98],[1.06,.96,.78]];
const TUFO=[.62,.45,.22],CHIARO=[.8,.66,.42];
const INSEGNE=['CUCÙ','PANE','OSTERIA','CASA GROTTA','B&B NEI SASSI','CRUSCHI','SET CHIUSO','CANTINA'];
const FONDI=['#4a2a10','#3a1a14','#1a2a3a','#2a3418'];

const lastroni=()=>texOf(64,64,g=>{g.fillStyle='#8c7a58';g.fillRect(0,0,64,64);const righe=[[0,[0,26,64]],[21,[0,40,64]],[43,[0,14,48,64]]];
  for(const [y,tagli]of righe)for(let i=0;i<tagli.length-1;i++){g.fillStyle=hex('#cbb992',(rnd()*26-13)|0);g.fillRect(tagli[i]+.7,y+.7,tagli[i+1]-tagli[i]-1.4,(y===43?21:y===21?22:21)-1.4)}speck(g,0,0,64,64,900,['#4a3a1a33','#fff4d033','#0001'])});

function arreda(box,palo,f,insegna){const {cella,n,h,alto,portico}=f;
  if(cella===0)box(0,.05,0,alto,0,.025,CHIARO);
  // the flat roof: a coping of tiles on some houses
  if(h%3===0)coppi(box,alto-.02,.14);else box(0,1,alto-.03,alto+.05,0,.05,CHIARO);
  // the outside stair of the old vicinati, a flight of steps against the wall
  if(!portico&&cella===2&&h%5===1)for(let i=0;i<5;i++)box(.1+i*.16,.26+i*.16,0,.09+i*.09,0,.11,TUFO);
  // a pot of green by a door
  if(!portico&&h%4===2){box(.06,.19,0,.13,0,.13,COTTO);box(.04,.21,.13,.25,.01,.15,FOGLIE)}
  if(h%7===3)lanterna(box);
  // a little arched niche with its lamp
  if(h%9===4){box(.4,.6,1.02,1.2,0,.015,VETRO);box(.37,.63,1.2,1.25,0,.05,PIETRA)}
  if(cella===1&&n%3!==1){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,(h>>>5)%INSEGNE.length)}
  if(!portico&&cella===1&&h%24===5){box(.12,.88,.94,1,0,.12,LEGNO)}}

// run once, in the order listed in main.js
export function avvia(){
  installa('mt',{muri:'abcd',piani:[2,2,2,2,2,2],tinte:TINTE,pavimento:lastroni,insegne:INSEGNE,fondi:FONDI,targa:['#8a6a34','#f0e0b8','Georgia,serif'],quota:1.22,arreda});
}

import * as THREE from '../../../three/three.module.min.js';
import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, PIETRA, FERRO, LEGNO, COTTO, VETRO, LUCE} from '../../motore/30-strada.js';
import {finestre, gerani, corpo, lanterna, difronte, LARGA, LATI} from '../arredo.js';

// Turin's street, quarter by quarter: baroque stone and gold café signs, awnings at Porta Palazzo, Liberty flowers,
// Fiat brick to the south-west. The black magic lives round Piazza Statuto and nowhere else.

const TINTE=[[1.16,1.14,1.02],[1.18,1.02,.82],[1.02,1.06,1.12],[1.12,1.08,.94],[1.06,.9,.8],[1.2,1.18,1.12]];
const STUCCHI=[[.72,.5,.16],[.76,.64,.36],[.5,.24,.12],[.46,.44,.4]];
const BIANCO=[.78,.74,.62],MATTONE=[.34,.09,.05],ORO=[.85,.55,.08],VERDE=[.03,.16,.09],VIOLA=[.09,.02,.2];
const TENDE=[[.3,.02,.04],[.02,.14,.08],[.04,.06,.24],[.55,.34,.04]],MERCATO=[[.7,.08,.04],[.06,.35,.1],[.04,.2,.55]];
// the signs: everyday Turin first, then the two only Piazza Statuto has
const INSEGNE=['CAFFÈ TORINO','CIOCCOLATERIA','PASTICCERIA','LIBRERIA','VERMOUTH','ANTIQUARIO','FARMACIA','GRISSINI','OFFICINA','MERCATO','ESOTERICA','TAROCCHI'];
const FONDI=['#5a1020','#4a2810','#12482a','#14285c','#1a4030','#3a2412','#0c5a3a','#6a5008','#2a3440','#8a2410','#241038','#341048'];
const quartiere=(x,y)=>x<=9&&y<=19?'statuto':y<=7&&x>=15&&x<=32?'mercato':y>=30&&x<=22?'fiat':y>=25&&x>=40?'liberty':'centro';

// a shop awning over the ground floor
function tenda(box,t){for(let k=0;k<4;k++)box(.08,.92,.9-k*.035,.935-k*.035,.01+k*.06,.075+k*.06,k%2?t.map(q=>q*.8):t)}

// the white window surrounds of the baroque palazzi, with their little pediments
function cornici(box,alto){finestre(alto,({u,basso,cima,i})=>{box(u-.02,u+LARGA+.02,basso-.035,basso,0,.03,BIANCO);box(u-.03,u+LARGA+.03,cima,cima+.025,0,.035,BIANCO);
  if(i)box(u+.04,u+LARGA-.04,cima+.025,cima+.055,0,.03,BIANCO)})}

// Liberty: green iron stems curling up between the windows, ending in a golden flower
function liberty(box,alto){for(let k=0,v=1.05;v<alto-.1;k++,v+=.11){const u=.485+Math.sin(k*.9)*.05;box(u,u+.025,v,v+.12,0,.02,VERDE);if(k%4===2)box(u-.05,u+.07,v+.03,v+.06,0,.025,VERDE)}
  box(.44,.56,alto-.12,alto-.04,0,.035,ORO);box(.475,.525,alto-.16,alto,0,.04,ORO)}

// the Fiat quarter: brick, big factory windows, a saw-tooth roof and now and then a chimney
function officina(box,{alto,h,n}){box(0,1,alto-.02,alto+.1,-.6,.03,MATTONE);
  for(let k=0;k<5;k++)box(.06+k*.02,.5,alto+.1+k*.055,alto+.155+k*.055,-.45,-.03,k<4?MATTONE:VETRO);
  for(let v=1.05;v<alto-.35;v+=.62){box(.14,.86,v,v+.42,0,.012,VETRO);for(let u=.14;u<=.86;u+=.18)box(u-.008,u+.008,v,v+.42,.012,.02,BIANCO);box(.14,.86,v+.2,v+.215,.012,.02,BIANCO);box(.11,.89,v+.42,v+.47,0,.03,MATTONE)}
  if(h%11===0){box(.4,.6,alto,alto+1.7,-.4,-.2,MATTONE);box(.38,.62,alto+1.45,alto+1.55,-.42,-.18,BIANCO)}
  if(n%2)box(0,.06,0,alto,0,.04,MATTONE)}

// the dark corner: violet drapes, a pentacle, black candles on a high shelf
function occulto(box,{h}){tenda(box,VIOLA);
  if(h%3===0){box(.4,.6,1.62,1.95,0,.02,VIOLA);for(const [u,v,l,a]of[[.43,1.83,.14,.015],[.45,1.7,.015,.2],[.535,1.7,.015,.2],[.45,1.75,.1,.015],[.49,1.74,.02,.19]])box(u,u+l,v,v+a,.02,.03,ORO)}
  else{box(.3,.7,1.55,1.575,0,.09,FERRO);for(const [i,u]of[.34,.44,.54,.63].entries()){box(u,u+.025,1.575,1.66+(i%2)*.04,.04,.065,VIOLA);box(u+.006,u+.019,1.66+(i%2)*.04,1.69+(i%2)*.04,.045,.06,LUCE)}}}

function arreda(box,palo,f,insegna,pittura){const {x,y,cella,n,h,alto,portico}=f,q=quartiere(x,y);
  corpo(box,f,q==='fiat'?MATTONE:STUCCHI[n%STUCCHI.length]);
  if(q==='fiat')officina(box,f);
  else{box(0,1,alto-.1,alto-.04,0,.06,BIANCO);box(0,1,alto-.04,alto+.03,-.3,.13,PIETRA);box(0,1,.99,1.04,0,.03,BIANCO);
    if(q==='liberty'&&cella===1)liberty(box,alto);else cornici(box,alto);
    finestre(alto,w=>{if((h>>>((w.piano*2+w.i)*3+w.j*2))%13===0)gerani(box,pittura,f,w,!((h>>>w.j)%3))})}
  if(q==='statuto')occulto(box,f);
  else if(q==='mercato'){tenda(box,MERCATO[x%3]);if(h%2)for(const [i,u]of[.2,.42,.64].entries()){box(u,u+.16,.6,.66,0,.12,LEGNO);box(u+.02,u+.14,.66,.71,.02,.1,MERCATO[(i+h)%3])}}
  else if(q!=='fiat'&&!portico&&h%3===0)tenda(box,TENDE[n%TENDE.length]);
  if(portico&&h%2)lanterna(box);
  const largo=difronte(f);
  // at Porta Palazzo, strings of market flags from stall to stall
  if(q==='mercato'&&largo&&x%3===0){box(.497,.505,1.82,1.832,0,largo,FERRO);for(let d=.15,i=0;d<largo-.15;d+=.2,i++)box(.49,.51,1.7,1.82,d,d+.12,MERCATO[i%3])}
  if(cella===1&&(portico||n%3===0||q==='statuto')){box(.49,.51,1.465,1.48,0,.45,FERRO);
    insegna(f,q==='statuto'?10+n%2:q==='mercato'?9:q==='fiat'?8:n%8)}}

// the Alps at the western end of the long straight streets, with the Monviso, pointed and taller than the rest
function alpi(){const g=new THREE.Group(),roccia=new THREE.MeshLambertMaterial({color:0x6c86b4,fog:false,flatShading:true}),neve=new THREE.MeshLambertMaterial({color:0xfbfdff,emissive:0x50586a,fog:false,flatShading:true});
  for(const [z,alto,largo]of[[-8,17,9],[1,23,10],[9,21,8],[15,30,9],[24,20,10],[33,25,9],[42,18,10],[51,21,9]])
    for(const [m,h,r,y]of[[roccia,alto,largo,alto/2],[neve,alto*.42,largo*.43,alto*.8]]){const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,7),m);c.scale.x=.4;c.position.set(-16,y,z);g.add(c)}
  return g}

// porphyry cubes in fans, crossed by the two smooth granite strips that once carried the cart wheels
function porfido(){return texOf(64,64,g=>{g.fillStyle='#5a5258';g.fillRect(0,0,64,64);
  for(let y=0;y<64;y+=5.33)for(let x=0;x<64;x+=5.33){const i=x/5.33|0,j=y/5.33|0,v=(hsh(i,j)>>>4)%30-15,o=-4*Math.abs(Math.sin(Math.PI*x/32));
    g.fillStyle=hex(['#8a7478','#7d767c','#937c76'][hsh(i+3,j)>>>3&1],v);g.fillRect(x+.4,((y+o+64)%64)+.4,4.6,4.6)}
  for(const x of[0,32]){g.fillStyle='#b4b0ac';g.fillRect(x,0,11,64);g.fillStyle='#ffffff20';g.fillRect(x+1,0,2,64);g.fillStyle='#00000030';g.fillRect(x+10,0,1,64);g.fillRect(x,21,11,1);g.fillRect(x,53,11,1)}
  speck(g,0,0,64,64,350,['#0002','#fff2'])})}

// run once, in the order listed in main.js
export function avvia(){
  installa('to',{muri:'abcd',piani:[3,3,2,4,3,2],tinte:TINTE,pavimento:porfido,insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda,sfondo:alpi});
}

import * as THREE from '../../../three/three.module.min.js';
import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {installa, PIETRA, FERRO, LEGNO, COTTO, VETRO, LUCE} from '../../motore/30-strada.js';

// Roma's street: sampietrini laid in arches, buildings of different heights with attics, loggias and terraces,
// ivy and bougainvillea down the walls, shrines, wall lanterns and the dome of San Pietro at the end of the view.
// Nothing stands on the ground.

const TINTE=[[1,1,1],[1.12,.98,.76],[.9,.74,.68],[1.18,1.12,.94],[1.02,.82,.6],[.86,.88,.92]];
const INTONACI=[[.58,.24,.07],[.68,.43,.13],[.74,.6,.36],[.46,.11,.06],[.62,.32,.13]];
const TENDE=[[.55,.05,.04],[.06,.2,.12],[.66,.5,.26]];
const PANNI=[[.8,.8,.82],[.1,.22,.5],[.6,.06,.08],[.7,.5,.08]];
const EDERA=[[.05,.17,.04],[.09,.25,.05],[.03,.11,.03]];
const CIELO=[.04,.09,.3];
const INSEGNE=['TRATTORIA','TABACCHI','FORNO','GELATERIA','ENOTECA','ALIMENTARI','PIZZA AL TAGLIO','BARBIERE'];
const FONDI=['#5a1410','#14285c','#4a2c12','#6a2440','#34141c','#12382a','#7a2a08','#1c2448'];
const PIANI=[2,3,4,3,5,4],LATI=[10/64,40/64],LARGA=14/64;            // floors of a building, window sides
const DAVANZALI=[1.08,1.48];                                        // window sills of the first floor; the others are one unit higher

// a row of roof tiles sticking out, at height v and depth d
function coppi(box,v,d){box(0,1,v,v+.045,-.5,d-.03,COTTO);for(let i=0;i<8;i++)box(i/8+.02,i/8+.1,v+.02,v+.075,-.2,d,COTTO)}

// what stands above the parapet: a house keeps the same kind of roof along its whole front
function tetto(box,f,muro,pittura){
  const {cella,n,h,alto}=f,tipo=n%5,TETTO=alto+.24;     // the top of the parapet
  if(tipo===1){                                                     // an attic floor, set back
    box(0,1,TETTO,TETTO+.55,-.6,-.2,muro);
    for(const u of[.2,.62]){box(u-.02,u+.2,TETTO+.1,TETTO+.4,-.22,-.185,PIETRA);box(u,u+.18,TETTO+.12,TETTO+.38,-.2,-.175,h&1?VETRO:LUCE)}
    coppi(box,TETTO+.55,-.08)}
  else if(tipo===2){                                                // an altana: a loggia with its own little roof
    if(cella===1){for(const u of[.06,.47,.88])box(u,u+.06,TETTO,TETTO+.7,-.3,-.22,muro);
      box(.02,.98,TETTO+.7,TETTO+.78,-.55,-.18,PIETRA);coppi(box,TETTO+.78,-.1);box(.06,.94,TETTO+.22,TETTO+.25,-.23,-.21,FERRO)}}
  else if(tipo===3){                                                // a terrace with plants and a pergola
    for(const [i,u]of[.08,.38,.7].entries())if((h>>>i)&1){box(u,u+.16,TETTO,TETTO+.11,-.1,.02,COTTO);
      pittura(f,(h>>>(i+3))&1?'geranio':'rosa',u-.09,u+.25,TETTO+.09,TETTO+.3,.025)}
    if(cella===1){for(const u of[.05,.9])box(u,u+.04,TETTO,TETTO+.62,-.5,-.46,LEGNO);for(let i=0;i<5;i++)box(i*.2+.02,i*.2+.08,TETTO+.62,TETTO+.66,-.56,-.12,LEGNO)}
    for(let i=0;i<9;i++){const q=hsh(h+i,n)>>>5,u=i/9,giu=(q%7)*.11;if(giu)box(u,u+.1,TETTO-.04-giu,TETTO,.03,.05+(q&1)*.02,EDERA[q%3])}}   // ivy over the edge
  else if(tipo===4){                                                // one more floor, under coppi
    box(0,1,TETTO,TETTO+.8,-.5,-.04,muro);
    for(const u of[.18,.64]){box(u-.02,u+.2,TETTO+.14,TETTO+.56,-.06,-.02,PIETRA);box(u,u+.18,TETTO+.16,TETTO+.54,-.04,-.01,VETRO);
      for(const s of[u-.1,u+.2])box(s,s+.08,TETTO+.16,TETTO+.54,-.04,-.015,[.07,.19,.1])}
    coppi(box,TETTO+.8,.12)}
  if(h%9===0)box(.42,.54,TETTO,TETTO+(tipo===1||tipo===4?1.1:.34),-.5,-.38,COTTO)}   // chimney

// a street shrine: the Madonnella, with its little lamp, between the two windows
function madonnella(box){
  box(.41,.59,1.66,2,0,.045,PIETRA);box(.39,.61,2,2.04,0,.08,PIETRA);box(.45,.55,2.04,2.07,0,.06,PIETRA);
  box(.44,.56,1.7,1.96,.04,.055,CIELO);box(.475,.525,1.72,1.86,.055,.065,[.55,.06,.08]);box(.482,.518,1.86,1.92,.055,.07,[.7,.45,.3]);
  box(.46,.54,1.62,1.66,0,.07,PIETRA);box(.485,.515,1.6,1.66,.07,.1,LUCE)}

// a lantern on an iron arm, high up on the wall as in the centre of Rome: nobody can bump into it
function lanterna(box){
  box(.485,.515,1.5,1.72,0,.015,FERRO);box(.494,.506,1.66,1.68,0,.2,FERRO);box(.492,.508,1.62,1.66,.17,.19,FERRO);
  box(.45,.55,1.59,1.62,.13,.23,FERRO);box(.46,.54,1.46,1.59,.14,.22,LUCE);box(.475,.525,1.43,1.46,.155,.205,FERRO)}

// one front: its roof, its windows and what hangs on the wall
function arreda(box,palo,f,insegna,pittura){const {cella,n,h,alto}=f,muro=INTONACI[n%INTONACI.length],
    rampicante=[null,'edera',null,null,'buganvillea',null,null][n%7];
  tetto(box,f,muro,pittura);
  if(alto>2)box(0,1,2,alto-.01,-.8,-.004,muro);                     // the flank that shows above a lower neighbour
  if(cella===0)box(0,.035,0,alto+.24,0,.05,muro);                   // the joint between two buildings
  // a climber takes over the whole front; otherwise flowers, sun curtains and washing at the windows
  if(rampicante){if(cella===1)pittura(f,rampicante,-.75,1.75,Math.max(1.25,alto-2.6),alto+.3,.19)}
  else for(let piano=0;piano<alto-1;piano++)for(const [i,sill]of DAVANZALI.entries())for(const [j,u]of LATI.entries()){
    const z=(h>>>((piano*2+i)*3+j*2))%11,b=u+LARGA,basso=sill+piano,cima=basso+.31;
    if(z===0){box(u,b,basso-.06,basso,.04,.17,COTTO);pittura(f,(h>>>j)%5?'geranio':'rosa',u-.065,b+.065,basso-.025,basso+.19,.178)}
    else if(z===1){const t=TENDE[n%TENDE.length];box(u-.02,b+.02,cima-.08,cima+.02,.03,.12,t)}
    else if(z===2&&piano===0&&i===0){box(u-.05,b+.05,basso-.03,basso-.022,.17,.18,FERRO);for(let k=0;k<3;k++){const s=u-.03+k*.1;box(s,s+.08,basso-.2-(k&1)*.06,basso-.03,.17,.182,PANNI[(k+h)%PANNI.length])}}}
  if(h%13===4)madonnella(box);
  else if(h%6===2)lanterna(box);
  // shop signs that stick out from the wall
  if(cella===1&&n%3!==2){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,n%INSEGNE.length)}}

// San Pietro beyond the roofs, at the northern end of the long street of Trastevere
function cupolone(){const g=new THREE.Group();g.position.set(3.5,0,-7);g.scale.setScalar(1.45);
  const tinta=c=>new THREE.MeshLambertMaterial({color:c,fog:false}),pietra=tinta(0xe6c9a4),ombra=tinta(0x9c8270),piombo=tinta(0x8fa3b4),oro=tinta(0xffc860);
  const metti=(geo,m,y,x=0,z=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o},
    cil=(r,h,m,y,x,z,lati=32)=>metti(new THREE.CylinderGeometry(r,r,h,lati),m,y,x,z);
  metti(new THREE.BoxGeometry(12,7,6),pietra,3.5);metti(new THREE.BoxGeometry(12.6,.4,6.4),ombra,7.2);
  cil(4,3.4,pietra,9.1);for(let i=0;i<20;i++){const a=i/20*Math.PI*2;cil(.22,3,i%2?pietra:ombra,9,Math.cos(a)*4.25,Math.sin(a)*4.25,8)}
  cil(4.55,.45,pietra,11);cil(4,.9,pietra,11.65);
  const profilo=[...Array(13)].map((_,i)=>{const t=i/12*1.38;return new THREE.Vector2(4*Math.cos(t),12.1+5.6*Math.sin(t))});
  metti(new THREE.LatheGeometry(profilo,32),piombo,0);
  for(let i=0;i<16;i++){const o=metti(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(profilo.map(p=>new THREE.Vector3(p.x+.04,p.y,0))),12,.09,4),pietra,0);o.rotation.y=i/16*Math.PI*2}
  cil(.95,.3,pietra,17.6);cil(.65,1.6,pietra,18.5,0,0,12);metti(new THREE.ConeGeometry(.8,1.3,12),piombo,19.9);
  metti(new THREE.SphereGeometry(.34,12,8),oro,20.8);metti(new THREE.BoxGeometry(.1,.9,.1),oro,21.5);metti(new THREE.BoxGeometry(.5,.1,.1),oro,21.6);
  return g}

// sampietrini: small dark basalt cubes in sandy joints, laid in two arches for every cell of street
function sampietrini(){const N=14,L=64/N;return texOf(64,64,g=>{g.fillStyle='#3b342e';g.fillRect(0,0,64,64);
  for(let x=0;x<N;x++){const arco=-7*Math.abs(Math.sin(Math.PI*(x+.5)*L/32));
    for(let r=0;r<=N+2;r++){const v=(hsh(x,r%N)>>>4)%30-15,px=x*L+.45,py=r*L+arco+.45;
      g.fillStyle=hex('#66605c',v);g.beginPath();g.roundRect(px,py,L-.9,L-.9,1.1);g.fill();g.fillStyle='#ffffff18';g.fillRect(px+.8,py+.5,L-2.6,.9)}}
  speck(g,0,0,64,64,260,['#0002','#fff1'])})}

// run once, in the order listed in main.js
export function avvia(){
  CITIES.rm.piani=(x,y)=>PIANI[(hsh(x/3|0,y/3|0)>>>9)%PIANI.length];
  installa('rm',{muri:'abcd',tinte:TINTE,pavimento:sampietrini,insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda,sfondo:cupolone});
}

import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {canvasOf} from './01-opzioni.js';
import {SP} from './02-grafica-2d.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';
import {box, cyl, sph, bake} from './06-render-base.js';
import {std} from './07-nemici-3d.js';
import {glowS} from '../citta/venezia/02-3d.js';

// ================= the full-health dish of the cities that had none: two on the streets, item kind 'sp' =================
// name and message, then what is on the plate: the food colour, the sauce on top and the little bits
const PIATTI={
  bo:{n:'Lasagne',msg:'Lasagne della nonna: salute piena!',base:0xf0c860,top:0xc8361c,bit:0x2a8a2a,forma:'teglia'},
  na:{n:'Parmigiana',msg:'Parmigiana di melanzane: salute piena!',base:0x5a1a40,top:0xd8301a,bit:0x2a9a2a,forma:'teglia'},
  mi:{n:'Ossobuco',msg:'Ossobuco con la gremolada: salute piena!',base:0x8a4a24,top:0xf4e4c0,bit:0x2a8a2a,forma:'osso'},
  rm:{n:'Coda alla vaccinara',msg:'Coda alla vaccinara: salute piena!',base:0x6a2414,top:0xb02a14,bit:0x8ac040,forma:'coda'},
  pa:{n:'Pasta con le sarde',msg:'Pasta con le sarde: salute piena!',base:0xf0c850,top:0x8a9aa8,bit:0x2a1408,forma:'spaghetti'},
  ve:{n:'Baccalà mantecato',msg:'Baccalà mantecato sulla polenta: salute piena!',base:0xf0c030,top:0xfff8ec,bit:0x2a8a2a,forma:'mantecato'},
  ca:{n:'Malloreddus',msg:'Malloreddus alla campidanese: salute piena!',base:0xf0b840,top:0xc8301a,bit:0xf4ead0,forma:'gnocchetti'}};

const food=c=>std(c,.55,0,{emissive:c,emissiveIntensity:.22});

function mkPiatto({base,top,bit,forma}){const g=new THREE.Group();
  g.add(cyl(.25,.21,.03,std(0xf6f4ee,.25),0,.015,0,28));
  if(forma==='teglia'){   // layers one on the other, sauce showing at the sides
    for(let i=0;i<4;i++)g.add(box(.26,.028,.2,food(i%2?top:base),0,.045+i*.028,0));g.add(box(.25,.012,.19,food(top),0,.156,0))}
  else if(forma==='osso'){g.add(cyl(.15,.16,.08,food(base),0,.07,0,20),cyl(.05,.05,.085,food(top),0,.072,0,14),cyl(.022,.022,.09,std(0x6a2a10,.5),0,.074,0,10))}
  else if(forma==='coda'){   // round cuts of the tail, the bone in the middle, in their sauce
    g.add(cyl(.18,.18,.012,food(top),0,.036,0,28));for(const [x,y,z,r]of[[-.08,.07,-.03,.065],[.08,.07,-.02,.06],[0,.07,.08,.062],[0,.13,0,.055]])g.add(cyl(r,r*1.05,.06,food(base),x,y,z,14),cyl(.02,.02,.064,std(0xf4ead8,.5),x,y+.002,z,10))}
  else if(forma==='spaghetti'){   // a nest of long pasta with the sardines on top
    for(let i=0;i<16;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.04+(i%5)*.022,.011,6,28),food(base));t.rotation.set(-Math.PI/2+(i%3-1)*.22,(i%4-1.5)*.14,0);t.position.set((i%3-1)*.025,.045+i*.006,((i*7)%5-2)*.015);g.add(t)}
    for(const [x,z,r]of[[-.05,-.02,.5],[.06,.05,-.4]]){const f=sph(.035,std(top,.3,.6),x,.16,z);f.scale.set(2,.45,.7);f.rotation.y=r;g.add(f)}}
  else if(forma==='mantecato'){   // the white cream on two slices of yellow polenta
    for(const x of[-.085,.085])g.add(box(.14,.045,.2,food(base),x,.053,0));const m=sph(.11,food(top),0,.085,0);m.scale.set(1.15,.75,1);g.add(m)}
  else{for(let i=0;i<30;i++){const a=i*2.4,d=.02+(i%8)*.018,n=sph(.026,food(i%4?base:top),Math.cos(a)*d,.05+(1-d/.16)*.09,Math.sin(a)*d);n.scale.set(1.9,.8,.9);n.rotation.y=i*1.3;g.add(n)}}
  for(let i=0;i<9;i++){const a=i*1.9,d=.03+(i%4)*.028;g.add(box(.018,.01,.018,food(bit),Math.cos(a)*d,forma==='teglia'?.168:forma==='osso'?.118:.17-d*.3,Math.sin(a)*d))}
  return bake(g)}

// the little picture on the start page
function icona({base,top,bit}){const hex=c=>'#'+c.toString(16).padStart(6,'0');return canvasOf(64,64,g=>{const E=(c,x,y,a,b)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
  E('#cfd0d8',32,44,29,15);E('#fbfbf6',32,41,29,15);E(hex(base),32,35,20,13);E(hex(top),32,30,15,8);for(const [x,y]of[[24,29],[33,25],[40,32],[30,34]])E(hex(bit),x,y,2.6,2)})}

// run once, in the order listed in main.js
export function avvia(){
for(const [id,p]of Object.entries(PIATTI)){SP['sp_'+id]={can:[icona(p)]};CITIES[id].txt.full=p.msg;CITIES[id].fullDish=['sp_'+id,p.n+' (tutta la vita)']}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(it.k!=='sp')return mi(it);it.m=mkPiatto(PIATTI[stato.C.id]);it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(0xffa030,.9);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
}

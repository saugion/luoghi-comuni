import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {P, cell, snd, noise, boom, addTrauma} from '../../motore/04-stato-audio-input.js';
import {box, cyl, sph, bake} from '../../motore/06-render-base.js';
import {std} from '../../motore/07-nemici-3d.js';
import {talk, frase} from '../../motore/03-voci.js';
import {glowS} from '../venezia/02-3d.js';
import {strada} from '../../speciali/speciali.js';
import {GRIDA} from './02-3d.js';

// ================= u camiuzzu i focu: the fire camel of the Tri da Cruci =================
// A wooden camel full of fireworks, carried dancing by a man inside it. Every so often it comes down the lane
// towards you to the beat of the drums; touch it and you burn. Shots do nothing to it: get out of its way.
const PASSO=1.7,OLTRE=2.5,BRUCIA=8,VICINO=.7;
let camel=null,attesa=12,mesh=null;

function crea(){const g=new THREE.Group(),manto=std(0xc88c48,.8,0,{emissive:0x3a2008,emissiveIntensity:.5}),legno=std(0x6a4420,.85),carta=std(0xd8302a,.6,0,{emissive:0x701008,emissiveIntensity:.6}),oro=std(0xf0c030,.4,.5,{emissive:0x604000,emissiveIntensity:.6}),nero=std(0x14100c,.8),pelle=std(0xd8986a,.7),calzoni=std(0x2a2a40,.85);
  const corpo=sph(.34,manto,0,.82,0);corpo.scale.set(1.25,.75,.8);const gobba=sph(.18,manto,-.06,1.08,0);gobba.scale.set(1,1.1,.9);
  const collo=cyl(.07,.11,.55,manto,.44,1.14,0,10);collo.rotation.z=-.55;const testa=sph(.13,manto,.64,1.4,0);testa.scale.set(1.35,.9,.85);
  g.add(corpo,gobba,collo,testa,box(.16,.08,.13,manto,.8,1.36,0),box(.5,.06,.6,carta,-.04,.86,0),box(.52,.02,.62,oro,-.04,.9,0),cyl(.02,.04,.3,legno,-.45,.82,0,8));
  for(const z of[-.06,.06])g.add(sph(.03,nero,.72,1.45,z),box(.04,.11,.03,manto,.58,1.53,z));
  // the man inside: only his legs show
  for(const z of[-.1,.1])g.add(cyl(.055,.045,.55,calzoni,.02,.3,z,8),box(.16,.06,.09,nero,.06,.03,z));g.add(cyl(.11,.13,.2,pelle,0,.62,0,10));
  // the rockets tied all over it
  for(const [x,y,z]of[[-.3,1.06,.14],[-.3,1.06,-.14],[.16,1.08,.16],[.16,1.08,-.16],[-.06,1.3,0],[.52,1.36,0]])g.add(cyl(.028,.028,.2,carta,x,y,z,8),cyl(.001,.034,.07,oro,x,y+.13,z,8));
  const tutto=bake(g),w=new THREE.Group(),fiamme=[];w.add(tutto);
  for(const [x,y,z]of[[-.3,1.24,.14],[-.3,1.24,-.14],[.16,1.26,.16],[.16,1.26,-.16],[-.06,1.5,0],[.52,1.55,0],[-.55,.85,0]]){const f=glowS(0xffa020,.55);f.position.set(x,y,z);w.add(f);fiamme.push(f)}
  w.userData={fiamme};return w}

export function avviaCammello(){camel=null;mesh=null;attesa=10}

// from a street a good way off, with a way on foot to where you are
function parte(){
  const celle=[];for(let y=1;y<stato.MH-1;y++)for(let x=1;x<stato.MW-1;x++){const d=Math.hypot(x+.5-P.x,y+.5-P.y);if(d>6&&d<10&&'.q='.includes(cell(x+.5,y+.5)))celle.push([x+.5,y+.5])}
  for(let n=0;n<8&&celle.length;n++){const [x,y]=celle.splice(Math.random()*celle.length|0,1)[0],via=strada(x,y,P.x,P.y);
    if(via&&via.length<16){camel={x,y,via,dir:Math.atan2(via[0]?.[1]-y||0,via[0]?.[0]-x||1),resto:OLTRE,t:0,colpo:0,tamburo:0};
      const q=frase(GRIDA.u);talk(q);stato.say('«'+q+'»',2);return}}}

export function muoviCammello(dt){
  if(!camel){if((attesa-=dt)<=0){attesa=2;parte()}return}
  const c=camel;c.t+=dt;c.colpo-=dt;
  // the drums
  if((c.tamburo-=dt)<=0){c.tamburo=.22;const vol=Math.max(0,1-Math.hypot(c.x-P.x,c.y-P.y)/14);snd(90,.12,'sine',.25*vol,-30);noise(.04,.12*vol,1800,500)}
  if(c.via.length){const [tx,ty]=c.via[0],dx=tx-c.x,dy=ty-c.y,d=Math.hypot(dx,dy),v=PASSO*dt;
    if(d>.01){const giro=Math.atan2(dy,dx)-c.dir;c.dir+=Math.atan2(Math.sin(giro),Math.cos(giro))*Math.min(1,dt*8)}
    if(d<=v){c.x=tx;c.y=ty;c.via.shift()}else{c.x+=dx/d*v;c.y+=dy/d*v}}
  else c.resto-=dt;
  for(let i=0;i<2;i++)if(Math.random()<dt*25){const a=Math.random()*6.28;stato.parts.push({x:c.x+Math.cos(a)*.3,y:c.y+Math.sin(a)*.3,z:1+Math.random()*.4,vx:Math.cos(a)*1.6,vy:Math.sin(a)*1.6,vz:1+Math.random()*1.5,life:.6,col:Math.random()<.5?0xff20c0ff:0xff1050ff,g:2.5})}
  if(c.colpo<=0&&!(P.jz>.3)&&Math.hypot(c.x-P.x,c.y-P.y)<VICINO){c.colpo=1.6;boom(true);addTrauma(.3);stato.hurtP(BRUCIA,c.x,c.y,.6);stato.say('Ti sei scottato! Levati di mezzo',1.6)}
  // the last rockets, and it is over
  if(c.resto<=0){noise(.6,.3,2500,200);for(let i=0;i<40;i++){const a=Math.random()*6.28,s=Math.random()*3;stato.parts.push({x:c.x,y:c.y,z:1.1,vx:Math.cos(a)*s,vy:Math.sin(a)*s,vz:Math.random()*3,life:.8,col:i%2?0xff20c0ff:0xffffffff,g:3})}camel=null;attesa=14+Math.random()*8}}

export function disegnaCammello(t){
  if(!camel){if(mesh)mesh.visible=false;return}
  if(!mesh||!mesh.parent){mesh=crea();mesh.scale.setScalar(.75);stato.ENTS.add(mesh)}
  // it dances: hopping, swaying and turning on itself
  mesh.visible=true;mesh.position.set(camel.x,Math.abs(Math.sin(t*9))*.09,camel.y);mesh.rotation.set(Math.sin(t*4.5)*.12,-camel.dir+Math.sin(t*3)*.45,0,'YXZ');
  mesh.userData.fiamme.forEach((f,i)=>f.scale.setScalar(.35+Math.abs(Math.sin(t*17+i*2))*.45))}

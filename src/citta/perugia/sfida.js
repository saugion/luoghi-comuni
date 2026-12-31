import {stato} from '../../stato.js';
import {P} from '../../motore/04-stato-audio-input.js';
import {glbStatic, box, cyl, bake, LBL} from '../../motore/06-render-base.js';
import {std} from '../../motore/07-nemici-3d.js';
import {talk, frase} from '../../motore/03-voci.js';
import * as THREE from '../../../three/three.module.min.js';

// ================= Perugia's daily challenge, Eurochocolate: stalls, crowds and melted chocolate on the paving =================
// Stalls and groups of tourists are solid but never close a street: each one leaves room beside it, and pushing for a
// moment always gets you through. The puddles of chocolate glue you to the ground unless you jump them.
const PASSA=.7;   // seconds of pushing that clear the way through a group
export const GOLOSI=['Permesso, sono in fila!','Il fondente è finito!','Assaggio, assaggio!','Non spingete!'];
let cose=[],pozze=[],qui,spinta=0,libero=0;

const open=(x,y)=>'.q'.includes(stato.map[y]?.[x]??'#');

function stand(i){const g=new THREE.Group(),legno=std(0x8a5a2a,.8),telo=std([0x6a3014,0xd8a830,0x8a1a3a][i%3],.7),crema=std(0xf4e8d0,.8),cacao=std(0x3a1a08,.4);
  g.add(box(.6,.34,.4,legno,0,.17,0),box(.66,.03,.46,crema,0,.355,0));for(const x of[-.14,0,.14])g.add(box(.1,.04,.2,cacao,x,.39,0));
  for(const x of[-.29,.29])g.add(cyl(.012,.012,.9,legno,x,.75,-.17,6));for(let k=0;k<5;k++)g.add(box(.14,.03,.56,k%2?crema:telo,-.28+k*.14,1.21,0));
  const nome=new THREE.Mesh(new THREE.PlaneGeometry(.56,.14),new THREE.MeshLambertMaterial({map:LBL('CIOCCOLATO',128,32,'#3a1a08','#f0c860',18),emissive:0x2a1c0c}));nome.position.set(0,.2,.205);g.add(nome);return g}

export function eurochocolate(caso,mescola,lontane){
  cose=[];pozze=[];qui=null;spinta=0;libero=0;
  const celle=mescola(lontane(4).slice(),caso),lontana=(x,y,lista,d)=>!lista.some(c=>Math.hypot(c.x-x,c.y-y)<d);
  // stalls hug a wall where the street is at least two cells wide
  for(const [x,y]of celle){
    if(cose.length>=30)break;
    for(const [dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){
      if(open(x+dx,y+dy)||!open(x,y)||!open(x-dx,y-dy))continue;
      const sx=x+.5+dx*.22,sy=y+.5+dy*.22;if(!lontana(sx,sy,cose,3))break;
      const m=stand(cose.length);m.position.set(sx,0,sy);m.rotation.y=Math.atan2(-dx,-dy);stato.ENTS.add(m);cose.push({x:sx,y:sy,r:.36});break}}
  // little crowds in the wider places
  let folle=0;
  for(const [x,y]of celle){
    if(folle>=12)break;
    if(!open(x,y)||![[1,0],[-1,0],[0,1],[0,-1]].every(([a,b])=>open(x+a,y+b))||!lontana(x+.5,y+.5,cose,3.5))continue;
    folle++;
    for(let i=0;i<3;i++){const t=glbStatic(i%2?'turista2':'turista');if(!t)break;
      const a=caso()*6.28,px=x+.5+Math.cos(i*2.1)*.34,py=y+.5+Math.sin(i*2.1)*.34;t.g.scale.setScalar(.68);t.g.position.set(px,0,py);t.g.rotation.y=a;stato.ENTS.add(t.g);cose.push({x:px,y:py,r:.26,gente:true})}}
  // the melted chocolate
  const marrone=new THREE.MeshLambertMaterial({color:0x3a1a06,transparent:true,opacity:.92,depthWrite:false});
  for(const [x,y]of mescola(lontane(3).slice(),caso)){
    if(pozze.length>=75)break;
    if(!open(x,y)||!lontana(x+.5,y+.5,pozze,2.4))continue;
    const m=new THREE.Mesh(new THREE.CircleGeometry(.46,18),marrone);m.rotation.x=-Math.PI/2;m.rotation.z=caso()*6;m.scale.set(1,.75,1);m.position.set(x+.5,.02,y+.5);stato.ENTS.add(m);pozze.push({x:x+.5,y:y+.5})}}

export function passoEuro(dt){
  const incollato=!(P.jz>.12)&&pozze.some(p=>Math.hypot(p.x-P.x,p.y-P.y)<.42);
  P.slow=incollato?.35:1;
  if(incollato&&stato.msgT<=0)stato.say('Cioccolato fuso: salta!',1.2);
  libero=Math.max(0,libero-dt);qui=[P.x,P.y]}

// a step that ends inside a stall or a tourist is taken back
export function dopoEuro(dt){
  if(!qui)return;
  const urto=cose.find(c=>!(c.gente&&libero>0)&&Math.hypot(P.x-c.x,P.y-c.y)<c.r&&Math.hypot(P.x-c.x,P.y-c.y)<Math.hypot(qui[0]-c.x,qui[1]-c.y)-1e-6);
  if(!urto){spinta=Math.max(0,spinta-dt);return}
  [P.x,P.y]=qui;
  if(urto.gente&&spinta===0&&stato.msgT<=0){const q=frase(GOLOSI);talk(q);stato.say('«'+q+'»',1.4)}
  if(urto.gente&&(spinta+=dt)>PASSA){spinta=0;libero=1.2;stato.say('«Permesso!» La folla si apre',1.2)}}

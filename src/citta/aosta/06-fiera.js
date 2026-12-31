// The daily challenge of Aosta: the Sant'Orso fair. Stalls of carved wood close some streets, chosen by the day's
// draw, and never so that a galletto or the cathedral can no longer be reached. The plan is rebuilt at every new
// game, so a closed cell stays closed only for this one.
import {Group} from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {foes, items, isSolid} from '../../motore/04-stato-audio-input.js';
import {box, cyl, sph, bake} from '../../motore/06-render-base.js';
import {std} from '../../motore/07-nemici-3d.js';

// the places a street can be closed, each as the cells across it: [x, y, along x or along y]
const VARCHI=[[42,26,'y'],[27,26,'y'],[22,20,'x'],[16,12,'y'],[5,26,'y'],[3,19,'x'],[25,36,'y'],[41,36,'y'],[43,20,'x'],[15,31,'x'],[44,31,'x'],[9,36,'y'],[50,36,'y'],[18,25,'x'],[34,33,'x'],[54,33,'x'],[31,19,'x'],[46,26,'y']];
const QUANTI=6;

function banco(caso){const g=new Group(),legno=std(0x7a4a22,.85),chiaro=std(0xc88c48,.7),telo=std(caso()<.5?0xb8201a:0x1a4a8a,.9),bianco=std(0xf4f0e8,.9);
  g.add(box(.96,.07,.6,legno,0,.5,0),box(.96,.46,.04,legno,0,.25,.26));
  for(const x of[-.45,.45])g.add(box(.05,1.3,.05,legno,x,.65,-.26),box(.05,.5,.05,legno,x,.25,.26));
  for(let i=0;i<6;i++)g.add(box(.17,.05,.68,i%2?telo:bianco,-.42+i*.168,1.32,0));
  g.add(box(.96,.6,.03,legno,0,.86,-.28));
  // what is on sale: roosters, bowls, a clog or two
  for(let i=0;i<5;i++){const x=-.36+i*.18,z=(caso()-.5)*.3;
    if(i%2)g.add(cyl(.07,.045,.06,chiaro,x,.565,z,12),sph(.035,chiaro,x,.6,z));
    else g.add(cyl(.02,.045,.09,chiaro,x,.58,z,8),sph(.045,chiaro,x,.66,z),box(.04,.05,.012,legno,x,.72,z))}
  return bake(g)}
// can you still get from the start to every galletto and to the door?
function siPassa(m){const via=new Set(),q=[[stato.C.start.x|0,stato.C.start.y|0]];
  for(let i=0;i<q.length;i++){const [x,y]=q[i];for(const [dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=x+dx,b=y+dy,k=b*stato.MW+a;
    if(via.has(k)||isSolid(m[b]?.[a]??'#'))continue;via.add(k);q.push([a,b])}}
  const vicino=(x,y)=>[[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>via.has((y+dy|0)*stato.MW+(x+dx|0)));
  return stato.C.col.pts.every(([x,y])=>vicino(x,y))&&vicino(stato.C.exit.x,stato.C.exit.y)}

export function fiera(caso){
  const m=stato.map,varchi=VARCHI.map(v=>[caso(),v]).sort((a,b)=>a[0]-b[0]).map(v=>v[1]);
  let chiusi=0;
  for(const [x,y,asse]of varchi){
    if(chiusi>=QUANTI)break;
    // across the whole street: from the first wall to the other
    const [dx,dy]=asse==='x'?[1,0]:[0,1],celle=[];let a=x,b=y;
    while(!isSolid(m[b-dy]?.[a-dx]??'#')){a-=dx;b-=dy}
    while(!isSolid(m[b]?.[a]??'#')&&celle.length<5){celle.push([a,b]);a+=dx;b+=dy}
    if(!celle.length||celle.length>3)continue;
    const occupata=([cx,cy])=>[...foes,...items,...stato.C.col.pts.map(([px,py])=>({x:px+.5,y:py+.5}))].some(o=>(o.x|0)===cx&&(o.y|0)===cy);
    if(celle.some(occupata))continue;
    const prima=celle.map(([cx,cy])=>m[cy][cx]);for(const [cx,cy]of celle)m[cy][cx]='Z';
    if(!siPassa(m)){celle.forEach(([cx,cy],i)=>m[cy][cx]=prima[i]);continue}
    chiusi++;
    for(const [cx,cy]of celle){const s=banco(caso);s.position.set(cx+.5,0,cy+.5);s.rotation.y=(asse==='x'?0:Math.PI/2)+(caso()<.5?Math.PI:0);stato.ENTS.add(s)}}}

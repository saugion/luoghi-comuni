// The affectionate St Bernards: every so often one sees you, barks, and comes running to say hello. It knocks you
// over and slobbers all over the screen. They are good dogs: shots do nothing, you jump them or step aside.
import {stato} from '../../stato.js';
import {P, cell, isSolid, snd, noise, addTrauma} from '../../motore/04-stato-audio-input.js';
import {talk, frase} from '../../motore/03-voci.js';
import {fromGLB} from '../venezia/02-3d.js';
import {MODELS} from '../../motore/06-render-base.js';

const AVVISO=1,VELOCITA=5.2,BAVA=2.2,MORSA=4;
export const AFFETTO=['Che bacione!','Vuole solo le coccole!','Pesa ottanta chili, di affetto!','La botticella però è vuota.'];
export const SCHIVATO=['Olé, saltato!','Ci rivediamo, bello!'];
let C=null,schermo;

// the slobber over the picture: a few big drops sliding down, drawn once
function bava(q){
  if(!schermo){if(!q)return;const c=document.createElement('canvas');c.width=360;c.height=640;const g=c.getContext('2d');
    for(let i=0;i<22;i++){const x=(i*137)%360,y=(i*211)%560,r=14+(i*29)%34,gr=g.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.85)');gr.addColorStop(.5,'rgba(214,234,240,.5)');gr.addColorStop(1,'rgba(190,220,232,.12)');
      g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r,r*1.15,0,0,7);g.fill();g.fillStyle='rgba(214,234,240,.4)';g.fillRect(x-r*.18,y,r*.36,r*(1.6+(i%4)*.5));g.beginPath();g.arc(x,y+r*(1.6+(i%4)*.5),r*.26,0,7);g.fill()}
    schermo=c;c.setAttribute('aria-hidden','true');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;z-index:4';document.body.appendChild(c)}
  schermo.hidden=q<=0;schermo.style.opacity=Math.min(1,q)}

export function avviaCani(){C={t:12,cane:null,bava:0};bava(0)}

// a spot down one of the four streets from the player, far enough to be seen coming
function partenza(){const davanti=[[Math.round(Math.cos(P.a)),Math.round(Math.sin(P.a))]],tutti=[[1,0],[-1,0],[0,1],[0,-1]];
  for(const [dx,dy]of davanti.concat(tutti.sort(()=>Math.random()-.5))){if(Math.abs(dx)+Math.abs(dy)!==1)continue;
    let d=0;while(d<8&&!isSolid(cell(P.x+dx*(d+1),P.y+dy*(d+1))))d++;if(d>=4)return{x:P.x+dx*d,y:P.y+dy*d}}
  return null}

export function muoviCani(dt){
  if(!C)return;
  if(C.bava>0){C.bava-=dt;bava(C.bava/BAVA*1.6)}
  const c=C.cane;
  if(!c){if((C.t-=dt)>0)return;const p=partenza();if(!p){C.t=2;return}
    const m=fromGLB('sanbernardo',MODELS.w,.9,true);stato.ENTS.add(m);const d=Math.hypot(P.x-p.x,P.y-p.y)||1;
    C.cane={...p,m,t:0,vx:(P.x-p.x)/d,vy:(P.y-p.y)/d,corsa:0,preso:false};
    snd(190,.16,'sawtooth',.14,-60);snd(170,.2,'sawtooth',.14,-60,0,.25);if(stato.msgT<=0)stato.say('BAU! Un San Bernardo!',1.4);return}
  c.t+=dt;
  if(c.t>AVVISO){
    // it follows you a little, not enough to catch someone who steps aside late
    if(!c.preso){const dx=P.x-c.x,dy=P.y-c.y,d=Math.hypot(dx,dy)||1,k=Math.min(1,dt*(d>2?3:0));c.vx+=(dx/d-c.vx)*k;c.vy+=(dy/d-c.vy)*k}
    const passo=VELOCITA*dt,l=Math.hypot(c.vx,c.vy)||1,x=c.x+c.vx/l*passo,y=c.y+c.vy/l*passo;c.corsa+=passo;
    if(isSolid(cell(x,y))||c.corsa>16){stato.ENTS.remove(c.m);C.cane=null;C.t=11+Math.random()*9;return}
    c.x=x;c.y=y;
    if(!c.preso&&Math.hypot(P.x-c.x,P.y-c.y)<.6){c.preso=true;
      if(P.jz>.15){const q=frase(SCHIVATO);talk(q);stato.say(q,1.4)}
      else{C.bava=BAVA;const q=frase(AFFETTO);talk(q);stato.say(q,2);stato.hurtP(MORSA,c.x,c.y,.3);addTrauma(.7);noise(.3,.3,600,100);
        for(let i=0;i<9;i++)stato.tryMove(P,c.vx*.11,c.vy*.11,.22,false)}}}
  c.m.position.set(c.x,c.t>AVVISO?Math.abs(Math.sin(c.t*11))*.14:0,c.y);c.m.rotation.set(0,Math.atan2(-c.vy,c.vx),c.t>AVVISO?Math.sin(c.t*11)*.1:0)}

// nothing stays on the screen whenever the game is not running
export function chiudiCani(){if(schermo&&!schermo.hidden)bava(0)}

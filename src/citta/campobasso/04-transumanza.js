import {stato} from '../../stato.js';
import {P, foes, cell, snd, noise, boom, addTrauma} from '../../motore/04-stato-audio-input.js';
import {burst, killFoe} from '../../motore/05-logica.js';
import {glbStatic} from '../../motore/06-render-base.js';

// ================= the transumanza: a herd comes down a street and runs over whoever does not get out of the way =================
// Each herd picks a straight run of street that passes near the player, is announced by its bells, then charges.
const CAPI=6,PASSO=1.15,VELOCE=4.2,AVVISO=2.4;
let M=null;

const libera=(x,y)=>{const c=cell(x,y);return c==='.'||c==='q'||c==='p'||c==='='};
// how far the street runs from a cell in one direction
const corsa=(x,y,dx,dy)=>{let n=0;while(n<14&&libera(x+dx*(n+1),y+dy*(n+1)))n++;return n};

// a street across the player's way if there is one, otherwise any street nearby
function sentiero(){
  const davanti=[Math.cos(P.a),Math.sin(P.a)],scelte=[];
  for(let d=0;d<=5;d++){const x=Math.floor(P.x+davanti[0]*d)+.5,y=Math.floor(P.y+davanti[1]*d)+.5;if(!libera(x,y))break;
    for(const [dx,dy]of[[1,0],[0,1]]){const avanti=corsa(x,y,dx,dy),dietro=corsa(x,y,-dx,-dy);if(avanti+dietro<8)continue;
      const verso=avanti>dietro?-1:1,entrata=verso>0?dietro:avanti,uscita=verso>0?avanti:dietro,traverso=1-Math.abs(davanti[0]*dx+davanti[1]*dy);
      scelte.push({x:x-dx*verso*entrata,y:y-dy*verso*entrata,dx:dx*verso,dy:dy*verso,lunga:entrata+uscita,voto:traverso*3+(d>1?1:0)+Math.min(entrata,6)*.2+Math.random()})}}
  return scelte.sort((a,b)=>b.voto-a.voto)[0]||null}

const campanacci=()=>{for(const [f,t]of[[520,0],[610,.18],[470,.36],[560,.6]])snd(f,.16,'square',.035,-30,t)};

export function avviaMandrie(){M={attesa:9,herd:null};stato.MANDRIA=[]}

// the daily challenge sends them one after the other
const pausa=()=>stato.sfida?2.5+Math.random()*2:12+Math.random()*9;

export function muoviMandrie(dt){
  if(!M)return;
  let h=M.herd;
  if(!h){if((M.attesa-=dt)>0)return;const s=sentiero();if(!s){M.attesa=1;return}
    h=M.herd={...s,t:0,s:0,urtati:new Set(),capi:Array.from({length:CAPI},(_,i)=>({dietro:i*PASSO,lato:((i%3)-1)*.2}))};
    stato.say('La transumanza! Togliti dalla strada!',2.2);campanacci();addTrauma(.12)}
  if((h.t+=dt)<AVVISO){if(Math.random()<dt*14)burst(h.x+h.dx*Math.random(),h.y+h.dy*Math.random(),.05,4,[0xff6a8aa8,0xff8aa8c0],.9,.7,1);return}
  h.s+=VELOCE*dt;if(Math.random()<dt*3)campanacci();if(Math.random()<dt*9)noise(.12,.12,300,60);
  const vive=[];
  for(const c of h.capi){const s=h.s-c.dietro;if(s<0||s>h.lunga)continue;
    const x=h.x+h.dx*s-h.dy*c.lato,y=h.y+h.dy*s+h.dx*c.lato;vive.push({x,y,dx:h.dx,dy:h.dy,n:c.dietro});
    if(Math.random()<dt*12)burst(x,y,.05,2,[0xff6a8aa8,0xff8aa8c0],.7,.5,1);
    if(P.tramCd<=0&&!(P.jz>.3)&&Math.hypot(P.x-x,P.y-y)<.55){P.tramCd=1.3;
      // thrown to the side of the street you were already on
      const lato=Math.sign(-(P.x-x)*h.dy+(P.y-y)*h.dx)||1;for(let i=0;i<9;i++)stato.tryMove(P,-h.dy*lato*.1,h.dx*lato*.1,.22,false);
      boom(true);stato.hurtP(18,x-h.dx,y-h.dy,.8);stato.say('Travolto dalle mucche! La strada era la loro',2.2)}
    for(const f of foes)if(!f.dead&&Math.hypot(f.x-x,f.y-y)<.6)killFoe(f,'La transumanza ha fatto giustizia')}
  stato.MANDRIA=vive;
  if(h.s>h.lunga+CAPI*PASSO){M.herd=null;M.attesa=pausa();stato.MANDRIA=[]}}

// the cows on screen: built once, then moved
let MUCCHE=[];
export function disegnaMandrie(t){
  const vive=stato.MANDRIA||[];
  if(!MUCCHE.length||MUCCHE[0].g.parent!==stato.ENTS){MUCCHE=[];for(let i=0;i<CAPI;i++){const m=glbStatic('mucca',/^leg/);if(!m)return;m.g.scale.setScalar(.6);m.g.traverse(o=>{if(o.isMesh)o.castShadow=false});stato.ENTS.add(m.g);MUCCHE.push({g:m.g,zampe:Object.values(m.nodes)})}}
  MUCCHE.forEach((m,i)=>{const c=vive[i];m.g.visible=!!c;if(!c)return;m.g.position.set(c.x,Math.abs(Math.sin(t*11+c.n*3))*.05,c.y);m.g.rotation.y=-Math.atan2(c.dy,c.dx);
    m.zampe.forEach((z,k)=>z.rotation.z=Math.sin(t*11+c.n*3+(k===0||k===3?0:Math.PI))*.55)})}

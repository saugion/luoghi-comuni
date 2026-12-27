import {stato} from '../../stato.js';
import {P, foes, cell, snd, noise, boom, addTrauma} from '../../motore/04-stato-audio-input.js';
import {burst, killFoe} from '../../motore/05-logica.js';
import {glbStatic} from '../../motore/06-render-base.js';
import {talk, frase} from '../../motore/03-voci.js';

// ================= the skiers: a group comes down from the slopes and runs over whoever is on their line =================
// Each group picks a straight run of street that passes near the player, shouts, then lets itself go.
const PASSO=1.5,VELOCE=6,AVVISO=1.6,SCALA=.62;
const URLI=['Pistaaa!','Occhio ai bastoncini!','Largo, che non so frenare!','Achtung, arrivo!'];
let G=null;

const libera=(x,y)=>'.qp='.includes(cell(x,y));
const corsa=(x,y,dx,dy)=>{let n=0;while(n<14&&libera(x+dx*(n+1),y+dy*(n+1)))n++;return n};

// a street across the player's way that comes down from the north or from the east; if there is none, any long one
function discesa(){
  const davanti=[Math.cos(P.a),Math.sin(P.a)],scelte=[];
  for(let d=0;d<=5;d++){const x=Math.floor(P.x+davanti[0]*d)+.5,y=Math.floor(P.y+davanti[1]*d)+.5;if(!libera(x,y))break;
    for(const [dx,dy]of[[0,1],[-1,0],[0,-1],[1,0]]){const monte=corsa(x,y,-dx,-dy),valle=corsa(x,y,dx,dy);if(monte<3||monte+valle<8)continue;
      const giu=dy>0||dx<0,traverso=1-Math.abs(davanti[0]*dx+davanti[1]*dy);
      scelte.push({x:x-dx*monte,y:y-dy*monte,dx,dy,lunga:monte+valle,voto:(giu?4:0)+traverso*3+(d>1?1:0)+Math.min(monte,7)*.2+Math.random()})}}
  return scelte.sort((a,b)=>b.voto-a.voto)[0]||null}

export function avviaSciatori(){G={attesa:8,gruppo:null};stato.SCIATORI=[]}

// the daily challenge sends more of them, one group after the other
const pausa=()=>stato.sfida?2.5+Math.random()*2:11+Math.random()*9;
const quanti=()=>stato.sfida?5:3;

export function muoviSciatori(dt){
  if(!G)return;
  let g=G.gruppo;
  if(!g){if((G.attesa-=dt)>0)return;const s=discesa();if(!s){G.attesa=1;return}
    g=G.gruppo={...s,t:0,s:0,n:quanti()};
    const q=frase(URLI);talk(q);stato.say('«'+q+'» Arrivano gli sciatori!',2);addTrauma(.1)}
  if((g.t+=dt)<AVVISO){if(Math.random()<dt*12)burst(g.x,g.y,.1,4,[0xffffffff,0xfffff0e0],1,.7,1);return}
  g.s+=VELOCE*dt;if(Math.random()<dt*8)noise(.14,.09,3200,1200);
  const vivi=[];
  for(let i=0;i<g.n;i++){const s=g.s-i*PASSO;if(s<0||s>g.lunga)continue;
    const curva=Math.sin(s*1.7+i*2)*.28,x=g.x+g.dx*s-g.dy*curva,y=g.y+g.dy*s+g.dx*curva;vivi.push({x,y,dx:g.dx,dy:g.dy,i,piega:Math.cos(s*1.7+i*2)});
    if(Math.random()<dt*16)burst(x-g.dx*.4,y-g.dy*.4,.06,3,[0xffffffff,0xfffff4ec],1,.45,2);
    if(P.tramCd<=0&&!(P.jz>.3)&&Math.hypot(P.x-x,P.y-y)<.5){P.tramCd=1.4;
      const lato=Math.sign(-(P.x-x)*g.dy+(P.y-y)*g.dx)||1;for(let k=0;k<8;k++)stato.tryMove(P,-g.dy*lato*.1,g.dx*lato*.1,.22,false);
      boom(true);stato.hurtP(14,x-g.dx,y-g.dy,.8);snd(1200,.3,'sawtooth',.06,-900);stato.say('Travolto da uno sciatore! La precedenza è sua',2)}
    for(const f of foes)if(!f.dead&&Math.hypot(f.x-x,f.y-y)<.55)killFoe(f,'Investito: non ha guardato a monte')}
  stato.SCIATORI=vivi;
  if(g.s>g.lunga+g.n*PASSO){G.gruppo=null;G.attesa=pausa();stato.SCIATORI=[]}}

// the skiers on screen: built once, then moved
let FIGURE=[];
export function disegnaSciatori(){
  const vivi=stato.SCIATORI||[];
  if(FIGURE[0]&&FIGURE[0].parent!==stato.ENTS)FIGURE=[];
  while(FIGURE.length<vivi.length){const m=glbStatic('sciatore');if(!m)return;m.g.scale.setScalar(SCALA);stato.ENTS.add(m.g);FIGURE.push(m.g)}
  FIGURE.forEach((f,k)=>{const s=vivi[k];f.visible=!!s;if(!s)return;f.position.set(s.x,0,s.y);f.rotation.set(s.piega*.22,-Math.atan2(s.dy,s.dx),0,'YXZ')})}

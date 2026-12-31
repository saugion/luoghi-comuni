import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {P, foes, cell, snd, noise, addTrauma} from '../../motore/04-stato-audio-input.js';
import {std} from '../../motore/07-nemici-3d.js';
import {talk, frase} from '../../motore/03-voci.js';

// ================= the kite strings of the contrade: somebody runs down the street with the line stretched across it =================
// The string is announced, then sweeps the street towards you at knee height: jump it, or you are tangled for a
// moment. Whoever of your foes it meets is tangled too. The kite flies overhead, at the end of the string.
const VELOCE=3.6,AVVISO=1.1,SALTO=.16,IMPIGLIO=1.3;
export const URLI=['Occhio al filo!','Largo alla contrada!','Tira, che prende vento!','Molla il filo, molla!'];
const COLORI=[[0xd81a1a,0xffd21a],[0x1a50c8,0xf6f6f0],[0x1a9a4a,0xf6f6f0],[0xf07a10,0x141418],[0x8a1aa8,0xffd21a]];
let B=null;

const libera=(x,y)=>'.q=p'.includes(cell(x,y));
const corsa=(x,y,dx,dy,max)=>{let n=0;while(n<max&&libera(x+dx*(n+1),y+dy*(n+1)))n++;return n};

// a straight run of street ahead of the player: the string starts at its far end
function sentiero(){
  const ang=[Math.cos(P.a),Math.sin(P.a)],scelte=[];
  for(const [dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const lunga=corsa(P.x,P.y,dx,dy,11);if(lunga<4)continue;scelte.push({dx,dy,lunga,voto:dx*ang[0]+dy*ang[1]+lunga*.08+Math.random()*.3})}
  return scelte.sort((a,b)=>b.voto-a.voto)[0]||null}

// how far the string reaches to each side of the player's line, at distance s from where it started
function larghezza(h,s){const x=h.x+h.dx*s,y=h.y+h.dy*s;return[corsa(x,y,h.dy,-h.dx,2)+.45,corsa(x,y,-h.dy,h.dx,2)+.45]}

// in the daily challenge of another city this module is not loaded; here the pauses are the game's
const pausa=()=>7+Math.random()*7;

export function avviaAquiloni(){B={attesa:8,filo:null,preso:0,m:null};P.slow=1}

export function muoviAquiloni(dt){
  if(!B)return;
  if(B.preso>0){B.preso-=dt;P.slow=B.preso>0?.12:1}
  let h=B.filo;
  if(!h){if((B.attesa-=dt)>0)return;const s=sentiero();if(!s){B.attesa=1;return}
    h=B.filo={x:P.x+s.dx*s.lunga,y:P.y+s.dy*s.lunga,dx:-s.dx,dy:-s.dy,lunga:s.lunga+5,t:0,s:0,saltato:false,colori:COLORI[Math.random()*COLORI.length|0],larghi:[1,1]};
    const q=frase(URLI);talk(q);stato.say('«'+q+'» Salta!',AVVISO+.8);snd(880,.5,'sine',.06,500)}
  h.larghi=larghezza(h,h.s);
  if((h.t+=dt)<AVVISO)return;
  h.s+=VELOCE*dt;if(Math.random()<dt*4)noise(.15,.07,4200,2400);
  // where the player and the foes stand, measured along the run and across it
  const lungo=o=>(o.x-h.x)*h.dx+(o.y-h.y)*h.dy,traverso=o=>(o.x-h.x)*h.dy-(o.y-h.y)*h.dx;
  const tocca=o=>Math.abs(lungo(o)-h.s)<.25&&traverso(o)<h.larghi[0]&&traverso(o)>-h.larghi[1];
  if(tocca(P)){if((P.jz||0)>SALTO)h.saltato=true;
    else if(!h.saltato&&!h.preso){h.preso=true;B.preso=IMPIGLIO;addTrauma(.4);stato.hurtP(4,h.x+h.dx*h.s,h.y+h.dy*h.s,.4);stato.say('Impigliato nel filo! La prossima volta salta',1.8)}}
  for(const f of foes)if(!f.dead&&f.z<.6&&tocca(f)){f.stordito=1.6;f.wind=0;f.chg=0}
  if(h.s>h.lunga||!libera(h.x+h.dx*h.s,h.y+h.dy*h.s)){B.filo=null;B.attesa=pausa()}}

// ---- on screen: the string with its little flags, and the kite above the far end
function disegno([a,b]){const g=new THREE.Group(),filo=std(0xfff4d0,.6,0,{emissive:0xffe890,emissiveIntensity:.8});
  const corda=new THREE.Mesh(new THREE.BoxGeometry(.035,.035,1),filo);g.add(corda);
  const bandierine=Array.from({length:12},(_,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.02,.11,.09),std(i%2?a:b,.7,0,{emissive:i%2?a:b,emissiveIntensity:.45}));g.add(m);return m});
  const aquilone=new THREE.Group(),rombo=(c,s,x)=>{const m=new THREE.Mesh(new THREE.OctahedronGeometry(.42),std(c,.7,0,{emissive:c,emissiveIntensity:.35}));m.scale.set(.08,1.25*s,s);m.position.x=x;return m};
  aquilone.add(rombo(a,1,0),rombo(b,.55,.02));for(let i=1;i<6;i++){const f=new THREE.Mesh(new THREE.BoxGeometry(.02,.08,.16),std(i%2?b:a,.7));f.position.set(0,-.5-i*.17,Math.sin(i)*.1);aquilone.add(f)}
  g.add(aquilone);stato.ENTS.add(g);return{g,corda,bandierine,aquilone}}

export function disegnaAquiloni(t){
  const h=B?.filo;
  if(B?.m&&(!h||B.m.di!==h||B.m.g.parent!==stato.ENTS)){stato.ENTS.remove(B.m.g);B.m=null}
  if(!h)return;
  B.m||={...disegno(h.colori),di:h};
  const {corda,bandierine,aquilone}=B.m,x=h.x+h.dx*h.s,y=h.y+h.dy*h.s,[su,giu]=h.larghi,px=h.dy,py=-h.dx,centro=(su-giu)/2,z=.22+Math.sin(t*9)*.03;
  corda.position.set(x+px*centro,z,y+py*centro);corda.scale.z=su+giu;corda.rotation.y=Math.atan2(px,py);
  bandierine.forEach((m,i)=>{const d=-giu+(su+giu)*(i+.5)/bandierine.length;m.position.set(x+px*d,z-.07+Math.sin(t*12+i)*.02,y+py*d);m.rotation.y=Math.atan2(px,py)+Math.sin(t*8+i)*.3});
  aquilone.position.set(x+h.dx*.6+px*centro,2.5+Math.sin(t*2.2)*.3,y+h.dy*.6+py*centro);aquilone.rotation.set(Math.sin(t*3)*.25,-Math.atan2(h.dy,h.dx),0)}

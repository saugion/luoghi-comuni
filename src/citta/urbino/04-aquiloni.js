import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {P, foes, cell, snd, noise, addTrauma} from '../../motore/04-stato-audio-input.js';
import {std} from '../../motore/07-nemici-3d.js';
import {LBL} from '../../motore/06-render-base.js';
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
function larghezza(h,s){const x=h.x+h.dx*s,y=h.y+h.dy*s,bordo=(dx,dy)=>{let d=0;while(d<1.45&&libera(x+dx*(d+.1),y+dy*(d+.1)))d+=.1;return d};
  return[bordo(h.dy,-h.dx),bordo(-h.dy,h.dx)]}

// in the daily challenge of another city this module is not loaded; here the pauses are the game's
const pausa=()=>7+Math.random()*7;

export function avviaAquiloni(){B={attesa:8,filo:null,preso:0,m:null};P.slow=1}

export function muoviAquiloni(dt){
  if(!B)return;
  if(B.preso>0){B.preso-=dt;P.slow=B.preso>0?.12:1}
  let h=B.filo;
  if(!h){if((B.attesa-=dt)>0)return;const s=sentiero();if(!s){B.attesa=1;return}
    h=B.filo={x:P.x+s.dx*s.lunga,y:P.y+s.dy*s.lunga,dx:-s.dx,dy:-s.dy,lunga:s.lunga+5,t:0,s:0,saltato:false,colori:COLORI[Math.random()*COLORI.length|0],forma:FORME[Math.random()*FORME.length|0],larghi:[1,1]};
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

// ---- on screen: a boy of the contrada runs with the reel held low, the string crosses the street at his knees
// and climbs from the other side to the kite; the tail waves behind it
const FORME=[
  [[0,.62],[.46,.16],[0,-.56],[-.46,.16]],                                        // the diamond
  [[-.24,.52],[.24,.52],[.5,0],[.24,-.52],[-.24,-.52],[-.5,0]],                   // the six-sided comet
  [[0,.56],[.82,-.3],[.3,-.2],[0,-.44],[-.3,-.2],[-.82,-.3]]];                   // the swallow
const tinta=(c,luce=.45)=>std(c,.7,0,{emissive:c,emissiveIntensity:luce,side:THREE.DoubleSide});
const pezzo=(w,h,d,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);return o};
const SU=new THREE.Vector3(0,1,0),V=new THREE.Vector3();
// lays a rod of unit height between two points
function teso(m,a,b){V.subVectors(b,a);const l=V.length();m.position.addVectors(a,b).multiplyScalar(.5);m.scale.y=l||.001;m.quaternion.setFromUnitVectors(SU,V.divideScalar(l||1))}
const aste=(g,n,r,m)=>{const geo=new THREE.CylinderGeometry(r,r,1,5);return Array.from({length:n},()=>{const o=new THREE.Mesh(geo,m);g.add(o);return o})};

function aquilone(forma,a,b){const g=new THREE.Group(),legno=std(0x6a4218,.8),colori=[tinta(a),tinta(b)];
  forma.forEach(([x,y],i)=>{const [u,v]=forma[(i+1)%forma.length],geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,x,y,0,u,v,0],3));geo.computeVertexNormals();g.add(new THREE.Mesh(geo,colori[i%2]));
    const bordo=aste(g,1,.016,legno)[0],raggio=aste(g,1,.012,legno)[0];
    teso(bordo,new THREE.Vector3(x,y,0),new THREE.Vector3(u,v,0));teso(raggio,new THREE.Vector3(0,0,.012),new THREE.Vector3(x,y,.012))});
  return g}

// the runner: shirt in the first colour of the contrada, sash and cap in the second, the reel held out low
function contradaiolo(a,b){const g=new THREE.Group(),maglia=tinta(a,.2),fascia=tinta(b,.2),pelle=std(0xd8a074,.7),scuro=std(0x2a3050,.8),legno=std(0x8a5a2a,.8);
  const gambe=[-.08,.08].map(x=>{const l=new THREE.Group();l.add(pezzo(.1,.34,.11,scuro,0,-.17),pezzo(.11,.06,.17,std(0x14141a,.8),0,-.35,.03));l.position.set(x,.38,0);g.add(l);return l});
  g.add(pezzo(.28,.32,.17,maglia,0,.54),pezzo(.29,.07,.18,fascia,0,.41),pezzo(.17,.16,.16,pelle,0,.79),pezzo(.19,.07,.18,fascia,0,.89),pezzo(.19,.02,.1,fascia,0,.865,.12));
  for(const z of[-.04,.04])g.add(pezzo(.025,.025,.012,scuro,z,.8,.085));
  const braccia=aste(g,2,.035,maglia);teso(braccia[0],new THREE.Vector3(-.16,.66,0),new THREE.Vector3(-.3,.34,.02));teso(braccia[1],new THREE.Vector3(.16,.66,0),new THREE.Vector3(.24,.46,-.14));
  const rocchetto=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.13,10),legno);rocchetto.rotation.x=Math.PI/2;rocchetto.position.set(-.32,.31,.02);g.add(rocchetto,pezzo(.07,.07,.07,pelle,-.3,.34,.02));
  return{g,gambe}}

function disegno([a,b],forma){const g=new THREE.Group(),kite=aquilone(forma,a,b),corsa=contradaiolo(a,b);
  const filo=aste(g,26,.017,std(0xfff6d0,.6,0,{emissive:0xffe27a,emissiveIntensity:1}));
  const coda=aste(g,16,.012,std(0xfff6e0,.7)),fiocchi=Array.from({length:5},(_,i)=>{const n=new THREE.Group(),m=tinta(i%2?a:b);
    for(const s of[-1,1]){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,s*.13,.08,0,s*.13,-.08,0],3));geo.computeVertexNormals();n.add(new THREE.Mesh(geo,m))}g.add(n);return n});
  const ombra=new THREE.Mesh(new THREE.PlaneGeometry(1,.16,16,1),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.35,depthWrite:false}));ombra.geometry.rotateX(-Math.PI/2);
  const salta=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('SALTA! ▲',128,40,'#c81a1a','#ffffff',24),depthTest:false}));salta.scale.set(.8,.25,1);
  g.add(kite,corsa.g,ombra,salta);stato.ENTS.add(g);return{g,kite,corsa,filo,coda,fiocchi,ombra,salta}}

const via=m=>{stato.ENTS.remove(m.g);m.g.traverse(o=>{if(o.isMesh)o.geometry.dispose()})};

export function disegnaAquiloni(t){
  const h=B?.filo;
  if(B?.m&&(!h||B.m.di!==h||B.m.g.parent!==stato.ENTS)){via(B.m);B.m=null}
  if(!h)return;
  B.m||={...disegno(h.colori,h.forma),di:h};
  const {kite,corsa,filo,coda,fiocchi,ombra,salta}=B.m,x=h.x+h.dx*h.s,y=h.y+h.dy*h.s,[su,giu]=h.larghi,px=h.dy,py=-h.dx;
  // a point `d` across the street (the runner's side is positive), `z` high, `l` along the run
  const punto=(d,z,l=0)=>new THREE.Vector3(x+px*d+h.dx*l,z,y+py*d+h.dy*l);
  const corre=h.t>=AVVISO,passo=corre?Math.sin(t*14):0,dRagazzo=su-.22,dAq=Math.min(0,-giu+.5),
    alto=1.85+Math.sin(t*2.2)*.18,volo=Math.sin(t*1.7)*.12;
  corsa.g.position.copy(punto(dRagazzo,Math.abs(passo)*.04));corsa.g.rotation.y=Math.atan2(h.dx,h.dy);
  corsa.gambe.forEach((l,i)=>l.rotation.x=passo*(i?.7:-.7));
  // the runner faces the way he runs, so his arms are placed in the plane across the street
  corsa.g.scale.x=Math.sign(h.dx*py-h.dy*px)||1;
  kite.position.copy(punto(dAq+volo,alto,-.3));kite.rotation.set(0,Math.atan2(h.dx,h.dy),Math.sin(t*3)*.16);
  // the string: from the reel, low and level across the street, then up to the kite
  const mano=punto(dRagazzo-.32,.31),basso=punto(-giu+.3,.21),piega=punto(-giu+.05,.3),cima=punto(dAq+volo,alto-.05,-.28),N=filo.length,PIANO=14;
  const salita=u=>new THREE.Vector3().addScaledVector(basso,(1-u)**2).addScaledVector(piega,2*u*(1-u)).addScaledVector(cima,u*u);
  const p=i=>i<=PIANO?new THREE.Vector3().lerpVectors(mano,basso,i/PIANO):salita((i-PIANO)/(N-PIANO));
  filo.forEach((m,i)=>teso(m,p(i),p(i+1)));
  const fondo=Math.min(...h.forma.map(v=>v[1])),c=i=>punto(dAq+volo+Math.sin(t*6-i*.55)*.02*i,alto+fondo-i*.075,-.3+i*.035);
  coda.forEach((m,i)=>teso(m,c(i),c(i+1)));
  fiocchi.forEach((f,i)=>{f.position.copy(c(3+i*3));f.rotation.set(0,kite.rotation.y,Math.sin(t*9+i*2)*.5)});
  const mezzo=(dRagazzo-.32-giu+.3)/2;ombra.position.copy(punto(mezzo,.025));ombra.scale.x=Math.max(.1,dRagazzo-.62+giu);ombra.rotation.y=Math.atan2(-py,px);
  salta.position.copy(punto(mezzo,.62+Math.sin(t*10)*.03));salta.visible=corre&&Math.hypot(P.x-x,P.y-y)<5}

import * as THREE from '../../three/three.module.min.js';
import {texOf, hex, speck} from '../motore/01-opzioni.js';
import {hsh} from '../motore/03b-carica-mappa.js';
import {cell} from '../motore/04-stato-audio-input.js';
import {FERRO, COTTO, LUCE, PIETRA, VETRO} from '../motore/30-strada.js';

// Pieces of street dressing that more than one city uses.

// the windows of the common house front: two rows and two columns for every floor above the ground
export const LATI=[10/64,40/64],LARGA=14/64,DAVANZALI=[1.08,1.48];
export function finestre(alto,fa){for(let piano=0;piano<alto-1;piano++)for(const [i,sill]of DAVANZALI.entries())for(const [j,u]of LATI.entries())fa({piano,i,j,u,b:u+LARGA,basso:sill+piano,cima:sill+piano+.31})}

// a window box full of geraniums
export function gerani(box,pittura,f,{u,b,basso},rosa){box(u,b,basso-.06,basso,0,.17,COTTO);pittura(f,rosa?'rosa':'geranio',u-.065,b+.065,basso-.025,basso+.19,.178)}

// a row of roof tiles sticking out, at height v and depth d
export function coppi(box,v,d){box(0,1,v,v+.045,-.5,d-.03,COTTO);for(let i=0;i<8;i++)box(i/8+.02,i/8+.1,v+.02,v+.075,-.2,d,COTTO)}

// a medieval tower house rising above its neighbours
export function casatorre(box,alto,muro){const cima=alto+2.6;
  box(-.15,1.15,alto,cima,-.95,-.03,muro);box.retro(-.15,1.15,alto,cima,-.95,muro);   // it is seen from behind too
  for(const u of[.22,.7])box.retro(u,u+.08,alto+1.4,alto+1.9,-.955,VETRO);
  for(const v of[alto+.55,alto+1.55])for(const u of[.12,.66]){box(u-.02,u+.22,v,v+.5,-.03,-.005,PIETRA);box(u,u+.2,v,v+.46,-.02,.005,VETRO);box(u+.04,u+.16,v+.46,v+.53,-.02,.005,VETRO)}
  box(-.22,1.22,cima,cima+.1,-1.02,.08,PIETRA);coppi(box,cima+.1,.14)}

// a street shrine: the Madonnella, with its little lamp, between the two windows
export function madonnella(box){const CIELO=[.04,.09,.3];
  box(.41,.59,1.66,2,0,.045,PIETRA);box(.39,.61,2,2.04,0,.08,PIETRA);box(.45,.55,2.04,2.07,0,.06,PIETRA);
  box(.44,.56,1.7,1.96,.04,.055,CIELO);box(.475,.525,1.72,1.86,.055,.065,[.55,.06,.08]);box(.482,.518,1.86,1.92,.055,.07,[.7,.45,.3]);
  box(.46,.54,1.62,1.66,0,.07,PIETRA);box(.485,.515,1.6,1.66,.07,.1,LUCE)}

// a lantern on an iron arm, high up on the wall: nobody can bump into it
export function lanterna(box){
  box(.485,.515,1.5,1.72,0,.015,FERRO);box(.494,.506,1.66,1.68,0,.2,FERRO);box(.492,.508,1.62,1.66,.17,.19,FERRO);
  box(.45,.55,1.59,1.62,.13,.23,FERRO);box(.46,.54,1.46,1.59,.14,.22,LUCE);box(.475,.525,1.43,1.46,.155,.205,FERRO)}

// the side of a house that shows above a lower neighbour, and the joint between two buildings
// (inside its cell by more than it sits behind the front, so round a corner its side never lies in the same plane as the front there; in a thin block it stops half way, where the house behind begins)
export function corpo(box,{alto,cella,sottile},muro){if(alto>2)box(.03,.97,2,alto-.01,sottile?-.5:-.8,-.015,muro);if(cella===0)box(0,.035,0,alto+.2,0,.05,muro)}

// how many cells of street lie between this front and the one facing it (0 if there is no facing house within three);
// only one of the two sides answers, so that whatever is strung across is strung once
export function difronte({x,y,dx,dy}){if(dx+dy<0)return 0;for(let k=1;k<=4;k++){const c=cell(x+dx*k,y+dy*k);if(!'.q='.includes(c))return k>1&&/[a-oq-vx-z#]/.test(c)&&c!=='q'?k-1:0}return 0}

// small square cubes set in arches: the sampietrini of Rome, the porphyry of Milan
export function cubetti(giunto,pietra){const N=14,L=64/N;return texOf(64,64,g=>{g.fillStyle=giunto;g.fillRect(0,0,64,64);
  for(let x=0;x<N;x++){const arco=-7*Math.abs(Math.sin(Math.PI*(x+.5)*L/32));
    for(let r=0;r<=N+2;r++){const v=(hsh(x,r%N)>>>4)%30-15,px=x*L+.45,py=r*L+arco+.45;
      g.fillStyle=hex(pietra,v);g.beginPath();g.roundRect(px,py,L-.9,L-.9,1.1);g.fill();g.fillStyle='#ffffff18';g.fillRect(px+.8,py+.5,L-2.6,.9)}}
  speck(g,0,0,64,64,260,['#0002','#fff1'])})}

// a great dome beyond the roofs, on the map's edge at (x,z)
export function cupola(x,z,scala,{pietra,ombra,calotta,costoloni,oro=0xffc860}){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scala);
  const tinta=c=>new THREE.MeshLambertMaterial({color:c,fog:false}),P=tinta(pietra),O=tinta(ombra),C=tinta(calotta),K=tinta(costoloni),D=tinta(oro);
  const metti=(geo,m,y,px=0,pz=0)=>{const o=new THREE.Mesh(geo,m);o.position.set(px,y,pz);g.add(o);return o},
    cil=(r,h,m,y,px,pz,lati=32)=>metti(new THREE.CylinderGeometry(r,r,h,lati),m,y,px,pz);
  metti(new THREE.BoxGeometry(12,7,6),P,3.5);metti(new THREE.BoxGeometry(12.6,.4,6.4),O,7.2);
  cil(4,3.4,P,9.1);for(let i=0;i<20;i++){const a=i/20*Math.PI*2;cil(.22,3,i%2?P:O,9,Math.cos(a)*4.25,Math.sin(a)*4.25,8)}
  cil(4.55,.45,P,11);cil(4,.9,P,11.65);
  const profilo=[...Array(13)].map((_,i)=>{const t=i/12*1.38;return new THREE.Vector2(4*Math.cos(t),12.1+5.6*Math.sin(t))});
  metti(new THREE.LatheGeometry(profilo,32),C,0);
  for(let i=0;i<8;i++){const o=metti(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(profilo.map(p=>new THREE.Vector3(p.x+.04,p.y,0))),12,.16,5),K,0);o.rotation.y=(i+.5)/8*Math.PI*2}
  cil(.95,.3,P,17.6);cil(.65,1.6,P,18.5,0,0,12);metti(new THREE.ConeGeometry(.8,1.3,12),C,19.9);
  metti(new THREE.SphereGeometry(.34,12,8),D,20.8);metti(new THREE.BoxGeometry(.1,.9,.1),D,21.5);metti(new THREE.BoxGeometry(.5,.1,.1),D,21.6);
  return g}

// a stone tower beyond the roofs, on the map's edge at (x,z): a shaft, its windows and a gallery on brackets
export function torre(x,z,{pietra,ombra,buio=0x4a3c30}){const g=new THREE.Group();g.position.set(x,0,z);
  const tinta=c=>new THREE.MeshLambertMaterial({color:c,fog:false}),P=tinta(pietra),O=tinta(ombra),B=tinta(buio);
  const scatola=(w,h,d,m,px,py,pz)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(px,py,pz);g.add(o)};
  scatola(6,16,6,P,0,8,0);for(const y of[6,11])scatola(6.3,.35,6.3,O,0,y,0);
  for(const y of[8.5,13.5])for(const px of[-1.4,1.4])scatola(1,2,.1,B,px,y,3);
  for(let px=-3;px<=3;px+=1.2)scatola(.5,1,.7,O,px,16,3.2);scatola(7.4,.5,7.4,O,0,16.7,0);
  scatola(5,3.4,5,P,0,18.6,0);scatola(1.6,2.2,.1,B,0,18.4,2.5);for(let px=-2.2;px<=2.2;px+=1.1)for(const pz of[-2.4,2.4])scatola(.6,.8,.5,P,px,20.7,pz);
  return g}

// a stone arch thrown from this house to the one across the alley, `largo` cells away
export function arco(box,largo,v,pietra){const n=16,sotto=i=>v+.38*(1-(i/n*2-1)**2);
  for(let i=0;i<n;i++)box.cuneo(.2,.8,sotto(i),sotto(i+1),v+.56,i*largo/n,(i+1)*largo/n,pietra);
  box(.17,.83,v+.56,v+.62,0,largo,pietra.map(c=>c*1.15))}

// washing on a line from this house to the one across, `largo` cells away, at height v
const CAPI=[['lenzuolo',.34,.34],['maglietta',.23,.21],['pantaloni',.19,.3],['asciugamano',.15,.24]];
export const TINTE_PANNI=[[.9,.9,.92],[.12,.34,.85],[.85,.12,.1],[.95,.7,.12],[.9,.9,.92],[.1,.55,.45],[.92,.42,.55]];
export function stesi(box,capo,f,largo,v,tinte=TINTE_PANNI){
  box(.499,.503,v,v+.005,0,largo,FERRO);
  for(let d=.1,i=0;;i++){const q=hsh(f.h+i,7)>>>5,[nome,l,a]=CAPI[q%CAPI.length];if(d+l>largo-.08)break;
    capo(f,nome,d,d+l,v-a+.01,v+.012,.501,tinte[(q>>>3)%tinte.length],true);d+=l+.05}}

// two or three small things hung out under a window
export function stesiAllaFinestra(box,capo,f,{u,basso},fuori,tinte=TINTE_PANNI){
  box(u-.05,u+LARGA+.05,basso-.03,basso-.025,fuori-.005,fuori,FERRO);
  for(let k=0;k<3;k++){const q=hsh(f.h+k,11)>>>5,[nome,l,a]=CAPI[1+q%3],s=u-.04+k*.105;capo(f,nome,s,s+l*.5,basso-.025-a*.62,basso-.015,fuori,tinte[(q>>>3)%tinte.length])}}

// ---- a post-and-chain enclosure of any size, made of modules: a post, and a sagging chain to the next one
function palo(put,ferro,[x,z]){const fusto=new THREE.Mesh(new THREE.CylinderGeometry(.03,.042,.4,8),ferro),pomo=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),ferro);
  fusto.position.set(x,.2,z);pomo.position.set(x,.42,z);put(fusto);put(pomo)}
function maglia(put,ferro,p,q){const su=([x,z])=>new THREE.Vector3(x,.36,z),a=su(p),b=su(q),mezzo=a.clone().lerp(b,.5).setY(.19);
  put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a,mezzo,b),10,.016,5),ferro))}
// angoli are the corners, as [x,z]: each gets a post, each side is split into equal modules about passo long.
// To close the ring, give the first corner again at the end.
export function recinto(put,ferro,angoli,passo=.75){const chiuso=angoli[0].join()===angoli.at(-1).join();
  if(!chiuso)palo(put,ferro,angoli[0]);
  for(let i=1;i<angoli.length;i++){const [ax,az]=angoli[i-1],[bx,bz]=angoli[i],n=Math.ceil(Math.hypot(bx-ax,bz-az)/passo);
    for(let j=1,da=angoli[i-1];j<=n;j++){const a=[ax+(bx-ax)*j/n,az+(bz-az)*j/n];maglia(put,ferro,da,a);palo(put,ferro,a);da=a}}}

// The arch of a taller portico (a city with `portici`, the height of its ceiling): three floors in one picture, the
// opening up to just under the ceiling so that people walk in with their heads clear. su(g) paints the windows of the
// upper floor (64 x 64), muro(g,y,h) the wall below them; `ghiera` and `fascia` are the stone round the arch and above it
export function arcoPortico(portici,su,muro,ghiera,fascia){return texOf(64,192,g=>{su(g);muro(g,64,128);
  const imposta=(3-portici+.5)*64,freccia=28,arco=(rx,ry)=>{g.beginPath();g.ellipse(32,imposta,rx,ry,0,Math.PI,0);g.lineTo(32+rx,192);g.lineTo(32-rx,192);g.fill()};
  g.fillStyle=fascia;g.fillRect(0,imposta-freccia-12,64,4);g.fillStyle=ghiera;g.beginPath();g.ellipse(32,imposta,29,freccia+5,0,Math.PI,0);g.fill();
  g.fillRect(3,imposta,4,192-imposta);g.fillRect(57,imposta,4,192-imposta);
  g.globalCompositeOperation='destination-out';arco(25,freccia);g.globalCompositeOperation='source-over'})}

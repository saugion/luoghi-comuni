import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {cell, N4} from '../../motore/04-stato-audio-input.js';
import {WORLD, GB, fBox} from '../../motore/06-render-base.js';
import {hitScan} from '../../motore/12-collisioni.js';
import {CITIES} from '../bologna-napoli/01-dati.js';

// Bologna's street: houses that differ from their neighbours, small cobbles, shop signs and street lamps.
// Everything is plain coloured boxes welded into one mesh per square of the city, plus one for the lamps and one for the signs.

const LATO=13,CASA=3;                       // side of a square, and width of a house front, in cells
const TINTE=[[1,1,1],[1.14,1.04,.8],[.86,.8,.82],[1.1,.92,.86],[1.2,1.14,.96],[.95,.86,.72]];
const INTONACI=[[.42,.13,.08],[.56,.33,.09],[.5,.2,.14],[.66,.47,.22],[.38,.1,.07],[.6,.27,.1]];
const TENDE=[[.55,.05,.04],[.72,.3,.04],[.1,.26,.14],[.62,.52,.34]];
const PIETRA=[.45,.4,.33],FERRO=[.05,.05,.06],LEGNO=[.16,.07,.03],FOGLIE=[.06,.2,.05],COTTO=[.42,.13,.06],VETRO=[.04,.03,.06],LUCE=[1,.62,.22];
const INSEGNE=['OSTERIA','FORNO','SFOGLIA','BAR SPORT','DROGHERIA','CARTOLERIA','SALUMI','GELATI'];
const STRADA=c=>c==='.'||c==='q'||c==='=';

// which house a face belongs to: the same for CASA cells in a row
const casa=(x,y,dx,dy)=>hsh(((dx?y:x)/CASA|0)+(dx?x:y)*31,dx*3+dy*7+11)>>>3;

// street fronts: the portico arches, and the house walls that look straight onto the street
function fronti(){const out=[];for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){const c=cell(x,y),portico=c==='p';
  if(!portico&&!'#oy'.includes(c))continue;
  for(const [dx,dy]of N4)if(STRADA(cell(x+dx,y+dy)))out.push({x,y,dx,dy,portico,n:casa(x,y,dx,dy),h:hsh(x*5+dx,y*9+dy)>>>2})}
  return out}

// ---- each house gets its own shade: the colours of the picture are multiplied, at no cost
function tingi(){for(const o of WORLD.children){const m=o.material;if(!o.isMesh||o.isInstancedMesh||!m.map||!m.isMeshStandardMaterial)continue;
  const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,c=o.geometry.attributes.color;if(!c||p.count%4)continue;
  for(let i=0;i<p.count;i+=4){const nx=Math.round(n.getX(i)),nz=Math.round(n.getZ(i));if(!nx&&!nz)continue;
    let cx=0,cz=0;for(let k=0;k<4;k++){cx+=p.getX(i+k)/4;cz+=p.getZ(i+k)/4}
    let x=Math.floor(cx-nx*.2),y=Math.floor(cz-nz*.2);const t=TINTE[casa(x,y,nx,nz)%TINTE.length];
    for(let k=0;k<4;k++)c.setXYZ(i+k,c.getX(i+k)*t[0],c.getY(i+k)*t[1],c.getZ(i+k)*t[2])}}}

// a street lamp in front of the wall; it is solid, so it goes in its own mesh and into the grid of obstacles
function lampione(box,u){const b=(a,z,v0,v1,d0,d1,col)=>box(u+a,u+z,v0,v1,d0,d1,col);
  b(-.012,.012,0,1.2,.13,.154,FERRO);b(-.04,.04,0,.08,.11,.175,FERRO);
  b(-.05,.05,1.2,1.34,.092,.192,LUCE);b(-.07,.07,1.34,1.37,.08,.205,FERRO);b(-.03,.03,1.37,1.41,.12,.165,FERRO)}

// one front: what stands above it, at its windows, and at its foot
function arreda(B,pali,f,insegna){const {x,y,dx,dy,portico,n,h}=f,cella=(dx?y:x)%CASA,
    box=(u0,u1,v0,v1,d0,d1,col)=>fBox(B,x,y,dx,dy,u0,u1,v0,v1,d0,d1,col);
  // rooflines: some houses have one more low floor, under its own eave
  const sopra=[0,.55,.95,0,.35][n%5],muro=INTONACI[n%INTONACI.length];
  if(sopra){box(0,1,3,3+sopra,-.45,.03,muro);box(0,1,3,3.045,0,.08,PIETRA);
    if(sopra>.5)for(const u of[.24,.68]){box(u-.02,u+.14,3.14,3.14+sopra*.5,.02,.045,PIETRA);box(u,u+.12,3.16,3.12+sopra*.5,.03,.05,h&1?VETRO:LUCE)}
    box(0,1,3+sopra,3+sopra+.05,-.5,.16,LEGNO);box(0,1,3+sopra+.05,3+sopra+.11,-.5,.1,COTTO)}
  if(cella===0){box(0,.035,0,3+sopra,0,.05,muro)}                 // the joint between two houses
  if(h%11===0)box(.42,.54,3+sopra,3.34+sopra,-.4,-.28,COTTO);                  // chimney
  // windows: flowers, sun curtains, washing
  for(let piano=1;piano<3;piano++)for(const [j,a]of[[0,8/64],[1,38/64]].entries()){const w=a[1],z=(h>>>(piano*3+j*5))%9,b=w+18/64,basso=piano+.29,alto=piano+.69;
    if(z<2){box(w,b,basso-.07,basso,.03,.11,COTTO);for(let i=0;i<4;i++){const u=w+.02+i*.065;box(u,u+.055,basso,basso+.05+(i&1)*.025,.04,.11,i%3===z?[.6,.04,.06]:FOGLIE)}}
    else if(z===2){const t=TENDE[n%TENDE.length];box(w-.01,b+.01,alto-.13,alto+.02,.04,.09,t);box(w-.01,b+.01,basso+.1,alto-.13,.085,.1,t.map(q=>q*.8))}
    else if(z===3&&piano===1){box(w-.03,b+.05,basso-.02,basso-.012,.13,.14,FERRO);for(let i=0;i<3;i++){const u=w+i*.11;box(u,u+.08,basso-.14-(i&1)*.06,basso-.02,.13,.142,[[.8,.8,.82],[.1,.22,.5],[.6,.06,.08]][(i+h)%3])}}}
  if(portico){
    // the curtains hung in the arches, and a lantern under some of them
    if(n%3===0){const t=TENDE[(n>>>2)%2];box(.1,.9,1.1,1.36,-.03,-.01,t);for(let i=0;i<5;i++)box(.12+i*.16,.2+i*.16,1.04,1.1,-.03,-.01,t)}
    else if(h%3===0){box(.496,.504,1.16,1.34,-.05,-.04,FERRO);box(.45,.55,1.04,1.16,-.09,0,LUCE);box(.44,.56,1.16,1.185,-.1,.01,FERRO)}
  }
  // on the portico side the lamp stands by the column, so the arch stays free
  if(h%(portico?7:11)===6)lampione((...a)=>fBox(pali,x,y,dx,dy,...a),portico?.07:.5);
  // shop signs that stick out from the wall
  if(cella===1&&n%3!==2){box(.49,.51,1.245,1.26,0,.53,FERRO);insegna(f,n%INSEGNE.length)}}

// all the signs share one picture, one row each
let ATLANTE;
function atlante(){return ATLANTE??=(()=>{const t=texOf(96,24*INSEGNE.length,g=>INSEGNE.forEach((s,i)=>{const y=i*24;g.fillStyle=['#5a1410','#12382a','#1c2448','#3a2412'][i%4];g.fillRect(0,y,96,24);
    g.strokeStyle='#e8c46a';g.lineWidth=1.5;g.strokeRect(2,y+2,92,20);g.fillStyle='#ffe4a0';g.font=`900 ${s.length>8?11:13}px Rubik,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,48,y+13)}));
  const x=new THREE.CanvasTexture(t.c);x.colorSpace=THREE.SRGBColorSpace;x.anisotropy=8;return x})()}

// small cobbles with soft joints, four times as many as before
function ciottoli(){return texOf(64,64,g=>{g.fillStyle='#4a403d';g.fillRect(0,0,64,64);
  for(let y=0;y<16;y++){const q=(y*7)%4;for(let x=-1;x<14;x++){const i=(x+14)%13,v=(hsh(i,y)>>>4)%26-13;g.fillStyle=hex('#6d615c',v);g.beginPath();g.roundRect(x*(64/13)+q+.3,y*4+.3,64/13-.6,3.4,1.1);g.fill()}}
  speck(g,0,0,64,64,260,['#0002','#fff1'])})}

function vesti(){
  tingi();
  const quadrati=new Map(),pali=new GB(),segni=new GB(),R=8/INSEGNE.length/8;
  const insegna=({x,y,dx,dy},i)=>{const cx=x+.5+dx*.5,cz=y+.5+dy*.5,P=(d,v)=>[cx+dx*d,v,cz+dy*d],v0=1-(i+1)*R,v1=1-i*R,uno=[1,1,1];
    for(const [a,b]of[[.04,.52],[.52,.04]])segni.quad(P(a,1.0),P(b,1.0),P(b,1.245),P(a,1.245),[[0,v0],[1,v0],[1,v1],[0,v1]],[uno,uno,uno,uno])};
  // the two faces of a sign are drawn from opposite ends, so neither reads backwards
  for(const f of fronti()){const k=(f.y/LATO|0)*16+(f.x/LATO|0);let b=quadrati.get(k);if(!b)quadrati.set(k,b=new GB());arreda(b,pali,f,insegna)}
  const tinta=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85});
  // whatever is already bright (lit panes, lanterns) shines by itself
  tinta.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vColor.rgb*step(.95,vColor.r)*step(vColor.b,.4)*1.1;')};
  tinta.customProgramCacheKey=()=>'strada';
  for(const b of quadrati.values()){const m=b.mesh(tinta);m.receiveShadow=true;m.castShadow=!matchMedia('(pointer:coarse)').matches;WORLD.add(m)}
  const lampioni=pali.mesh(tinta);lampioni.receiveShadow=true;WORLD.add(lampioni);hitScan(lampioni);
  const a=atlante(),m=segni.mesh(new THREE.MeshStandardMaterial({map:a,emissive:0xffffff,emissiveMap:a,emissiveIntensity:.45,roughness:.7}));m.castShadow=false;WORLD.add(m)}

// run once, in the order listed in main.js
export function avvia(){
  const costruisci=stato.buildWorld;let fatto=false;
  stato.buildWorld=function(){
    const bo=stato.C.id==='bo';
    if(bo&&!fatto){fatto=true;CITIES.bo.floors[0]=ciottoli();stato.FT&&(stato.C.floors=CITIES.bo.floors)}
    costruisci();if(bo)vesti()};
}

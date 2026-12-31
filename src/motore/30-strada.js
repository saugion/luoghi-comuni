import {piede} from './29-case.js';
import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {texOf} from './01-opzioni.js';
import {hsh} from './03b-carica-mappa.js';
import {cell, N4, lmAt} from './04-stato-audio-input.js';
import {WORLD, GB, fBox, fCuneo, fRetro, warm} from './06-render-base.js';
import {hitScan} from './12-collisioni.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';

// A city's street: houses that differ from their neighbours, small cobbles, shop signs and whatever hangs on the walls.
// Everything is plain coloured boxes welded into one mesh per square of the city, plus one for the solid things and one for the signs.
// Each city describes its own street: {muri, piani, tinte, pavimento(), insegne, fondi, targa, quota, arreda(box,palo,f,insegna,pittura,capo), sfondo()}
// piani lists the floors its buildings may have

const LATO=13,CASA=3;                       // side of a square, and width of a house front, in cells
export const PIETRA=[.45,.4,.33],FERRO=[.05,.05,.06],LEGNO=[.16,.07,.03],FOGLIE=[.06,.2,.05],COTTO=[.42,.13,.06],VETRO=[.04,.03,.06],LUCE=[1,.62,.22];
const STRADA=c=>c==='.'||c==='q'||c==='=';

// which house a face belongs to: the same for CASA cells in a row
const casa=(x,y,dx,dy)=>hsh(((dx?y:x)/CASA|0)+(dx?x:y)*31,dx*3+dy*7+11)>>>3;

// street fronts: the portico arches, and the house walls that look straight onto the street
function fronti(muri){const out=[];for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){const c=cell(x,y),portico=c==='p';
  if(!portico&&!muri.includes(c))continue;
  for(const [dx,dy]of N4)if(STRADA(cell(x+dx,y+dy)))out.push({x,y,dx,dy,portico,cella:(dx?y:x)%CASA,alto:stato.C.piani?.(x,y)??3,n:casa(x,y,dx,dy),h:hsh(x*5+dx,y*9+dy)>>>2})}
  // a house is whole when all its cells are there at the same height: only then may something hang across the whole front
  const chiave=({x,y,dx,dy},k)=>[dx?x:x+k,dx?y+k:y,dx,dy].join(),alti=new Map(out.map(f=>[chiave(f,0),f.alto]));
  for(const f of out){f.intera=[0,1,2].every(i=>alti.get(chiave(f,i-f.cella))===f.alto);
    f.sottile=STRADA(cell(f.x-f.dx,f.y-f.dy))}           // a block one cell thick, with a street behind it too
  return out}

// ---- each house gets its own shade: the colours of the picture are multiplied, at no cost
function tingi(tinte){for(const o of WORLD.children){const m=o.material;if(!o.isMesh||o.isInstancedMesh||!m.map||!m.isMeshStandardMaterial)continue;
  const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,c=o.geometry.attributes.color;if(!c||p.count%4)continue;
  for(let i=0;i<p.count;i+=4){const nx=Math.round(n.getX(i)),nz=Math.round(n.getZ(i));if(!nx&&!nz)continue;
    let cx=0,cz=0;for(let k=0;k<4;k++){cx+=p.getX(i+k)/4;cz+=p.getZ(i+k)/4}
    let x=Math.floor(cx-nx*.2),y=Math.floor(cz-nz*.2);const t=tinte[casa(x,y,nx,nz)%tinte.length];
    for(let k=0;k<4;k++)c.setXYZ(i+k,c.getX(i+k)*t[0],c.getY(i+k)*t[1],c.getZ(i+k)*t[2])}}}

// all the signs of a city share one picture, one row each
const ATLANTI=new Map(),TARGA=['#e8c46a','#ffe4a0','Rubik,Arial,sans-serif'];   // frame, lettering, typeface
function atlante(stile){let a=ATLANTI.get(stile);if(a)return a;const {insegne,fondi,targa=TARGA}=stile,[cornice,testo,carattere]=targa,t=texOf(96,24*insegne.length,g=>insegne.forEach((s,i)=>{const y=i*24;g.fillStyle=fondi[i%fondi.length];g.fillRect(0,y,96,24);
    g.strokeStyle=cornice;g.lineWidth=1.5;g.strokeRect(2,y+2,92,20);g.fillStyle=testo;g.font=`900 ${s.length>8?11:13}px ${carattere}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,48,y+13,86)}));
  a=new THREE.CanvasTexture(t.c);a.colorSpace=THREE.SRGBColorSpace;a.anisotropy=8;ATLANTI.set(stile,a);return a}

// plants are drawings, not boxes: leaves and flowers read from far away. They all share one picture
const VERDI=['#2f7a2c','#3c9434','#4fa83c'],FOGLIAME=['#1f5220','#2f6e28','#478a30','#245c24'];
export const PIANTE={geranio:[0,0,128,80],rosa:[128,0,128,80],edera:[0,80,128,176],buganvillea:[128,80,128,176],
  lenzuolo:[0,256,64,64],maglietta:[64,256,64,64],pantaloni:[128,256,64,64],asciugamano:[192,256,64,64]};   // x, y, width, height in the picture
// the cut of each piece of washing in a square of 64, with where its two pegs go
export const FORME=[['lenzuolo',[[3,5],[61,5],[60,58],[47,61],[32,57],[18,62],[4,59]],[10,54]],
  ['maglietta',[[18,5],[25,5],[32,10],[39,5],[46,5],[62,17],[55,27],[48,22],[49,60],[15,60],[16,22],[9,27],[2,17]],[20,44]],
  ['pantaloni',[[17,5],[47,5],[50,62],[37,62],[32,26],[27,62],[14,62]],[21,43]],['asciugamano',[[14,5],[50,5],[50,56],[14,56]],[19,45]]];
let QUADRO;
function quadro(){if(QUADRO)return QUADRO;const t=texOf(256,320,g=>{
  const tondo=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},caso=(i,k)=>(hsh(i,k)>>>4)%1000/1000;
  // geraniums: round leaves with their dark ring, and balls of five-petal flowers on long stalks
  for(const [nome,ombra,petalo,luce]of[['geranio','#8c0014','#e8102a','#ff6a5a'],['rosa','#9c1450','#ff4a8c','#ffa8c8']]){const [x0]=PIANTE[nome];
    for(let i=0;i<34;i++){const q=hsh(i,3)>>>4,x=x0+11+(i*29)%107,y=48+q%23,r=8+q%4;
      for(let k=0;k<7;k++)tondo(x+Math.cos(k*.9)*r*.72,y+Math.sin(k*.9)*r*.72,r*.42,VERDI[q%3]);tondo(x,y,r*.85,VERDI[q%3]);
      g.strokeStyle='#1c4a1e';g.lineWidth=1.6;g.beginPath();g.arc(x,y,r*.5,0,7);g.stroke()}
    for(const [i,[x,y]]of[[20,27],[47,15],[74,30],[104,17],[91,45],[33,48]].entries()){
      g.strokeStyle='#3c7a2a';g.lineWidth=2.5;g.beginPath();g.moveTo(x0+x+(i&1?6:-6),62);g.lineTo(x0+x,y);g.stroke();
      const r=i<4?14:10;tondo(x0+x,y,r,ombra);
      for(let f=0;f<9;f++){const a=f*2.4,d=f?r*.3+(f%3)*r*.22:0,fx=x0+x+Math.cos(a)*d,fy=y+Math.sin(a)*d;
        for(let k=0;k<5;k++)tondo(fx+Math.cos(k*1.257+f)*2.6,fy+Math.sin(k*1.257+f)*2.6,2.5,f%4===1?luce:petalo);tondo(fx,fy,1.1,ombra)}}}
  // climbers: a thick mass under the roof that breaks into hanging trails
  for(const [nome,colori,n]of[['edera',FOGLIAME,900],['buganvillea',['#b0106a','#e0208a','#f4489c','#8c0c58','#2f6e28'],820]]){const [x0,y0,w,h]=PIANTE[nome];
    for(let i=0;i<n;i++){const col=i%12,fondo=.35+caso(col,n)*.62,v=caso(i,1)*fondo,largo=w/12*(1.5-v),
        x=x0+6+col*(w-12)/11+(caso(i,2)-.5)*largo+Math.sin(v*9+col)*4,y=y0+5+v*(h-10),r=2.4+caso(i,3)*3.2*(1.1-v*.5);
      tondo(x,y,r,colori[(caso(i,4)*colori.length)|0]);if(i%5===0)tondo(x-1,y-1,r*.35,'#ffffff30')}}
  // washing, drawn in white so that each piece takes its own colour: soft folds, a hem and two pegs
  for(const [nome,forma,mollette]of FORME){
    const [x0,y0]=PIANTE[nome];g.save();g.translate(x0,y0);g.beginPath();for(const [x,y]of forma)g.lineTo(x,y);g.closePath();g.fillStyle='#fff';g.fill();g.clip();
    for(let x=6;x<64;x+=13){g.fillStyle='#0000001c';g.beginPath();g.moveTo(x,5);g.quadraticCurveTo(x+6,32,x+1,64);g.lineTo(x+5,64);g.quadraticCurveTo(x+9,32,x+2,5);g.fill()}
    g.fillStyle='#00000024';g.fillRect(0,9,64,1.5);if(nome==='asciugamano'){g.fillRect(0,44,64,3);g.fillRect(0,49,64,1.5)}g.restore();
    g.fillStyle='#6a4a2a';for(const x of mollette)g.fillRect(x0+x,y0+1,3,9)}});
  const a=new THREE.CanvasTexture(t.c);a.colorSpace=THREE.SRGBColorSpace;a.anisotropy=8;return QUADRO=a}

function vesti(stile){
  tingi(stile.tinte);
  const quadrati=new Map(),pali=new GB(),segni=new GB(),fiori=new GB(),bucato=new GB(),N=stile.insegne.length,q0=stile.quota,q1=q0+.245;
  // a sign that sticks out from the wall; its two faces are drawn from opposite ends, so neither reads backwards
  const insegna=({x,y,dx,dy},i)=>{const cx=x+.5+dx*.5,cz=y+.5+dy*.5,P=(d,v)=>[cx+dx*d,v,cz+dy*d],v0=1-(i+1)/N,v1=1-i/N,uno=[1,1,1];
    for(const [a,b]of[[.04,.44],[.44,.04]])segni.quad(P(a,q0),P(b,q0),P(b,q1),P(a,q1),[[0,v0],[1,v0],[1,v1],[0,v1]],[uno,uno,uno,uno])};
  // a plant drawn on the wall, from u0 to u1 and from v0 to v1, at depth d in front of it
  const pittura=({x,y,dx,dy},nome,u0,u1,v0,v1,d)=>{const cx=x+.5+dx*.5,cz=y+.5+dy*.5,P=(u,h)=>[cx+dy*(u-.5)+dx*d,h,cz-dx*(u-.5)+dy*d],[px,py,w,h]=PIANTE[nome],
      s0=px/256,s1=(px+w)/256,t0=1-(py+h)/320,t1=1-py/320,c=warm(lmAt(cx+dx*.12,cz+dy*.12));
    fiori.quad(P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1),[[s0,t0],[s1,t0],[s1,t1],[s0,t1]],[c,c,c,c])};
  // a piece of washing, thin as cloth: across the street (facing whoever walks) at u=p from depth a to b,
  // or flat along the wall at depth p from u=a to b
  const capo=({x,y,dx,dy},nome,a,b,v0,v1,p,colore,traverso)=>{const cx=x+.5+dx*.5,cz=y+.5+dy*.5,P=(u,h,d)=>[cx+dy*(u-.5)+dx*d,h,cz-dx*(u-.5)+dy*d],[px,py,w,h]=PIANTE[nome],
      s0=px/256,s1=(px+w)/256,t0=1-(py+h)/320,t1=1-py/320,l=warm(lmAt(cx+dx*.3,cz+dy*.3)),c=colore.map((q,i)=>q*l[i]),
      Q=(s,h)=>traverso?P(p,h,s):P(s,h,p);
    bucato.quad(Q(a,v0),Q(b,v0),Q(b,v1),Q(a,v1),[[s0,t0],[s1,t0],[s1,t1],[s0,t1]],[c,c,c,c])};
  for(const f of fronti(stile.muri)){
    // nothing hangs on the front of a tall portico: signs and string courses would cross its openings in mid air
    if(f.portico&&stato.C.portici)continue;const k=(f.y/LATO|0)*16+(f.x/LATO|0);let b=quadrati.get(k);if(!b)quadrati.set(k,b=new GB());
    const su=g=>{const box=(...a)=>fBox(g,f.x,f.y,f.dx,f.dy,...a);box.cuneo=(...a)=>fCuneo(g,f.x,f.y,f.dx,f.dy,...a);box.retro=(...a)=>fRetro(g,f.x,f.y,f.dx,f.dy,...a);return box};stile.arreda(su(b),su(pali),f,insegna,pittura,capo);
    if(stato.C.rilievo)appendi([b,pali,segni,fiori,bucato],f)}
  const tinta=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85});
  // whatever is already bright (lit panes, lanterns) shines by itself
  tinta.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=vColor.rgb*step(.95,vColor.r)*step(vColor.b,.4)*1.1;')};
  tinta.customProgramCacheKey=()=>'strada';
  const mesh=(gb,mat)=>{const m=gb.mesh(mat);if(gb.piedi)m.geometry.setAttribute('aPiede',new THREE.Float32BufferAttribute(gb.piedi,3));return m};
  for(const b of quadrati.values()){const m=mesh(b,tinta);m.receiveShadow=true;m.castShadow=!matchMedia('(pointer:coarse)').matches;WORLD.add(m)}
  if(pali.p.length){const solidi=mesh(pali,tinta);solidi.receiveShadow=true;WORLD.add(solidi);hitScan(solidi)}
  const a=atlante(stile),m=mesh(segni,new THREE.MeshStandardMaterial({map:a,emissive:0xffffff,emissiveMap:a,emissiveIntensity:.45,roughness:.7}));m.castShadow=false;WORLD.add(m);
  const g=quadro(),piante=mesh(fiori,new THREE.MeshStandardMaterial({map:g,vertexColors:true,alphaTest:.5,emissive:0xffffff,emissiveMap:g,emissiveIntensity:.16,roughness:.8}));
  piante.name='piante';piante.castShadow=false;WORLD.add(piante);
  const stoffa=mesh(bucato,new THREE.MeshStandardMaterial({map:g,vertexColors:true,alphaTest:.5,side:THREE.DoubleSide,emissive:0x333333,emissiveMap:g,roughness:.95}));
  stoffa.castShadow=false;WORLD.add(stoffa);
  if(stile.sfondo)WORLD.add(stile.sfondo())}

// in a hilly city everything hung on a front stands level with its house: the vertices just added are told where
// that is, instead of being guessed one triangle at a time (which would tear cornices and roofs apart)
function appendi(gbs,f){const [x,z]=piede(f.x,f.y);for(const gb of gbs){const piedi=gb.piedi||=[];while(piedi.length<gb.p.length)piedi.push(x,z,1)}}

// dresses the street of one city every time its world is built
export function installa(id,stile){
  const P=stile.piani;if(P){CITIES[id].alti=stile.muri;CITIES[id].piani=(x,y)=>P[(hsh(x/3|0,y/3|0)>>>9)%P.length]}
  const costruisci=stato.buildWorld;let fatto=false;
  stato.buildWorld=function(){
    const qui=stato.C.id===id;
    if(qui&&!fatto){fatto=true;CITIES[id].floors[0]=stile.pavimento();stato.FT&&(stato.C.floors=CITIES[id].floors)}
    costruisci();if(qui)vesti(stile)};
}

import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, snd, noise, updHud} from '../../motore/04-stato-audio-input.js';
import {WORLD, LBL, XMAT, box, cyl, sph, mergeByMat, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {aqSuffragio} from './01-dati.js';
import {std} from '../../motore/07-nemici-3d.js';
import {hitScan} from '../../motore/12-collisioni.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {BRACI, accese, avviaFreddo, muoviFreddo, chiudiFreddo} from './04-freddo.js';

const glow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});
const luce=(c,r=.55,k=.22)=>std(c,r,0,glow(c,k));

// ---- food: a slab of torrone, the plate of spaghetti alla chitarra; the sheaf of arrosticini
function torrone(){const g=new THREE.Group(),ciocco=luce(0x6a3414,.45,.25),mandorla=luce(0xd8a860),carta=luce(0xf4e8c8,.8,.25);
  g.add(box(.3,.09,.13,ciocco,0,.09,0),box(.11,.096,.136,carta,-.1,.09,0),box(.112,.03,.138,luce(0xb8140c),-.1,.09,0));for(const x of[.01,.07,.12])g.add(sph(.022,mandorla,x,.14,(x*31%1-.5)*.07));return bake(g)}
function chitarra(){const g=new THREE.Group(),piatto=std(0xf4f0e8,.3),pasta=luce(0xf4c428,.6,.3),sugo=luce(0xa8200c,.5);
  g.add(cyl(.22,.17,.035,piatto,0,.02,0,24));for(let i=0;i<14;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.05+(i%4)*.022,.009,5,18),pasta);t.position.set((i%5-2)*.018,.05+i*.006,(i%3-1)*.02);t.rotation.x=Math.PI/2+(i%3-1)*.22;g.add(t)}
  for(const [x,z]of[[.02,.01],[-.05,-.03],[.06,-.04],[-.02,.06]])g.add(sph(.028,sugo,x,.15,z));return bake(g)}
function spiedino(m,legno,k=1){const g=new THREE.Group();g.add(cyl(.007*k,.007*k,.34*k,legno,0,0,0,6));for(let i=0;i<4;i++)g.add(box(.036*k,.04*k,.036*k,m,0,.02*k+i*.042*k,0));return g}
function fascio(){const g=new THREE.Group(),carne=luce(0x8a3414,.55,.3),legno=luce(0xe8d8a8,.8,.2);
  g.add(cyl(.1,.075,.13,std(0xc81a20,.7),0,.07,0,14));for(let i=0;i<11;i++){const s=spiedino(carne,legno);s.position.set(Math.cos(i*2.4)*.05,.2+(i%3)*.012,Math.sin(i*2.4)*.05);s.rotation.set(Math.sin(i*2.4)*.3,0,-Math.cos(i*2.4)*.3);g.add(s)}return g}
const CIBI={a:fascio,h:torrone,f:torrone,s:torrone,r:chitarra};

// ---- what flies from you (arrosticini) and at you: a speech bubble from the gossip, a woollen scarf rolled up
const mkShot=()=>{const g=new THREE.Group(),s=spiedino(std(0x9a3c14,.5,0,glow(0x5a1a04,.9)),std(0xf4e0a8,.7,0,glow(0x8a7040,.8)),1.25);s.rotation.z=-Math.PI/2;g.add(s,glowS(0xff9030,.28));return g};
const mkBolt=()=>{const g=new THREE.Group(),bla=new THREE.Group(),sciarpa=new THREE.Group();
  const nuvola=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('BLA!',64,48,'#ffffff','#5a1a6a',20),depthWrite:false}));nuvola.scale.set(.38,.28,1);bla.add(nuvola,glowS(0xe0a8ff,.3));
  const lana=std(0xc81a2a,.9,0,glow(0x6a0a10,.8)),bianco=std(0xf4f0e8,.9,0,glow(0x6a6a68,.6));for(const [r,m]of[[.09,lana],[.055,bianco]]){const t=new THREE.Mesh(new THREE.TorusGeometry(r,.032,7,16),m);sciarpa.add(t)}sciarpa.add(box(.05,.16,.04,lana,.07,-.11,0),glowS(0xff8070,.25));
  g.add(bla,sciarpa);g.userData={aqm:bla,aqf:sciarpa};return g};

// ---- the voices
export const GRIDA={aqm:['Lo sai che ha detto la cognata?','Io non parlo, ma…','A Sant’Agnese se sa tutto!','Quillu me lo ricordo da fricu!'],
  aqf:['Chiudi quella porta!','Ad agosto, col piumino!','Che fricchio, quatrà!','La maglia di lana, l’hai messa?']};
const grido=(k,quando=1)=>{if(Math.random()>quando)return;const q=frase(GRIDA[k]);talk(q);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

// ---- the landmarks
let FX=null;
const guglia=(m,r,h,x,y,z,lati=4)=>{const o=new THREE.Mesh(new THREE.ConeGeometry(r,h,lati),m);o.position.set(x,y+h/2,z);if(lati===4)o.rotation.y=Math.PI/4;return o};
function cupola(put,x,y,z,r,tamburo,piombo,pietra,buio){
  put(cyl(r,r,tamburo,pietra,x,y+tamburo/2,z,16));for(let i=0;i<8;i++){const a=i*Math.PI/4;const f=box(.05,tamburo*.55,r*.3,buio,x+Math.cos(a)*r,y+tamburo*.5,z+Math.sin(a)*r);f.rotation.y=-a;put(f)}
  put(cyl(r*1.08,r*1.08,.12,pietra,x,y+tamburo,z,16));
  const c=new THREE.Mesh(new THREE.SphereGeometry(r*.98,16,8,0,Math.PI*2,0,Math.PI/2),piombo);c.position.set(x,y+tamburo,z);c.scale.y=1.15;put(c);
  put(cyl(r*.2,r*.22,.4,pietra,x,y+tamburo+r*1.2,z,8));put(guglia(piombo,r*.24,.4,x,y+tamburo+r*1.2+.2,z,8));put(box(.04,.34,.04,buio,x,y+tamburo+r*1.2+.72,z));put(box(.2,.04,.04,buio,x,y+tamburo+r*1.2+.76,z))}

// the cathedral stands out from its flat front as in its photo: four Ionic columns under the pediment, the cornices,
// the balustrade and the two belfries with their little domes. (u,v) are the photo's measures, the front faces +x
function duomo(put,{bianco,pietra,buio,ferro,piombo}){
  const Z=u=>18.5+(440-u)/110,Y=v=>(960-v)/110,X=29,fascia=(u0,u1,v0,v1,sporge,m)=>put(box(sporge,Y(v0)-Y(v1),(u1-u0)/110,m,X+sporge/2,(Y(v0)+Y(v1))/2,Z((u0+u1)/2)));
  for(const u of[240,358,560,665]){put(cyl(.17,.2,Y(615)-Y(935),bianco,X+.2,(Y(615)+Y(935))/2,Z(u),14));fascia(u-30,u+30,935,960,.44,pietra);fascia(u-32,u+32,600,618,.44,bianco);
    for(const l of[-24,24]){const v=cyl(.07,.07,.42,bianco,X+.2,Y(622),Z(u+l),10);v.rotation.z=Math.PI/2;put(v)}}
  for(const u of[88,792])fascia(u-24,u+24,600,960,.1,bianco);
  fascia(55,825,575,600,.34,bianco);fascia(55,825,540,575,.26,pietra);fascia(45,835,515,540,.46,bianco);
  const t=new THREE.Shape(),mezzo=(710-205)/220,alto=Y(422)-Y(515);t.moveTo(-mezzo,0);t.lineTo(mezzo,0);t.lineTo(0,alto);t.lineTo(-mezzo,0);
  const timpano=new THREE.Mesh(new THREE.ExtrudeGeometry(t,{depth:.24,bevelEnabled:false}),pietra);timpano.rotation.y=Math.PI/2;timpano.position.set(X,Y(515),Z(457));put(timpano);
  for(const s of[-1,1]){const lato=box(.36,.09,Math.hypot(mezzo,alto),bianco,X+.18,Y(515)+alto/2,Z(457)+s*mezzo/2);lato.rotation.x=s*Math.atan2(alto,mezzo);put(lato)}
  fascia(55,825,268,290,.28,bianco);fascia(394,522,720,735,.22,bianco);
  // the balustrade between the belfries, with the stone of 1928 in the middle
  for(let u=262;u<=626;u+=17)put(cyl(.035,.045,.3,bianco,X-.1,6.62,Z(u),8));put(box(.18,.07,3.4,bianco,X-.1,6.81,Z(440)));put(box(.2,.36,1,pietra,X-.1,6.66,Z(445)));
  for(const u of[157,723]){const z=Z(u),x=X-.85,base=6.45,l=1.6;
    put(box(l+.16,.14,l+.16,bianco,x,base+.07,z));for(const dx of[-1,1])for(const dz of[-1,1])put(box(.42,1.3,.42,pietra,x+dx*(l/2-.21),base+.75,z+dz*(l/2-.21)));
    put(box(l-.1,.34,l-.1,pietra,x,base+1.42,z));put(box(l+.24,.12,l+.24,bianco,x,base+1.65,z));put(cyl(.2,.3,.36,ferro,x,base+1,z,10));
    for(const dz of[-.24,0,.24])put(cyl(.035,.045,.26,bianco,X-.08,base+.27,z+dz,8));put(box(.12,.06,l-.8,bianco,X-.08,base+.42,z));
    const c=new THREE.Mesh(new THREE.SphereGeometry(.56,16,8,0,Math.PI*2,0,Math.PI/2),piombo);c.position.set(x,base+1.71,z);c.scale.y=.75;put(c);
    put(box(.04,.4,.04,buio,x,base+2.32,z));put(box(.04,.04,.22,buio,x,base+2.38,z))}}

// the Fontana delle 99 Cannelle: 99 heads on three walls, each in its own panel and spouting into the basin below
function fontana(put,{bianco,pietra,buio}){
  const acqua=std(0x1f8ac8,.15,.3,glow(0x0a4a70,.8)),getto=std(0x7ad0ff,.1,0,glow(0x2a90d0,.8)),testa=std(0xa8987a,.9),scuro=std(0x6a5c48,.9),vasca=std(0xb8aa90,.9);
  // each wall: where it starts, the way it runs, the way into the court, its length, how many spouts
  for(const [x0,z0,ax,az,nx,nz,L,n]of[[3,8,0,1,1,0,8,31],[3,8,1,0,0,1,9,34],[3,16,1,0,0,-1,9,34]]){
    const metti=(u,fuori,y,largo,alto,prof,m)=>put(box(ax?largo:prof,alto,ax?prof:largo,m,x0+ax*u+nx*fuori,y,z0+az*u+nz*fuori)),
      palla=(u,fuori,y,r,m,sy=1)=>{const o=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),m);o.position.set(x0+ax*u+nx*fuori,y,z0+az*u+nz*fuori);o.scale.y=sy;put(o)};
    metti(L/2,.08,2.36,L,.16,.3,bianco);metti(L/2,.04,1.19,L,.1,.12,bianco);metti(L/2,.04,1.03,L,.06,.08,pietra);
    for(let u=0;u<=L+.01;u+=L/4)metti(u,.05,1.75,.14,1.05,.12,bianco);
    // the basin, its rim and the step in front of it
    metti(L/2,.13,.2,L,.26,.4,vasca);metti(L/2,.43,.15,L,.3,.07,vasca);metti(L/2,.2,.29,L,.02,.4,acqua);metti(L/2,.55,.035,L,.07,.16,pietra);
    const passo=(L-.3)/n;
    for(let i=0;i<=n;i++)metti(.15+i*passo,.025,.74,.035,.46,.07,bianco);
    for(let i=0;i<n;i++){const u=.15+(i+.5)*passo,k=(i*7)%3;
      palla(u,.03,.76,.072,testa,1.15);palla(u,.095,.75,.022,scuro);
      for(const s of[-1,1]){palla(u+s*.028,.092,.79,.012,buio);if(k)palla(u+s*.056,.04,.84,k===1?.028:.02,testa,k===1?1:2)}
      palla(u,.09,.71,.018,buio);metti(u,.12,.64,.028,.14,.028,getto);metti(u,.17,.45,.028,.3,.028,getto)}}
  // the coat of arms of the city over the middle of the end wall: the crowned eagle
  put(box(.1,.82,.7,bianco,3.05,1.75,12));put(box(.04,.34,.14,buio,3.12,1.72,12));put(box(.04,.1,.1,buio,3.12,1.95,12));
  for(const s of[-1,1]){const a=box(.04,.12,.26,buio,3.12,1.8,12+s*.17);a.rotation.x=-s*.5;put(a)}
  put(box(.04,.07,.2,std(0xd8a830,.4,.6),3.12,2.06,12))}

// the Anime Sante: a concave front in two orders of columns, its ends coming forward into the square
function suffragio(put,{bianco,pietra}){
  const curva=x=>22.96-.55*((x-34.5)/2.5)**2;
  const velo=new THREE.PlaneGeometry(5,4.75,20,1),p=velo.attributes.position;
  for(let i=0;i<p.count;i++)p.setZ(i,22.96-curva(34.5-p.getX(i)));
  velo.computeVertexNormals();const map=new THREE.CanvasTexture(aqSuffragio.c);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=4;
  const muro=new THREE.Mesh(velo,new THREE.MeshStandardMaterial({map,roughness:.92}));muro.rotation.y=Math.PI;muro.position.set(34.5,2.375,22.96);muro.receiveShadow=true;WORLD.add(muro);
  for(const x of[32.05,36.95])put(box(.12,4.75,23-curva(x),pietra,x,2.375,(23+curva(x))/2));
  // a moulding that follows the curve
  const cornice=(y,alto,sporge,m,mezzo=2.55)=>{for(let i=0;i<12;i++){const a=34.5-mezzo+i*mezzo/6,b=a+mezzo/6,za=curva(a),zb=curva(b),o=box(Math.hypot(b-a,zb-za)+.02,alto,sporge,m,(a+b)/2,y,(za+zb)/2-sporge/2);o.rotation.y=-Math.atan2(zb-za,b-a);put(o)}};
  const colonna=(dx,y0,y1,r)=>{const x=34.5+dx,z=curva(x)-r-.03;put(cyl(r*.86,r,y1-y0-.2,bianco,x,(y0+y1)/2,z,12));put(box(r*2.6,.1,r*2.6,pietra,x,y0+.05,z));put(box(r*2.7,.11,r*2.7,bianco,x,y1-.055,z))};
  for(const s of[-1,1]){for(const d of[.72,1.82,2.3])colonna(s*d,.2,2.6,.12);for(const d of[.66,1.6])colonna(s*d,3.05,4.4,.095)}
  cornice(.1,.2,.3,pietra);cornice(2.7,.2,.34,bianco);cornice(2.88,.16,.22,pietra);cornice(2.99,.09,.38,bianco);cornice(4.5,.18,.28,bianco);cornice(4.69,.13,.36,bianco);
  // the curved gable over the door, and the triangular one on top
  const arco=new THREE.Mesh(new THREE.TorusGeometry(.62,.075,6,16,Math.PI*.7),bianco);arco.rotation.z=Math.PI*.15;arco.position.set(34.5,1.3,curva(34.5)-.12);put(arco);
  for(const s of[-1,1])put(box(.11,1.3,.14,bianco,34.5+s*.55,.85,curva(34.5)-.09));
  const t=new THREE.Shape();t.moveTo(-1.2,0);t.lineTo(1.2,0);t.lineTo(0,.7);t.lineTo(-1.2,0);const f=new THREE.Mesh(new THREE.ExtrudeGeometry(t,{depth:.2,bevelEnabled:false}),pietra);f.position.set(34.5,4.75,curva(34.5)-.2);put(f);
  for(const s of[-1,1]){const lato=box(Math.hypot(1.2,.7),.08,.3,bianco,34.5+s*.6,5.11,curva(34.5)-.13);lato.rotation.z=-s*Math.atan2(.7,1.2);put(lato)}
  for(const s of[-1,1]){const voluta=new THREE.Mesh(new THREE.TorusGeometry(.55,.08,6,12,Math.PI/2),bianco);voluta.position.set(34.5+s*2.4,3.62,curva(34.5+s*2.1)-.06);voluta.rotation.z=s>0?Math.PI/2:0;put(voluta)}}

export function buildLAquila3d(){XMAT.color.setRGB(2.5,2.7,3.4);   // the door cell is lit a shade darker than the front around it
  const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const bianco=std(0xf2ecde,.85),pietra=std(0xe2d8c0,.9),rosa=std(0xd8968c,.85),piombo=std(0x6a727c,.55,.5),buio=std(0x2a2420,.95),coppo=std(0xa8603a,.8),ferro=std(0x2a2824,.5,.7),verde=std(0x2a5a34,.95),neve=std(0xfafcff,.6);
  duomo(put,{bianco,pietra,buio,ferro,piombo});
  // ---- the Anime Sante: the great round dome
  cupola(put,34.5,4.75,24.6,1.35,1.3,piombo,bianco,buio);suffragio(put,{bianco,pietra});
  // ---- San Bernardino: its dome behind the flat front
  cupola(put,58.6,6.5,14.5,1.2,.9,std(0x4a4c52,.6,.4),pietra,buio);
  // ---- Collemaggio: the cross on the flat top, the squat eight-sided tower at the right end of the front
  {put(box(.07,.7,.07,ferro,56.1,5.25,44.5));put(box(.07,.07,.34,ferro,56.1,5.38,44.5));
    put(cyl(1.05,1.05,2.5,pietra,56.6,1.25,49,8));put(cyl(1.2,1.2,.24,bianco,56.6,2.6,49,8));put(cyl(1.14,1.14,.3,pietra,56.6,2.85,49,8));
    for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8,f=box(.05,.3,.26,buio,56.6+Math.cos(a)*1.02,2.3,49+Math.sin(a)*1.02);f.rotation.y=-a;put(f)}}
  fontana(put,{bianco,pietra,buio});
  for(const m of mergeByMat(list))WORLD.add(m);
  // ---- the braziers: a long trough of embers, the skewers lined up over them
  {const g=new THREE.Group(),brace=std(0xff6a14,.6,0,glow(0xd83a04,1.4)),carne=std(0x8a3414,.55,0,glow(0x3a1004,.5)),legno=std(0xe8d8a8,.8),cenere=std(0x3a3430,.9);
    BRACI.forEach(([x,y],i)=>{const viva=accese().includes(BRACI[i]);g.add(box(.62,.08,.22,ferro,x,.34,y),box(.56,.04,.16,viva?brace:cenere,x,.39,y));for(const dx of[-.27,.27])g.add(box(.04,.32,.18,ferro,x+dx,.16,y));
      for(let k=0;k<7;k++){const s=spiedino(carne,legno,.8);s.position.set(x-.24+k*.08,.45,y-.03);s.rotation.x=Math.PI/2;g.add(s)}});
    const tutto=bake(g);WORLD.add(tutto);hitScan(tutto);
    for(const [x,y]of accese()){const a=glowS(0xff8a20,1.3);a.position.set(x,.55,y);WORLD.add(a)}}
  // ---- the open door of the basilica: glow, arrow and sign
  const F=new THREE.Group(),halo=glowS(0xffa030,2.4);halo.position.set(55.8,1.1,44.5);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cono=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cono.rotation.x=Math.PI;ar.add(cono,box(.15,.4,.15,gm,0,.4,0));ar.position.set(55.5,2.1,44.5);
  const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(55.5,3.1,44.5);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);
  FX={door:F,fumo:0}}

// run once, in the order listed in main.js
export function avvia(){
CGLB.aq=['orso','malalingua','freddoloso','aquila','zafferano'];
{const W=MODELS.w,uomo=(n,h)=>()=>fromGLB(n,W,h,true);Object.assign(MODELS,{aqo:uomo('orso',1.26),aqm:uomo('malalingua',1.2),aqf:uomo('freddoloso',1.22),aqa:()=>fromGLB('aquila',MODELS.ga,1.05)})}
const C=CITIES.aq;C.vl=GRIDA;C.mkShot=mkShot;C.mkBolt=mkBolt;
// ---- props: the twin fountains of piazza Duomo, the flower bed and the firs of the Villa, the market stalls
Object.assign(PROPS,{
  aqdantino(){const g=new THREE.Group(),st=std(0xe6dcc0,.85),sc=std(0xc4b490,.95),bronzo=std(0x4a6a54,.4,.7),w=std(0x4aa8d8,.15,.1,glow(0x0a4a70,.5));
    g.add(cyl(.55,.6,.22,st,0,.11,0,24),cyl(.62,.62,.05,sc,0,.24,0,24),cyl(.5,.5,.02,w,0,.265,0,24),cyl(.12,.17,.5,sc,0,.5,0,10),cyl(.3,.1,.1,st,0,.78,0,18),cyl(.25,.25,.015,w,0,.835,0,18));
    // the bronze youth with a great bowl on his shoulder
    for(const z of[-.05,.05])g.add(cyl(.028,.034,.3,bronzo,0,.98,z,8));g.add(cyl(.07,.055,.26,bronzo,0,1.25,0,10),sph(.06,bronzo,0,1.45,0),cyl(.17,.08,.07,bronzo,-.03,1.58,.08,14));
    for(const z of[-.09,.09]){const b=cyl(.022,.022,.24,bronzo,0,1.4,z,6);b.rotation.x=z<0?.5:-.5;g.add(b)}return bake(g)},
  aqfiorita(){const g=new THREE.Group(),st=std(0xd8d0bc,.9),erba=std(0x3a7a2a,.95),viola=std(0x9a3ab0,.7,0,glow(0x3a0a4a,.4));g.add(cyl(.46,.5,.14,st,0,.07,0,22),cyl(.4,.4,.05,erba,0,.16,0,22));for(let i=0;i<22;i++){const a=i*2.4,d=.05+(i%5)*.075;g.add(sph(.035,viola,Math.cos(a)*d,.22,Math.sin(a)*d))}return bake(g)},
  aqabete(){const g=new THREE.Group(),tronco=std(0x5a3a1a,.95),v=std(0x24502e,.95);g.add(cyl(.09,.12,.6,tronco,0,.3,0,8));for(let i=0;i<4;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.55-i*.1,.62,10),v);c.position.y=.82+i*.38;g.add(c)}return bake(g)},
  aqbanco(){const g=new THREE.Group(),legno=std(0x8a5a2a,.85),telo=std(0x2a7a4a,.8),telo2=std(0xf4f0e8,.8),col=[std(0xf4d878,.6),std(0xc81a20,.6),std(0x6a3414,.6),std(0x8a2a9a,.6)];
    g.add(box(.56,.04,.4,legno,0,.42,0));for(const x of[-.25,.25])for(const z of[-.17,.17])g.add(box(.035,.9,.035,legno,x,.45,z));for(let i=0;i<5;i++)g.add(box(.124,.04,.5,i%2?telo2:telo,-.248+i*.124,.92,0));
    for(let i=0;i<8;i++)g.add(sph(.045,col[i%4],-.2+(i%4)*.13,.48,i<4?-.07:.09));return bake(g)}});
Object.assign(WAKE,{aqo:()=>{snd(110,.45,'sawtooth',.1,-30);noise(.3,.14,500,120)},aqm:()=>{snd(620,.12,'square',.05,220);grido('aqm')},aqf:()=>{snd(240,.2,'triangle',.07,-60);grido('aqf')},aqa:()=>snd(1900,.3,'sawtooth',.05,-900)});
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='aq'){const q=C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q)}}}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='aq'||it.k==='q')return mi(it);it.m=(CIBI[it.k]||torrone)();it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0xffc060:0xff90a0,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
C.pickUp=function(it){if(it.k!=='r'||P.hp>=100)return false;P.hp=100;it.got=true;stato.say(C.txt.full,2);[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
C.onNew=avviaFreddo;
{const f=stato.frame;stato.frame=function(now){if(stato.state!=='play')chiudiFreddo();f(now)}}
C.onUpdate=muoviFreddo;
C.onRender=function(t){if(!FX)return;
  // smoke rising from the braziers near you
  if(stato.state==='play'&&t>FX.fumo){FX.fumo=t+.18;for(const [x,y]of accese())if(Math.hypot(x-P.x,y-P.y)<12)stato.parts.push({x:x+(Math.random()-.5)*.4,y,z:.55,vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2,vz:.55,life:1.3,col:0xffd8d4cc,g:-.1})}
  const D=FX.door;D.visible=stato.doorOpen;if(stato.doorOpen){D.userData.ar.position.y=2.1+Math.sin(t*4)*.18;D.userData.ar.rotation.y=t*2;D.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}};
}

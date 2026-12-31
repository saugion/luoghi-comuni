import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, snd, noise, updHud} from '../../motore/04-stato-audio-input.js';
import {WORLD, LBL, box, cyl, sph, mergeByMat, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {CGLB} from '../../motore/14-caricamento.js';
import {pgFacciataPriori, pgPriori, pgPiedeRocca, PRIORI_ALTO} from './01-dati.js';
import {piede} from '../../motore/29-case.js';
import {avviaSassi, muoviSassi, disegnaSassi} from './04-sassaiola.js';

const glow=(c,k=.35)=>({emissive:c,emissiveIntensity:k});
const luce=(c,r=.55,k=.22)=>std(c,r,0,glow(c,k));

// ---- food: torta al testo, porchetta, hot chocolate, tagliatelle with truffle; the box of chocolate kisses
const piattino=(g,r=.24)=>g.add(cyl(r,r*.82,.03,std(0xf4f0e4,.5),0,.02,0,24));
function torta(){const g=new THREE.Group(),crosta=luce(0xd8a04c),segno=luce(0x8a4a14),prosciutto=luce(0xc85a68),verde=luce(0x4a7a2a);piattino(g);
  for(const [y,m,r]of[[.055,crosta,.17],[.09,prosciutto,.165],[.105,verde,.15],[.135,crosta,.17]])g.add(cyl(r,r,.03,m,0,y,0,24));for(let i=0;i<6;i++)g.add(box(.07,.006,.014,segno,Math.cos(i*1.3)*.08,.153,Math.sin(i*1.3)*.08));return bake(g)}
function porchetta(){const g=new THREE.Group(),cotenna=luce(0x9a4a14,.35),carne=luce(0xe8b890),erbe=luce(0x3a6a22);piattino(g);
  for(let i=0;i<3;i++){const x=-.09+i*.09,a=cyl(.1,.1,.055,cotenna,x,.13,0,20),b=cyl(.082,.082,.058,carne,x,.13,0,20),c=cyl(.025,.025,.06,erbe,x,.13,0,12);for(const m of[a,b,c])m.rotation.z=Math.PI/2+i*.12;g.add(a,b,c)}return bake(g)}
function cioccolata(){const g=new THREE.Group(),tazza=std(0xf8f4ee,.25,0,glow(0x3a3a34,.4)),cacao=luce(0x4a2208,.3),panna=luce(0xfaf4e8);piattino(g,.15);
  g.add(cyl(.09,.07,.14,tazza,0,.1,0,18),cyl(.078,.078,.012,cacao,0,.172,0,18),sph(.04,panna,.01,.19,0));const m=new THREE.Mesh(new THREE.TorusGeometry(.045,.012,8,16),tazza);m.position.set(.1,.1,0);g.add(m);return bake(g)}
function tartufo(){const g=new THREE.Group(),pasta=luce(0xe8b850),nero=luce(0x2a1a10,.8,.15);piattino(g,.28);
  for(let i=0;i<14;i++){const t=new THREE.Mesh(new THREE.TorusGeometry(.04+(i%3)*.03,.014,6,18),pasta);t.position.set(Math.cos(i*2.4)*.07,.06+(i%4)*.014,Math.sin(i*2.4)*.07);t.rotation.set(Math.PI/2+(i%2?.3:-.3),0,i);g.add(t)}
  for(let i=0;i<9;i++)g.add(sph(.022,nero,Math.cos(i*2)*.09*(i%3)/2,.14,Math.sin(i*2)*.09));return bake(g)}
// a chocolate kiss in its silver paper with blue stars, the two ends twisted
function bacio(r){const g=new THREE.Group(),carta=std(0xd0d4e0,.3,.6,glow(0x40445a,.6)),blu=std(0x1a3a9a,.5,0,glow(0x0a1a6a,.7));const c=sph(r,carta,0,0,0);c.scale.set(1,.85,1);g.add(c);
  for(let i=0;i<6;i++){const a=i*1.05;g.add(sph(r*.18,blu,Math.cos(a)*r*.93,(i%2?.3:-.2)*r,Math.sin(a)*r*.93))}
  for(const s of[-1,1]){const coda=new THREE.Mesh(new THREE.ConeGeometry(r*.55,r*.8,8),carta);coda.position.x=s*r*1.25;coda.rotation.z=s*Math.PI/2;g.add(coda)}return g}
function scatola(){const g=new THREE.Group(),blu=luce(0x1a3a9a,.6,.3),oro=luce(0xd8a830,.35);g.add(box(.34,.12,.26,blu,0,.07,0),box(.36,.02,.06,oro,0,.14,0),box(.06,.022,.28,oro,0,.14,0));
  for(let i=0;i<5;i++){const b=bacio(.045);b.position.set(-.12+i*.06,.18,i%2?.06:-.05);b.rotation.y=i;g.add(b)}return g}
const CIBI={a:scatola,h:torta,f:porchetta,s:cioccolata,r:tartufo};

// ---- what flies from you (chocolate kisses) and at you: salt from the fan, notes, chocolate bars
const mkShot=()=>{const g=new THREE.Group();g.add(bacio(.065),glowS(0x90a8ff,.3));return g};
const mkBolt=()=>{const g=new THREE.Group(),sale=new THREE.Group(),nota=new THREE.Group(),tavoletta=new THREE.Group(),cubo=new THREE.Group();
  sale.add(box(.14,.17,.1,std(0xf4f0e4,.8,0,glow(0x505048,.8))),box(.145,.05,.105,std(0x1a3a9a,.5,0,glow(0x0a1a6a,.8))),glowS(0xfff0e0,.3));
  const viola=std(0x6a2a9a,.4,0,glow(0x6a2a9a,1)),testa=sph(.055,viola,0,0,0);testa.scale.set(1.3,1,1);nota.add(testa,box(.018,.2,.018,viola,.055,.1,0),box(.09,.035,.018,viola,.09,.19,0),glowS(0xc080ff,.3));
  const fondente=std(0x4a2208,.3,0,glow(0x3a1a04,.9));tavoletta.add(box(.2,.035,.14,fondente));for(const x of[-.06,0,.06])for(const z of[-.035,.035])tavoletta.add(box(.05,.02,.05,fondente,x,.027,z));tavoletta.add(glowS(0xffb060,.28));
  cubo.add(box(.11,.11,.11,fondente),box(.116,.03,.116,std(0xf0c860,.35,.6,glow(0x6a4a10,.8))),glowS(0xffd060,.28));
  g.add(sale,nota,tavoletta,cubo);g.userData={ptr:sale,pjz:nota,ptu:tavoletta,pdc:cubo};return g};

// ---- the voices
export const GRIDA={ptr:['A Perugini, ’ndo scappate?','Forza Ternana!','Er pane vostro nun sa de gnente!','Terni è mejo!'],
  pjz:['Senti che swing!','Questo è un assolo!','Uan, ciù, tri, for!','Non applaudite ancora!'],
  ptu:['Assaggio gratis?','Ne prendo sei buste!','Dov’è lo stand del fondente?','Sono in fila da tre ore!'],
  pdc:['Consegna di cioccolato!','Firmi qui, prego!']};
const grido=(k,quando=1)=>{if(Math.random()>quando)return;const q=frase(GRIDA[k]);talk(q);if(stato.msgT<=0)stato.say('«'+q+'»',1.8)};

// ---- the landmarks
let FX=null;
const tela=(testo,w,h,sfondo,colore,corpo)=>new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:LBL(testo,128,Math.round(128*h/w),sfondo,colore,corpo),emissive:0x302418}));

// a wall with a round arch through it, along x: from -L to L, the opening 2l wide springing at su, alto high
function arcata(m,L,l,su,alto,spesso,giu=0){const s=new THREE.Shape();s.moveTo(-L,giu);s.lineTo(-l,giu);s.lineTo(-l,su);s.absarc(0,su,l,Math.PI,0,true);s.lineTo(l,giu);s.lineTo(L,giu);s.lineTo(L,alto);s.lineTo(-L,alto);s.lineTo(-L,giu);
  const g=new THREE.ExtrudeGeometry(s,{depth:spesso,bevelEnabled:false});g.translate(0,0,-spesso/2);return new THREE.Mesh(g,m)}
// a tower that narrows as it rises
function torre(m,w,d,h,x,z){const g=new THREE.BoxGeometry(w,h,d),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0){p.setX(i,p.getX(i)*.88);p.setZ(i,p.getZ(i)*.88)}g.computeVertexNormals();const o=new THREE.Mesh(g,m);o.position.set(x,h/2,z);return o}

export function buildPerugia3d(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()]);return m};
  const travertino=std(0xd8ccb0,.9),scuro=std(0xa89a7c,.95),concio=std(0x8a7c62,.95),bianco=std(0xf2ece0,.7),rosa=std(0xc88a80,.8),mattone=std(0xa86040,.9),tegola=std(0x9a4e30,.8),nero=std(0x22222a,.8),bronzo=std(0x3a5248,.45,.65),vivo=luce(0x5a7a64,.45,.35),ferro=std(0x2c2e36,.45,.75);
  // ---- the Arco Etrusco: two towers of great blocks narrowing upwards, the arch, the frieze of shields, the upper arch;
  // on the east tower the Renaissance loggia and the little fountain at its foot
  {const z=12,alto=5;
    for(const x of[23.5,30.5]){put(torre(travertino,3,2,alto,x,z));
      for(let y=.45;y<alto;y+=.45){const k=1-.12*y/alto;put(box(3*k+.03,.03,2*k+.03,scuro,x,y,z))}
      put(box(2.8,.14,1.9,concio,x,alto+.07,z))}
    const porta=arcata(travertino,2.05,1.5,2.0,3.7,1.3);porta.position.set(27,0,z);put(porta);
    for(const s of[-1,1])for(let i=0;i<=12;i++){const a=Math.PI*i/12,c=box(.3,.16,.07,i%2?scuro:concio,27+Math.cos(a)*1.66,2+Math.sin(a)*1.66,z+s*.68);c.rotation.z=a-Math.PI/2;put(c)}
    for(const s of[-1,1]){for(let i=0;i<6;i++){const x=25.5+i*.6;const scudo=cyl(.13,.13,.05,concio,x,3.98,z+s*.6,14);scudo.rotation.x=Math.PI/2;put(scudo);put(box(.09,.34,.08,scuro,x+.3,3.98,z+s*.6))}}
    put(box(4.1,.56,1.14,travertino,27,3.98,z));put(box(4.2,.14,1.45,scuro,27,3.66,z));put(box(4.2,.14,1.4,scuro,27,4.32,z));
    const su=arcata(travertino,1.45,.95,4.45,5.6,.9,4.35);su.position.set(27,0,z);put(su);
    for(const d of[-1.25,1.25])for(const s of[-1,1])put(box(.22,1.2,.08,scuro,27+d,5,z+s*.48));put(box(3.3,.16,1.1,concio,27,5.68,z));
    for(const [testo,y,h,dz]of[['COLONIA VIBIA',4.55,.28,.66],['AUGUSTA PERUSIA',3.68,.2,.74]]){const s=tela(testo,2.6,h,'#c8bc9c','#3a2c1c',h>.25?11:8);s.position.set(27,y,z-dz);s.rotation.y=Math.PI;WORLD.add(s)}
    // the loggia
    for(let i=0;i<4;i++)put(cyl(.09,.1,1.1,bianco,29.5+i*.67,5.69,z-.7,12));
    put(box(2.5,.16,.3,bianco,30.5,6.32,z-.7));put(box(2.5,.12,.34,bianco,30.5,5.16,z-.72));put(box(2.7,.14,2,tegola,30.5,6.5,z));put(box(2.5,1.2,.2,mattone,30.5,5.74,z+.5));
    put(box(1.1,.34,.24,bianco,30.6,.17,z-1.06));put(box(.96,.03,.16,std(0x4aa8d8,.15,.1,glow(0x0a4a70,.5)),30.6,.345,z-1.07));put(box(.8,.7,.08,travertino,30.6,.75,z-1.0))}
  // ---- Palazzo Gallenga: the cornice and the tiled roof behind the square
  put(box(16.4,.2,.5,bianco,25,4.1,3.9));put(box(16.6,.24,3.2,tegola,25,4.32,2.5));for(let x=17.5;x<33;x+=1)put(box(.18,.16,.4,bianco,x,3.92,3.95));
  // ---- the aqueduct: a walk on arches over the roofs, with its parapets
  {for(const x of[10.08,11.92])for(let z=14.5;z<24;z+=1){put(box(.16,.3,1,concio,x,.15,z));put(box(.22,.06,1.02,travertino,x,.33,z))}}
  // ---- the Cathedral: roof, bell tower, the portal and the pulpit on the side that faces the square
  {put(box(11.2,.2,6.2,tegola,22.5,4.3,31));put(box(9.5,.8,4,std(0xb8a284,.95),22.5,4.8,31));put(box(9.8,.18,4.6,tegola,22.5,5.28,31));
    put(box(1.8,4,1.8,std(0xb8a284,.95),18.2,6,29.2));put(box(2,.18,2,travertino,18.2,8.06,29.2));const guglia=torre(tegola,1.8,1.8,.9,18.2,29.2);guglia.position.y=8.6;put(guglia);
    for(const s of[-1,1]){put(box(.32,.9,.04,nero,18.2,7.3,29.2+s*.92));put(box(.04,.9,.32,nero,18.2+s*.92,7.3,29.2))}
    // the pulpit of San Bernardino and the statue of pope Julius III by the door
    put(cyl(.42,.2,.35,bianco,25.6,1.62,34.12,8));put(cyl(.45,.45,.08,rosa,25.6,1.83,34.12,8));
    put(box(.9,.5,.4,travertino,20.8,2.2,34.15));put(cyl(.14,.22,.55,bronzo,20.8,2.72,34.18,10));put(sph(.12,bronzo,20.8,3.1,34.18));put(cyl(.01,.13,.16,bronzo,20.8,3.26,34.18,8))}
  // ---- the Fontana Maggiore: two polygonal basins of white and pink marble and the bronze cup with its three figures
  {const x=22.5,z=37.5,acqua=std(0x4aa8d8,.15,.1,glow(0x0a4a70,.5));
    put(cyl(1.46,1.48,.09,travertino,x,.045,z,25));put(cyl(1.34,1.36,.09,travertino,x,.135,z,25));
    put(cyl(1.14,1.14,.44,bianco,x,.4,z,25));put(cyl(1.2,1.2,.07,rosa,x,.65,z,25));put(cyl(1.06,1.06,.02,acqua,x,.695,z,25));
    for(let i=0;i<25;i++){const a=i*Math.PI*2/25,px=x+Math.cos(a)*1.16,pz=z+Math.sin(a)*1.16;put(cyl(.035,.04,.44,rosa,px,.4,pz,8));const r=box(.02,.3,.2,scuro,x+Math.cos(a+.126)*1.14,.4,z+Math.sin(a+.126)*1.14);r.rotation.y=-a-.126;put(r)}
    put(cyl(.3,.36,.4,bianco,x,.86,z,12));for(let i=0;i<12;i++){const a=i*Math.PI/6;put(cyl(.035,.035,.38,bianco,x+Math.cos(a)*.6,.87,z+Math.sin(a)*.6,8))}
    put(cyl(.76,.72,.2,bianco,x,1.15,z,24));put(cyl(.8,.8,.05,rosa,x,1.27,z,24));put(cyl(.7,.7,.02,acqua,x,1.3,z,24));
    for(let i=0;i<24;i++){const a=i*Math.PI/12;put(cyl(.022,.028,.18,scuro,x+Math.cos(a)*.77,1.15,z+Math.sin(a)*.77,6))}
    put(cyl(.09,.14,.3,bianco,x,1.45,z,10));put(cyl(.34,.14,.16,bronzo,x,1.66,z,20));
    for(let i=0;i<3;i++){const a=i*2.094,px=x+Math.cos(a)*.1,pz=z+Math.sin(a)*.1;put(cyl(.035,.07,.34,bronzo,px,1.9,pz,8));put(sph(.047,bronzo,px,2.11,pz))}put(cyl(.06,.04,.09,bronzo,x,2.2,z,10))}
  // ---- Palazzo dei Priori: merlons, the tower, and over the portal the griffin and the lion with their chains
  // the palace stands above the houses round it and goes on over Via dei Priori: the plan only draws walls along
  // streets, so without these the merlons hang on nothing
  {const alto=PRIORI_ALTO-3,m=largo=>{const t=new THREE.CanvasTexture(pgPriori(false).c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;t.repeat.set(largo,alto/PRIORI_ALTO);t.offset.y=3/PRIORI_ALTO;
      return new THREE.MeshStandardMaterial({map:t,roughness:.92,side:THREE.DoubleSide,emissive:0x1c1a16})};
    for(const [x,z,largo,giro]of[[12.01,48,12,Math.PI/2],[19.99,48,12,Math.PI/2],[16,53.99,8,0]]){const o=new THREE.Mesh(new THREE.PlaneGeometry(largo,alto),m(largo));o.position.set(x,3+alto/2,z);o.rotation.y=giro;WORLD.add(o)}}
  {for(let x=12.2;x<20;x+=.57)for(const z of[42.12,53.88])put(box(.32,.4,.22,travertino,x,PRIORI_ALTO+.2,z));
    for(let z=42.6;z<54;z+=.57)for(const x of[12.12,19.88])put(box(.22,.4,.32,travertino,x,PRIORI_ALTO+.2,z));
    put(box(2,2.4,2,std(0xcabca4,.95),14,PRIORI_ALTO+1.2,44));put(box(2.2,.16,2.2,travertino,14,PRIORI_ALTO+2.46,44));for(const a of[-.8,0,.8])for(const s of[-1,1]){put(box(.3,.34,.2,travertino,14+a,PRIORI_ALTO+2.7,44+s));put(box(.2,.34,.3,travertino,14+s,PRIORI_ALTO+2.7,44+a))}
    const tex=new THREE.CanvasTexture(pgFacciataPriori().c);tex.colorSpace=THREE.SRGBColorSpace;
    const fronte=new THREE.Mesh(new THREE.PlaneGeometry(8,PRIORI_ALTO),new THREE.MeshLambertMaterial({map:tex,emissive:0x1c1a16}));fronte.position.set(16,PRIORI_ALTO/2,41.985);fronte.rotation.y=Math.PI;WORLD.add(fronte);
    // what stands in front of it is measured on the same photograph: a point of it, in metres of the map
    const fx=px=>20-(px-230)/75,fy=py=>(650-py)/75,soglia=fy(581),portale=fx(401);
    // the round flight of steps up to the portal
    for(let i=0;i<7;i++){const r=1.25-i*.11,g=new THREE.CylinderGeometry(r,r,soglia/7,24,1,false,Math.PI/2,Math.PI),o=new THREE.Mesh(g,i%2?bianco:travertino);o.position.set(portale,soglia*(i+.5)/7,41.98);put(o)}
    put(box(1.3,soglia,.1,travertino,portale,soglia/2,41.94));
    // the terrace beside them with its parapet, and on the other side the stair that climbs to the loggia, with the
    // little door under it
    put(box(fx(230)-fx(330),soglia,.3,travertino,(fx(230)+fx(330))/2,soglia/2,41.85));put(box(fx(230)-fx(330),.24,.08,rosa,(fx(230)+fx(330))/2,soglia+.12,41.72));
    {const sagoma=new THREE.Shape(),p=[[470,650],[470,562],[500,562],[598,492],[598,650]];p.forEach(([px,py],i)=>sagoma[i?'lineTo':'moveTo'](fx(px),fy(py)));
      const o=new THREE.Mesh(new THREE.ExtrudeGeometry(sagoma,{depth:.3,bevelEnabled:false}),travertino);o.position.z=41.7;put(o);
      put(box(.44,.62,.04,std(0x4a2e18,.9),fx(546),.31,41.68))}
    // the loggia: three round arches under a terrace with its parapet
    {const da=fx(600),passo=(da-12)/3,imposta=1.08,sotto=fy(512),su=fy(496);
      for(let i=0;i<3;i++){const o=arcata(travertino,passo/2,passo*.39,imposta,sotto,.3);o.position.set(12+passo*(i+.5),0,41.83);put(o)}
      put(box(da-12.04,sotto,.02,std(0x4a3a2a,1),(da+12)/2,sotto/2,41.975));
      put(box(da-12,su-sotto,.5,bianco,(da+12)/2,(su+sotto)/2,41.76));for(let x=12.1;x<da;x+=.2)put(box(.07,.22,.07,rosa,x,su+.11,41.55));put(box(da-12,.06,.1,travertino,(da+12)/2,su+.25,41.55))}
    // the griffin and the lion, both of green bronze, high above the portal
    for(const [x,leone]of[[fx(347),false],[fx(449),true]]){const z=41.72,m=vivo,prima=list.length;
      put(box(.3,.22,.34,travertino,x,2.56,41.88));const corpo=sph(.17,m,x,2.9,z);corpo.scale.set(.9,1.15,1.1);put(corpo);put(sph(.11,m,x,3.14,z-.14));
      for(const s of[-.07,.07])put(cyl(.028,.034,.24,m,x+s,2.8,z-.17,8));
      if(leone)put(sph(.14,bronzo,x,3.13,z-.09));
      else{const becco=cyl(.004,.045,.13,m,x,3.13,z-.28,8);becco.rotation.x=-Math.PI/2;put(becco);for(const s of[-1,1]){const a=box(.04,.42,.22,m,x+s*.19,3.14,z+.02);a.rotation.z=-s*.55;put(a)}}
      // round its corbel, which stands at the height of the photograph's
      const cresci=new THREE.Matrix4().makeTranslation(x,fy(400),41.9).scale(new THREE.Vector3(1.1,1.1,1)).multiply(new THREE.Matrix4().makeTranslation(-x,-2.56,-41.9));
      for(let i=prima;i<list.length;i++)list[i][1].premultiply(cresci)}}
  // ---- Piazza Italia: the cornice of the Palazzo della Provincia
  put(box(14.2,.18,.45,bianco,23,3.66,65));put(box(14.2,.16,4.2,tegola,23,3.82,67));
  // ---- Porta Marzia, as it was walled high into the bastion: the great blind arch between two tall pilasters and,
  // above, the little loggia with five figures behind its lattice parapet; the small door stays below
  {const x=35.03,z=71.5,pietra=std(0xc4b8a0,.95),ombra=std(0x6a5e50,1),muro=std(0x9e745c,.95),prima=list.length;
    put(box(.04,.75,2,muro,35,2.95,z));put(box(.14,.1,2.1,pietra,x+.04,3.36,z));
    put(box(.16,.09,2.3,pietra,x+.04,1.28,z));
    for(let i=0;i<=16;i++){const a=Math.PI*i/16,c=box(.12,.17,.15,i%2?pietra:travertino,x+(i%2)*.01,1.34+Math.sin(a)*.66,z+Math.cos(a)*.66);c.rotation.x=Math.PI/2-a;put(c)}
    put(box(.06,.28,.18,pietra,x,1.55,z));
    for(const d of[-.86,.86]){put(box(.12,1.06,.14,travertino,x+.02,1.85,z+d));put(box(.14,.08,.19,pietra,x+.02,2.4,z+d))}
    for(const d of[-.55,0,.55])put(box(.08,.15,.13,ombra,x+.01,d?1.98:2.14,z+d));
    put(box(.18,.09,1.92,travertino,x+.05,2.45,z));put(box(.02,.56,1.82,ombra,x,2.77,z));put(box(.18,.1,1.92,travertino,x+.05,3.11,z));
    for(let i=0;i<6;i++){const zz=z-.85+i*.34;put(box(.09,.56,.07,travertino,x+.08,2.77,zz));if(i<5){const c=zz+.17;put(cyl(.05,.085,.2,pietra,x+.05,2.82,c,8));put(sph(.06,pietra,x+.05,2.98,c));
      put(box(.03,.03,.3,travertino,x+.1,2.69,c));for(const k of[-1,1]){const l=box(.02,.02,.31,travertino,x+.09,2.59,c);l.rotation.x=k*.55;put(l)}}}
    const s=tela('AUGUSTA PERUSIA',1.4,.13,'#c4b8a0','#3a2c1c',9);s.position.set(x+.11,2.45,z);s.rotation.y=Math.PI/2;WORLD.add(s);
    // the steps up to the door from the sloping street
    for(let i=0;i<4;i++)put(box(.12,.075,.6+i*.06,i%2?concio:travertino,x+.03+i*.11,-.04-.08*i,z));
    // as wide against its little door as in the photograph
    const largo=new THREE.Matrix4().makeTranslation(0,0,z).scale(new THREE.Vector3(1,1,1.4)).multiply(new THREE.Matrix4().makeTranslation(0,0,-z));
    for(let i=prima;i<list.length;i++)list[i][1].premultiply(largo)}
  // ---- inside the Rocca, as in the photograph: round arches in the brickwork and the old cannons hung on the walls
  {const buio=std(0x2a1a12,1),canna=std(0x3a2a22,.5,.6),z=72.97;
    for(const x of[16.5,22.5,28]){put(box(1,.55,.04,buio,x,.275,z));const lunetta=new THREE.Mesh(new THREE.CircleGeometry(.5,20,0,Math.PI),buio);lunetta.position.set(x,.55,z-.021);lunetta.rotation.y=Math.PI;put(lunetta);
      for(let i=0;i<=10;i++){const a=Math.PI*i/10,c=box(.13,.19,.08,concio,x+Math.cos(a)*.57,.55+Math.sin(a)*.57,z-.02);c.rotation.z=a-Math.PI/2;put(c)}}
    for(const x of[19.5,25.3])for(const d of[-.45,0,.45]){put(cyl(.055,.085,.72,canna,x+d,.68,z-.07,10));put(sph(.055,canna,x+d,1.05,z-.07));put(box(.24,.05,.05,canna,x+d,.62,z-.04))}}
  // the foot of the bastion on Via Marzia, in its own bricks: each cell stands with its house
  {const tex=new THREE.CanvasTexture(pgPiedeRocca().c);tex.colorSpace=THREE.SRGBColorSpace;const m=new THREE.MeshLambertMaterial({map:tex});
    for(let z=66;z<=74;z++){const g=new THREE.PlaneGeometry(1,.5);g.rotateY(Math.PI/2);g.translate(35.036,-.25,z+.5);
      const [px,pz]=piede(34,z),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([px,pz,1],i*3);g.setAttribute('aPiede',new THREE.BufferAttribute(a,3));
      const o=new THREE.Mesh(g,m);o.frustumCulled=false;WORLD.add(o)}}
  for(const m of mergeByMat(list))WORLD.add(m);
  sotto();
  // ---- the open gate: glow, arrow and sign
  const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(35.3,1,71.5);const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a}),cono=new THREE.Mesh(new THREE.ConeGeometry(.3,.5,4),gm);cono.rotation.x=Math.PI;ar.add(cono,box(.15,.4,.15,gm,0,.4,0));ar.position.set(35.7,2,71.5);
  const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.4,.46,1);sg.position.set(35.7,3,71.5);F.add(halo,ar,sg);F.userData={ar,halo};F.visible=false;WORLD.add(F);
  FX={door:F}}

// what is seen over the parapets: the piers and arches of the aqueduct and the roofs of the houses below. Each block
// is told where it stands, so that it rises with the street above it in one piece and its roof stays level
function sotto(){const pila=std(0x8a7c62,.95),muri=[std(0xb4a284,.95),std(0xc09a74,.95),std(0xb0704c,.95)],tegole=[std(0x9a4e30,.85),std(0xae6038,.85)],buio=std(0x4a4438,1),verde=std(0x4a6a30,1);
  const piantato=(m,x,z)=>{m.updateMatrix();const n=m.geometry.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([x,z,1],i*3);m.geometry=m.geometry.clone();m.geometry.setAttribute('aPiede',new THREE.BufferAttribute(a,3));m.frustumCulled=false;WORLD.add(m);return m};
  for(let z=14;z<24;z++){const c=z+.5;
    piantato(box(5-.02,.1,1.02,buio,9.5,-4,c),9.5,c);piantato(box(5-.02,.1,1.02,buio,12.5,-4,c),12.5,c);
    for(const x of[10.02,11.98]){const a=arcata(pila,.5,.38,-1.1,-.28,.14,-4);a.rotation.y=Math.PI/2;a.position.set(x,0,c);piantato(a,x,c)}
    // two rows of small houses on each side, and the walls that close the drop
    for(const [x,giu]of[[9.3,-1.1],[8.3,-.65],[7.45,-.25],[12.7,-1.1],[13.7,-.65],[14.55,-.25]]){const k=(x*7|0)+z*5,h=giu+((k%3)-1)*.18,w=x<7.6||x>14.4?.9:.96;
      piantato(box(w,h+4,.96,muri[k%3],x,(h-4)/2,c),x,c);const t=box(w+.05,.09,1,tegole[k%2],x,h+.05,c);t.rotation.z=(k%2?.14:-.14);piantato(t,x,c);
      if(k%4===0)piantato(sph(.2,verde,x,h+.18,c+.2),x,c)}
    for(const x of[6.99,15.01])piantato(box(.05,4,1,muri[(z+1)%3],x,-2,c),x,c)}
  for(const z of[13.99,24.01])for(const x of[8.5,13.5])piantato(box(3.02,4,.05,muri[z<20?0:1],x,-2,z),x,z)}

// run once, in the order listed in main.js
export function avvia(){
CGLB.pg=['ternano','jazzista','goloso','sale','turista','turista2'];
{const W=MODELS.w,uomo=(n,h)=>()=>fromGLB(n,W,h,true);Object.assign(MODELS,{ptr:uomo('ternano',1.24),pjz:uomo('jazzista',1.22),ptu:uomo('goloso',1.18),pdc:drone})}
const C=CITIES.pg;C.vl=GRIDA;C.mkShot=mkShot;C.mkBolt=mkBolt;
// ---- props: holm oaks and benches in the Giardini Carducci, the king on horseback in Piazza Italia, café tables
Object.assign(PROPS,{
  pgleccio(){const g=new THREE.Group(),tronco=std(0x5a4028,.95),foglie=[std(0x2f5a24,.95),std(0x3c6e2c,.95)];g.add(cyl(.09,.13,.9,tronco,0,.45,0,8));for(let i=0;i<9;i++){const a=i*2.4;g.add(sph(.3,foglie[i%2],Math.cos(a)*.3*(i%3)/2,1.15+(i%4)*.14,Math.sin(a)*.3*(i%3)/2))}return bake(g)},
  pgpanca(){const g=new THREE.Group(),legno=std(0x6a4426,.8),ferro=std(0x26262a,.5,.7);g.add(box(.22,.04,.7,legno,0,.26,0),box(.04,.2,.7,legno,-.12,.42,0));for(const z of[-.28,.28])g.add(box(.22,.25,.04,ferro,0,.12,z));return bake(g)},
  pgstatua(){const g=new THREE.Group(),st=std(0xd0c4a8,.9),br=std(0x46685a,.45,.65);g.add(box(.9,.1,.6,st,0,.05,0),box(.7,.9,.44,st,0,.55,0),box(.82,.1,.52,st,0,1.05,0));
    const corpo=sph(.2,br,0,1.42,0);corpo.scale.set(1.5,.85,.8);g.add(corpo);for(const [x,z]of[[-.2,-.1],[-.2,.1],[.2,-.1],[.2,.1]])g.add(cyl(.028,.038,.34,br,x,1.23,z,8));
    const collo=cyl(.06,.1,.3,br,.3,1.62,0,8);collo.rotation.z=-.5;g.add(collo,box(.2,.1,.09,br,.43,1.74,0),cyl(.07,.11,.32,br,-.02,1.72,0,10),sph(.075,br,-.02,1.96,0),cyl(.005,.04,.3,br,-.33,1.36,0,8));return bake(g)},
  pgtavolo(){const g=new THREE.Group(),m=std(0xc8ccd4,.3,.8),legno=std(0x8a5a2a,.8),c=std(0xf8f8f4,.3);g.add(cyl(.26,.26,.03,m,0,.46,0,18),cyl(.025,.025,.46,m,0,.23,0,8),cyl(.15,.15,.025,m,0,.012,0,14),cyl(.04,.033,.06,c,.08,.505,.05,10),cyl(.04,.033,.06,c,-.1,.505,-.06,10));
    for(const x of[-.42,.42]){g.add(box(.2,.03,.22,legno,x,.28,0),box(.03,.32,.22,legno,x+Math.sign(x)*.1,.44,0));for(const a of[-.08,.08])for(const b of[-.09,.09])g.add(cyl(.012,.012,.28,legno,x+a,.14,b,6))}return bake(g)}});
Object.assign(WAKE,{ptr:()=>{snd(196,.18,'square',.06,-40);grido('ptr')},pjz:()=>{snd(392,.2,'sawtooth',.06,160);grido('pjz')},ptu:()=>{noise(.15,.12,3000,900);grido('ptu')},pdc:()=>{snd(880,.16,'triangle',.06,120);grido('pdc',.5)}});
{const sy=stato.say;stato.say=function(t,d){sy(t,d);if(stato.C&&stato.C.id==='pg'){const q=C.col.lines.find(l=>t.includes('«'+l+'»'));if(q)talk(q)}}}
{const mi=stato.mkItem3;stato.mkItem3=function(it){if(stato.C.id!=='pg'||it.k==='q')return mi(it);it.m=(CIBI[it.k]||torta)();it.m.traverse(o=>{if(o.isMesh)o.castShadow=false});const gs=glowS(it.k==='a'?0xffc060:0xff90a0,.6);gs.position.y=.15;it.m.add(gs);stato.ENTS.add(it.m)}}
C.pickUp=function(it){if(it.k!=='r'||P.hp>=100)return false;P.hp=100;it.got=true;stato.say(C.txt.full,2);[660,880,1175].forEach((f,i)=>snd(f,.12,'triangle',.12,0,i*.07));updHud();return true};
C.onNew=avviaSassi;
C.onUpdate=muoviSassi;
C.onRender=function(t){disegnaSassi();if(!FX)return;
  const D=FX.door;D.visible=stato.doorOpen;if(stato.doorOpen){D.userData.ar.position.y=2+Math.sin(t*4)*.18;D.userData.ar.rotation.y=t*2;D.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}};
}
// the delivery drone with its box of chocolates: four rotors on two crossed arms
function drone(){const g=new THREE.Group(),corpo=std(0xe8e8ec,.4,.3),nero=std(0x22222a,.6,.4),cacao=std(0x5a2a0c,.5,0,glow(0x2a1004,.5)),oro=std(0xd8a830,.35,.7);
  g.add(box(.26,.09,.26,corpo,0,.34,0),box(.24,.18,.2,cacao,0,.18,0),box(.245,.04,.21,oro,0,.18,0),sph(.035,new THREE.MeshBasicMaterial({color:0xff3020}),.14,.35,0));
  for(const a of[Math.PI/4,-Math.PI/4]){const b=box(.7,.025,.045,nero,0,.37,0);b.rotation.y=a;g.add(b)}
  for(const [x,z]of[[1,1],[1,-1],[-1,1],[-1,-1]]){g.add(cyl(.03,.03,.07,nero,x*.25,.4,z*.25,8),cyl(.14,.14,.006,std(0xc8ccd4,.3,.6,{transparent:true,opacity:.55}),x*.25,.44,z*.25,16))}
  return g}

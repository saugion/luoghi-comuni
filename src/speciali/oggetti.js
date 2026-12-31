import * as THREE from '../../three/three.module.min.js';
import {box, cyl, sph, bake, glbStatic} from '../motore/06-render-base.js';
import {std} from '../motore/07-nemici-3d.js';
import {glowS} from '../citta/venezia/02-3d.js';

// ================= the things the specials throw, drop and drive =================
// Every builder returns a Group looking along +x, like the enemies.
const lucido=(c,r=.5,m=0)=>std(c,r,m,{emissive:c,emissiveIntensity:.25});
const gruppo=(...pezzi)=>{const g=new THREE.Group();g.add(...pezzi);return g};
const ovale=(m,x,y,z,sx,sy,sz)=>{m.position.set(x,y,z);m.scale.set(sx,sy,sz);return m};
const storto=(m,z)=>{m.rotation.z=z;return m};

// the bull's body, four legs that swing while it runs
function bestia(manto,criniera,x){
  const g=new THREE.Group(),p=lucido(manto,.8),s=lucido(criniera,.9);
  g.add(ovale(sph(.2,p),0,.42,0,1.5,.85,.8),storto(cyl(.07,.11,.34,p,.27,.6,0,10),-.6),storto(box(.22,.12,.11,p,.4,.74,0),-.35),storto(box(.05,.3,.04,s,.21,.66,0),-.6),storto(cyl(.02,.06,.3,s,-.33,.44,0,8),-.7));
  for(const gx of[-.18,.18])for(const gz of[-.09,.09]){const l=gruppo(cyl(.035,.028,.32,p,0,-.16,0,8));l.position.set(gx,.33,gz);l.name='gamba';g.add(l)}
  g.position.x=x;return g}

export const OGGETTI={
  // one onion of the giant braid, with its twist of straw
  cipolla(){const buccia=lucido(0x8a1450,.4),paglia=lucido(0xd8b060,.9);return gruppo(ovale(sph(.14,buccia),0,0,0,1,.9,1),cyl(.02,.05,.1,paglia,0,.16,0,8),storto(cyl(.025,.025,.24,paglia,.07,.1,0,6),Math.PI/2.4),glowS(0xff70b0,.3))},
  // a tangle of egg ribbons with the ragu on top
  tagliatelle(){const sfoglia=lucido(0xf2c044,.7),ragu=lucido(0xa8280e,.6),g=new THREE.Group();
    for(let n=0;n<4;n++){const punti=Array.from({length:7},(_,i)=>new THREE.Vector3(-.3+i*.1,n*.035+Math.sin(i*1.9+n)*.03,(n-1.5)*.07+Math.sin(i*1.4+n*2)*.07));
      const nastro=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(punti),24,.026,6),sfoglia);nastro.scale.y=.6;g.add(nastro)}
    for(let i=0;i<9;i++)g.add(sph(.026+(i%3)*.012,ragu,((i*5)%9-4)*.045,.09+(i%2)*.02,((i*7)%5-2)*.045));return g},
  // a torch of the Fuoco del Morrone, carried into the city for the Perdonanza
  fiaccola(){return gruppo(cyl(.025,.035,.42,lucido(0x6a4218,.8),0,0,0,8),cyl(.08,.04,.08,lucido(0xd09a30,.3,.85),0,.24,0,12),sph(.07,new THREE.MeshBasicMaterial({color:0xff9a2a}),0,.33,0),sph(.04,new THREE.MeshBasicMaterial({color:0xffe060}),0,.39,0),glowS(0xffb840,.6))},
  // what rides the other waves: foam, gusts with their leaves, basil
  spuma(){const bianco=lucido(0xf4fbff,.4);return gruppo(sph(.1,bianco),sph(.07,bianco,.11,-.03,.03),sph(.06,bianco,-.11,-.02,-.02),sph(.035,bianco,.03,.12,0))},
  folata(){const aria=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,depthWrite:false}),g=new THREE.Group();
    for(const [r,y,x]of[[.34,0,0],[.22,.16,.12],[.16,-.13,-.1]]){const a=new THREE.Mesh(new THREE.TorusGeometry(r,.016,5,20,Math.PI*1.15),aria);a.position.set(x,y,0);g.add(a)}
    g.add(ovale(sph(.06,lucido(0x8a9a2a)),.2,-.05,.04,1.6,.25,1),ovale(sph(.05,lucido(0xc89028)),-.22,.12,-.03,1.5,.25,1));return g},
  basilico(){const foglia=lucido(0x2e9a1c,.6),vena=lucido(0x8ad04a,.6);return gruppo(ovale(sph(.14,foglia),0,0,0,1.35,.16,.8),box(.34,.012,.016,vena,0,.026,0),ovale(sph(.09,foglia),-.1,.02,.1,1.3,.18,.75),sph(.03,lucido(0xf0e4b8),.08,.05,-.05))},
  lapillo(){return gruppo(sph(.17,new THREE.MeshBasicMaterial({color:0xff8a2a})),sph(.09,new THREE.MeshBasicMaterial({color:0xffe060}),.1,.08,0),glowS(0xff5a10,.8))},
  pecorino(){const pasta=lucido(0xf6e7b4,.7),crosta=lucido(0x1c1a18,.6),g=gruppo(cyl(.17,.17,.13,pasta,0,0,0,20),cyl(.174,.174,.03,crosta,0,.065,0,20),cyl(.174,.174,.03,crosta,0,-.065,0,20),glowS(0xffe8a0,.45));
    for(const [x,z]of[[.06,.04],[-.07,-.02],[.01,-.09]])g.add(sph(.022,lucido(0xd8c078),x,.082,z));return g},
  bistecca(){const carne=lucido(0xa81c14,.6),grasso=lucido(0xf4e0c0,.7),osso=lucido(0xf8f0dc,.5);
    return bake(gruppo(ovale(sph(1,carne),0,0,0,1.25,.32,.95),ovale(sph(1,grasso),0,-.04,0,1.36,.24,1.05),box(.22,.2,1.5,osso,.05,.26,0),box(1,.2,.22,osso,-.45,.26,0),sph(.14,osso,.05,.26,.78),sph(.14,osso,.05,.26,-.78)))},
  orecchietta(){const pasta=lucido(0xf4d488),g=gruppo(ovale(sph(.14,pasta),0,0,0,1,.45,1),new THREE.Mesh(new THREE.TorusGeometry(.13,.028,8,18),lucido(0xfce4a8)),sph(.04,lucido(0x3a8a24),.02,.07,0),glowS(0xffd870,.4));g.children[1].rotation.x=Math.PI/2;return g},
  arancina(){return gruppo(sph(.11,lucido(0xd8821c,.9)),sph(.05,lucido(0xd8821c,.9),0,.09,0),glowS(0xffa030,.45))},
  // the head of Federico da Montefeltro: the broken nose, the red cap and the black hair of the portrait by Piero
  duca(){const pelle=lucido(0xd8a074,.7),naso=lucido(0xc4704c,.65),rosso=lucido(0xc01a14,.7),nero=lucido(0x241a14,.8),bianco=lucido(0xf4f0e4,.4),g=new THREE.Group();
    g.add(ovale(sph(.34,pelle),0,0,0,1,1.12,.92),ovale(sph(.2,pelle),.09,-.2,0,1.1,.85,1),
      ovale(sph(.34,nero),-.17,-.02,0,.66,1,1.05),cyl(.3,.34,.3,rosso,-.02,.4,0,22),cyl(.36,.36,.05,rosso,-.02,.27,0,22),
      storto(box(.2,.2,.13,naso,.4,.11,0),.6),storto(box(.22,.27,.15,naso,.52,-.07,0),-.3),ovale(sph(.09,naso),.55,-.17,0,1.1,.9,.9),
      box(.1,.035,.09,nero,.32,-.25,0),ovale(sph(.05,nero),.27,-.33,0,.7,.5,1.6),ovale(sph(.34,rosso),-.03,-.52,0,1,.55,1.25));
    for(const z of[-.13,.13])g.add(ovale(sph(.05,bianco),.29,.07,z,.6,.55,1),sph(.022,nero,.325,.07,z),box(.06,.025,.12,nero,.3,.14,z));
    return bake(g)},
  // one of the bells of Agnone, hanging from its wooden yoke
  // a cube of toasted bread riding the fondue
  crostino(){return gruppo(box(.26,.2,.26,lucido(0xb87828,.7),0,0,0),box(.3,.07,.3,lucido(0xffd850,.35),0,.12,0),glowS(0xffd040,.7))},
  campana(){const bronzo=lucido(0xd09a30,.3,.85),legno=lucido(0x6a4218,.8);
    return gruppo(cyl(.2,.36,.46,bronzo,0,-.26,0,20),sph(.2,bronzo,0,-.04,0),cyl(.39,.39,.06,bronzo,0,-.49,0,22),sph(.08,lucido(0x3a3028,.5,.6),0,-.56,0),box(.62,.1,.14,legno,0,.2,0),cyl(.03,.03,.1,bronzo,0,.14,0,8),glowS(0xffd860,.9))},
  // a player of the village band, tuba and all: the sculpted figure, brought down to the size of the others
  // one of the crowd of the 2nd of July, both arms up to grab a piece of the cart
  popolano(){const g=new THREE.Group(),maglia=lucido([0xf4f0e8,0xc81a20,0x1a5ab0,0xe8a818][Math.floor(Math.random()*4)],.8),pelle=lucido(0xd8986a),scuro=lucido(0x2a2a34,.9);
    for(const z of[-.06,.06])g.add(cyl(.045,.04,.3,scuro,0,.15,z,8));g.add(cyl(.09,.11,.3,maglia,0,.45,0,10),sph(.085,pelle,0,.7,0),ovale(sph(.088,scuro),-.01,.73,0,1,.7,1));
    for(const z of[-.14,.14]){const b=cyl(.028,.028,.3,pelle,.06,.68,z,8);b.rotation.set(z*1.6,0,-.45);g.add(b)}return g},
  // the triumphal cart of the Madonna della Bruna, already without its statue: white and gold papier-mâché tiers
  carro(){const g=new THREE.Group(),bianco=lucido(0xf6f0de,.6),oro=lucido(0xe0a82a,.35,.6),rosa=lucido(0xd87a8a,.7),celeste=lucido(0x6aa8d8,.7),legno=lucido(0x6a4218,.85);
    g.add(box(1.4,.2,.78,legno,0,.26,0),box(1.3,.34,.74,bianco,0,.52,0),box(1.34,.05,.8,oro,0,.7,0),box(.9,.34,.56,celeste,-.12,.88,0),box(.95,.05,.62,oro,-.12,1.07,0),box(.46,.42,.36,bianco,-.24,1.3,0),cyl(.02,.26,.28,oro,-.24,1.65,0,8),sph(.06,oro,-.24,1.82,0));
    for(const x of[-.55,0,.55])for(const z of[-.38,.38]){g.add(sph(.075,rosa,x,.54,z),sph(.04,oro,x,.64,z));const r=cyl(.17,.17,.07,legno,x*.8,.17,z*1.1,14);r.rotation.x=Math.PI/2;g.add(r)}
    for(const [x,z]of[[.62,-.3],[.62,.3],[.28,-.2],[.28,.2],[-.6,-.26],[-.6,.26]])g.add(cyl(.02,.08,.22,bianco,x,x<-.5?1.2:x>.5?.84:1.2,z,10),sph(.045,lucido(0xe8b890),x,x>.5?.98:1.34,z),ovale(sph(.06,oro),x-.04,x>.5?.9:1.26,z,.4,1,1.5));
    return g},
  musicista(){const m=glbStatic('tubista');return gruppo(ovale(m.g,0,0,0,.62,.62,.62),glowS(0xffd860,.8))},
  // a traffic warden in summer uniform: white helmet and gloves, a red paddle in the raised hand
  vigile(){const blu=lucido(0x1a2a5a,.8),bianco=lucido(0xf4f4f0,.5),pelle=lucido(0xd8986a),g=new THREE.Group();
    for(const z of[-.07,.07]){const l=gruppo(cyl(.05,.045,.34,blu,0,-.17,0,8),box(.13,.05,.08,lucido(0x101014),.02,-.35,0));l.position.set(0,.38,z);l.name='gamba';g.add(l)}
    const braccio=gruppo(cyl(.03,.03,.24,blu,0,.12,0,8),sph(.04,bianco,0,.26,0),cyl(.012,.012,.14,bianco,0,.34,0,6),storto(cyl(.085,.085,.02,lucido(0xd81414),0,.46,0,18),Math.PI/2));braccio.position.set(0,.66,.16);braccio.rotation.x=.35;
    g.add(cyl(.1,.12,.34,blu,0,.56,0,12),box(.02,.05,.2,bianco,.1,.64,0),cyl(.122,.122,.04,bianco,0,.41,0,12),sph(.09,pelle,0,.82,0),ovale(sph(.1,bianco),0,.87,0,1.05,.85,1.05),cyl(.115,.115,.015,bianco,.02,.86,0,16),sph(.02,lucido(0xd8a830,.3,.8),.1,.9,0),
      gruppo(cyl(.03,.03,.3,blu,0,.56,-.16,8),sph(.04,bianco,0,.4,-.16)),braccio);return g},
  // the blue and cream tram of Opicina, small enough for the lanes, with its trolley pole and a lamp in front
  tram(){const blu=lucido(0x1a4a9a,.4,.2),crema=lucido(0xf2e6c4,.6),vetro=lucido(0x9ac8e8,.15,.4),ferro=lucido(0x2a2a30,.5,.6),g=gruppo(
      box(1.3,.3,.56,blu,0,.3,0),box(1.26,.26,.54,vetro,0,.58,0),box(1.36,.08,.6,crema,0,.75,0),box(1.1,.08,.44,crema,0,.82,0),box(1.34,.04,.58,crema,0,.46,0),
      storto(box(.02,.5,.02,ferro,-.22,1.06,0),-.7),sph(.05,new THREE.MeshBasicMaterial({color:0xfff0b0}),.68,.34,0),glowS(0xffd870,1.3));
    for(const x of[-.62,-.31,0,.31,.62])for(const z of[-.275,.275])g.add(box(.04,.28,.02,crema,x,.59,z));
    for(const x of[-.4,.4])for(const z of[-.24,.24]){const r=cyl(.1,.1,.06,ferro,x,.1,z,14);r.rotation.x=Math.PI/2;g.add(r)}
    return g},
  // the two bronze beasts of the Palazzo dei Priori, side by side: the griffin with beak and wings, the lion with its mane
  grifoleone(){const bronzo=lucido(0x3a5248,.45,.65),oro=lucido(0xa8883a,.4,.7),occhio=new THREE.MeshBasicMaterial({color:0xffc020}),g=gruppo(glowS(0xc8a040,1.1));
    for(const [z,leone]of[[-.34,false],[.34,true]]){const m=leone?oro:bronzo,b=bestia(leone?0xa8883a:0x3a5248,0x2a2418,0);b.position.z=z;
      g.add(b,ovale(sph(.14,m),.55,.82,z,1.1,1.15,1),sph(.024,occhio,.68,.87,z-.06),sph(.024,occhio,.68,.87,z+.06));
      if(leone)g.add(ovale(sph(.19,lucido(0x6a4a22,.7,.3)),.46,.8,z,.8,1.15,1.1));
      else{const becco=cyl(.004,.06,.18,oro,.74,.8,z,10);becco.rotation.z=-Math.PI/2;g.add(becco);for(const s of[-1,1]){const ala=box(.34,.46,.03,m,.05,.98,z+s*.16);ala.rotation.set(s*.55,0,.5);g.add(ala)}}}
    return g},
  toro(){const manto=lucido(0x3a3440,.55,.4),corno=lucido(0xf4ecd8),toro=bestia(0x3a3440,0x17141c,0);
    toro.scale.set(1.35,1.25,1.5);
    const g=gruppo(toro,ovale(sph(.17,manto),.2,.66,0,1.1,1.1,1.2),ovale(sph(.13,manto),.6,.88,0,1.2,1,1.1),glowS(0xc8a040,.9));
    for(const z of[-1,1]){const c=cyl(.004,.035,.26,corno,.64,1.02,z*.17,8);c.rotation.x=z*.9;g.add(c,sph(.025,new THREE.MeshBasicMaterial({color:0xff2a10}),.74,.91,z*.07))}
    return g}};

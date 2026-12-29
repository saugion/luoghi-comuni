import {flotta} from '../../motore/31-mare.js';
import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {TS, texOf} from '../../motore/01-opzioni.js';
import {SP} from '../../motore/02-grafica-2d.js';
import {BALU, WATER} from '../bologna-napoli/01-dati.js';
import {isSolid, cell} from '../../motore/04-stato-audio-input.js';
import {SCN, WORLD, lam, glowM, T3, glbStatic, LBL, geo, box, cyl, sph, bake, MODELS, PROPS} from '../../motore/06-render-base.js';
import {glowS} from '../venezia/02-3d.js';

let B2, PZT;
export function BALU2(){return B2||(B2=texOf(64,27,g=>g.drawImage(BALU.c,0,0,BALU.c.width,27*TS,0,0,64,27)))}

function buildNapoli3d(){
  // the gulf: one big shiny sea all the way to the horizon
  const wt=T3(WATER).clone();wt.repeat.set(120,60);wt.needsUpdate=true;
  stato.WATER3=new THREE.Mesh(new THREE.PlaneGeometry(240,120),new THREE.MeshPhongMaterial({map:wt,color:0xffffff,specular:0xfff4d8,shininess:90,emissive:0x0a2a4a,emissiveIntensity:.35}));
  stato.WATER3.rotation.x=-Math.PI/2;stato.WATER3.position.set(stato.MW/2,-.14,stato.C.seaY+60);stato.WATER3.receiveShadow=true;SCN.add(stato.WATER3);
  flotta(-.14,[['vela',8,46.6,.4],['gozzo',13.5,45.2,2.6,0x1a5a9a],['vela',17,48.8,-.5,0xf0d890],['gozzo',23,45.6,.2,0xc83a2a],['vela',32,49,2.9],['gozzo',5,45.5,-.8,0x2a7a4a],['vela',41,46,1.9,0xc8602a],['nave',26,58,Math.PI]]);
  // rocks under the castle and the causeway
  for(const [x,z,s]of[[19.6,47.2,.5],[29.3,48,.6],[20,49.6,.55],[28.8,46.8,.4],[21.4,46.7,.3],[26.6,46.7,.32]]){const r=new THREE.Mesh(geo('rock',()=>new THREE.DodecahedronGeometry(1,0)),lam(0x6a6258));r.scale.set(s,s*.45,s);r.position.set(x,-.1,z);r.castShadow=true;WORLD.add(r)}
  stato.NCAS=null;const ch=glbStatic('church');if(ch){ch.g.position.set(stato.C.mpos.church[0],0,stato.C.mpos.church[1]);WORLD.add(ch.g)}
  stato.NCAS=glbStatic('castle',/^(door_|glow_in)/);if(stato.NCAS){stato.NCAS.g.position.set(stato.C.mpos.castle[0],0,stato.C.mpos.castle[1]);WORLD.add(stato.NCAS.g);if(stato.NCAS.nodes.glow_in)stato.NCAS.nodes.glow_in.visible=false}
  if(!stato.VGLOW){stato.VGLOW=glowS(0xff7a20,40);stato.VGLOW.material.opacity=0;SCN.add(stato.VGLOW)}}

// tapered horn: rings along a curve
function horn(mat,n,len,r0,bend){const g=new THREE.Group();for(let i=0;i<n;i++){const t=i/n,r=r0*(1-t*.92),seg=cyl(r*.92,r,len/n*1.08,mat,0,0,0,14);const a=t*bend;seg.position.set(Math.sin(a)*len*.45*t,len*t,0);seg.rotation.z=-a;g.add(seg)}return g}

export function mkBaba(){const g=new THREE.Group(),gold=new THREE.MeshStandardMaterial({color:0xc8782a,roughness:.3,metalness:.05,emissive:0x2a1000});g.add(cyl(.2,.2,.02,lam(0xf4f0ea),0,.01,0,24),cyl(.1,.11,.14,gold,0,.09,0,18));const top=sph(.12,gold,0,.2,0);top.scale.y=.85;g.add(top,sph(.04,lam(0xffe8b0,{emissive:0x403010}),-.04,.27,.03));return bake(g)}

export function mkPizzaBox(){const g=new THREE.Group(),c=lam(0xe8e0d0),top=new THREE.MeshLambertMaterial({map:LBL('PIZZA',64,64,'#f4ecdc','#d0281a',18),emissive:0x201810});g.add(new THREE.Mesh(geo('pbox',()=>new THREE.BoxGeometry(.36,.07,.36)),[c,c,top,c,c,c]));g.children[0].position.y=.05;
  const sl=new THREE.Mesh(geo('slice',()=>new THREE.CylinderGeometry(.12,.12,.02,3,1,false,0,Math.PI*2)),new THREE.MeshLambertMaterial({map:pizzaTex()}));sl.position.set(.06,.13,0);sl.rotation.z=.3;g.add(sl);return g}

function pizzaTex(){if(PZT)return PZT;PZT=new THREE.CanvasTexture(SP.pz.can[0]);PZT.colorSpace=THREE.SRGBColorSpace;return PZT}

// a rope across the alley with laundry, or with blue and white bunting
function lineOf(o,flags){const g=new THREE.Group(),alongX=!isSolid(cell(o.x-1,o.y))||isSolid(cell(o.x,o.y-1)),L=Math.max(1,o.ws)+.02;
  const rope=box(L,.008,.008,lam(0xdddddd),0,.45,0);g.add(rope);const cols=flags?[0x3aa0e8,0xffffff]:[0xe84a4a,0x4a8ae8,0xffffff,0xf0d040,0xe87ad0,0x7ad07a];
  for(let x=-L/2+.06,i=0;x<L/2-.06;i++){const w=flags?.09:.1+((i*37)%7)/40,h=flags?.13:.14+((i*53)%9)/40,y=.45-Math.sin((x+L/2)/L*Math.PI)*.08;
    const m=new THREE.Mesh(flags?geo('flag',()=>{const s=new THREE.Shape();s.moveTo(-.045,0);s.lineTo(.045,0);s.lineTo(0,-.13);s.lineTo(-.045,0);return new THREE.ShapeGeometry(s)}):geo('cl'+w+h,()=>new THREE.PlaneGeometry(w,h)),new THREE.MeshLambertMaterial({color:cols[i%cols.length],side:THREE.DoubleSide}));
    m.position.set(x+w/2,flags?y:y-h/2,0);g.add(m);x+=w+(flags?.03:.05)}
  if(!alongX)g.rotation.y=Math.PI/2;return g}

export const mkPizzaShot=()=>{const g=new THREE.Group();const d=new THREE.Mesh(geo('pzd',()=>new THREE.CylinderGeometry(.09,.09,.022,20)),[new THREE.MeshLambertMaterial({color:0xd8962a,emissive:0x402000}),new THREE.MeshLambertMaterial({map:pizzaTex(),emissive:0x301008}),new THREE.MeshLambertMaterial({color:0xd8962a})]);d.rotation.x=Math.PI/2;g.add(d,glowS(0xffb050,.32));return g};

export const mkBotto=()=>{const g=new THREE.Group();const c=cyl(.04,.04,.18,lam(0xc81818,{emissive:0x400000}),0,0,0,10);c.rotation.z=1.2;g.add(c,glowS(0xffd040,.6));return g};

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.buildNapoli3d=buildNapoli3d;
}

// run once, in the order listed in main.js
export function avvia(){
// ---------- Napoli in 3D ----------
Object.assign(MODELS,{
  s(){const g=new THREE.Group(),red=new THREE.MeshStandardMaterial({color:0xd8302a,roughness:.35,metalness:.2}),blk=lam(0x111111),chr=new THREE.MeshStandardMaterial({color:0xd8d8d8,metalness:.9,roughness:.25});
    const body=box(.5,.18,.22,red,-.04,.2,0);g.add(body,box(.12,.32,.22,red,.22,.36,0),box(.28,.06,.18,lam(0x222222),-.08,.33,0));const w=[];
    for(const x of[-.24,.25]){const wh=cyl(.085,.085,.06,blk,x,.085,0,16);wh.rotation.x=Math.PI/2;g.add(wh);w.push(wh)}
    g.add(cyl(.015,.015,.22,chr,.24,.6,0),box(.03,.03,.34,chr,.25,.72,0),box(.03,.06,.08,glowM(0xfff0b0),.29,.56,0));
    const rider=(x,y,shirt,hair,k,arm)=>{const r=new THREE.Group();r.add(box(.13*k,.2*k,.18*k,lam(shirt),0,.1*k,0),sph(.07*k,lam(0xe8b088),0,.27*k,0),box(.12*k,.05*k,.13*k,lam(hair),-.01*k,.32*k,0),box(.1*k,.06*k,.17*k,lam(0x2a3a6a),0,-.03*k,0));
      if(arm){const a=box(.04,.2,.04,lam(0xe8b088),0,.3*k,.1);a.rotation.x=-.5;r.add(a)}r.position.set(x,y,0);g.add(r)};
    rider(.08,.38,0x3a6ad0,0x3a2410,1,false);rider(-.07,.38,0xe04a8a,0x1a1008,1,true);rider(-.2,.4,0xf0c020,0x5a3010,.75,false);
    g.userData={wheels:w};return bake(g,w)},
  w(){const g=new THREE.Group(),vest=lam(0xf0d020,{emissive:0x302800}),skin=lam(0xe0a878),dk=lam(0x2a2a3a);
    g.add(box(.08,.42,.09,dk,0,.21,-.06),box(.08,.42,.09,dk,0,.21,.06),box(.12,.05,.11,lam(0x111111),.02,.025,-.06),box(.12,.05,.11,lam(0x111111),.02,.025,.06),
      box(.16,.36,.3,vest,0,.6,0),box(.165,.03,.305,lam(0xd8d8d8,{emissive:0x404040}),0,.6,0),box(.165,.03,.305,lam(0xd8d8d8,{emissive:0x404040}),0,.7,0),sph(.09,skin,0,.88,0),
      cyl(.1,.1,.03,lam(0x2a2a2a),0,.96,0,14),box(.12,.03,.1,lam(0x2a2a2a),.07,.95,0),box(.03,.03,.14,lam(0x111111),.08,.89,0));
    const arm=new THREE.Group();arm.position.set(0,.74,.17);arm.add(box(.06,.28,.06,skin,0,-.12,0));const coin=cyl(.035,.035,.01,new THREE.MeshStandardMaterial({color:0xffd23a,metalness:.9,roughness:.2,emissive:0x403000}),0,-.28,0,12);coin.rotation.x=Math.PI/2;arm.add(coin);g.add(arm,box(.06,.3,.06,skin,0,.6,-.18));
    g.userData={arm};bake(g,[arm]);return g},
  u(){const g=new THREE.Group(),wh=lam(0xf4f4f0),gr=lam(0xb8bec6),eye=glowM(0xff2020);const b=sph(.16,wh);b.scale.set(1.4,.8,.85);g.add(b,sph(.09,wh,.2,.1,0));
    const bk=new THREE.Mesh(geo('gbeak',()=>new THREE.ConeGeometry(.028,.12,8)),lam(0xf0c020));bk.rotation.z=-Math.PI/2;bk.position.set(.34,.09,0);g.add(bk,box(.02,.02,.02,lam(0xe02020),.36,.07,0),sph(.02,eye,.26,.13,-.05),sph(.02,eye,.26,.13,.05));
    const wings=[];for(const s of[-1,1]){const p=new THREE.Group();p.position.set(0,.06,s*.1);p.add(box(.26,.02,.36,gr,-.02,0,s*.18),box(.2,.021,.1,lam(0x222222),-.05,0,s*.38));g.add(p);wings.push(p)}
    g.add(box(.16,.02,.14,gr,-.28,.02,0),cyl(.01,.01,.08,lam(0x9aa0a8),0,.18,0),box(.02,.12,.02,lam(0xe8a040),-.02,-.18,-.05),box(.02,.12,.02,lam(0xe8a040),-.02,-.18,.05));
    const r=new THREE.Mesh(geo('rotor2',()=>new THREE.BoxGeometry(.34,.006,.03)),new THREE.MeshBasicMaterial({color:0xc8d0d8,transparent:true,opacity:.7}));r.position.y=.22;g.add(r);
    g.userData={wings,rot:[r],eyes:eye};return bake(g,[r])},
  r(){const g=MODELS.d();g.traverse(o=>{if(o.isMesh&&Array.isArray(o.material)){o.material=[lam(0xd02020),lam(0xd02020),lam(0xb01818),lam(0xb01818),new THREE.MeshLambertMaterial({map:LBL('BOTTI',64,40,'#d02020','#fff',13)}),new THREE.MeshLambertMaterial({map:LBL('BOTTI',64,40,'#d02020','#fff',13)})]}});
    for(let i=0;i<4;i++)g.add(cyl(.012,.012,.07,glowM(0xffd23a),-.09+i*.06,-.07,.06,5));return g}});
Object.assign(PROPS,{
  cn(){const g=new THREE.Group(),red=new THREE.MeshStandardMaterial({color:0xd0181a,roughness:.18,metalness:.1});g.add(box(.7,.25,.7,lam(0xd8d0c4),0,.12,0),box(.5,.06,.5,new THREE.MeshStandardMaterial({color:0xf0c040,metalness:.9,roughness:.25}),0,.28,0));const h=horn(red,14,1.6,.24,1.3);h.position.y=.3;g.add(h);return g},
  mz(){const g=new THREE.Group(),bag=lam(0x16161a);for(const [x,z,r]of[[-.15,.05,.17],[.12,-.08,.19],[0,.16,.15],[.22,.18,.12],[-.24,-.16,.13]]){const b=sph(r,bag,x,r*.8,z);b.scale.y=.85;g.add(b)}g.add(sph(.1,lam(0xe8e0c0),.05,.42,.02),box(.12,.04,.08,lam(0xd03a2a),-.3,.02,.2));return g},
  vs(){const g=new THREE.Group(),bl=new THREE.MeshStandardMaterial({color:0x3a8ad0,roughness:.3,metalness:.2}),blk=lam(0x111111);g.add(box(.46,.16,.2,bl,-.03,.19,0),box(.1,.3,.2,bl,.21,.34,0),box(.24,.05,.16,lam(0x222222),-.08,.3,0),cyl(.014,.014,.2,lam(0xdddddd),.22,.56,0),box(.03,.03,.3,lam(0xdddddd),.23,.67,0));
    for(const x of[-.22,.23]){const w=cyl(.08,.08,.05,blk,x,.08,0,14);w.rotation.x=Math.PI/2;g.add(w)}g.rotation.y=.6;return g},
  ln(o){return lineOf(o,false)},fe(o){return lineOf(o,true)},
  pm(){const g=new THREE.Group(),tr=lam(0x8a6a3a),leaf=lam(0x2f8a3a,{side:THREE.DoubleSide});for(let i=0;i<8;i++){const c=cyl(.07-i*.004,.08-i*.004,.3,i%2?tr:lam(0x7a5a2a),Math.sin(i/8*1.2)*.12,.15+i*.29,0,8);g.add(c)}
    for(let a=0;a<9;a++){const an=a/9*6.283,f=box(.7,.015,.16,leaf,0,0,0);f.position.set(.12+Math.cos(an)*.32,2.35,Math.sin(an)*.32);f.rotation.y=-an;f.rotation.z=-.5;g.add(f)}g.add(sph(.08,lam(0x8a5a2a),.12,2.3,0));return g}});
}

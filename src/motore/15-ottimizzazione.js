import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {cv, $} from './00-base.js';
import {foes, items, pause} from './04-stato-audio-input.js';
import {WORLD} from './06-render-base.js';
import {PR} from '../citta/venezia/02-3d.js';
import {wanted} from './14-caricamento.js';

export let COVER, settled;
let BKDONE, bkOnce;
// ================= v23: same picture, far fewer draw calls; nothing that freezes the game =================
// The parts of a figure that never move against each other are welded into one mesh. Colour, roughness, metal and glow
// travel with each vertex, so what used to take thirty draws takes one or two and looks the same.
const BK_PIVOT=/^(wheel|hub|prop|rotor|wing|arm|leg|rider|door_|glow_in|tail|head|water|cascade)/;

function bkMat(o){const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,metalness:1,vertexColors:true,...o});
  m.customProgramCacheKey=()=>'bk';m.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 aPbr;attribute vec3 aEmi;varying vec2 vPbr;varying vec3 vEmi;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPbr=aPbr;vEmi=aEmi*16.;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vPbr;varying vec3 vEmi;').replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness*vPbr.x;').replace('#include <metalnessmap_fragment>','float metalnessFactor=metalness*vPbr.y;').replace('vec3 totalEmissiveRadiance = emissive;','vec3 totalEmissiveRadiance = emissive + vEmi;')};
  return m}

const bkPlain=m=>m.isMeshStandardMaterial&&!m.isMeshPhysicalMaterial&&!m.map&&!m.emissiveMap&&!m.normalMap&&!m.roughnessMap&&!m.metalnessMap&&!m.alphaMap&&!m.aoMap&&!m.lightMap&&!m.bumpMap&&!m.envMap&&!m.transparent&&!m.alphaTest&&m.depthWrite&&m.depthTest&&!m.wireframe&&!m.polygonOffset&&m.visible&&!Object.prototype.hasOwnProperty.call(m,'onBeforeCompile');

function bkGeo(list){let nv=0,ni=0;for(const q of list){const g=q.o.geometry;q.nv=g.attributes.position.count;nv+=q.nv;ni+=g.index?g.index.count:q.nv}
  const pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),col=new Uint16Array(nv*4),pbr=new Uint8Array(nv*4),emi=new Uint16Array(nv*4),idx=nv>65535?new Uint32Array(ni):new Uint16Array(ni),v=new THREE.Vector3(),nm=new THREE.Matrix3(),u16=x=>Math.round(Math.max(0,Math.min(1,x))*65535);let at=0,ii=0;
  for(const q of list){const g=q.o.geometry,m=q.o.material,p=g.attributes.position,n=g.attributes.normal,c=m.vertexColors&&g.attributes.color,e=m.emissive,k=m.emissiveIntensity;nm.getNormalMatrix(q.M);
    for(let i=0;i<q.nv;i++){const j=at+i;v.fromBufferAttribute(p,i).applyMatrix4(q.M);pos[j*3]=v.x;pos[j*3+1]=v.y;pos[j*3+2]=v.z;v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();nor[j*3]=v.x;nor[j*3+1]=v.y;nor[j*3+2]=v.z;
      col[j*4]=u16(m.color.r*(c?c.getX(i):1));col[j*4+1]=u16(m.color.g*(c?c.getY(i):1));col[j*4+2]=u16(m.color.b*(c?c.getZ(i):1));col[j*4+3]=65535;
      pbr[j*4]=Math.round(m.roughness*255);pbr[j*4+1]=Math.round(m.metalness*255);emi[j*4]=u16(e.r*k/16);emi[j*4+1]=u16(e.g*k/16);emi[j*4+2]=u16(e.b*k/16)}
    if(g.index)for(let i=0;i<g.index.count;i++)idx[ii++]=g.index.getX(i)+at;else for(let i=0;i<q.nv;i++)idx[ii++]=i+at;at+=q.nv}
  const G=new THREE.BufferGeometry(),set=(n,a,s,norm)=>G.setAttribute(n,new THREE.BufferAttribute(a,s,norm));set('position',pos,3);set('normal',nor,3);set('color',col,4,true);
  G.setAttribute('aPbr',new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(pbr,4),2,0,true));set('aEmi',emi,4,true);G.setIndex(new THREE.BufferAttribute(idx,1));G.computeBoundingSphere();return G}

// weld everything under root that hangs rigidly from the same moving part
function compact(root){const keep=new Set([root]),note=(v,d)=>{if(!v||d>2)return;if(v.isObject3D)keep.add(v);else if(Array.isArray(v))v.forEach(x=>note(x,d+1));else if(v.constructor===Object)for(const k in v)note(v[k],d+1)};
  root.traverse(o=>{for(const k in o.userData)note(o.userData[k],0);const q=o.parent;if(BK_PIVOT.test(o.name)&&!(o.isMesh&&q&&BK_PIVOT.test(q.name)&&o.name.startsWith(q.name+'_')))keep.add(o)});
  const sets=new Map();(function walk(o,owner,M){for(const c of o.children){if(c.matrixAutoUpdate)c.updateMatrix();const pivot=keep.has(c),cM=M.clone().multiply(c.matrix);
      if(!pivot&&c.visible&&c.isMesh&&!c.isInstancedMesh&&!c.isSkinnedMesh&&!c.children.length&&!c.renderOrder&&!Array.isArray(c.material)&&bkPlain(c.material)&&c.geometry.attributes.normal&&cM.determinant()>0){
        const m=c.material,key=[owner.id,m.side,m.flatShading,m.envMapIntensity,m.fog,m.toneMapped,c.castShadow,c.receiveShadow,!!c.userData.spin,(m.clippingPlanes||[]).length].join('|');
        let e=sets.get(key);if(!e)sets.set(key,e={owner,l:[]});e.l.push({o:c,M:cM});continue}
      if(c.visible||pivot)walk(c,pivot?c:owner,pivot?new THREE.Matrix4():cM)}})(root,root,new THREE.Matrix4());
  for(const {owner,l}of sets.values()){if(l.length<2)continue;const f=l[0].o,m=f.material,me=new THREE.Mesh(bkGeo(l),bkMat({side:m.side,flatShading:m.flatShading,envMapIntensity:m.envMapIntensity,fog:m.fog,toneMapped:m.toneMapped,clippingPlanes:m.clippingPlanes}));
    me.castShadow=f.castShadow;me.receiveShadow=f.receiveShadow;me.userData={...f.userData,bk:true};for(const q of l)q.o.parent.remove(q.o);owner.add(me)}}

function bkFree(root){root.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(o.userData.own||o.userData.bk)for(const m of[].concat(o.material))m.dispose()}})}

// one bad frame must never stop the game for good
let BKERR=0;

let MHOLD=0;

const mhold=()=>{MHOLD=performance.now()+900};

// run once, in the order listed in main.js
export function avvia(){
// figures made when a game starts; the old ones give their memory back
// (emptied too: what a city module still holds of them would keep all the others)
{const be=stato.buildEnts;stato.buildEnts=function(){if(stato.ENTS){bkFree(stato.ENTS);stato.ENTS.clear()}be();
  for(const f of foes){compact(f.m);const mats=[];f.m.traverse(o=>{if(o.isMesh){o.userData.own=true;for(const x of[].concat(o.material))if(x.emissive)mats.push([x,x.emissive.clone(),x.emissiveIntensity])}});f.m.userData.mats=mats}
  for(const it of items)if(it.k!=='q'&&it.m)compact(it.m)}}
// ...and the ones that appear later: walkers, tourists, gondolas, cars
BKDONE=new WeakSet();
bkOnce=o=>{if(o&&!BKDONE.has(o)){BKDONE.add(o);compact(o)}};
{const r3=stato.render3d;stato.render3d=function(now){r3(now);if(stato.ENTS){for(const n of stato.NPCS)bkOnce(n.m);if(stato.C.id==='ve'){for(const t of stato.VTOUR)bkOnce(t.m);for(const g of stato.VGOND)bkOnce(g.m)}for(const c of stato.CARS)bkOnce(c.obj)}}}
// sculpted monuments never change shape: weld each one (their doors stay free to open)
{const bw=stato.buildWorld;stato.buildWorld=function(){
  // leaving a city gives its pictures back to the graphics card (they are uploaded again if ever needed)
  if(WORLD)WORLD.traverse(o=>{if(o.material)for(const m of[].concat(o.material)){for(const k in m)if(m[k]&&m[k].isTexture)m[k].dispose();m.dispose()}});
  bw();for(const c of WORLD.children)if(c.isGroup&&!c.userData.ar)compact(c)}}
{const f0=stato.frame;stato.frame=function(now){try{f0(now)}catch(e){if(BKERR++<5)console.error(e);requestAnimationFrame(stato.frame)}}}
// if the phone takes the graphics memory away, say so and offer to start again instead of staying frozen
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(stato.state==='play')pause(true);const d=document.createElement('button');d.id='ctxl';d.textContent='Il telefono ha interrotto la grafica. Tocca per ricaricare';
  d.style.cssText='position:fixed;inset:0;z-index:999;border:0;background:#140812ee;color:#fff;font:800 20px/1.5 Rubik,system-ui,sans-serif;padding:24px';d.onclick=()=>location.reload();document.body.appendChild(d)});
cv.addEventListener('webglcontextrestored',()=>{const d=document.getElementById('ctxl');if(d)location.reload()});
// ---- the menu scrolls by itself: some app viewers never hand the swipe to the page, so it is moved here
{const css=document.createElement('style');css.textContent='.screen,.screen *{touch-action:none}.screen{overscroll-behavior:contain}';document.head.appendChild(css);
  // listened for on the document, so that screens built later (album, leaderboard) scroll too
  let s=null,id=null,y0=0,top=0,y=0,t=0,v=0,drag=false,raf=0;
  const stop=()=>{cancelAnimationFrame(raf);raf=0},find=l=>[...l].find(q=>q.identifier===id);
  document.addEventListener('touchstart',e=>{const sotto=e.target.closest('.screen');if(!sotto)return;mhold();if(e.target.closest('[data-trascina]')){id=null;return}   // the map drags itself
    const f=e.changedTouches[0],wasMoving=!!raf&&sotto===s;stop();
    if(e.touches.length>1||f.target.type==='range'){id=null;return}s=sotto;id=f.identifier;y0=y=f.clientY;top=s.scrollTop;t=e.timeStamp;v=0;drag=wasMoving},{passive:true});
  document.addEventListener('touchmove',e=>{if(e.target.closest?.('[data-trascina]'))return mhold();const f=find(e.changedTouches);if(!f)return;mhold();if(!drag&&Math.abs(f.clientY-y0)<8)return;drag=true;if(e.cancelable)e.preventDefault();
    const dt=Math.max(1,e.timeStamp-t);v=v*.3+(y-f.clientY)/dt*.7;y=f.clientY;t=e.timeStamp;s.scrollTop=top+y0-y},{passive:false});
  const end=e=>{const f=find(e.changedTouches);if(!f)return;mhold();id=null;if(!drag)return;if(e.type==='touchend'&&e.cancelable)e.preventDefault();   // a swipe is not a tap on a card
    if(e.timeStamp-t>90)return;let last=performance.now(),pos=s.scrollTop;const glide=now=>{const dt=Math.min(40,Math.max(0,now-last));last=now;mhold();pos+=v*dt;v*=Math.pow(.996,dt);s.scrollTop=pos;raf=Math.abs(v)>.03&&pos>0&&pos<s.scrollHeight-s.clientHeight?requestAnimationFrame(glide):0};raf=requestAnimationFrame(glide)};
  document.addEventListener('touchend',end,{passive:false});document.addEventListener('touchcancel',end)}
// ---- nothing is shown to be touched before it can answer: a loading screen covers the menu until the city behind it is drawn
COVER=$('boot');
settled=()=>new Promise(res=>{const end=performance.now()+8000;let last=performance.now(),n=0,good=0;const f=now=>{const d=now-last;last=now;n++;good=d<200?good+1:0;if((n>6&&good>=4)||now>end)res();else requestAnimationFrame(f)};requestAnimationFrame(f);setTimeout(res,9000)});
{const s1=stato.start;stato.start=async function(id){const menu=stato.state==='menu';if(menu)COVER.classList.remove('hide');try{await s1(id);if(menu&&stato.state==='play')await settled()}finally{if(menu&&!wanted)COVER.classList.add('hide')}}}
// the background picture of the menu rests while a finger is moving the list
{const f1=stato.frame;stato.frame=function(now){if(stato.state==='menu'&&now<MHOLD){PR.last=0;stato.last=now;requestAnimationFrame(stato.frame)}else f1(now)}}
}

import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {WORLD} from './06-render-base.js';

// ================= walls and paving drawn in blocks =================
// The city is cut into squares, and each square used to need one draw per facade or paving picture.
// Here the pictures are stacked in layers of one texture, so all the walls of a square are a single draw.
// Same picture on screen. Balconies and arches (see-through) and the monuments are left alone.

// only the cities where it has been tried; ?blocchi=0 turns it off, to compare on a phone
const CITTA=new Set(['bo']);
const SPENTO=new URLSearchParams(location.search).get('blocchi')==='0';
const LATO=13;               // side of a square in cells, as in buildWorld
const MAPPE=['map','normalMap','emissiveMap'];

let PILE=[];                 // the stacked textures of the city on screen

const unibile=o=>{const m=o.material;return o.isMesh&&!o.isInstancedMesh&&m.isMeshStandardMaterial&&m.map&&m.normalMap&&!m.alphaTest&&!m.transparent&&m.side===THREE.FrontSide&&m.customProgramCacheKey().startsWith('wx')};

// one layer per picture; a picture that does not exist (no lit windows) is a black layer
function pila(immagini,w,h,srgb){const dati=new Uint8Array(w*h*4*immagini.length),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});
  immagini.forEach((img,i)=>{if(!img)return;g.drawImage(img,0,0);dati.set(g.getImageData(0,0,w,h).data,i*w*h*4)});
  const t=new THREE.DataArrayTexture(dati,w,h,immagini.length);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=8;
  if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;
  t.onUpdate=()=>{t.image.data=null};   // once on the graphics card, the copy in memory is not needed
  PILE.push(t);return t}

// a material like the originals, that reads its pictures from the layer of each vertex
function materiale(mats){const base=mats[0],img=m=>k=>m[k]?.image,{width:w,height:h}=base.map.image;
  const [colore,rilievo,luci]=MAPPE.map(k=>pila(mats.map(m=>img(m)(k)),w,h,k!=='normalMap'));
  const m=new THREE.MeshStandardMaterial({color:0xffffff,roughness:base.roughness,metalness:base.metalness,vertexColors:true,map:base.map,normalMap:base.normalMap,normalScale:base.normalScale,
    emissive:0xffffff,emissiveMap:mats.find(x=>x.emissiveMap)?.emissiveMap??base.map,emissiveIntensity:mats.find(x=>x.emissiveMap)?.emissiveIntensity??1});
  const chiave=base.customProgramCacheKey(),prima=base.onBeforeCompile;
  m.customProgramCacheKey=()=>chiave+'pila';
  m.onBeforeCompile=s=>{prima(s);Object.assign(s.uniforms,{uColore:{value:colore},uRilievo:{value:rilievo},uLuci:{value:luci}});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aStrato;flat varying float vStrato;').replace('#include <begin_vertex>','#include <begin_vertex>\nvStrato=aStrato;');
    // the layers are stored top row first, while three.js textures are flipped: hence 1.-y
    const leggi=(t,uv)=>`texture(${t},vec3(${uv}.x,1.-${uv}.y,vStrato))`;
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nflat varying float vStrato;uniform highp sampler2DArray uColore,uRilievo,uLuci;')
      .replace('#include <map_fragment>',`diffuseColor*=${leggi('uColore','vMapUv')};`)
      .replace('#include <normal_fragment_maps>',`{vec3 n=${leggi('uRilievo','vNormalMapUv')}.xyz*2.-1.;n.xy*=normalScale;normal=normalize(tbn*n);}`)
      .replace('#include <emissivemap_fragment>',`totalEmissiveRadiance*=${leggi('uLuci','vEmissiveMapUv')}.rgb;`)};
  return m}

function geometria(meshes,strato){const G=new THREE.BufferGeometry(),nomi=Object.keys(meshes[0].geometry.attributes),vertici=meshes.reduce((n,o)=>n+o.geometry.attributes.position.count,0),indici=[],strati=new Float32Array(vertici);
  for(const nome of nomi){const passo=meshes[0].geometry.attributes[nome].itemSize,a=new Float32Array(vertici*passo);let at=0;
    for(const o of meshes){const v=o.geometry.attributes[nome].array;a.set(v,at);at+=v.length}G.setAttribute(nome,new THREE.BufferAttribute(a,passo))}
  let at=0;for(const o of meshes){const g=o.geometry,n=g.attributes.position.count;for(const i of g.index.array)indici.push(i+at);strati.fill(strato.get(o.material),at,at+n);at+=n}
  G.setAttribute('aStrato',new THREE.BufferAttribute(strati,1));G.setIndex(indici);G.computeBoundingSphere();return G}

function unisci(){
  // pictures can share a stack when they have the same size and the same shader (wall or paving)
  const famiglie=new Map();
  for(const o of WORLD.children){if(!unibile(o))continue;const {width,height}=o.material.map.image,k=[width,height,o.material.customProgramCacheKey()].join('|');
    let f=famiglie.get(k);if(!f)famiglie.set(k,f=[]);f.push(o)}
  for(const lista of famiglie.values()){const mats=[...new Set(lista.map(o=>o.material))],strato=new Map(mats.map((m,i)=>[m,i])),quadrati=new Map();
    for(const o of lista){o.geometry.computeBoundingBox();const c=o.geometry.boundingBox.getCenter(new THREE.Vector3()),k=((c.z/LATO)|0)*16+((c.x/LATO)|0);let q=quadrati.get(k);if(!q)quadrati.set(k,q=[]);q.push(o)}
    const m=materiale(mats);
    for(const q of quadrati.values()){const nuovo=new THREE.Mesh(geometria(q,strato),m);nuovo.castShadow=nuovo.receiveShadow=true;WORLD.add(nuovo);
      for(const o of q){WORLD.remove(o);o.geometry.dispose()}}}}

// run once, in the order listed in main.js
export function avvia(){
  const costruisci=stato.buildWorld;
  stato.buildWorld=function(){for(const t of PILE)t.dispose();PILE=[];costruisci();if(!SPENTO&&CITTA.has(stato.C.id))unisci()};
}

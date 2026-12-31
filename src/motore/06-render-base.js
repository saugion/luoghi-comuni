import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {cv} from './00-base.js';
import {texOf, txt} from './01-opzioni.js';
import {towerTex, SKY} from './02-grafica-2d.js';
import {GLASS} from '../citta/bologna-napoli/01-dati.js';
import {hsh} from './03b-carica-mappa.js';
import {cell, N4, lmAt} from './04-stato-audio-input.js';
import {BALU2} from '../citta/napoli/02-3d.js';
import {ctex, envFor, GLB} from './07-nemici-3d.js';
import {GLOWT} from '../citta/venezia/02-3d.js';
import {contorno} from './32-contorno.js';
import {floorAO, groundDetail, roofQuad} from './11-grafica.js';
import {buildCagliari3d} from '../citta/cagliari/02-3d.js';
import {buildFirenze3d} from '../citta/firenze/02-3d.js';
import {buildBari3d} from '../citta/bari/02-3d.js';
import {buildGenova3d} from '../citta/genova/02-3d.js';
import {buildCampobasso3d} from '../citta/campobasso/02-3d.js';
import {buildBolzano3d} from '../citta/bolzano/02-3d.js';
import {buildTrieste3d} from '../citta/trieste/02-3d.js';
import {buildPerugia3d} from '../citta/perugia/02-3d.js';
import {buildUrbino3d} from '../citta/urbino/02-3d.js';
import {buildTropea3d} from '../citta/tropea/02-3d.js';
import {buildMatera3d} from '../citta/matera/02-3d.js';
import {buildAosta3d} from '../citta/aosta/02-3d.js';
import {buildLAquila3d} from '../citta/laquila/02-3d.js';
import {buildMaradona} from './18-scritte-muri.js';

export let MOON, RND, SCN, CAM, GSCN, GCAM, GUN, PTS, MUZ, PLIGHT, SKYM, XMAT, WORLD, WORLDC, GB, SKYC, PETRO, LBL;
let HEMI, GUNT, TEXC, GLOWC, G3, C3, NRMC, LBLC;
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);

export const lam=(c,o={})=>new THREE.MeshLambertMaterial({color:c,...o});

export const glowM=(c,o={})=>new THREE.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:1.4,...o});

export function T3(t){let tx=TEXC.get(t.c);if(!tx){tx=new THREE.CanvasTexture(t.c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=Math.min(8,RND.capabilities.getMaxAnisotropy());tx.wrapS=tx.wrapT=THREE.RepeatWrapping;TEXC.set(t.c,tx)}return tx}

// emissive map: keep only the lit windows, shop signs and lamps of a texture, so they glow at night
function GLOW(t){let tx=GLOWC.get(t.c);if(tx!==undefined)return tx;const w=t.c.width,h=t.c.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(t.c,0,0);const im=g.getImageData(0,0,w,h),d=im.data;let any=0;
  for(let i=0;i<d.length;i+=4){const r=d[i],gg=d[i+1],b=d[i+2];const lit=(r>215&&gg>150&&b<150)||(r>200&&gg<120&&b>150)||(b>200&&gg>180&&r<120);if(lit){any++;d[i]=r;d[i+1]=gg;d[i+2]=b}else{d[i]=d[i+1]=d[i+2]=0}}
  if(any<20){GLOWC.set(t.c,null);return null}g.putImageData(im,0,0);tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;GLOWC.set(t.c,tx);return tx}

export function tall(t){if(t.h!==128)return t;let r=C3.get(t.c);if(!r){r=texOf(64,192,g=>{g.drawImage(t.c,0,0,t.c.width,t.c.width,0,0,64,64);g.drawImage(t.c,0,64,64,128)});C3.set(t.c,r)}return r}

// the baked light of a surface; a city may give the colours of its own shade and sun
export const warm=(l,k=1)=>stato.DAY?(stato.C.luce?stato.C.luce.ombra.map((o,i)=>o+(stato.C.luce.sole[i]-o)*l):[.7+l*.36,.7+l*.36,.74+l*.32]):[.62+l*1.15*k,.6+l*.8*k,.7+l*.32*k];

function skyTex(t){let x=SKYC.get(t.c);if(!x){x=T3(t).clone();x.wrapS=THREE.RepeatWrapping;x.repeat.x=-1;x.offset.x=.25;x.needsUpdate=true;SKYC.set(t.c,x)}return x}

// panorama aligned with game angles, so the sun and Vesuvius sit where the game expects them
export function init3d(){
  RND=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  // sharp on every screen; a phone that cannot keep up is brought down by the adaptive resolution in render3d
  RND.setPixelRatio(Math.min(devicePixelRatio,1.75));
  RND.shadowMap.enabled=true;RND.shadowMap.type=THREE.PCFSoftShadowMap;RND.toneMapping=THREE.ACESFilmicToneMapping;RND.toneMappingExposure=1.25;RND.autoClear=false;
  SCN=new THREE.Scene();SCN.background=new THREE.Color(0x0b0a24);SCN.fog=new THREE.Fog(0x2c1832,5,27);
  CAM=new THREE.PerspectiveCamera(72,1,.03,90);CAM.rotation.order='YXZ';
  HEMI=new THREE.HemisphereLight(0x8c7ad0,0x3a2216,1.25);SCN.add(HEMI);
  const moon=MOON=new THREE.DirectionalLight(0xc0c8ff,1.5);moon.position.set(34,30,-4);moon.target.position.set(16,0,14);moon.castShadow=true;const sc=moon.shadow.camera;sc.left=-20;sc.right=20;sc.top=20;sc.bottom=-20;sc.near=1;sc.far=100;
  const lowEnd=matchMedia('(pointer:coarse)').matches;moon.shadow.mapSize.set(lowEnd?1024:2048,lowEnd?1024:2048);moon.shadow.bias=-.0005;moon.shadow.normalBias=.03;SCN.add(moon,moon.target);
  PLIGHT=new THREE.PointLight(0xffc48a,1.6,4.5,1.4);SCN.add(PLIGHT);MUZ=new THREE.PointLight(0xffd27a,0,7,1.4);SCN.add(MUZ);
  const sky=new THREE.CylinderGeometry(60,60,90,48,1,true);SKYM=new THREE.Mesh(sky,new THREE.MeshBasicMaterial({map:stato.skyTex(SKY),side:THREE.BackSide,fog:false,depthWrite:false}));SKYM.renderOrder=-1;SCN.add(SKYM);
  // the lid of the sky: the view tilts up after high shots, and above the cylinder there was nothing
  {const g=new THREE.ConeGeometry(60,30,48,1,true),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.5,.999);   // one plain colour, no stars stretched into rays
   // the top of the sky is farther than the camera's far plane: pin its depth so it is never cut away
   SKYM.material.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\ngl_Position.z=gl_Position.w*.9999;')};const lid=new THREE.Mesh(g,SKYM.material);lid.position.y=60;lid.renderOrder=-1;lid.frustumCulled=SKYM.frustumCulled=false;SKYM.add(lid)}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(900*3),3));pg.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(900*3),3));
  PTS=new THREE.Points(pg,new THREE.PointsMaterial({size:.085,map:GLOWT(),alphaTest:.35,vertexColors:true,sizeAttenuation:true,fog:true}));PTS.frustumCulled=false;PTS.material.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <logdepthbuf_vertex>','gl_PointSize=min(gl_PointSize,16.);\n#include <logdepthbuf_vertex>')};SCN.add(PTS);
  GSCN=new THREE.Scene();GCAM=new THREE.PerspectiveCamera(55,1,.01,10);GSCN.add(new THREE.HemisphereLight(0xffe8d4,0x4a2c20,1.1));const gl=new THREE.DirectionalLight(0xfff0d8,2);gl.position.set(1,2,1.5);GSCN.add(gl);
  GSCN.environment=envFor(true);GSCN.environmentIntensity=.75;GUN=stato.buildGun();GUN.scale.setScalar(.5);GSCN.add(GUN);
  addEventListener('resize',resize3d);resize3d()}

export function resize3d(){const w=innerWidth,h=innerHeight,a=w/h;RND.setSize(w,h,false);CAM.aspect=a;CAM.fov=a<1?Math.min(100,2*Math.atan(Math.tan(37*Math.PI/180)/a)*180/Math.PI):70;CAM.updateProjectionMatrix();GCAM.aspect=a;GCAM.fov=a<1?75:55;GCAM.updateProjectionMatrix();if(GUN)GUN.userData.bx=a<1?.06:.13}

// ---------- the city as meshes ----------

// ---------- 3D facade details: sills, frames, shutters, balconies, string courses, brackets, roofs, chimneys ----------
export function gq(b,pts,n,col){const [a,b2,c,d]=pts,e1=[b2[0]-a[0],b2[1]-a[1],b2[2]-a[2]],e2=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],nx=e1[1]*e2[2]-e1[2]*e2[1],ny=e1[2]*e2[0]-e1[0]*e2[2],nz=e1[0]*e2[1]-e1[1]*e2[0];
  const P=(nx*n[0]+ny*n[1]+nz*n[2])<0?[a,d,c,b2]:pts;b.quad(P[0],P[1],P[2],P[3],[[0,0],[1,0],[1,1],[0,1]],[col,col,col,col])}

// a single face at depth d looking into the block: the back of whatever stands above the roofs
export function fRetro(b,x,y,dx,dy,u0,u1,v0,v1,d,col){const cx=x+.5+dx*.5,cz=y+.5+dy*.5,P=(u,v)=>[cx+dy*(u-.5)+dx*d,v,cz-dx*(u-.5)+dy*d];gq(b,[P(u0,v0),P(u1,v0),P(u1,v1),P(u0,v1)],[-dx,0,-dy],col)}

export function fBox(b,x,y,dx,dy,u0,u1,v0,v1,d0,d1,col,cb){const cx=x+.5+dx*.5,cz=y+.5+dy*.5,rx=dy,rz=-dx,P=(u,v,d)=>[cx+rx*(u-.5)+dx*d,v,cz+rz*(u-.5)+dy*d],R=[rx,0,rz],N=[dx,0,dy],sh=k=>col.map(c=>c*k),bc=cb||col;
  gq(b,[P(u0,v0,d1),P(u1,v0,d1),P(u1,v1,d1),P(u0,v1,d1)],N,col);gq(b,[P(u0,v1,d0),P(u1,v1,d0),P(u1,v1,d1),P(u0,v1,d1)],[0,1,0],sh(1.12));
  gq(b,[P(u0,v0,d0),P(u1,v0,d0),P(u1,v0,d1),P(u0,v0,d1)],[0,-1,0],sh(.55));gq(b,[P(u0,v0,d0),P(u0,v0,d1),P(u0,v1,d1),P(u0,v1,d0)],R.map(c=>-c),sh(.8));gq(b,[P(u1,v0,d0),P(u1,v0,d1),P(u1,v1,d1),P(u1,v1,d0)],R,sh(.8))}

// like fBox, but its underside slopes from va (at d0) to vb (at d1): the stones of an arch
export function fCuneo(b,x,y,dx,dy,u0,u1,va,vb,v1,d0,d1,col){const cx=x+.5+dx*.5,cz=y+.5+dy*.5,rx=dy,rz=-dx,P=(u,v,d)=>[cx+rx*(u-.5)+dx*d,v,cz+rz*(u-.5)+dy*d],sh=k=>col.map(c=>c*k);
  for(const [u,n]of[[u0,[-rx,0,-rz]],[u1,[rx,0,rz]]])gq(b,[P(u,va,d0),P(u,vb,d1),P(u,v1,d1),P(u,v1,d0)],n,sh(.95));
  gq(b,[P(u0,va,d0),P(u1,va,d0),P(u1,vb,d1),P(u0,vb,d1)],[0,-1,0],sh(.62));gq(b,[P(u0,v1,d0),P(u1,v1,d0),P(u1,v1,d1),P(u0,v1,d1)],[0,1,0],sh(1.12))}

export function fQuad(b,x,y,dx,dy,u0,u1,v0,v1,d0,d1,col,uvs){const cx=x+.5+dx*.5,cz=y+.5+dy*.5,rx=dy,rz=-dx,P=(u,v,d)=>[cx+rx*(u-.5)+dx*d,v,cz+rz*(u-.5)+dy*d];b.quad(P(u0,v0,d0),P(u1,v0,d0),P(u1,v1,d1),P(u0,v1,d1),uvs||[[0,0],[1,0],[1,1],[0,1]],[col,col,col,col])}

export const mulC=(a,w)=>a.map((c,i)=>c*w[i]);

// does this window have a balcony? A city may say how many out of eight do; otherwise the front's own habit holds
export const balcone=(x,y,dx,dy,q,solito)=>stato.C.balconi==null?solito:(Math.imul(hsh(x*7+dx+q,y*13+dy+q*5),0x9e3779b1)>>>29)<stato.C.balconi;

function facadeDetail(D,RL,RF,x,y,dx,dy,h,lay,l,eave){if(stato.C.det&&lay===stato.C.lay){stato.C.det(D,RL,RF,x,y,dx,dy,h,l,eave);return}const w=warm(l),st=mulC([.93,.88,.78],w),dk=mulC([.62,.56,.5],w),gr=mulC([.2,.42,.27],w),h2=hsh(x*3+dx,y*5+dy);
  for(let k=stato.primoPiano||1;k<Math.floor(h);k++){const yt=k+1;
    if(lay==='bo'){for(const wx of[8,38]){const a=wx/64,b=(wx+18)/64;
        fBox(D,x,y,dx,dy,a-.04,b+.04,yt-.71,yt-.68,0,.07,st);fBox(D,x,y,dx,dy,a-.03,b+.03,yt-.31,yt-.27,0,.05,st);
        const sa=(h2>>(k+wx))&1;fBox(D,x,y,dx,dy,a-.018,a+.05,yt-.68,yt-.31,0,.03,gr);fBox(D,x,y,dx,dy,b-.05,b+.018,yt-.68,yt-.31,0,.03,gr);
        if(sa){fBox(D,x,y,dx,dy,a+.05,a+.065,yt-.68,yt-.31,0,.012,dk);fBox(D,x,y,dx,dy,b-.065,b-.05,yt-.68,yt-.31,0,.012,dk)}}}
    else{for(const r of[12,38])for(const wx of[10,40]){const a=wx/64,b=(wx+14)/64,top=yt-(r-3)/64,bot=yt-(r+21)/64;
        fBox(D,x,y,dx,dy,a-.05,b+.05,top-.035,top,0,.045,st);fBox(D,x,y,dx,dy,a-.05,a-.02,bot,top-.035,0,.025,st);fBox(D,x,y,dx,dy,b+.02,b+.05,bot,top-.035,0,.025,st);
        if(balcone(x,y,dx,dy,r+wx*3+k*7,((h2>>(r+wx+k))&3)!==0)){const by=yt-(r+21)/64;fBox(D,x,y,dx,dy,a-.08,b+.08,by-.035,by,0,.16,st,dk);
          fQuad(RL,x,y,dx,dy,a-.075,b+.075,by,by+.13,.155,.155,[1,1,1],[[0,0],[3,0],[3,1],[0,1]]);
          fBox(D,x,y,dx,dy,a-.08,b+.08,by+.125,by+.14,.0,.165,mulC([.15,.15,.15],w))}
        else fBox(D,x,y,dx,dy,a-.05,b+.05,bot-.03,bot,0,.06,st)}}}
  if(lay==='bo'&&h>1.5&&!stato.primoPiano)fBox(D,x,y,dx,dy,0,1,.98,1.04,0,.045,st);
  if(!eave)return;
  for(let i=0;i<6;i++){const u=(i+.5)/6;fBox(D,x,y,dx,dy,u-.022,u+.022,h-.2,h-.1,0,.12,lay==='na'?st:mulC([.5,.34,.26],w))}
  if(lay==='na'){fBox(D,x,y,dx,dy,0,1,h,h+.2,-.1,.02,st);fBox(D,x,y,dx,dy,0,1,h+.2,h+.24,-.12,.05,mulC([.98,.95,.88],w));if(h2%7===0)fBox(D,x,y,dx,dy,.35,.65,h+.24,h+.6,-.6,-.4,mulC([.9,.88,.84],w));return}
  const rc=mulC([1,1,1],w);roofQuad(RF,x,y,dx,dy,h,rc,[[0,0],[2,0],[2,1.4],[0,1.4]]);
  if(h2%5===0){const u=.3+(h2>>4)%4*.12,tc=mulC(lay==='na'?[.85,.8,.72]:[.62,.3,.2],w);fBox(D,x,y,dx,dy,u-.06,u+.06,h+.1,h+.72,-.42,-.3,tc);fBox(D,x,y,dx,dy,u-.09,u+.09,h+.72,h+.76,-.45,-.27,mulC([.4,.36,.33],w))}}

const ROOFT=()=>ctex('roofT',128,128,(g,w,h)=>{g.fillStyle='#7a3a22';g.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let c=0;c<8;c++){const x=c*16+(r%2)*8,y=r*16,v=(Math.random()*40)|0;const gr=g.createLinearGradient(x,0,x+16,0);gr.addColorStop(0,`rgb(${110+v},${48+v/2},${30})`);gr.addColorStop(.5,`rgb(${178+v},${92+v/2},${58})`);gr.addColorStop(1,`rgb(${96+v},${40+v/2},${26})`);g.fillStyle=gr;g.fillRect(x+1,y,14,15);g.fillStyle='#0005';g.fillRect(x,y+14,16,2)}},0);

const RAILT=()=>ctex('railT',64,32,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#1c1c1e';g.fillRect(0,0,w,3);g.fillRect(0,h-3,w,3);for(let x=2;x<w;x+=6)g.fillRect(x,0,2,h);g.strokeStyle='#1c1c1e';g.lineWidth=2;for(let x=0;x<w;x+=16){g.beginPath();g.arc(x+8,h/2,5,0,7);g.stroke()}});

function NRM(t){let tx=NRMC.get(t.c);if(tx)return tx;const w=t.c.width,h=t.c.height,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(t.c,0,0);const im=g.getImageData(0,0,w,h),d=im.data,L=new Float32Array(w*h);
  for(let i=0;i<w*h;i++)L[i]=(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11)/255;const o=g.createImageData(w,h),q=o.data,S=2.2;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=(xx,yy)=>L[((yy+h)%h)*w+(xx+w)%w],nx=(a(x-1,y)-a(x+1,y))*S,ny=(a(x,y+1)-a(x,y-1))*S,l=Math.hypot(nx,ny,1),i=(y*w+x)*4;q[i]=(nx/l*.5+.5)*255;q[i+1]=(ny/l*.5+.5)*255;q[i+2]=(1/l*.5+.5)*255;q[i+3]=255}
  g.putImageData(o,0,0);tx=new THREE.CanvasTexture(c);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.anisotropy=4;NRMC.set(t.c,tx);return tx}

// The city left behind gives all its memory back, or a phone runs out after a few of them: its monuments, which the
// city modules keep by name, are cut loose (each would hold the whole old street), and so are the pictures made from it.
function lascia(){SCN.remove(WORLD);WORLD.traverse(o=>{if(o.geometry)o.geometry.dispose()});const tutti=[];WORLD.traverse(o=>tutti.push(o));for(const o of tutti)o.clear();
  for(const fatte of[TEXC,GLOWC,NRMC,C3,SKYC]){for(const t of fatte.values())t?.dispose?.();fatte.clear()}}

function buildWorld(){if(WORLD)lascia();WORLD=new THREE.Group();SCN.add(WORLD);WORLDC=stato.C.id;
  const day=stato.DAY;HEMI.color.set(day?(stato.C.hemiC||0xe6ecf4):0x8c7ad0);HEMI.groundColor.set(day?0xa08a68:0x3a2216);HEMI.intensity=stato.C.hemiI||(day?1.55:1.25);MOON.color.set(day?(stato.C.sunC||0xfff0d8):0xc0c8ff);MOON.intensity=day?(stato.C.sunI||3.3):1.5;
  if(day)MOON.position.set(16+stato.SUX*30,stato.SUH,14+stato.SUY*30);else MOON.position.set(34,30,-4);SCN.background.set(day?(stato.C.bgC||0x86b8ea):0x0b0a24);SCN.fog.color.set(day?(stato.C.fogC||0xc8daee):0x2c1832);SCN.fog.near=day?(stato.C.fogN||12):5;SCN.fog.far=stato.C.fogF||(day?55:27);
  RND.toneMappingExposure=stato.C.expo||(day?1.02:1.25);PLIGHT.intensity=day?0:1.6;SKYM.material.map=stato.skyTex(stato.C.sky);SKYM.material.needsUpdate=true;SCN.environment=envFor(day);SCN.environmentIntensity=day?.9:.55;if(stato.WATER3){SCN.remove(stato.WATER3);stato.WATER3=null}
  const groups=new Map(),mats=new Map();let CK=0;const grp=(t,opt={})=>{const k=t.c?t.c:t;let by=groups.get(k);if(!by){by=new Map();groups.set(k,by)}let e=by.get(CK);if(!e){e={t,b:new GB(),opt};by.set(CK,e)}return e.b};
  const floorC=new Set(stato.C.floors.map(f=>f.c));
  const open=c=>c==='.'||c==='q'||c==='='||c==='p',vH=(x,y)=>stato.C.vaultH?stato.C.vaultH(x,y):stato.C.portici||1;
  const CIME=stato.CIME=new Map();   // how high each house or wall really came out, for whatever is built beside it
  const face=(b,x,y,dx,dy,y0,y1,U,col0,col1,off=0,u0=0,u1=1,giu=0)=>{const cx=x+.5+dx*(.5+off),cz=y+.5+dy*(.5+off),rx=dy,rz=-dx;
    const bl=[cx-rx*.5,y0,cz-rz*.5],br=[cx+rx*.5,y0,cz+rz*.5],tr=[cx+rx*.5,y1,cz+rz*.5],tl=[cx-rx*.5,y1,cz-rz*.5];b.quad(bl,br,tr,tl,[[u0,(y0-giu)/U],[u1,(y0-giu)/U],[u1,(y1-giu)/U],[u0,(y1-giu)/U]],[col0,col0,col1,col1])};
  const cols=[],CHK=new Map(),chunk=()=>{let c=CHK.get(CK);if(!c){c=[new GB(),new GB(),new GB(),new GB()];CHK.set(CK,c)}return c};let eave,DET,RAIL,ROOF;
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){const ch=stato.map[y][x];CK=((y/13)|0)*16+((x/13)|0);[eave,DET,RAIL,ROOF]=chunk();
    if(!open(ch)){if(ch==='A'||ch==='G'||ch==='W'||ch==='B')continue;if((ch==='Z'||stato.C.mdl&&stato.C.mdl[ch])&&ch!=='C'){const ft=grp(stato.C.floors[0]),c=warm(lmAt(x+.5,y+.5)*.9);ft.quad([x,0,y+1],[x+1,0,y+1],[x+1,0,y],[x,0,y],[[x,-y-1],[x+1,-y-1],[x+1,-y],[x,-y]],[c,c,c,c])}
      for(const [dx,dy]of N4){const n=cell(x+dx,y+dy);if(!(open(n)||n==='W'||n==='B'||(n==='Z'&&ch!=='Z')||(stato.C.backs&&stato.C.backs.includes(n)&&ch!==n))||x+dx<0||y+dy<0||x+dx>=stato.MW||y+dy>=stato.MH)continue;
        const l=lmAt(x+.5+dx*.62,y+.5+dy*.62),c0=warm(l),c1=warm(l,.12);
        if(ch==='Z')continue;if(n==='p'&&!(stato.C.noShop||'').includes(ch)){const t=stato.SHOPS[hsh(x,y)%stato.SHOPS.length];face(grp(t),x,y,dx,dy,0,1,1,warm(l*1.2+.25),warm(l*1.2+.25));const vh=vH(x+dx,y+dy);if(vh>1&&!stato.C.vaultH){face(grp(stato.C.vault),x,y,dx,dy,1,vh,1,warm(l),warm(l,.3))}else if(vh>1){let tu=stato.CELLTEX.get(y*stato.MW+x)||stato.WT[ch][hsh(x,y)%stato.WT[ch].length];face(grp(tall(tu)),x,y,dx,dy,1,vh,3,warm(.5),warm(.6))}continue}
        let t=stato.CELLTEX.get(y*stato.MW+x);if(!t){const arr=stato.WT[ch];t=ch==='X'?arr[0]:arr[hsh(x,y)%arr.length]}
        const h=(stato.C.ht&&stato.C.ht[ch])||3;if(stato.C.mdl&&stato.C.mdl[ch]&&GLB[stato.C.mdl[ch]])continue;if(stato.C.full.includes(ch)){CIME.set(y*stato.MW+x,h);const cf=stato.DAY?[1.3,1.28,1.25]:c0;face(grp(ch==='X'?'X':t,{x:ch==='X'}),x,y,dx,dy,0,h,h,cf,stato.DAY?cf:c1);continue}
        const lay=t.lay,low=t.low;if(low)groundDetail(DET,x,y,dx,dy,low,h,l);t=tall(t);
        // a picture that is not a house front (a street plaque) on a tall house: the floors above it get the windows of one that is
        let su=lay?t:null,alto=lay&&stato.C.piani?stato.C.piani(x,y):h;
        if(!su&&stato.C.alti?.includes(ch)){const p=stato.C.piani(x,y),case_=stato.WT[ch].filter(c=>c.lay);
          if(p<h)alto=p;                                   // on a low house it stops with it, not a floor above like a tower
          else if(p>h&&case_.length){su=case_[hsh(x,y)%case_.length];alto=p}}
        CIME.set(y*stato.MW+x,alto);
        face(grp(t),x,y,dx,dy,0,Math.min(alto,h),3,c0,c1);
        if(su)for(let k=h;k<alto;k++)face(grp(tall(su)),x,y,dx,dy,k,k+1,3,c1,c1,0,0,1,k-2);   // one more floor: the same row of windows again
        if(su){stato.primoPiano=lay?0:h;facadeDetail(DET,RAIL,ROOF,x,y,dx,dy,alto,su.lay,l,true);stato.primoPiano=0}
        // cornice
        const cx=x+.5+dx*.5,cz=y+.5+dy*.5,ox=dx*.14,oz=dy*.14,rx=dy*.5,rz=-dx*.5,ec=[.5,.36,.3];
        eave.quad([cx-rx+ox,alto-.1,cz-rz+oz],[cx+rx+ox,alto-.1,cz+rz+oz],[cx+rx+ox,alto+.02,cz+rz+oz],[cx-rx+ox,alto+.02,cz-rz+oz],[[0,0],[1,0],[1,1],[0,1]],[ec,ec,ec,ec]);
        eave.quad([cx-rx,alto-.1,cz-rz],[cx+rx,alto-.1,cz+rz],[cx+rx+ox,alto-.1,cz+rz+oz],[cx-rx+ox,alto-.1,cz-rz+oz],[[0,0],[1,0],[1,1],[0,1]],[[.3,.2,.18],[.3,.2,.18],[.3,.2,.18],[.3,.2,.18]])}
      continue}
    for(const [dx,dy]of N4){if(stato.C.noBalu||cell(x+dx,y+dy)!=='W')continue;face(grp(BALU2(),{arch:true}),x+dx,y+dy,-dx,-dy,0,.42,.42,[1,1,1],[1,1,1])}
    // floor, finely split so the baked lamp light reads as soft pools
    const t=stato.FT[y*stato.MW+x],ft=grp(stato.C.floors[t]||stato.C.floors[0]),S=4;
    for(let j=0;j<S;j++)for(let i=0;i<S;i++){const x0=x+i/S,x1=x+(i+1)/S,z0=y+j/S,z1=y+(j+1)/S,cl=(a,b)=>{const k=floorAO(a,b);return warm(lmAt(a,b)*(ch==='p'?1.25:1)).map(c=>c*k)};ft.quad([x0,0,z1],[x1,0,z1],[x1,0,z0],[x0,0,z0],[[x0,-z1],[x1,-z1],[x1,-z0],[x0,-z0]],[cl(x0,z1),cl(x1,z1),cl(x1,z0),cl(x0,z0)])}
    if(ch==='p'){const vh=vH(x,y),gl=!!stato.C.vaultH&&vh>1,vb=grp(gl?'glass':stato.C.vault,gl?{glass:1}:{}),vc=gl?[1,1,1]:stato.DAY?[.9,.88,.85]:[1.25,1.05,.85];vb.quad([x,vh,y],[x+1,vh,y],[x+1,vh,y+1],[x,vh,y+1],[[0,0],[1,0],[1,1],[0,1]],[vc,vc,vc,vc]);
      for(const [dx,dy]of N4){const n=cell(x+dx,y+dy);if(n==='p'||!open(n))continue;const raw=stato.C.arch(x,y),nt=raw.noTall,at=nt?raw:tall(raw),ab=grp(at,{arch:true}),l=lmAt(x+.5,y+.5),cA=warm(l*.8+.15),cB=warm(.1);
        if(nt)face(ab,x,y,dx,dy,0,2,2,cA,cA,0);else{face(ab,x,y,dx,dy,0,3,3,cA,cB,0);if(raw.lay)facadeDetail(DET,RAIL,ROOF,x,y,dx,dy,3,raw.lay,l,true);if(!stato.C.portici)face(ab,x,y,dx,dy,0,1.62,3,cA,cA,-.18)}
        const rx=dy*.5,rz=-dx*.5,cx=x+.5+dx*.41,cz=y+.5+dy*.41;cols.push([cx-rx,cz-rz],[cx+rx,cz+rz])}}}
  CK=-1;contorno(WORLD,t=>grp(stato.C.floors[t]||stato.C.floors[0]));   // the ground beyond the map
  for(const [k,by]of groups)for(const e of by.values()){let m;
    if(k==='glass'){m=e.b.mesh(new THREE.MeshLambertMaterial({map:T3(GLASS),transparent:true,opacity:.55,side:THREE.DoubleSide,depthWrite:false,emissive:0x9cc8f0,emissiveIntensity:.25}));m.castShadow=false;WORLD.add(m);continue}
    if(k==='X'){if(!mats.has(k)){const ta=stato.WT.X[0],tb=stato.WT.X[1];XMAT=lam(0xffffff,{map:T3(ta),vertexColors:true});XMAT.userData={a:T3(ta),b:T3(tb)};mats.set(k,XMAT)}m=e.b.mesh(mats.get(k))}
    else{const g=GLOW(e.t);let mt=mats.get(k);if(!mt){
      // walls have two sides: over a lower roof or across the water you see the back of a house, never through it
      mt=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.92,metalness:0,normalMap:NRM(e.t),normalScale:new THREE.Vector2(.8,.8),map:T3(e.t),vertexColors:true,side:THREE.DoubleSide,shadowSide:THREE.BackSide,...(g?{emissive:0xffffff,emissiveMap:g,emissiveIntensity:stato.DAY?.3:.95}:{}),...(e.opt.arch?{alphaTest:.5,shadowSide:THREE.DoubleSide}:{})});stato.weather(mt,floorC.has(k));mats.set(k,mt)}m=e.b.mesh(mt)}
    if(e.opt.arch)m.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:T3(e.t),alphaTest:.5});
    WORLD.add(m)}
  {const rt=ROOFT();rt.wrapS=rt.wrapT=THREE.RepeatWrapping;const tr=RAILT();tr.wrapS=THREE.RepeatWrapping;
   const em=lam(0xffffff,{vertexColors:true}),dmat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,metalness:0}),rmat=new THREE.MeshStandardMaterial({map:rt,vertexColors:true,roughness:.75,side:THREE.DoubleSide}),rlm=new THREE.MeshStandardMaterial({map:tr,alphaTest:.5,side:THREE.DoubleSide,roughness:.5,metalness:.6,color:0x666666});
   for(const [ev,dt,rl,rf]of CHK.values()){if(ev.p.length)WORLD.add(ev.mesh(em));
     if(dt.p.length){const m=dt.mesh(dmat);m.receiveShadow=true;m.castShadow=!matchMedia('(pointer:coarse)').matches;WORLD.add(m)}if(rf.p.length){const m=rf.mesh(rmat);m.castShadow=m.receiveShadow=true;WORLD.add(m)}if(rl.p.length){const m=rl.mesh(rlm);m.castShadow=true;WORLD.add(m)}}}
  // columns of the porticoes, one per joint between arches
  const seen=new Set(),pts=cols.filter(([a,b])=>{const k=Math.round(a*20)+','+Math.round(b*20);if(seen.has(k))return false;seen.add(k);return true});
  const shaft=new THREE.InstancedMesh(new THREE.BoxGeometry(.2,1,.2),lam(stato.C.colCol||0xd8a868),pts.length),cap=new THREE.InstancedMesh(new THREE.BoxGeometry(.27,.07,.27),lam(0xe9dcc4),pts.length*2),M4=new THREE.Matrix4();
  // taller porticoes have taller columns, the capital at the spring of the arch
  const su=(stato.C.portici||1)-1;pts.forEach(([a,b],i)=>{shaft.setMatrixAt(i,M4.makeScale(1,1+su,1).setPosition(a,(1+su)/2,b));cap.setMatrixAt(i*2,M4.makeTranslation(a,.035,b));cap.setMatrixAt(i*2+1,M4.makeTranslation(a,.82+su,b))});
  for(const m of[shaft,cap]){m.castShadow=m.receiveShadow=true;WORLD.add(m)}
  if(stato.C.id==='bo')buildBologna3d();if(stato.C.id==='na')stato.buildNapoli3d();if(stato.C.id==='mi')stato.buildMilano3d();if(stato.C.id==='rm')stato.buildRoma3d();if(stato.C.id==='pa')stato.buildPalermo3d();if(stato.C.id==='ba')buildBari3d();if(stato.C.id==='ge')buildGenova3d();if(stato.C.id==='cb')buildCampobasso3d();if(stato.C.id==='bz')buildBolzano3d();if(stato.C.id==='tr')buildTrieste3d();if(stato.C.id==='pg')buildPerugia3d();if(stato.C.id==='ur')buildUrbino3d();if(stato.C.id==='tp')buildTropea3d();if(stato.C.id==='mt')buildMatera3d();if(stato.C.id==='ao')buildAosta3d();if(stato.C.id==='aq')buildLAquila3d();if(stato.C.id==='ve')stato.buildVenezia3d();if(stato.C.id==='ca')buildCagliari3d();if(stato.C.id==='na')buildMaradona();if(stato.C.id==='fi')buildFirenze3d()}

// a sculpted landmark: static parts merged per material, named nodes kept for animation
export function glbStatic(key,keep=/^$/){const src=GLB[key];if(!src)return null;const root=src.clone(true);root.updateMatrixWorld(true);const g=new THREE.Group(),st=[],nodes={};
  for(const c of[...root.children]){if(keep.test(c.name)){nodes[c.name]=c;continue}c.traverse(o=>{if(o.isMesh)st.push([o,o.matrixWorld.clone()])})}
  for(const m of mergeByMat(st))g.add(m);for(const n in nodes)g.add(nodes[n]);g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return {g,nodes}}

export const BOOMS=[];

function buildBologna3d(){
  // the Two Towers: Asinelli straight and tall, Garisenda short and leaning
  for(const [x,y,h,lean]of[[...stato.C.towers[0],9,0],[...stato.C.towers[1],5.5,.07]]){const tx=T3(towerTex).clone();tx.repeat.set(1,h);tx.needsUpdate=true;const g=new THREE.Group();
    const body=new THREE.Mesh(new THREE.BoxGeometry(1,h,1),lam(0xffffff,{map:tx}));body.position.y=h/2;g.add(body);
    if(!lean){const top=new THREE.Mesh(new THREE.BoxGeometry(1.25,.25,1.25),lam(0x6a3020));top.position.y=h-.6;g.add(top);for(let i=0;i<4;i++)for(let k=0;k<4;k++){if(i&&i<3&&k&&k<3)continue;const m=new THREE.Mesh(new THREE.BoxGeometry(.16,.22,.16),lam(0x7a3a22));m.position.set(-.53+i*.353,h-.37,-.53+k*.353);g.add(m)}
      const shed=new THREE.Mesh(new THREE.BoxGeometry(.6,.5,.6),lam(0x8a4a2a));shed.position.y=h+.25;g.add(shed);const rf=new THREE.Mesh(new THREE.ConeGeometry(.5,.35,4),lam(0x5a2416));rf.position.y=h+.67;rf.rotation.y=Math.PI/4;g.add(rf);
      const lamp=new THREE.Mesh(new THREE.SphereGeometry(.06),glowM(0xff3020));lamp.position.y=h+.9;g.add(lamp)}
    g.position.set(x+.5,0,y+.5);g.rotation.z=lean;g.rotation.x=lean*.5;g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});WORLD.add(g)}
  // San Petronio: gable on top of the unfinished facade
  PETRO=glbStatic('petronio',/^(door_|glow_in)/);if(PETRO){PETRO.g.position.set(stato.C.mpos[0],0,stato.C.mpos[1]);WORLD.add(PETRO.g);if(PETRO.nodes.glow_in)PETRO.nodes.glow_in.visible=false}
  else{const gb=new THREE.Shape();gb.moveTo(0,0);gb.lineTo(9,0);gb.lineTo(4.5,1.6);gb.lineTo(0,0);const ge=new THREE.Mesh(new THREE.ExtrudeGeometry(gb,{depth:.6,bevelEnabled:false}),lam(0x9a5a3a));ge.position.set(6,4.4,27.05);ge.castShadow=true;WORLD.add(ge)}
  // overhead tram wire and its poles along Via Rizzoli
  const wire=new THREE.Mesh(new THREE.BoxGeometry(stato.C.wireX,.015,.015),lam(0x222222));wire.position.set(stato.C.wireX/2+.5,1.75,stato.TR+.5);WORLD.add(wire);
  for(let x=2;x<stato.C.wireX;x+=4){const p=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,1.95,6),lam(0x2a2a30));p.position.set(x+.5,.97,stato.TR-.6);const arm=new THREE.Mesh(new THREE.BoxGeometry(.03,.03,1.15),lam(0x2a2a30));arm.position.set(x+.5,1.82,stato.TR-.03);p.castShadow=true;WORLD.add(p,arm)}}

export const geo=(k,f)=>G3[k]||(G3[k]=f());

export function box(w,h,d,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo('b'+w+h+d,()=>new THREE.BoxGeometry(w,h,d)),mat);m.position.set(x,y,z);return m}

export function cyl(r1,r2,h,mat,x=0,y=0,z=0,seg=12){const m=new THREE.Mesh(geo('c'+r1+r2+h+seg,()=>new THREE.CylinderGeometry(r1,r2,h,seg)),mat);m.position.set(x,y,z);return m}

export function sph(r,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo('s'+r,()=>new THREE.SphereGeometry(r,14,10)),mat);m.position.set(x,y,z);return m}

// ---------- draw-call diet: static parts sharing a look are merged into one mesh ----------
const mkey=m=>[m.type,m.color&&m.color.getHex(),m.emissive&&m.emissive.getHex(),m.emissiveIntensity,m.map&&m.map.uuid,m.transparent,m.opacity,m.metalness,m.roughness].join('|');

function mergeGeos(list){const pos=[],nor=[],uv=[],idx=[],v=new THREE.Vector3(),nm=new THREE.Matrix3();let off=0;
  for(const [g,m]of list){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;nm.getNormalMatrix(m);
    for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(m);pos.push(v.x,v.y,v.z);v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();nor.push(v.x,v.y,v.z);uv.push(u?u.getX(i):0,u?u.getY(i):0)}
    if(g.index)for(let i=0;i<g.index.count;i++)idx.push(g.index.getX(i)+off);else for(let i=0;i<p.count;i++)idx.push(i+off);off+=p.count}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);return g}

// meshes: [[mesh, matrix]] -> one mesh per material look
export function mergeByMat(items){const by=new Map();for(const [o,m]of items){const k=mkey(o.material);let e=by.get(k);if(!e){e={mat:o.material,l:[]};by.set(k,e)}e.l.push([o.geometry,m])}
  return[...by.values()].map(e=>{const me=new THREE.Mesh(mergeGeos(e.l),e.mat);me.castShadow=me.receiveShadow=true;return me})}

// merge the direct, non-animated mesh children of a model
export function bake(g,keep=[]){for(const k of keep)k.traverse(o=>o.userData.spin=1);const ks=new Set(keep),list=[];for(const o of[...g.children])if(o.isMesh&&!ks.has(o)&&!Array.isArray(o.material)){o.updateMatrix();list.push([o,o.matrix.clone()]);g.remove(o)}for(const m of mergeByMat(list))g.add(m);return g}

export const MODELS={
  m(){const g=new THREE.Group(),grn=lam(0x13a878),blk=lam(0x151515),st=lam(0xb8c0c8);g.add(box(.56,.05,.15,grn,0,.1,0));
    const w=[];for(const x of[-.24,.24]){const wh=cyl(.075,.075,.05,blk,x,.075,0,14);wh.rotation.x=Math.PI/2;g.add(wh);w.push(wh)}
    const stem=cyl(.018,.018,.52,st,.24,.36,0);stem.rotation.z=-.12;g.add(stem);g.add(box(.04,.03,.34,blk,.27,.62,0));
    const head=box(.12,.13,.2,blk,.29,.71,0);g.add(head);const eyes=glowM(0xff3020);g.add(box(.02,.035,.05,eyes,.355,.73,-.05),box(.02,.035,.05,eyes,.355,.73,.05),box(.02,.015,.13,eyes,.355,.685,0));
    g.add(box(.02,.03,.05,glowM(0xffe23a),.29,.12,0));const lbl=new THREE.Mesh(geo('pl',()=>new THREE.PlaneGeometry(.3,.045)),new THREE.MeshLambertMaterial({map:LBL('RENT',60,9,'#13a878','#fff',7)}));lbl.position.set(-.02,.1,.077);g.add(lbl);
    g.userData={wheels:w,eyes};return bake(g,w)},
  d(){const g=new THREE.Group(),wh=lam(0xeceef2),dk=lam(0x2a2a2e),eye=glowM(0xff2020);g.add(box(.34,.12,.26,wh,0,0,0),box(.35,.035,.27,lam(0xff6a1a),0,-.045,0));const e=sph(.045,eye,.17,0,0);g.add(e);
    const rot=[];for(const [x,z]of[[-.24,-.2],[.24,-.2],[-.24,.2],[.24,.2]]){const arm=box(Math.abs(x)*1.6,.025,.025,dk,x/2,.05,z/1);arm.rotation.y=Math.atan2(z,x);g.add(cyl(.02,.02,.06,dk,x,.08,z));const r=new THREE.Mesh(geo('rotor',()=>new THREE.BoxGeometry(.24,.006,.03)),new THREE.MeshBasicMaterial({color:0xc8d0d8,transparent:true,opacity:.7}));r.position.set(x,.11,z);g.add(r);rot.push(r)}
    const pk=new THREE.Mesh(geo('pkg',()=>new THREE.BoxGeometry(.26,.2,.2)),[lam(0xb07a40),lam(0xb07a40),lam(0x8a5a30),lam(0x8a5a30),new THREE.MeshLambertMaterial({map:LBL('RAGÙ EXPRESS',64,40,'#b07a40','#fff',8)}),new THREE.MeshLambertMaterial({map:LBL('RAGÙ EXPRESS',64,40,'#b07a40','#fff',8)})]);pk.position.y=-.2;pk.rotation.y=Math.PI/2;g.add(pk);
    g.add(cyl(.006,.006,.1,dk,0,-.09,0));g.userData={rot,eyes:eye};return bake(g,rot)},
  c(){const g=new THREE.Group(),gr=lam(0x7d8590),dk=lam(0x5a6270),eye=glowM(0xff2020);const b=sph(.16,gr);b.scale.set(1.35,.85,.9);g.add(b);
    const h=sph(.085,lam(0x737b88),.2,.12,0);g.add(h);const ring=new THREE.Mesh(geo('ring',()=>new THREE.TorusGeometry(.07,.02,6,14)),lam(0x3fa08a,{emissive:0x402060,emissiveIntensity:.5}));ring.position.set(.16,.06,0);ring.rotation.y=Math.PI/2;g.add(ring);
    const bk=new THREE.Mesh(geo('beak',()=>new THREE.ConeGeometry(.025,.09,8)),lam(0xd0d4d8));bk.rotation.z=-Math.PI/2;bk.position.set(.31,.11,0);g.add(bk);g.add(sph(.022,eye,.27,.15,-.05),sph(.022,eye,.27,.15,.05));
    const wings=[];for(const s of[-1,1]){const p=new THREE.Group();p.position.set(0,.06,s*.1);const w=box(.24,.02,.3,dk,-.02,0,s*.15);p.add(w);g.add(p);wings.push(p)}
    const tail=box(.16,.02,.14,dk,-.27,.02,0);tail.rotation.z=.2;g.add(tail);g.add(cyl(.01,.01,.08,lam(0x9aa0a8),0,.18,0));const r=new THREE.Mesh(geo('rotor2',()=>new THREE.BoxGeometry(.34,.006,.03)),new THREE.MeshBasicMaterial({color:0xc8d0d8,transparent:true,opacity:.7}));r.position.y=.22;g.add(r);
    g.add(box(.02,.12,.02,lam(0xd24a3a),-.02,-.18,-.05),box(.02,.12,.02,lam(0xd24a3a),-.02,-.18,.05));g.userData={wings,rot:[r],eyes:eye};return bake(g,[r])}};

export function mkMorta(){const g=new THREE.Group(),c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.fillStyle='#f2a6b2';q.fillRect(0,0,128,128);for(let i=0;i<60;i++){q.fillStyle=i%5?'#fff3f0':'#5ab04a';q.beginPath();q.arc(Math.random()*128,Math.random()*128,i%5?4:2.5,0,7);q.fill()}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(geo('morta',()=>new THREE.CylinderGeometry(.2,.2,.07,28)),[lam(0xa8606c),new THREE.MeshLambertMaterial({map:t,emissive:0x401818}),new THREE.MeshLambertMaterial({map:t})]);m.rotation.x=1.2;g.add(m);return g}

export function mkBox(){const g=new THREE.Group(),side=new THREE.MeshLambertMaterial({map:LBL('TORTELLINI',80,50,'#b8361f','#fff',11),emissive:0x301008}),cr=lam(0xf4ead5);g.add(new THREE.Mesh(geo('tbox',()=>new THREE.BoxGeometry(.32,.2,.22)),[side,side,cr,cr,side,side]));g.children[0].position.y=.1;
  for(let i=0;i<3;i++){const t=new THREE.Mesh(geo('tor',()=>new THREE.TorusGeometry(.045,.026,8,16,Math.PI*1.7)),lam(0xe8a83a));t.position.set(-.09+i*.09,.23,0);t.rotation.x=-1.2;g.add(t)}return g}

export const PROPS={
  B(){const g=new THREE.Group();let t=G3.stripe;if(!t){const c=document.createElement('canvas');c.width=256;c.height=32;const q=c.getContext('2d');for(let i=-1;i<20;i++){q.fillStyle=i%2?'#fff':'#e8541a';q.beginPath();q.moveTo(i*16,0);q.lineTo(i*16+16,0);q.lineTo(i*16+32,32);q.lineTo(i*16+16,32);q.fill()}
    t=G3.stripe=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace}g.add(box(.95,.16,.04,new THREE.MeshLambertMaterial({map:t}),0,.5,0),box(.95,.1,.04,lam(0xe8541a),0,.25,0));
    for(const x of[-.42,.42])g.add(box(.04,.55,.04,lam(0xdddddd),x,.28,0),box(.04,.02,.3,lam(0xdddddd),x,.01,0));
    const s=new THREE.Mesh(geo('sign',()=>new THREE.BoxGeometry(.5,.32,.02)),[lam(0xffd23a),lam(0xffd23a),lam(0xffd23a),lam(0xffd23a),new THREE.MeshLambertMaterial({map:LBL('LAVORI TRAM',60,38,'#ffd23a','#111',9),emissive:0x221a00}),new THREE.MeshLambertMaterial({map:LBL('LAVORI TRAM',60,38,'#ffd23a','#111',9)})]);s.position.y=.78;g.add(s);return g},
  K(){const g=new THREE.Group();g.add(box(.26,.03,.26,lam(0x222222),0,.015,0),cyl(.025,.11,.45,lam(0xff5a1a),0,.24,0,14),cyl(.06,.075,.06,lam(0xffffff),0,.3,0,14));return g},
  L(){const g=new THREE.Group(),ir=lam(0x1a1a1e);g.add(cyl(.035,.05,1.7,ir,0,.85,0,8),cyl(.09,.11,.1,ir,0,.05,0,8),box(.14,.03,.14,ir,0,1.72,0));const lt=box(.12,.16,.12,new THREE.MeshLambertMaterial({color:0xfff0c0,emissive:0xffb84a,emissiveIntensity:2.4}),0,1.82,0);g.add(lt);g.add(new THREE.Mesh(geo('lcap',()=>new THREE.ConeGeometry(.13,.1,4)),ir));g.children.at(-1).position.y=1.95;g.children.at(-1).rotation.y=Math.PI/4;return g},
  N(){const S=glbStatic('neptune');if(S){S.g.scale.setScalar(.78);return S.g}const g=new THREE.Group(),stone=lam(0xd8d0c4),br=new THREE.MeshLambertMaterial({color:0x5a6a44,emissive:0x101808});g.add(cyl(.95,1,.22,stone,0,.11,0,32),cyl(.86,.86,.03,new THREE.MeshLambertMaterial({color:0x4a90b8,emissive:0x0a2030}),0,.2,0,32),box(.7,.6,.7,stone,0,.5,0),box(.9,.12,.9,lam(0xc8c0b4),0,.84,0),box(.5,.35,.5,stone,0,1.06,0));
    const body=cyl(.11,.14,.5,br,0,1.5,0,10);g.add(body,sph(.09,br,0,1.83,0),cyl(.035,.03,.36,br,-.14,1.62,0,6),cyl(.06,.07,.32,br,.06,1.14,0,8));const arm=cyl(.03,.03,.34,br,.16,1.62,0,6);arm.rotation.z=-1;g.add(arm);
    g.add(cyl(.012,.012,.9,br,.32,1.6,0,6));for(const z of[-.05,0,.05])g.add(cyl(.01,.01,.12,br,.32,2.08,z,5));return g}};

export function buildTram(col=0xc4161c,dkc=0x8a0e12,label='LINEA ROSSA'){const g=new THREE.Group(),red=lam(col),dk=lam(dkc),win=new THREE.MeshLambertMaterial({color:0x1a2a3a,emissive:0xffc070,emissiveIntensity:.55}),wh=lam(0xe8e8ea);
  for(let i=0;i<4;i++){const s=new THREE.Group();s.add(box(1.02,.95,.88,red,0,.62,0),box(1.03,.18,.89,dk,0,.12,0),box(1.03,.05,.89,wh,0,.4,0),box(.98,.06,.84,lam(0x2a2a2e),0,1.12,0));
    for(const z of[-.445,.445])for(const x of[-.3,0,.3])s.add(box(.24,.3,.01,win,x,.72,z));
    if(i===0){s.add(box(.01,.36,.7,win,.515,.74,0));const hl=glowM(0xfff7c0);s.add(box(.02,.06,.1,hl,.52,.3,-.3),box(.02,.06,.1,hl,.52,.3,.3));const sg=new THREE.Mesh(geo('tsg',()=>new THREE.PlaneGeometry(.6,.1)),new THREE.MeshBasicMaterial({map:LBL(label,80,14,'#111','#ff8a1a',10)}));sg.rotation.y=Math.PI/2;sg.position.set(.52,1.02,0);s.add(sg);
      const pan=box(.03,.5,.03,lam(0x2a2a2e),0,1.4,0);pan.rotation.z=.5;s.add(pan,box(.3,.02,.03,lam(0x2a2a2e),.12,1.66,0))}
    s.userData.i=i;bake(s);g.add(s)}g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.visible=false;SCN.add(g);return g}

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.skyTex=skyTex;
stato.buildWorld=buildWorld;
}

// run once, in the order listed in main.js
export function avvia(){
// ================= 3D renderer (three.js / WebGL) =================
stato.FR=24;
stato.FG=12;
stato.FB=34;
stato.FOGD=17;
stato.DAY=false;
stato.LMO=0;
stato.LC=[.74,1.05,.74,.7,.76,.22];
stato.SUX=0;
stato.SUY=0;
stato.SA=0;
stato.RK=[];
stato.MK=[];
WORLDC='';
TEXC=new Map();
GLOWC=new Map();
G3={};
// 2 units tall textures become 3 storey facades: the upper floor is repeated on top
C3=new Map();
GB=class GB{constructor(){this.p=[];this.u=[];this.c=[];this.n=[];this.i=[]}
  quad(a,b,c,d,uv,col){const o=this.p.length/3;const vs=[a,b,c,d];for(let k=0;k<4;k++){this.p.push(...vs[k]);this.u.push(...uv[k]);this.c.push(...col[k])}
    const e1=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e2=[d[0]-a[0],d[1]-a[1],d[2]-a[2]],nx=e1[1]*e2[2]-e1[2]*e2[1],ny=e1[2]*e2[0]-e1[0]*e2[2],nz=e1[0]*e2[1]-e1[1]*e2[0],l=Math.hypot(nx,ny,nz)||1;for(let k=0;k<4;k++)this.n.push(nx/l,ny/l,nz/l);this.i.push(o,o+1,o+2,o,o+2,o+3)}
  mesh(mat){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setIndex(this.i);const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m}};
SKYC=new Map();
// normal map from the luminance of a texture, so plaster, bricks and frames catch the light
NRMC=new Map();
PETRO=null;
stato.NCAS=null;
// ---------- props, enemies, pickups ----------
LBLC=new Map();
LBL=(s,w,h,bg,fg,size)=>{const key=[s,w,h,bg,fg,size].join();if(LBLC.has(key))return LBLC.get(key);const c=document.createElement('canvas');c.width=w*4;c.height=h*4;const g=c.getContext('2d');g.scale(4,4);g.fillStyle=bg;g.fillRect(0,0,w,h);txt(g,s,w/2,h/2+1,size,fg,'900');const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;LBLC.set(key,t);return t};
}

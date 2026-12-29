import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {OPT, OPTL, canvasOf} from './01-opzioni.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';
import {veBH} from '../citta/venezia/01-dati.js';
import {hsh} from './03b-carica-mappa.js';
import {P, foes, items, obs, isSolid, cell, N4} from './04-stato-audio-input.js';
import {RND, SCN, CAM, GSCN, GCAM, WORLD, warm, gq, fBox, mulC, geo, mergeByMat, PROPS} from './06-render-base.js';
import {std} from './07-nemici-3d.js';
import {VFLOOD, VWATER, GLOWT} from '../citta/venezia/02-3d.js';
import {mare} from './31-mare.js';

let LOWGPU, FX, FXSZ;
// ---- tileable noise: R broad stains, G fine grain, B vertical drips
let NZT=null;

export function noiseT(){if(NZT)return NZT;const N=256,c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N);let s=9173;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const layer=(fx,fy)=>{const v=new Float32Array(fx*fy).map(r);return(x,y)=>{const u=x/N*fx,w=y/N*fy,x0=u|0,y0=w|0,a=u-x0,b=w-y0,k=a*a*(3-2*a),l=b*b*(3-2*b),q=(i,j)=>v[(j%fy)*fx+i%fx];return(q(x0,y0)*(1-k)+q(x0+1,y0)*k)*(1-l)+(q(x0,y0+1)*(1-k)+q(x0+1,y0+1)*k)*l}};
  const A=[4,8,16,32,64].map(f=>layer(f,f)),B=[32,64,128].map(f=>layer(f,f)),D=[layer(48,3),layer(96,6),layer(20,2)],sum=(L,x,y)=>{let t=0,a=.5,n=0;for(const f of L){t+=f(x,y)*a;n+=a;a*=.55}return t/n};
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=(y*N+x)*4;im.data[i]=Math.max(0,Math.min(1,(sum(A,x,y)-.5)*1.7+.5))*255;im.data[i+1]=sum(B,x,y)*255;im.data[i+2]=sum(D,x,y)*255;im.data[i+3]=255}
  g.putImageData(im,0,0);NZT=new THREE.CanvasTexture(c);NZT.wrapS=NZT.wrapT=THREE.RepeatWrapping;NZT.anisotropy=4;return NZT}

// ---- age and dirt on every wall, wear and damp on every floor: no two houses look the same any more
function weather(m,floor){const wet=stato.C.wet||0,wash=stato.C.wash===undefined?1:stato.C.wash;m.customProgramCacheKey=()=>'wx'+(floor?'f':'w')+(stato.C.day?1:0)+wet+'_'+wash;m.onBeforeCompile=s=>{s.uniforms.uNz={value:noiseT()};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>','#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
  let f=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;uniform sampler2D uNz;float gPud=0.,gGr=.5;');
  if(floor){f=f.replace('#include <color_fragment>',`#include <color_fragment>
    {float a=texture2D(uNz,vWP.xz*.071).r,b=texture2D(uNz,vWP.xz*.31+.37).r;gGr=texture2D(uNz,vWP.xz*1.9).g;
     diffuseColor.rgb*=mix(.76,1.16,a)*mix(.9,1.08,b)*mix(.9,1.1,gGr);
     gPud=smoothstep(.55,.72,a*.65+b*.35)*${wet.toFixed(2)};diffuseColor.rgb*=1.-gPud*.45;}`)
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>\nroughnessFactor=mix(mix(.62,.95,gGr),.07,gPud);`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>\nnormal=normalize(mix(normal,nonPerturbedNormal,gPud*.93));`)}
  else f=f.replace('#include <color_fragment>',`#include <color_fragment>
    {vec2 w=vec2(vWP.x+vWP.z,vWP.y);float a=texture2D(uNz,w*vec2(.11,.17)).r,b=texture2D(uNz,w*.53+.21).r,d=texture2D(uNz,vec2(w.x*.42,w.y*.11)).b;gGr=texture2D(uNz,w*2.3).g;
     diffuseColor.rgb*=mix(1.,mix(.84,1.13,a)*mix(.93,1.06,b)*mix(.93,1.07,gGr)*(1.-.26*smoothstep(.52,.74,d)),${wash.toFixed(2)});
     diffuseColor.rgb*=mix(.7,1.,smoothstep(-.02,.34,vWP.y+(b-.5)*.22));${stato.C.day?'float L=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(vec3(L),diffuseColor.rgb,.95)*1.1+vec3(.006,.005,.004);':''}}`);
  s.fragmentShader=f};return m}

// corners are darker where floor and walls meet
const AOD=[];

export function floorAO(a,b){let k=1;for(const [r,v]of[[.04,.56],[.29,.86]]){for(const [x,y]of AOD){const c=cell(a+x*r,b+y*r);if(isSolid(c)&&c!=='W'){k=Math.min(k,v);break}}if(k<1)break}return k}

// ---- soft clouds for the sky panoramas
// ---- water that moves and mirrors the sky
let WVT=null;

export let WTIME={value:0};

function waveT(){if(WVT)return WVT;const N=256,H=new Float32Array(N*N);let s=4177;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let k=0;k<34;k++){const fx=Math.round((r()*2-1)*11),fy=Math.round((r()*2-1)*11)||1,am=1/(1.2+Math.hypot(fx,fy)),ph=r()*6.28;for(let y=0;y<N;y++)for(let x=0;x<N;x++)H[y*N+x]+=am*Math.sin((x*fx+y*fy)/N*6.28319+ph)}
  const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d'),im=g.createImageData(N,N);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const h=(i,j)=>H[((j+N)%N)*N+(i+N)%N],nx=(h(x-1,y)-h(x+1,y))*2.6,ny=(h(x,y-1)-h(x,y+1))*2.6,l=Math.hypot(nx,ny,1),i=(y*N+x)*4;im.data[i]=(nx/l*.5+.5)*255;im.data[i+1]=(ny/l*.5+.5)*255;im.data[i+2]=(1/l*.5+.5)*255;im.data[i+3]=255}
  g.putImageData(im,0,0);WVT=new THREE.CanvasTexture(c);WVT.wrapS=WVT.wrapT=THREE.RepeatWrapping;WVT.anisotropy=8;return WVT}

export function waterMat(col,deep,o={}){const m=new THREE.MeshStandardMaterial({color:col,roughness:.13,metalness:0,envMapIntensity:1.25,...o});m.customProgramCacheKey=()=>'water';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uWv:{value:waveT()},uT:WTIME,uDeep:{value:new THREE.Color(deep)}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>','#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;uniform sampler2D uWv;uniform float uT;uniform vec3 uDeep;vec3 gW;')
   .replace('#include <color_fragment>',`#include <color_fragment>
    {vec2 p=vWP.xz;vec3 a=texture2D(uWv,p*.16+vec2(uT*.012,uT*.007)).xyz*2.-1.,b=texture2D(uWv,p*.47-vec2(uT*.02,-uT*.013)).xyz*2.-1.,c=texture2D(uWv,p*.043+vec2(-uT*.004,uT*.005)).xyz*2.-1.;
     float far=clamp(length(vWP-cameraPosition)/38.,0.,1.);gW=normalize(vec3((a.xy*.55+b.xy*.45+c.xy*.5)*mix(.62,.2,far),1.));
     diffuseColor.rgb=mix(uDeep,diffuseColor.rgb,clamp(.5+(a.x+b.y+c.x)*.55,0.,1.));}`)
   .replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(gW.x,gW.z,gW.y,0.)).xyz);')};return m}

const SHOPLOW=/^(bottega|putia|bacaro|maschere|murano|souvenir|vetrina)$/;

const AWN=[[[.72,.1,.09],[.93,.9,.82]],[[.1,.34,.2],[.93,.9,.82]],[[.12,.22,.45],[.93,.9,.82]],[[.82,.5,.1],[.93,.9,.82]]];

export function groundDetail(D,x,y,dx,dy,low,h,l){const w=warm(l),h2=hsh(x*7+dx,y*11+dy),st=mulC(stato.C.id==='bo'?[.5,.4,.36]:[.42,.4,.37],w),lt=mulC([.9,.86,.76],w),ir=mulC([.1,.1,.11],w),B=(a,b,c,d,e,f,k,kb)=>fBox(D,x,y,dx,dy,a,b,c,d,e,f,k,kb);
  const door=low==='door'||low==='portone',shop=SHOPLOW.test(low),gap=door?[.23,.77]:low==='shut'?[.12,.88]:[.13,.87];
  B(0,gap[0],0,.075,0,.022,st);B(gap[1],1,0,.075,0,.022,st);
  if(door){B(.24,.76,0,.022,0,.05,st);
    // a wall lantern beside the door
    const u=h2&1?.12:.88;B(u-.012,u+.012,.84,.86,0,.1,ir);B(u-.032,u+.032,.69,.82,.055,.12,stato.C.day?mulC([.95,.85,.6],w):[2.6,1.15,.34]);B(u-.04,u+.04,.82,.838,.045,.13,ir);B(u-.036,u+.036,.676,.69,.05,.125,ir)}
  else if(low==='shut'){B(.1,.9,.775,.86,0,.065,mulC([.42,.43,.46],w));B(.1,.13,0,.775,0,.03,ir);B(.87,.9,0,.775,0,.03,ir)}
  else if(shop){const top=.795,bot=.665,out=.2,cs=AWN[(h2>>>3)%4],n=9,cx=x+.5+dx*.5,cz=y+.5+dy*.5,rx=dy,rz=-dx,P=(u,v,d)=>[cx+rx*(u-.5)+dx*d,v,cz+rz*(u-.5)+dy*d];
    for(let i=0;i<n;i++){const a=.08+i*.84/n,b=.08+(i+1)*.84/n,k=mulC(cs[i&1],w),ks=k.map(c=>c*.45);gq(D,[P(a,bot,out),P(b,bot,out),P(b,top,.01),P(a,top,.01)],[dx,1,dy],k);gq(D,[P(a,bot-.004,out),P(b,bot-.004,out),P(b,top-.012,.01),P(a,top-.012,.01)],[-dx,-1,-dy],ks);
      const m=(a+b)/2;gq(D,[P(a,bot-.035,out),P(b,bot-.035,out),P(b,bot,out),P(a,bot,out)],[dx,0,dy],k);gq(D,[P(a+.012,bot-.055,out),P(b-.012,bot-.055,out),P(b,bot-.035,out),P(a,bot-.035,out)],[dx,0,dy],k)}
    B(.085,.095,bot-.01,bot+.004,0,out,ir);B(.905,.915,bot-.01,bot+.004,0,out,ir);B(.13,.87,0,.04,0,.03,st)}
  if(h2%4===0){const u=h2&16?.022:.978,cp=mulC([.26,.14,.09],w);B(u-.011,u+.011,.03,h-.12,.006,.032,cp);for(let v=.5;v<h-.2;v+=.75)B(u-.017,u+.017,v,v+.018,0,.038,ir)}}

export function roofQuad(b,x,y,dx,dy,h,col,uv){const rx=dy,rz=-dx,cx=x+.5+dx*.5,cz=y+.5+dy*.5,out=s=>{const c=cell(x+rx*s,y+rz*s);return!isSolid(c)||c==='W'},L=out(-1),R=out(1),P=(u,v,d)=>[cx+rx*(u-.5)+dx*d,v,cz+rz*(u-.5)+dy*d],a=L?-.17:-.01,c=R?1.17:1.01,e=L?.5:-.01,f=R?.5:1.01;
  b.quad(P(a,h+.015,.17),P(c,h+.015,.17),P(f,h+.42,-.5),P(e,h+.42,-.5),[[a*2,0],[c*2,0],[f*2,1.4],[e*2,1.4]],[col,col,col,col])}

// ---- round soft shadow under whoever walks, rides or flies
let BLOB=null;

export function blobs(){if(!BLOB||BLOB.parent!==SCN){const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),gr=q.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(.45,'rgba(0,0,0,.58)');gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(0,0,64,64);
    const pg=new THREE.PlaneGeometry(1,1);pg.rotateX(-Math.PI/2);BLOB=new THREE.InstancedMesh(pg,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),160);BLOB.frustumCulled=false;BLOB.renderOrder=1;SCN.add(BLOB)}
  // deeper, wider shadows at night: on dark paving a light one can hardly be seen
  const giorno=stato.C.day,largo=giorno?1.15:1.25;BLOB.material.opacity=giorno?.8:.95;
  let n=0;const M=new THREE.Matrix4(),put=(x,y,s,z=0)=>{if(n>=160||Math.hypot(x-P.x,y-P.y)>16)return;const g=stato.C.id==='ve'?veBH(x,y):0;M.makeScale(s*largo,1,s*largo);M.setPosition(x,g+.014,y);BLOB.setMatrixAt(n++,M)};
  for(const f of foes)if(!f.dead&&!f.hid)put(f.x,f.y,(f.ws||.5)*Math.max(.55,1.25-f.z*.5));for(const v of stato.NPCS)put(v.x,v.y,.62);if(stato.C.id==='ve')for(const v of stato.VTOUR)put(v.x,v.y,.6);for(const i of items)if(!i.got)put(i.x,i.y,.5);for(const o of obs)if(PROPS[o.k]&&!o.z)put(o.x,o.y,Math.min(1.9,o.r*3.4));
  BLOB.count=n;BLOB.instanceMatrix.needsUpdate=true}

// ---- a hand modelled as one continuous skin: rounded bones blended together, then turned into a mesh
export function blobMesh(sdf,paint,lo,hi,st,mat){const n=[0,1,2].map(i=>Math.ceil((hi[i]-lo[i])/st)+1),[X,Y,Z]=n,V=new Float32Array(X*Y*Z),id=(x,y,z)=>(z*Y+y)*X+x;
  const K=5;   // blocks far from the surface are filled with one sample
  for(let z=0;z<Z;z+=K)for(let y=0;y<Y;y+=K)for(let x=0;x<X;x+=K){const c=sdf(lo[0]+(x+2)*st,lo[1]+(y+2)*st,lo[2]+(z+2)*st),far=Math.abs(c)>st*6;
    for(let k=z;k<Math.min(Z,z+K);k++)for(let j=y;j<Math.min(Y,y+K);j++)for(let i=x;i<Math.min(X,x+K);i++)V[id(i,j,k)]=far?c:sdf(lo[0]+i*st,lo[1]+j*st,lo[2]+k*st)}
  const at=new Int32Array(X*Y*Z).fill(-1),P=[],N=[],C=[],I=[],E=[];for(let a=0;a<8;a++)for(const b of[1,2,4])if(!(a&b))E.push([a,a|b]);const e=st*.6;
  for(let z=0;z<Z-1;z++)for(let y=0;y<Y-1;y++)for(let x=0;x<X-1;x++){const v=[];let m=0;for(let k=0;k<8;k++){v[k]=V[id(x+(k&1),y+(k>>1&1),z+(k>>2))];if(v[k]<0)m|=1<<k}if(m===0||m===255)continue;
    let s=[0,0,0],c=0;for(const [a,b]of E)if((m>>a&1)!==(m>>b&1)){const t=v[a]/(v[a]-v[b]);for(let i=0;i<3;i++){const p=a>>i&1,q=b>>i&1;s[i]+=p+(q-p)*t}c++}
    const p=[lo[0]+(x+s[0]/c)*st,lo[1]+(y+s[1]/c)*st,lo[2]+(z+s[2]/c)*st],g=[sdf(p[0]+e,p[1],p[2])-sdf(p[0]-e,p[1],p[2]),sdf(p[0],p[1]+e,p[2])-sdf(p[0],p[1]-e,p[2]),sdf(p[0],p[1],p[2]+e)-sdf(p[0],p[1],p[2]-e)],l=Math.hypot(...g)||1;
    at[id(x,y,z)]=P.length/3;P.push(...p);N.push(g[0]/l,g[1]/l,g[2]/l);C.push(...paint(p[0],p[1],p[2]))}
  const D=[1,X,X*Y];for(let z=1;z<Z-1;z++)for(let y=1;y<Y-1;y++)for(let x=1;x<X-1;x++){const o=id(x,y,z),q=V[o]<0;for(let i=0;i<3;i++){if(q===(V[o+D[i]]<0))continue;const u=D[(i+1)%3],w=D[(i+2)%3],a=at[o-u-w],b=at[o-w],c=at[o],d=at[o-u];if(q)I.push(a,b,c,a,c,d);else I.push(a,c,b,a,d,c)}}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('color',new THREE.Float32BufferAttribute(C,3));G.setIndex(I);return new THREE.Mesh(G,mat)}

function handMeshes(){const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25},
    cone=(x,y,z,a,b,ra,rb)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],px=x-a[0],py=y-a[1],pz=z-a[2],t=Math.max(0,Math.min(1,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return Math.hypot(px-bx*t,py-by*t,pz-bz*t)-ra-(rb-ra)*t},
    chain=(x,y,z,f)=>{let d=1;for(let i=0;i+1<f.length;i++)d=smin(d,cone(x,y,z,f[i],f[i+1],f[i][3],f[i+1][3]),.003);return d};
  // each finger: knuckle, two joints, tip (x, y, z, radius); the index rests on the trigger, the others close round the grip
  const F=[[[.031,-.057,.112,.0135],[.036,-.056,.07,.0118],[.022,-.06,.046,.0105],[.002,-.062,.042,.0088]]];
  for(let i=1;i<4;i++){const y=-.058-.0235*i,z=.104+.0235*i*.36,k=i===3?.88:1;F.push([[.034,y,z+.012,.0136*k],[.03,y-.002,z-.024,.0122*k],[.0,y-.004,z-.034,.0112*k],[-.0245,y-.005,z-.016,.0102*k],[-.027,y-.005,z-.004,.0088*k]])}
  const T=[[.012,-.098,.176,.02],[-.017,-.07,.148,.0165],[-.031,-.053,.112,.0136],[-.034,-.05,.082,.0104]],W=[.036,-.122,.212],
    palm=(x,y,z)=>{let d=cone(x,y,z,[.026,-.075,.158],[.026,-.128,.17],.022,.019);for(const f of F)d=smin(d,cone(x,y,z,[.028,f[0][1]*.75-.03,.17],f[0],.017,.0132),.012);d=smin(d,cone(x,y,z,W,[.024,-.1,.17],.0235,.024),.016);return smin(d,cone(x,y,z,W,[.085,-.19,.33],.0235,.031),.012)},
    skinD=(x,y,z)=>{let f=1;for(const q of F)f=smin(f,chain(x,y,z,q),.0028);let d=smin(palm(x,y,z),f,.009);return smin(d,chain(x,y,z,T),.011)},
    joints=[...F.flatMap(q=>q.slice(0,3)),T[2]],
    paint=(x,y,z)=>{let r=0;for(const j of joints)r=Math.max(r,1-Math.hypot(x-j[0],y-j[1],z-j[2])/.021);r=Math.max(0,r);const v=.5+.5*Math.sin(x*190+Math.sin(z*130)*1.7)*Math.sin(y*170+x*60);let c=[.5+.035*v-.03*r,.225-.075*r+.025*v,.13-.05*r+.018*v];return c};
  const hand=blobMesh(skinD,paint,[-.055,-.215,.022],[.115,-.028,.29],.0036,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.58,envMapIntensity:.7}));
  // shirt sleeve with folds and a turned cuff
  const A=[.043,-.135,.227],B=[.135,-.262,.47],ax=B.map((v,i)=>v-A[i]),L=Math.hypot(...ax),sl=(x,y,z)=>((x-A[0])*ax[0]+(y-A[1])*ax[1]+(z-A[2])*ax[2])/L;
  const sleeve=blobMesh((x,y,z)=>{const s=sl(x,y,z),cuff=s<.034?.0035:0,fold=s>.036?(Math.sin(s*150+Math.sin(x*70+y*40)*1.6)*.0022+Math.sin(s*63+x*45)*.002):0,px=x-A[0]-ax[0]*s/L,py=y-A[1]-ax[1]*s/L,pz=z-A[2]-ax[2]*s/L,r=Math.hypot(px,py,pz);return Math.max(r-(.036+s*.075)-cuff-fold,.0305-Math.max(0,s-.018)-r,-s)},
    (x,y,z)=>{const s=sl(x,y,z);return s<.034?[.34,.04,.028]:[.42,.05,.035]},[-.01,-.35,.2],[.2,-.08,.43],.0046,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92,envMapIntensity:.5,side:THREE.DoubleSide}));
  const grip=blobMesh((x,y,z)=>cone(x*1.15,y,z,[0,-.035,.098],[0,-.143,.134],.0165,.0205)-.0012*Math.sin((y+z*.3)*420)*.5,()=>[.16,.06,.022],[-.03,-.18,.07],[.03,-.02,.17],.004,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.45}));
  // nails and the gold piping of the cuff are separate smooth pieces
  const nm=new THREE.MeshStandardMaterial({color:0xe3b09c,roughness:.3}),gm=new THREE.MeshStandardMaterial({color:0xd8a848,metalness:.6,roughness:.4}),nail=(p,n,u,w,l)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),nm),N=new THREE.Vector3(...n).normalize(),U=new THREE.Vector3(...u);U.addScaledVector(N,-U.dot(N)).normalize();m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(U,N),U,N));m.position.set(p[0],p[1],p[2]).addScaledVector(N,p[3]-.0009);m.scale.set(w,l,.0019);return m};
  const nails=[nail(T[3],[-.75,.62,-.1],[0,0,1],.0062,.0078),...F.slice(1).map(q=>nail(q[4],[-.93,.12,.3],[.15,0,1],.0052,.0062))];
  const dir=new THREE.Vector3(...ax).normalize(),pipe=[.004,.03].map(s=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.0397+s*.075,.0017,8,40),gm);m.position.set(...A).addScaledVector(dir,s);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),dir);return m});
  return[hand,sleeve,grip,...nails,...pipe]}

// ---- bloom and colour grading, drawn by hand so nothing has to be downloaded; dropped by itself on slow phones
export const FXG={ba:{b:.2,th:1.25,lift:[.004,.005,.008],gain:[1.04,1.02,.98],sat:1.12,vig:.24},fi:{b:.2,th:1.25,lift:[.006,.004,.004],gain:[1.05,1.01,.96],sat:1.1,vig:.25},ca:{b:.2,th:1.25,lift:[.004,.005,.008],gain:[1.04,1.02,.98],sat:1.1,vig:.24},bo:{b:.62,th:.85,lift:[.016,.008,.026],gain:[1.06,1,1.02],sat:1.02,vig:.5},na:{b:.22,th:1.25,lift:[.004,.005,.008],gain:[1.05,1.015,.97],sat:1.08,vig:.26},mi:{b:.24,th:1.2,lift:[.005,.006,.009],gain:[1,1.01,1.04],sat:1.1,vig:.28},rm:{b:.26,th:1.2,lift:[.006,.005,.004],gain:[1.07,1.01,.94],sat:1.05,vig:.3},pa:{b:.26,th:1.2,lift:[.006,.005,.004],gain:[1.06,1.01,.95],sat:1.06,vig:.28},ve:{b:.26,th:1.2,lift:[.005,.006,.008],gain:[1.03,1.01,.99],sat:1.06,vig:.26}};

function fxInit(){const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',mk=(f,un)=>new THREE.ShaderMaterial({vertexShader:vs,fragmentShader:f,uniforms:un,depthTest:false,depthWrite:false,toneMapped:false}),rt=(s=0)=>new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:s,depthBuffer:s>0});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),sc=new THREE.Scene();q.frustumCulled=false;sc.add(q);
  FX={w:0,h:0,q,sc,cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1),A:rt(LOWGPU?2:4),B:[rt(),rt(),rt(),rt()],
   br:mk('varying vec2 u;uniform sampler2D t;uniform vec2 p;uniform float th;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i%2)*2.-1.,float(i/2)*2.-1.);c+=min(texture2D(t,u+o*p).rgb,vec3(9.));}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(th,th+1.1,l),1.);}',{t:{value:null},p:{value:new THREE.Vector2()},th:{value:1}}),
   bl:mk('varying vec2 u;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+p*1.385).rgb+texture2D(t,u-p*1.385).rgb)*.3162;c+=(texture2D(t,u+p*3.231).rgb+texture2D(t,u-p*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},p:{value:new THREE.Vector2()}}),
   out:mk(`varying vec2 u;uniform sampler2D t,b1,b2;uniform float ex,bk,sat,vig;uniform vec3 lift,gain;
    vec3 fit(vec3 v){vec3 a=v*(v+.0245786)-.000090537,b=v*(.983729*v+.4329510)+.238081;return a/b;}
    vec3 aces(vec3 c){const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(O*fit(I*(c*ex/.6)),0.,1.);}
    void main(){vec3 c=texture2D(t,u).rgb+(texture2D(b1,u).rgb*.55+texture2D(b2,u).rgb*.75)*bk;c=aces(c)*gain;c=c*(1.-lift)+lift;c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,sat);
     vec2 d=(u-.5)*vec2(1.05,1.);c*=1.-vig*smoothstep(.12,.62,dot(d,d)*1.25);c=clamp(c,0.,1.);
     c=mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c));c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5)-.5)/255.;gl_FragColor=vec4(c,1.);}`,
    {t:{value:null},b1:{value:null},b2:{value:null},ex:{value:1},bk:{value:.4},sat:{value:1},vig:{value:.3},lift:{value:new THREE.Vector3()},gain:{value:new THREE.Vector3()}})}}

let SHN=0;

export function present(){RND.shadowMap.autoUpdate=false;RND.shadowMap.needsUpdate=SHN++%(LOWGPU?3:2)===0;document.body.classList.toggle('fx',OPT.fx&&!stato.FXOFF);if(!OPT.fx||stato.FXOFF){RND.setRenderTarget(null);RND.clear();RND.render(SCN,CAM);RND.clearDepth();RND.render(GSCN,GCAM);return}
  if(!FX){if(!RND.extensions.has('EXT_color_buffer_float')&&!RND.extensions.has('EXT_color_buffer_half_float')){stato.FXOFF=true;SHN--;return present()}fxInit()}RND.getDrawingBufferSize(FXSZ);const w=FXSZ.x,h=FXSZ.y;if(FX.w!==w||FX.h!==h){FX.w=w;FX.h=h;FX.A.setSize(w,h);FX.B.forEach((r,i)=>r.setSize(Math.max(2,w>>(i<2?2:4)),Math.max(2,h>>(i<2?2:4))))}
  const G=FXG[stato.C.id],pass=(m,to)=>{FX.q.material=m;RND.setRenderTarget(to);RND.render(FX.sc,FX.cam)},[a,b,c,d]=FX.B;
  RND.setRenderTarget(FX.A);RND.clear();RND.render(SCN,CAM);RND.clearDepth();RND.render(GSCN,GCAM);
  const bl=(s,t,x,y)=>{FX.bl.uniforms.t.value=s.texture;FX.bl.uniforms.p.value.set(x/s.width,y/s.height);pass(FX.bl,t)};
  FX.br.uniforms.t.value=FX.A.texture;FX.br.uniforms.th.value=G.th;FX.br.uniforms.p.value.set(1/w,1/h);pass(FX.br,a);bl(a,b,1,0);bl(b,a,0,1);bl(a,c,1,0);bl(c,d,1,0);bl(d,c,0,1);bl(c,d,2,0);bl(d,c,0,2);
  const U=FX.out.uniforms;U.t.value=FX.A.texture;U.b1.value=a.texture;U.b2.value=c.texture;U.ex.value=RND.toneMappingExposure;U.bk.value=G.b;U.sat.value=G.sat;U.vig.value=G.vig;U.lift.value.fromArray(G.lift);U.gain.value.fromArray(G.gain);pass(FX.out,null)}

// not exactly on a cell edge: the wall beside you was cut there
let FTH=null;

export function gullWingT(){if(FTH)return FTH;const c=canvasOf(128,128,g=>{for(let i=0;i<8;i++){const y=i*16,gr=g.createLinearGradient(0,y,0,y+16);gr.addColorStop(0,'#566b85');gr.addColorStop(.8,'#4c617b');gr.addColorStop(1,'#33465c');g.fillStyle=gr;g.fillRect(0,y,128,16);}});FTH=new THREE.CanvasTexture(c);FTH.colorSpace=THREE.SRGBColorSpace;FTH.wrapS=FTH.wrapT=THREE.RepeatWrapping;FTH.repeat.set(4,4.2);return FTH}

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.weather=weather;
}

// run once, in the order listed in main.js
export function avvia(){
// ================= v22: graphics pass (light, materials, water, ground floors, weapon) =================
OPT.fx=OPT.fx!==false;
OPTL.push(['fx','Effetti luce']);
LOWGPU=matchMedia('(pointer:coarse)').matches;
for(let i=0;i<8;i++)AOD.push([Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);
{const o=stato.buildVenezia3d;stato.buildVenezia3d=()=>{o();VWATER.material=mare(0x4a7f79,0x235553,[.15,1],{envMapIntensity:.95});if(VFLOOD)VFLOOD.material=waterMat(0x6fb0a4,0x3d7a74,{transparent:true,opacity:.74,depthWrite:false})}}
{const o=stato.buildNapoli3d;stato.buildNapoli3d=()=>{o();stato.WATER3.material=mare(0x2f86c4,0x0c3f78,[-.1,1])}}
{const o=stato.buildPalermo3d;stato.buildPalermo3d=()=>{o();const w=new THREE.Mesh(new THREE.PlaneGeometry(stato.MW+80,stato.MH+60),mare(0x2f8cc0,0x0d4a80,[1,-.1]));w.rotation.x=-Math.PI/2;w.position.set(stato.MW/2,-.16,stato.MH/2);WORLD.add(w);
  // the quay of the Cala
  const q=std(0xcdbb96,.85),list=[];for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){if(stato.map[y][x]!=='W')continue;for(const [dx,dy]of N4){const n=cell(x+dx,y+dy);if(isSolid(n))continue;const m=new THREE.Mesh(geo('quay',()=>new THREE.BoxGeometry(1.0,.3,.14)),q);m.position.set(x+.5+dx*.46,-.1,y+.5+dy*.46);if(dx)m.rotation.y=Math.PI/2;m.updateMatrix();list.push([m,m.matrix.clone()])}}
  for(const m of mergeByMat(list))WORLD.add(m)}}
// ---- ground floors in relief: plinths, frames, steps, rolling-shutter boxes, awnings, lanterns, drainpipes
{const tag=(f)=>(b,l)=>{const t=f(b,l);t.low=l;return t};stato.facade=tag(stato.facade);stato.napFacade=tag(stato.napFacade);stato.miFacade=tag(stato.miFacade);stato.rmFacade=tag(stato.rmFacade);stato.paFacade=tag(stato.paFacade);stato.veFacade=tag(stato.veFacade)}
// ---- the launcher: turned walnut and brass, held by a real hand
stato.buildGun=()=>{const g=new THREE.Group(),S=(c,r,m,o)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m,...o}),brass=S(0xe0b25a,.24,1),dark=S(0x2a2420,.45,.7),wood=S(0x7a4522,.42,0),wood2=S(0x5a3016,.5,0),skin=S(0xdd9a76,.62,0),skin2=S(0xc98261,.65,0),cloth=S(0x8f2a1a,.9,0),
    add=(ge,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new THREE.Mesh(ge,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);g.add(o);return o},lathe=pts=>new THREE.LatheGeometry(pts.slice().sort((a,b)=>a[1]-b[1]).map(p=>new THREE.Vector2(p[0],p[1])),28),X=-Math.PI/2;
  add(lathe([[.044,.215],[.05,.2],[.047,.185],[.037,.165],[.034,.12],[.0335,-.02]]),brass,0,0,0,X);                       // flared muzzle and barrel
  add(lathe([[.026,.214],[.025,.0]]),S(0x0c0806,.9,0,{side:THREE.BackSide}),0,0,0,X);add(new THREE.CircleGeometry(.026,24),S(0x060403,1,0),0,0,-.1,0,Math.PI);
  add(lathe([[.034,.0],[.042,-.005],[.044,-.05],[.043,-.125],[.04,-.142],[.034,-.15],[.0,-.152]]),wood,0,0,0,X);                                     // walnut breech
  add(lathe([[.0,-.1575],[.02,-.157],[.0255,-.154],[.026,-.15]]),brass,0,0,0,X);add(new THREE.TorusGeometry(.0125,.0016,8,24),dark,0,0,.1575);add(new THREE.SphereGeometry(.004,10,8),dark,0,0,.157);   // butt plate
  for(const z of[-.115,.0,.128])add(new THREE.TorusGeometry(z<0?.0365:.043,.0045,10,28),brass,0,0,z);
  const band=[];for(let i=0;i<3;i++)band.push(add(new THREE.CylinderGeometry(.0455,.0455,.022,28),S(0xffffff,.55,0),0,0,.032+i*.0222,Math.PI/2));
  add(new THREE.BoxGeometry(.007,.017,.012),brass,0,.05,-.185);add(new THREE.BoxGeometry(.02,.012,.012),dark,0,.046,.11);                 // sights
  add(new THREE.CylinderGeometry(.016,.022,.03,16),brass,-.02,.05,.06,0,0,.25);                                                          // feed cap
  const cr=add(new THREE.CylinderGeometry(.005,.005,.05,8),dark,.058,.0,.07,0,0,Math.PI/2);add(new THREE.CylinderGeometry(.004,.004,.045,8),dark,.082,-.02,.07);add(new THREE.SphereGeometry(.011,12,10),wood2,.082,-.045,.07);
  const cap=(r,l,m,x,y,z,rx,ry,rz)=>add(new THREE.CapsuleGeometry(r,l,6,14),m,x,y,z,rx,ry,rz);
  handMeshes().forEach(m=>g.add(m));
  add(new THREE.TorusGeometry(.021,.0028,8,24),brass,.002,-.066,.052,0,Math.PI/2);cap(.0028,.02,dark,.002,-.06,.05,.35);                    // trigger guard and trigger
  const ld=add(new THREE.TorusGeometry(.024,.014,10,20,Math.PI*1.7),S(0xe8a12a,.5,0,{emissive:0x5a3008}),0,0,-.222);
  const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:GLOWT(),color:0xffe0a0,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));fl.scale.set(.26,.26,1);fl.position.z=-.27;g.add(fl);
  g.userData={band,ld,fl,bx:.15};return g};
FX=null;
stato.FXOFF=false;
FXSZ=new THREE.Vector2();
CITIES.bo.wet=1;
CITIES.mi.wet=.35;
CITIES.ve.wet=.55;
CITIES.na.wet=.2;
CITIES.pa.wet=0;
CITIES.rm.wet=.15;
CITIES.mi.wash=.7;
for(const k of['na','rm','pa','ve'])CITIES[k].hemiI=(CITIES[k].hemiI||1.55)*1.28;
CITIES.mi.hemiI*=1.15;
for(const k of['mi','rm','ve'])CITIES[k].start.y+=.03;
}

import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {canvasOf} from './01-opzioni.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';
import {MOON, RND, SCN, WORLD, SKYC} from './06-render-base.js';
import {std} from './07-nemici-3d.js';
import {noiseT} from './11-grafica.js';

let SOFTF;
// ---- skies: painted clouds with lit tops and shaded bellies, a glow round the sun, haze on the horizon
export const SKYF={ba:{g:[[0,36,116,208],[.55,120,188,238],[.9,228,242,248],[1,244,238,220]],top:0.5,o:0.57,col:[255,250,240],sh:[186,196,214],cov:.45,soft:.14,a:.9,sy:.8},fi:{g:[[0,74,134,200],[.5,160,196,228],[.85,246,222,184],[1,238,200,154]],top:0.5,o:0.57,col:[255,246,230],sh:[184,178,196],cov:.5,soft:.14,a:.92,sy:.85},bo:{g:[[0,11,10,36],[.55,59,24,70],[.85,168,64,46],[1,224,122,58]],top:0.0,o:0,col:[206,92,70],sh:[52,24,62],cov:.5,soft:.2,a:.75,sy:.9,low:1,stars:1},na:{g:[[0,42,114,208],[.6,127,184,236],[1,216,236,250]],top:0.44,o:0.31,col:[255,255,255],sh:[150,176,212],cov:.5,soft:.13,a:.96,sy:.8,plume:1},mi:{g:[[0,126,148,174],[.6,184,196,208],[1,221,226,230]],top:0.55,o:0.62,col:[232,236,240],sh:[132,146,162],cov:.36,soft:.26,a:.85,sy:1},
  rm:{g:[[0,66,118,188],[.5,156,192,224],[.85,250,212,160],[1,246,186,128]],top:0.56,o:0.17,col:[255,244,226],sh:[186,176,190],cov:.5,soft:.15,a:.9,sy:.9},pa:{g:[[0,58,126,200],[.5,140,192,234],[.86,244,224,184],[1,240,204,152]],top:0.48,o:0.83,col:[255,250,240],sh:[176,186,206],cov:.53,soft:.12,a:.9,sy:.8},ve:{g:[[0,90,154,216],[.5,168,205,236],[.86,240,232,216],[1,232,220,196]],top:0.64,o:0.47,col:[255,248,238],sh:[172,184,204],cov:.46,soft:.22,a:.85,sy:1.2},ca:{g:[[0,47,134,216],[.55,134,196,238],[.88,228,242,246],[1,239,230,204]],top:0.638,o:0.71,col:[255,255,255],sh:[160,190,216],cov:.53,soft:.11,a:.96,sy:.7}};

let FBM=null;

function fbmGrid(){if(FBM)return FBM;const N=256,G=new Float32Array(N*N);let s=9341;const r=()=>(s=(s*16807)%2147483647)/2147483647;let am=.5,sum=0;
  for(let o=4;o<=128;o*=2){const L=new Float32Array(o*o).map(r),k=o/N;for(let y=0;y<N;y++){const fy=y*k,y0=fy|0,ty=fy-y0,wy=ty*ty*(3-2*ty),a=y0*o,b=(y0+1)%o*o;for(let x=0;x<N;x++){const fx=x*k,x0=fx|0,tx=fx-x0,wx=tx*tx*(3-2*tx),x1=(x0+1)%o;G[y*N+x]+=am*((L[a+x0]*(1-wx)+L[a+x1]*wx)*(1-wy)+(L[b+x0]*(1-wx)+L[b+x1]*wx)*wy)}}sum+=am;am*=.55}
  for(let i=0;i<N*N;i++)G[i]/=sum;return FBM=G}

function skyRepaint(src,id){const W=1024,H=256,F=SKYF[id],CY=CITIES[id],c=canvasOf(2048,512,g=>g.drawImage(src,0,0,2048,512));if(!F)return c;
  const lo=canvasOf(W,H,g=>g.drawImage(src,0,0,W,H)),D=lo.getContext('2d').getImageData(0,0,W,H).data,G=fbmGrid(),at=(u,v)=>{const x=((u%1)+1)%1*256,y=((v%1)+1)%1*256,x0=x|0,y0=y|0,tx=x-x0,ty=y-y0,x1=(x0+1)&255,y1=(y0+1)&255;return(G[y0*256+x0]*(1-tx)+G[y0*256+x1]*tx)*(1-ty)+(G[y1*256+x0]*(1-tx)+G[y1*256+x1]*tx)*ty};
  const lay=canvasOf(W,H,()=>{}),lg=lay.getContext('2d'),im=lg.createImageData(W,H),o=im.data,clear=new Uint8Array(W).fill(1),su=F.stars?-9:((CY.sunA||0)/6.28319%1+1)%1,sv=.2;
  const den=(u,v,p)=>at(u+F.o,v*F.sy*p*.4+F.o*3.1+.13)*.58+at(u*3+.37+F.o,v*F.sy*p*1.25+.6)*.42;
  for(let y=0;y<H;y++){// the plain sky colour of this line; the old flat clouds go back to it, hills, domes and towers stay
    const v=y/H,p=1/(1.12-v);let gi=0;while(gi<F.g.length-2&&v>F.g[gi+1][0])gi++;const ga=F.g[gi],gb=F.g[gi+1],gt=(v-ga[0])/(gb[0]-ga[0]),m=[1,2,3].map(k=>ga[k]+(gb[k]-ga[k])*gt);
    for(let x=0;x<W;x++){const i=(y*W+x)*4,u=x/W;if(!clear[x])continue;const dr=D[i]-m[0],dg=D[i+1]-m[1],db=D[i+2]-m[2],top=v<F.top;if(v>.35&&!top&&dr+dg+db<-46){clear[x]=0;continue}
      let ds=Math.abs(u-su);ds=Math.min(ds,1-ds)*4.2;const sd=Math.hypot(ds,(v-sv));
      const bare=!F.stars&&(top||(dr>-14&&dg>-14&&(db>-14||ds<.75)));if(!bare&&!F.stars)continue;
      const n=den(u,v,p),q=Math.max(0,Math.min(1,(n-F.cov)/F.soft)),fade=Math.min(1,(1-v)*3.2)*Math.min(1,.45+v*1.6)*(F.stars&&dr>90?.3:1),al=q*q*(3-2*q)*F.a*fade;if(!bare&&al<=0)continue;
      const lit=Math.max(0,Math.min(1,.62+(F.low?-1:1)*(den(u,v+.03,p)-n)*6-(n-F.cov)*1.1)),glow=F.stars?0:Math.exp(-sd*sd*22)*.5+Math.exp(-sd*sd*220)*.6,disc=sd<.034?1:0;
      for(let k=0;k<3;k++){let c=m[k]+([255,244,214][k]-m[k])*Math.min(1,glow);if(disc)c=[255,252,238][k];const cl=F.sh[k]+(F.col[k]-F.sh[k])*Math.min(1,lit+glow*.6);o[i+k]=bare?c+(cl-c)*al*(disc?.35:1):cl}o[i+3]=bare?255:255*al}}
  lg.putImageData(im,0,0);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(lay,0,0,2048,512);
  // the lid above takes one colour: the top of the sky fades into it, or a ring shows when looking up
  if(!F.stars){const [,r,v,b]=F.g[0],sopra=g.createLinearGradient(0,0,0,150);sopra.addColorStop(0,`rgb(${r},${v},${b})`);sopra.addColorStop(.1,`rgb(${r},${v},${b})`);sopra.addColorStop(1,`rgba(${r},${v},${b},0)`);g.fillStyle=sopra;g.fillRect(0,0,2048,150)}
  // San Luca stands on its hill instead of floating over it, with the lights of the portico climbing up
  if(F.stars){g.fillStyle='#24122a';g.beginPath();g.moveTo(560,440);g.bezierCurveTo(680,424,730,322,770,321);g.lineTo(870,321);g.bezierCurveTo(910,322,980,424,1100,440);g.fill();g.fillStyle='#ffcf6bcc';for(let i=0;i<30;i++){const t=i/29,a=1-t;g.fillRect(a*a*a*600+3*a*a*t*690+3*a*t*t*735+t*t*t*778,a*a*a*436+3*a*a*t*420+3*a*t*t*330+t*t*t*324,3,3)}}
  // the plume of the Vesuvius
  if(F.plume)for(let i=0;i<46;i++){const x=(188+i*1.7+Math.sin(i*.7)*6)*2,y=(54-i*1.25)*4,rr=(5+i*.42)*2.6,k=226+((i*37)%5-2)*7,p=g.createRadialGradient(x-rr*.2,y-rr*.5,0,x,y,rr*1.6);p.addColorStop(0,`rgba(${k+18},${k+10},${k+12},.5)`);p.addColorStop(.6,`rgba(${k-28},${k-32},${k-16},.28)`);p.addColorStop(1,`rgba(${k-30},${k-34},${k-16},0)`);g.fillStyle=p;g.fillRect(x-rr*2,y-rr*2,rr*4,rr*4)}
  // haze where the sky meets the roofs
  const hz=g.createLinearGradient(0,300,0,512),hc=F.stars?'255,120,70':'255,246,230';hz.addColorStop(0,`rgba(${hc},0)`);hz.addColorStop(1,`rgba(${hc},${F.stars?.16:.2})`);g.fillStyle=hz;g.fillRect(0,300,2048,212);return c}

// ---- ambient light per city: brighter towards the sun, cooler away from it, warm bounce from the paving. It is baked once, so relief in the shade costs nothing
// one at a time: the last city's is freed with it
let CENV=null,CENVC='';

export const ENVG={ba:'#d8ccb0',fi:'#c4ac8c',bo:'#4a2c3c',na:'#a59a88',mi:'#a8a6a4',rm:'#c0a684',pa:'#c4ae88',ve:'#b8ac9a',ca:'#cdbd9c'};

function cityEnv(){if(CENVC===stato.C.id)return CENV.texture;CENV?.dispose();CENVC=stato.C.id;const W=512,H=256,day=stato.DAY,c=canvasOf(W,H,()=>{}),g=c.getContext('2d'),sk=stato.C.sky.c,d=MOON.position.clone().sub(MOON.target.position).normalize(),su=(Math.atan2(d.z,d.x)/6.28319+.5)*W,sv=(.5-Math.asin(d.y)/3.14159)*H;
  g.drawImage(sk,0,0,sk.width,sk.height*.8,0,0,W,H*.51);const gd=g.createLinearGradient(0,H*.5,0,H);gd.addColorStop(0,ENVG[stato.C.id]||'#b0a488');gd.addColorStop(1,day?'#5e5244':'#160c12');g.fillStyle=gd;g.fillRect(0,H*.505,W,H);
  g.globalCompositeOperation='multiply';for(const o of[-W,0,W]){const sh=g.createLinearGradient(su+o-W/2,0,su+o+W/2,0),k=day?'#8e9cb8':'#7a6a90';sh.addColorStop(0,k);sh.addColorStop(.3,day?'#c8d0dc':'#b0a0b0');sh.addColorStop(.5,'#ffffff');sh.addColorStop(.7,day?'#c8d0dc':'#b0a0b0');sh.addColorStop(1,k);g.fillStyle=sh;g.fillRect(su+o-W/2,0,W,H)}
  g.globalCompositeOperation='lighter';for(const o of[-W,0,W]){const r=day?74:40,s=g.createRadialGradient(su+o,sv,2,su+o,sv,r);s.addColorStop(0,day?'rgba(255,248,226,1)':'rgba(150,160,220,.8)');s.addColorStop(.25,day?'rgba(255,238,200,.55)':'rgba(90,90,150,.3)');s.addColorStop(1,'rgba(255,230,190,0)');g.fillStyle=s;g.fillRect(su+o-r,sv-r,2*r,2*r)}
  if(!day)for(let i=0;i<14;i++){const x=i*37%W,s=g.createRadialGradient(x,118,1,x,118,16);s.addColorStop(0,'#ffd090');s.addColorStop(1,'rgba(255,200,120,0)');g.fillStyle=s;g.fillRect(x-16,100,32,36)}
  const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;const pm=new THREE.PMREMGenerator(RND);CENV=pm.fromEquirectangular(t);pm.dispose();t.dispose();return CENV.texture}

// ---- monuments, bridges and stairs: stone with courses, stains and dirt instead of one flat colour
function stoneMat(m){if(m.userData.stone)return;m.userData.stone=1;const bk=m.customProgramCacheKey&&m.customProgramCacheKey()==='bk',b0=m.onBeforeCompile;m.customProgramCacheKey=()=>(bk?'bk':'st')+'S';m.onBeforeCompile=s=>{if(bk)b0(s);s.uniforms.uNz={value:noiseT()};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vSP,vSN;').replace('#include <project_vertex>','#include <project_vertex>\nvec4 sp=vec4(transformed,1.);vec3 sn=objectNormal;\n#ifdef USE_INSTANCING\nsp=instanceMatrix*sp;sn=mat3(instanceMatrix)*sn;\n#endif\nvSP=(modelMatrix*sp).xyz;vSN=mat3(modelMatrix)*sn;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vSP,vSN;uniform sampler2D uNz;').replace('#include <color_fragment>',`#include <color_fragment>
   {vec3 n=normalize(vSN),c=diffuseColor.rgb;float l=max(c.r,max(c.g,c.b)),k=smoothstep(.12,.34,l)*(1.-smoothstep(.72,.92,(l-min(c.r,min(c.g,c.b)))/max(l,.01)));
    vec2 w=abs(n.y)>.7?vSP.xz:vec2(vSP.x+vSP.z,vSP.y),wd=fwidth(w);
    if(k>.02){float px=log2(max(max(wd.x,wd.y),1e-5)*256.);                         // dark iron, wood and strong colours skip all this
    vec4 a=textureLod(uNz,w*vec2(.23,.31),px-1.9),b=textureLod(uNz,w*vec2(1.1,.16)+.4,px-1.);
    float v=mix(.9,1.15,a.r)*mix(.95,1.08,b.g)*(1.-.17*smoothstep(.5,.78,b.b)*step(abs(n.y),.7));
    v*=mix(.72,1.,smoothstep(-.02,.5,vSP.y+(a.g-.5)*.4));v*=1.-.3*smoothstep(.2,.9,-n.y);
    v*=1.-.13*smoothstep(.6,.9,l);
    if(max(abs(n.x),abs(n.z))>.996){vec2 q=vec2(w.x*2.1,vSP.y*4.4),e=wd*vec2(2.1,4.4)+1e-4;float r=floor(q.y),far=1.-smoothstep(.12,.4,max(e.x,e.y));   // courses only on flat walls, never on statues
     if(far>0.){q.x+=mod(r,2.)*.5;vec2 g=abs(fract(q)-.5),j=smoothstep(.5-e*1.4-.02,vec2(.5),g);
     v*=1.-.2*max(j.x,j.y)*far;v*=1.+(fract(sin(dot(vec2(floor(q.x),r),vec2(12.98,78.23)))*43758.5)-.5)*.13*far;}}
    vec3 tint=mix(vec3(1.),mix(vec3(1.05,.99,.9),vec3(.95,.99,1.04),a.b),.6);diffuseColor.rgb*=mix(vec3(1.),v*tint,k);}}`)};m.needsUpdate=true}

function softFloor(t){if(SOFTF.has(t.c))return;SOFTF.add(t.c);const p=canvasOf(32,32,g=>g.drawImage(t.c,0,0,32,32)).getContext('2d').getImageData(0,0,32,32).data;let s=0,q=0,cr=0;const m=[0,0,0];for(let i=0;i<4096;i+=4){const l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/255;s+=l;q+=l*l;for(let k=0;k<3;k++)m[k]+=p[i+k]/1024;cr=Math.max(cr,Math.max(p[i],p[i+1],p[i+2])-Math.min(p[i],p[i+1],p[i+2]))}
  const sd=Math.sqrt(Math.max(0,q/1024-(s/1024)**2));if(cr>110)return;   // coloured mosaics stay as they are
  const a=Math.min(.42,Math.max(0,(sd-.03)*5));if(a>.02){const g=t.c.getContext('2d');g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;g.fillStyle=`rgb(${m.map(Math.round)})`;g.fillRect(0,0,t.c.width,t.c.height);g.restore()}}

// run once, in the order listed in main.js
export function avvia(){
// ================= v26: second graphics pass. Better light, skies, glass and stone, paid for by a cheaper shadow filter =================
// Shadows: five taps first; only where they disagree (the soft edge) the full filter runs. Same edge, far fewer texture reads.
{const k='shadowmap_pars_fragment',a='vec2 texelSize = vec2( 1.0 ) / shadowMapSize;\n\t\t\tfloat dx = texelSize.x;\n\t\t\tfloat dy = texelSize.y;\n\t\t\tvec2 uv = shadowCoord.xy;\n\t\t\tvec2 f = fract( uv * shadowMapSize + 0.5 );\n\t\t\tuv -= f * texelSize;\n\t\t\tshadow = (',c=THREE.ShaderChunk[k],i=c.indexOf(a),z=') * ( 1.0 / 9.0 );';
  if(i>0){const e=c.indexOf(z,i)+z.length;THREE.ShaderChunk[k]=c.slice(0,i)+a.replace('shadow = (',`vec2 o5 = texelSize * 1.5; vec2 u5 = shadowCoord.xy;
			float q5 = texture2DCompare( shadowMap, u5 - o5, shadowCoord.z ) + texture2DCompare( shadowMap, u5 + o5, shadowCoord.z ) + texture2DCompare( shadowMap, u5 + vec2( o5.x, -o5.y ), shadowCoord.z ) + texture2DCompare( shadowMap, u5 + vec2( -o5.x, o5.y ), shadowCoord.z ) + texture2DCompare( shadowMap, u5, shadowCoord.z );
			if ( q5 < 0.5 ) shadow = 0.0; else if ( q5 > 4.5 ) shadow = 1.0; else shadow = (`)+c.slice(i+a.length,e)+c.slice(e)}else console.warn('shadow filter not found')}
{let last=null;stato.skyTex=function(t){let x=SKYC.get(t.c);if(!x){x=new THREE.CanvasTexture(skyRepaint(t.c,(Object.values(CITIES).find(c=>c.sky===t)||stato.C).id));x.colorSpace=THREE.SRGBColorSpace;x.wrapS=THREE.RepeatWrapping;x.repeat.x=-1;x.offset.x=.25;SKYC.set(t.c,x)}if(last&&last!==x)last.dispose();return last=x}}
// ---- window panes: the dark glass of the facades mirrors the sky, each pane at its own slight angle
{const w0=stato.weather;stato.weather=function(m,floor){w0(m,floor);if(floor)return m;const k0=m.customProgramCacheKey,b0=m.onBeforeCompile;m.customProgramCacheKey=()=>k0()+'g';m.onBeforeCompile=s=>{b0(s);
  s.fragmentShader=s.fragmentShader.replace('float gPud=0.','float gGl=0.,gPud=0.')
   .replace('#include <map_fragment>',`#include <map_fragment>
    {vec3 t=diffuseColor.rgb;float l=max(t.r,max(t.g,t.b));gGl=(1.-smoothstep(.045,.075,l))*(1.-smoothstep(.01,.02,t.r-t.b))*step(1.,vWP.y);}`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.09,gGl);')
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    if(gGl>.01){vec2 q=floor(vec2(vWP.x+vWP.z,vWP.y)*vec2(3.,2.)+.01);vec2 h=fract(sin(vec2(dot(q,vec2(12.98,78.23)),dot(q,vec2(39.34,11.13))))*43758.5)-.5;normal=normalize(mix(normal,nonPerturbedNormal,gGl)+vec3(h.x*.1,h.y*.07+.05,0.)*gGl);}`)
   .replace('#include <lights_physical_fragment>',`#include <lights_physical_fragment>\nmaterial.specularColor=mix(material.specularColor,vec3(${stato.C.day?'.42,.45,.48':'.3,.28,.34'}),gGl);`)};return m}}
// ---- paving: calmer joints, so the ground supports the scene instead of shouting, and shimmers less in the distance
SOFTF=new WeakSet();
{const bw=stato.buildWorld;stato.buildWorld=function(){for(const f of stato.C.floors)softFloor(f);bw();SCN.environment=cityEnv();SCN.environmentIntensity=stato.DAY?1.05:.7;
  for(const o of WORLD.children)if(o.isInstancedMesh&&o.material.isMeshLambertMaterial){const c=o.material.color;o.material.dispose();o.material=std(c,.9)}   // the pillars of the porticoes
  WORLD.traverse(o=>{if(!o.isMesh)return;for(const m of[].concat(o.material)){if(m.alphaTest>0&&m.isMeshStandardMaterial)m.alphaToCoverage=true;
    if(!m.isMeshStandardMaterial||m.map||m.transparent||m.alphaTest||m.isMeshPhysicalMaterial||(m.vertexColors?m.customProgramCacheKey()!=='bk':m.metalness>.3||m.roughness<.3))continue;
    const own=Object.prototype.hasOwnProperty.call(m,'onBeforeCompile');if(own&&m.customProgramCacheKey()!=='bk')continue;stoneMat(m)}})}}
}

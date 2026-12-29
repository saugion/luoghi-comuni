import * as THREE from '../../three/three.module.min.js';
import {RND, SCN, CAM, GSCN, GCAM} from '../motore/06-render-base.js';

// One full-screen pass that redraws the frame in the chosen art direction. The miniature also needs a blurred
// copy of the city (four small passes); today's bloom takes nine.

const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';

// shared by the three looks: tone mapping, depth, noise and the direction a pixel looks at (to paint the sky)
const COMUNE=`varying vec2 u;uniform sampler2D tW,tD,tG,tB,tC;uniform vec2 px,tan2;uniform mat3 cam;uniform float ex,vicino,lontano,dpr;
vec3 fit(vec3 v){return (v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);}
vec3 aces(vec3 c){const mat3 I=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777),O=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);return clamp(O*fit(I*(c*ex/.6)),0.,1.);}
vec3 srgb(vec3 c){return mix(c*12.92,1.055*pow(c,vec3(.41667))-.055,step(.0031308,c));}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
float metri(vec2 p){float d=texture2D(tD,p).r;return 2.*vicino*lontano/(lontano+vicino-(2.*d-1.)*(lontano-vicino));}
bool cielo(vec2 p){return texture2D(tD,p).r>=.99999;}
float caso(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float rumore(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(caso(i),caso(i+vec2(1,0)),f.x),mix(caso(i+vec2(0,1)),caso(i+1.),f.x),f.y);}
vec3 raggio(vec2 p){vec2 n=p*2.-1.;return normalize(cam*vec3(n*tan2,-1.));}
vec3 citta(vec2 p){return srgb(aces(texture2D(tW,p).rgb));}
vec4 mano(vec2 p){vec4 g=texture2D(tG,p);return vec4(g.a>0.?srgb(aces(g.rgb/g.a)):vec3(0.),g.a);}
`;

// ink lines where the depth folds or jumps (1/z is flat on a plane, so plain walls stay clean) and round the hand
const VIGNETTA=COMUNE+`
float piega(vec2 p,vec2 s){float c=1./metri(p);return (abs(1./metri(p+vec2(s.x,0.))+1./metri(p-vec2(s.x,0.))-2.*c)+abs(1./metri(p+vec2(0.,s.y))+1./metri(p-vec2(0.,s.y))-2.*c))/c;}
vec3 tinta(vec3 c){c=mix(vec3(lum(c)),c,1.3);float l=max(lum(c),.001),q=l*5.,k=(floor(q)+smoothstep(.4,.6,fract(q)))/5.;return clamp(c*mix(.16,1.04,k)/l,0.,1.);}
void main(){
  vec2 f=gl_FragCoord.xy/dpr,q=u+(vec2(rumore(f/23.),rumore(f/23.+7.3))-.5)*px*2.6;   // the wobble of a hand-drawn line
  vec3 c;float inchiostro=0.;
  if(cielo(q)){vec3 r=raggio(q);float h=r.y,az=atan(r.z,r.x);
    c=mix(vec3(.98,.86,.62),vec3(.42,.70,.86),smoothstep(.02,.4,h));
    float n=rumore(vec2(az*4.,h*13.))*.65+rumore(vec2(az*11.,h*31.))*.35,nu=smoothstep(.58,.6,n)*smoothstep(.04,.14,h);
    inchiostro=(smoothstep(.555,.575,n)-smoothstep(.585,.6,n))*smoothstep(.04,.14,h);c=mix(c,vec3(1.,.97,.9),nu);}
  else{c=tinta(citta(q));
    float z=metri(q),l=lum(c);
    vec2 h=mat2(.707,-.707,.707,.707)*f;float punto=length(fract(h/4.2)-.5);
    c*=1.-.3*(1.-smoothstep(.16,.42,l))*(1.-smoothstep(.26,.36,punto));   // halftone in the shade
    c=mix(c,vec3(.93,.82,.68),smoothstep(12.,40.,z)*.4);
    float colore=abs(lum(citta(q+vec2(px.x,0.)))-lum(citta(q-vec2(px.x,0.))))+abs(lum(citta(q+vec2(0.,px.y)))-lum(citta(q-vec2(0.,px.y))));
    inchiostro=max(smoothstep(.012,.05,piega(q,px)),smoothstep(.2,.42,colore)*.65)*(1.-.5*smoothstep(14.,40.,z));}
  c=mix(c,vec3(.13,.07,.13),inchiostro);
  vec4 g=mano(q);if(g.a>0.){vec3 m=tinta(g.rgb);float co=abs(lum(mano(q+vec2(px.x*1.5,0.)).rgb)-lum(mano(q-vec2(px.x*1.5,0.)).rgb))+abs(lum(mano(q+vec2(0.,px.y*1.5)).rgb)-lum(mano(q-vec2(0.,px.y*1.5)).rgb));
    m=mix(m,vec3(.13,.07,.13),smoothstep(.22,.46,co)*.65);c=mix(c,m,g.a);}
  float orlo=0.;for(int i=0;i<4;i++){vec2 o=vec2(i<2?px.x:0.,i<2?0.:px.y)*1.5*(mod(float(i),2.)<.5?1.:-1.);orlo=max(orlo,abs(texture2D(tG,q+o).a-g.a));}
  c=mix(c,vec3(.13,.07,.13),smoothstep(.2,.7,orlo));
  c*=.95+.09*rumore(f/1.6);
  gl_FragColor=vec4(c,1.);}`;

// flat inks, a sunburst sky and a paper border
const MANIFESTO=COMUNE+`
const int N=13;uniform vec3 inchiostri[N];
vec3 stampa(vec3 c){c=mix(vec3(lum(c)),c,1.2);float a=9.,b=9.;vec3 A=c,B=c;
  for(int i=0;i<N;i++){vec3 d=c-inchiostri[i];float e=dot(d*d,vec3(.3,.45,.25))+.5*pow(lum(d),2.);if(e<a){b=a;B=A;a=e;A=inchiostri[i];}else if(e<b){b=e;B=inchiostri[i];}}
  return mix(A,B,.5*(1.-smoothstep(0.,.07,sqrt(b)-sqrt(a))));}
// each pixel takes the calmest of the four squares around it: flat shapes, sharp edges, as painted by hand
vec3 piatto(vec2 p){vec3 scelta=vec3(0.);float calma=1e9;for(int q=0;q<4;q++){vec2 v=vec2(q==1||q==3?1.:-1.,q>1?1.:-1.)*px*2.4*dpr;vec3 s=vec3(0.);float a=0.,b=0.;
    for(int i=0;i<4;i++){vec3 c=citta(p+v*vec2(i==1||i==3?1.:.2,i>1?1.:.2));s+=c;float l=lum(c);a+=l;b+=l*l;}
    float var=b-a*a*.25;if(var<calma){calma=var;scelta=s*.25;}}return scelta;}
void main(){
  vec2 f=gl_FragCoord.xy/dpr;vec3 c;
  if(cielo(u)){vec3 r=raggio(u);float h=max(r.y,0.),az=atan(r.z,r.x);
    c=h<.09?vec3(.96,.82,.52):h<.2?vec3(.93,.64,.32):h<.34?vec3(.85,.43,.25):h<.6?vec3(.20,.46,.49):vec3(.12,.20,.34);
    float ventaglio=step(.5,fract(atan(h+.02,.5*sin(az+1.57))*7.));c=mix(c,vec3(.97,.90,.72),ventaglio*.22*(1.-smoothstep(.1,.5,h)));}
  else{float z=metri(u);vec3 t=mix(piatto(u),vec3(.80,.50,.44),smoothstep(14.,45.,z)*.45);c=stampa(pow(t,vec3(.78))*1.05);
    float b=1./z,s=2.5;float salto=abs(1./metri(u+vec2(px.x*s,0.))+1./metri(u-vec2(px.x*s,0.))-2.*b)+abs(1./metri(u+vec2(0.,px.y*s))+1./metri(u-vec2(0.,px.y*s))-2.*b);
    c=mix(c,inchiostri[0],smoothstep(.03,.12,salto/b)*(1.-smoothstep(16.,42.,z))*.6);}
  vec4 g=mano(u);if(g.a>0.)c=mix(c,stampa(pow(g.rgb,vec3(.9))),g.a);
  c*=.93+.1*rumore(f/1.3)+.04*rumore(f/19.);
  vec2 bordo=min(f,(1./px)/dpr-f);float m=min(bordo.x,bordo.y);
  c=mix(c,vec3(.12,.20,.34),1.-step(11.,m));c=mix(c,vec3(.95,.89,.74),1.-step(8.5,m));
  gl_FragColor=vec4(c,1.);}`;

// tilt-shift lens, studio sky and soft contact shade, as on a tabletop model
const PLASTICO=COMUNE+`
void main(){
  vec2 f=gl_FragCoord.xy/dpr;vec3 c;
  bool su=cielo(u);
  if(su){vec3 r=raggio(u);float h=r.y,az=atan(r.z,r.x);
    c=mix(vec3(.95,.93,.88),vec3(.55,.74,.90),smoothstep(0.,.55,h));
    float n=rumore(vec2(az*5.,h*9.))*.6+rumore(vec2(az*13.,h*23.))*.4;c=mix(c,vec3(1.),smoothstep(.55,.75,n)*smoothstep(.05,.16,h));}
  else c=citta(u);
  float z=su?60.:metri(u);
  float sfoca=max(smoothstep(.16,.42,abs(u.y-.52)),smoothstep(9.,22.,z));
  if(su)sfoca*=.6;
  if(sfoca>0.){vec3 mezzo=srgb(aces(texture2D(tB,u).rgb)),molto=srgb(aces(texture2D(tC,u).rgb));
    if(!su)c=mix(c,mix(mezzo,molto,smoothstep(.45,1.,sfoca)),smoothstep(0.,.45,sfoca));}
  if(!su){float ombra=0.,a0=caso(f)*6.28;for(int i=0;i<8;i++){float a=a0+float(i)*.785;vec2 o=vec2(cos(a),sin(a))*(5.+float(i)*2.4)*px*(3./max(z,1.2));
      float d=z-metri(u+o);ombra+=smoothstep(.03,.14,d)*(1.-smoothstep(.35,.9,d));}
    c*=1.-.07*ombra*(1.-sfoca);}
  vec4 g=mano(u);c=mix(c,g.rgb,g.a);
  c=mix(vec3(lum(c)),c,1.42);c=(c-.5)*1.1+.53;
  vec2 v=(u-.5)*vec2(1.05,1.);c*=1.-.32*smoothstep(.2,.7,dot(v,v)*1.3);
  gl_FragColor=vec4(c,1.);}`;

const SFOCA='varying vec2 u;uniform sampler2D t;uniform vec2 p;void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+p*1.385).rgb+texture2D(t,u-p*1.385).rgb)*.3162;c+=(texture2D(t,u+p*3.231).rgb+texture2D(t,u-p*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}';

const INCHIOSTRI=['#1d2a4d','#4a2620','#a8392b','#d4663a','#e8a93c','#f3e3bd','#2f7a78','#c9807a','#6f9a8a','#7a3f4f','#f0c98a','#8a6660','#5d4a52'];

const OPACO=()=>({depthTest:false,depthWrite:false,toneMapped:false});

// returns the function that draws a frame in the given look, in place of the usual one
export function ritocco(stile){
  const quadro=new THREE.Mesh(new THREE.PlaneGeometry(2,2)),scena=new THREE.Scene(),occhio=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  quadro.frustumCulled=false;scena.add(quadro);
  const bersaglio=(o={})=>new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,...o});
  const W=bersaglio({samples:2,depthTexture:new THREE.DepthTexture(4,4)}),G=bersaglio({samples:4}),sfocati=[0,1,2,3].map(()=>bersaglio({depthBuffer:false}));
  const misure=new THREE.Vector2(),colore=new THREE.Color();
  const uniforms={tW:{value:W.texture},tD:{value:W.depthTexture},tG:{value:G.texture},tB:{value:sfocati[1].texture},tC:{value:sfocati[3].texture},
    px:{value:new THREE.Vector2()},tan2:{value:new THREE.Vector2()},cam:{value:new THREE.Matrix3()},ex:{value:1},vicino:{value:CAM.near},lontano:{value:CAM.far},dpr:{value:1},
    inchiostri:{value:INCHIOSTRI.map(h=>new THREE.Vector3(...[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)))}};
  const finale=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:{vignetta:VIGNETTA,manifesto:MANIFESTO,plastico:PLASTICO}[stile],uniforms,...OPACO()});
  const sfoca=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:SFOCA,uniforms:{t:{value:null},p:{value:new THREE.Vector2()}},...OPACO()});
  const passa=(m,su)=>{quadro.material=m;RND.setRenderTarget(su);RND.render(scena,occhio)};
  const sfumata=(da,a,x,y)=>{sfoca.uniforms.t.value=da.texture;sfoca.uniforms.p.value.set(x/da.width,y/da.height);passa(sfoca,a)};
  return()=>{RND.getDrawingBufferSize(misure);const {x:w,y:h}=misure;
    if(W.width!==w||W.height!==h){W.setSize(w,h);G.setSize(w,h);sfocati.forEach((r,i)=>r.setSize(Math.max(2,w>>(i<2?1:2)),Math.max(2,h>>(i<2?1:2))))}
    RND.setRenderTarget(W);RND.clear();RND.render(SCN,CAM);
    RND.getClearColor(colore);const alfa=RND.getClearAlpha();RND.setClearColor(0,0);RND.setRenderTarget(G);RND.clear();RND.render(GSCN,GCAM);RND.setClearColor(colore,alfa);
    if(stile==='plastico'){const [a,b,c,d]=sfocati;sfumata(W,a,2,0);sfumata(a,b,0,2);sfumata(b,c,2,0);sfumata(c,d,0,2)}
    const t=Math.tan(CAM.fov*Math.PI/360);
    uniforms.px.value.set(1/w,1/h);uniforms.tan2.value.set(t*CAM.aspect,t);uniforms.cam.value.setFromMatrix4(CAM.matrixWorld);uniforms.ex.value=RND.toneMappingExposure;uniforms.dpr.value=RND.getPixelRatio();
    passa(finale,null)}}

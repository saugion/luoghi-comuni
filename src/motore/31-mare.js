// The living sea: the sun's glitter on the water, and the boats on it.
import * as THREE from '../../three/three.module.min.js';
import {WORLD, geo} from './06-render-base.js';
import {std} from './07-nemici-3d.js';
import {waterMat} from './11-grafica.js';

// the sea of a coastal city: the engine's water with the sun's path on it. `verso` is the [x,z] direction
// in which the open sea lies: the path is drawn that way, so that it is seen from the shore
export function mare(colore,fondo,verso,opzioni){
  const m=waterMat(colore,fondo,opzioni),onde=m.onBeforeCompile,l=Math.hypot(...verso);
  m.onBeforeCompile=s=>{onde(s);
    s.uniforms.alSole={value:new THREE.Vector2(verso[0]/l,verso[1]/l)};
    s.fragmentShader='uniform vec2 alSole;\nfloat granello(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}\n'+s.fragmentShader.replace('#include <opaque_fragment>',`{
    // a warm path towards the sun, full of sparks that come and go
    vec2 p=vWP.xz,via=p-cameraPosition.xz;float lontano=length(via),vicino=1.-smoothstep(5.,22.,lontano);
    float scia=pow(max(dot(via/max(lontano,.001),alSole),0.),9.);
    vec2 c=p*5.+vec2(sin(uT*.7+p.y),cos(uT*.9+p.x))*.6;float g=granello(floor(c));
    float lampo=smoothstep(.55,1.,sin(g*40.+uT*(2.+3.*g)))*step(.55,g);
    float punto=1.-smoothstep(.12,.5,length((fract(c)-.5)*vec2(.7,1.6)));
    outgoingLight+=vec3(1.,.82,.45)*scia*(.34+mix(.4,lampo*punto*4.5,vicino))*smoothstep(1.,4.,lontano);
  }
  #include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>'mare';
  return m}

// ---- boats: hulls with a pointed bow (towards +x), moored or under sail, gently rocking
function scafo(lungo,largo,alto,colore){
  const g=geo(`scafo${lungo},${largo},${alto}`,()=>{const s=new THREE.Shape(),a=lungo/2,b=largo/2;
    s.moveTo(-a,-b*.8);s.lineTo(a*.45,-b);s.quadraticCurveTo(a*.85,-b*.7,a,0);s.quadraticCurveTo(a*.85,b*.7,a*.45,b);s.lineTo(-a,b*.8);s.closePath();
    const e=new THREE.ExtrudeGeometry(s,{depth:alto,bevelEnabled:false,curveSegments:8});e.rotateX(-Math.PI/2);return e});
  return new THREE.Mesh(g,colore)}
function vela(punti,colore){const s=new THREE.Shape(punti.map(([x,y])=>new THREE.Vector2(x,y)));return new THREE.Mesh(new THREE.ShapeGeometry(s),colore)}

const TIPI={
  // a sailing boat
  vela(g,tinta){const bianco=std(0xf6f4ee,.6),tela=std(tinta,.8,0,{side:THREE.DoubleSide,emissive:0x2a2a28}),legno=std(0x8a5a2a,.8);
    g.add(scafo(1.5,.44,.2,bianco));const cinta=scafo(1.52,.46,.05,std(0x1a4a8a,.5));cinta.position.y=.08;g.add(cinta);
    const albero=new THREE.Mesh(new THREE.CylinderGeometry(.014,.02,1.9,6),legno);albero.position.set(.1,1.1,0);g.add(albero);
    g.add(vela([[.06,.42],[-.68,.46],[.06,1.98]],tela),vela([[.15,.4],[.72,.3],[.13,1.6]],tela))},
  // a fisherman's gozzo
  gozzo(g,tinta){const c=std(tinta,.5),bianco=std(0xf4f0e6,.6),legno=std(0x8a5a2a,.8);
    g.add(scafo(1.15,.46,.2,c));const bordo=scafo(1.19,.5,.045,bianco);bordo.position.y=.19;g.add(bordo);
    const cabina=new THREE.Mesh(new THREE.BoxGeometry(.3,.2,.28),bianco);cabina.position.set(-.18,.32,0);
    const palo=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.8,6),legno);palo.position.set(.2,.6,0);g.add(cabina,palo);
    g.add(vela([[.21,.86],[.21,1],[.44,.93]],std(0xd8302a,.8,0,{side:THREE.DoubleSide})))},
  // a cruise ship, far bigger than the houses
  nave(g){const bianco=std(0xfbfbf8,.5,0,{emissive:0x1c1c1c}),blu=std(0x14305a,.5),vetro=std(0x1c3448,.15,.3),rosso=std(0xc8342a,.6);
    g.add(scafo(9,1.9,.75,blu));const opera=scafo(9.05,1.95,.5,bianco);opera.position.y=.75;g.add(opera);
    for(let p=0;p<4;p++){const l=6.8-p*.9,y=1.25+p*.34,w=1.6-p*.14,x=-.6+p*.05;
      const ponte=new THREE.Mesh(new THREE.BoxGeometry(l,.3,w),bianco);ponte.position.set(x,y+.15,0);
      const finestre=new THREE.Mesh(new THREE.BoxGeometry(l-.3,.11,w+.02),vetro);finestre.position.set(x,y+.16,0);g.add(ponte,finestre)}
    for(let x=-3.9;x<4;x+=.34){const o=new THREE.Mesh(new THREE.BoxGeometry(.13,.1,1.97),vetro);o.position.set(x,1,0);g.add(o)}
    for(const [x,h]of[[-1.9,.8],[-.6,.65]]){const f=new THREE.Mesh(new THREE.CylinderGeometry(.26,.34,h,10),rosso);f.position.set(x,2.6+h/2,0);
      const nero=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.14,10),blu);nero.position.set(x,2.66+h,0);g.add(f,nero)}}
};

let SCIA;
// boats on water lying at height `acqua`: [kind, x, z, heading, colour], the colour of the hull or of the sail
export function flotta(acqua,barche){
  SCIA||=new THREE.MeshBasicMaterial({color:0xeef8ff,transparent:true,opacity:.35,depthWrite:false});
  const y=acqua-.02;
  barche.forEach(([tipo,x,z,rotta=0,tinta=0xf6f4ee],i)=>{
    const barca=new THREE.Group();TIPI[tipo](barca,tinta);barca.position.set(x,y,z);barca.rotation.y=rotta;
    const [l,w]=tipo==='nave'?[5.2,1.5]:tipo==='vela'?[1.05,.42]:[.85,.42];
    const schiuma=new THREE.Mesh(geo('scia',()=>new THREE.RingGeometry(.8,1,24).rotateX(-Math.PI/2)),SCIA);
    schiuma.scale.set(l,1,w);schiuma.position.set(x,acqua+.012,z);schiuma.rotation.y=rotta;
    barca.traverse(o=>{if(o.isMesh)o.castShadow=false});
    const ampiezza=tipo==='nave'?.2:1;
    barca.children[0].onBeforeRender=()=>{const t=performance.now()/770+i*2.1;barca.position.y=y+Math.sin(t)*.018*ampiezza;barca.rotation.x=Math.sin(t*.8)*.05*ampiezza};
    WORLD.add(barca,schiuma)})}

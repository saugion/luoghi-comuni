import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {P, snd} from '../../motore/04-stato-audio-input.js';
import {FREEC} from '../../motore/13-casualita.js';
import {pendenza} from '../../motore/28-rilievo.js';
import {velo} from '../../sfida/velo.js';

// ================= ice: a few frozen patches in the normal game, the whole town during the gelata =================
// On ice the feet answer late: you pick up speed slowly, stop late and slide wide in the corners.
const LASTRE=11,RAGGIO=1.3,PRESA=1.9,MASSIMA=4.2;
let lastre=[],tutta=false,prima=null,vx=0,vy=0,sopra=false;
let fogli=null,mChiazza,mTutta;

// pale blue with a few white glints and cracks, so that it is seen before it is felt
function lucido(opacity,ripeti){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#a8d8fa';g.fillRect(0,0,128,128);
  g.lineCap='round';for(const [x,y,l,w]of[[14,30,34,7],[70,12,22,4],[58,66,46,9],[20,96,26,5],[96,100,18,4]]){g.strokeStyle='#ffffffd0';g.lineWidth=w;g.beginPath();g.moveTo(x,y+l*.5);g.lineTo(x+l*.6,y);g.stroke()}
  g.strokeStyle='#5a9ac8';g.lineWidth=1;g.beginPath();g.moveTo(0,70);g.lineTo(30,58);g.lineTo(52,82);g.lineTo(88,44);g.lineTo(128,52);g.stroke();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...ripeti);
  return new THREE.MeshStandardMaterial({map:t,roughness:.12,metalness:.1,emissive:0x1a4a6a,emissiveIntensity:.5,transparent:true,opacity,depthWrite:false})}
// which spots are frozen this game; the sheets are laid by disegnaGhiaccio, once the game has emptied the streets
export function stendiGhiaccio(){
  tutta=!!stato.sfida;prima=null;vx=vy=0;sopra=false;lastre=[];fogli=null;
  if(tutta){velo('#bfe0ff',.12);return}
  const celle=(FREEC[stato.C.id]||stato.C.cells).filter(([x,y])=>Math.hypot(x+.5-stato.C.start.x,y+.5-stato.C.start.y)>4);
  for(let prove=0;prove<200&&lastre.length<LASTRE&&celle.length;prove++){
    const [a,b]=celle[Math.random()*celle.length|0],x=a+.5,y=b+.5;if(!lastre.some(([p,q])=>Math.hypot(p-x,q-y)<7))lastre.push([x,y])}}

function stendi(geometria,materiale,x,y){// laid flat in the geometry itself: on the slopes a flat thing lies on the road instead of standing on it
  const m=new THREE.Mesh(geometria.rotateX(-Math.PI/2),materiale);m.position.set(x,.045,y);m.renderOrder=1;m.receiveShadow=true;fogli.add(m)}

export function disegnaGhiaccio(){
  if(fogli?.parent===stato.ENTS)return;
  fogli=new THREE.Group();stato.ENTS.add(fogli);
  mChiazza||=lucido(.78,[1,1]);mTutta||=lucido(.55,[stato.MW/2.5,stato.MH/2.5]);
  if(tutta)stendi(new THREE.PlaneGeometry(stato.MW,stato.MH,stato.MW,stato.MH),mTutta,stato.MW/2,stato.MH/2);
  else for(const [x,y]of lastre)stendi(new THREE.RingGeometry(0,RAGGIO,22,4),mChiazza,x,y)}

export function scivola(dt){
  if(dt<=0)return;
  // a new place altogether (a new game, a knock through a door) starts from standing still
  if(!prima||Math.hypot(P.x-prima.x,P.y-prima.y)>1.2){prima={x:P.x,y:P.y};vx=vy=0;return}
  const voluta=[(P.x-prima.x)/dt,(P.y-prima.y)/dt],ghiaccio=(tutta||lastre.some(([x,y])=>Math.hypot(x-P.x,y-P.y)<RAGGIO))&&!(P.jz>.05);
  if(ghiaccio){
    if(!sopra&&!tutta){snd(1900,.18,'sine',.05,-700);if(stato.msgT<=0)stato.say('Ghiaccio! Si scivola',1.4)}
    const k=1-Math.exp(-dt*PRESA);let nx=vx+(voluta[0]-vx)*k,ny=vy+(voluta[1]-vy)*k;const v=Math.hypot(nx,ny);if(v>MASSIMA){nx*=MASSIMA/v;ny*=MASSIMA/v}
    // the speed already counts the slope (it was measured on the step just walked): taken off here, or tryMove would
    // apply it again every frame and nobody would get up a hill
    P.x=prima.x;P.y=prima.y;const k2=pendenza(P.x,P.y,nx*dt,ny*dt);stato.tryMove(P,nx*dt/k2,ny*dt/k2,.22,false)}
  sopra=ghiaccio;vx=(P.x-prima.x)/dt;vy=(P.y-prima.y)/dt;prima={x:P.x,y:P.y}}

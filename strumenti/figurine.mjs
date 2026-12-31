// Photographs the model of every sticker into figurine/<model>.webp, with the game's own three.js, in headless Chrome.
// Run it with `sh strumenti/figurine.sh`: without arguments it makes only the missing pictures.
import puppeteer from 'puppeteer-core';
import {readFileSync,writeFileSync,existsSync,mkdirSync} from 'node:fs';
import {createServer} from 'node:http';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const R=path.resolve(process.argv[2]),CHROME=process.env.CHROME??'/usr/bin/google-chrome';
const {FIGURE}=await import(path.join(R,'src/figurine/elenco.js'));
const tutte=process.argv.includes('--tutte'),manca=FIGURE.filter(f=>tutte||!existsSync(path.join(R,'figurine',f.img+'.webp')));

// the page takes its pictures itself: it needs nothing but the models, three.js and the game's model decoder
const PAGINA=`<!doctype html><meta charset="utf-8"><script type="importmap">{"imports":{"meshoptimizer/decoder":"./meshopt_decoder.mjs"}}</script><script type="module">
import * as THREE from './three/three.module.min.js';
import {GLTFLoader} from './three/GLTFLoader.js';
import {spacchetta,decoderPronto} from './src/motore/03c-modelli.js';
import {disegnaFaccia} from './src/motore/faccia.js';
const LATO=640,MAX=400,R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
R.setSize(LATO,LATO);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
const L=new GLTFLoader(),tela=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
function glb(j){
  const bin=spacchetta(j),js=new TextEncoder().encode(JSON.stringify(j)),jl=(js.length+3)&~3,bl=(bin.length+3)&~3,out=new Uint8Array(28+jl+bl),d=new DataView(out.buffer);
  [[0,0x46546C67],[4,2],[8,out.length],[12,jl],[16,0x4E4F534A],[20+jl,bl],[24+jl,0x004E4942]].forEach(([a,v])=>d.setUint32(a,v,true));
  out.fill(32,20,20+jl);out.set(js,20);out.set(bin,28+jl);return out.buffer}
// the part called "screen" shows a face, as it does in the game
const faccia=()=>{const c=tela(128,128);disegnaFaccia(c.getContext('2d'),128,128);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return new THREE.MeshBasicMaterial({map:t})};
window.scatta=async nome=>{
  await decoderPronto;
  const o=(await L.parseAsync(glb(await (await fetch('models/'+nome+'.json')).json()),'')).scene,S=new THREE.Scene();
  const sole=new THREE.DirectionalLight(0xffffff,2.2);sole.position.set(3,4,2);
  const schermo=o.getObjectByName('screen');
  if(schermo){const n=new THREE.Box3().setFromObject(schermo),m=n.getSize(new THREE.Vector3()),p=new THREE.Mesh(new THREE.PlaneGeometry(m.z,m.y),faccia());
    p.rotation.y=Math.PI/2;p.position.copy(n.getCenter(new THREE.Vector3()));p.position.x=n.max.x+.002;o.add(p)}S.add(o,sole,new THREE.HemisphereLight(0xfff4e6,0x8a7060,2.2));
  const b=new THREE.Box3().setFromObject(o),c=b.getCenter(new THREE.Vector3()),r=b.getSize(new THREE.Vector3()).length()/2;
  const cam=new THREE.PerspectiveCamera(26,1,r/20,r*20),lontano=r*.98/Math.sin(13*Math.PI/180);
  cam.position.set(c.x+Math.cos(.5)*lontano,c.y+lontano*.16,c.z+Math.sin(.5)*lontano);cam.lookAt(c);R.render(S,cam);
  // cut to the figure
  const intero=tela(LATO,LATO),g=intero.getContext('2d');g.drawImage(R.domElement,0,0);const px=g.getImageData(0,0,LATO,LATO).data;
  let x0=LATO,y0=LATO,x1=0,y1=0;for(let y=0;y<LATO;y++)for(let x=0;x<LATO;x++)if(px[(y*LATO+x)*4+3]>8){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  const w=x1-x0+1,h=y1-y0+1,k=Math.min(1,MAX/Math.max(w,h)),esito=tela(Math.round(w*k),Math.round(h*k));
  esito.getContext('2d').drawImage(intero,x0,y0,w,h,0,0,esito.width,esito.height);return esito.toDataURL('image/webp',.86)};
</script>`;

const server=createServer((q,s)=>{
  const u=q.url.split('?')[0];
  if(u==='/'){s.setHeader('content-type','text/html');return s.end(PAGINA)}
  try{const d=readFileSync(u==='/meshopt_decoder.mjs'?fileURLToPath(import.meta.resolve('meshoptimizer/decoder')):path.join(R,path.normalize(decodeURIComponent(u))));s.setHeader('content-type',/\.m?js$/.test(u)?'text/javascript':'application/json');s.end(d)}
  catch{s.statusCode=404;s.end()}}).listen(0,'127.0.0.1');
await new Promise(r=>server.once('listening',r));

const chrome=await puppeteer.launch({executablePath:CHROME,args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try{
  const pagina=await chrome.newPage();pagina.on('pageerror',e=>console.error(e.message));
  await pagina.goto(`http://127.0.0.1:${server.address().port}/`);await pagina.waitForFunction('window.scatta');
  mkdirSync(path.join(R,'figurine'),{recursive:true});
  for(const {img} of manca){
    const url=await pagina.evaluate(n=>window.scatta(n),img);
    writeFileSync(path.join(R,'figurine',img+'.webp'),Buffer.from(url.split(',')[1],'base64'))}
  console.log(`${manca.length} figurine fotografate`)}
finally{await chrome.close();server.close()}

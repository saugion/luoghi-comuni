// The fronts of the two churches, painted whole after their photographs, so that doors and windows keep their true
// proportions instead of being stretched cell by cell.
import * as THREE from '../../../three/three.module.min.js';

const PX=64;   // pixels of the picture for each cell
// a flat front of largo x alto cells, drawn by pittura(g) with the origin at the bottom middle, y going up
function pannello(largo,alto,sagoma,pittura){const c=document.createElement('canvas');c.width=largo*PX;c.height=alto*PX;const g=c.getContext('2d');
  g.translate(c.width/2,c.height);g.scale(PX,-PX);g.beginPath();sagoma.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.save();g.clip();pittura(g);g.restore();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(largo,alto),new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.18,alphaTest:.5}));m.receiveShadow=true;return m}
const rett=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const tondo=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
// a round headed opening: centre x, foot y, width and full height
const arco=(g,x,y,w,h,c)=>{const r=w/2;g.fillStyle=c;g.beginPath();g.moveTo(x-r,y);g.lineTo(x-r,y+h-r);g.arc(x,y+h-r,r,Math.PI,0,true);g.lineTo(x+r,y);g.closePath();g.fill()};

export function frontoneDuomo(){
  const m=pannello(6,6.2,[[-3,0],[3,0],[3,4.55],[0,6.15],[-3,4.55]],g=>{
    rett(g,-3,0,6,6.2,'#e4e2db');for(let y=.3;y<3.7;y+=.3)rett(g,-3,y,6,.018,'#c6c3ba');
    // frieze of medallions, cornices, the great shield in the pediment
    rett(g,-3,3.75,6,.08,'#f8f6f0');rett(g,-3,3.83,6,.5,'#d2cfc6');for(let x=-2.6;x<2.7;x+=.65){tondo(g,x,4.08,.17,'#f4f2ec');tondo(g,x,4.08,.09,'#b4b0a6')}
    rett(g,-3,4.33,6,.14,'#f8f6f0');tondo(g,0,5.15,.42,'#f4f2ec');tondo(g,0,5.15,.3,'#b4b0a6');tondo(g,0,5.15,.14,'#d8d4ca');
    // a saint in a niche on each side
    for(const x of[-2.05,2.05]){arco(g,x,1.55,.72,1.75,'#f8f6f0');arco(g,x,1.62,.56,1.6,'#a8a49a');rett(g,x-.13,1.7,.26,.95,'#eceae2');tondo(g,x,2.8,.13,'#eceae2');rett(g,x-.42,1.45,.84,.12,'#f8f6f0')}
    // the deep porch: the painted vault, the columns and the frescoes round the door
    arco(g,0,0,2.7,3.6,'#f8f6f0');arco(g,0,0,2.4,3.45,'#3a2e28');arco(g,0,0,2.2,3.3,'#5a483c');
    for(const [w,h,c]of[[1.95,3.1,'#7a5c48'],[1.7,2.95,'#46382e'],[1.5,2.82,'#8a5a44']])arco(g,0,0,w,h,c);
    arco(g,0,0,1.34,2.72,'#d8c098');
    for(const x of[-.34,0,.34]){rett(g,x-.1,2.12,.2,.3,x?'#2a4a86':'#9a2a1a');tondo(g,x,2.5,.075,'#e8c4a0')}
    for(const x of[-.62,.62]){rett(g,x-.07,0,.14,2.05,'#e8e4da');rett(g,x-.11,2.02,.22,.1,'#c89a34')}
    rett(g,-.6,2.02,1.2,.1,'#f4f2ec');
    for(const x of[-2.7,2.7])rett(g,x-.14,0,.28,3.75,'#f2f0ea')});
  // the opening where the door cell shows through: closed, then lit when it opens
  const g=m.material.map.image.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect((3-.5)*PX,(6.2-1.95)*PX,PX,1.95*PX);
  m.position.set(8.96,3.1,6.5);m.rotation.y=-Math.PI/2;return m}

export function frontoneOrso(){
  // centred on x = 43: the nave with its gable, and the lower aisle to the right
  const m=pannello(9,7.3,[[-2.4,0],[4.4,0],[4.4,2.9],[2.4,3.5],[2.4,5.9],[0,7.15],[-2.4,5.9]],g=>{
    rett(g,-4.5,0,9,7.3,'#e6c890');for(let i=0;i<260;i++)rett(g,-2.4+(i*.731)%6.8,(i*.377)%7,.09,.05,i%2?'#d8b87c':'#f0d8a8');
    // terracotta cornices along the slopes
    g.strokeStyle='#9a3e22';g.lineWidth=.22;g.beginPath();g.moveTo(-2.45,5.85);g.lineTo(0,7.1);g.lineTo(2.45,5.85);g.stroke();g.beginPath();g.moveTo(2.4,3.45);g.lineTo(4.45,2.85);g.stroke();
    // blind arches, the walled up oculus, windows with their iron bars
    for(const [x,y,h]of[[-1.95,4.55,.95],[-1.75,3.6,.85],[-1.55,2.8,.7]])arco(g,x,y,.42,h,'#d6b67a');
    tondo(g,1.05,4.6,.43,'#d6b67a');tondo(g,1.05,4.6,.38,'#e6c890');
    const finestra=(x,y,w,h)=>{arco(g,x,y-.06,w+.16,h+.16,'#f2deb4');arco(g,x,y,w,h,'#2a2a30');g.strokeStyle='#8a847a';g.lineWidth=.02;for(let a=x-w/2+.09;a<x+w/2;a+=.11){g.beginPath();g.moveTo(a,y);g.lineTo(a,y+h-.08);g.stroke()}for(let b=y+.14;b<y+h-.1;b+=.14){g.beginPath();g.moveTo(x-w/2,b);g.lineTo(x+w/2,b);g.stroke()}};
    finestra(-1.55,1.9,.38,.9);finestra(1.55,1.9,.42,.95);finestra(0,2.6,.4,.9);finestra(3.55,1.2,.6,.95);
    for(const x of[-1.55,1.55]){arco(g,x,3.1,.56,.68,'#9a3e22');arco(g,x,3.18,.36,.52,'#c8a878')}
    // the pointed gable and the round portal with its fresco and carved door
    g.fillStyle='#9a3e22';g.beginPath();g.moveTo(-1.45,1.75);g.lineTo(0,5.35);g.lineTo(1.45,1.75);g.closePath();g.fill();
    g.fillStyle='#e9cd98';g.beginPath();g.moveTo(-1.08,1.75);g.lineTo(0,4.48);g.lineTo(1.08,1.75);g.closePath();g.fill();finestra(0,2.6,.4,.9);
    rett(g,-.98,0,1.96,1.6,'#9a3e22');arco(g,0,0,1.96,2.5,'#9a3e22');arco(g,0,0,1.62,2.32,'#c25a32');arco(g,0,0,1.42,2.2,'#7a2e18');
    arco(g,0,0,1.24,2.1,'#b8a488');rett(g,-.1,1.62,.2,.26,'#8a5a2a');tondo(g,0,1.95,.08,'#e8c4a0');
    rett(g,-.64,0,1.28,1.48,'#6a4a20');rett(g,-.015,0,.03,1.48,'#2a1a08');for(const x of[-.47,-.17,.17,.47])for(const y of[.2,.56,.92,1.28]){rett(g,x-.11,y-.13,.22,.26,'#8a662e');tondo(g,x,y,.05,'#4a3010')}
    rett(g,-2.4,0,6.8,.16,'#a8a296')});
  m.position.set(43,3.65,8.03);return m}

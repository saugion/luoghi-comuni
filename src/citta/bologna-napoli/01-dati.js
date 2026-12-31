import {mare} from '../../motore/31-mare.js';
import {talk, frase} from '../../motore/03-voci.js';
import {stato} from '../../stato.js';
import {rnd, canvasOf, texOf, hex, speck, brickRows, txt, texLater} from '../../motore/01-opzioni.js';
import {archTex, shopTex, towerTex, petronio, plaque, graffiti, COB, TERR, SLAB, TRACK, VAULT, SKYW, SKYH, SKY} from '../../motore/02-grafica-2d.js';
import {hsh} from '../../motore/03b-carica-mappa.js';

export let BALU, WATER, GLASS, CITIES;
let colonnade, BASOLI, PLEB, MARBLE, NSKY;
export const BEH={m:'m',d:'d',c:'c',s:'m',w:'w',u:'c',r:'d'};

// behaviour family of each enemy kind
export const ground=k=>BEH[k]==='m'||BEH[k]==='w'||BEH[k]==='i'||BEH[k]==='k'||BEH[k]==='v';

export const ST={m:{hp:3,sp:2.4,dmg:8,z:0,hs:.8,ws:.8},d:{hp:3,sp:1.6,dmg:10,z:1.6,hs:.65,ws:.75},c:{hp:2,sp:2.3,dmg:6,z:1.3,hs:.55,ws:.6},
  s:{hp:3,sp:2.7,dmg:7,z:0,hs:.85,ws:.95},w:{hp:2,sp:2.1,dmg:3,z:0,hs:.95,ws:.6},u:{hp:2,sp:2.4,dmg:6,z:1.3,hs:.55,ws:.7},r:{hp:3,sp:1.6,dmg:8,z:1.6,hs:.65,ws:.75}};

export const blank=()=>[...Array(stato.MH)].map(()=>Array(stato.MW).fill('#'));

export const rectOn=m=>(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)m[y][x]=c};

// put each sign on the wall nearest its hint point that faces an open street
export function placeSigns(m,specs,chars){const used=new Set(),out=[];for(const [hx,hy,lines]of specs){let best=null,bd=1e9;
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){if(!chars.includes(m[y][x])||used.has(y*stato.MW+x))continue;if(![[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>{const c=(m[y+dy]||[])[x+dx];return c==='.'||c==='q'||c==='='}))continue;const d=Math.hypot(x-hx,y-hy);if(d<bd){bd=d;best=[x,y]}}
  if(best){used.add(best[1]*stato.MW+best[0]);out.push([best[0],best[1],lines])}}return out}

// ---------- Napoli textures ----------
function napFacade(base,lower){const t=napFacade_(base,lower);t.lay='na';return t}

function napFacade_(base,lower){return texOf(64,128,g=>{g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,700,['#0002','#fff2']);
  g.fillStyle='#ece0c4';g.fillRect(0,0,64,5);g.fillStyle='#0003';g.fillRect(0,5,64,2);
  for(const y of[12,38]){for(const x of[10,40]){g.fillStyle='#ece0c4';g.fillRect(x-3,y-3,20,26);if(rnd()<.35){g.fillStyle='#4f7a5e';g.fillRect(x,y,14,20);g.fillStyle='#3a5e48';for(let i=y+1;i<y+20;i+=2)g.fillRect(x,i,14,1);g.fillStyle='#2a4636';g.fillRect(x+6,y,2,20)}else{g.fillStyle='#22303e';g.fillRect(x,y,14,20);g.fillStyle='#7fb2dc';g.beginPath();g.moveTo(x,y+8);g.lineTo(x+8,y);g.lineTo(x+12,y);g.lineTo(x,y+12);g.fill();g.fillStyle='#e8e0d0';g.fillRect(x+6,y,2,20);g.fillRect(x,y+9,14,1)}
      g.fillStyle='#6a8a7a';g.fillRect(x-2,y,4,20);g.fillRect(x+12,y,4,20);if(rnd()<.6){for(const px of[x-3,x+13]){g.fillStyle='#a8562a';g.fillRect(px,y+12,5,3);g.fillStyle=rnd()<.5?'#3a9a3a':'#e84a6a';g.fillRect(px,y+9,5,3);g.fillStyle='#2a7a2a';g.fillRect(px+1,y+8,3,2)}}g.fillStyle='#222';g.fillRect(x-4,y+15,22,2);for(let i=x-4;i<x+18;i+=3)g.fillRect(i,y+15,1,7);g.fillRect(x-4,y+21,22,1)}
    if(rnd()<.75){g.strokeStyle='#ddd';g.lineWidth=.6;g.beginPath();g.moveTo(25,y+1);g.lineTo(39,y+1);g.stroke();for(let x=25;x<38;x+=4){g.fillStyle=['#e84a4a','#4a8ae8','#fff','#f0d040','#e87ad0'][(rnd()*5)|0];g.fillRect(x,y+1,3,4+(rnd()*5|0))}}}
  if(rnd()<.22){g.fillStyle='#f4f0e8';g.fillRect(27,64,10,13);g.fillStyle='#2a5ab0';g.fillRect(28,65,8,9);g.fillStyle='#f0d8c0';g.beginPath();g.arc(32,68,2,0,7);g.fill();g.fillStyle='#9ad0ff';g.fillRect(29,70,6,4);g.fillStyle='#e84a4a';g.fillRect(26,77,3,3);g.fillRect(35,77,3,3);g.fillStyle='#ffe08a';g.fillRect(31,77,2,3)}
  if(rnd()<.5){g.fillStyle='#d8d8d8';g.beginPath();g.arc(56,30,4,0,7);g.fill();g.fillStyle='#888';g.fillRect(55,31,2,4)}
  g.fillStyle='#0003';g.fillRect(0,62,64,2);g.fillStyle=hex(base,-30);g.fillRect(0,64,64,64);speck(g,0,64,64,64,300,['#0003','#fff1']);
  if(lower==='basso'){g.fillStyle='#3a2a1a';g.fillRect(14,78,36,50);const gr=g.createLinearGradient(0,80,0,128);gr.addColorStop(0,'#ffc070');gr.addColorStop(1,'#a0582a');g.fillStyle=gr;g.fillRect(17,81,30,47);
    g.fillStyle='#3a6ad0';g.fillRect(36,92,9,7);g.fillStyle='#7ac0ff';g.fillRect(37,93,7,5);g.fillStyle='#6a3a20';g.fillRect(20,104,14,3);g.fillRect(21,107,2,10);g.fillRect(31,107,2,10);
    g.fillStyle='#f4f4f4';g.fillRect(52,108,8,2);g.fillRect(52,110,2,12);g.fillRect(58,110,2,12);g.fillRect(58,100,2,10);g.fillStyle='#ffe08a';g.fillRect(4,84,6,8);g.fillStyle='#3a8ad0';g.fillRect(5,86,4,4)}
  else if(lower==='shut'){g.fillStyle='#5a5c62';g.fillRect(8,78,48,50);g.fillStyle='#46484e';for(let y=80;y<128;y+=3)g.fillRect(8,y,48,1);g.save();g.translate(32,100);g.rotate(-.1);txt(g,'SCUGNIZZ',0,0,8,'#ff4fb0','900');g.restore()}
  else{g.fillStyle='#3a2414';g.beginPath();g.moveTo(18,128);g.lineTo(18,92);g.arc(32,92,14,Math.PI,0);g.lineTo(46,128);g.fill();g.strokeStyle='#4a4048';g.lineWidth=3;g.beginPath();g.arc(32,92,16,Math.PI,0);g.stroke()}
  g.fillStyle='#4a4048';g.fillRect(0,122,64,6)})}

function napShop(kind){return texOf(64,64,g=>{g.fillStyle='#e0cca0';g.fillRect(0,0,64,64);speck(g,0,0,64,64,200,['#0002','#fff2']);g.fillStyle='#2a1a10';g.fillRect(4,8,56,56);
  if(kind===0){txt(g,'PIZZERIA',32,13,7,'#ffd27a');g.fillStyle='#8a3a22';g.beginPath();g.arc(32,52,21,Math.PI,0);g.fill();brickRows(g,11,31,42,21,'#9a4a2a','#5a2a1a',3,6);g.fillStyle='#ff9a2a';g.beginPath();g.arc(32,52,9,Math.PI,0);g.fill();g.fillStyle='#ffe07a';g.fillRect(26,48,12,4);g.fillStyle='#d8c8a8';g.fillRect(4,52,56,12)}
  else if(kind===1){txt(g,'PASTICCERIA',32,13,6,'#fff');g.fillStyle='#f4e8d0';g.fillRect(8,18,48,40);for(const y of[30,48])for(let x=12;x<54;x+=9){g.fillStyle='#c87a24';g.beginPath();g.arc(x+3,y-4,4,Math.PI,0);g.fill();g.fillRect(x,y-4,7,5)}g.fillStyle='#e0b070';g.fillRect(8,36,48,2)}
  else if(kind===2){txt(g,'PRESEPI',32,13,8,'#ffd27a');g.fillStyle='#1a2a4a';g.fillRect(8,18,48,40);g.fillStyle='#ffe08a';g.fillRect(30,20,3,3);for(let i=0;i<9;i++){g.fillStyle=['#e84a4a','#4a8ae8','#f0d040','#7ad07a','#e8b088'][i%5];g.fillRect(10+i*5,44-(i%3)*4,3,8);g.fillStyle='#e8b088';g.fillRect(10+i*5,41-(i%3)*4,3,3)}g.fillStyle='#6a4a2a';g.fillRect(8,52,48,6)}
  else if(kind===3){txt(g,'PORTAFORTUNA',32,13,5,'#ff5a4a');g.fillStyle='#f4ecdc';g.fillRect(8,18,48,40);for(let i=0;i<6;i++){g.fillStyle='#d0181a';g.beginPath();const x=12+i*8;g.moveTo(x,22);g.quadraticCurveTo(x+6,32,x+2,44);g.lineTo(x+4,22);g.fill()}txt(g,'SMORFIA',32,52,7,'#1a1a1a','900')}
  else{txt(g,'CAFFÈ',32,13,8,'#fff');g.fillStyle='#3a2014';g.fillRect(8,18,48,40);g.fillStyle='#c8ccd0';g.fillRect(16,26,32,18);g.fillStyle='#8a8e96';g.fillRect(20,44,24,3);g.fillStyle='#fff';for(const x of[18,28,38])g.fillRect(x,50,6,5);g.fillStyle='#ffcf6b';g.fillRect(8,18,48,2)}})}

function churchSlices(){const c=canvasOf(320,256,g=>{
  g.fillStyle='#8a929c';g.beginPath();g.arc(160,132,78,Math.PI,0);g.fill();g.fillStyle='#a6aeb8';g.beginPath();g.moveTo(160,132);g.arc(160,132,70,Math.PI,Math.PI*1.45);g.fill();
  g.strokeStyle='#6a727c';g.lineWidth=2;for(let a=1;a<8;a++){const ang=Math.PI+a*Math.PI/8;g.beginPath();g.moveTo(160,132);g.lineTo(160+Math.cos(ang)*78,132+Math.sin(ang)*78);g.stroke()}
  g.fillStyle='#e8e0d0';g.fillRect(148,40,24,16);g.fillStyle='#8a929c';g.beginPath();g.arc(160,40,12,Math.PI,0);g.fill();g.fillStyle='#d8c070';g.fillRect(158,14,4,14);g.fillRect(154,18,12,3);
  g.fillStyle='#e8e0d0';g.fillRect(78,112,164,20);g.fillStyle='#1a1420';for(let x=88;x<236;x+=16)g.fillRect(x,116,6,12);
  for(const x of[18,270]){g.fillStyle='#e8e0d0';g.fillRect(x,92,32,40);g.fillStyle='#8a929c';g.beginPath();g.arc(x+16,92,16,Math.PI,0);g.fill();g.fillStyle='#1a1420';g.fillRect(x+12,104,8,14)}
  g.fillStyle='#e4dccb';g.fillRect(0,128,320,128);speck(g,0,128,320,128,1200,['#0002','#fff3']);
  g.fillStyle='#f0e8d8';g.beginPath();g.moveTo(56,172);g.lineTo(160,136);g.lineTo(264,172);g.fill();g.fillStyle='#cfc6b2';g.fillRect(52,172,216,8);g.fillStyle='#2a2028';g.fillRect(60,180,200,70);
  for(let i=0;i<6;i++){const x=66+i*37;g.fillStyle='#f4ecdc';g.fillRect(x,180,16,72);g.fillStyle='#cfc6b2';g.fillRect(x+12,180,4,72);g.fillStyle='#fff8e8';g.fillRect(x-3,178,22,5)}
  g.fillStyle='#ffcf6b';g.fillRect(150,204,20,46);g.fillStyle='#cfc6b2';g.fillRect(0,248,320,8)});
  return[0,1,2,3,4].map(i=>texOf(64,256,g=>g.drawImage(c,i*64,0,64,256,0,0,64,256)))}

function castleTex(gate,open){return texOf(64,160,g=>{g.fillStyle='#a88a50';g.fillRect(0,16,64,144);for(let r=0;r<18;r++)for(let k=-1;k<5;k++){g.fillStyle=hex('#c9a86a',(rnd()*30-15)|0);g.fillRect(k*16+(r%2?8:0)+1,16+r*8+1,15,7)}
  for(const x of[1,23,45]){g.fillStyle='#b8985a';g.fillRect(x,3,17,13)}g.fillStyle='#8a6a3a';g.fillRect(0,16,64,3);g.fillStyle='#1a1410';g.fillRect(29,40,6,12);g.fillRect(10,70,5,9);g.fillRect(49,70,5,9);
  if(gate){g.fillStyle='#e0c890';g.beginPath();g.moveTo(12,160);g.lineTo(12,118);g.arc(32,118,20,Math.PI,0);g.lineTo(52,160);g.fill();g.fillStyle=open?'#2fd27a':'#3a2414';g.beginPath();g.moveTo(16,160);g.lineTo(16,118);g.arc(32,118,16,Math.PI,0);g.lineTo(48,160);g.fill();
    if(open)txt(g,'USCITA',32,138,8,'#073a1a','900');else{g.fillStyle='#24140a';g.fillRect(31,104,2,56);g.fillStyle='#777';for(let y=110;y<160;y+=8)g.fillRect(16,y,32,1)}}})}

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.napFacade=napFacade;
}

// run once, in the order listed in main.js
export function avvia(){
// ================= cities =================
stato.MW=32;
stato.MH=28;
stato.TR=14;
colonnade=texOf(64,128,g=>{g.fillStyle='#e8e0d0';g.fillRect(0,46,64,5);for(let x=2;x<64;x+=6)g.fillRect(x,51,3,11);g.fillRect(0,60,64,4);
  g.fillStyle='#ded6c4';g.fillRect(0,64,64,12);g.fillStyle='#bfb6a2';g.fillRect(0,76,64,2);g.fillStyle='#f2ead8';g.fillRect(0,64,64,2);
  for(const x of[0,52]){g.fillStyle='#ece4d2';g.fillRect(x,78,12,46);g.fillStyle='#cfc6b2';g.fillRect(x+9,78,3,46);g.fillStyle='#f6eedc';g.fillRect(x-1,78,14,3);g.fillRect(x-1,122,14,6)}});
BALU=texOf(64,64,g=>{g.fillStyle='#e8e0d0';g.fillRect(0,0,64,5);g.fillRect(0,20,64,6);for(let x=2;x<64;x+=8){g.fillStyle='#e8e0d0';g.fillRect(x,5,4,15);g.fillStyle='#bfb6a2';g.fillRect(x+3,5,1,15)}});
BASOLI=texOf(64,64,g=>{g.fillStyle='#16141a';g.fillRect(0,0,64,64);for(let y=0;y<4;y++)for(let x=-1;x<2;x++){g.fillStyle=hex('#48454c',(rnd()*24-12)|0);g.fillRect(x*32+(y%2?16:0)+1,y*16+1,31,15);g.fillStyle='#ffffff12';g.fillRect(x*32+(y%2?16:0)+2,y*16+2,28,1)}});
PLEB=texOf(64,64,g=>{g.fillStyle='#3a3634';g.fillRect(0,0,64,64);for(let y=0;y<4;y++)for(let x=-1;x<2;x++){g.fillStyle=hex('#78726c',(rnd()*20-10)|0);g.fillRect(x*32+(y%2?16:0)+1,y*16+1,31,15)}speck(g,0,0,64,64,300,['#0002','#fff2'])});
MARBLE=texOf(64,64,g=>{g.fillStyle='#e8dec6';g.fillRect(0,0,64,64);speck(g,0,0,64,64,300,['#0001','#fff3']);g.fillStyle='#1a1a1e';for(const [x,y]of[[16,16],[48,48]]){g.beginPath();g.moveTo(x,y-12);g.lineTo(x+12,y);g.lineTo(x,y+12);g.lineTo(x-12,y);g.fill()}g.fillStyle='#b8361f';for(const [x,y]of[[48,16],[16,48]]){g.beginPath();g.moveTo(x,y-10);g.lineTo(x+10,y);g.lineTo(x,y+10);g.lineTo(x-10,y);g.fill()}g.fillStyle='#c8b890';g.fillRect(0,0,64,2);g.fillRect(0,0,2,64)});
WATER=texOf(64,64,g=>{g.fillStyle='#1c64a8';g.fillRect(0,0,64,64);for(let i=0;i<46;i++){g.fillStyle=rnd()<.5?'#3a88cc':'#15508c';g.fillRect(rnd()*64|0,rnd()*64|0,6+(rnd()*10|0),1)}for(let i=0;i<14;i++){g.fillStyle='#ffffff';g.fillRect(rnd()*64|0,rnd()*64|0,2,1)}});
GLASS=texOf(64,64,g=>{const gr=g.createLinearGradient(0,0,64,64);gr.addColorStop(0,'#e4f2fc');gr.addColorStop(1,'#9cc4e4');g.fillStyle=gr;g.fillRect(0,0,64,64);g.fillStyle='#14161c';g.fillRect(0,0,64,3);g.fillRect(0,0,3,64);for(let i=8;i<64;i+=8)g.fillRect(i,0,1,64);g.fillRect(0,32,64,2);g.fillStyle='#fff6d0';g.beginPath();g.arc(32,32,4,0,7);g.fill()});
NSKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2a72d0');gr.addColorStop(.6,'#7fb8ec');gr.addColorStop(1,'#d8ecfa');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const sx=2.35/6.2832*w;const sg=g.createRadialGradient(sx,26,2,sx,26,60);sg.addColorStop(0,'rgba(255,252,230,1)');sg.addColorStop(.18,'rgba(255,246,200,.9)');sg.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=sg;g.fillRect(sx-60,0,120,90);g.fillStyle='#fffef4';g.beginPath();g.arc(sx,26,8,0,7);g.fill();
  for(let i=0;i<16;i++){const cx=rnd()*w,cy=10+rnd()*48,n=4+(rnd()*5|0);for(let k=0;k<n;k++){const r=5+rnd()*9;g.fillStyle='#ffffffdd';g.beginPath();g.ellipse(cx+k*9-n*4,cy-rnd()*5,r*1.4,r,0,0,7);g.fill();g.fillStyle='#c8daf0aa';g.fillRect(cx+k*9-n*4-r,cy+r*.4,r*2.4,2)}}
  // Vesuvius: Monte Somma on the left, the cone on the right, bluish in the haze, with its plume
  g.fillStyle='#7d86a8';g.beginPath();g.moveTo(20,h-6);g.lineTo(95,h-44);g.lineTo(125,h-56);g.lineTo(150,h-52);g.lineTo(176,h-68);g.lineTo(200,h-66);g.lineTo(258,h-26);g.lineTo(320,h-6);g.fill();
  g.fillStyle='#8d96b6';g.beginPath();g.moveTo(176,h-68);g.lineTo(200,h-66);g.lineTo(258,h-26);g.lineTo(215,h-30);g.fill();g.fillStyle='#6a7090';for(let i=0;i<14;i++)g.fillRect(150+i*7,h-50+i*2.6,1,18);
  g.fillStyle='#5a6a5a';g.beginPath();g.moveTo(20,h-6);g.lineTo(95,h-30);g.lineTo(200,h-22);g.lineTo(320,h-6);g.fill();
  for(let i=0;i<44;i++){const a=.35+rnd()*.35;g.fillStyle=`rgba(${215+rnd()*30|0},${212+rnd()*30|0},${222+rnd()*25|0},${a})`;g.beginPath();g.arc(188+i*1.7+Math.sin(i*.7)*7,h-74-i*1.25,5+i*.38,0,7);g.fill()}
  g.fillStyle='#2a6ab8';g.fillRect(0,h-8,w,8);g.fillStyle='#bfe0ff';for(let i=0;i<160;i++)g.fillRect(rnd()*w|0,h-8+(rnd()*7|0),2+(rnd()*4|0),1);
  // Sorrento coast and Capri far away, then the city on the hills
  g.fillStyle='#9aa8c4';g.beginPath();g.moveTo(330,h-8);g.quadraticCurveTo(420,h-22,520,h-12);g.lineTo(520,h-8);g.fill();g.beginPath();g.moveTo(560,h-8);g.quadraticCurveTo(590,h-24,625,h-8);g.fill();
  g.fillStyle='#5a7a4a';g.beginPath();g.moveTo(640,h);g.quadraticCurveTo(780,h-112,920,h);g.fill();
  g.save();g.clip();g.fillStyle='#4a6a3a';for(let i=0;i<60;i++)g.fillRect(660+rnd()*240|0,h-rnd()*48|0,3,2);g.restore();   // the trees stay on the hill
  // Castel Sant'Elmo: sloping ramparts that grow out of the ridge
  const rocca=(c,p)=>{g.fillStyle=c;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,h-y):g.moveTo(x,h-y));g.fill()};
  rocca('#b89c74',[[746,44],[762,64],[804,64],[822,44]]);rocca('#d4bc94',[[762,64],[804,64],[806,56],[760,56]]);
  g.fillStyle='#d4bc94';for(let x=764;x<800;x+=8)g.fillRect(x,h-68,4,4);g.fillStyle='#6a5840';for(let x=766;x<802;x+=9)g.fillRect(x,h-62,3,4);
  g.fillStyle='#5a7a4a';g.beginPath();g.moveTo(736,h-44);g.quadraticCurveTo(784,h-56,832,h-44);g.lineTo(832,h-36);g.lineTo(736,h-36);g.fill();
  for(let x=650;x<w;x+=10+(rnd()*12|0)){const hh=8+rnd()*16;g.fillStyle=['#e8c890','#e0a090','#f0e0c0','#d8b070','#c8d0d8'][(rnd()*5)|0];g.fillRect(x,h-hh,12,hh);g.fillStyle='#0002';g.fillRect(x+9,h-hh,3,hh)}
  g.fillStyle='#2f5a2a';for(const x of[520,548,610,940,975]){g.fillStyle='#6a4a2a';g.fillRect(x,h-28,2,20);g.fillStyle='#2f5a2a';g.beginPath();g.ellipse(x+1,h-30,13,5,0,0,7);g.fill()}});
colonnade.noTall=true;
CITIES={
 bo:{id:'bo',name:'Bologna',ht:{N:4.4,X:4.4},full:'NX',colCol:0xd8a868,wh:{'#':2,'o':2,'y':2,'A':9,'G':5.5,'N':3,'X':3},facades:'#oy',hazard:'tram',
  build(){const m=blank(),rect=rectOn(m);
    rect(3,1,7,12,'p');rect(4,1,6,12,'.');           // Via dell'Indipendenza with porticoes on both sides
    rect(7,5,17,7,'p');rect(4,6,29,6,'.');           // portico street towards the towers
    rect(18,1,29,9,'.');m[4][23]='A';m[5][25]='G';  // Piazza di Porta Ravegnana: Asinelli and Garisenda
    rect(26,10,28,12,'p');rect(27,10,27,12,'.');      // covered lane down to the tram
    rect(1,13,30,15,'.');rect(1,stato.TR,30,stato.TR,'=');         // tram line along Via Rizzoli
    rect(2,16,19,26,'p');rect(3,16,18,26,'q');        // Piazza Maggiore framed by porticoes
    rect(6,27,14,27,'N');m[27][10]='X';               // San Petronio
    rect(21,16,29,25,'p');rect(22,16,28,24,'.');      // a cloister-like square
    stato.seed=4242;for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if(m[y][x]==='#'){const r=rnd();m[y][x]=r<.35?'o':r<.6?'y':'#'}return m},
  signs:[[5,0,['VIA','INDIPENDENZA']],[12,12,['VIA','RIZZOLI']],[21,12,['VIA','RIZZOLI']],[17,2,['PIAZZA','RAVEGNANA']],[30,5,['STRADA','MAGGIORE']],[20,16,['PIAZZA','MAGGIORE']],[31,14,['VIA','SAN VITALE']]],
  graf:[[16,12,['BASTA','CANTIERI!']],[31,13,['TRAM?','NO GRAZIE']],[18,10,['VIVA LA','SFOGLIA']],[24,10,['UMARELL','APPROVA']],[0,13,['LAVORI','FINO AL 2030']],[8,12,['MORTE AI','MONOPATTINI']]],
  tex(){stato.seed=11;return{WT:{'#':[stato.facade('#a8452c','door'),stato.facade('#a8452c','shut')],'o':[stato.facade('#d09440','door'),stato.facade('#d09440','shut')],'y':[stato.facade('#c86a50','door'),stato.facade('#c86a50','shut')],
    'A':[towerTex],'G':[towerTex],'N':[petronio(false)],'X':[petronio(true,false),petronio(true,true)]},ARCH:[archTex('#a8452c'),archTex('#d09440'),archTex('#c86a50')],SHOPS:[0,1,2,0,1,3].map(shopTex),
    plaque:l=>plaque(l),graffiti:l=>graffiti(l,'#c86a50')}},
  arch:(x,y)=>stato.ARCH[hsh(x,y)%3],floors:[COB,TERR,SLAB,TRACK],outFloor:0,vault:VAULT,sky:SKY,contorno:{},
  start:{x:5.5,y:2.5,a:Math.PI/2},menu:{x:10.5,y:25.2,a:-Math.PI/2},exit:{x:10.5,y:27,label:'San Petronio'},
  foes:[['m',5,9],['m',12,6],['m',27,11],['m',15,13],['m',8,20],['m',24,20],['m',16,24],['m',4,26],['d',26,2],['d',21,8],['d',11,18],['d',16,18],['d',25,18],['d',6,23],['c',13,6],['c',20,3],['c',28,7],['c',4,21],['c',14,22],['c',23,22],['c',27,17],['c',10,13]],
  pick:[['h',20,2],['h',4,11],['h',28,9],['h',3,25],['h',26,24],['h',17,13],['h',12,22],['a',6,4],['a',16,6],['a',22,9],['a',9,15],['a',18,21],['a',23,17],['a',12,25],['a',28,23]],
  obs(ob){for(const x of[9,10,13,14,17,18,21,22])ob('B',x+.5,13.3,.35,.75,1);for(const x of[2,3,14,15,16,20,21,28,29])ob('B',x+.5,15.7,.35,.75,1);
    for(const [x,y]of[[19.5,13.4],[6.5,15.6],[24.5,15.6],[11.5,13.4]])ob('K',x,y,.25,.5,.4);
    for(const [x,y]of[[19.5,3.5],[8.5,17.5],[13.5,17.5],[8.5,24.5],[13.5,24.5],[22.6,7.5],[25.5,23.5],[4.2,6.5]])ob('L',x,y,.15,1.8,.45);ob('N',10.5,20.5,1,2.3,1.9)},
  lights:[[10.5,26.4,4.5,1],[24,5,4,.5]],shot:'t',bolt:'b',hpS:'h',amS:'a',icon:'c',band:['#2f6a42','#fff','#b8361f'],noCorpse:'',
  mus:{bpm:116,bass:[45,45,41,41,48,48,43,44],arp:[[57,60,64,69],[57,60,64,69],[53,57,60,65],[53,57,60,65],[48,52,55,60],[48,52,55,60],[55,59,62,67],[56,59,64,68]]},
  mini(mg,s){mg.fillStyle='#120806';mg.fillRect(23*s,4*s,s,s);mg.fillRect(25*s,5*s,s,s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#6a4a2a';mg.fillRect(10*s-1,27*s-2,s+2,s+2)},
  legend:[['m','Monopattino ribelle'],['d','Drone Ragù Express'],['c','Piccione-drone'],['t','Tortellino, il tuo colpo'],['h','Mortadella, salute']],
  kill:{},
  vl:{"m": ["Sòccmel, at ò vést! Adès at tir sotta!", "Mo ciò, levati dal portico, burdèl!", "Bologna Città 30? Io vado a novanta, ciò!", "Am fè girèr i maròn, pistòla!", "Pista ciclabile? Mo va là, vado dove mi pare!", "Ciò, cinno, sposta i piedi che arrivo!", "Umarell, guarda bene come ti stiro!", "Mo dai, t'î pròpi un patàca!", "Mi lasciano in mezzo al portico e poi si lamentano, sòccia!", "Fuorisede! Torna a casa tua, ciò!"], "d": ["Consegna ragù! Firma qui, burdèl!", "Spaghetti alla bolognese? Sòccmel, adesso ti bombardo!", "Tagliatelle con la panna? Mo sei matto?", "Ragù in arrivo dall'alto, ciò!", "Il tortellino si mangia in brodo, pistòla!", "Il cantiere del tram finisce nel 2030. Tu finisci adesso!", "Ragù Express: tre ore di cottura, tre secondi per beccarti!", "Mo va là, che in Via Rizzoli comando io!"]},
  txt:{tag:'Portici, tortellini e il cantiere del tram',blurb:'I monopattini a noleggio si sono ribellati, i droni bombardano Via Rizzoli, i piccioni hanno il firmware nuovo e il tram della Linea Rossa passa quando vuole. Arriva a San Petronio.',
    go:'Libera Bologna!',coverS:'Sotto il portico',coverT:'Al riparo dai droni',ammo:'Tortellini',noAmmo:'Tortellini finiti! Cerca una scatola',ammoPick:'Tortellini +25',hpPick:'Mortadella! +30 salute',
    obj:n=>`Elimina ancora ${n} nemici per aprire San Petronio`,open:'San Petronio è aperta: raggiungi la porta in fondo a Piazza Maggiore',opened:'San Petronio si è aperta! Corri in Piazza Maggiore',all:'Città liberata! Ora a San Petronio',
    winT:'Bologna è salva',win:(tm,k,t)=>`Sei entrato in San Petronio in ${tm}, con ${k} nemici eliminati su ${t}.${k===t?' Città ripulita del tutto: stasera tortellini in brodo offerti dal Comune.':' Qualche monopattino gira ancora sotto i portici: riprova a prenderli tutti.'}`,
    lose:(tm,k,t)=>`Ti hanno fermato dopo ${tm}, con ${k} nemici eliminati su ${t}. Ricorda: sotto i portici droni e piccioni non ti colpiscono.`}},
 na:{id:'na',name:'Napoli',furti:["Dottò, so' 2 euro!","Dottò, 'a machina 'a guardo io!","Nu cafè nun me l'offrite?",'Senza pagà? E che maniere!'],
  steal(n){const q=frase(this.furti);talk(q,'w');return n?`«${q}» Ti ha fregato ${n} ${this.txt.ammo.toLowerCase()}`:`«${q}»`},
  ht:{D:4,C:2.5,X:2.5},full:'DCX',mdl:{D:'church',C:'castle',X:'castle'},vaultH:(x,y)=>x>=19?2.6:1,colCol:0xece4d2,day:true,fog:[196,214,236],fogD:30,sunA:2.35,sunE:.92,sunC:0xfff6e4,luce:{ombra:[.62,.68,.9],sole:[1.2,1.1,.92]},covSun:(x,y)=>x>=19?.62:.22,wh:{n:2,r:2,k:2,e:2,D:4,C:2.5,X:2.5,W:.4},facades:'nrke',hazard:'vesuvio',
  build(){const m=blank(),rect=rectOn(m);
    for(const x of[3,6,9,12])rect(x,1,x,11,'.');for(const y of[2,5,8,11])rect(3,y,15,y,'.');   // Quartieri Spagnoli: one-cell alleys
    rect(16,1,18,21,'.');                                                     // Via Toledo
    rect(19,4,30,4,'.');rect(24,5,24,7,'.');                                  // Spaccanapoli and an alley down to the Galleria
    rect(19,11,29,13,'p');rect(23,8,25,16,'p');                               // Galleria Umberto I under its glass roof
    rect(24,17,24,21,'.');rect(29,14,29,15,'.');rect(26,16,30,21,'.');        // streets down to the sea
    rect(3,13,15,21,'q');rect(3,13,3,21,'p');rect(3,13,8,13,'p');rect(3,21,8,21,'p');m[12][6]='.';m[12][12]='.'; // Piazza del Plebiscito and its colonnade
    rect(1,15,2,19,'D');rect(3,15,3,19,'q');                                                      // the domed church
    rect(1,22,30,22,'.');                                                     // Lungomare
    rect(0,23,31,27,'W');rect(25,25,30,27,'C');rect(27,23,27,24,'.');m[25][27]='X'; // the gulf and Castel dell'Ovo
    stato.seed=777;for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if(m[y][x]==='#'){const r=rnd();m[y][x]=r<.3?'n':r<.55?'r':r<.8?'k':'e'}return m},
  signs:[[19,7,['VIA','TOLEDO']],[15,1,['QUARTIERI','SPAGNOLI']],[25,3,['SPACCA','NAPOLI']],[14,12,['PIAZZA DEL','PLEBISCITO']],[19,10,['GALLERIA','UMBERTO I']],[20,21,['VIA','PARTENOPE']]],
  graf:[[19,16,['FORZA','NAPOLI']],[15,6,['D10S','10']],[19,19,['IL CASCO?','NUN SERVE']],[25,21,['VEDI NAPOLI','E POI FUJE']],[30,15,['PARCHEGGIO','IN 3ª FILA']],[2,8,['O VESUVIO','RUTTA']]],
  tex(){stato.seed=21;const F=b=>[stato.napFacade(b,'basso'),stato.napFacade(b,'shut'),stato.napFacade(b,'door')],ch=churchSlices();this._ch=ch;
    return{WT:{n:F('#d9a441'),r:F('#b8473a'),k:F('#e0a99a'),e:F('#e3d3a8'),D:[ch[2]],C:[castleTex(false)],X:[castleTex(true,false),castleTex(true,true)],W:[BALU]},ARCH:[colonnade,archTex('#e3cfa0')],SHOPS:[0,1,2,3,4,0].map(napShop),
      plaque:l=>texOf(64,128,g=>{g.drawImage(stato.napFacade('#e3d3a8','door').c,0,0,64,128);g.fillStyle='#f4f0ea';g.fillRect(6,68,52,22);g.strokeStyle='#8a8478';g.strokeRect(7.5,69.5,49,19);l.forEach((s,i)=>txt(g,s,32,74+i*9,s.length>9?6:8,'#1a1a1a'))}),
      graffiti:l=>texOf(64,128,g=>{g.drawImage(stato.napFacade('#b8473a','shut').c,0,0,64,128);if(l[0]==='D10S'){g.fillStyle='#5ab0f0';g.fillRect(8,66,48,56);g.fillStyle='#1a4a9a';g.fillRect(20,86,24,30);txt(g,'10',32,100,14,'#fff','900');g.fillStyle='#e8b088';g.beginPath();g.arc(32,78,7,0,7);g.fill();g.fillStyle='#1a1008';g.fillRect(24,70,16,6);txt(g,'D10S',32,118,8,'#fff','900');return}
        g.save();g.translate(32,98);g.rotate(-.12);l.forEach((s,i)=>{const z=s.length>8?7:10;txt(g,s,0,i*11-4,z,'#111','900');txt(g,s,-1,i*11-5,z,i?'#5ab0f0':'#ffe23a','900')});g.restore()})}},
  extraTex(ct){for(let i=0;i<5;i++)ct.set((15+i)*stato.MW+2,this._ch[i])},
  arch:(x,y)=>x<10?stato.ARCH[0]:stato.ARCH[1],floors:[BASOLI,MARBLE,PLEB,BASOLI,WATER],outFloor:4,vault:GLASS,sky:NSKY,contorno:{acqua:()=>mare(0x2f86c4,0x0c3f78,[-.1,1])},noShop:'D',
  start:{x:9.5,y:1.5,a:Math.PI/2},menu:{x:13.5,y:17.5,a:Math.PI},exit:{x:27.5,y:25,label:"Castel dell'Ovo"},
  foes:[['s',13,8],['s',17,6],['s',17,15],['s',6,8],['s',10,17],['s',20,22],['s',28,18],['s',24,19],['w',9,5],['w',3,10],['w',17,10],['w',13,19],['w',27,4],
    ['u',17,3],['u',24,5],['u',8,16],['u',14,15],['u',10,22],['u',28,20],['u',22,22],['r',17,18],['r',6,19],['r',29,17],['r',26,4],['r',12,14]],
  pick:[['h',3,4],['h',17,12],['h',24,12],['h',10,20],['h',28,21],['h',29,4],['h',12,8],['a',15,2],['a',6,11],['a',17,19],['a',21,12],['a',26,12],['a',5,16],['a',24,20],['a',20,4]],
  obs(ob){for(const [x,y]of[[16.3,8.5],[18.7,15.5],[9.5,15.5],[13.5,20.3],[11.5,22.15],[19.5,22.15],[26.5,21.5]])ob('L',x,y,.15,1.8,.45);
    ob('cn',9.5,17.5,.5,1.9,1);for(const [x,y]of[[16.4,2.5],[18.6,9.5],[29.6,16.4],[14.6,16.6]])ob('mz',x,y,.4,.6,.9);for(const [x,y]of[[18.6,5.5],[16.4,13.5],[26.5,18.5],[14.5,20.4]])ob('vs',x,y,.35,.75,.95);
    for(const [x,y]of[[3.5,3.5],[6.5,6.5],[9.5,9.5],[12.5,3.5],[7.5,2.5],[10.5,5.5],[4.5,8.5],[13.5,11.5],[22.5,4.5],[26.5,4.5],[29.5,4.5],[9.5,7.5],[12.5,9.5],[14.5,5.5]])ob('ln',x,y,0,.7,1,1.25);
    for(const y of[3.5,7.5,11.5,15.5,19.5])ob('fe',17.5,y,0,.45,3,1.6);for(const x of[20.5,25.5,28.5])ob('fe',x,4.5,0,.45,1,1.55);for(const x of[2.5,6.5,10.5,14.5,21.5])ob('pm',x,22.3,.2,2.3,1.4)},
  lights:[[27.5,23.8,3.5,1.1],[24,12,5,.5],[9.5,17.5,3,.6]],shot:'pz',bolt:'bt',hpS:'ba',amS:'bx',icon:'u',band:['#3aa0e0','#fff','#3aa0e0'],noCorpse:'sw',
  vl:{"s": ["Uè uè uè! Scànsate, guagliò!", "'O casco? E che simme, scieme?", "Simme tre ncopp' 'o scooter, e allora?", "Jamme, jà! Mo' te mettimmo sotto!", "Semaforo rosso? Pe' nuie è nu cunziglio!", "Mannaggia 'a Maronna, lèvate 'a miezo!", "Statte zitto e scànsate, sfaccimma!", "Quatto scudetti! E tu chi si'?", "Contromano è cchiù veloce, 'o sanno tutte quante!"], "w": ["Dottò, ddoje euro p' 'o parcheggio!", "Ccà 'o posto 'o guardo io, capito?", "Si nun paghe, 'a machina 'a truove senza rote!", "Dottò, nu cafè ce scappa?", "È festa: tre euro! Ma pe' te faccio cinche!", "Ccà nisciuno è fesso! Paga!", "Parcheggia, parcheggia! Vieni, vieni, gira tutto!", "Ma che vuò? Je so' 'o guardiano 'e Toledo!"], "r": ["Auguri! A Napule è sempe Capodanno!", "Arriva 'a palla 'e Maradona!", "Bum! E nun fa' 'o fesso!", "Tienete forte, mo' sparo 'a cipolla!", "Fujte, fujte! Sto' arrivanno!"]},
  mus:{bpm:150,bass:[45,45,50,50,52,52,45,45],arp:[[57,60,64,69],[57,60,64,69],[57,62,65,69],[57,62,65,69],[56,59,64,68],[56,59,64,68],[57,60,64,69],[57,64,60,69]]},
  mini(mg,s){mg.fillStyle='#c9a86a';mg.fillRect(25*s,25*s,6*s,3*s);mg.fillStyle='#e8e0d0';mg.fillRect(1*s,15*s,2*s,5*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#6a4a2a';mg.fillRect(27*s-1,25*s-1,s+2,s+2)},
  legend:[['s','Scooter, tre a bordo e zero caschi'],['w','Parcheggiatore abusivo'],['u','Gabbiano-drone'],['r','Drone dei botti'],['pz','Pizzetta, il tuo colpo'],['ba','Babà, salute']],
  kill:{s:['Scooter fermato: il casco era un optional','Tre su uno scooter: multa e pure il cazziatone'],w:["Il parcheggiatore se n'è fuggito senza dare il resto"],u:['Gabbiano abbattuto: la sfogliatella è salva'],r:['Botto disinnescato: Capodanno rimandato']},
  txt:{tag:'Pizza, babà, scooter e il Vesuvio che rutta',blurb:"Scooter con tre persone e zero caschi, parcheggiatori abusivi che vogliono 2 euro pure da te, gabbiani-drone e droni che sparano i botti di Capodanno. E ogni tanto il Vesuvio rutta lapilli. Arriva a Castel dell'Ovo.",
    go:'Occhio al Vesuvio!',coverS:'Al coperto',coverT:'Al riparo dai lapilli',ammo:'Pizzette',noAmmo:'Pizzette finite! Cerca un cartone',ammoPick:'Cartone di pizzette +25',hpPick:'Babà! +30 salute',
    obj:n=>`Elimina ancora ${n} nemici per aprire Castel dell'Ovo`,open:"Castel dell'Ovo è aperto: scendi al Lungomare",opened:"Castel dell'Ovo è aperto! Scendi al Lungomare",all:"Napoli è libera! Ora a Castel dell'Ovo",
    winT:'Napoli è salva',win:(tm,k,t)=>`Sei entrato a Castel dell'Ovo in ${tm}, con ${k} nemici eliminati su ${t}.${k===t?' Napoli ripulita del tutto: caffè sospeso offerto da tutto il quartiere.':' Qualche parcheggiatore abusivo è ancora in giro: tranquillo, ti trova lui.'}`,
    lose:(tm,k,t)=>`Ti hanno fermato dopo ${tm}, con ${k} nemici eliminati su ${t}. Ricorda: sotto la Galleria e il colonnato lapilli e gabbiani non ti prendono.`}}
};
}

import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, softCloud, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, blank, rectOn, WATER, CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {obs} from '../../motore/04-stato-audio-input.js';

let PBAL, PPIAZ, PASPH, PMKT, PSKY;
// ================= Palermo: textures, sprites and the city =================
function paFacade(base,lower){const t=stato.paFacade_(base,lower);t.lay='na';return t}

function paFacade_(base,lower){return texOf(64,128,g=>{g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,1000,['#0002','#fff2','#0001','#5a3a1a14']);
  for(let i=0;i<9;i++){g.fillStyle=rnd()<.6?'#00000012':'#ffffff14';g.beginPath();g.ellipse(rnd()*64,rnd()*62,5+rnd()*14,4+rnd()*10,rnd()*3,0,7);g.fill()}   // sea salt and scirocco on the tufo
  for(let i=0;i<5;i++){const x=rnd()*64;g.fillStyle='#00000014';g.fillRect(x,0,1+rnd()*2,30+rnd()*30)}                                                     // rain streaks
  g.fillStyle='#f2e2c0';g.fillRect(0,0,64,6);g.fillStyle='#0003';g.fillRect(0,6,64,2);for(let x=1;x<64;x+=5){g.fillStyle='#d8c49a';g.fillRect(x,6,3,3)}
  g.fillStyle='#ecdcb8';g.fillRect(0,35,64,2);g.fillStyle='#0002';g.fillRect(0,37,64,1);
  for(const y of[11,40])for(const x of[8,40]){g.fillStyle='#f0e2c2';g.fillRect(x-4,y-5,24,28);
    g.fillStyle='#e6d2a6';g.beginPath();g.moveTo(x-6,y-4);g.quadraticCurveTo(x+8,y-12,x+22,y-4);g.lineTo(x+22,y-2);g.lineTo(x-6,y-2);g.fill();g.fillStyle='#0002';g.fillRect(x-6,y-2,28,1);   // baroque window head
    if(rnd()<.5){const sc=pick2(['#3a6a5a','#5a4a32','#2e5a7a']);g.fillStyle=sc;g.fillRect(x,y,16,20);g.fillStyle='#0003';for(let i=y+1;i<y+20;i+=2)g.fillRect(x,i,16,1);g.fillStyle='#0004';g.fillRect(x+7.5,y,1,20)}
    else{g.fillStyle='#1a1614';g.fillRect(x,y,16,20);g.fillStyle='#86a8c0';g.beginPath();g.moveTo(x+1,y+9);g.lineTo(x+8,y+1);g.lineTo(x+11,y+1);g.lineTo(x+1,y+12);g.fill();g.fillStyle='#f0e6d2';g.fillRect(x+7,y,2,20);g.fillRect(x,y+9,16,1);
      if(rnd()<.35){g.fillStyle='#ffd890';g.fillRect(x+1,y+11,6,8);g.fillRect(x+9,y+11,6,8)}
      g.fillStyle='#3a6a5a';g.fillRect(x-7,y,5,20);g.fillRect(x+18,y,5,20);g.fillStyle='#2a4e42';for(let i=y+1;i<y+20;i+=2){g.fillRect(x-7,i,5,1);g.fillRect(x+18,i,5,1)}}
    g.fillStyle='#f0e2c2';g.fillRect(x-5,y+20,26,3);g.fillStyle='#0003';g.fillRect(x-5,y+23,26,1);
    if(rnd()<.5)for(let px=x-3;px<x+18;px+=5){g.fillStyle='#b8602a';g.fillRect(px,y+17,4,3);g.fillStyle=pick2(['#e8304a','#f0f0f0','#e86ab0','#f0c020']);g.fillRect(px,y+14,4,3);g.fillStyle='#2a7a2a';g.fillRect(px+1,y+13,2,2)}   // geraniums
    if(rnd()<.18){g.fillStyle='#e8e4dc';g.fillRect(x-2,y+23,20,1);for(let i=0;i<4;i++){g.fillStyle=pick2(['#f4f4f4','#d83a3a','#3a7ad8','#f0d040','#f0a0c0']);g.fillRect(x-1+i*5,y+24,4,6+rnd()*3)}}   // washing hung out
  }
  if(rnd()<.55){const px=rnd()<.5?2:61;g.fillStyle='#8a7a6a';g.fillRect(px,6,2,116);g.fillStyle='#6a5a4a';for(let yy=14;yy<120;yy+=18)g.fillRect(px-1,yy,4,2)}
  if(rnd()<.3){g.fillStyle='#e8e2d6';g.beginPath();g.arc(32,28,4,0,7);g.fill();g.fillStyle='#444';g.fillRect(30,31,4,3)}
  if(rnd()<.18){g.fillStyle='#f4f0e6';g.fillRect(27,46,10,14);g.fillStyle='#3a5aa8';g.fillRect(28,47,8,8);g.fillStyle='#f0d8b0';g.beginPath();g.arc(32,50,2,0,7);g.fill();g.fillStyle='#f0c040';g.beginPath();g.arc(32,49,3.2,Math.PI,0);g.fill();g.fillStyle='#e83a4a';g.fillRect(29,57,6,2)}   // a Santa Rosalia shrine
  g.fillStyle='#0003';g.fillRect(0,62,64,2);g.fillStyle=hex(base,-28);g.fillRect(0,64,64,64);for(let yy=71;yy<122;yy+=8){g.fillStyle='#0002';g.fillRect(0,yy,64,1);for(let xx=(yy/8|0)%2*8;xx<64;xx+=16){g.fillStyle='#0001';g.fillRect(xx,yy-7,1,7)}}speck(g,0,64,64,64,320,['#0003','#fff1']);
  g.fillStyle='#e2cfa6';g.fillRect(0,64,64,3);
  if(lower==='putia'){const k=(rnd()*6)|0,names=['PANIFICIO','FOCACCERIA','FRIGGITORIA','PASTICCERIA','BAR GRANITE','PUPI'],cols=['#7a3a1a','#2a5a2a','#9a2a1a','#c03a6a','#2a6a9a','#8a1a1a'];
    g.fillStyle='#f0e2c2';g.fillRect(9,77,46,51);g.fillStyle='#2a1a12';g.fillRect(12,80,40,48);const gr=g.createLinearGradient(0,82,0,128);gr.addColorStop(0,'#ffe0a0');gr.addColorStop(1,'#b8783a');g.fillStyle=gr;g.fillRect(14,82,36,46);
    for(let i=0;i<6;i++){g.fillStyle=i%2?'#f4f0e8':cols[k];g.fillRect(14+i*6,82,6,6)}
    if(k===5){for(const x of[20,32,44]){g.fillStyle='#c8a050';g.fillRect(x-1,92,2,6);g.fillStyle=x===32?'#c02020':'#2a4aa8';g.fillRect(x-4,98,8,12);g.fillStyle='#d8d8e0';g.fillRect(x-3,94,6,5);g.fillStyle='#e8c8a0';g.beginPath();g.arc(x,91,3,0,7);g.fill();g.fillStyle='#ccc';g.fillRect(x+4,96,1,12)}}
    else{g.fillStyle='#6a3a20';g.fillRect(16,110,32,3);for(const x of[22,30,38,44]){g.fillStyle=k===2?'#e0902a':k===3?'#f4ead8':'#e8b860';g.beginPath();g.ellipse(x,107,3.4,2.4,0,0,7);g.fill()}}
    g.fillStyle=cols[k];g.fillRect(8,70,48,7);txt(g,names[k],32,73.5,names[k].length>9?4.5:5.5,'#fff3d0','900')}
  else if(lower==='portone'){g.fillStyle='#f0e2c2';g.fillRect(14,80,36,48);g.beginPath();g.arc(32,90,18,Math.PI,0);g.fill();g.fillStyle='#3a2a1a';g.fillRect(18,90,28,38);g.beginPath();g.arc(32,90,14,Math.PI,0);g.fill();
    g.fillStyle='#2a1a10';g.fillRect(31,80,2,48);for(const yy of[96,110]){g.fillStyle='#4a3420';g.fillRect(20,yy,10,10);g.fillRect(34,yy,10,10)}g.fillStyle='#c9a24a';g.fillRect(28,108,2,3);g.fillRect(34,108,2,3);
    g.fillStyle='#c8c0b0';g.fillRect(50,100,6,10);for(let i=0;i<4;i++){g.fillStyle='#222';g.fillRect(51,101+i*2.3,4,1.4)}
    if(rnd()<.5){g.fillStyle='#fff';g.fillRect(4,96,9,9);txt(g,'ADDIO',8.5,99,2.2,'#111','900');txt(g,'PIZZO',8.5,102.5,2.2,'#111','900')}}
  else{g.fillStyle='#62646a';g.fillRect(8,78,48,50);g.fillStyle='#4e5056';for(let yy=80;yy<128;yy+=3)g.fillRect(8,yy,48,1);
    if(rnd()<.75){g.save();g.translate(32,102);g.rotate(-.12+rnd()*.14);const w=pick2(['ROSANERO','AMUNÌ','TALÌA','FORZA PA','MINCHIA','U.S. PALERMO','CAMURRIA']);const z=w.length>6?6.5:9;txt(g,w,0,0,z,'#111','900');txt(g,w,-1,-1,z,pick2(['#f08ab0','#ff5ab0','#f0f0f0','#ffcc1a']),'900');g.restore()}}
  g.fillStyle='#5a5048';g.fillRect(0,122,64,6)})}

export function pick2(a){return a[(rnd()*a.length)|0]}

function paShop(kind){return texOf(64,64,g=>{g.fillStyle='#e8d6b0';g.fillRect(0,0,64,64);speck(g,0,0,64,64,200,['#0002','#fff2']);g.fillStyle='#161414';g.fillRect(4,8,56,56);
  if(kind===0){g.fillStyle='#9a2a1a';g.fillRect(4,8,56,9);txt(g,'ARANCINE',32,13,6.5,'#ffe08a','900');g.fillStyle='#f4e8d0';g.fillRect(8,20,48,38);for(let i=0;i<8;i++){const x=14+(i%4)*12,y=30+(i/4|0)*14;g.fillStyle='#a8601a';g.beginPath();g.ellipse(x,y,5,6,0,0,7);g.fill();g.fillStyle='#e8a038';g.beginPath();g.ellipse(x-1,y-1,4,5,0,0,7);g.fill()}txt(g,'AL BURRO · CARNE',32,54,3.6,'#9a2a1a','900')}
  else if(kind===1){g.fillStyle='#2a5a2a';g.fillRect(4,8,56,9);txt(g,"PANE CA' MEUSA",32,13,4.8,'#fff','900');g.fillStyle='#f4ead0';g.fillRect(8,20,48,38);for(const [x,y]of[[20,32],[42,32],[31,48]]){g.fillStyle='#d8a050';g.beginPath();g.ellipse(x,y,10,6,0,0,7);g.fill();g.fillStyle='#f0d8a0';g.fillRect(x-8,y-1,16,2);g.fillStyle='#5a2a1a';g.fillRect(x-7,y,14,2)}}
  else if(kind===2){g.fillStyle='#c03a6a';g.fillRect(4,8,56,9);txt(g,'CANNOLI',32,13,7,'#fff','900');g.fillStyle='#f8ecdc';g.fillRect(8,20,48,38);for(let i=0;i<5;i++){const y=26+i*6;g.fillStyle='#b8702a';g.fillRect(14,y,36,5);g.fillStyle='#fff8e8';g.beginPath();g.ellipse(14,y+2.5,3,2.5,0,0,7);g.ellipse(50,y+2.5,3,2.5,0,0,7);g.fill();g.fillStyle='#f08a20';g.fillRect(12,y+1,2,2);g.fillStyle='#3a9a3a';g.fillRect(50,y+1,2,2)}}
  else if(kind===3){g.fillStyle='#2a6a9a';g.fillRect(4,8,56,9);txt(g,'GRANITE',32,13,7,'#fff','900');g.fillStyle='#eef6f8';g.fillRect(8,20,48,38);const cs=['#f8f0a0','#8a2a5a','#d8c8a0','#5a3020','#f8f8f0'];for(let i=0;i<5;i++){g.fillStyle='#cde';g.fillRect(10+i*9,32,7,18);g.fillStyle=cs[i];g.fillRect(10+i*9,32,7,12);g.beginPath();g.arc(13.5+i*9,32,3.5,Math.PI,0);g.fill()}txt(g,'+ BRIOSCIA',32,54,4,'#2a6a9a','900')}
  else if(kind===4){g.fillStyle='#8a1a1a';g.fillRect(4,8,56,9);txt(g,'OPERA DEI PUPI',32,13,4.5,'#ffd040','900');g.fillStyle='#2a1a12';g.fillRect(8,20,48,38);g.fillStyle='#b8202a';g.fillRect(8,20,48,4);for(const [x,c]of[[22,'#c8c8d8'],[42,'#e0b040']]){g.fillStyle=c;g.fillRect(x-4,32,8,14);g.fillStyle='#e8c8a0';g.beginPath();g.arc(x,29,3,0,7);g.fill();g.fillStyle='#ddd';g.fillRect(x+4,30,1,14);g.fillStyle=c===('#c8c8d8')?'#c02020':'#2a4aa8';g.fillRect(x-4,38,8,3)}txt(g,'ORLANDO E RINALDO',32,53,3.4,'#ffd040','900')}
  else{g.fillStyle='#1a2a6a';g.fillRect(4,8,56,9);txt(g,'TABACCHI',32,13,6,'#fff','900');g.fillStyle='#f4f0e8';g.fillRect(8,20,48,38);g.fillStyle='#1a2a6a';g.fillRect(26,22,12,14);txt(g,'T',32,29,11,'#fff','900');txt(g,'LOTTO',32,44,6,'#c8102e','900');txt(g,'PALERMO 90',32,51,4,'#1a2a6a','900')}})}

function paGate(kind){return texOf(64,128,g=>{g.fillStyle='#c8a878';g.fillRect(0,0,64,128);speck(g,0,0,64,128,500,['#0002','#fff2']);g.fillStyle='#e2cca0';g.fillRect(0,60,64,4);
  g.fillStyle='#d8c098';g.beginPath();g.arc(32,100,30,Math.PI,0);g.lineTo(62,128);g.lineTo(2,128);g.fill();const gr=g.createLinearGradient(0,74,0,128);gr.addColorStop(0,'#060404');gr.addColorStop(1,'#1a1410');g.fillStyle=gr;g.beginPath();g.arc(32,100,26,Math.PI,0);g.lineTo(58,128);g.lineTo(6,128);g.fill();
  txt(g,kind?'PORTA FELICE':'PORTA NUOVA',32,66,5,'#5a3a1a','900')})}

// the Fontana Pretoria's footprint: an ellipse of cells around (21.5,20)
export const paFont=(x,y)=>((x+.5-stato.C.pret[0])/2.2)**2+((y+.5-stato.C.pret[1])/2.0)**2<=1;

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.paFacade=paFacade;
stato.paFacade_=paFacade_;
}

// run once, in the order listed in main.js
export function avvia(){
PBAL=texOf(64,64,g=>{g.fillStyle='#4a4848';g.fillRect(0,0,64,64);for(let y=0;y<2;y++)for(let x=0;x<3;x++){const w=x===1?24:20;g.fillStyle=hex('#8e8c88',(rnd()*22-11)|0);g.fillRect([0,20,44][x]+1,y*32+1,w-2,30);for(let i=0;i<30;i++){g.fillStyle='#0000001a';g.fillRect([0,20,44][x]+2+rnd()*(w-4)|0,y*32+2+rnd()*27,.9,.35)}}speck(g,0,0,64,64,400,['#0002','#fff2'])});
// the grey 'balate' of Via Maqueda
PPIAZ=texOf(64,64,g=>{g.fillStyle='#8a7c64';g.fillRect(0,0,64,64);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=hex('#d8ccb0',(rnd()*22-11)|0);g.fillRect(x*16+(y%2)*8-8+1,y*16+1,14,14)}g.strokeStyle='#ffffff22';g.lineWidth=.5;g.beginPath();g.moveTo(0,32);g.lineTo(64,32);g.stroke();speck(g,0,0,64,64,400,['#0002','#fff2'])});
PASPH=texOf(64,64,g=>{g.fillStyle='#3e3c3e';g.fillRect(0,0,64,64);speck(g,0,0,64,64,1100,['#504e52','#2a282c','#5a585c','#343236']);g.fillStyle='#2e2c30';g.fillRect(6,40,20,10);g.fillStyle='#48464a';g.fillRect(36,8,14,9);g.strokeStyle='#262428';g.lineWidth=.8;g.beginPath();g.moveTo(30,50);g.lineTo(44,46);g.lineTo(52,58);g.stroke()});
PMKT=texOf(64,64,g=>{g.fillStyle='#5a5450';g.fillRect(0,0,64,64);for(let y=0;y<8;y++)for(let x=0;x<4;x++){g.fillStyle=hex('#9a948c',(rnd()*26-13)|0);g.fillRect(x*16+(y%2)*8+1,y*8+1,14,6)}for(let i=0;i<10;i++){g.fillStyle=pick2(['#f0d040','#e86a1a','#3a8a2a','#c8202a']);g.fillRect(rnd()*64|0,rnd()*64|0,2,2)}g.fillStyle='#3a4a5a55';g.beginPath();g.ellipse(40,20,9,4,.3,0,7);g.fill()});
// market cobbles, squashed lemons and a puddle
PSKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a7ec8');gr.addColorStop(.5,'#8cc0ea');gr.addColorStop(.86,'#f4e0b8');gr.addColorStop(1,'#f0cc98');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const sx=2.4/6.2832*w;const sg=g.createRadialGradient(sx,58,2,sx,58,96);sg.addColorStop(0,'rgba(255,244,210,.95)');sg.addColorStop(.3,'rgba(255,226,170,.45)');sg.addColorStop(1,'rgba(255,214,160,0)');g.fillStyle=sg;g.fillRect(sx-96,0,192,128);
  for(let i=0;i<8;i++){g.fillStyle=`rgba(255,252,244,${.14+rnd()*.18})`;softCloud(g,rnd()*w,14+rnd()*36,50+rnd()*80,5+rnd()*7)}
  const hz=h-8;
  // the Conca d'Oro: a ring of bare mountains, and Monte Pellegrino, "il promontorio più bello del mondo"
  g.fillStyle='#b8a890';g.beginPath();g.moveTo(0,hz);for(let x=0;x<=w;x+=8)g.lineTo(x,hz-10-Math.abs(Math.sin(x*.011))*16-Math.sin(x*.047)*4);g.lineTo(w,hz);g.fill();
  g.fillStyle='#a8927a';g.beginPath();g.moveTo(560,hz);g.lineTo(590,hz-30);g.lineTo(620,hz-44);g.lineTo(648,hz-52);g.lineTo(690,hz-55);g.lineTo(730,hz-50);g.lineTo(760,hz-38);g.lineTo(790,hz-36);g.lineTo(820,hz-20);g.lineTo(850,hz);g.fill();
  g.fillStyle='#98826c';for(let i=0;i<40;i++){g.fillRect(600+rnd()*220|0,hz-40+rnd()*36|0,2+rnd()*4|0,1)}g.fillStyle='#d8ccb8';g.fillRect(686,hz-58,2,4);   // Santa Rosalia's sanctuary up top
  const sil='#c0a488',sil2='#a8907a';g.fillStyle=sil;for(let x=0;x<w;x+=7+(rnd()*9|0)){if(x>565&&x<845)continue;const hh=4+rnd()*9;g.fillRect(x,hz-hh,9,hh+8)}
  const palm=(x,s)=>{g.fillStyle='#7a6a52';g.fillRect(x-1,hz-22*s,2,22*s);g.fillStyle='#5a7a3a';for(let i=0;i<7;i++){const a=-Math.PI+i*Math.PI/6;g.beginPath();g.ellipse(x+Math.cos(a)*6*s,hz-22*s+Math.sin(a)*3*s+3*s,6*s,1.6*s,a,0,7);g.fill()}};
  const domeR=(x,r)=>{g.fillStyle='#c8483a';g.beginPath();g.arc(x,hz-12,r,Math.PI,0);g.fill()};
  g.fillStyle=sil2;g.fillRect(250,hz-20,90,20);g.fillRect(262,hz-34,10,14);g.fillRect(318,hz-34,10,14);g.beginPath();g.arc(295,hz-20,12,Math.PI,0);g.fill();for(let x=252;x<338;x+=6)g.fillRect(x,hz-24,3,4);   // the Cattedrale
  g.fillStyle=sil2;g.fillRect(420,hz-12,30,12);domeR(428,5);domeR(437,5);domeR(446,5);                                                              // San Cataldo, three red domes
  g.fillStyle=sil2;g.fillRect(140,hz-16,30,16);g.beginPath();g.ellipse(155,hz-16,12,10,0,Math.PI,0);g.fill();g.fillRect(154,hz-30,2,5);                // Teatro Politeama, far away
  for(const [x,s]of[[40,1.1],[96,.9],[190,1.2],[380,1],[470,1.15],[520,.95],[880,1.2],[930,.9],[985,1.1]])palm(x,s);
  g.fillStyle='#c8b498';g.fillRect(0,hz,w,8)});
Object.assign(DRAW,{
 mf:(g,f)=>{g.fillStyle='#141416';g.fillRect(22,40,8,20);g.fillRect(34,40,8,20);g.fillStyle='#f4f4f0';g.fillRect(21,57,10,3);g.fillRect(33,57,10,3);g.fillStyle='#0a0a0a';g.fillRect(20,60,12,3);g.fillRect(32,60,12,3);
   g.fillStyle='#1c1c20';g.beginPath();g.ellipse(32,32,15,14,0,0,7);g.fill();g.fillStyle='#08080a';g.fillRect(29,20,6,18);g.fillStyle='#f4f4f0';g.fillRect(31,21,2,14);g.fillStyle='#888';for(let x=20;x<46;x+=4)g.fillRect(x,20,1,24);
   g.fillStyle='#d0a080';g.beginPath();g.arc(32,12,8,0,7);g.fill();g.fillStyle='#5a5248';g.beginPath();g.ellipse(32,6,10,4,0,Math.PI,0);g.fill();g.fillRect(30,4,12,3);g.fillStyle='#111';g.fillRect(25,10,14,3);g.fillRect(26,15,12,3);g.fillStyle='#6a3a1a';g.fillRect(36,16,8,2);g.fillStyle='#ff6a10';g.fillRect(44,16,2,2);
   g.fillStyle='#1c1c20';g.fillRect(12,24,8,14);g.fillStyle='#2a2a2c';if(f){g.fillRect(44,22,18,4);g.fillRect(44,27,18,4);g.fillStyle='#6a3a1a';g.fillRect(40,24,6,10)}else{g.fillRect(46,26,4,24);g.fillRect(51,26,4,24);g.fillStyle='#6a3a1a';g.fillRect(45,20,10,8)}},
 pc:(g,f)=>{g.fillStyle='#24305a';g.fillRect(24,40,7,19);g.fillRect(34,40,7,19);g.fillStyle='#111';g.fillRect(22,58,10,4);g.fillRect(33,58,10,4);g.fillStyle='#f0c040';g.fillRect(28,58,4,2);g.fillRect(39,58,4,2);
   g.fillStyle='#0c0c0e';g.fillRect(21,18,24,24);g.fillStyle='#f4f4f4';g.beginPath();g.moveTo(28,18);g.lineTo(38,18);g.lineTo(33,32);g.fill();g.strokeStyle='#f0c040';g.lineWidth=1.5;g.beginPath();g.arc(33,22,6,.2,Math.PI-.2);g.stroke();
   g.fillStyle='#c89878';g.beginPath();g.arc(33,11,7,0,7);g.fill();g.fillStyle='#0a0a0a';g.beginPath();g.ellipse(32,6,8,4,0,Math.PI,0);g.fill();g.fillRect(25,5,14,3);g.fillStyle='#111';g.fillRect(27,2,12,2);g.fillStyle='#2a1a14';g.fillRect(28,14,10,2);
   g.fillStyle='#0c0c0e';g.fillRect(15,20,6,12);g.fillStyle='#c89878';if(f){g.fillRect(45,18,12,5)}else{g.fillRect(45,24,10,5)}g.fillStyle='#e8dcb0';g.fillRect(10,30,10,7);g.fillStyle='#4a9a5a';g.fillRect(11,32,8,2)},
 mt:(g,f)=>{for(const x of[14,50]){g.fillStyle='#111';g.beginPath();g.arc(x,54,8,0,7);g.fill();g.fillStyle='#bbb';g.beginPath();g.arc(x,54,4,0,7);g.fill()}g.fillStyle='#ecebe6';g.beginPath();g.moveTo(8,50);g.lineTo(12,40);g.lineTo(30,38);g.lineTo(34,48);g.lineTo(44,48);g.lineTo(46,22);g.lineTo(52,20);g.lineTo(52,50);g.fill();g.fillStyle='#b8202a';g.fillRect(10,44,20,2);
   g.fillStyle='#1a1a1a';g.fillRect(12,34,22,4);const r=(x,y,c,h)=>{g.fillStyle=c;g.fillRect(x-4,y,9,12);g.fillStyle='#d0a080';g.beginPath();g.arc(x,y-4,4,0,7);g.fill();g.fillStyle=h;g.fillRect(x-4,y-9,8,3)};r(16,22,'#d02a3a','#f4f4f4');r(26,22,'#141416','#1a1410');r(38,26,'#f0c020','#2a1a10');
   g.fillStyle='#ffe23a';g.fillRect(52,24,4,4);if(f){g.fillStyle='#fff';txt(g,'PEE!',48,8,8,'#ff3a1a','900')}},
 tf:g=>{for(const x of[14,48]){g.fillStyle='#111';g.beginPath();g.arc(x,54,6,0,7);g.fill()}g.fillStyle='#2a6ab0';g.beginPath();g.moveTo(40,52);g.lineTo(40,26);g.lineTo(56,26);g.lineTo(60,36);g.lineTo(60,52);g.fill();g.fillStyle='#1a1a1a';g.fillRect(44,29,10,8);g.fillStyle='#8a5a2a';g.fillRect(6,40,34,10);for(let i=0;i<8;i++){g.fillStyle=i%2?'#f0d020':'#f07a10';g.beginPath();g.arc(9+i*4,38,3,0,7);g.fill()}txt(g,'BEEP!',22,14,10,'#ff3a1a','900')},
 ar:(g,f)=>{g.translate(32,32);g.rotate(f*Math.PI/3);g.fillStyle='#6a3a0a';g.beginPath();g.moveTo(0,-24);g.quadraticCurveTo(22,4,14,18);g.quadraticCurveTo(0,26,-14,18);g.quadraticCurveTo(-22,4,0,-24);g.fill();g.fillStyle='#e09a30';g.beginPath();g.moveTo(0,-21);g.quadraticCurveTo(19,4,12,16);g.quadraticCurveTo(0,22,-12,16);g.quadraticCurveTo(-19,4,0,-21);g.fill();g.fillStyle='#f4c060';g.beginPath();g.ellipse(-4,-2,6,9,-.3,0,7);g.fill();g.fillStyle='#a86418';for(let i=0;i<40;i++)g.fillRect(-14+rnd()*28|0,-16+rnd()*32|0,2,2)},
 art:g=>{g.fillStyle='#f4f0e6';g.fillRect(4,44,56,10);g.fillStyle='#d8d0c0';g.fillRect(4,52,56,2);for(const [x,y]of[[16,36],[32,34],[48,36]]){g.fillStyle='#8a4a10';g.beginPath();g.ellipse(x,y,8,10,0,0,7);g.fill();g.fillStyle='#e8a038';g.beginPath();g.ellipse(x-1,y-1,6.5,8.5,0,0,7);g.fill()}txt(g,'ARANCINE',32,60,6,'#9a2a1a','900')},
 cno:g=>{g.save();g.translate(32,34);g.rotate(-.35);g.fillStyle='#8a4a14';g.beginPath();g.ellipse(0,0,24,9,0,0,7);g.fill();g.fillStyle='#c8802a';g.beginPath();g.ellipse(0,-2,23,7,0,0,7);g.fill();g.fillStyle='#a86418';for(let i=0;i<20;i++)g.fillRect(-20+rnd()*40|0,-6+rnd()*8|0,2,1);
   g.fillStyle='#fff8ea';for(const s of[-1,1]){g.beginPath();g.ellipse(s*24,0,6,8,0,0,7);g.fill()}g.fillStyle='#f07a10';g.fillRect(-28,-3,4,3);g.fillStyle='#3a9a3a';g.fillRect(25,-2,4,3);g.fillStyle='#3a2010';for(let i=0;i<6;i++)g.fillRect(-27+rnd()*6|0,-4+rnd()*8|0,1,1);g.restore();g.fillStyle='#fff';g.fillRect(6,52,52,2)},
 gra:g=>{g.fillStyle='#cfe8f0';g.beginPath();g.moveTo(16,24);g.lineTo(48,24);g.lineTo(44,58);g.lineTo(20,58);g.fill();g.fillStyle='#f8f0a8';g.beginPath();g.moveTo(17,30);g.lineTo(47,30);g.lineTo(44,56);g.lineTo(20,56);g.fill();g.beginPath();g.ellipse(32,26,16,8,0,Math.PI,0);g.fill();g.fillStyle='#fffde0';for(let i=0;i<20;i++)g.fillRect(18+rnd()*28|0,22+rnd()*30|0,2,2);
   g.fillStyle='#d89a48';g.beginPath();g.arc(52,44,10,0,7);g.fill();g.beginPath();g.arc(52,34,5,0,7);g.fill();g.fillStyle='#3a9a3a';g.fillRect(28,14,8,4)},
 dg:(g,f)=>{g.fillStyle='#c8945a';g.beginPath();g.ellipse(30,40,18,9,0,0,7);g.fill();g.fillStyle='#f2e8d8';g.beginPath();g.ellipse(34,45,12,5,0,0,7);g.fill();for(const x of[18,24,38,44]){g.fillStyle=x>30?'#f2e8d8':'#c8945a';g.fillRect(x-2,44,4,14)}
   g.fillStyle='#c8945a';g.beginPath();g.arc(50,30,9,0,7);g.fill();g.fillStyle='#f2e8d8';g.beginPath();g.ellipse(57,33,5,4,0,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(61,32,2,0,7);g.fill();g.fillRect(50,27,2,2);g.fillStyle='#5a3a1a';g.beginPath();g.ellipse(45,30,3,7,.3,0,7);g.fill();
   g.strokeStyle='#c8945a';g.lineWidth=3;g.beginPath();g.moveTo(12,38);g.quadraticCurveTo(4,28,8,18+f*4);g.stroke();g.fillStyle='#ff6a8a';g.fillRect(58,36,3,3);g.fillStyle='#ff3a6a';txt(g,'♥',44,12,10,'#ff3a6a','900')},
 pl:g=>{g.fillStyle='#ff9a2a';for(let i=0;i<9;i++){g.beginPath();g.arc(20+rnd()*24,20+rnd()*24,3,0,7);g.fill()}}});
Object.assign(SP,{mf:mk('mf',2),pc:mk('pc',2),mt:mk('mt',2),tf:mk('tf'),ar:mk('ar',3),art:mk('art'),cno:mk('cno'),gra:mk('gra'),dg:mk('dg',2),pl:mk('pl')});
Object.assign(BEH,{mf:'i',pc:'w',mt:'v'});
Object.assign(ST,{mf:{hp:4,sp:1.6,dmg:8,z:0,hs:1,ws:.62},pc:{hp:2,sp:2.4,dmg:4,z:0,hs:.95,ws:.6},mt:{hp:2,sp:3.4,dmg:14,z:0,hs:.85,ws:.95}});
CITIES.pa={id:'pa',name:'Palermo',ht:{T:4.2,X:4.2,F:1,n:4,f:4},full:'TXFnf',mdl:{T:'teatro',X:'teatro',F:'pretoria',n:'pnuova',f:'pfelice'},colCol:0xe2cfa6,day:true,fog:[240,222,192],fogD:30,sunA:2.4,sunE:.72,sunC:0xffe4b0,luce:{ombra:[.64,.6,.72],sole:[1.2,1.06,.84]},balconi:3,fogC:0xf0dcbc,fogN:12,fogF:52,bgC:0x9cc8ec,sunI:3.3,hemiI:1.55,
  covSun:(x,y)=>.3,wh:{a:3,b:3,c:3,d:3,T:4.2,X:4.2,F:1,n:4,f:4},facades:'abcd',hazard:'traffico',noBalu:true,
  lanes:[{y:13.5,dir:1},{y:14.5,dir:-1}],carTypes:['ape','panda','suv','ape','taxi','panda','ape'],laneMid:14,laneSafe:[12.45,15.55],rageAll:true,trafficKill:'Il traffico di Palermo ha fatto giustizia',ammoN:30,drop:.4,
  build(){const m=blank(),rect=rectOn(m);
    rect(10,1,21,5,'T');m[5][15]='X';m[5][16]='X';                                  // Teatro Massimo
    rect(8,6,23,10,'q');rect(24,3,29,9,'q');                                         // Piazza Verdi and the Vucciria market
    rect(15,11,16,11,'.');                                                           // Via Maqueda, north
    rect(1,12,30,12,'.');rect(1,13,30,14,'=');rect(1,15,30,15,'.');                  // Corso Vittorio Emanuele
    for(const [x,y]of[[14,11],[17,11],[14,16],[17,16]])m[y][x]='.';                  // the Quattro Canti: four chamfered corners
    rect(15,16,16,26,'.');                                                           // Via Maqueda, south
    rect(17,18,17,21,'.');rect(18,17,25,23,'q');for(let y=17;y<=23;y++)for(let x=18;x<=25;x++)if(paFont(x,y))m[y][x]='F';   // Piazza Pretoria and its fountain
    rect(3,18,11,24,'q');rect(12,20,14,20,'.');rect(6,16,6,17,'.');rect(3,25,14,25,'.');   // Ballarò
    rect(3,3,3,11,'.');rect(4,5,9,5,'.');rect(4,8,7,8,'.');rect(9,5,9,5,'.');      // the Capo's vicoli
    rect(27,10,27,11,'.');                                                           // from the Vucciria down to the Corso
    rect(27,16,27,25,'.');rect(26,20,26,20,'.');rect(17,25,26,25,'.');               // the Kalsa
    for(let y=12;y<=15;y++){m[y][0]='n';m[y][stato.MW-1]='f'}                              // Porta Nuova and Porta Felice
    stato.seed=4242;for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if(m[y][x]==='#'){const r=rnd();m[y][x]=r<.3?'a':r<.55?'b':r<.8?'c':'d'}return m},
  signs:[[16,10,['TEATRO','MASSIMO']],[14,10,['VIA','MAQUEDA']],[8,11,['CORSO','V. EMANUELE']],[18,16,['QUATTRO','CANTI']],[24,16,['PIAZZA','PRETORIA']],[7,17,['MERCATO','BALLARÒ']],[30,4,['VUCCIRIA','']],[2,4,['IL CAPO','']],[28,26,['LA KALSA','']]],
  graf:[[12,11,['ADDIOPIZZO','']],[20,11,['ARANCINA','È FEMMINA']],[2,16,['PIZZO?','NO GRAZIE']],[13,19,['ROSANERO','PER SEMPRE']],[28,12,['SANTA ROSALIA','PENSACI TU']],[20,26,['TALÌA','CHI SUCCIRI']],[4,26,['CAMURRIA','']]],
  tex(){stato.seed=77;const F=b=>[stato.paFacade(b,'putia'),stato.paFacade(b,'portone'),stato.paFacade(b,'shut')];
    return{WT:{a:F('#e0b468'),b:F('#d89a5a'),c:F('#ecd08a'),d:F('#c88a6a'),T:[stato.paFacade('#e2cfa6','portone')],X:[stato.paFacade('#e2cfa6','portone'),stato.paFacade('#e2cfa6','portone')],F:[stato.paFacade('#e2cfa6','portone')],n:[paGate(0)],f:[paGate(1)]},ARCH:[stato.paFacade('#e0b468','shut'),stato.paFacade('#d89a5a','shut')],SHOPS:[0,1,2,3,4,5].map(paShop),
      plaque:l=>texOf(64,128,g=>{g.drawImage(stato.paFacade_('#ecd08a','portone').c,0,0,64,128);g.fillStyle='#f4f0e6';g.fillRect(6,68,52,22);g.strokeStyle='#5a3a1a';g.lineWidth=1.5;g.strokeRect(7.5,69.5,49,19);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?74+i*9:79,s.length>9?6:8,'#1a1a1a'))}),
      graffiti:l=>texOf(64,128,g=>{g.drawImage(stato.paFacade_('#d89a5a','shut').c,0,0,64,128);g.save();g.translate(32,98);g.rotate(-.1);l.forEach((s,i)=>{if(!s)return;const z=s.length>8?6.5:10;txt(g,s,0,i*11-4,z,'#111','900');txt(g,s,-1,i*11-5,z,i?'#ffcc1a':'#f08ab0','900')});g.restore()})}},
  arch:(x,y)=>stato.ARCH[hsh(x,y)%2],floors:[PBAL,PMKT,PPIAZ,PASPH,WATER],outFloor:0,vault:VAULT,sky:PSKY,noShop:'TXFnf',
  start:{x:7.5,y:23.5,a:-Math.PI/2},menu:{x:16,y:18.5,a:-Math.PI/2},exit:{x:16,y:6.2,label:'Teatro Massimo'},
  foes:[['mf',12,8],['mf',19,8],['mf',27,5],['mf',19,22],['mf',24,18],['mf',9,19],['mf',4,23],['mf',3,6],['mf',27,21],
    ['pc',6,5],['pc',13,9],['pc',26,7],['pc',10,22],['pc',16,19],['pc',20,23],['pc',27,17],['pc',6,24],
    ['mt',1,12],['mt',29,15],['mt',15,16],['mt',9,9],['mt',29,12],['mt',1,15]],
  moto:[[1.5,12.5,13.3,12.5],[29.5,15.5,18.7,15.5],[15.5,16.7,15.5,25.5],[9.5,9.55,22.5,9.55],[29.5,12.5,18.7,12.5],[1.5,15.5,13.3,15.5]],
  pick:[['h',3,10],['r',13,6],['e',28,8],['h',22,10],['r',8,21],['h',16,23],['e',23,22],['h',27,14],['r',5,12],['h',11,25],
    ['a',5,5],['a',9,8],['a',18,8],['a',26,4],['a',29,9],['a',16,11],['a',7,19],['a',4,21],['a',18,19],['a',23,17],['a',27,25],['a',20,25],['a',4,25]],
  npcs:[],
  obs(ob){for(const [x,y]of[[8.6,6.6],[23.4,6.6],[8.6,8.4],[23.4,8.4],[18.4,17.4],[25.6,17.4],[18.4,22.6],[25.6,22.6]])ob('pa',x,y,.18,3.4,2.6);
    for(const [x,y]of[[11.5,7.2],[20.5,7.2]])ob('ki',x,y,.55,2.2,1.4);
    for(const [x,y,r]of[[25,4.2,0],[28.4,6,1.57],[25.4,8,0],[4.4,19,1.57],[8,18.6,0],[10.6,21.5,1.57],[5,22.2,0],[8.6,24.3,0]])ob('st',x,y,.5,1.3,1.4,0),obs[obs.length-1].rot=r;
    for(const [x,y]of[[20.2,10.5],[11.8,10.5]])ob('tv',x,y,.35,.8,1);
    for(const [x,y]of[[3.5,7],[6,5.5],[27.5,10.5],[27.5,19],[6.5,16.6],[13,20.5],[22,25.5]])ob('ln',x,y,0,.7,1,1.25);
    for(const [x,y]of[[11.6,18.4],[3.4,24.5],[29.6,3.4],[8.4,10.6],[25.6,23.6]])ob('mz',x,y,.28,.6,.9);
    for(const [x,y]of[[5,12.12],[11,12.12],[21,12.12],[27,12.12],[5,15.88],[11,15.88],[21,15.88],[27,15.88]])ob('L',x,y,.12,1.8,.45);
    for(const [x,y]of[[14.25,11.25],[14.62,11.0],[14.0,11.62],[17.7,11.3],[17.45,11.12],[17.9,11.55],[14.3,16.7],[14.12,16.45],[14.55,16.9],[17.7,16.7],[17.9,16.45],[17.45,16.9]])ob('_qc',x,y,.26,1,1);
    for(const [x,y]of CITIES.pa.apes)ob('_ap',x,y,.5,1,1)},
  apes:[[22,23.2,0],[10.4,23.6,0]],
  lights:[],shot:'ar',bolt:'pl',hpS:'cno',amS:'art',icon:'mf',band:['#f08ab0','#141414','#f08ab0'],noCorpse:'',
  mus:{bpm:138,bass:[50,50,45,45,43,43,45,45],arp:[[62,65,69,74],[62,65,69,74],[61,64,69,73],[61,64,69,73],[62,67,70,74],[62,67,70,74],[61,64,69,73],[57,61,64,69]]},
  mini(mg,s){mg.fillStyle='#e8e2d6';for(let y=17;y<=23;y++)for(let x=18;x<=25;x++)if(paFont(x,y))mg.fillRect(x*s,y*s,s,s);mg.fillStyle='#e2cfa6';mg.fillRect(10*s,1*s,12*s,5*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#6a4a2a';mg.fillRect(15*s-1,5*s-1,2*s+2,s+2);
    mg.fillStyle='#ffffff';for(const c of stato.CARS)if(c.on)mg.fillRect(c.x*s-2,c.y*s-1,4,2);mg.fillStyle='#f0a060';for(const d of stato.PADOG)mg.fillRect(d.x*s-1,d.y*s-1,3,3)},
  legend:[['mf','Mafioso con la lupara'],['pc','Picciotto del pizzo'],['mt','Motorino sul marciapiede'],['tf','Traffico caotico'],['dg','Cane randagio da adottare'],['ar','Arancina, il tuo colpo'],['cno','Cannolo, salute'],['gra','Granita, salute']],
  kill:{mf:['Mafioso abbattuto: il pizzo è scaduto','«Baciamo le mani»... ma stavolta no','Il boss è andato a dormire con i pesci','Pentito? No, abbattuto'],pc:['Picciotto fermato: la busta era vuota','Niente pizzo oggi, picciotto','Il picciotto è tornato a fare il garzone'],mt:['Motorino fermato: tre ragazzini, zero caschi','Il marciapiede torna ai pedoni','Motorino rottamato: i ragazzini scappano a piedi']},
  hit:{ape:"Investito da un'Ape carica di limoni: «Limuni! Limuni frischi!»",panda:'Investito da una Panda: frecce? Mai viste',suv:'Investito da un SUV in tripla fila davanti al bar',taxi:'Investito da un taxi: il semaforo era solo un consiglio'},
  honkTxt:['«Talìa a strada, babbu!»','«Ma unni vai? Spostati!»','«Ccà a precedenza è di cu suona prima!»','«Amunì, camina, ca fa caudu!»','«U semaforo? È solo n\'opinione!»'],
  brag:['Lei non sa chi sono io','Il pizzo è una tassa, solo che noi siamo puntuali','La mafia non esiste. E se esiste, non sono io','Io non ho visto niente e non ho sentito niente','Baciamo le mani','Ti faccio un\'offerta che non puoi rifiutare','Gli appalti? Già assegnati, dal novantadue','Mio cugino è assessore, mio cognato è giudice','Il ponte sullo Stretto lo facciamo noi, col cemento nostro','Lo Stato? Lo Stato siamo noi','Le femmine a casa, a fare i cannoli','Arancino? Si dice arancina, cretino!','Omertà, picciotto. Muto devi stare','Qua si paga pure l\'aria che respiri','Ti mando i picciotti, poi ne parliamo','Al Nord sono polentoni, ma pagano bene'],
  pline:['Cumpà, chi talìi?','Amunì, u pizzu si paga','U zu Totò ti saluta','Ccà si paga, cumpà','Oh, picciotto, unni vai?'],
  mline:['Talìa! Levati r\'avanti!','Minchia, spostati!','U marciapiedi è nostro!','Amunì, ca semu tri!','Cumpà, chi fa, camini?'],
  motoHit:['Investito da un motorino sul marciapiede: tre ragazzini, zero caschi','Un motorino ti ha preso in pieno: «Scusa, cumpà!» (e non si è fermato)','Travolto da un motorino: a Palermo il marciapiede è una corsia in più'],
  furti:["U pizzu, cumpà! Dammi l'arancine!","È 'na tassa di quartiere, cumpà","Pi' la festa d'a santuzza, offri!",'Paga e stai sereno'],
  steal:n=>{const q=n?frase(CITIES.pa.furti):CITIES.pa.furti[0];talk(q,'pc');return n?`«${q}» Ti ha fregato ${n} arancine`:`«${q}» Non avevi niente, ti ha dato un buffetto`},
  col:{mdl:'cane',keep:/^(tail|head|leg_)/,sc:.5,lab:'Cani',emo:'🐕',one:'Cane randagio',many:'cani randagi',pts:[[3,4],[28,3],[21,9],[6,17],[11,23],[24,23],[27,17]],
    names:['Totò','Rosalia','Peppino','Briciola','Turi','Caramella','Sasà'],
    got:n=>n?`Hai adottato ${CITIES.pa.col.names[6-n]}! Ti segue scodinzolando. Ne mancano ${n}`:'',lines:['Bau! (vuol dire grazie)','Scodinzola come un pazzo','Ha già fame: arancina?','Da oggi dorme ai piedi del letto','Non morde, è solo affettuoso'],live:null},
  txt:{tag:'Arancine, cannoli e traffico caotico',blurb:"Mafiosi con la lupara, picciotti che ti chiedono il pizzo, motorini con tre ragazzini e zero caschi che sfrecciano sui marciapiedi, e un traffico che non rispetta niente. Adotta i 7 cani randagi: ti seguiranno scodinzolando fino al Teatro Massimo.",
    go:'Amunì!',coverS:'Al coperto',coverT:'Al riparo',ammo:'Arancine',noAmmo:'Arancine finite! Cerca una guantiera',ammoPick:'Guantiera di arancine +30',hpPick:'Cannolo! +30 salute',hpPickK:{h:'Cannolo con la ricotta! +30 salute',r:'Granita al limone con la brioscia! +30 salute',e:'Granita ai gelsi! +30 salute'},
    obj:n=>`Adotta ancora ${n} cani randagi per entrare al Teatro Massimo`,open:'Il Teatro Massimo è aperto: sali la scalinata con i tuoi cani',opened:'Tutti e 7 i cani adottati! Il Teatro Massimo vi aspetta',all:'Tutti i nemici eliminati!',
    winT:'Palermo è salva',win:(tm,k,t)=>`Sei entrato al Teatro Massimo in ${tm} con i tuoi 7 cani, e ${k} nemici eliminati su ${t}.${k===t?' Palermo libera dal pizzo: arancine offerte a tutti, e ai cani pure.':' Qualche picciotto gira ancora, ma il pizzo ormai non lo paga più nessuno.'}`,
    lose:(tm,k,t)=>`Ti hanno fermato dopo ${tm}, con ${k} nemici eliminati su ${t}. Ricorda: i motorini corrono dritti sui marciapiedi, schivali di lato; e attraversa il Corso solo quando non arriva nessuno (cioè mai).`}};
stato.PADOG=[];
}

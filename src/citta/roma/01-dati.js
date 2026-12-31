import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, softCloud, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, blank, rectOn, BALU, WATER, CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {hsh} from '../../motore/03b-carica-mappa.js';

let SAMPI, RTRAV, RPIAZ, RASPH, RSKY;
// ================= Roma: textures, sprites and the city =================
function rmFacade(base,lower){const t=stato.rmFacade_(base,lower);t.lay='na';return t}

function rmFacade_(base,lower){return texOf(64,128,g=>{g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,900,['#0002','#fff2','#0001']);
  for(let i=0;i<7;i++){g.fillStyle=rnd()<.55?'#00000010':'#ffffff16';g.beginPath();g.ellipse(rnd()*64,rnd()*62,5+rnd()*12,4+rnd()*9,rnd()*3,0,7);g.fill()}   // washed, sun-bleached plaster
  g.fillStyle='#efe2c6';g.fillRect(0,0,64,5);g.fillStyle='#0003';g.fillRect(0,5,64,2);for(let x=1;x<64;x+=4){g.fillStyle='#d8c6a2';g.fillRect(x,5,2,3)}
  g.fillStyle='#e6d8b8';g.fillRect(0,35,64,2);g.fillStyle='#0002';g.fillRect(0,37,64,1);
  for(const y of[11,40])for(const x of[8,40]){g.fillStyle='#ecdfc2';g.fillRect(x-3,y-4,22,27);g.fillStyle='#d6c49e';g.fillRect(x-5,y-6,26,3);g.fillStyle='#0002';g.fillRect(x-5,y-3,26,1);
    if(rnd()<.45){g.fillStyle='#4a7040';g.fillRect(x,y,16,20);g.fillStyle='#365a30';for(let i=y+1;i<y+20;i+=2)g.fillRect(x,i,16,1);g.fillStyle='#22381e';g.fillRect(x+7.5,y,1,20)}
    else{g.fillStyle='#1c181a';g.fillRect(x,y,16,20);g.fillStyle='#7a9cb4';g.beginPath();g.moveTo(x+1,y+9);g.lineTo(x+8,y+1);g.lineTo(x+11,y+1);g.lineTo(x+1,y+12);g.fill();g.fillStyle='#f0e6d2';g.fillRect(x+7,y,2,20);g.fillRect(x,y+9,16,1);
      if(rnd()<.3){g.fillStyle='#ffd890';g.fillRect(x+1,y+11,6,8);g.fillRect(x+9,y+11,6,8)}
      g.fillStyle='#4a7040';g.fillRect(x-7,y,5,20);g.fillRect(x+18,y,5,20);g.fillStyle='#365a30';for(let i=y+1;i<y+20;i+=2){g.fillRect(x-7,i,5,1);g.fillRect(x+18,i,5,1)}}
    g.fillStyle='#ecdfc2';g.fillRect(x-4,y+20,24,3);g.fillStyle='#0003';g.fillRect(x-4,y+23,24,1);
    if(rnd()<.45)for(let px=x-2;px<x+17;px+=6){g.fillStyle='#a8562a';g.fillRect(px,y+17,4,3);g.fillStyle=rnd()<.6?'#d82a3a':'#f080a0';g.fillRect(px,y+14,4,3);g.fillStyle='#2a7a2a';g.fillRect(px+1,y+13,2,2)}}
  if(rnd()<.35){const x0=rnd()<.5?0:44;for(let i=0;i<260;i++){const yy=rnd()*rnd()*120,xx=x0+rnd()*20+Math.sin(yy*.1)*3;g.fillStyle=['#2e5a24','#3f7a2e','#24481c','#4f8a36'][(rnd()*4)|0];g.fillRect(xx|0,yy|0,2,2)}}   // ivy
  if(rnd()<.6){const px=rnd()<.5?2:61;g.fillStyle='#8a6a4a';g.fillRect(px,6,2,116);g.fillStyle='#6a4a2a';for(let yy=14;yy<120;yy+=18)g.fillRect(px-1,yy,4,2)}
  if(rnd()<.25){g.fillStyle='#e8e2d6';g.beginPath();g.arc(32,27,4,0,7);g.fill();g.fillStyle='#444';g.fillRect(30,30,4,3)}   // satellite dish
  g.fillStyle='#0003';g.fillRect(0,62,64,2);g.fillStyle=hex(base,-30);g.fillRect(0,64,64,64);for(let yy=72;yy<122;yy+=9){g.fillStyle='#0002';g.fillRect(0,yy,64,1)}speck(g,0,64,64,64,300,['#0003','#fff1']);
  g.fillStyle='#d8caa8';g.fillRect(0,64,64,3);
  if(lower==='bottega'){g.fillStyle='#efe2c6';g.fillRect(9,77,46,51);g.fillStyle='#2a1a12';g.fillRect(12,80,40,48);const gr=g.createLinearGradient(0,82,0,128);gr.addColorStop(0,'#ffd88a');gr.addColorStop(1,'#b06a32');g.fillStyle=gr;g.fillRect(14,82,36,46);
    for(let i=0;i<6;i++){g.fillStyle=i%2?'#f4f0e8':'#c8202a';g.fillRect(14+i*6,82,6,6)}g.fillStyle='#6a3a20';g.fillRect(16,110,32,3);g.fillRect(18,113,2,15);g.fillRect(44,113,2,15);
    for(const x of[22,32,40]){g.fillStyle='#f4f4f4';g.beginPath();g.ellipse(x,109,3,1.2,0,0,7);g.fill()}g.fillStyle='#e8a020';g.fillRect(24,106,2,3);
    g.fillStyle='#1a1a1a';g.fillRect(52,96,9,14);txt(g,'MENU',56.5,99,3,'#fff');for(let i=0;i<4;i++){g.fillStyle='#ddd';g.fillRect(53,102+i*2,7,1)}
    g.fillStyle='#7a1a1a';g.fillRect(8,70,48,7);txt(g,['TRATTORIA','OSTERIA','DA ROMOLO','ER CARBONARO','SORA LELLA'][(rnd()*5)|0],32,73.5,5,'#ffe9b0','900')}
  else if(lower==='portone'){g.fillStyle='#efe2c6';g.fillRect(14,80,36,48);g.beginPath();g.arc(32,90,18,Math.PI,0);g.fill();g.fillStyle='#4a2c18';g.fillRect(18,90,28,38);g.beginPath();g.arc(32,90,14,Math.PI,0);g.fill();
    g.fillStyle='#3a2210';g.fillRect(31,80,2,48);for(const yy of[96,110]){g.fillStyle='#5a3a22';g.fillRect(20,yy,10,10);g.fillRect(34,yy,10,10)}g.fillStyle='#c9a24a';g.fillRect(28,108,2,3);g.fillRect(34,108,2,3);
    g.fillStyle='#c0b8a8';g.fillRect(50,100,6,10);for(let i=0;i<4;i++){g.fillStyle='#222';g.fillRect(51,101+i*2.3,4,1.4)}}
  else{g.fillStyle='#64666c';g.fillRect(8,78,48,50);g.fillStyle='#50525a';for(let yy=80;yy<128;yy+=3)g.fillRect(8,yy,48,1);
    if(rnd()<.7){g.save();g.translate(32,102);g.rotate(-.1+rnd()*.1);const w=['DAJE','AHÓ','ROMA','ASR','SPQR','A.S.ROMA','LAZIO'][(rnd()*7)|0];txt(g,w,0,0,w.length>5?7:10,'#111','900');txt(g,w,-1,-1,w.length>5?7:10,['#ffcc1a','#c8102e','#3ad6ff','#7ad040'][(rnd()*4)|0],'900');g.restore()}}
  g.fillStyle='#55504a';g.fillRect(0,122,64,6)})}

function rmArch(base){const t=texOf(64,128,g=>{const f=stato.rmFacade_(base,'shut');g.drawImage(f.c,0,0,f.w,f.h);g.clearRect(0,64,64,64);
  g.fillStyle=hex(base,-14);g.fillRect(0,64,64,64);g.fillStyle='#ecdfc2';g.fillRect(0,64,64,4);g.fillRect(0,122,9,6);g.fillRect(55,122,9,6);
  g.fillStyle='#dccca8';g.beginPath();g.arc(32,94,26,Math.PI,0);g.lineTo(58,128);g.lineTo(6,128);g.fill();
  g.globalCompositeOperation='destination-out';g.beginPath();g.arc(32,94,22,Math.PI,0);g.lineTo(54,128);g.lineTo(10,128);g.fill();g.globalCompositeOperation='source-over';
  g.fillStyle='#c8b890';g.fillRect(30,66,4,7)});t.lay='na';return t}

function rmShop(kind){return texOf(64,64,g=>{g.fillStyle='#e0d0b0';g.fillRect(0,0,64,64);speck(g,0,0,64,64,200,['#0002','#fff2']);g.fillStyle='#161414';g.fillRect(4,8,56,56);
  if(kind===0){g.fillStyle='#8a1a1a';g.fillRect(4,8,56,9);txt(g,'SUPPLÌ',32,13,7,'#ffe08a','900');g.fillStyle='#f4e8d0';g.fillRect(8,20,48,38);for(let i=0;i<9;i++){const x=14+(i%3)*14,y=28+(i/3|0)*10;g.fillStyle='#8a4a14';g.beginPath();g.ellipse(x,y,6,4,0,0,7);g.fill();g.fillStyle='#d8822a';g.beginPath();g.ellipse(x-1,y-1,5,3,0,0,7);g.fill()}txt(g,'€ 2',50,54,5,'#8a1a1a','900')}
  else if(kind===1){g.fillStyle='#2a5a2a';g.fillRect(4,8,56,9);txt(g,'TRATTORIA',32,13,6,'#fff','900');for(let y=20;y<58;y+=6)for(let x=8;x<56;x+=6){g.fillStyle=((x+y)/6|0)%2?'#c8202a':'#f4f0e8';g.fillRect(x,y,6,6)}g.fillStyle='#f4f4f4';g.beginPath();g.ellipse(32,40,12,6,0,0,7);g.fill();g.fillStyle='#f0d070';g.beginPath();g.ellipse(32,39,8,4,0,0,7);g.fill()}
  else if(kind===2){txt(g,'GELATO',32,13,7,'#ffb0d0','900');const cs=['#f8e0a8','#ff9ac0','#8a4a2a','#a8e070','#fff4e8','#f0d040'];for(let i=0;i<6;i++){g.fillStyle='#ccc';g.fillRect(8+i*8,40,7,16);g.fillStyle=cs[i];g.beginPath();g.ellipse(11.5+i*8,40,4,4,0,Math.PI,0);g.fill();g.fillRect(8+i*8,40,7,6)}}
  else if(kind===3){g.fillStyle='#1a2a6a';g.fillRect(4,8,56,9);txt(g,'TABACCHI',32,13,6,'#fff','900');g.fillStyle='#f4f0e8';g.fillRect(8,20,48,38);g.fillStyle='#1a2a6a';g.fillRect(26,22,12,14);txt(g,'T',32,29,11,'#fff','900');g.fillStyle='#e8e0c8';g.fillRect(10,40,44,14);txt(g,'BIGLIETTI',32,44,5,'#c8102e','900');txt(g,'ESAURITI',32,50,5,'#c8102e','900')}
  else if(kind===4){g.fillStyle='#c8a020';g.fillRect(4,8,56,9);txt(g,'SOUVENIR',32,13,6,'#5a0f1a','900');g.fillStyle='#f0e8d8';g.fillRect(8,20,48,38);for(const x of[18,32,46]){g.fillStyle='#d8d0c0';g.beginPath();g.arc(x,34,6,Math.PI,0);g.fill();g.fillStyle='#c8102e';g.fillRect(x-1,24,2,5)}txt(g,'SPQR',32,48,8,'#8a1a1a','900')}
  else{g.fillStyle='#6a4a2a';g.fillRect(4,8,56,9);txt(g,'FORNO',32,13,7,'#ffe9b0','900');g.fillStyle='#f4ead0';g.fillRect(8,20,48,38);for(const [x,y]of[[20,30],[42,30],[30,46]]){g.fillStyle='#e8c070';g.fillRect(x-9,y-5,18,10);g.fillStyle='#c8902a';for(let i=0;i<6;i++)g.fillRect(x-8+rnd()*16|0,y-4+rnd()*8|0,2,2)}g.fillStyle='#c8202a';g.fillRect(44,44,8,8)}})}

export function rmTunnel(){return texOf(64,128,g=>{const f=stato.rmFacade_('#c8643a','shut');g.drawImage(f.c,0,0,f.w,f.h);g.fillStyle='#8a7e6a';g.fillRect(0,64,64,64);for(let y=66;y<128;y+=7)for(let x=-8;x<64;x+=16){g.fillStyle=hex('#b0a088',(rnd()*20-10)|0);g.fillRect(x+((y/7|0)%2)*8,y,15,6)}
  g.fillStyle='#d8caa8';g.beginPath();g.arc(32,100,30,Math.PI,0);g.lineTo(62,128);g.lineTo(2,128);g.fill();const gr=g.createLinearGradient(0,74,0,128);gr.addColorStop(0,'#050404');gr.addColorStop(1,'#1a1612');g.fillStyle=gr;g.beginPath();g.arc(32,100,26,Math.PI,0);g.lineTo(58,128);g.lineTo(6,128);g.fill();
  for(const x of[14,32,50]){g.fillStyle='#ffd070';g.fillRect(x-2,80,4,2)}g.fillStyle='#1a3a8a';g.fillRect(14,66,36,8);txt(g,'GALLERIA',32,70,5,'#fff','900')})}

// the Colosseo's footprint: an ellipse of cells around (21.5,22.5)
export const rmColo=(x,y)=>((x+.5-stato.C.colo[0])/5.3)**2+((y+.5-stato.C.colo[1])/4.4)**2<=1;

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.rmFacade=rmFacade;
stato.rmFacade_=rmFacade_;
}

// run once, in the order listed in main.js
export function avvia(){
SAMPI=texOf(64,64,g=>{g.fillStyle='#1e1c1c';g.fillRect(0,0,64,64);for(let r=0;r<9;r++)for(let k=-1;k<10;k++){const y=r*7.2,x=k*7.2+(r%2?3.6:0)+Math.sin(r*.7)*1.5;g.fillStyle=hex('#5c5654',(rnd()*34-17)|0);g.fillRect(x+.6,y+.6,6.2,6.2);g.fillStyle='#ffffff10';g.fillRect(x+1,y+1,3,2)}speck(g,0,0,64,64,300,['#0003','#fff1'])});
RTRAV=texOf(64,64,g=>{g.fillStyle='#8a7e6a';g.fillRect(0,0,64,64);for(let y=0;y<2;y++)for(let x=0;x<2;x++){g.fillStyle=hex('#d8ccb0',(rnd()*20-10)|0);g.fillRect(x*32+1,y*32+1,30,30);for(let i=0;i<40;i++){g.fillStyle='#0000001a';g.fillRect(x*32+2+rnd()*27|0,y*32+2+rnd()*27|0,2+rnd()*4|0,1)}}speck(g,0,0,64,64,300,['#0002','#fff2'])});
RPIAZ=texOf(64,64,g=>{g.fillStyle='#3a3430';g.fillRect(0,0,64,64);for(let y=0;y<4;y++)for(let x=0;x<3;x++){g.fillStyle=hex('#9c8e76',(rnd()*28-14)|0);g.fillRect(x*22+(y%2)*11-5,y*16+1,20,14)}g.strokeStyle='#3a342e';g.lineWidth=.6;g.beginPath();g.moveTo(6,10);g.lineTo(14,18);g.lineTo(12,26);g.stroke();for(let i=0;i<30;i++){g.fillStyle='#5a7a2a';g.fillRect(rnd()*64|0,(rnd()*4|0)*16,1,1)}speck(g,0,0,64,64,400,['#0002','#fff1'])});
RASPH=texOf(64,64,g=>{g.fillStyle='#3c3a3c';g.fillRect(0,0,64,64);speck(g,0,0,64,64,1100,['#4e4c50','#2a282c','#58565a','#343236']);g.strokeStyle='#26242a';g.lineWidth=.8;g.beginPath();g.moveTo(4,40);g.lineTo(18,36);g.lineTo(26,44);g.lineTo(40,41);g.stroke();g.fillStyle='#2a282c';g.fillRect(44,12,12,8);g.fillStyle='#4a484c';g.fillRect(45,13,10,6)});
RSKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4a86c8');gr.addColorStop(.5,'#9cc4e4');gr.addColorStop(.85,'#f4d8a8');gr.addColorStop(1,'#f0c088');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const sx=2.2/6.2832*w;const sg=g.createRadialGradient(sx,62,2,sx,62,90);sg.addColorStop(0,'rgba(255,240,200,.95)');sg.addColorStop(.3,'rgba(255,220,160,.45)');sg.addColorStop(1,'rgba(255,210,150,0)');g.fillStyle=sg;g.fillRect(sx-90,0,180,128);
  for(let i=0;i<10;i++){g.fillStyle=`rgba(255,250,240,${.15+rnd()*.2})`;softCloud(g,rnd()*w,16+rnd()*40,50+rnd()*80,6+rnd()*8)}
  const hz=h-8,sil='#b89a80',sil2='#a88a74';g.fillStyle=sil;for(let x=0;x<w;x+=7+(rnd()*9|0)){const hh=4+rnd()*10;g.fillRect(x,hz-hh,9,hh+8)}
  const pine=(x,s)=>{g.fillStyle='#6a5a48';g.fillRect(x-1,hz-16*s,2,16*s);g.fillStyle='#5a6a3a';g.beginPath();g.ellipse(x,hz-17*s,10*s,3.5*s,0,0,7);g.fill();g.beginPath();g.ellipse(x-5*s,hz-15*s,6*s,2.5*s,0,0,7);g.fill();g.beginPath();g.ellipse(x+6*s,hz-15.5*s,6*s,2.5*s,0,0,7);g.fill()};
  const dome=(x,r,lan)=>{g.fillStyle=sil2;g.fillRect(x-r-2,hz-r*1.2,2*r+4,r*1.2+8);g.beginPath();g.ellipse(x,hz-r*1.2,r,r*1.05,0,Math.PI,0);g.fill();if(lan){g.fillRect(x-2,hz-r*2.4,4,r*.4);g.beginPath();g.arc(x,hz-r*2.4,2.5,Math.PI,0);g.fill();g.fillRect(x-.5,hz-r*2.4-6,1,4)}};
  dome(210,16,1);g.fillRect(186,hz-14,48,14);                                     // San Pietro
  g.fillStyle=sil2;g.fillRect(420,hz-20,70,20);for(let x=424;x<488;x+=4)g.fillRect(x,hz-26,2,6);g.fillRect(418,hz-28,74,3);g.fillRect(430,hz-34,6,6);g.fillRect(474,hz-34,6,6);   // il Vittoriano, the typewriter
  dome(600,7,1);dome(760,9,1);dome(905,6,1);
  for(const [x,hh]of[[320,26],[680,22],[850,24]]){g.fillStyle=sil2;g.fillRect(x,hz-hh,5,hh);g.beginPath();g.moveTo(x-1,hz-hh);g.lineTo(x+2.5,hz-hh-6);g.lineTo(x+6,hz-hh);g.fill()}   // bell towers
  for(const [x,s]of[[60,1.1],[110,.9],[150,1.2],[290,1],[370,1.15],[540,.95],[640,1.2],[720,.9],[810,1.1],[960,1],[1000,.85]])pine(x,s);
  g.fillStyle='#c0a890';g.fillRect(0,hz,w,8)});
Object.assign(DRAW,{
 cg:(g,f)=>{g.fillStyle='#2a2018';g.fillRect(14+f,44,6,14);g.fillRect(24-f,46,6,12);g.fillRect(38+f,46,6,12);g.fillRect(48-f,44,6,14);g.fillStyle='#4a3a2c';g.beginPath();g.ellipse(32,36,22,13,0,0,7);g.fill();
   g.fillStyle='#1a1410';for(let i=0;i<9;i++){g.beginPath();g.moveTo(16+i*4,26);g.lineTo(18+i*4,18-(i%2)*3);g.lineTo(20+i*4,26);g.fill()}g.fillStyle='#4a3a2c';g.beginPath();g.ellipse(52,38,9,8,.3,0,7);g.fill();
   g.fillStyle='#b87a6a';g.beginPath();g.ellipse(60,42,3,4,0,0,7);g.fill();g.fillStyle='#f4f0e0';g.fillRect(55,44,2,6);g.fillStyle='#ff2a10';g.fillRect(52,34,3,2);g.fillStyle='#1a1410';g.fillRect(48,28,4,5)},
 ga:(g,f)=>{g.fillStyle='#f4f4f4';g.beginPath();g.ellipse(32,36,15,9,0,0,7);g.fill();g.fillStyle='#9aa4b0';g.beginPath();g.moveTo(22,32);g.lineTo(4,f?14:44);g.lineTo(36,34);g.fill();g.beginPath();g.moveTo(42,32);g.lineTo(60,f?14:44);g.lineTo(30,34);g.fill();
   g.fillStyle='#f4f4f4';g.beginPath();g.arc(46,28,7,0,7);g.fill();g.fillStyle='#f0c020';g.beginPath();g.moveTo(52,27);g.lineTo(62,30);g.lineTo(52,31);g.fill();g.fillStyle='#e02020';g.fillRect(57,30,3,2);g.fillStyle='#111';g.fillRect(47,25,3,2);g.fillRect(45,23,6,1);g.fillStyle='#222';g.fillRect(14,38,6,3)},
 ce:(g,f)=>{g.fillStyle='#c8202a';g.beginPath();g.moveTo(20,20);g.lineTo(44,20);g.lineTo(48,52);g.lineTo(16,52);g.fill();g.fillStyle='#c8ccd4';g.fillRect(21,20,22,20);g.fillStyle='#b89048';for(let y=24;y<40;y+=4)g.fillRect(21,y,22,1);g.fillStyle='#8a1a1a';g.fillRect(20,40,24,10);g.fillStyle='#6a4a2a';for(let x=21;x<44;x+=4)g.fillRect(x,42,2,9);
   g.fillStyle='#d8a07a';g.fillRect(24,52,5,10);g.fillRect(35,52,5,10);g.fillStyle='#5a3a1a';g.fillRect(23,58,7,4);g.fillRect(34,58,7,4);g.beginPath();g.arc(32,12,7,0,7);g.fill();g.fillStyle='#d8a07a';g.beginPath();g.arc(32,13,6,0,7);g.fill();
   g.fillStyle='#c8ccd4';g.beginPath();g.arc(32,10,7,Math.PI,0);g.fill();g.fillStyle='#e01818';g.beginPath();g.ellipse(32,3,11,4,0,Math.PI,0);g.fill();g.fillStyle='#111';g.fillRect(27,11,10,3);g.fillStyle='#d8a07a';g.fillRect(44,24,5,14);g.fillStyle='#222';g.fillRect(45,34,7,9);g.fillStyle='#4ad07a';g.fillRect(46,35,5,3);g.fillStyle='#ccc';g.fillRect(13,22,3,24)},
 gu:(g,f)=>{g.translate(32,32);g.rotate(f*Math.PI/3);for(let i=0;i<5;i++){g.fillStyle=i%2?'#c8505a':'#f4ece0';g.fillRect(-22,-12+i*5,44,5)}g.fillStyle='#4a2a1a';g.fillRect(-22,-14,44,3);g.fillStyle='#2a1a12';for(let i=0;i<10;i++)g.fillRect(-20+rnd()*40|0,-14,1,1)},
 gs:g=>{g.fillStyle='#8a5a2a';g.fillRect(6,46,52,10);g.fillStyle='#6a4018';g.fillRect(6,54,52,2);for(let i=0;i<4;i++){g.fillStyle=i%2?'#c8505a':'#f4ece0';g.fillRect(14,22+i*6,36,6)}g.fillStyle='#3a2414';g.fillRect(14,20,36,3);g.fillStyle='#ccc';g.fillRect(50,30,10,3)},
 kc:g=>{g.fillStyle='#f4f2ec';g.beginPath();g.ellipse(32,44,28,12,0,0,7);g.fill();g.fillStyle='#d8d4cc';g.beginPath();g.ellipse(32,44,28,12,0,0,Math.PI);g.fill();g.fillStyle='#f0d070';g.beginPath();g.ellipse(32,38,19,9,0,0,7);g.fill();g.strokeStyle='#e8c050';g.lineWidth=1;for(let i=0;i<8;i++){g.beginPath();g.ellipse(32,38,4+i*2,2+i,i,0,5);g.stroke()}g.fillStyle='#c8505a';for(const [x,y]of[[24,36],[38,34],[30,42],[42,40]])g.fillRect(x,y,4,3);g.fillStyle='#222';for(let i=0;i<14;i++)g.fillRect(16+rnd()*32|0,32+rnd()*12|0,1,1)},
 ka:g=>{g.fillStyle='#f4f2ec';g.beginPath();g.ellipse(32,44,28,12,0,0,7);g.fill();g.fillStyle='#d8d4cc';g.beginPath();g.ellipse(32,44,28,12,0,0,Math.PI);g.fill();g.fillStyle='#c83a20';g.beginPath();g.ellipse(32,38,19,9,0,0,7);g.fill();g.strokeStyle='#e85a30';g.lineWidth=1.5;for(let i=0;i<7;i++){g.beginPath();g.ellipse(32,38,4+i*2,2+i,i,0,5);g.stroke()}g.fillStyle='#f4ece0';for(const [x,y]of[[24,36],[38,34],[30,41]])g.fillRect(x,y,4,3);g.fillStyle='#fff8e0';for(let i=0;i<10;i++)g.fillRect(18+rnd()*28|0,32+rnd()*10|0,2,1)},
 kp:g=>{g.fillStyle='#f4f2ec';g.beginPath();g.ellipse(32,44,28,12,0,0,7);g.fill();g.fillStyle='#d8d4cc';g.beginPath();g.ellipse(32,44,28,12,0,0,Math.PI);g.fill();g.fillStyle='#f4ecd0';g.beginPath();g.ellipse(32,38,19,9,0,0,7);g.fill();g.strokeStyle='#e8dcb0';for(let i=0;i<8;i++){g.beginPath();g.ellipse(32,38,4+i*2,2+i,i,0,5);g.stroke()}g.fillStyle='#1a1a1a';for(let i=0;i<40;i++)g.fillRect(14+rnd()*36|0,30+rnd()*14|0,1,1)},
 tx:g=>{for(const x of[14,48]){g.fillStyle='#111';g.beginPath();g.arc(x,52,7,0,7);g.fill();g.fillStyle='#aaa';g.beginPath();g.arc(x,52,3,0,7);g.fill()}g.fillStyle='#f4f4f2';g.beginPath();g.moveTo(4,50);g.lineTo(6,36);g.lineTo(18,34);g.lineTo(26,22);g.lineTo(46,22);g.lineTo(54,34);g.lineTo(60,38);g.lineTo(60,50);g.fill();g.fillStyle='#4a6a8a';g.fillRect(28,25,8,9);g.fillRect(38,25,8,9);g.fillStyle='#fffbe0';g.fillRect(30,16,14,6);txt(g,'TAXI',37,19,4,'#111','900');g.fillStyle='#8a1020';g.beginPath();g.arc(30,42,3,0,7);g.fill();txt(g,'AHÓ!',14,10,9,'#ff3a1a','900')},
 bu:g=>{g.fillStyle='#3c3a3c';g.fillRect(4,24,56,36);g.fillStyle='#141214';g.beginPath();for(let i=0;i<14;i++){const a=i/14*6.28,r=18+rnd()*6;g.lineTo(32+Math.cos(a)*r,42+Math.sin(a)*r*.5)}g.fill();g.fillStyle='#4a5a6a';g.beginPath();g.ellipse(32,44,12,4,0,0,7);g.fill();g.fillStyle='#e8401a';g.fillRect(46,14,3,22);g.fillStyle='#fff';g.fillRect(46,18,3,3);g.fillRect(46,26,3,3)}});
Object.assign(SP,{cg:mk('cg',2),ga:mk('ga',2),ce:mk('ce',2),gu:mk('gu',3),gs:mk('gs'),kc:mk('kc'),ka:mk('ka'),kp:mk('kp'),tx:mk('tx'),bu:mk('bu')});
Object.assign(BEH,{cg:'k',ga:'c',ce:'w'});
Object.assign(ST,{cg:{hp:4,sp:1.9,dmg:14,z:0,hs:.6,ws:.8},ga:{hp:2,sp:2.5,dmg:7,z:1.3,hs:.55,ws:.75},ce:{hp:3,sp:2.0,dmg:3,z:0,hs:1,ws:.6}});
CITIES.rm={id:'rm',name:'Roma',ht:{V:4.6,K:5,X:5},full:'VKX',mdl:{V:'trevi',K:'colosseo',X:'colosseo'},colCol:0xe8d8b8,day:true,fog:[238,204,164],fogD:30,sunA:2.85,sunE:.45,sunC:0xffbe74,hemiC:0xaabce8,luce:{ombra:[.68,.64,.76],sole:[1.2,1,.74]},fogC:0xeccca0,fogN:12,fogF:52,bgC:0xa8c8e8,sunI:4,hemiI:1.45,
  covSun:(x,y)=>.3,wh:{a:3,b:3,c:3,d:3,V:4.6,K:5,X:5,W:.4},facades:'abcd',hazard:'traffico',noBalu:true,
  lanes:[{y:15.5,dir:1},{y:16.5,dir:-1}],carTypes:['taxirm','taxirm','panda','taxirm','suv','taxirm'],laneMid:16,laneSafe:[14.45,17.55],taxiRage:true,trafficKill:'Il tassinaro ha fatto giustizia',ammoN:30,drop:.4,
  build(){const m=blank(),rect=rectOn(m);
    rect(2,1,9,5,'q');for(let x=2;x<=9;x++)m[0][x]='V';rect(3,1,8,2,'W');          // Fontana di Trevi and its piazza
    rect(10,3,11,3,'.');rect(12,1,13,13,'.');                                       // the alley to Via del Corso
    for(const x of[2,6,9])rect(x,6,x,13,'.');rect(2,8,11,8,'.');rect(2,11,11,11,'.');   // vicoli of the centro storico
    rect(14,6,15,6,'.');rect(16,1,29,10,'q');                                       // Piazza Vittorio, its garden and the market
    rect(22,11,23,13,'.');rect(30,4,30,13,'.');
    rect(1,14,30,14,'.');rect(1,15,30,16,'=');rect(1,17,30,17,'.');                // Via dei Fori Imperiali
    rect(1,18,30,26,'q');for(let y=18;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if(rmColo(x,y))m[y][x]='K';m[22][16]='X';   // Piazza del Colosseo
    stato.seed=1212;for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if(m[y][x]==='#'){const r=rnd();m[y][x]=r<.3?'a':r<.55?'b':r<.8?'c':'d'}return m},
  signs:[[13,0,['VIA','DEL CORSO']],[1,2,['FONTANA','DI TREVI']],[10,13,['VIA DEI FORI','IMPERIALI']],[24,10,['PIAZZA','VITTORIO']],[3,13,['RIONE','MONTI']],[30,3,['VIA','MERULANA']]],
  graf:[[14,13,['BUCHE: 3','ROMA: 0']],[11,9,['DAJE','ROMA']],[5,7,['LA CARBONARA','CO LA PANNA?']],[31,9,['ATAC:','FORSE PASSA']],[24,13,['IL 64','NUN PASSA']],[16,0,['AHÓ','GUARDA LÀ']]],
  tex(){stato.seed=41;const F=b=>[stato.rmFacade(b,'bottega'),stato.rmFacade(b,'portone'),stato.rmFacade(b,'shut')];
    return{WT:{a:F('#d89a4a'),b:F('#c8643a'),c:F('#e2b86a'),d:F('#b8452e'),V:[stato.rmFacade('#e8dcc0','portone')],K:[stato.rmFacade('#d8c8a0','portone')],X:[stato.rmFacade('#d8c8a0','portone'),stato.rmFacade('#d8c8a0','portone')],W:[BALU]},ARCH:[rmArch('#e2b86a'),rmArch('#d89a4a')],SHOPS:[0,1,2,3,4,5].map(rmShop),
      plaque:l=>texOf(64,128,g=>{g.drawImage(stato.rmFacade_('#e2b86a','portone').c,0,0,64,128);g.fillStyle='#f4f0e6';g.fillRect(6,68,52,22);g.strokeStyle='#8a1a1a';g.lineWidth=1.5;g.strokeRect(7.5,69.5,49,19);l.forEach((s,i)=>txt(g,s,32,74+i*9,s.length>9?6:8,'#1a1a1a'));txt(g,'S·P·Q·R',32,64,4,'#8a1a1a','900')}),
      graffiti:l=>texOf(64,128,g=>{g.drawImage(stato.rmFacade_('#c8643a','shut').c,0,0,64,128);g.save();g.translate(32,98);g.rotate(-.1);l.forEach((s,i)=>{const z=s.length>8?7:10;txt(g,s,0,i*11-4,z,'#111','900');txt(g,s,-1,i*11-5,z,i?'#ffcc1a':'#ff4a2a','900')});g.restore()})}},
  extraTex(ct){for(const y of[15,16])for(const x of[0,31])ct.set(y*stato.MW+x,rmTunnel())},arch:(x,y)=>stato.ARCH[hsh(x,y)%2],floors:[SAMPI,RTRAV,RPIAZ,RASPH,WATER],outFloor:0,vault:VAULT,sky:RSKY,noShop:'VKXW',
  start:{x:5.5,y:4.2,a:Math.PI/2},menu:{x:5.5,y:5.4,a:-Math.PI/2},exit:{x:16,y:22.5,label:'Colosseo'},
  foes:[['cg',13,5],['cg',12,10],['cg',4,17],['cg',14,17],['cg',28,17],['cg',2,25],['cg',27,2],['cg',17,8],
    ['ce',14,19],['ce',13,23],['ce',17,18],['ce',27,18],['ce',28,24],['ce',14,26],
    ['ga',13,9],['ga',6,10],['ga',13,2],['ga',20,5],['ga',26,7],['ga',8,15],['ga',24,15],['ga',9,24],['ga',30,11]],
  hideIn:'cg',
  pick:[['h',2,9],['r',13,12],['e',20,3],['h',28,8],['r',24,17],['e',6,22],['h',29,25],['r',2,13],['e',17,14],
    ['a',8,3],['a',12,8],['a',9,11],['a',22,6],['a',30,6],['a',2,16],['a',19,17],['a',12,20],['a',4,24],['a',25,19],['a',30,22]],
  npcs:[],
  buche:[[4.5,15.4],[9.6,16.5],[17.3,15.6],[25.5,16.4],[12.7,9.5],[13.3,3.4],[2.5,12.4],[7.4,8.5],[20.4,14.5],[11.2,17.5],[6.5,20.3],[27.4,21.4],[30.5,8.6],[3.5,11.5],[28.6,15.5],[8.5,25.2]],
  bins:[[13.75,5.4],[12.25,10.5],[2.35,5.45],[9.6,4.5],[4.5,17.7],[14.5,17.7],[28.5,17.72],[2.5,25.4],[27.5,2.4],[17.6,8.5]],
  obs(ob){for(const [x,y]of CITIES.rm.bins)ob('cs',x,y,.3,.6,.8);
    for(const [x,y]of[[2.6,1.4],[9.4,1.4],[12.2,2.4],[13.8,11.6],[5.5,17.85],[20.5,17.85],[13.5,26.6],[29.5,19]])ob('ns',x,y,.12,.5,.4);
    for(const [x,y]of[[18.5,3.5],[26.5,3.5],[18.5,7.5],[26.5,7.5],[22.5,5.5],[4,20],[2.5,22.8],[6.5,25.5],[13,21],[29.5,26],[29,20.5],[8,19]])ob('pi',x,y,.18,3.2,2.4);
    for(const [x,y]of[[20.5,4.8],[24.5,4.8],[22.5,8.4]])ob('bk',x,y,.45,1,1.1);
    ob('fm',8.5,14.12,0,1.4,.5);ob('fm',19.5,17.88,0,1.4,.5);
    for(const x of[9.25,9.99,11.01,11.75])for(const y of[21.22,21.78])ob('cl',x,y,x<9.5||x>11.5?.2:.15,1,1);
    for(const [x,y]of[[12.6,6.5],[13.5,10.2],[29.6,12.5],[1.6,14.2]])ob('vs',x,y,.3,.75,.95);
    for(const [x,y]of[[2.5,9.5],[6.5,7.2],[9.5,12.5],[4.5,11.5],[7.5,8.5]])ob('ln',x,y,0,.7,1,1.25);
    for(const [x,y]of[[12.3,13.8],[23.5,13.8],[30.3,13.8],[1.6,17.3],[16,17.3],[25.5,17.3],[11.5,6.5]])ob('L',x,y,.15,1.8,.45)},
  lights:[],shot:'gu',bolt:'b',hpS:'kc',amS:'gs',icon:'cg',band:['#8a1c2a','#f0b820','#8a1c2a'],noCorpse:'',
  mus:{bpm:132,bass:[45,45,40,40,43,43,45,45],arp:[[57,61,64,69],[57,61,64,69],[52,56,59,64],[52,56,59,64],[55,59,62,67],[55,59,62,67],[57,61,64,69],[57,64,61,69]]},
  mini(mg,s){mg.fillStyle='#d8c8a0';for(let y=18;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if(rmColo(x,y))mg.fillRect(x*s,y*s,s,s);mg.fillStyle='#4a9ad0';mg.fillRect(3*s,1*s,6*s,2*s);mg.fillStyle='#e8dcc0';mg.fillRect(2*s,0,8*s,s);
    mg.fillStyle='#1a1a1a';for(const [x,y]of stato.C.buche)mg.fillRect(x*s-1,y*s-1,2,2);mg.fillStyle=stato.doorOpen?'#2fd27a':'#6a4a2a';mg.fillRect(16*s-1,22*s-1,s+2,s+2);mg.fillStyle='#ffffff';for(const c of stato.CARS)if(c.on)mg.fillRect(c.x*s-2,c.y*s-1,4,2)},
  legend:[['cg','Cinghiale da cassonetto'],['ga','Gabbiano reale'],['ce','Centurione (foto 10 €)'],['tx','Tassinaro'],['bu','Buca'],['gu','Guanciale, il tuo colpo'],['kc','Carbonara, salute'],['ka','Amatriciana, salute'],['kp','Cacio e pepe, salute']],
  kill:{cg:['Cinghiale abbattuto: stasera pappardelle','Un cinghiale in meno, l\'AMA ringrazia','Torna al cassonetto, ma per sempre'],ga:['Gabbiano abbattuto: il tuo supplì è salvo','Il gabbiano reale ha perso la corona'],ce:['Centurione congedato con disonore','Set fotografico chiuso','Ave atque vale, centurione']},
  hit:{taxirm:'Investito da un tassinaro: «A cecato! E so\' trenta euro de corsa»',panda:'Investito da una Panda: guidava la sora Lella co\' la spesa',suv:'Investito da un SUV in doppia fila davanti al bar'},
  honkTxt:['«Ahó! Levate de mezzo!»','«A bello, che stai a fa\' in mezzo alla strada?»','«Ma che sei de Milano? Cammina!»','«Te stai a guardà er Colosseo? Spostate!»'],
  boarHit:['Travolto da un cinghiale! Usciva dal cassonetto','GRUNF! Il cinghiale ti ha caricato','Un cinghiale ti ha messo sotto: a Roma è normale'],
  bucaTxt:['Buca! Roma Capitale si scusa per il disagio','Sei finito in una buca: dentro c\'era pure un motorino','Buca segnalata nel 2009, lavori previsti nel 2047','Buca così grande che ci nuotano i gabbiani','Una buca! L\'assessore ha detto che è un cratere storico'],
  cline:['Ahó bello! Famo \'na foto?','Daje, \'na foto: so\' cinque euro... facciamo dieci','Ave, turista!','Accetto pure er bancomat, eh','Io so\' er gladiatore, e tu chi sei?','Foto co\' er centurione, \'ndo vai?'],
  furti:["Foto co' er centurione? So' dieci euro!","Selfie fatto, mo' se paga!",'Cesare nun fa sconti','Senza scontrino, è tradizione antica'],
  steal:n=>{const q=frase(CITIES.rm.furti);talk(q,'ce');return n?`«${q}» Te s'è fregato ${n} pezzi de guanciale`:`«${q}»`},
  col:{mdl:'biglietto',sc:.5,lab:'Biglietti',emo:'🎫',one:'Biglietto ATAC',many:'biglietti ATAC',pts:[[6,12],[9,6],[13,1],[28,9],[30,13],[1,20],[29,21]],
    got:n=>n?`Biglietto ATAC trovato! Ne mancano ${n}`:'',lines:['Un biglietto ATAC! Allora esistono','Timbrato? Ma figurati','Vale 100 minuti, l\'autobus ne mette 120','Il controllore non s\'è mai visto','Comprato nel 2019, mai usato']},
  txt:{tag:'Carbonara, guanciale e buche',blurb:"Cinghiali che escono dai cassonetti, gabbiani reali grossi come tacchini, centurioni che ti vendono la foto a dieci euro e tassinari che non frenano mai. E occhio alle buche. Trova i 7 biglietti dell'autobus (a Roma non ce l'ha nessuno) per entrare nel Colosseo.",
    go:'Daje!',coverS:'Al coperto',coverT:'Al riparo dai gabbiani',ammo:'Guanciale',noAmmo:'Guanciale finito! Cerca un tagliere',ammoPick:'Tagliere di guanciale +30',hpPick:'Carbonara! +30 salute',hpPickK:{h:'Carbonara (senza panna)! +30 salute',r:'Amatriciana! +30 salute',e:'Cacio e pepe! +30 salute'},
    obj:n=>`Trova ancora ${n} biglietti ATAC per entrare nel Colosseo`,open:'Il Colosseo è aperto: entra dal cancello sul lato ovest',opened:'Tutti i biglietti trovati! Il cancello del Colosseo è aperto',all:'Tutti i nemici eliminati!',
    winT:'Roma è salva',win:(tm,k,t)=>`Sei entrato nel Colosseo in ${tm}, con ${k} nemici eliminati su ${t}.${k===t?' Roma ripulita del tutto: carbonara offerta, e guai a chi ci mette la panna.':' Qualche cinghiale è ancora nei cassonetti: tranquillo, stasera esce.'}`,
    lose:(tm,k,t)=>`Ti hanno fermato dopo ${tm}, con ${k} nemici eliminati su ${t}. Ricorda: schiva le cariche dei cinghiali spostandoti di lato, e guarda prima di attraversare i Fori Imperiali.`}};
}

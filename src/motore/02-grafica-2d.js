import {stato} from '../stato.js';
import {rnd, canvasOf, texOf, hex, speck, brickRows, txt, shutterWin} from './01-opzioni.js';

export let towerTex, COB, TERR, SLAB, TRACK, VAULT, SKY, SP;
// ================= wall textures (64 wide, 64 px per unit of height) =================
function upperFacade(g,base,lit){g.fillStyle=base;g.fillRect(0,0,64,64);speck(g,0,8,64,56,400,['#0002','#fff2']);
  g.fillStyle='#3a1e14';g.fillRect(0,0,64,6);g.fillStyle='#5a3220';for(let x=1;x<64;x+=6)g.fillRect(x,6,3,3);g.fillStyle='#000a';g.fillRect(0,9,64,1);
  shutterWin(g,8,20,18,24,lit[0]);shutterWin(g,38,20,18,24,lit[1]);g.fillStyle='#0003';g.fillRect(0,60,64,4)}

function facade(base,lower){const t=facade_(base,lower);t.lay='bo';return t}

function facade_(base,lower){return texOf(64,128,(g)=>{upperFacade(g,base,[rnd()<.5,rnd()<.35]);
  g.fillStyle=hex(base,-25);g.fillRect(0,64,64,64);speck(g,0,64,64,64,300,['#0003','#fff1']);g.fillStyle='#e9dcc4';g.fillRect(0,64,64,2);
  if(lower==='door'){g.fillStyle='#3a2414';g.beginPath();g.moveTo(18,128);g.lineTo(18,92);g.arc(32,92,14,Math.PI,0);g.lineTo(46,128);g.fill();g.fillStyle='#24150c';g.fillRect(31,80,2,48);g.fillStyle='#c9a24a';g.fillRect(28,108,2,2);g.fillRect(34,108,2,2);g.strokeStyle='#e9dcc4';g.lineWidth=2;g.beginPath();g.arc(32,92,15,Math.PI,0);g.stroke()}
  else{g.fillStyle='#5a5c62';g.fillRect(8,78,48,50);g.fillStyle='#46484e';for(let y=80;y<128;y+=3)g.fillRect(8,y,48,1);g.fillStyle='#e9dcc4';g.fillRect(6,76,52,3)}
  brickRows(g,0,118,64,10,'#8a3a22','#5a2a1a',3,8)})}

export function archTex(base){const t=archTex_(base);t.lay='bo';return t}

function archTex_(base){return texOf(64,128,g=>{upperFacade(g,base,[rnd()<.6,rnd()<.4]);
  g.fillStyle=hex(base,-10);g.fillRect(0,64,64,64);speck(g,0,64,64,64,300,['#0003','#fff1']);
  g.fillStyle=hex(base,18);g.fillRect(0,64,8,64);g.fillRect(56,64,8,64);g.fillStyle='#e9dcc4';g.fillRect(0,64,64,3);g.fillRect(0,86,10,3);g.fillRect(54,86,10,3);g.fillRect(0,124,9,4);g.fillRect(55,124,9,4);
  g.fillStyle='#8a3a22';g.beginPath();g.arc(32,90,26,Math.PI,0);g.lineTo(58,128);g.lineTo(6,128);g.fill();
  g.globalCompositeOperation='destination-out';g.beginPath();g.arc(32,90,23,Math.PI,0);g.lineTo(55,128);g.lineTo(9,128);g.fill();g.globalCompositeOperation='source-over'})}

export function shopTex(kind){return texOf(64,64,g=>{g.fillStyle='#c98a4a';g.fillRect(0,0,64,64);speck(g,0,0,64,64,200,['#0002','#fff2']);g.fillStyle='#e9dcc4';g.fillRect(0,0,64,2);
  g.fillStyle='#3a2012';g.fillRect(4,8,56,56);
  if(kind===0){txt(g,'SALUMERIA',32,13,7,'#ffd27a');g.fillStyle='#ffcf8a';g.fillRect(8,18,48,40);g.fillStyle='#e69a8a';for(const x of[14,26,38,50]){g.beginPath();g.ellipse(x,30,5,9,0,0,7);g.fill()}g.fillStyle='#b5523a';for(const x of[20,44]){g.beginPath();g.ellipse(x,30,5,10,0,0,7);g.fill()}g.fillStyle='#6a3a20';g.fillRect(8,19,48,2);g.fillStyle='#e8d6b0';g.fillRect(8,48,48,10);g.fillStyle='#f0a8a8';for(let x=10;x<54;x+=7){g.beginPath();g.arc(x+3,50,3,0,7);g.fill()}}
  else if(kind===1){txt(g,'BAR',32,13,8,'#ff4fb0');g.fillStyle='#163a4a';g.fillRect(8,18,48,40);g.fillStyle='#3ad6e8';g.fillRect(8,18,48,2);g.fillStyle='#ffe08a';g.fillRect(12,26,40,3);g.fillStyle='#0b1e28';for(const x of[16,30,44]){g.fillRect(x,40,8,2);g.fillRect(x+3,42,2,14)}g.fillStyle='#ff4fb0';g.fillRect(28,22,8,4)}
  else if(kind===2){txt(g,'LIBRERIA',32,13,7,'#ffe08a');g.fillStyle='#f4e2b8';g.fillRect(8,18,48,40);for(let r=0;r<3;r++)for(let x=9;x<55;x+=3){g.fillStyle=['#b8361f','#2f6a42','#1d4a8a','#e3a43c','#5a2a6a'][(rnd()*5)|0];g.fillRect(x,20+r*13,2,10+(rnd()*2|0))}}
  else{g.fillStyle='#6a6c72';g.fillRect(8,10,48,54);g.fillStyle='#55575d';for(let y=11;y<64;y+=3)g.fillRect(8,y,48,1);txt(g,'CHIUSO',32,24,8,'#fff','900');txt(g,'PER',32,34,7,'#ffd23a','900');txt(g,'CANTIERE',32,44,7,'#ffd23a','900')}})}

export const petronio=(door,open)=>texOf(64,192,g=>{brickRows(g,0,0,64,128,'#9a5a3a','#6a3a24',4,8);g.fillStyle='#1a0d0a';for(let i=0;i<22;i++)g.fillRect(rnd()*62|0,rnd()*124|0,2,2);
  g.globalCompositeOperation='destination-out';for(let x=0;x<64;x+=4)g.fillRect(x,0,4,(rnd()*3)|0);g.globalCompositeOperation='source-over';
  g.fillStyle='#f1e4dc';g.fillRect(0,128,64,64);g.fillStyle='#d99a96';for(let x=0;x<64;x+=8)g.fillRect(x,128,4,64);g.fillStyle='#e9dcd4';g.fillRect(0,128,64,4);g.fillRect(0,186,64,6);
  g.fillStyle='#b8787a';g.fillRect(0,150,64,2);
  if(door){g.fillStyle='#e9dcd4';g.beginPath();g.moveTo(12,192);g.lineTo(12,150);g.quadraticCurveTo(14,132,32,124);g.quadraticCurveTo(50,132,52,150);g.lineTo(52,192);g.fill();
    g.fillStyle=open?'#2fd27a':'#3a2010';g.beginPath();g.moveTo(17,192);g.lineTo(17,152);g.quadraticCurveTo(19,138,32,131);g.quadraticCurveTo(45,138,47,152);g.lineTo(47,192);g.fill();
    if(open){g.fillStyle='#d8ffe0';g.fillRect(31,140,2,52);txt(g,'USCITA',32,166,8,'#073a1a','900')}else{g.fillStyle='#24140a';g.fillRect(31,136,2,56);g.fillStyle='#c9a24a';g.fillRect(28,170,2,3);g.fillRect(34,170,2,3)}}
  else{g.strokeStyle='#b8787a';g.lineWidth=2;g.beginPath();g.moveTo(16,186);g.lineTo(16,156);g.quadraticCurveTo(32,136,48,156);g.lineTo(48,186);g.stroke();g.fillStyle='#d9c8c0';g.fillRect(28,160,8,24)}});

export function plaque(lines){return texOf(64,128,g=>{const t=stato.facade('#a8452c','shut');g.drawImage(t.c,0,0,t.w,t.h);g.fillStyle='#f4f0ea';g.fillRect(6,68,52,22);g.strokeStyle='#8a8478';g.lineWidth=1;g.strokeRect(7.5,69.5,49,19);lines.forEach((l,i)=>txt(g,l,32,74+i*9,l.length>9?6:8,'#1a1a1a'))})}

export function graffiti(lines,base){return texOf(64,128,g=>{const t=stato.facade(base,'shut');g.drawImage(t.c,0,0,t.w,t.h);g.save();g.translate(32,98);g.rotate(-.12);lines.forEach((l,i)=>{txt(g,l,0,i*11-4,l.length>8?8:10,'#111','900');txt(g,l,-1,i*11-5,l.length>8?8:10,i?'#ff4fb0':'#ffe23a','900')});g.restore()})}

export const SKYW=1024;

export const SKYH=128;

export function softCloud(g,x,y,rx,ry){const m=/rgba?\((\d+), ?(\d+), ?(\d+)(?:, ?([\d.]+))?/.exec(g.fillStyle)||[0,255,255,255,.2],a=(+m[4]||.2)*1.15;g.save();
  for(let i=0;i<26;i++){const u=(i*.618034)%1*2-1,q=Math.sqrt(1-u*u),px=x+u*rx,py=y+(((i*.37)%1)-.62)*ry*1.3*q,r=ry*(.55+((i*.73)%1)*.95)*(.45+q*.75);
    for(const ox of[0,-SKYW,SKYW]){if(px+ox+r*2.2<0||px+ox-r*2.2>SKYW)continue;g.save();g.translate(px+ox,py);g.scale(2,1);const gr=g.createRadialGradient(0,0,0,0,0,r);gr.addColorStop(0,`rgba(${m[1]},${m[2]},${m[3]},${a})`);gr.addColorStop(.5,`rgba(${m[1]},${m[2]},${m[3]},${a*.45})`);gr.addColorStop(1,`rgba(${m[1]},${m[2]},${m[3]},0)`);g.fillStyle=gr;g.fillRect(-r,-r,2*r,2*r);g.restore()}}g.restore()}

// ================= sprites (64x64) =================
function eye(g,x,y,r){g.fillStyle='#ff2020';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#ffe0e0';g.fillRect(x-1,y-1,2,2)}

export const DRAW={
 m:(g,f)=>{g.fillStyle='#ffe23a';for(let i=0;i<3;i++)g.fillRect(6+rnd()*10,52+rnd()*8,2,2);
   for(const x of[14,50]){g.fillStyle='#111';g.beginPath();g.arc(x,55,8,0,7);g.fill();g.strokeStyle='#888';g.lineWidth=2;g.beginPath();g.moveTo(x+Math.cos(f*1.3)*6,55+Math.sin(f*1.3)*6);g.lineTo(x-Math.cos(f*1.3)*6,55-Math.sin(f*1.3)*6);g.stroke()}
   g.fillStyle='#13a878';g.fillRect(10,46,44,7);g.fillStyle='#0b6a4a';g.fillRect(10,52,44,2);g.fillStyle='#fff';g.font='bold 6px sans-serif';g.textAlign='left';g.fillText('RENT',20,51);
   g.fillStyle='#c8ccd0';g.fillRect(45,10,5,38);g.fillStyle='#9aa';g.fillRect(32,6,30,5);g.fillStyle='#222';g.fillRect(30,5,5,7);g.fillRect(59,5,5,7);
   g.fillStyle='#0c0c0c';g.fillRect(36,12,22,16);g.fillStyle=f?'#ff3020':'#ff6a20';g.fillRect(39,16,6,4);g.fillRect(49,16,6,4);g.fillRect(40,23,14,2);g.fillRect(39,22,2,2);g.fillRect(53,22,2,2);g.fillStyle='#ffe23a';g.fillRect(8,44,6,3)},
 d:(g,f)=>{g.fillStyle='#2a2a2e';g.fillRect(4,16,56,4);g.fillRect(8,14,4,6);g.fillRect(52,14,4,6);
   g.fillStyle='#b8c0c8';g.globalAlpha=.8;for(const x of[10,54]){g.fillRect(x-(f?10:4),11,f?20:8,2)}g.globalAlpha=1;
   g.fillStyle='#e8eaee';g.fillRect(16,20,32,14);g.fillStyle='#ff6a1a';g.fillRect(16,30,32,4);eye(g,32,25,4);
   g.fillStyle='#b07a40';g.fillRect(17,36,30,20);g.fillStyle='#7a5228';g.fillRect(31,36,2,20);g.fillRect(17,45,30,2);txt(g,'RAGÙ',32,41,6,'#fff','900');txt(g,'EXPRESS',32,51,5,'#fff','900');g.fillStyle='#444';g.fillRect(22,34,2,3);g.fillRect(40,34,2,3)},
 c:(g,f)=>{g.fillStyle='#9aa0a8';g.fillRect(36,2,3,8);g.fillStyle='#c8d0d8';g.globalAlpha=.85;g.fillRect(f?22:30,1,f?32:16,2);g.globalAlpha=1;
   g.fillStyle='#7d8590';g.beginPath();g.ellipse(30,38,16,13,0,0,7);g.fill();
   g.fillStyle='#6a7280';g.beginPath();if(f){g.moveTo(22,34);g.lineTo(2,16);g.lineTo(14,40)}else{g.moveTo(22,36);g.lineTo(0,48);g.lineTo(18,46)}g.fill();
   g.fillStyle='#5a6270';g.beginPath();g.moveTo(16,44);g.lineTo(4,54);g.lineTo(20,50);g.fill();
   g.fillStyle='#707a88';g.beginPath();g.arc(38,20,9,0,7);g.fill();g.fillStyle='#3fa08a';g.fillRect(30,26,16,4);g.fillStyle='#a46aa8';g.fillRect(30,29,16,2);
   g.fillStyle='#d0d4d8';g.beginPath();g.moveTo(46,19);g.lineTo(56,22);g.lineTo(46,25);g.fill();g.fillStyle='#222';g.fillRect(35,15,10,5);eye(g,42,17,2.5);
   g.fillStyle='#d24a3a';g.fillRect(26,50,3,8);g.fillRect(34,50,3,8)},
 h:g=>{g.fillStyle='#a8606c';g.beginPath();g.ellipse(32,46,26,15,0,0,7);g.fill();g.fillStyle='#f2a6b2';g.beginPath();g.ellipse(32,44,23,12,0,0,7);g.fill();g.fillStyle='#fff3f0';for(let i=0;i<12;i++)g.fillRect(14+rnd()*36|0,38+rnd()*12|0,3,2);g.fillStyle='#5ab04a';for(let i=0;i<5;i++)g.fillRect(16+rnd()*32|0,38+rnd()*12|0,2,2);g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.ellipse(32,44,23,12,0,0,7);g.stroke()},
 a:g=>{g.fillStyle='#f4ead5';g.fillRect(10,30,44,30);g.fillStyle='#b8361f';g.fillRect(10,30,44,9);txt(g,'TORTELLINI',32,35,6,'#fff');g.fillStyle='#d9d0bc';g.fillRect(10,58,44,2);
   for(const [x,y]of[[20,49],[32,47],[44,50]]){g.fillStyle='#e8a83a';g.beginPath();g.arc(x,y,6,0,7);g.fill();g.fillStyle='#f6d27a';g.beginPath();g.arc(x-1,y-1,4,0,7);g.fill();g.fillStyle='#e07a6a';g.beginPath();g.arc(x,y,2,0,7);g.fill()}},
 t:(g,f)=>{ // the tortellino: big golden ring, folded edge, pink filling, dark outline
   g.translate(32,32);g.rotate(f*Math.PI/3);g.fillStyle='#3a1e04';g.beginPath();g.arc(0,0,28,0,7);g.fill();
   g.fillStyle='#e8a12a';g.beginPath();g.arc(0,0,25,0,7);g.fill();g.fillStyle='#ffd77a';g.beginPath();g.arc(-4,-5,17,0,7);g.fill();g.fillStyle='#fff0c0';g.beginPath();g.arc(-9,-11,6,0,7);g.fill();
   g.fillStyle='#b8681a';g.beginPath();g.moveTo(-10,16);g.quadraticCurveTo(14,28,26,4);g.lineTo(19,1);g.quadraticCurveTo(10,19,-7,10);g.fill();
   g.fillStyle='#3a1e04';g.beginPath();g.arc(2,2,10,0,7);g.fill();g.fillStyle='#e8766a';g.beginPath();g.arc(2,2,7,0,7);g.fill();g.fillStyle='#f6b0a0';g.fillRect(-1,-2,4,3)},
 g:g=>{const gr=g.createRadialGradient(32,32,1,32,32,30);gr.addColorStop(0,'#fff0f0');gr.addColorStop(.25,'#ff3020');gr.addColorStop(1,'rgba(255,0,0,0)');g.fillStyle=gr;g.beginPath();g.arc(32,32,30,0,7);g.fill()},
 b:(g,f)=>{const gr=g.createRadialGradient(32,40,2,32,40,22);gr.addColorStop(0,'#fff6a0');gr.addColorStop(.5,'#ff8a1a');gr.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=gr;g.fillRect(8,14,48,48);g.fillStyle='#8a5a28';g.fillRect(22,16,20,16);g.fillStyle='#5a3a18';g.fillRect(31,16,2,16);g.fillRect(22,23,20,2)},
 T:(g,f)=>{ // tram segment
   g.fillStyle='#2a2a2e';g.fillRect(28,0,2,8);g.fillRect(20,0,22,2);g.fillStyle='#1a1a1a';g.fillRect(4,8,56,3);
   g.fillStyle='#c4161c';g.fillRect(2,11,60,46);g.fillStyle='#e8e8ea';g.fillRect(2,44,60,4);g.fillStyle='#8a0e12';g.fillRect(2,55,60,9);
   g.fillStyle='#1a2a3a';for(const x of[6,22,38])g.fillRect(x,16,13,22);g.fillStyle='#ffd27a';for(const x of[7,23,39])g.fillRect(x,18,11,4);g.fillStyle='#0a1018';for(const x of[10,27,42])g.fillRect(x,26,4,12);
   if(f){g.fillStyle='#111';g.fillRect(4,11,56,5);txt(g,'LINEA ROSSA',32,14,5,'#ff8a1a','900');g.fillStyle='#fff7c0';g.fillRect(3,49,6,4);g.fillRect(55,49,6,4)}},
 B:g=>{g.fillStyle='#ddd';g.fillRect(6,58,4,6);g.fillRect(54,58,4,6);g.save();g.beginPath();g.rect(4,34,56,12);g.clip();for(let i=-1;i<8;i++){g.fillStyle=i%2?'#fff':'#e8541a';g.beginPath();g.moveTo(4+i*8,34);g.lineTo(12+i*8,34);g.lineTo(18+i*8,46);g.lineTo(10+i*8,46);g.fill()}g.restore();g.fillStyle='#e8541a';g.fillRect(4,46,56,12);g.fillStyle='#ffd23a';g.fillRect(12,12,40,20);g.fillStyle='#111';g.fillRect(31,32,2,2);txt(g,'LAVORI',32,18,7,'#111','900');txt(g,'TRAM',32,27,8,'#111','900');g.fillStyle='#ffe';g.fillRect(4,49,56,2)},
 K:g=>{g.fillStyle='#222';g.fillRect(18,58,28,5);g.fillStyle='#ff5a1a';g.beginPath();g.moveTo(32,20);g.lineTo(44,58);g.lineTo(20,58);g.fill();g.fillStyle='#fff';g.fillRect(27,36,10,5);g.fillRect(24,46,16,5)},
 L:g=>{g.fillStyle='#1a1a1e';g.fillRect(30,14,4,50);g.fillRect(26,60,12,4);g.fillRect(24,10,16,3);const gr=g.createRadialGradient(32,7,1,32,7,10);gr.addColorStop(0,'#fff6c0');gr.addColorStop(1,'#ffb84a');g.fillStyle=gr;g.fillRect(26,1,12,10);g.fillStyle='#1a1a1e';g.fillRect(25,0,14,2);g.fillRect(31,1,2,10)},
 s:(g,f)=>{ // scooter: three on board, zero helmets
   for(const x of[12,52]){g.fillStyle='#111';g.beginPath();g.arc(x,56,7,0,7);g.fill();g.fillStyle='#999';g.beginPath();g.arc(x,56,2.5,0,7);g.fill()}
   g.fillStyle='#d8302a';g.beginPath();g.moveTo(4,52);g.quadraticCurveTo(6,38,22,40);g.lineTo(44,44);g.lineTo(58,40);g.lineTo(60,52);g.closePath();g.fill();
   g.fillStyle='#f0e0c0';g.fillRect(50,24,3,18);g.fillStyle='#333';g.fillRect(46,22,12,3);g.fillStyle='#ffe9a0';g.fillRect(58,30,4,4);
   const rider=(x,y,shirt,hair,k)=>{g.fillStyle=shirt;g.fillRect(x-5*k,y,10*k,15*k);g.fillStyle='#e8b088';g.beginPath();g.arc(x,y-4*k,5*k,0,7);g.fill();g.fillStyle=hair;g.fillRect(x-5*k,y-10*k,10*k,4*k);g.fillStyle='#222';g.fillRect(x+1*k,y-5*k,3*k,1.5)};
   rider(18,22,'#3a6ad0','#3a2410',1);rider(31,24,'#e04a8a','#1a1008',1);rider(44,31,'#f0c020','#5a3010',.7);
   g.fillStyle='#e8b088';if(f)g.fillRect(12,8,3,12);else g.fillRect(6,16,9,3);
   if(f){g.fillStyle='#fff';g.font='bold 6px sans-serif';g.fillText('PE-PÈ!',2,7)}},
 w:(g,f)=>{ // the unofficial parking attendant
   g.fillStyle='#2a2a3a';g.fillRect(24,40,7,21);g.fillRect(34,40,7,21);g.fillStyle='#111';g.fillRect(22,60,10,4);g.fillRect(33,60,10,4);
   g.fillStyle='#f0d020';g.fillRect(20,20,26,22);g.fillStyle='#c8c8c8';g.fillRect(20,28,26,3);g.fillRect(20,35,26,3);g.fillStyle='#6a4a3a';g.fillRect(31,20,4,22);
   g.fillStyle='#e0a878';g.beginPath();g.arc(33,13,7,0,7);g.fill();g.fillStyle='#2a2a2a';g.fillRect(25,4,16,5);g.fillRect(23,8,20,2);
   g.fillStyle='#111';g.fillRect(28,11,11,3);g.fillStyle='#3a2010';g.fillRect(29,16,9,2);g.fillStyle='#e0a878';g.fillRect(14,22,6,14);
   if(f){g.fillRect(46,10,5,14);g.fillRect(44,6,9,5)}else{g.fillRect(46,22,14,5);g.fillRect(58,18,5,9)}
   g.fillStyle='#ffd23a';g.beginPath();g.arc(f?48:60,f?4:15,3,0,7);g.fill()},
 u:(g,f)=>{ // seagull drone
   g.fillStyle='#9aa0a8';g.fillRect(41,2,3,8);g.fillStyle='#c8d0d8';g.globalAlpha=.85;g.fillRect(f?27:35,1,f?32:16,2);g.globalAlpha=1;
   g.fillStyle='#f4f4f0';g.beginPath();g.ellipse(30,36,18,11,0,0,7);g.fill();
   g.fillStyle='#b8bec6';g.beginPath();if(f){g.moveTo(20,32);g.lineTo(0,12);g.lineTo(26,36)}else{g.moveTo(20,34);g.lineTo(0,48);g.lineTo(26,40)}g.fill();
   g.fillStyle='#2a2a2a';g.beginPath();if(f){g.moveTo(0,12);g.lineTo(7,13);g.lineTo(4,19)}else{g.moveTo(0,48);g.lineTo(7,45);g.lineTo(5,50)}g.fill();
   g.fillStyle='#f4f4f0';g.beginPath();g.arc(42,22,9,0,7);g.fill();g.fillStyle='#f0c020';g.beginPath();g.moveTo(49,21);g.lineTo(62,24);g.lineTo(49,26);g.fill();g.fillStyle='#e02020';g.fillRect(56,24,3,2);
   g.fillStyle='#333';g.fillRect(39,17,9,4);eye(g,45,19,2.2);g.fillStyle='#e8a040';g.fillRect(24,46,3,8);g.fillRect(32,46,3,8)},
 r:(g,f)=>{ // fireworks drone
   g.fillStyle='#2a2a2e';g.fillRect(4,16,56,4);g.fillRect(8,14,4,6);g.fillRect(52,14,4,6);
   g.fillStyle='#b8c0c8';g.globalAlpha=.8;for(const x of[10,54])g.fillRect(x-(f?10:4),11,f?20:8,2);g.globalAlpha=1;
   g.fillStyle='#1a1a1e';g.fillRect(16,20,32,12);eye(g,32,26,4);
   g.fillStyle='#d02020';g.fillRect(14,36,36,20);g.fillStyle='#ffd23a';g.fillRect(14,40,36,3);txt(g,'BOTTI',32,49,8,'#fff','900');
   g.fillStyle='#ffd23a';for(let i=0;i<4;i++)g.fillRect(19+i*8,31,3,5);g.fillStyle=f?'#fff6a0':'#ff8a1a';g.fillRect(20,28,2,3);g.fillRect(36,28,2,3)},
 pz:(g,f)=>{ // the pizzetta: crust, tomato, mozzarella, basil
   g.translate(32,32);g.rotate(f*Math.PI/3);g.fillStyle='#3a1e04';g.beginPath();g.arc(0,0,29,0,7);g.fill();g.fillStyle='#d8962a';g.beginPath();g.arc(0,0,26,0,7);g.fill();g.fillStyle='#f0c060';g.beginPath();g.arc(-2,-2,23,0,7);g.fill();
   g.fillStyle='#c8201a';g.beginPath();g.arc(0,0,20,0,7);g.fill();g.fillStyle='#e83a2a';g.beginPath();g.arc(-3,-4,14,0,7);g.fill();
   g.fillStyle='#fffaf0';for(const [x,y,r]of[[-8,-6,6],[7,-9,5],[6,8,6],[-7,9,4]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}
   g.fillStyle='#2a9a3a';g.beginPath();g.ellipse(2,0,7,3.5,.6,0,7);g.fill();g.fillStyle='#1a6a2a';g.fillRect(-1,-1,6,1)},
 bt:(g,f)=>{const gr=g.createRadialGradient(32,22,1,32,22,16);gr.addColorStop(0,'#fff8c0');gr.addColorStop(.5,'#ffd040');gr.addColorStop(1,'rgba(255,120,0,0)');g.fillStyle=gr;g.fillRect(12,4,40,36);g.fillStyle='#c81818';g.fillRect(24,26,16,30);g.fillStyle='#ffd23a';g.fillRect(24,34,16,3);g.fillRect(24,46,16,3);g.fillStyle='#444';g.fillRect(31,20,2,7)},
 ba:g=>{g.fillStyle='#f4f0ea';g.beginPath();g.ellipse(32,58,22,5,0,0,7);g.fill();g.fillStyle='#a0581a';g.fillRect(20,38,24,20);g.fillStyle='#c87a24';g.beginPath();g.moveTo(18,42);g.quadraticCurveTo(32,4,46,42);g.fill();g.fillRect(20,40,24,16);g.fillStyle='#f0b050';g.beginPath();g.ellipse(28,26,5,9,-.3,0,7);g.fill();g.fillStyle='#ffe8b0';g.fillRect(27,19,3,7);g.fillStyle='#8a4410';g.fillRect(24,46,3,10);g.fillRect(36,44,3,12)},
 bx:g=>{g.fillStyle='#e8e0d0';g.fillRect(8,36,48,20);g.fillStyle='#cfc6b2';g.fillRect(8,54,48,2);g.fillStyle='#f4ecdc';g.beginPath();g.moveTo(8,36);g.lineTo(14,20);g.lineTo(62,20);g.lineTo(56,36);g.fill();g.fillStyle='#e8a030';g.beginPath();g.moveTo(13,35);g.lineTo(17,26);g.lineTo(54,26);g.lineTo(52,35);g.fill();g.fillStyle='#d0281a';g.fillRect(19,28,6,4);g.fillRect(32,29,6,4);g.fillRect(44,28,5,4);txt(g,'PIZZA',32,46,9,'#d0281a','900')},
 lp:(g,f)=>{const gr=g.createRadialGradient(32,30,2,32,32,26);gr.addColorStop(0,'#fff0a0');gr.addColorStop(.35,'#ff7a1a');gr.addColorStop(.7,'#a02010');gr.addColorStop(1,'rgba(120,20,0,0)');g.fillStyle=gr;g.beginPath();g.arc(32,32,26,0,7);g.fill();g.fillStyle='#3a1a10';g.fillRect(20,36,6,5);g.fillRect(36,22,5,5);g.fillRect(38,40,5,4)},
 mk:g=>{g.strokeStyle='#ff3a1a';g.lineWidth=7;g.beginPath();g.ellipse(32,32,27,27,0,0,7);g.stroke();g.fillStyle='#ff7a2a';g.beginPath();g.arc(32,32,9,0,7);g.fill()},
 cn:g=>{g.fillStyle='#d8d0c4';g.fillRect(16,54,32,10);g.fillStyle='#b8b0a4';g.fillRect(16,54,32,2);
   g.fillStyle='#d0181a';g.beginPath();g.moveTo(22,54);g.bezierCurveTo(16,30,30,8,46,2);g.bezierCurveTo(38,16,34,34,42,54);g.fill();g.fillStyle='#ff5a4a';g.beginPath();g.moveTo(26,52);g.bezierCurveTo(22,32,32,14,42,6);g.lineTo(40,10);g.bezierCurveTo(32,20,28,34,30,52);g.fill();g.fillStyle='#f0c040';g.fillRect(22,50,20,4)},
 mz:g=>{for(const [x,y,r]of[[20,50,12],[40,52,13],[30,40,12],[48,44,9],[14,56,8]]){g.fillStyle='#16161a';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#3a3a44';g.fillRect(x-r/2,y-r/2,3,2)}g.fillStyle='#e8e0c0';g.fillRect(52,54,8,6);g.fillStyle='#d03a2a';g.fillRect(8,46,5,5)},
 vs:g=>{for(const x of[14,50]){g.fillStyle='#111';g.beginPath();g.arc(x,56,7,0,7);g.fill()}g.fillStyle='#3a8ad0';g.beginPath();g.moveTo(6,54);g.quadraticCurveTo(8,40,24,42);g.lineTo(42,46);g.lineTo(56,40);g.lineTo(58,54);g.closePath();g.fill();g.fillStyle='#222';g.fillRect(18,38,16,4);g.fillStyle='#e0e0e0';g.fillRect(50,28,3,14);g.fillStyle='#333';g.fillRect(46,26,12,3)},
 ln:g=>{g.strokeStyle='#ddd';g.lineWidth=1;g.beginPath();g.moveTo(0,4);g.quadraticCurveTo(32,12,64,4);g.stroke();const cols=['#e84a4a','#4a8ae8','#fff','#f0d040','#e87ad0','#7ad07a'];let x=3;while(x<58){const w=6+(rnd()*9|0),h=10+(rnd()*22|0),yy=6+Math.sin(x/64*Math.PI)*6;g.fillStyle=cols[(rnd()*cols.length)|0];g.fillRect(x,yy,w,h);if(rnd()<.4)g.fillRect(x-2,yy,w+4,5);x+=w+2}},
 fe:g=>{g.strokeStyle='#eee';g.lineWidth=1;g.beginPath();g.moveTo(0,4);g.quadraticCurveTo(32,16,64,4);g.stroke();for(let x=2;x<62;x+=7){const y=4+Math.sin(x/64*Math.PI)*8;g.fillStyle=(x/7|0)%2?'#3aa0e8':'#ffffff';g.beginPath();g.moveTo(x,y);g.lineTo(x+6,y);g.lineTo(x+3,y+9);g.fill()}},
 pm:g=>{g.fillStyle='#8a6a3a';for(let y=14;y<64;y+=3){g.fillRect(30+Math.sin(y/14)*2,y,5,3);g.fillStyle=y%6?'#7a5a2a':'#9a7a4a'}g.fillStyle='#2f8a3a';for(let a=0;a<9;a++){const an=a/9*6.28;g.save();g.translate(32,14);g.rotate(an);g.beginPath();g.ellipse(14,4,15,3.5,.3,0,7);g.fill();g.restore()}g.fillStyle='#1f6a2a';g.beginPath();g.arc(32,14,5,0,7);g.fill();g.fillStyle='#8a5a2a';g.fillRect(30,16,3,3);g.fillRect(34,15,3,3)},
 N:g=>{ // fountain with bronze sea god and trident
   g.fillStyle='#d8d0c4';g.fillRect(2,52,60,12);g.fillStyle='#b8b0a4';g.fillRect(2,52,60,2);g.fillStyle='#5aa0c0';g.fillRect(4,54,56,3);
   g.fillStyle='#e0d8cc';g.fillRect(18,34,28,18);g.fillStyle='#c8c0b4';g.fillRect(14,44,36,8);g.fillStyle='#3a5a4a';for(const x of[16,44]){g.beginPath();g.arc(x,44,3,0,7);g.fill()}
   g.fillStyle='#9ad0e8';g.fillRect(12,46,2,6);g.fillRect(50,46,2,6);
   g.fillStyle='#4a5a3a';g.fillRect(28,14,9,20);g.beginPath();g.arc(32,11,4,0,7);g.fill();g.fillRect(24,30,6,4);g.fillRect(35,30,6,4);
   g.fillRect(36,12,10,3);g.fillRect(43,4,2,22);g.fillRect(40,4,2,4);g.fillRect(46,4,2,4);g.fillRect(43,2,2,3);g.fillRect(20,16,8,3);g.fillStyle='#6a7a52';g.fillRect(29,15,3,14)}
};

export function mk(k,frames=1){const n=[],hurt=[],can=[];for(let f=0;f<frames;f++){stato.seed=k.charCodeAt(0)*97+f;const c=canvasOf(64,64,g=>DRAW[k](g,f));can.push(c);n.push(new Uint32Array(c.getContext('2d').getImageData(0,0,64,64).data.buffer));
  const hc=canvasOf(64,64,g=>{g.drawImage(c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(255,255,255,.8)';g.fillRect(0,0,64,64)});hurt.push(new Uint32Array(hc.getContext('2d').getImageData(0,0,64,64).data.buffer))}
  const dc=canvasOf(64,64,g=>{g.translate(0,44);g.scale(1,.32);g.drawImage(can[0],0,0);g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(30,14,14,.6)';g.fillRect(0,0,64,64)});
  return{n,hurt,can,dead:new Uint32Array(dc.getContext('2d').getImageData(0,0,64,64).data.buffer)}}

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.facade=facade;
}

// run once, in the order listed in main.js
export function avvia(){
towerTex=texOf(64,64,g=>{brickRows(g,0,0,64,64,'#7a3a22','#4a2416',4,9);g.fillStyle='#120806';for(let i=0;i<6;i++)g.fillRect(rnd()*60|0,rnd()*60|0,3,3);g.fillStyle='#0a0404';g.fillRect(29,18,5,16);g.fillStyle='#ffcf6b';g.fillRect(30,26,3,4)});
// ================= floor / ceiling textures =================
COB=texOf(64,64,g=>{g.fillStyle='#2a2422';g.fillRect(0,0,64,64);for(let y=0;y<8;y++)for(let x=0;x<9;x++){g.fillStyle=hex('#6a5e58',(rnd()*40-20)|0);g.fillRect(x*8+(y%2?4:0)-4+1,y*8+1,7,6);g.fillStyle='#ffffff14';g.fillRect(x*8+(y%2?4:0)-3,y*8+1,4,1)}});
TERR=texOf(64,64,g=>{g.fillStyle='#b4604c';g.fillRect(0,0,64,64);speck(g,0,0,64,64,900,['#f4e2c8','#3a1a12','#e3a43c','#7a2a1a']);g.fillStyle='#7a2a1a';g.fillRect(0,0,64,3);g.fillRect(0,0,3,64);g.fillStyle='#e9dcc4';g.fillRect(3,3,58,1);g.fillRect(3,3,1,58)});
SLAB=texOf(64,64,g=>{g.fillStyle='#5a4642';g.fillRect(0,0,64,64);for(let y=0;y<4;y++)for(let x=-1;x<2;x++){g.fillStyle=hex('#b0928a',(rnd()*24-12)|0);g.fillRect(x*32+(y%2?16:0)+1,y*16+1,31,15)}speck(g,0,0,64,64,300,['#0002','#fff2'])});
TRACK=texOf(64,64,g=>{g.fillStyle='#38373c';g.fillRect(0,0,64,64);speck(g,0,0,64,64,700,['#4a494e','#2a292e','#55545a']);for(const y of[17,44]){g.fillStyle='#1a1a1c';g.fillRect(0,y-1,64,5);g.fillStyle='#c8ccd4';g.fillRect(0,y,64,2);g.fillStyle='#8a8e96';g.fillRect(0,y+2,64,1)}});
VAULT=texOf(64,64,g=>{const gr=g.createRadialGradient(32,32,2,32,32,44);gr.addColorStop(0,'#f2d29a');gr.addColorStop(.6,'#c4904e');gr.addColorStop(1,'#7a4a22');g.fillStyle=gr;g.fillRect(0,0,64,64);g.strokeStyle='#8a5a2a';g.lineWidth=1.5;g.beginPath();g.moveTo(0,0);g.lineTo(64,64);g.moveTo(64,0);g.lineTo(0,64);g.stroke();g.fillStyle='#5a3218';g.fillRect(0,0,64,3);g.fillRect(0,0,3,64);g.fillStyle='#fff6d0';g.beginPath();g.arc(32,32,5,0,7);g.fill();g.fillStyle='#3a2a1a';g.fillRect(31,26,2,3)});
SKY=texOf(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#0b0a24');gr.addColorStop(.55,'#3b1846');gr.addColorStop(.85,'#a8402e');gr.addColorStop(1,'#e07a3a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<260;i++){g.fillStyle=`rgba(255,255,255,${rnd()*.9})`;g.fillRect(rnd()*w|0,rnd()*h*.6|0,1,1)}
  g.fillStyle='#f6e8c0';g.beginPath();g.arc(760,26,9,0,7);g.fill();g.fillStyle='#211236';g.beginPath();g.arc(765,23,8,0,7);g.fill();
  g.fillStyle='#24122a';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=8)g.lineTo(x,h-22-Math.sin(x/90)*10-Math.sin(x/37)*4-(x>300&&x<520?Math.sin((x-300)/220*Math.PI)*18:0));g.lineTo(w,h);g.fill();
  g.fillStyle='#3a1e34';g.fillRect(395,h-62,30,14);g.beginPath();g.arc(410,h-62,10,Math.PI,0);g.fill();g.fillRect(408,h-78,4,8);g.fillStyle='#ffcf6b';for(let i=0;i<5;i++)g.fillRect(398+i*6,h-56,2,3);
  g.fillStyle='#ffcf6bcc';for(let x=300;x<395;x+=3)g.fillRect(x,h-24-Math.sin((x-300)/220*Math.PI)*18,1,1);
  g.fillStyle='#160b18';for(let x=0;x<w;x+=14+(rnd()*18|0)){const hh=6+rnd()*12;g.fillRect(x,h-hh,20,hh)}
  for(const x of[120,610,880]){g.fillRect(x,h-44,6,44);g.fillRect(x-1,h-46,8,3)}
  g.fillStyle='#ffcf6b';for(let i=0;i<90;i++)g.fillRect(rnd()*w|0,h-2-(rnd()*12|0),1,1)});
SP={g:mk('g'),m:mk('m',2),d:mk('d',2),c:mk('c',2),h:mk('h'),a:mk('a'),t:mk('t',3),b:mk('b'),T:mk('T',2),B:mk('B'),K:mk('K'),L:mk('L'),N:mk('N'),s:mk('s',2),w:mk('w',2),u:mk('u',2),r:mk('r',2),pz:mk('pz',3),bt:mk('bt'),ba:mk('ba'),bx:mk('bx'),lp:mk('lp'),mk:mk('mk'),cn:mk('cn'),mz:mk('mz'),fe:mk('fe'),pm:mk('pm'),vs:mk('vs'),ln:mk('ln')};
}

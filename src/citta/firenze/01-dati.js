import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {pick2} from '../palermo/01-dati.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, isolati, furnish, miniDoor} from '../piante/01-comune.js';

export let FIWATER;
let FISKY;
// ================= Firenze: textures, sprites and the town plan =================
const fiShut=['#3f5a3a','#4a3a2a','#2f4a44','#6a4a2e'];

function fiUpper(g,base){g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,900,['#0002','#fff2','#0001','#6a4a2a14']);
  g.fillStyle='#8c8478';g.fillRect(0,0,64,3);g.fillStyle='#0003';g.fillRect(0,3,64,1.5);g.fillStyle='#9a9286';g.fillRect(0,32,64,2.5);
  for(const y of[9,40]){const sc=fiShut[rnd()*4|0];for(const x of[10,40]){g.fillStyle='#8c8478';g.fillRect(x-2,y-2,18,25);g.beginPath();g.arc(x+7,y-1,9,Math.PI,0);if(y<20)g.fill();
      const shut=rnd()<.3;g.fillStyle=shut?sc:'#1e2630';g.fillRect(x,y,14,21);
      if(shut){g.fillStyle='#0004';for(let i=y+1;i<y+21;i+=2)g.fillRect(x,i,14,.7);g.fillRect(x+6.6,y,.8,21)}else{g.fillStyle='#8fb0c8';g.fillRect(x+1,y+1,5,6);g.fillStyle='#e8dfc8';g.fillRect(x+6.6,y,.8,21);g.fillRect(x,y+9,14,.8);g.fillStyle=sc;g.fillRect(x-6,y,4.5,21);g.fillRect(x+15.5,y,4.5,21)}
      g.fillStyle='#9a9286';g.fillRect(x-4,y+21,22,2.5);
      if(rnd()<.18){g.fillStyle='#b8602a';g.fillRect(x+3,y+18,8,3);g.fillStyle=pick2(['#c8203a','#f0f0e8','#e86a20']);g.fillRect(x+2,y+15,10,3)}}}}

function fiFacade(base,lower){const t=texOf(64,128,g=>{fiUpper(g,base);
  // the ground floor in rough blocks of pietra serena
  g.fillStyle='#a89c88';g.fillRect(0,64,64,64);for(let y=64;y<124;y+=10)for(let x=((y/10)%2)*-9;x<64;x+=18){g.fillStyle=hex('#a89c88',(rnd()*24-12)|0);g.fillRect(x+.7,y+.7,16.6,8.6)}g.fillStyle='#8c8478';g.fillRect(0,63,64,3);
  const shop=(bg,title,fg,fill)=>{g.fillStyle='#5a5248';g.fillRect(8,74,48,54);g.beginPath();g.arc(32,86,24,Math.PI,0);g.fill();g.fillStyle='#1a120c';g.fillRect(11,84,42,44);fill();g.fillStyle=bg;g.fillRect(7,71,50,10);txt(g,title,32,76,title.length>11?4.4:5.4,fg,'900')};
  if(lower==='lampredotto')shop('#7a1a14','LAMPREDOTTO','#ffe8a0',()=>{const gr=g.createLinearGradient(0,84,0,128);gr.addColorStop(0,'#ffe4ac');gr.addColorStop(1,'#a8682a');g.fillStyle=gr;g.fillRect(13,86,38,42);g.fillStyle='#d8d8d8';g.fillRect(13,104,38,6);for(let i=0;i<5;i++){g.fillStyle='#d8a050';g.beginPath();g.ellipse(17+i*7.5,101,3.4,2.6,0,0,7);g.fill()}});
  else if(lower==='bistecche')shop('#20402a','BISTECCHE','#fff',()=>{g.fillStyle='#f0e8d8';g.fillRect(13,86,38,42);for(let i=0;i<3;i++){const x=32+(i-1)*12.5,y=100+(i%2)*14;g.fillStyle='#f0d8b0';g.beginPath();g.ellipse(x,y,6.4,9,.5-i*.4,0,7);g.fill();g.fillStyle='#a8202a';g.beginPath();g.ellipse(x+.4,y+.4,5,7.4,.5-i*.4,0,7);g.fill();g.fillStyle='#f4e8d0';g.fillRect(x-3.6,y-6,1.8,11);g.fillRect(x-3.6,y-1,5,1.5);g.fillStyle='#d86a70';g.fillRect(x+.5,y+2,3,1)}g.fillStyle='#8a5a2a';g.fillRect(13,88,38,2)});
  else if(lower==='pelle')shop('#5a3418','VERA PELLE','#ffe8a0',()=>{g.fillStyle='#e8dcc0';g.fillRect(13,86,38,42);for(let i=0;i<9;i++){const x=15+(i%3)*12,y=92+(i/3|0)*12;g.fillStyle=pick2(['#8a4a20','#5a2a10','#a8202a','#1a1a1a','#c89040']);g.fillRect(x,y,9,8);g.strokeStyle='#3a2410';g.lineWidth=1;g.strokeRect(x+2,y-3,5,3)}});
  else if(lower==='gelati')shop('#d8608a','GELATO ARTIGIANALE','#fff',()=>{g.fillStyle='#bfe8ee';g.fillRect(13,86,38,42);g.fillStyle='#f4f4f4';g.fillRect(13,106,38,22);for(let i=0;i<5;i++){g.fillStyle=pick2(['#8ad86a','#f0a0c0','#8a5a3a','#f8e080','#f07a3a']);g.beginPath();g.arc(17+i*7.5,105,4,Math.PI,0);g.fill()}});
  else if(lower==='portone'){g.fillStyle='#8c8478';g.beginPath();g.arc(32,92,19,Math.PI,0);g.fill();g.fillRect(13,92,38,36);g.fillStyle='#3a2414';g.beginPath();g.arc(32,92,14,Math.PI,0);g.fill();g.fillRect(18,92,28,36);g.fillStyle='#1e120a';g.fillRect(31,78,2,50);g.fillStyle='#c9a24a';g.beginPath();g.arc(28,108,1.6,0,7);g.arc(36,108,1.6,0,7);g.fill()}
  else{g.fillStyle='#4a4238';g.fillRect(10,82,44,42);g.fillStyle='#2a2018';for(const x of[18,32,46])g.fillRect(x,82,1.4,42);g.fillRect(10,96,44,1.4);g.fillRect(10,110,44,1.4);if(rnd()<.6){g.save();g.translate(32,104);g.rotate(-.1);const w=pick2(['DÉH','BOIA','GRULLO','TORNO SUBITO']);txt(g,w,0,0,w.length>6?6:9,'#111','900');txt(g,w,-1,-1,w.length>6?6:9,pick2(['#f0d040','#f05a5a','#c8a0f0']),'900');g.restore()}}
  g.fillStyle='#8a8272';g.fillRect(0,124,64,4)});t.lay='na';return t}

function fiArch(base){const t=texOf(64,128,g=>{fiUpper(g,base);g.clearRect(0,64,64,64);g.fillStyle='#d8d0c0';g.fillRect(0,64,64,64);g.fillStyle='#8c8478';g.fillRect(0,64,64,4);
  g.globalCompositeOperation='destination-out';g.beginPath();g.arc(32,96,25,Math.PI,0);g.lineTo(57,128);g.lineTo(7,128);g.fill();g.globalCompositeOperation='source-over';g.strokeStyle='#8c8478';g.lineWidth=2.5;g.beginPath();g.arc(32,96,26,Math.PI,0);g.stroke();g.fillStyle='#8c8478';g.fillRect(0,95,7,3);g.fillRect(57,95,7,3)});t.lay='na';return t}

// marble of the Duomo: white, with green and pink inlays
function fiMarble(kind,open){return texOf(64,128,g=>{g.fillStyle='#f4efe4';g.fillRect(0,0,64,128);speck(g,0,0,64,128,700,['#0001','#fff3','#a8988818']);const G='#2e5a48',R='#c8786a';
  for(const y of[0,30,62,94,122]){g.fillStyle=G;g.fillRect(0,y,64,3);g.fillStyle=R;g.fillRect(0,y+4,64,1.6)}
  const panel=(x,y,w,h)=>{g.strokeStyle=G;g.lineWidth=2;g.strokeRect(x,y,w,h);g.strokeStyle=R;g.lineWidth=1.4;g.strokeRect(x+3,y+3,w-6,h-6)};
  for(const y of[9,39])for(const x of[5,37])panel(x,y,22,18);
  if(kind==='door'){g.fillStyle=G;g.beginPath();g.moveTo(4,74);g.lineTo(32,50);g.lineTo(60,74);g.fill();g.fillStyle='#f4efe4';g.beginPath();g.moveTo(12,72);g.lineTo(32,55);g.lineTo(52,72);g.fill();g.fillStyle=R;g.beginPath();g.arc(32,66,4,0,7);g.fill();
    g.fillStyle=G;g.fillRect(9,74,46,54);g.fillStyle=open?'#ffc060':'#5a3a1a';g.fillRect(13,82,38,46);g.beginPath();g.arc(32,84,19,Math.PI,0);g.fill();
    if(open){g.fillStyle='#fff0c0';g.fillRect(25,80,14,48);g.fillStyle='#5a3a1a';g.fillRect(13,82,7,46);g.fillRect(44,82,7,46)}else{g.fillStyle='#2a1a0a';g.fillRect(31,66,2,62);g.fillStyle='#c9a24a';for(const y of[86,100,114])for(const x of[16,34])g.fillRect(x,y,13,9);g.fillStyle='#7a5a20';for(const y of[86,100,114])for(const x of[16,34])g.fillRect(x+3,y+2,7,5)}}
  else for(const x of[9,39]){g.fillStyle=G;g.fillRect(x,76,16,40);g.beginPath();g.arc(x+8,76,8,Math.PI,0);g.fill();g.fillStyle='#1e2a38';g.fillRect(x+4,78,8,36);g.beginPath();g.arc(x+8,78,4,Math.PI,0);g.fill()}})}

// Santa Maria Novella and Santa Croce: a pediment, a rose window and a portal
const fiChurch=(stripe,accent)=>texOf(64,128,g=>{g.fillStyle='#f2ecdf';g.fillRect(0,0,64,128);speck(g,0,0,64,128,600,['#0001','#fff3']);for(let y=4;y<128;y+=12){g.fillStyle=stripe;g.fillRect(0,y,64,2.4)}
  g.fillStyle=accent;g.beginPath();g.moveTo(0,26);g.lineTo(32,3);g.lineTo(64,26);g.fill();g.fillStyle='#f2ecdf';g.beginPath();g.moveTo(9,24);g.lineTo(32,8);g.lineTo(55,24);g.fill();
  g.fillStyle=accent;g.beginPath();g.arc(32,45,13,0,7);g.fill();g.fillStyle='#2a3a68';g.beginPath();g.arc(32,45,9,0,7);g.fill();g.strokeStyle='#e8c050';g.lineWidth=1;for(let i=0;i<8;i++){g.beginPath();g.moveTo(32,45);g.lineTo(32+Math.cos(i*.785)*9,45+Math.sin(i*.785)*9);g.stroke()}
  g.fillStyle=accent;g.beginPath();g.arc(32,92,17,Math.PI,0);g.fill();g.fillRect(15,92,34,36);g.fillStyle='#3a2414';g.beginPath();g.arc(32,92,11,Math.PI,0);g.fill();g.fillRect(21,92,22,36)});

// rough brown stone of Palazzo Vecchio and Palazzo Pitti
const fiRustic=(tone,win)=>texOf(64,128,g=>{g.fillStyle='#6a5a44';g.fillRect(0,0,64,128);for(let y=0;y<128;y+=9)for(let x=((y/9)%2)*-10;x<64;x+=20){g.fillStyle=hex(tone,(rnd()*36-18)|0);g.fillRect(x+1,y+1,18,7.4);g.fillStyle='#fff2';g.fillRect(x+2,y+1.5,16,1.4)}speck(g,0,0,64,128,700,['#0002','#fff1']);
  if(win)for(const y of[24,68]){for(const x of[14,38]){g.fillStyle='#d8c8a0';g.fillRect(x-2,y-2,16,27);g.beginPath();g.arc(x+6,y-1,8,Math.PI,0);g.fill();g.fillStyle='#22262e';g.fillRect(x,y,12,23);g.beginPath();g.arc(x+6,y,6,Math.PI,0);g.fill();g.fillStyle='#d8c8a0';g.fillRect(x+5.4,y-4,1.2,27)}}});

// the Uffizi: grey stone frames on white plaster
const fiUffizi=()=>{const t=texOf(64,128,g=>{g.fillStyle='#ece4d2';g.fillRect(0,0,64,128);speck(g,0,0,64,128,600,['#0001','#fff3']);g.fillStyle='#8c8478';for(const y of[0,22,56,88])g.fillRect(0,y,64,4);for(const x of[0,30,60])g.fillRect(x,0,4,128);
  for(const y of[30,64])for(const x of[10,40]){g.fillStyle='#8c8478';g.fillRect(x-2,y-2,18,22);g.beginPath();g.moveTo(x-3,y-2);g.lineTo(x+7,y-8);g.lineTo(x+17,y-2);g.fill();g.fillStyle='#22262e';g.fillRect(x,y,14,18);g.fillStyle='#ece4d2';g.fillRect(x+6.4,y,1.2,18)}
  g.fillStyle='#22262e';for(const x of[6,37]){g.fillRect(x,100,20,28);g.beginPath();g.arc(x+10,100,10,Math.PI,0);g.fill()}});return t};

const fiFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=0;x<cells;x++){g.fillStyle=hex(tone,(rnd()*22-11)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2);if(y%2&&x===cells-1)g.fillRect(.6,y*s+.6,s/2-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff2'])});

// run once, in the order listed in main.js
export function avvia(){
FIWATER=texOf(64,64,g=>{g.fillStyle='#5a7a4a';g.fillRect(0,0,64,64);for(let i=0;i<90;i++){g.fillStyle=rnd()<.5?'#86a468':'#465f3c';g.fillRect(rnd()*64,rnd()*64,3+rnd()*9,1.2)}});
FISKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4a86c8');gr.addColorStop(.55,'#a8c8e4');gr.addColorStop(.86,'#f6e2c0');gr.addColorStop(1,'#eccc9c');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const sx=1.9/6.2832*w,sg=g.createRadialGradient(sx,60,2,sx,60,90);sg.addColorStop(0,'rgba(255,244,214,1)');sg.addColorStop(.2,'rgba(255,224,170,.6)');sg.addColorStop(1,'rgba(255,210,150,0)');g.fillStyle=sg;g.fillRect(sx-90,0,180,140);
  const hz=h-8;for(const [col,base,amp]of[['#9aa4b4',14,14],['#7a8a62',6,10]]){g.fillStyle=col;g.beginPath();g.moveTo(0,hz+2);for(let x=0;x<=w;x+=32)g.lineTo(x,hz-base-rnd()*amp);g.lineTo(w,hz+2);g.fill()}
  for(let i=0;i<70;i++){const x=rnd()*w;g.fillStyle='#2e4a30';g.beginPath();g.ellipse(x,hz-8,1.8,7+rnd()*4,0,0,7);g.fill()}
  g.fillStyle='#d8b88c';g.fillRect(0,hz+2,w,8)});
Object.assign(DRAW,{
 cal:(g,f)=>{const s=f?3:0;g.fillStyle='#f0e8d8';g.fillRect(23,46,7,14-s);g.fillRect(35,46,7,11+s);for(const [x,c]of[[19,'#c8202a'],[33,'#f0c830']]){g.fillStyle=c;g.beginPath();g.ellipse(x+6,42,9,8,0,0,7);g.fill()}
   g.fillStyle='#d89470';g.beginPath();g.moveTo(17,20);g.lineTo(47,20);g.lineTo(40,40);g.lineTo(24,40);g.fill();g.fillRect(10,20,8,18);g.fillRect(46,20,8,18);g.fillStyle='#2a1a10';g.fillRect(28,25,8,2);g.fillStyle='#d89470';g.beginPath();g.arc(32,13,8,0,7);g.fill();g.fillStyle='#1a100a';g.fillRect(26,15,12,7);g.fillRect(27,11,3,2);g.fillRect(34,11,3,2)},
 mac:(g,f)=>{g.fillStyle='#3a3a42';g.fillRect(24,46,6,13);g.fillRect(34,46,6,13-(f?3:0));g.fillStyle='#e8e4da';g.fillRect(18,20,28,28);g.fillStyle='#c8202a';for(let x=18;x<46;x+=6)g.fillRect(x,20,3,28);g.fillStyle='#f4f4f0';g.fillRect(22,28,20,22);g.fillStyle='#8a1018';g.fillRect(26,34,6,5);g.fillRect(34,42,4,4);
   g.fillStyle='#e8a080';g.beginPath();g.arc(32,13,9,0,7);g.fill();g.fillStyle='#4a2a18';g.fillRect(24,16,16,4);g.fillStyle='#f4f4f0';g.fillRect(23,2,18,6);g.fillStyle='#e8a080';g.fillRect(9,22,9,14);g.fillStyle='#c8d0d8';g.fillRect(3,6,13,15);g.fillStyle='#6a4018';g.fillRect(8,20,3,9)},
 pel:(g,f)=>{g.fillStyle='#2a3a6a';g.fillRect(24,44,6,15);g.fillRect(34,44,6,15-(f?3:0));g.fillStyle='#6a3a1a';g.fillRect(20,20,24,27);g.fillStyle='#3a2010';g.fillRect(31,20,2,27);g.fillStyle='#d8a070';g.beginPath();g.arc(32,12,8,0,7);g.fill();g.fillStyle='#1a1010';g.fillRect(24,4,16,5);g.fillRect(27,15,10,3);
   for(const [x,y,c]of[[6,30,'#a8202a'],[46,28,'#c89040'],[10,42,'#1a1a1a'],[44,42,'#8a4a20']]){g.strokeStyle='#3a2410';g.lineWidth=2;g.strokeRect(x+3,y-5,6,6);g.fillStyle=c;g.fillRect(x,y,12,10)}},
 ame:(g,f)=>{g.fillStyle='#f2b898';g.fillRect(25,42,5,15);g.fillRect(35,42,5,15-(f?3:0));g.fillStyle='#e8e8f0';g.fillRect(23,56-0,8,4);g.fillRect(34,56-(f?3:0),8,4);g.fillStyle='#3a7ad8';g.fillRect(22,34,20,10);g.fillStyle='#f4f4f4';g.fillRect(22,21,20,14);txt(g,'ITALY',32,28,6,'#c8102e','900');
   g.fillStyle='#f0d060';g.beginPath();g.ellipse(32,15,12,13,0,0,7);g.fill();g.fillStyle='#f2b898';g.beginPath();g.arc(32,13,7,0,7);g.fill();g.fillStyle='#111';g.fillRect(26,11,12,3);g.fillStyle='#f2b898';g.fillRect(14,24,8,4);g.fillStyle='#e8f4f8';g.fillRect(7,17,10,11);g.fillStyle='#ff6a1a';g.fillRect(8,20,8,8);g.fillRect(11,28,2,6)},
 cnt:g=>{g.translate(32,32);g.rotate(-.5);g.fillStyle='#b8782a';g.beginPath();g.ellipse(0,0,26,12,0,0,7);g.fill();g.fillStyle='#e8b860';g.beginPath();g.ellipse(0,0,21,8,0,0,7);g.fill();g.fillStyle='#8a5020';for(const [x,y]of[[-12,0],[-2,-3],[8,2],[15,-1]]){g.beginPath();g.ellipse(x,y,3.4,2.4,0,0,7);g.fill()}g.setTransform(1,0,0,1,0,0)},
 cbx:g=>{g.fillStyle='#a8703a';g.fillRect(12,30,40,26);g.fillStyle='#c89050';g.fillRect(12,30,40,6);for(const [x,y]of[[18,26],[28,22],[38,27],[24,30],[34,30]]){g.fillStyle='#e8b860';g.beginPath();g.ellipse(x+4,y,9,5,-.4,0,7);g.fill()}txt(g,'CANTUCCI',32,46,7,'#fff','900')},
 lam:g=>{g.fillStyle='#e8b060';g.beginPath();g.ellipse(32,22,24,14,0,Math.PI,0);g.fill();g.fillStyle='#4a8a3a';g.fillRect(9,22,46,5);g.fillStyle='#8a4a34';g.fillRect(11,27,42,9);g.fillStyle='#e82a1a';g.fillRect(16,31,8,3);g.fillRect(36,28,9,3);g.fillStyle='#d89a48';g.beginPath();g.ellipse(32,36,23,11,0,0,Math.PI);g.fill()},
 bis:g=>{g.fillStyle='#8a5a2a';g.beginPath();g.ellipse(32,36,29,20,0,0,7);g.fill();g.fillStyle='#5a2a14';g.beginPath();g.ellipse(32,33,23,16,0,0,7);g.fill();g.fillStyle='#b8404a';g.beginPath();g.ellipse(37,34,11,9,0,0,7);g.fill();g.fillStyle='#f4e8d0';g.fillRect(17,19,5,29);g.fillRect(17,31,24,4)},
 luc:g=>{g.strokeStyle='#b8c0c8';g.lineWidth=6;g.beginPath();g.arc(32,26,13,Math.PI,0);g.lineTo(45,34);g.moveTo(19,26);g.lineTo(19,34);g.stroke();g.fillStyle='#e8b830';g.fillRect(12,30,40,28);g.fillStyle='#c8102e';g.beginPath();g.arc(26,40,5,0,7);g.arc(36,40,5,0,7);g.fill();g.beginPath();g.moveTo(21,42);g.lineTo(31,54);g.lineTo(41,42);g.fill()}});
Object.assign(SP,{cal:mk('cal',2),mac:mk('mac',2),pel:mk('pel',2),ame:mk('ame',2),cnt:mk('cnt'),cbx:mk('cbx'),lam:mk('lam'),bis:mk('bis'),luc:mk('luc')});
Object.assign(BEH,{cal:'k',mac:'i',pel:'w',ame:'i'});
Object.assign(ST,{cal:{hp:4,sp:1.8,dmg:11,z:0,hs:1.02,ws:.7},mac:{hp:4,sp:1.2,dmg:9,z:0,hs:1,ws:.7},pel:{hp:3,sp:1.7,dmg:5,z:0,hs:1,ws:.6},ame:{hp:2,sp:1.5,dmg:6,z:0,hs:.97,ws:.55}});
Object.assign(COLS,{cal:[0xff2028d0,0xff30c8f0,0xff7094d8,0xff101018],mac:[0xff2020c0,0xfff0f4f4,0xff30209a,0xffd8d0c8],pel:[0xff1a3a7a,0xff2a5aa0,0xff1a1a1a,0xff3090c8],ame:[0xff1a7af0,0xfff4f4f4,0xff60d0f0,0xffd87a3a],cnt:[0xff60b8e8,0xff2878b8,0xffa0e0f8],mn:[0xff1a7af0,0xffd8e0e8,0xff30a0ff,0xffffffff]});
CITIES.fi={id:'fi',name:'Firenze',ht:{w:3.4,M:4.6,X:4.6,N:4.2,K:4.2,V:5,U:3.8,T:3.6},wh:{a:3,b:3,c:3,d:3,w:3.4,M:4.6,X:4.6,N:4.2,K:4.2,V:5,U:3.8,T:3.6,W:.4},full:'wMXNKVUT',noShop:'wMXNKVUT',colCol:0xd8d0c0,day:true,fog:[240,226,204],fogD:34,sunA:.9,balconi:0,sunE:.6,sunC:0xfff4e2,luce:{ombra:[.66,.68,.8],sole:[1.14,1.07,.92]},
  fogC:0xecdcc4,fogN:14,fogF:52,bgC:0xa8c8e4,sunI:2.4,hemiI:1.45,expo:.9,wet:0,lay:'na',covSun:()=>.3,facades:'abcd',hazard:'ztl',wz:.3,ammoN:30,drop:.4,w:60,h:58,tr:14,
  build(){const {m,set,rect,street,portico}=pen();
    // ---- Santa Maria Novella, facade south on its square
    rect(4,11,15,18,'q');rect(5,4,13,10,'N');street([[3,3],[3,20]],1);street([[3,3],[15,3]],1);street([[15,3],[15,20]],1);
    // ---- San Lorenzo and the leather market in the lanes around it
    rect(23,3,29,7,'w');rect(22,8,30,9,'q');rect(17,2,20,11,'q');street([[21,2],[34,2]],1);street([[31,2],[32,11]],1);street([[15,6],[17,6]],1);
    // ---- Piazza del Duomo: the Baptistery, the cathedral with its marble flanks, the campanile
    rect(19,11,48,23,'q');rect(30,14,44,19,'M');set(30,17,'X');rect(30,20,31,21,'M');rect(22,15,24,18,'Z');
    street([[19,9],[19,11]],2);street([[27,9],[27,11]],2);street([[36,2],[36,11]],1);street([[44,3],[44,11]],1);street([[36,3],[55,3]],1);
    // ---- the streets to the west and east
    street([[15,13],[19,13]],2);street([[15,20],[19,21]],1);street([[48,17],[55,17],[55,3]],1);street([[48,22],[57,26],[57,46]],1);
    // ---- Piazza della Repubblica, Via Roma and Via dei Calzaiuoli
    rect(16,27,23,33,'q');street([[21,23],[21,27]],2);portico([[15,28],[15,33]],1);street([[2,30],[16,30]],2);street([[2,22],[2,46]],1);street([[9,19],[9,46]],1);
    street([[28,23],[28,35]],3);street([[23,30],[28,30]],1);street([[21,33],[21,47]],2);street([[9,39],[21,39]],1);
    street([[36,23],[36,35]],1);street([[44,23],[44,46]],1);street([[28,29],[57,29]],1);
    // ---- Piazza della Signoria and Palazzo Vecchio
    rect(25,35,35,41,'q');rect(36,36,41,42,'V');street([[35,35],[44,35]],2);street([[42,36],[42,46]],1);
    // ---- the Uffizi: two long wings and the piazzale down to the river
    rect(30,42,32,46,'q');rect(27,42,29,46,'U');rect(33,42,35,46,'U');street([[25,41],[25,46]],2);
    // ---- Santa Croce
    rect(45,31,52,39,'q');rect(53,32,56,38,'K');street([[44,35],[45,35]],2);street([[44,42],[57,42]],1);
    // ---- the Lungarno, the Arno and its bridges
    rect(1,47,58,48,'.');rect(0,49,59,52,'W');rect(1,53,58,53,'.');
    rect(20,49,23,52,'.');rect(6,49,7,52,'.');rect(46,49,47,52,'.');
    // ---- Oltrarno: Via Guicciardini, Palazzo Pitti, Santo Spirito
    street([[21,53],[21,56]],2);rect(11,54,18,55,'q');rect(11,56,18,56,'T');street([[2,55],[57,55]],1);street([[7,53],[7,55]],2);street([[46,53],[46,55]],2);street([[33,53],[33,55]],1);
    return isolati(skin(m,3120,'a','b','c','d'),'abcd')},
  signs:[[10,11,['SANTA MARIA','NOVELLA']],[22,10,['PIAZZA','SAN LORENZO']],[20,3,['MERCATO','CENTRALE']],[25,12,['PIAZZA DEL','DUOMO']],[29,27,['VIA DEI','CALZAIUOLI']],[18,26,['PIAZZA DELLA','REPUBBLICA']],[26,34,['PIAZZA DELLA','SIGNORIA']],[48,30,['PIAZZA','SANTA CROCE']],[14,47,['LUNGARNO','']],[24,48,['PONTE','VECCHIO']],[13,54,['PIAZZA','PITTI']],[30,47,['GALLERIA','DEGLI UFFIZI']]],
  graf:[[29,31,['O BISCHERO','']],[16,24,['LA BISTECCA','AL SANGUE!']],[41,30,['FIRENZE AI','FIORENTINI']],[10,35,['BOIA DÉH','']],[45,40,['CALCIO','STORICO']],[36,28,['VERA PELLE?','MAH']],[4,30,['TURISTA','TORNA A CASA']],[33,54,['DIACCIO','MARMATO']]],
  tex(){stato.seed=51;const F=b=>[fiFacade(b,'lampredotto'),fiFacade(b,'bistecche'),fiFacade(b,'portone'),fiFacade(b,'pelle'),fiFacade(b,'gelati'),fiFacade(b,'shut'),fiFacade(b,'portone')];
    return{WT:{a:F('#e2b86a'),b:F('#d89a62'),c:F('#e8d4a8'),d:F('#c88060'),w:[fiRustic('#c8a874',true),fiRustic('#c8a874',false)],M:[fiMarble('wall'),fiMarble('wall')],X:[fiMarble('door',false),fiMarble('door',true)],
        N:[fiChurch('#2e5a48','#2e5a48')],K:[fiChurch('#c8786a','#2e5a48')],V:[fiRustic('#b89868',true),fiRustic('#b89868',false),fiRustic('#b89868',true)],U:[fiUffizi()],T:[fiRustic('#c09458',true)]},
      ARCH:[fiArch('#e2b86a'),fiArch('#e8d4a8')],SHOPS:['lampredotto','bistecche','pelle','gelati'].map(k=>texOf(64,64,g=>{const c=fiFacade('#d89a62',k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[fiFacade('#e2b86a','shut')],
      plaque:l=>texOf(64,128,g=>{const t=fiFacade('#e8d4a8','portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4f0ea';g.fillRect(5,41,54,l[1]?19:12);g.strokeStyle='#8a2a1a';g.strokeRect(6.5,42.5,51,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?47+i*7.5:47,s.length>11?4.2:5.6,'#2a1a10','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=fiFacade('#d89a62','shut');g.drawImage(t.c,0,0,64,128);g.save();g.translate(32,100);g.rotate(-.09);l.forEach((s,i)=>{if(!s)return;const z=s.length>9?5.6:s.length>6?7:11;txt(g,s,0,i*11-4,z,'#111','900');txt(g,s,-1,i*11-5,z,i?'#f0d040':'#f4f4f4','900')});g.restore()})}},
  arch:(x,y)=>stato.ARCH[hsh(x,y)%2],floors:[fiFloor('#9a948c','#6e6860',4),fiFloor('#b8a080','#8a7456',5),fiFloor('#cfc2aa','#9c8e76',4),fiFloor('#9a948c','#6e6860',4),FIWATER],outFloor:0,vault:VAULT,sky:FISKY,
  start:{x:9.5,y:16.5,a:0},menu:{x:22.5,y:17,a:0},exit:{x:30,y:17,label:'il Duomo'},
  npcs:[[26.5,13,26.5,22],[46,33,51,38]],
  lights:[],shot:'cnt',bolt:'mn',hpS:'lam',amS:'cbx',icon:'bis',band:['#6a2a8a','#f4f4f2','#6a2a8a'],noCorpse:'',
  mus:{bpm:126,bass:[50,50,55,57,50,45,57,50],arp:[[74,78,81,78],[74,78,81,83],[79,83,86,83],[81,85,88,85],[74,78,81,86],[69,73,76,81],[73,76,81,85],[74,78,81,78]]},
  mini(mg,s){mg.fillStyle='#f0e8d8';mg.fillRect(30*s,14*s,15*s,6*s);mg.fillRect(22*s,15*s,3*s,4*s);mg.fillStyle='#c86a40';mg.beginPath();mg.arc(42*s,17*s,3.2*s,0,7);mg.fill();mg.fillStyle='#b89868';mg.fillRect(36*s,36*s,6*s,7*s);miniDoor(mg,s,stato.C)},
  legend:[['cal','Calciante del calcio storico'],['mac','Macellaio della fiorentina'],['pel','Pellettiere di San Lorenzo'],['ame','Studentessa in Erasmus']],
  kill:{cal:['Il calciante esce in barella, felice','Fallo! Ma l’arbitro non ha visto','Placcato il placcatore'],mac:['La bistecca ben cotta ha vinto','Il macellaio chiude per ferie','Mannaia a riposo'],pel:['Saldi di fine attività','Vera pelle… d’oca','La borsa è tornata sul banco'],ame:['Spritz rovesciato, Erasmus finito','«Oh my God!» e torna in Ohio','I tacchi hanno ceduto sul lastricato']},
  brag:['Oh my God, so cute!'],
  boarHit:['Placcato da un calciante!','Spallata da calcio storico!','Il calciante non fa prigionieri!'],
  furti:['Vera pelle, amico! Me la paghi in cantucci!',"L'è vera pelle, te lo giuro sulla mi' nonna!",'Un portafoglio? Tanto ti resta vòto!','Sconto fiorentino: paghi doppio!'],
  steal:n=>{const q=frase(CITIES.fi.furti);talk(q,'pel');return n?`«${q}» Ti ha fregato ${n} cantucci per una borsa di finta pelle`:`«${q}» Non avevi niente: si è offeso`},
  col:{mdl:'lucchetto',sc:.8,lab:'Lucchetti',emo:'🔒',one:'Lucchetto dell’amore',many:'lucchetti',pts:[[3,3],[18,3],[50,3],[57,44],[2,45],[21,51],[46,55]],
    got:n=>n?`Lucchetto staccato! Ne mancano ${n}`:'',lines:['Tanto si sono lasciati','Il Ponte Vecchio ringrazia','Un amore in meno, pazienza','Chiave buttata in Arno, eh?']},
  txt:{tag:'Lampredotto, bistecche e cantucci',blurb:'Stacca i 7 lucchetti dell’amore e il portone del Duomo si aprirà.',
    go:'Via, si va!',coverS:'Sotto la loggia',coverT:'Al riparo',ammo:'Cantucci',noAmmo:'Cantucci finiti! Cerca un altro sacchetto',ammoPick:'Sacchetto di cantucci: +30',hpPick:'Lampredotto con la salsa verde! +30 salute',hpPick2:'Bistecca alla fiorentina, al sangue! Salute piena',
    obj:n=>`Stacca ancora ${n} lucchetti per aprire il Duomo`,open:'Il Duomo è aperto: entra dal portone',opened:'Tutti i lucchetti staccati! Il Duomo si è aperto',all:'Piazze libere: Firenze respira!',
    winT:'Firenze è salva',win:(tm,k,t)=>`Sei entrato in Duomo in ${tm}, con i 7 lucchetti staccati e ${k} nemici eliminati su ${t}. Stasera bistecca, e guai a chiederla ben cotta.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. «Maremma impestata, che figura». Riprova.`}};
furnish(CITIES.fi,{seed:512,props:{views:[[22.5,17,0]]},
  coll:[[3,3],[18,3],[50,3],[57,44],[2,45],[21,51],[46,55]],
  foes:[['cal',8],['mac',7],['pel',7],['ame',9]],pick:[['h',10],['r',2],['a',18]],lamps:30,
  obs(ob){ob('fneptune',34.2,36,.7,1.9,1.6);ob('fcol',19.5,30.5,.45,2.4,1);
    for(const [x,y]of[[17.6,3.6],[17.6,6.8],[17.6,10],[20.4,5],[20.4,8.4],[23,8.8],[29,8.8]])ob('fbanco',x,y,.4,1,1.1);
    ob('fcarro',48.5,20.5,.5,1.2,1.3);ob('fbanco',26.4,39.6,.4,1,1.1);
    for(const [x,y]of[[12.5,17],[7,13],[46.5,37.6],[13,54.6]])ob('mz',x,y,.22,.6,.9)}});
}

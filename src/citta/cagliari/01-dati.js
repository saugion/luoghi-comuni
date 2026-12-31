import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick} from '../milano/01-dati.js';
import {talk, frase} from '../../motore/03-voci.js';
import {pick2} from '../palermo/01-dati.js';
import {WAKE, hsh} from '../../motore/03b-carica-mappa.js';
import {AC, SFX, snd} from '../../motore/04-stato-audio-input.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, isolati, furnish} from '../piante/01-comune.js';

export let CAWATER;
let CASKY;
// ================= Cagliari: textures, sprites and the city =================
const caShut=['#2f6a52','#6a4024','#2a5a78','#7a2e22'];

function caUpper(g,base){g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,900,['#0002','#fff2','#0001','#7a4a2a14']);
  for(let i=0;i<5;i++){g.fillStyle=rnd()<.6?'#00000010':'#ffffff18';g.beginPath();g.ellipse(rnd()*64,rnd()*64,5+rnd()*12,4+rnd()*9,rnd()*3,0,7);g.fill()}
  g.fillStyle='#efe6d2';g.fillRect(0,0,64,4);g.fillStyle='#0003';g.fillRect(0,4,64,1.5);g.fillStyle='#efe6d2';g.fillRect(0,32,64,2);
  for(const y of[10,41]){const sc=caShut[rnd()*4|0];for(const x of[10,40]){g.fillStyle='#f2ead6';g.fillRect(x-1.5,y-2,17,23);const shut=rnd()<.3;g.fillStyle=shut?sc:'#1e2630';g.fillRect(x,y,14,21);
      if(shut){g.fillStyle='#0004';for(let i=y+1;i<y+21;i+=2)g.fillRect(x,i,14,.7);g.fillRect(x+6.6,y,.8,21)}else{g.fillStyle='#8fb0c8';g.fillRect(x+1,y+1,5,6);g.fillStyle='#f2ead6';g.fillRect(x+6.6,y,.8,21);g.fillStyle=sc;g.fillRect(x-6,y,4.5,21);g.fillRect(x+15.5,y,4.5,21)}
      // wrought iron balcony
      g.fillStyle='#1c1c20';g.fillRect(x-4,y+13,22,1);for(let i=x-4;i<=x+18;i+=2.4)g.fillRect(i,y+13,.6,9);g.fillStyle='#efe6d2';g.fillRect(x-5,y+22,24,2);
      if(rnd()<.35){g.fillStyle='#b8602a';g.fillRect(x+1,y+18,4,4);g.fillStyle=pick2(['#e8304a','#f07ab0','#f0a020']);g.fillRect(x,y+15,6,3)}
      else if(rnd()<.2)for(let k=0;k<4;k++){g.fillStyle=pick2(['#f4f4f4','#d83a3a','#3a7ad8','#f0d040']);g.fillRect(x-3+k*5,y+14,4,6+rnd()*3)}}}}

function caFacade(base,lower){const t=texOf(64,128,g=>{caUpper(g,base);
  g.fillStyle=hex(base,-18);g.fillRect(0,64,64,64);speck(g,0,64,64,64,300,['#0003','#fff1']);g.fillStyle='#efe6d2';g.fillRect(0,64,64,3);
  const shop=(bg,title,fg,fill)=>{g.fillStyle='#efe6d2';g.fillRect(7,73,50,55);g.fillStyle='#1a120c';g.fillRect(10,82,44,46);fill();g.fillStyle=bg;g.fillRect(6,70,52,9);txt(g,title,32,74.8,title.length>10?4.6:5.6,fg,'900')};
  if(lower==='bar')shop('#1a6a4a','BAR SA MURRA','#ffe8a0',()=>{const gr=g.createLinearGradient(0,82,0,128);gr.addColorStop(0,'#ffe0a0');gr.addColorStop(1,'#a8682a');g.fillStyle=gr;g.fillRect(12,84,40,44);g.fillStyle='#5a3418';g.fillRect(12,104,40,5);for(let i=0;i<8;i++){g.fillStyle=pick2(['#3a6a2a','#7a1a2a','#c8a040']);g.fillRect(14+i*4.8,90,2.6,10);g.fillRect(14.8+i*4.8,87,1,3)}});
  else if(lower==='pane')shop('#8a4a1a','PANE CARASAU','#fff',()=>{g.fillStyle='#f0d8a0';g.fillRect(12,84,40,44);for(let i=0;i<9;i++){g.fillStyle=pick2(['#d8a850','#e8c070','#c89040']);g.beginPath();g.ellipse(20+(i%3)*12,94+(i/3|0)*11,6,3.6,0,0,7);g.fill()}});
  else if(lower==='sughero')shop('#7a2a1a','SOUVENIR SARDI','#fff',()=>{g.fillStyle='#e8dcc0';g.fillRect(12,84,40,44);for(let i=0;i<12;i++){g.fillStyle=pick2(['#a8703a','#c82a3a','#2a6a8a','#f0c040','#1a1a1a']);g.fillRect(14+(i%4)*10,87+(i/4|0)*13,7,9)}g.fillStyle='#fff';g.fillRect(14,119,36,7);txt(g,'NO SABBIA!',32,122.6,4,'#c8102e','900')});
  else if(lower==='gelati')shop('#d8408a','GELATI DEL POETTO','#fff',()=>{g.fillStyle='#bfe8ee';g.fillRect(12,84,40,44);g.fillStyle='#f4f4f4';g.fillRect(12,104,40,24);for(let i=0;i<5;i++){g.fillStyle=pick2(['#8ad86a','#f0a0c0','#8a5a3a','#f8e080','#f07a3a']);g.beginPath();g.arc(17+i*7.5,103,3.6,Math.PI,0);g.fill()}});
  else if(lower==='portone'){g.fillStyle='#e8ddc0';g.fillRect(14,78,36,50);g.beginPath();g.arc(32,90,18,Math.PI,0);g.fill();g.fillStyle='#3a2a1a';g.fillRect(18,90,28,38);g.beginPath();g.arc(32,90,14,Math.PI,0);g.fill();g.fillStyle='#1e140c';g.fillRect(31,78,2,50);g.fillStyle='#c9a24a';g.beginPath();g.arc(28,106,1.6,0,7);g.arc(36,106,1.6,0,7);g.fill()}
  else{g.fillStyle='#6a7078';g.fillRect(8,76,48,52);g.fillStyle='#585e66';for(let y=78;y<128;y+=3)g.fillRect(8,y,48,1);if(rnd()<.7){g.save();g.translate(32,100);g.rotate(-.1);const w=pick2(['AJÒ','EJA','CASTEDDU','AFFITTASI','TORNO SUBITO']);txt(g,w,0,0,w.length>6?6:10,'#111','900');txt(g,w,-1,-1,w.length>6?6:10,pick2(['#f0d040','#f05a5a','#60d0f0']),'900');g.restore()}}
  g.fillStyle='#8a8272';g.fillRect(0,124,64,4)});t.lay='na';return t}

function caArch(base){const t=texOf(64,128,g=>{caUpper(g,base);g.clearRect(0,64,64,64);g.fillStyle=hex(base,-10);g.fillRect(0,64,64,64);g.fillStyle='#efe6d2';g.fillRect(0,64,64,4);g.fillRect(0,123,10,5);g.fillRect(54,123,10,5);
  g.fillStyle='#e8ddc6';g.beginPath();g.arc(32,94,27,Math.PI,0);g.lineTo(59,128);g.lineTo(5,128);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(32,94,23,Math.PI,0);g.lineTo(55,128);g.lineTo(9,128);g.fill();g.globalCompositeOperation='source-over'});t.lay='na';return t}

// the pale limestone of Castello, in big weathered blocks
function caStone(tone,extra){return texOf(64,128,g=>{g.fillStyle=tone;g.fillRect(0,0,64,128);for(let y=0;y<128;y+=8)for(let x=((y/8)%2)*-8;x<64;x+=16){g.fillStyle=hex(tone,(rnd()*26-15)|0);g.fillRect(x+.5,y+.5,15,7)}speck(g,0,0,64,128,900,['#0002','#fff2','#6a5a3a18']);
  for(let i=0;i<6;i++){g.fillStyle='#4a5a2a40';g.beginPath();g.ellipse(rnd()*64,100+rnd()*26,2+rnd()*5,1+rnd()*3,0,0,7);g.fill()}if(extra)extra(g)})}

const caDoor=open=>caStone('#d9bd84',g=>{g.fillStyle='#f6ecd2';g.fillRect(6,52,52,76);g.beginPath();g.arc(32,62,26,Math.PI,0);g.fill();
  g.fillStyle=open?'#ffc060':'#3a2414';g.fillRect(12,66,40,62);g.beginPath();g.arc(32,66,20,Math.PI,0);g.fill();
  if(open){g.fillStyle='#fff0c0';g.fillRect(24,70,16,58);g.fillStyle='#3a2414';g.fillRect(12,66,7,62);g.fillRect(45,66,7,62)}else{g.fillStyle='#1e120a';g.fillRect(31,48,2,80);for(const y of[72,92,112]){g.fillStyle='#4a3020';g.fillRect(16,y,12,12);g.fillRect(36,y,12,12)}g.fillStyle='#c9a24a';g.beginPath();g.arc(27,100,2,0,7);g.arc(37,100,2,0,7);g.fill()}});

const caPisan=door=>caStone('#efe4c8',g=>{const arc=(x,y,w,h)=>{g.fillStyle='#8a7a58';g.fillRect(x,y+w/2,w,h-w/2);g.beginPath();g.arc(x+w/2,y+w/2,w/2,Math.PI,0);g.fill()};
  g.fillStyle='#fbf4e0';for(const y of[20,46,72])g.fillRect(0,y,64,3);for(const y of[24,50])for(let x=3;x<60;x+=12){arc(x,y,9,20);g.fillStyle='#fbf4e0';g.fillRect(x+10,y,2,22)}
  if(door){g.fillStyle='#fbf4e0';g.fillRect(16,84,32,44);arc(20,88,24,40);g.fillStyle='#4a2a16';g.fillRect(23,100,18,28);g.fillStyle='#d8b048';g.beginPath();g.arc(32,94,6,0,7);g.fill()}else{for(const x of[10,40])arc(x,88,14,34)}
  g.fillStyle='#8a7a58';g.beginPath();g.arc(32,11,7,0,7);g.fill();g.fillStyle='#e8c050';g.beginPath();g.arc(32,11,4,0,7);g.fill()});

const caFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=0;x<cells;x++){g.fillStyle=hex(tone,(rnd()*22-11)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2);if(y%2&&x===cells-1)g.fillRect(.6-s/2+s/2,y*s+.6,s/2-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff2'])});

export function baa(v=1,at=0){if(!AC)return;const t=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter(),l=AC.createOscillator(),lg=AC.createGain(),f=300+Math.random()*130,d=.45+Math.random()*.25;
  o.type='sawtooth';o.frequency.setValueAtTime(f,t);o.frequency.linearRampToValueAtTime(f*.86,t+d);l.frequency.value=17;lg.gain.value=f*.09;l.connect(lg);lg.connect(o.frequency);fl.type='bandpass';fl.frequency.value=950;fl.Q.value=1.6;
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.16*v,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(fl);fl.connect(g);g.connect(SFX);o.start(t);o.stop(t+d+.05);l.start(t);l.stop(t+d+.05)}

// run once, in the order listed in main.js
export function avvia(){
CAWATER=texOf(64,64,g=>{g.fillStyle='#1c7a9a';g.fillRect(0,0,64,64);for(let i=0;i<90;i++){g.fillStyle=rnd()<.5?'#3ab0c8':'#14607e';g.fillRect(rnd()*64,rnd()*64,3+rnd()*9,1.2)}});
CASKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2f86d8');gr.addColorStop(.55,'#86c4ee');gr.addColorStop(.88,'#e4f2f6');gr.addColorStop(1,'#efe6cc');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const sx=1.9/6.2832*w,sg=g.createRadialGradient(sx,40,2,sx,40,80);sg.addColorStop(0,'rgba(255,250,230,1)');sg.addColorStop(.2,'rgba(255,240,200,.6)');sg.addColorStop(1,'rgba(255,230,190,0)');g.fillStyle=sg;g.fillRect(sx-80,0,160,128);
  for(let i=0;i<8;i++){g.fillStyle=`rgba(255,255,255,${.2+rnd()*.25})`;g.beginPath();g.ellipse(rnd()*w,14+rnd()*34,40+rnd()*60,4+rnd()*6,0,0,7);g.fill()}
  const hz=h-8;g.fillStyle='#2f86a8';g.fillRect(0,hz-2,w,10);
  // the Sella del Diavolo, the saddle-shaped headland of the Poetto
  g.fillStyle='#7a8a70';g.beginPath();g.moveTo(560,hz+2);g.lineTo(585,hz-18);g.quadraticCurveTo(605,hz-30,625,hz-16);g.quadraticCurveTo(645,hz-9,662,hz-20);g.quadraticCurveTo(680,hz-31,700,hz-14);g.lineTo(726,hz+2);g.fill();
  g.fillStyle='#8a9ab0';g.beginPath();g.moveTo(0,hz+2);for(let x=0;x<=360;x+=30)g.lineTo(x,hz-6-rnd()*14);g.lineTo(390,hz+2);g.fill();
  g.fillStyle='#d8ccb0';for(let x=380;x<550;x+=7+(rnd()*8|0))g.fillRect(x,hz-3-rnd()*7,7,9);
  g.fillStyle='#f08aa8';for(let i=0;i<9;i++){const x=800+i*11+(i%2)*4,y=hz-24-Math.abs(i-4)*3;g.fillRect(x,y,5,2);g.fillRect(x+4,y-2,4,1.4);g.fillRect(x-3,y+2,4,1)}
  g.fillStyle='#e4d6b0';g.fillRect(0,hz+2,w,8)});
Object.assign(DRAW,{
 pe:(g,f)=>{g.fillStyle='#2a1c18';for(const x of[18,26,38,46])g.fillRect(x,44+(f&&(x%20>10)?-3:0),4,14);g.fillStyle='#f2ecdc';for(const [x,y]of[[20,34],[30,28],[40,28],[46,36],[36,40],[26,42]]){g.beginPath();g.arc(x,y,11,0,7);g.fill()}
   g.fillStyle='#3a2620';g.beginPath();g.ellipse(14,28,8,11,.4,0,7);g.fill();g.fillStyle='#f2ecdc';g.beginPath();g.arc(17,18,7,0,7);g.fill();g.fillStyle='#fff';g.fillRect(9,23,4,4);g.fillStyle='#000';g.fillRect(9,24,2,2);g.fillStyle='#d8a030';g.fillRect(17,39,7,7)},
 pn:(g,f)=>{g.fillStyle='#1a1010';for(const x of[18,26,38,46])g.fillRect(x,44+(f&&(x%20>10)?-3:0),4,14);g.fillStyle='#26222a';for(const [x,y]of[[20,34],[30,28],[40,28],[46,36],[36,40],[26,42]]){g.beginPath();g.arc(x,y,11,0,7);g.fill()}
   g.fillStyle='#120c0c';g.beginPath();g.ellipse(14,28,8,11,.4,0,7);g.fill();g.strokeStyle='#d8c088';g.lineWidth=3.4;g.beginPath();g.arc(21,23,8,3.6,7.6);g.stroke();g.fillStyle='#ff3020';g.fillRect(9,24,4,4);g.fillStyle='#d8a030';g.fillRect(17,39,7,7)},
 ls:(g,f)=>{g.fillStyle='#f2a088';g.fillRect(24,42,6,16);g.fillRect(34,42,6,16);g.fillStyle='#1a6ab8';g.fillRect(22,36,20,9);g.fillStyle='#f07a1a';g.fillRect(38,18,16,24);g.fillStyle='#e8cc80';g.beginPath();g.arc(46,19,8,Math.PI,0);g.fill();g.fillStyle='#f6f6f2';g.beginPath();g.ellipse(32,28,12,11,0,0,7);g.fill();
   g.fillStyle='#f2a088';g.beginPath();g.arc(32,11,7,0,7);g.fill();g.fillStyle='#eecf80';g.fillRect(21,5,22,3);g.fillRect(26,1,12,5);g.fillStyle='#111';g.fillRect(27,10,10,2);g.fillStyle='#e82a2a';g.fillRect(10,30,11,12);g.fillStyle='#e8cc80';g.beginPath();g.arc(f?14:15.5,f?14:29,5,0,7);g.fill()},
 psb:g=>{g.fillStyle='#2a1c10';g.fillRect(23,42,7,18);g.fillRect(34,42,7,18);g.fillStyle='#f0ead8';g.beginPath();g.ellipse(32,30,14,13,0,0,7);g.fill();g.fillStyle='#3a2410';g.fillRect(20,22,8,22);g.fillRect(36,22,8,22);g.fillStyle='#b87850';g.beginPath();g.arc(32,13,7,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.ellipse(33,6,11,4,0,0,7);g.fill();g.fillStyle='#ddd';g.fillRect(25,15,14,4);g.fillStyle='#6a4018';g.fillRect(50,10,3,48)},
 mur:(g,f)=>{g.fillStyle='#ffd23a';g.strokeStyle='#8a2a10';g.lineWidth=4;g.lineCap='round';const F=[[22,30,12,14],[29,28,25,7],[36,28,39,7],[43,31,51,16],[20,44,8,35]];for(const [w,c]of[[13,'#8a2a10'],[8,'#ffd23a']]){g.strokeStyle=c;g.lineWidth=w;for(const [a,b,x,y]of F){g.beginPath();g.moveTo(a,b);g.lineTo(x,y);g.stroke()}g.beginPath();g.moveTo(30,40);g.lineTo(36,52);g.lineWidth=w+14;g.stroke()}},
 can:g=>{g.fillStyle='#e8f4f8';g.beginPath();g.moveTo(16,12);g.lineTo(36,12);g.lineTo(34,34);g.lineTo(18,34);g.fill();g.fillStyle='#8a1030';g.beginPath();g.moveTo(17,19);g.lineTo(35,19);g.lineTo(34,33);g.lineTo(18,33);g.fill();g.fillStyle='#e8f4f8';g.fillRect(24,34,4,18);g.fillRect(17,52,18,3);g.fillStyle='#20401c';g.fillRect(41,20,14,36);g.fillRect(45,8,6,14);g.fillStyle='#f4ecd8';g.fillRect(42,32,12,13);g.fillStyle='#8a1030';g.fillRect(44,36,8,3)},
 fil:g=>{g.fillStyle='#d8f0f4';g.fillRect(21,20,22,40);g.fillRect(27,8,10,13);g.fillStyle='#9ad0d8';g.fillRect(23,28,18,30);g.fillStyle='#a8703a';g.fillRect(28,4,8,6);g.strokeStyle='#555';g.lineWidth=2;g.beginPath();g.moveTo(27,18);g.lineTo(44,22);g.lineTo(48,34);g.stroke();g.fillStyle='#f4ecd8';g.fillRect(22,34,20,14);txt(g,'FILU E',32,38.5,5,'#8a1a10','900');txt(g,'FERRU',32,44.5,5,'#8a1a10','900')},
 sab:g=>{g.fillStyle='#d8f0f4';g.fillRect(20,18,24,40);g.fillRect(27,8,10,11);g.fillStyle='#e8c878';g.fillRect(22,44,20,12);g.fillStyle='#f0a898';g.fillRect(22,36,20,8);g.fillStyle='#fbf0d8';g.fillRect(22,28,20,8);g.fillStyle='#8a5a2a';g.fillRect(28,4,8,6)}});
Object.assign(SP,{pe:mk('pe',2),pn:mk('pn',2),ls:mk('ls',2),psb:mk('psb'),mur:mk('mur'),can:mk('can'),fil:mk('fil'),sab:mk('sab')});
Object.assign(BEH,{pe:'k',pn:'k',ls:'i'});
Object.assign(ST,{pe:{hp:3,sp:1.7,dmg:9,z:0,hs:.6,ws:.8},pn:{hp:4,sp:2.2,dmg:11,z:0,hs:.62,ws:.8},ls:{hp:3,sp:1.7,dmg:6,z:0,hs:1,ws:.6}});
Object.assign(COLS,{pe:[0xfff4f8fc,0xffdce8f0,0xffc8d8e0,0xff18202a],pn:[0xff201c22,0xff3a343c,0xff2030d0,0xff101014],ls:[0xff80c8f0,0xff1a7af0,0xfff4f4f4,0xff58a8e0],mur:[0xff30d8ff,0xff20a0ff,0xffffffff,0xff2040e0],sa:[0xff78c4ec,0xff60a8d8,0xffa0d8f8]});
Object.assign(WAKE,{pe:()=>baa(1),pn:()=>{baa(1.2);snd(1500,.12,'triangle',.07);snd(1500,.12,'triangle',.06,0,.2)},ls:()=>{const q=frase(stato.C.brag);talk(q,'i');if(stato.msgT<=0)stato.say('«'+q+'»',2.2)}});
{const g0=stato.grunt;stato.grunt=function(v){if(stato.C.id==='ca')baa(v);else g0(v)}}
CITIES.ca={id:'ca',name:'Cagliari',ht:{w:3.6,M:5,X:5,T:4.8},wh:{a:3,b:3,c:3,d:3,w:3.6,M:5,X:5,T:4.8,W:.4},full:'wMXT',noShop:'wMXT',colCol:0xe8ddc4,day:true,fog:[216,234,238],fogD:34,sunA:.9,sunE:.62,sunC:0xfff0d0,luce:{ombra:[.68,.68,.84],sole:[1.18,1.08,.9]},balconi:1,
  fogC:0xdcecf0,fogN:14,fogF:52,bgC:0x86c4ee,sunI:2.5,hemiI:1.45,expo:.9,wet:0,lay:'na',covSun:()=>.3,facades:'abcd',hazard:'maestrale',wz:.3,ammoN:30,drop:.4,w:50,h:48,tr:14,
  build(){const {m,set,rect,street,portico}=pen();
    // ---- Castello, the walled town on the hill
    rect(13,1,34,18,'w');
    street([[19,3],[19,17]],1);street([[27,3],[27,17]],1);street([[16,3],[16,17]],1);street([[16,3],[32,3]],1);street([[16,10],[27,10]],1);street([[16,17],[32,17]],1);
    rect(27,6,31,14,'q');rect(32,7,34,13,'Z');street([[32,3],[32,6]],1);street([[32,14],[32,17]],1);rect(20,6,23,8,'q');street([[23,3],[23,6]],1);
    street([[16,17],[12,20],[10,22]],2);street([[32,17],[35,19],[35,24]],2);
    // ---- the Bastione di Saint Remy and Piazza Costituzione below it
    rect(20,19,29,21,'M');set(24,21,'X');rect(19,22,33,26,'q');
    // ---- Piazza Yenne, Via Manno, the Largo Carlo Felice going down to the port
    rect(7,21,12,26,'q');street([[12,25],[19,24]],2);rect(8,27,11,37,'q');
    // ---- Stampace
    street([[2,16],[2,37]],1);street([[5,20],[5,37]],1);street([[2,20],[7,22]],1);street([[2,29],[8,29]],1);street([[2,35],[8,35]],1);street([[2,16],[11,16]],1);street([[10,16],[10,21]],1);street([[2,10],[11,10]],1);street([[2,3],[2,16]],1);street([[7,3],[7,16]],1);street([[2,3],[13,3]],1);
    // ---- the Marina: straight narrow lanes
    for(const x of[14,18,22,26,30])street([[x,27],[x,37]],1);street([[12,28],[33,28]],1);street([[12,33],[33,33]],1);rect(20,30,24,31,'q');
    // ---- Villanova
    for(const x of[37,42,47])street([[x,3],[x,37]],1);for(const y of[3,9,16,23,30,37])street([[35,y],[47,y]],1);rect(39,25,45,28,'q');street([[33,24],[37,23]],1);street([[33,33],[37,33]],1);
    // ---- Via Roma, its porticoes, the quay and the sea
    rect(1,38,48,39,'p');rect(1,40,48,43,'.');rect(1,44,48,44,'.');rect(0,45,49,47,'W');
    street([[2,16],[2,13],[12,13]],1);rect(3,5,11,12,'Z');                           // the Roman amphitheatre, north-west of Castello
    rect(3,36,7,37,'Z');                                                              // Palazzo Civico, via Roma at the Largo
    rect(43,34,46,36,'q');rect(43,31,46,33,'Z');                                      // the sanctuary of Bonaria
    return isolati(skin(m,2606,'a','b','c','d'),'abcd')},
  signs:[[8,37,['VIA','ROMA']],[11,30,['LARGO','CARLO FELICE']],[7,22,['PIAZZA','YENNE']],[15,25,['VIA','MANNO']],[18,22,['PIAZZA','COSTITUZIONE']],[17,9,['CASTELLO','']],[26,8,['PIAZZA','PALAZZO']],[20,29,['LA MARINA','']],[4,28,['STAMPACE','']],[40,24,['VILLANOVA','']],[21,18,['BASTIONE','SAINT REMY']]],
  graf:[[30,38,['AJÒ','MOVIDÌ!']],[13,30,['LA SABBIA','RESTA QUI']],[36,12,['FORZA','CASTEDDU']],[3,12,['SU PASTORI','HAT ARRAXONI']],[23,11,['CAGLIARI','O MURRA']],[44,20,['MAESTRALE','BASTARDO']],[6,33,['EJA','']],[31,30,['PECORE','IN CENTRO?']]],
  tex(){stato.seed=44;const F=b=>[caFacade(b,'bar'),caFacade(b,'pane'),caFacade(b,'portone'),caFacade(b,'sughero'),caFacade(b,'gelati'),caFacade(b,'shut')];
    return{WT:{a:F('#e8b45a'),b:F('#dc8a62'),c:F('#efd8a0'),d:F('#d8a08a'),w:[caStone('#dfcc9e'),caStone('#d8c393'),caStone('#e4d3a8')],M:[caStone('#d9bd84',g=>{g.fillStyle='#f6ecd2';g.fillRect(0,0,64,6);g.fillRect(0,56,64,4);g.fillStyle='#8a7650';g.fillRect(22,14,20,28);g.beginPath();g.arc(32,14,10,Math.PI,0);g.fill()})],X:[caDoor(false),caDoor(true)],T:[caPisan(false),caPisan(true),caPisan(false)]},
      ARCH:[caArch('#e8b45a'),caArch('#efd8a0')],SHOPS:[texOf(64,64,g=>{g.drawImage(caFacade('#efd8a0','bar').c,0,0,64,128);const c=caFacade('#efd8a0',pick2(['bar','pane','gelati','sughero'])).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)}),texOf(64,64,g=>{const c=caFacade('#e8b45a','gelati').c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)}),texOf(64,64,g=>{const c=caFacade('#dc8a62','pane').c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})],
      water:[caFacade('#e8b45a','shut')],
      plaque:l=>texOf(64,128,g=>{const t=caFacade('#efd8a0','portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4f0ea';g.fillRect(6,41,52,l[1]?19:12);g.strokeStyle='#8a2a1a';g.strokeRect(7.5,42.5,49,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?47+i*7.5:47,s.length>11?4.2:5.6,'#2a1a10','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=caFacade('#dc8a62','shut');g.drawImage(t.c,0,0,64,128);g.save();g.translate(32,98);g.rotate(-.09);l.forEach((s,i)=>{if(!s)return;const z=s.length>9?5.6:s.length>6?7:11;txt(g,s,0,i*11-4,z,'#111','900');txt(g,s,-1,i*11-5,z,i?'#f0d040':'#f4f4f4','900')});g.restore()})}},
  arch:(x,y)=>stato.ARCH[hsh(x,y)%2],floors:[caFloor('#a8a296','#7a746a',5),caFloor('#cbb894','#9a8a6c',4),caFloor('#d8ccb0','#a89c84',4),caFloor('#a8a296','#7a746a',5),CAWATER],outFloor:0,vault:VAULT,sky:CASKY,
  start:{x:9.5,y:36.5,a:-Math.PI/2},menu:{x:24.5,y:25.8,a:-Math.PI/2},exit:{x:24.5,y:21.4,label:'Bastione di Saint Remy'},
  npcs:[[9.3,33.6,9.3,28.6]],
  lights:[],shot:'mur',bolt:'sa',hpS:'fil',amS:'can',icon:'pe',band:['#c8102e','#f4f4f2','#1a1a1a'],noCorpse:'',
  mus:{bpm:132,bass:[48,48,53,55,48,48,55,48],arp:[[72,76,79,76],[72,76,81,79],[72,77,81,77],[74,79,83,79],[72,76,79,84],[76,79,84,79],[74,79,83,86],[72,76,79,76]]},
  mini(mg,s){mg.fillStyle='#e8d8a8';mg.fillRect(20*s,19*s,10*s,3*s);mg.fillRect(32*s,7*s,3*s,7*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#6a4a2a';mg.fillRect(24*s-1,21*s-1,s+3,s+3)},
  legend:[['pe','Pecora in centro'],['pn','Pecora nera'],['ls','Turista ladro di sabbia']],
  kill:{pe:['Beee... sparita in una nuvola di lana','Una pecora in meno in Castello','Lana vergine per tutti'],pn:['La pecora nera della famiglia è sistemata','Il campanaccio ha smesso di suonare'],ls:['La sabbia torna al Poetto','Ladro di sabbia fermato: niente souvenir','Multa incassata!']},
  brag:['È solo un ricordino!','Tanto ne avete così tanta!','La metto nel mio acquario!','Non è rubare, è un souvenir!','Che spiaggia! Me la porto a casa!','Solo una bottiglietta, giuro!'],
  boarHit:['Caricato da una pecora!','La pecora non ha gradito!','Testata di lana!'],
  pline:['Ajò! Cosa stai facendo alle mie pecore?! ... Hai mangiato, almeno?','Guarda che mi arrabbio sul serio! ... Ma va, sto scherzando.','Le pecore le ho contate tutte, eh! Tanto a casa tornano.','Ma tu di chi sei figlio?! ... Salutami tanto tua madre.','Oh! Piano con quelle mani! ... Vieni a pranzo domenica.'],
  pgift:'Tò, un goccio di filu ferru. Offro io, ajò!',phit:['A me no, eh! Io non ho fatto niente!','Ohi! E chi le munge domani?',"Ajò, mira da un'altra parte!"],
  chic:['Cincu!','Otu!','Ses!','Murra!','Tres!','Seti!'],
  col:{mdl:'sabbia',sc:.72,lab:'Sabbia',emo:'⏳',one:'Bottiglia di sabbia rubata',many:'bottiglie di sabbia',pts:[[22,3],[28,12],[2,4],[2,35],[47,10],[45,37],[30,44]],
    got:n=>n?`Sabbia del Poetto recuperata! Ne mancano ${n}`:'',lines:['Questa torna in spiaggia','Era già in valigia!','Granello per granello','Sabbia rosa, roba fine']},
  txt:{tag:'Pecore, murra e filu ’e ferru',blurb:'Trova le 7 bottiglie di sabbia rubata e il portone del Bastione si aprirà.',
    go:'Ajò, andiamo!',coverS:'Sotto i portici',coverT:'Al riparo dal maestrale',ammo:'Fiato',noAmmo:'Sei senza fiato! Cerca un bicchiere di Cannonau',ammoPick:'Un bicchiere di Cannonau: fiato +30',hpPick:'Filu ’e ferru! +30 salute',
    obj:n=>`Trova ancora ${n} bottiglie di sabbia per aprire il Bastione`,open:'Il Bastione è aperto: entra dal portone',opened:'Tutta la sabbia recuperata! Il Bastione di Saint Remy si è aperto',all:'Tutte le pecore sono tornate all’ovile!',
    winT:'Cagliari è salva',win:(tm,k,t)=>`Sei entrato nel Bastione in ${tm}, con le 7 bottiglie di sabbia e ${k} nemici eliminati su ${t}. La sabbia torna al Poetto e il pastore ti aspetta a pranzo.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. Il pastore scuote la testa: «E te l’avevo detto». Riprova, ajò.`}};
furnish(CITIES.ca,{seed:808,props:{views:[[24.5,25.8,-1.57]]},
  coll:[[22,3],[28,12],[2,4],[2,35],[47,10],[45,37],[30,44]],
  foes:[['pe',14],['pn',5],['ls',9]],pick:[['h',9],['sp',2],['a',18]],lamps:28,
  obs(ob){
    for(const y of[28.6,31.5,34.5])for(const x of[8.35,11.65])ob('pal',x,y,.16,2.6,1.2);
    for(const x of[4.5,12.5,20.5,28.5,36.5,44.5])ob('pal',x,43.5,.16,2.6,1.2);
    ob('cf',9.5,23.5,.42,1.9,1);                                  // the statue of Carlo Felice in Piazza Yenne
    for(const [x,y]of[[20.4,23.4],[21.4,7],[41,26.4],[23.4,30.6],[11.2,21.8]])ob('tmur',x,y,.55,1.1,1.2);   // old men playing murra
    ob('tosp',22.5,1.9,0,9,2);ob('tele',18.5,18.55,0,8,2);
    for(const [x,y]of[[2.3,24.5],[18.4,36.4],[42.4,12.5],[30.4,26.6],[47.4,33.5]])ob('mz',x,y,.22,.6,.9)}});
}

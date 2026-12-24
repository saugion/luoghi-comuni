import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, furnish, miniDoor} from '../piante/01-comune.js';

export let TOWATER;
let TOSKY;
// ================= Torino: textures, sprites, the town plan =================
// Plan after the street map (ArcGIS World_Street_Map, turned 26° so that Via Roma runs straight up-screen).
const TOH=(x)=>'#'+x;

function toUpper(g,base){g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,700,['#0002','#fff2','#0001']);
  g.fillStyle='#f0e6cc';g.fillRect(0,0,64,5);g.fillStyle='#0004';g.fillRect(0,5,64,1.5);g.fillStyle='#e4d8bc';g.fillRect(0,33,64,2);
  g.fillStyle='#ffffff14';g.fillRect(0,0,3,64);g.fillStyle='#00000018';g.fillRect(61,0,3,64);
  for(const y of[11,41])for(const x of[10,40]){g.fillStyle='#ece2c8';g.fillRect(x-2,y-2,18,22);if(y<30){g.beginPath();g.moveTo(x-3,y-2);g.lineTo(x+7,y-7);g.lineTo(x+17,y-2);g.fill()}else g.fillRect(x-3,y-5,20,2.4);
    const lit=rnd()<.22;g.fillStyle=lit?pick2(['#ffd880','#ffc060','#c8a0ff']):'#1c2230';g.fillRect(x,y,14,19);g.fillStyle='#6a5a48';g.fillRect(x+6.5,y,1,19);g.fillRect(x,y+7,14,1);
    if(rnd()<.3){g.fillStyle='#3a5a44';g.fillRect(x-4,y,3.5,19);g.fillRect(x+14.5,y,3.5,19)}
    if(y>30){g.fillStyle='#202024';g.fillRect(x-4,y+12,22,1.2);for(let i=x-4;i<=x+18;i+=2.6)g.fillRect(i,y+12,.7,8);g.fillStyle='#d8ccb0';g.fillRect(x-5,y+20,24,2.4)}}}

function toFacade(base,lower){const t=texOf(64,128,g=>{toUpper(g,base);
  g.fillStyle='#c9c2b4';g.fillRect(0,64,64,64);for(let y=68;y<128;y+=9){g.fillStyle='#0002';g.fillRect(0,y,64,1)}speck(g,0,64,64,64,300,['#0003','#fff2']);g.fillStyle='#eee6d4';g.fillRect(0,64,64,3);
  const shop=(bg,title,fg,fill)=>{g.fillStyle='#3a2c20';g.fillRect(7,72,50,56);g.fillStyle='#1a120c';g.fillRect(10,83,44,45);fill();g.fillStyle=bg;g.fillRect(8,73,48,9);txt(g,title,32,77.8,title.length>11?4.4:5.4,fg,'900')};
  const glass=()=>{const gr=g.createLinearGradient(0,83,0,128);gr.addColorStop(0,'#ffe4a8');gr.addColorStop(1,'#8a5628');g.fillStyle=gr;g.fillRect(12,85,40,43)};
  if(lower==='caffe')shop('#5a1020','CAFFÈ STORICO','#f0d080',()=>{glass();g.fillStyle='#3a1a10';g.fillRect(12,106,40,4);for(let i=0;i<5;i++){g.fillStyle='#f4ece0';g.fillRect(15+i*7.6,101,4,4)}g.fillStyle='#d8b050';g.fillRect(31,83,2,45)});
  else if(lower==='gianduia')shop('#4a2810','GIANDUIOTTI','#ffd23a',()=>{glass();for(let r=0;r<3;r++)for(let i=0;i<5;i++){g.fillStyle=(i+r)%3?'#d8a830':'#e8c860';g.beginPath();g.moveTo(14+i*7.5,101+r*10);g.lineTo(17+i*7.5,95+r*10);g.lineTo(20+i*7.5,101+r*10);g.fill()}});
  else if(lower==='esoterica')shop('#241038','ESOTERICA','#c890ff',()=>{g.fillStyle='#2a1440';g.fillRect(12,85,40,43);g.strokeStyle='#c890ff';g.lineWidth=1;g.beginPath();g.arc(32,103,12,0,7);g.stroke();g.beginPath();for(let i=0;i<6;i++){const a=-1.571+i*2.513;g[i?'lineTo':'moveTo'](32+Math.cos(a)*12,103+Math.sin(a)*12)}g.stroke();for(const x of[16,48]){g.fillStyle='#e8e0c8';g.fillRect(x-1.5,114,3,10);g.fillStyle='#ffb030';g.beginPath();g.arc(x,111,2,0,7);g.fill()}});
  else if(lower==='vermut')shop('#1a4030','VERMOUTH','#f4e8c8',()=>{glass();for(let i=0;i<7;i++){g.fillStyle=pick2(['#7a1a1a','#2a5a2a','#c87020']);g.fillRect(14+i*5.4,97,3.4,14);g.fillRect(15+i*5.4,92,1.4,6);g.fillStyle='#f0e8d0';g.fillRect(14+i*5.4,102,3.4,4)}});
  else if(lower==='portone'){g.fillStyle='#e4d8bc';g.fillRect(13,79,38,49);g.beginPath();g.arc(32,91,19,Math.PI,0);g.fill();g.fillStyle='#2e3a2a';g.fillRect(18,91,28,37);g.beginPath();g.arc(32,91,14,Math.PI,0);g.fill();g.fillStyle='#141a12';g.fillRect(31,78,2,50);g.fillStyle='#c9a24a';g.beginPath();g.arc(27,107,1.8,0,7);g.arc(37,107,1.8,0,7);g.fill()}
  else{g.fillStyle='#4a4c56';g.fillRect(9,77,46,51);g.fillStyle='#3a3c44';for(let y=79;y<128;y+=3)g.fillRect(9,y,46,1)}
  g.fillStyle='#7a766e';g.fillRect(0,123,64,5)});t.lay='na';return t}

function toArch(base){const t=texOf(64,128,g=>{toUpper(g,base);g.clearRect(0,64,64,64);g.fillStyle='#d8d0c0';g.fillRect(0,64,64,64);g.fillStyle='#f0e8d4';g.fillRect(0,64,64,4);g.fillRect(0,122,11,6);g.fillRect(53,122,11,6);speck(g,0,64,64,64,200,['#0002','#fff3']);
  g.globalCompositeOperation='destination-out';g.fillStyle='#000';g.beginPath();g.arc(32,95,23,Math.PI,0);g.lineTo(55,128);g.lineTo(9,128);g.fill();g.globalCompositeOperation='source-over';g.strokeStyle='#8a8070';g.lineWidth=2;g.beginPath();g.arc(32,95,24,Math.PI,0);g.stroke()});t.lay='na';return t}

// the white stone of the Mole and the palaces, and the door that opens
const toStone=(tone,extra)=>texOf(64,128,g=>{g.fillStyle=tone;g.fillRect(0,0,64,128);for(let y=0;y<128;y+=10){g.fillStyle='#0002';g.fillRect(0,y,64,1);for(let x=((y/10)%2)*9;x<64;x+=18)g.fillRect(x,y,1,10)}speck(g,0,0,64,128,700,['#0002','#fff3']);if(extra)extra(g)});

const toDoor=open=>toStone('#d8cfbc',g=>{g.fillStyle='#f4eedc';g.fillRect(4,44,56,84);g.fillStyle='#e4dcc8';g.beginPath();g.moveTo(1,46);g.lineTo(32,26);g.lineTo(63,46);g.fill();txt(g,'MOLE',32,40,8,'#5a4a30','900');
  for(const x of[5,53]){g.fillStyle='#fffaf0';g.fillRect(x,48,6,80)}g.fillStyle=open?'#ffd070':'#24301e';g.fillRect(13,60,38,68);if(open){g.fillStyle='#fff6d0';g.fillRect(23,64,18,64);g.fillStyle='#24301e';g.fillRect(13,60,7,68);g.fillRect(44,60,7,68)}else{g.fillStyle='#141c10';g.fillRect(31,60,2,68);for(const y of[68,88,108]){g.fillStyle='#3a4a30';g.fillRect(17,y,11,14);g.fillRect(36,y,11,14)}g.fillStyle='#c9a24a';g.beginPath();g.arc(27,98,2,0,7);g.arc(37,98,2,0,7);g.fill()}});

const toFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=0;x<cells;x++){g.fillStyle=hex(tone,(rnd()*20-10)|0);g.fillRect(x*s+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,500,['#0002','#fff2'])});

// run once, in the order listed in main.js
export function avvia(){
TOWATER=texOf(64,64,g=>{g.fillStyle='#35564e';g.fillRect(0,0,64,64);for(let i=0;i<90;i++){g.fillStyle=rnd()<.5?'#5a7a78':'#243e3e';g.fillRect(rnd()*64,rnd()*64,3+rnd()*10,1.2)}});
TOSKY=texOf(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a3a82');gr.addColorStop(.5,'#8a6aae');gr.addColorStop(.82,'#e8a088');gr.addColorStop(1,'#f4c890');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<60;i++){g.fillStyle=`rgba(255,255,255,${rnd()*.6})`;g.fillRect(rnd()*w,rnd()*30,1.2,1.2)}
  g.fillStyle='#f4f0e4';g.beginPath();g.arc(720,28,9,0,7);g.fill();
  for(let i=0;i<9;i++){g.fillStyle=`rgba(90,60,110,${.2+rnd()*.25})`;g.beginPath();g.ellipse(rnd()*w,26+rnd()*40,40+rnd()*70,3+rnd()*5,0,0,7);g.fill()}
  const hz=h-6;
  // the Alps, with the Monviso, to the west
  g.fillStyle='#6a5a8a';g.beginPath();g.moveTo(0,hz+6);const A=[[0,-14],[50,-30],[90,-20],[140,-42],[175,-26],[215,-62],[232,-44],[248,-52],[290,-24],[340,-36],[400,-14],[450,-6]];for(const [x,y]of A)g.lineTo(x,hz+y*.55);g.lineTo(470,hz+6);g.fill();
  g.fillStyle='#e8dcf0';for(const [x,y]of[[215,-62],[248,-52],[140,-42],[50,-30]]){g.beginPath();const q=hz+y*.55;g.moveTo(x,q);g.lineTo(x-11,q+7);g.lineTo(x-3,q+5);g.lineTo(x+4,q+8);g.lineTo(x+11,q+6);g.fill()}
  // the hill across the Po, with the basilica of Superga on top
  g.fillStyle='#3e3456';g.beginPath();g.moveTo(520,hz+6);g.quadraticCurveTo(620,hz-18,690,hz-30);g.quadraticCurveTo(740,hz-38,800,hz-20);g.quadraticCurveTo(900,hz-4,1000,hz-10);g.lineTo(1024,hz+6);g.fill();
  g.fillStyle='#c8b8c8';g.fillRect(716,hz-46,26,11);g.beginPath();g.arc(729,hz-48,7,Math.PI,0);g.fill();g.fillRect(727,hz-60,4,7);g.fillRect(706,hz-50,5,15);g.fillRect(747,hz-50,5,15);
  g.fillStyle='#ffd070';for(let i=0;i<50;i++)g.fillRect(540+rnd()*440,hz-rnd()*14,1.6,1.6);
  g.fillStyle='#4a3e58';g.fillRect(0,hz+3,w,8)});
Object.assign(DRAW,{
 tma:(g,f)=>{g.fillStyle='#3a2a22';g.fillRect(25,46,5,13);g.fillRect(34,46+(f?-2:0),5,13);g.fillStyle='#7a3a6a';g.beginPath();g.moveTo(32,18);g.lineTo(46,48);g.lineTo(18,48);g.fill();g.fillStyle='#f0e8d8';for(let x=26;x<40;x+=4){g.beginPath();g.arc(x,23,2,0,7);g.fill()}g.fillStyle='#eab892';g.beginPath();g.arc(32,14,7,0,7);g.fill();g.fillStyle='#d8d4e0';g.beginPath();g.arc(32,9,8,Math.PI,0);g.fill();g.fillStyle='#5a2050';g.beginPath();g.ellipse(32,7,11,3,0,0,7);g.fill();g.fillStyle='#c02030';g.fillRect(f?44:47,f?18:32,13,11);g.strokeStyle='#801020';g.lineWidth=2;g.beginPath();g.arc(f?50:53,f?18:32,4,Math.PI,0);g.stroke()},
 tst:(g,f)=>{g.fillStyle='#1c1026';g.beginPath();g.moveTo(32,2);g.lineTo(46,20);g.lineTo(52,60);g.lineTo(12,60);g.lineTo(18,20);g.fill();g.fillStyle='#000';g.beginPath();g.ellipse(32,17,7,8,0,0,7);g.fill();g.fillStyle='#ff3a20';g.fillRect(28,15,3,2);g.fillRect(34,15,3,2);g.fillStyle='#9a2030';g.fillRect(19,32,26,3);g.fillStyle='#e8e0c8';g.fillRect(50,24,5,14);g.fillStyle='#ffb030';g.beginPath();g.ellipse(52.5,f?18:20,3,5,0,0,7);g.fill()},
 tum:(g,f)=>{g.fillStyle='#4a4a54';g.fillRect(24,44,6,15);g.fillRect(34,44+(f?-2:0),6,15);g.fillStyle='#2a5a8a';g.fillRect(22,22,20,23);g.fillStyle='#d8c090';g.fillRect(26,22,12,12);g.fillStyle='#e8a882';g.beginPath();g.arc(32,14,8,0,7);g.fill();g.fillStyle='#5a5a48';g.beginPath();g.ellipse(33,7,10,4,0,0,7);g.fill();g.fillStyle='#ddd';g.fillRect(28,17,8,2);g.fillStyle='#b8c0c8';g.fillRect(47,f?12:28,4,17);g.fillRect(44,f?10:26,10,5)},
 tut:(g,f)=>{g.fillStyle='#eab892';g.fillRect(24,46,6,13);g.fillRect(34,46+(f?-2:0),6,13);g.fillStyle='#111';g.fillRect(22,40,20,8);g.fillStyle='#f4f4f4';g.fillRect(21,20,22,22);g.fillStyle='#111';for(let x=24;x<42;x+=7)g.fillRect(x,20,3.5,22);g.fillStyle='#eab892';g.beginPath();g.arc(32,13,8,0,7);g.fill();g.fillStyle='#2a1a10';g.fillRect(25,3,14,6);g.fillStyle='#f4c430';g.fillRect(44,f?8:16,10,14)},
 bic:g=>{g.fillStyle='#e8f4f8';g.beginPath();g.moveTo(18,14);g.lineTo(46,14);g.lineTo(41,48);g.lineTo(23,48);g.fill();g.fillStyle='#3a1a0a';g.fillRect(23,34,18,13);g.fillStyle='#7a4a20';g.fillRect(21,24,22,10);g.fillStyle='#f8ecd8';g.fillRect(19,16,26,9);g.fillStyle='#c8ccd0';g.fillRect(27,48,10,6);g.fillRect(20,54,24,3)},
 agn:g=>{g.fillStyle='#f4ead8';g.beginPath();g.ellipse(32,42,27,14,0,0,7);g.fill();g.fillStyle='#e8c060';for(const [x,y]of[[20,36],[32,33],[44,36],[25,44],[39,44],[32,50]]){g.fillRect(x-6,y-4,11,9);g.fillStyle='#c89830';g.fillRect(x-6,y-1,11,1.4);g.fillStyle='#e8c060'}},
 vit:g=>{g.fillStyle='#f4ead8';g.beginPath();g.ellipse(32,42,27,14,0,0,7);g.fill();g.fillStyle='#c87a70';for(let i=0;i<4;i++){g.beginPath();g.ellipse(18+i*9,40,8,7,.4,0,7);g.fill()}g.fillStyle='#e8d8a0';g.beginPath();g.ellipse(32,40,17,6,0,0,7);g.fill();g.fillStyle='#4a6a2a';for(const x of[24,31,38,43])g.fillRect(x,38+(x%3),3,3)},
 bag:g=>{g.fillStyle='#8a4a22';g.beginPath();g.moveTo(12,28);g.lineTo(52,28);g.lineTo(46,52);g.lineTo(18,52);g.fill();g.fillStyle='#e8c880';g.beginPath();g.ellipse(32,28,20,6,0,0,7);g.fill();g.fillStyle='#4a8a3a';g.fillRect(40,8,5,20);g.fillStyle='#f07a1a';g.fillRect(20,12,5,17);g.fillStyle='#ffb030';g.fillRect(29,54,6,8)},
 ver:g=>{g.fillStyle='#5a1420';g.fillRect(24,22,18,36);g.fillRect(29,6,8,18);g.fillStyle='#f4e8c8';g.fillRect(25,32,16,16);txt(g,'VERM.',33,40,5,'#7a1010','900');g.fillStyle='#d8b048';g.fillRect(28,3,10,5)},
 gdt:g=>{g.fillStyle='#e8b830';g.beginPath();g.moveTo(10,46);g.lineTo(22,20);g.lineTo(42,20);g.lineTo(54,46);g.fill();g.fillStyle='#ffe488';g.fillRect(22,20,20,4);txt(g,'GIANDUIA',32,37,6,'#5a3000','900')},
 gdb:g=>{g.fillStyle='#4a2810';g.fillRect(10,26,44,30);g.fillStyle='#d8a830';for(let i=0;i<4;i++){g.beginPath();g.moveTo(13+i*10,27);g.lineTo(18+i*10,14);g.lineTo(23+i*10,27);g.fill()}txt(g,'TORINO',32,42,8,'#ffd23a','900')}});
Object.assign(SP,{tma:mk('tma',2),tst:mk('tst',2),tum:mk('tum',2),tut:mk('tut',2),bic:mk('bic'),agn:mk('agn'),vit:mk('vit'),bag:mk('bag'),ver:mk('ver'),gdt:mk('gdt'),gdb:mk('gdb')});
Object.assign(BEH,{tma:'m',tst:'i',tum:'i',tut:'m'});
Object.assign(ST,{tma:{hp:3,sp:1.25,dmg:8,z:0,hs:.96,ws:.6},tst:{hp:3,sp:1.2,dmg:8,z:0,hs:1.02,ws:.6},tum:{hp:3,sp:1.0,dmg:8,z:0,hs:.96,ws:.6},tut:{hp:3,sp:1.9,dmg:7,z:0,hs:1,ws:.6}});
Object.assign(COLS,{tma:[0xff8a3a7a,0xff3020c0,0xffd8e8f0,0xff60c0f0],tst:[0xffc04080,0xff30183a,0xff30a0ff,0xffff60c0],tum:[0xff8a5a2a,0xffc8c0b8,0xff90d8ff,0xff5a5a4a],tut:[0xfff4f4f4,0xff141414,0xff30c4f4,0xffffffff],gdt:[0xff30b8e8,0xff103a5a,0xff88e4ff,0xffffffff],to:[0xffff40c0,0xff601868,0xffd8e0f0,0xff9a50ff]});
CITIES.to={id:'to',name:'Torino',ht:{w:3.4,X:3.4,T:4},wh:{a:3.4,b:3.4,c:3.4,d:3.4,w:3.4,X:3.4,T:4,W:.4},full:'wXT',noShop:'wXT',colCol:0xe4dccb,day:true,fog:[168,146,178],fogD:30,sunA:2.6,
  fogC:0xa892b4,fogN:10,fogF:46,bgC:0x8a6aae,sunI:2.0,hemiI:1.6,expo:1.02,wet:.3,lay:'na',covSun:()=>.35,facades:'abcd',hazard:'toret',wz:.3,ammoN:30,drop:.4,w:72,h:45,tr:14,
  build(){const {m,set,rect,street,portico}=pen();
    // ---- Piazza Statuto, at the west end, with its porticoes
    portico([[2,8],[2,16]],1);portico([[7,8],[7,16]],1);rect(2,9,7,15,'q');
    // ---- the Roman grid: the long straight streets west of the centre
    for(const x of[11,18,25])street([[x,2],[x,40]],1);street([[4,16],[4,40]],1);
    for(const y of[4,18,31,36])street([[3,y],[31,y]],1);street([[11,25],[31,25]],1);
    street([[7,12],[31,12]],2);                                                                    // Via Garibaldi, Statuto to Piazza Castello
    portico([[4,21],[31,21]],1);                                                                   // Via Cernaia and Via Santa Teresa
    portico([[24,19],[32,14]],1);                                                                  // Via Pietro Micca, the diagonal
    rect(23,23,26,29,'q');                                                                         // Piazza Solferino
    // ---- Porta Palazzo, the Porte Palatine, the streets north of the old town
    street([[11,7],[31,7]],1);rect(20,2,26,4,'q');street([[23,2],[23,12]],1);street([[30,2],[30,9]],1);street([[3,2],[31,2]],1);
    // ---- Piazza Castello, the court of Palazzo Reale and the Royal Gardens
    rect(31,9,38,16,'q');portico([[30,9],[30,16]],1);street([[30,9],[31,9]],1);
    street([[38,2],[38,9]],1);rect(39,2,46,7,'q');street([[30,2],[46,2]],1);
    // ---- Via Roma: porticoes from Porta Nuova to Piazza Castello, opening into Piazza San Carlo
    portico([[33.5,16],[33.5,39]],2);rect(30,23,37,29,'q');portico([[29,23],[29,29]],1);portico([[38,23],[38,29]],1);
    // ---- east of Via Roma: Lagrange, Carlo Alberto, Accademia delle Scienze, then the grid down to the river
    street([[40,16],[40,40]],1);street([[44,17],[44,40]],1);street([[48,3],[48,40]],1);street([[53,13],[53,33]],1);
    for(const y of[22,27,31,36])street([[34,y],[53,y]],1);street([[38,18],[46,18]],1);
    rect(42,24,46,28,'q');                                                                         // Piazza Carlo Emanuele II, "Carlina"
    // ---- Via Po, porticoed, down to Piazza Vittorio
    portico([[38,14],[44,15],[55,19]],2);
    // ---- the streets around the Mole (Via Verdi, Via Montebello, Via Rossini)
    street([[38,9],[55,9]],1);rect(46,9,49,12,'q');street([[48,6],[57,6]],1);street([[55,6],[55,16]],1);
    // ---- Piazza Vittorio, the Murazzi, the bridge and the Gran Madre across the Po
    portico([[54,16],[62,16]],1);portico([[54,25],[62,25]],1);rect(54,17,61,24,'q');street([[60,4],[62,16]],1);street([[58,25],[55,40]],2);
    for(let y=0;y<45;y++){const c=Math.round(66.5-y*.12);for(let x=c-2;x<=c+1;x++)set(x,y,'W')}
    rect(62,20,68,21,'.');rect(66,18,69,26,'q');street([[69,4],[68,42]],1);
    // ---- Corso Vittorio Emanuele, the Carlo Felice garden and Porta Nuova
    rect(31,36,36,38,'q');rect(2,39,56,40);portico([[3,42],[27,42]],1);portico([[39,42],[55,42]],1);
    // ---- the monuments ('Z' = the ground they stand on)
    rect(33,6,39,8,'Z');                                                                           // Palazzo Reale
    rect(29,3,29,6,'Z');                                                                           // the Duomo and its bell tower
    rect(27,8,28,10,'Z');                                                                          // the Porte Palatine
    rect(35,11,36,13,'Z');                                                                         // Palazzo Madama
    rect(41,16,43,17,'Z');                                                                         // Palazzo Carignano
    rect(35,19,39,21,'Z');                                                                         // the Museo Egizio
    rect(31,30,32,30,'Z');rect(35,30,36,30,'Z');                                                   // the twin churches of Piazza San Carlo
    rect(50,8,52,11,'Z');set(49,10,'X');                                                           // the Mole Antonelliana
    rect(70,19,71,23,'Z');                                                                         // the Gran Madre di Dio
    rect(29,41,38,41,'.');rect(29,42,38,43,'Z');                                                   // Porta Nuova station and its forecourt
    return skin(m,1864,'a','b','c','d')},
  signs:[[33,33,['VIA','ROMA']],[32,23,['PIAZZA','SAN CARLO']],[31,15,['PIAZZA','CASTELLO']],[16,13,['VIA','GARIBALDI']],[8,9,['PIAZZA','STATUTO']],[46,16,['VIA PO','']],[56,17,['PIAZZA','VITTORIO']],[47,10,['VIA','MONTEBELLO']],[43,26,['PIAZZA','CARLINA']],[24,24,['PIAZZA','SOLFERINO']],[30,39,['PORTA','NUOVA']],[39,18,['MUSEO','EGIZIO']],[22,3,['PORTA','PALAZZO']]],
  graf:[[34,35,['FALSO E','CORTESE']],[17,12,['ESAGERUMA','NEN']],[47,13,['LA MOLE È PIÙ ALTA','DELLA TUA AUTOSTIMA']],[3,10,['IL DIAVOLO','ABITA QUI']],[53,27,['SOLO','BICERIN']],[25,32,['AI TEMPI','DELL’AVVOCATO']]],
  tex(){stato.seed=64;const F=b=>[toFacade(b,'caffe'),toFacade(b,'gianduia'),toFacade(b,'portone'),toFacade(b,'esoterica'),toFacade(b,'vermut'),toFacade(b,'shut')];
    return{WT:{a:F('#d9a94e'),b:F('#e4c47c'),c:F('#c9874a'),d:F('#cfc4a8'),w:[toStone('#d8cfbc'),toStone('#cfc6b4'),toStone('#e0d8c6')],X:[toDoor(false),toDoor(true)],T:[toStone('#b86a48'),toStone('#b06040'),toStone('#c07050')]},
      ARCH:[toArch('#d9a94e'),toArch('#e4c47c')],SHOPS:['caffe','gianduia','vermut'].map(k=>texOf(64,64,g=>{const c=toFacade('#e4c47c',k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[toFacade('#d9a94e','shut')],
      plaque:l=>texOf(64,128,g=>{const t=toFacade('#e4c47c','portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4f0ea';g.fillRect(6,41,52,l[1]?19:12);g.strokeStyle='#2a3a6a';g.strokeRect(7.5,42.5,49,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?47+i*7.5:47,s.length>11?4.2:5.6,'#1a2040','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=toFacade('#c9874a','shut');g.drawImage(t.c,0,0,64,128);g.save();g.translate(32,98);g.rotate(-.08);l.forEach((s,i)=>{if(!s)return;const z=s.length>13?4.6:s.length>9?5.8:s.length>6?7.4:10;txt(g,s,0,i*11-4,z,'#111','900');txt(g,s,-1,i*11-5,z,i?'#c890ff':'#f4f4f4','900')});g.restore()})}},
  arch:(x,y)=>stato.ARCH[hsh(x,y)%2],floors:[toFloor('#77737a','#54505a',6),toFloor('#cdbfa8','#8a7e6a',4),toFloor('#b4aaa2','#827a76',4),toFloor('#77737a','#54505a',6),TOWATER],outFloor:0,vault:VAULT,sky:TOSKY,
  start:{x:34.5,y:39.5,a:-Math.PI/2},menu:{x:52,y:20.5,a:-.02},exit:{x:49,y:10,label:'Mole Antonelliana'},
  zone:{statuto:[2,8,9,16]},
  npcs:[],lights:[],shot:'gdt',bolt:'to',hpS:'bic',amS:'gdb',icon:'tst',band:['#d8a830','#4a2810','#d8a830'],noCorpse:'',
  mus:{bpm:104,bass:[45,45,41,41,43,43,40,44],arp:[[69,72,76,72],[69,72,77,76],[65,69,72,77],[65,69,74,72],[67,71,74,79],[67,71,74,71],[64,68,71,76],[64,68,74,71]]},
  mini(mg,s){mg.fillStyle='#4a8a3a';mg.fillRect(39*s,2*s,8*s,6*s);mg.fillStyle='#d8a0ff';mg.fillRect(50*s,8*s,3*s,4*s);miniDoor(mg,s,CITIES.to)},
  legend:[['tma','Madama con la borsetta'],['tst','Satanista di Piazza Statuto'],['tum','Umarell ex Fiat'],['tut','Ultrà juventino']],
  kill:{tma:['La madama si è offesa e se ne va','«Cerea» e arrivederci','Borsetta disinnescata'],tst:['Sabba annullato per maltempo','Il diavolo dice che non lo conosce','Candela spenta'],tum:['Il cantiere dovrà farne a meno','Umarell tornato in pensione','Chiave inglese sequestrata'],tut:['Espulso!','Il VAR conferma: era simulazione','Rigore negato']},
  col:{mdl:'scarabeo',sc:.9,lab:'Scarabei',emo:'🪲',one:'Scarabeo scappato dal Museo Egizio',many:'scarabei del Museo Egizio',pts:[[4,3],[4,38],[24,26],[43,4],[44,26],[61,19],[68,25]],
    got:n=>n?`Scarabeo catturato! Ne mancano ${n}`:'',lines:['Torna in vetrina!','Questo pizzica!','Al Museo ti aspettano','Antico ma svelto']},
  txt:{tag:'Portici, magia nera e buone maniere',blurb:'Ritrova i 7 scarabei del Museo Egizio e la porta della Mole si aprirà.',
    go:'Andiamo, neh!',coverS:'Sotto i portici',coverT:'Diciotto chilometri di riparo',ammo:'Gianduiotti',noAmmo:'Finiti i gianduiotti! Cercane una scatola',ammoPick:'Scatola di gianduiotti: +30',hpPick:'Un bicerin! +30 salute',
    hpPickK:{h:'Un bicerin! +30 salute',pl:'Agnolotti del plin! +30 salute',vt:'Vitello tonnato! +30 salute'},
    obj:n=>`Trova ancora ${n} scarabei per aprire la Mole`,open:'La Mole è aperta: entra dalla porta',opened:'Tutti gli scarabei ritrovati! La porta della Mole si è aperta',all:'Torino è di nuovo una città per bene!',
    winT:'Torino è salva',win:(tm,k,t)=>`Sei salito sulla Mole in ${tm}, con i 7 scarabei e ${k} nemici eliminati su ${t}. Da lassù sembra tutto in ordine. Quasi.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. La madama commenta: «Che figura, neh». Riprova.`}};
furnish(CITIES.to,{seed:1861,props:{views:[[52,20.5,-.02],[33.5,28,-1.57],[5,12,3.14],[24,12,0]]},
  coll:[[4,3],[4,38],[24,26],[43,4],[44,26],[61,19],[68,25]],
  foes:[['tma',9],['tst',9],['tum',8],['tut',7]],pick:[['h',6],['pl',5],['vt',5],['bc',3],['vm',5],['a',18]],lamps:40,
  obs(ob){
    ob('tocav',33.9,26.4,.55,2,1.4);                               // the Caval ëd Brons in Piazza San Carlo
    ob('tofrejus',4.8,12.4,.6,2.2,1.4);                            // the Fréjus monument in Piazza Statuto, with its black angel
    ob('toang',25,26,.3,1.6,.9);
    for(const [x,y]of[[10.6,12.9],[31.4,9.6],[36.6,23.6],[40.5,31.4],[46.4,9.4],[54.4,23.6],[24.5,21.4],[41,3.5],[17.6,25.4],[48.6,36.4]])ob('toret',x,y,.16,.7,.5);
    for(const [x,y]of[[40.6,3.4],[43.5,6.4],[45.6,3.5],[31.8,37.2],[35.8,37.2],[24.4,28.4],[44,25.2]])ob('totree',x,y,.2,2.6,1.3);
    for(const [x,y]of[[2.6,9.5],[6.6,14.6],[46.6,11.6],[54.6,17.6]])ob('tocand',x,y,.15,.5,.5);
  }});
}

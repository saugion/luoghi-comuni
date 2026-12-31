import {mare} from '../../motore/31-mare.js';
import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, furnish} from '../piante/01-comune.js';
import {fBox, mulC, warm} from '../../motore/06-render-base.js';

let TRSKY;
// ================= Trieste: textures, sprites and the city =================
// Plan after the street map (ArcGIS World_Street_Map, 13.7615-13.7775 E, 45.6438-45.6578 N), simplified and turned
// about 45 degrees so that the waterfront runs up and down the west side: up on the plan is north-east.
// Sea and Molo Audace in the west, the Canal Grande and the Borgo Teresiano in the north, Piazza Unita' in the
// middle, the old town behind it and the hill of San Giusto with cathedral and castle in the east.
const trShut=['#3a5a48','#5a3a26','#6a6e72','#2a4a66'];

// window sills, a wrought iron balcony here and there, a cornice and a low terracotta roof
function trDet(D,RL,RF,x,y,dx,dy,h,l,eave){const w=warm(l),pietra=mulC([.92,.89,.8],w),ferro=mulC([.12,.12,.13],w),tile=mulC([.6,.27,.16],w);
  for(let k=1;k<Math.floor(h);k++){const yt=k+1;
    if((x*7+y*3+k)%5===0){fBox(D,x,y,dx,dy,.08,.92,yt-.56,yt-.5,0,.2,pietra);for(let u=.1;u<.92;u+=.09)fBox(D,x,y,dx,dy,u,u+.014,yt-.5,yt-.3,.17,.19,ferro);fBox(D,x,y,dx,dy,.09,.91,yt-.31,yt-.28,.16,.2,ferro);continue}
    for(const wx of[10,41]){const a=wx/64,b=(wx+13)/64,bot=yt-29/64;fBox(D,x,y,dx,dy,a-.04,b+.04,bot-.03,bot,0,.06,pietra);fBox(D,x,y,dx,dy,a-.04,b+.04,yt-9/64,yt-6/64,0,.07,pietra)}}
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.1,h-.03,0,.12,pietra);fBox(D,x,y,dx,dy,0,1,h-.03,h+.04,0,.19,tile)}}

// the upper floors of an Austrian-age palazzo: white stone frames and a gable over each window
function trUpper(g,base){g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,700,['#0001','#fff3','#fff2']);
  g.fillStyle='#f2ece0';g.fillRect(0,0,64,5);g.fillRect(0,31,64,3);g.fillStyle='#0003';g.fillRect(0,5,64,1.5);
  for(const y of[10,40]){const sc=pick2(trShut);for(const x of[10,41]){g.fillStyle='#f2ece0';g.fillRect(x-2,y-2,17,23);g.beginPath();g.moveTo(x-3,y-2);g.lineTo(x+6.5,y-8);g.lineTo(x+16,y-2);g.fill();
      g.fillStyle='#22303e';g.fillRect(x,y,13,19);g.fillStyle='#8aaccc';g.fillRect(x+1,y+1,5,7);g.fillStyle='#f2ece0';g.fillRect(x+6,y,1.2,19);g.fillRect(x,y+8,13,1.2);
      if(rnd()<.3){g.fillStyle=sc;g.fillRect(x,y,13,19);g.fillStyle='#0004';for(let i=y+2;i<y+19;i+=3)g.fillRect(x,i,13,.8)}}}}

function trFacade(base,lower){const t=texOf(64,128,g=>{trUpper(g,base);
  g.fillStyle='#d8d0c0';g.fillRect(0,64,64,64);g.fillStyle='#0002';for(let y=72;y<128;y+=10)g.fillRect(0,y,64,1.2);g.fillStyle='#f2ece0';g.fillRect(0,64,64,3);
  const shop=(bg,title,fg,fill)=>{g.fillStyle='#4a3424';g.beginPath();g.arc(32,94,25,Math.PI,0);g.fill();g.fillRect(7,94,50,34);g.fillStyle='#1a120c';g.fillRect(10,86,44,42);fill();g.fillStyle=bg;g.fillRect(5,71,54,11);txt(g,title,32,76.8,title.length>10?4.6:6,fg,'900')};
  if(lower==='buffet')shop('#6a1a14','BUFFET','#fff4d0',()=>{g.fillStyle='#f4e4c0';g.fillRect(12,88,40,40);for(let i=0;i<4;i++){g.fillStyle='#b8584a';g.beginPath();g.ellipse(19+i*9,100,4,7,0,0,7);g.fill()}g.fillStyle='#8a5a34';g.fillRect(12,112,40,3)});
  else if(lower==='caffe')shop('#2a1a12','CAFFÈ','#e8c060',()=>{g.fillStyle='#ffd890';g.fillRect(12,88,40,40);for(const x of[20,42]){g.fillStyle='#5a3016';g.fillRect(x-7,108,14,3);g.fillRect(x-1,111,2,14);g.fillStyle='#fff';g.fillRect(x-3,102,6,6)}});
  else if(lower==='farmacia')shop('#14502a','FARMACIA','#fff',()=>{g.fillStyle='#e8f0e4';g.fillRect(12,88,40,40);g.fillStyle='#1a8a3a';g.fillRect(28,96,8,24);g.fillRect(20,104,24,8)});
  else if(lower==='chiuso'){g.fillStyle='#5a4030';g.fillRect(10,82,44,46);g.fillStyle='#4a3022';for(let x=14;x<54;x+=7)g.fillRect(x,82,1.4,46);g.fillStyle='#fff';g.fillRect(14,93,36,20);txt(g,'NO SE POL',32,99,5.4,'#8a1010','900');txt(g,'(CHIUSO)',32,108,4.4,'#111','900')}
  else{g.fillStyle='#c0b4a0';g.fillRect(16,84,32,44);g.beginPath();g.arc(32,92,16,Math.PI,0);g.fill();g.fillStyle='#34261c';g.fillRect(20,92,24,36);g.beginPath();g.arc(32,92,12,Math.PI,0);g.fill();g.fillStyle='#140c08';g.fillRect(31,82,2,46);g.fillStyle='#d8a830';g.fillRect(27,108,2,4);g.fillRect(35,108,2,4)}
  g.fillStyle='#8a847a';g.fillRect(0,123,64,5)});t.lay='tr';return t}

function trArch(base){const t=texOf(64,128,g=>{trUpper(g,base);g.clearRect(0,64,64,64);g.fillStyle='#e4ddcc';g.fillRect(0,64,64,64);g.fillStyle='#f2ece0';g.fillRect(0,64,64,3);
  g.globalCompositeOperation='destination-out';g.beginPath();g.ellipse(32,92,25,18,0,Math.PI,0);g.lineTo(57,128);g.lineTo(7,128);g.fill();g.globalCompositeOperation='source-over'});t.lay='tr';return t}

const trStone=(tone,extra)=>texOf(64,128,g=>{g.fillStyle=hex(tone,-28);g.fillRect(0,0,64,128);for(let y=0;y<128;y+=10)for(let x=((y/10)%2)*-10;x<64;x+=20){g.fillStyle=hex(tone,(rnd()*22-11)|0);g.fillRect(x+.5,y+.5,19,9)}speck(g,0,0,64,128,800,['#0002','#fff2']);if(extra)extra(g)});

// a tall arched window with its white frame
const bifora=(g,x,y,w,h)=>{g.fillStyle='#f4efe2';g.fillRect(x-2,y,w+4,h+2);g.beginPath();g.arc(x+w/2,y,w/2+2,Math.PI,0);g.fill();g.fillStyle='#22303e';g.fillRect(x,y,w,h);g.beginPath();g.arc(x+w/2,y,w/2,Math.PI,0);g.fill();g.fillStyle='#f4efe2';g.fillRect(x+w/2-.6,y-w/2,1.2,h+w/2)};

// Municipio: two floors of arches over a stone base
const trComune=k=>texOf(64,128,g=>{g.fillStyle='#e6dcc4';g.fillRect(0,0,64,128);speck(g,0,0,64,128,700,['#0001','#fff3']);
  for(const y of[0,31,63,95]){g.fillStyle='#f6f2e6';g.fillRect(0,y,64,4)}for(const x of[0,30,60]){g.fillStyle='#cfc4aa';g.fillRect(x,0,4,128)}
  for(const x of[9,39]){bifora(g,x,14,16,15);bifora(g,x,45,16,16);bifora(g,x,77,16,16)}
  if(k){g.fillStyle='#4a3020';g.fillRect(16,106,32,22);g.beginPath();g.arc(32,106,16,Math.PI,0);g.fill()}else for(const x of[9,39])bifora(g,x,108,16,20)});

// the neoclassical side of Sant'Antonio and the plain stone of the cathedral with its rose window
const trTempio=()=>trStone('#d8d2c2',g=>{for(const x of[6,28,50]){g.fillStyle='#f2eee2';g.fillRect(x,30,8,94);g.fillRect(x-2,26,12,5);g.fillRect(x-2,123,12,5)}g.fillStyle='#f2eee2';g.fillRect(0,18,64,7)});
const trDuomo=rose=>trStone('#c4b8a0',g=>{if(rose){g.fillStyle='#e8e0cc';g.beginPath();g.arc(32,56,24,0,7);g.fill();g.fillStyle='#2a3448';g.beginPath();g.arc(32,56,20,0,7);g.fill();g.strokeStyle='#e8e0cc';g.lineWidth=2.2;
    for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(32,56);g.lineTo(32+Math.cos(a)*20,56+Math.sin(a)*20);g.stroke()}g.beginPath();g.arc(32,56,8,0,7);g.stroke()}
  else{g.fillStyle='#2a2420';g.fillRect(28,44,8,24);g.beginPath();g.arc(32,44,4,Math.PI,0);g.fill()}});

const trGate=open=>trStone('#a89c86',g=>{g.fillStyle='#d8ceb8';g.fillRect(8,56,48,72);g.beginPath();g.arc(32,62,24,Math.PI,0);g.fill();
  g.fillStyle=open?'#ffc060':'#3a2410';g.fillRect(13,68,38,60);g.beginPath();g.arc(32,68,19,Math.PI,0);g.fill();
  if(open){g.fillStyle='#fff0c0';g.fillRect(24,72,16,56);g.fillStyle='#3a2410';g.fillRect(13,68,7,60);g.fillRect(44,68,7,60)}else{g.fillStyle='#1a1008';for(let x=14;x<52;x+=6)g.fillRect(x,52,1,76);g.fillStyle='#b8b8c0';for(let y=74;y<124;y+=10)for(let x=17;x<48;x+=8)g.fillRect(x,y,2,2)}
  g.fillStyle='#b81a20';g.fillRect(25,14,14,18);g.fillStyle='#fff';g.fillRect(31,17,2,13);g.fillRect(27,21,10,2);g.beginPath();g.moveTo(32,14);g.lineTo(35,19);g.lineTo(29,19);g.fill();});

const trFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*22-11)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff3'])});

const TRCOL=['#e8dcb8','#e0b080','#d8a8a0','#c8ccc4'];

// run once, in the order listed in main.js
export function avvia(){
TRSKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2a72c4');gr.addColorStop(.6,'#8ec0ea');gr.addColorStop(1,'#e8f0f2');g.fillStyle=gr;g.fillRect(0,0,w,h);
  // clouds drawn out by the wind
  for(let i=0;i<14;i++){g.fillStyle=`rgba(255,255,255,${.3+rnd()*.35})`;g.beginPath();g.ellipse(rnd()*w,8+rnd()*34,34+rnd()*70,1.6+rnd()*3.4,-.06,0,7);g.fill()}
  // the Karst behind the town
  const hz=h-4;g.fillStyle='#6a8270';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=12)g.lineTo(x,hz-7-Math.sin(x*.011)*5-rnd()*2.5);g.lineTo(w,h);g.fill()});
Object.assign(DRAW,{
 tsm:(g,f)=>{g.fillStyle='#b86238';g.fillRect(26,46,5,14+(f?-3:0));g.fillRect(34,46,5,14+(f?0:-3));g.fillRect(23,24,18,16);g.fillStyle='#0a8a9a';g.fillRect(25,27,14,14);g.fillStyle='#f04060';g.fillRect(22,38,20,13);g.fillStyle='#b86238';g.beginPath();g.arc(32,16,8,0,7);g.fill();g.fillStyle='#4a2008';g.fillRect(22,6,20,7);g.fillStyle='#111';g.fillRect(25,13,6,4);g.fillRect(33,13,6,4);g.fillStyle='#ffc814';g.fillRect(44,f?6:10,7,16)},
 tsv:(g,f)=>{g.fillStyle='#38343a';g.fillRect(25,44,6,16+(f?-3:0));g.fillRect(34,44,6,16+(f?0:-3));g.fillStyle='#664c28';g.fillRect(21,22,22,24);g.fillStyle='#f4f0e4';g.fillRect(29,22,6,12);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#e8e4dc';g.fillRect(25,18,14,3);g.fillStyle='#3a463a';g.fillRect(23,4,19,6);g.fillStyle='#fff';g.fillRect(40,26,12,17);g.fillStyle='#c81a14';g.beginPath();g.arc(46,37,3,0,7);g.fill()},
 tsb:(g,f)=>{g.fillStyle='#111116';g.fillRect(25,42,6,18+(f?-3:0));g.fillRect(34,42,6,18+(f?0:-3));g.fillStyle='#f8f4ec';g.fillRect(21,22,22,20);g.fillStyle='#111116';g.fillRect(23,32,18,20);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#140c08';g.fillRect(24,6,16,5);g.fillRect(26,18,12,3);g.fillStyle='#fff';g.fillRect(44,f?6:10,9,9);g.fillStyle='#c8ccd4';g.fillRect(8,34,16,3)},
 tsw:(g,f)=>{g.fillStyle='#9a341a';g.fillRect(25,42,6,18+(f?-3:0));g.fillRect(34,42,6,18+(f?0:-3));g.fillStyle='#f4f0e8';g.fillRect(21,22,22,22);g.fillStyle='#08185a';for(let y=25;y<42;y+=5)g.fillRect(21,y,22,2.5);g.fillStyle='#b86238';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#08185a';g.fillRect(24,5,17,7);g.fillStyle='#c88030';g.fillRect(47,8,3,48);g.fillStyle='#c81a14';g.fillRect(44,f?2:5,9,14)},
 chi:g=>{g.fillStyle='#5a2c10';g.beginPath();g.ellipse(32,32,15,22,.5,0,7);g.fill();g.strokeStyle='#e0b070';g.lineWidth=4;g.beginPath();g.moveTo(42,15);g.quadraticCurveTo(24,28,34,36);g.quadraticCurveTo(40,44,22,50);g.stroke()},
 cia:g=>{g.save();g.translate(32,32);g.rotate(.5);g.fillStyle='#ffc814';g.beginPath();g.ellipse(0,0,13,26,0,0,7);g.fill();g.strokeStyle='#1a40c0';g.lineWidth=5;g.beginPath();g.moveTo(-11,-6);g.lineTo(0,-18);g.lineTo(11,-6);g.stroke();g.restore()},
 psn:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,44,27,13,0,0,7);g.fill();g.strokeStyle='#b8741c';g.lineWidth=11;g.beginPath();g.arc(32,36,14,.4,6.1);g.stroke();g.strokeStyle='#5a2a0c';g.lineWidth=2;g.setLineDash([3,5]);g.beginPath();g.arc(32,36,14,.4,6.1);g.stroke();g.setLineDash([])},
 cpb:g=>{g.fillStyle='#d8ecf4';g.fillRect(20,14,24,40);g.fillStyle='#8a4a18';g.fillRect(22,26,20,26);g.fillStyle='#f4e4c8';g.fillRect(22,20,20,8);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(20,14,24,40)},
 jot:g=>{g.fillStyle='#8a5a2a';g.beginPath();g.ellipse(32,42,27,14,0,0,7);g.fill();g.fillStyle='#c86a1c';g.beginPath();g.ellipse(32,38,22,9,0,0,7);g.fill();g.fillStyle='#f0dca0';for(const [x,y]of[[20,36],[30,40],[41,37],[34,33]]){g.beginPath();g.arc(x,y,3,0,7);g.fill()}g.strokeStyle='#fff9';g.lineWidth=2;for(const x of[24,38]){g.beginPath();g.moveTo(x,28);g.quadraticCurveTo(x+7,18,x,8);g.stroke()}},
 por:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,44,29,15,0,0,7);g.fill();g.fillStyle='#f0e0a0';g.beginPath();g.ellipse(22,42,13,8,0,0,7);g.fill();g.fillStyle='#d8807a';for(const x of[30,37,44]){g.beginPath();g.ellipse(x,39,6,10,-.4,0,7);g.fill()}g.fillStyle='#f8f4e4';g.beginPath();g.arc(48,48,5,0,7);g.fill()},
 sac:g=>{g.fillStyle='#b8905a';g.beginPath();g.moveTo(18,20);g.quadraticCurveTo(6,58,20,58);g.lineTo(46,58);g.quadraticCurveTo(58,58,46,20);g.fill();g.fillStyle='#6a4a22';g.fillRect(22,16,20,5);txt(g,'CAFFÈ',32,40,9,'#3a2008','900');g.fillStyle='#4a2008';for(const [x,y]of[[26,12],[34,9],[40,13]]){g.beginPath();g.ellipse(x,y,3,4,.5,0,7);g.fill()}},
 cpp:g=>{g.fillStyle='#8a4a18';g.beginPath();g.ellipse(32,42,28,9,0,0,7);g.fill();g.fillRect(19,20,26,22);g.beginPath();g.ellipse(32,20,13,7,0,0,7);g.fill();g.fillStyle='#d81414';g.fillRect(19,33,26,7)}});
Object.assign(SP,{tsm:mk('tsm',2),tsv:mk('tsv',2),tsb:mk('tsb',2),tsw:mk('tsw',2),chi:mk('chi'),cia:mk('cia'),psn:mk('psn'),cpb:mk('cpb'),jot:mk('jot'),por:mk('por'),sac:mk('sac'),cpp:mk('cpp')});
// the girl, the old man and the barman keep their distance and throw ('i'), the sailor comes at you with his oar
Object.assign(BEH,{tsm:'i',tsv:'i',tsb:'i',tsw:'m'});
Object.assign(ST,{tsm:{hp:3,sp:2.0,dmg:7,z:0,hs:1,ws:.66},tsv:{hp:4,sp:1.5,dmg:8,z:0,hs:1.04,ws:.66},tsb:{hp:3,sp:1.7,dmg:7,z:0,hs:1.04,ws:.66},tsw:{hp:4,sp:2.1,dmg:8,z:0,hs:1.04,ws:.68}});
Object.assign(COLS,{tsm:[0xff9a8a0a,0xff3862b8,0xff5a3cf0,0xff14c8ff],tsv:[0xff28486a,0xfff4f8fa,0xffd8dce0,0xff1410c0],tsb:[0xfff4f8fa,0xff100c0c,0xff88a8e8,0xff0c2850],tsw:[0xfff4f8fa,0xff5a180a,0xff30a0d8,0xff1414d0],
  chi:[0xff102c5a,0xff2a5a98,0xff70b0e0],cia:[0xff14c8ff,0xffc04020,0xffffffff,0xff3862b8]});
CITIES.tr={id:'tr',name:'Trieste',ht:{w:3.2,C:3.6,M:4,N:4,X:3.2},wh:{a:3.2,b:3.2,c:3.2,d:3.2,w:3.2,C:3.6,M:4,N:4,X:3.2},full:'wCMNX',noShop:'wCMNX',colCol:0xe4ddcc,day:true,fog:[214,228,240],fogD:36,sunA:.9,
  bassi:[[34,30,37,35]],   // the Roman theatre: you see over it
  fogC:0xd6e4ee,fogN:14,fogF:52,bgC:0x8ec0ea,sunI:2.4,sunE:.75,hemiI:1.55,expo:.9,wet:0,lay:'tr',det:trDet,balconi:1,noBalu:true,covSun:()=>.3,facades:'abcd',hazard:'bora',ammoN:25,drop:.45,w:56,h:62,tr:14,
  // flat along the sea and in the Borgo Teresiano; the hill of San Giusto climbs to the east
  rilievo:{verso:[1,0],da:38,a:48,alto:3,riva:{verso:[0,1],da:17,a:28},case:{fianchi:{a:0xe8dcb8,b:0xe0b080,c:0xd8a8a0,d:0xc8ccc4,w:0xa89c86}}},
  build(){const {m,set,rect,street}=pen();
    rect(0,0,11,61,'W');                                                                       // the Adriatic
    rect(12,1,15,60,'q');rect(3,28,11,29,'q');                                                  // the Rive and the Molo Audace
    // ---- the Borgo Teresiano: a grid of straight streets round the Canal Grande
    for(const y of[3,9,23])street([[15,y],[44,y]],2);
    for(const x of[19,28,34,44])street([[x,3],[x,24]],1);
    street([[15,13],[34,13]],2);street([[15,19],[34,19]],2);
    rect(12,15,33,17,'W');rect(12,15,15,17,'q');rect(22,15,23,17,'q');                          // the Canal, the Rive bridge, Ponte Rosso
    rect(24,19,27,22,'q');                                                                     // Piazza del Ponterosso
    rect(34,12,35,20,'q');rect(36,13,41,18,'N');street([[35,11],[43,11]],1);street([[35,20],[43,20]],1);street([[43,11],[43,20]],2); // Sant'Antonio
    // ---- Corso Italia and Piazza Unita', open on the sea, with the Municipio at its far end
    street([[15,26],[46,26]],2);
    rect(16,30,26,39,'q');rect(27,31,29,38,'M');street([[15,29],[31,29]],2);street([[15,40],[31,40]],2);
    street([[31,26],[31,47]],2);
    // ---- the Roman theatre
    rect(33,28,39,37,'q');rect(34,30,37,35,'Z');
    // ---- Cittavecchia and Cavana
    street([[15,43],[40,43]],1);street([[15,47],[38,47]],2);for(const x of[22,27])street([[x,40],[x,52]],1);street([[36,36],[36,47]],1);
    street([[15,52],[40,52]],2);street([[15,58],[40,58]],2);for(const x of[22,30,38])street([[x,47],[x,58]],x===30?2:1);
    // ---- the hill: the lanes that climb to San Giusto, the castle and the cathedral
    street([[31,39],[45,39]],2);street([[44,23],[46,26],[49,24],[54,24],[54,38],[52,39]],2);
    rect(42,29,45,35,'q');rect(46,27,52,35,'w');set(46,31,'X');
    rect(43,28,44,28,'q');rect(43,36,44,38,'q');                                             // the two steps up to the castle square
    rect(42,39,52,40,'q');rect(42,40,45,48,'q');rect(46,42,51,47,'C');street([[36,47],[42,47]],1);street([[40,52],[44,49],[45,48]],2);
    // the little square of the Arco di Riccardo: the arch leans on the western house, nobody walks under it (its
    // footprint is solid) and the way goes round its free side
    rect(35,44,38,46,'q');rect(35,45,36,45,'Z');
    return skin(m,3413,'a','b','c','d')},
  signs:[[21,35,['PIAZZA UNITÀ']],[10,28,['MOLO AUDACE']],[23,16,['PONTE ROSSO']],[34,16,["SANT'ANTONIO"]],[35,28,['TEATRO ROMANO']],[43,32,['SAN GIUSTO','CASTELLO']],[43,42,['CATTEDRALE']],[20,26,['CORSO ITALIA']],[14,52,['LE RIVE']],[31,45,['CITTAVECCHIA']]],
  graf:[[20,9,['NO SE POL']],[31,13,['VIVA L’A','E PO’ BON']],[22,43,['BORA:','TIGNIVE']],[38,47,['CAPO IN B','O NIENTE']],[28,21,['OSMIZA','→ 3 KM']],[30,56,['BARCOLA','365 GIORNI']],[44,24,['XE SOLO','UN REFOLO']],[19,57,['NO SE POL','GNANCA QUA']],[27,50,['MULI, A','BAGNO!']]],
  tex(){stato.seed=111;const F=b=>[trFacade(b,'buffet'),trFacade(b,'caffe'),trFacade(b,'portone'),trFacade(b,'farmacia'),trFacade(b,'chiuso')],[A,B,C,D]=TRCOL;
    return{WT:{a:F(A),b:F(B),c:F(C),d:F(D),w:[trStone('#a89c86'),trStone('#9c907c'),trStone('#b4a890')],C:[trDuomo(false),trDuomo(true)],M:[trComune(false),trComune(true)],N:[trTempio()],X:[trGate(false),trGate(true)]},
      ARCH:[trArch(A),trArch(B),trArch(C)],SHOPS:['buffet','caffe','farmacia','portone'].map(k=>texOf(64,64,g=>{const c=trFacade(D,k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[trFacade(B,'portone')],
      plaque:l=>texOf(64,128,g=>{const t=trFacade(A,'portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f8f4ea';g.fillRect(4,69,56,l[1]?19:12);g.strokeStyle='#8a1a14';g.strokeRect(5.5,70.5,53,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?75+i*7.5:75,s.length>9?4.6:5.6,'#2a1a14','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=trFacade(B,'portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4ecd8';g.fillRect(0,67,64,57);speck(g,0,67,64,57,400,['#0002','#fff3']);g.save();g.translate(32,94);g.rotate(-.07);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11,y=(i-(l.length-1)/2)*13;txt(g,s,0,y,z,'#111','900');txt(g,s,-.8,y-1,z,i?'#c81a20':'#1a1a1a','900')});g.restore()})}},
  arch:()=>stato.ARCH[0],floors:[trFloor('#b8b0a4','#80786c',4),trFloor('#dcd4c4','#a8a090',2),trFloor('#a8a29a','#706a62',5),trFloor('#b8b0a4','#80786c',4)],outFloor:0,vault:VAULT,sky:TRSKY,contorno:{},
  start:{x:13.5,y:55.5,a:-Math.PI/2},menu:{x:18.5,y:35,a:0},exit:{x:46.5,y:31.5,label:'Castello'},
  npcs:[],lights:[],shot:'chi',bolt:'cia',hpS:'psn',amS:'sac',icon:'tsm',band:['#c81a20','#f8f4ec','#c81a20'],noCorpse:'',
  mus:{bpm:112,bass:[45,52,45,52,50,45,52,45],arp:[[69,72,76,81],[69,72,76,81],[68,71,74,76],[68,71,74,76],[74,77,81,86],[69,72,76,81],[68,71,76,80],[69,72,76,81]]},
  mini(mg,s){mg.fillStyle='#c8bca0';mg.fillRect(46*s,27*s,7*s,9*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#c81a20';mg.fillRect(46*s-1,31*s-1,s+3,s+3)},
  legend:[['tsm','Mula di Barcola: ciabatte volanti'],['tsv','Il vecio del «No se pol»'],['tsb','Barista pignolo'],['tsw','Velista della Barcolana'],['ga','Cocal (gabbiano)']],
  kill:{tsm:['Torna a prendere il sole','Ha perso una ciabatta e la dignità','Va a fare il bagno, a gennaio'],tsv:['Stavolta se pol','Va a guardare un cantiere','Il modulo è finito nel canale'],tsb:['Turno finito, macchina spenta','Ti fa un capo in B e si calma','Chiude per ferie fino a marzo'],tsw:['Ha scuffiato','Si ritira dalla Barcolana','Va ad asciugare le vele'],ga:['Cocal abbattuto: la merenda è salva','Niente più panino per lui','Plana in canale, offeso']},
  brag:['Ciàpa questa!','No se pol sparar qua!','Te ga capì o no?','Fora dai piedi, foresto!','Questa xe per ti!','Va remengo!'],
  steal:()=>'',
  col:{mdl:'cappello',sc:.9,lab:'Cappelli',emo:'🎩',one:'Cappello',many:'cappelli',pts:[[7,33],[20,3],[41,21],[24,35],[38,52],[18,58],[53,38]],
    got:n=>n?`Cappello ripreso! Ne mancano ${n}`:'',lines:['Il mio cappello!','Ciapà al volo!','Questo no lo mollo più','La bora no me frega','Ancora un poco umido']},
  txt:{tag:'La città dove vola tutto',blurb:'Trova 7 cappelli e il castello si aprirà.',
    go:'Ciò, andemo!',coverS:'Al riparo',coverT:'Sotto i portici',ammo:'Chicchi',noAmmo:'Chicchi finiti! Cerca un sacco di caffè',ammoPick:'Sacco di caffè: +25',hpPick:'+30 salute',
    hpPickK:{h:'Presnitz! +30 salute',f:'Jota bollente! +30 salute',s:'Capo in B! +30 salute'},full:'Porzina col kren e crauti: salute piena!',
    obj:n=>`Trova ancora ${n} cappelli per aprire il castello`,open:'Il castello è aperto: entra dal portone',opened:'Sette cappelli! Il castello di San Giusto si apre',all:'Tutti sistemati: ora resta solo il vento',
    winT:'Trieste xe tua',win:(tm,k,t)=>`Sei salito al castello di San Giusto in ${tm}, con 7 cappelli e ${k} nemici eliminati su ${t}. Viva l’A e po’ bon.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. No se pol! Riprova.`}};
furnish(CITIES.tr,{seed:3413,props:{views:[[18.5,35,0]]},
  coll:[[7,33],[20,3],[41,21],[24,35],[38,52],[18,58],[53,38]],
  foes:[['tsm',8],['tsv',7],['tsb',7],['tsw',8],['ga',7]],pick:[['h',5],['f',4],['s',3],['r',2],['a',22]],lamps:30,sgombro:(x,y)=>(x>34&&x<40&&y>42&&y<48)||(x>33.5&&x<38.5&&y>29.5&&y<36.5),   // no lamps by the arch and the theatre's chain
  obs(ob){
    ob('trfontana',24.5,34.5,.6,1.3,1.5);ob('trjoyce',22.2,16.5,.16,1.1,.4);
    for(const [x,y]of[[42.3,39.3],[42.3,42.5],[42.3,45.5],[50.5,39.3]])ob('trcolonna',x,y,.16,1.5,.4);
    for(const [x,y]of[[16.5,30.4],[18.5,30.4]])ob('trtavolo',x,y,.25,.7,.7)}});
}

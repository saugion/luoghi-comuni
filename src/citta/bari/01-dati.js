import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {COLS} from '../../motore/05-logica.js';
import {OPEN, pen, skin, isolati, furnish} from '../piante/01-comune.js';

export let BAWATER;
let BASKY;
// ================= Bari: textures, sprites and the city =================
// Plan after the street map (ArcGIS World_Street_Map, 16.864-16.876 E, 41.122-41.132 N), north up, about 17 map pixels a cell.
const baShut=['#2f6a52','#7a4a26','#2a5a78','#8a8a80'];

function baUpper(g,base){g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,900,['#0002','#fff3','#0001','#9a8a6a18']);
  for(let y=0;y<64;y+=8){g.fillStyle='#0000000c';g.fillRect(0,y,64,.7)}g.fillStyle='#f6f0e0';g.fillRect(0,0,64,4);g.fillStyle='#0003';g.fillRect(0,4,64,1.5);
  for(const y of[10,41]){const sc=baShut[rnd()*4|0];for(const x of[10,40]){g.fillStyle='#f6f0e0';g.fillRect(x-1.5,y-2,17,23);const shut=rnd()<.35;g.fillStyle=shut?sc:'#1e2630';g.fillRect(x,y,14,21);
      if(shut){g.fillStyle='#0004';for(let i=y+1;i<y+21;i+=2)g.fillRect(x,i,14,.7);g.fillRect(x+6.6,y,.8,21)}else{g.fillStyle='#8fb0c8';g.fillRect(x+1,y+1,5,6);g.fillStyle='#f6f0e0';g.fillRect(x+6.6,y,.8,21)}
      g.fillStyle='#22262a';g.fillRect(x-4,y+13,22,1);for(let i=x-4;i<=x+18;i+=2.6)g.fillRect(i,y+13,.6,9);g.fillStyle='#f6f0e0';g.fillRect(x-5,y+22,24,2);
      // washing and geraniums on the balconies
      if(rnd()<.4)for(let k=0;k<4;k++){g.fillStyle=pick2(['#ffffff','#d83a3a','#3a7ad8','#ffd23a','#ffffff']);g.fillRect(x-3+k*5,y+14,4,5+rnd()*5)}
      else if(rnd()<.25){g.fillStyle='#b8602a';g.fillRect(x+2,y+18,5,4);g.fillStyle='#e8304a';g.fillRect(x+1,y+15,7,3)}}}}

function baFacade(base,lower){const t=texOf(64,128,g=>{baUpper(g,base);
  g.fillStyle=hex(base,-12);g.fillRect(0,64,64,64);speck(g,0,64,64,64,300,['#0003','#fff2']);g.fillStyle='#f6f0e0';g.fillRect(0,64,64,3);
  const shop=(bg,title,fg,fill)=>{g.fillStyle='#f6f0e0';g.fillRect(7,73,50,55);g.fillStyle='#1a120c';g.fillRect(10,82,44,46);fill();g.fillStyle=bg;g.fillRect(6,70,52,9);txt(g,title,32,74.8,title.length>11?4.4:5.4,fg,'900')};
  if(lower==='foca')shop('#b8322a','PANIFICIO','#ffe8a0',()=>{g.fillStyle='#f0d8a0';g.fillRect(12,84,40,44);for(let i=0;i<6;i++){const x=20+(i%2)*24,y=92+(i/2|0)*13;g.fillStyle='#d89838';g.beginPath();g.arc(x,y,8,0,7);g.fill();g.fillStyle='#c82a1a';for(let k=0;k<4;k++){g.beginPath();g.arc(x-4+k*2.6,y-2+(k%2)*5,1.7,0,7);g.fill()}}});
  else if(lower==='birra')shop('#1a5a3a','BAR PERONI','#fff',()=>{const gr=g.createLinearGradient(0,82,0,128);gr.addColorStop(0,'#ffe0a0');gr.addColorStop(1,'#a8682a');g.fillStyle=gr;g.fillRect(12,84,40,44);g.fillStyle='#5a3418';g.fillRect(12,106,40,5);for(let i=0;i<8;i++){g.fillStyle='#6a3a10';g.fillRect(14+i*4.8,92,2.8,12);g.fillRect(14.9+i*4.8,88,1,4);g.fillStyle='#f4f0e0';g.fillRect(14+i*4.8,96,2.8,3)}});
  else if(lower==='pesce')shop('#1a4a8a','CRUDO DI MARE','#fff',()=>{g.fillStyle='#d8ecf4';g.fillRect(12,84,40,44);for(let i=0;i<10;i++){const x=16+(i%3)*13+rnd()*4,y=92+(i/3|0)*10;g.fillStyle=pick2(['#8aa8b8','#a86a8a','#e88a7a','#4a2a5a']);g.beginPath();g.ellipse(x,y,6,3,rnd(),0,7);g.fill()}});
  else if(lower==='bombo')shop('#e8e0c8','BOMBONIERE','#8a2a5a',()=>{g.fillStyle='#f4dce4';g.fillRect(12,84,40,44);for(let i=0;i<9;i++){g.fillStyle=pick2(['#ffffff','#e8a0c0','#a0c8e8']);g.beginPath();g.arc(18+(i%3)*13,92+(i/3|0)*12,4.5,0,7);g.fill();g.fillStyle='#d8b048';g.fillRect(17+(i%3)*13,86+(i/3|0)*12,2,3)}});
  else if(lower==='portone'){g.fillStyle='#efe6cc';g.fillRect(14,78,36,50);g.beginPath();g.arc(32,90,18,Math.PI,0);g.fill();g.fillStyle='#4a2a16';g.fillRect(18,90,28,38);g.beginPath();g.arc(32,90,14,Math.PI,0);g.fill();g.fillStyle='#1e140c';g.fillRect(31,78,2,50);
    // the little shrine every doorway in the old town has
    g.fillStyle='#2a4a8a';g.fillRect(51,92,9,12);g.fillStyle='#ffd880';g.fillRect(53,94,5,7);g.fillStyle='#c82a2a';g.fillRect(52,105,7,2)}
  else{g.fillStyle='#e4d8bc';g.fillRect(12,78,40,50);g.fillStyle='#3a2a20';g.fillRect(15,82,34,46);for(let x=16;x<49;x+=3.4){g.fillStyle=pick2(['#e83a3a','#f4f4f4','#3a9a5a','#ffd23a','#3a6ad8']);g.fillRect(x,82,2,46)}} // bead curtain
  g.fillStyle='#8a8272';g.fillRect(0,124,64,4)});t.lay='na';return t}

function baArch(base){const t=texOf(64,128,g=>{baUpper(g,base);g.clearRect(0,64,64,64);g.fillStyle='#e8dcc0';g.fillRect(0,64,64,64);g.fillStyle='#f6f0e0';g.fillRect(0,64,64,4);g.fillRect(0,123,10,5);g.fillRect(54,123,10,5);
  g.globalCompositeOperation='destination-out';g.beginPath();g.arc(32,94,23,Math.PI,0);g.lineTo(55,128);g.lineTo(9,128);g.fill();g.globalCompositeOperation='source-over'});t.lay='na';return t}

// the white limestone of Bari Vecchia
function baStone(tone,extra){return texOf(64,128,g=>{g.fillStyle=tone;g.fillRect(0,0,64,128);for(let y=0;y<128;y+=8)for(let x=((y/8)%2)*-8;x<64;x+=16){g.fillStyle=hex(tone,(rnd()*22-12)|0);g.fillRect(x+.5,y+.5,15,7)}speck(g,0,0,64,128,900,['#0002','#fff3','#6a5a3a18']);if(extra)extra(g)})}

const baDoor=open=>baStone('#ece2c8',g=>{g.fillStyle='#fbf5e4';g.fillRect(6,52,52,76);g.beginPath();g.arc(32,60,26,Math.PI,0);g.fill();
  g.fillStyle=open?'#ffc060':'#3a2414';g.fillRect(12,66,40,62);g.beginPath();g.arc(32,66,20,Math.PI,0);g.fill();
  if(open){g.fillStyle='#fff0c0';g.fillRect(24,70,16,58);g.fillStyle='#3a2414';g.fillRect(12,66,7,62);g.fillRect(45,66,7,62)}else{g.fillStyle='#1e120a';g.fillRect(31,48,2,80);for(const y of[72,92,112]){g.fillStyle='#4a3020';g.fillRect(16,y,12,12);g.fillRect(36,y,12,12)}g.fillStyle='#c9a24a';g.beginPath();g.arc(27,100,2,0,7);g.arc(37,100,2,0,7);g.fill()}
  txt(g,'SAN NICOLA',32,30,6.4,'#5a4a30','900')});

const baFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*20-10)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff3'])});

// run once, in the order listed in main.js
export function avvia(){
BAWATER=texOf(64,64,g=>{g.fillStyle='#1a72a8';g.fillRect(0,0,64,64);for(let i=0;i<90;i++){g.fillStyle=rnd()<.5?'#3aa8d0':'#105a88';g.fillRect(rnd()*64,rnd()*64,3+rnd()*9,1.2)}});
BASKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2474d0');gr.addColorStop(.55,'#78bcee');gr.addColorStop(.9,'#e4f2f8');gr.addColorStop(1,'#f4eedc');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<9;i++){g.fillStyle=`rgba(255,255,255,${.2+rnd()*.25})`;g.beginPath();g.ellipse(rnd()*w,14+rnd()*34,30+rnd()*60,4+rnd()*6,0,0,7);g.fill()}
  const hz=h-8;g.fillStyle='#1f76ae';g.fillRect(0,hz-3,w,11);g.fillStyle='#f4f4f4';for(let i=0;i<14;i++){const x=rnd()*w;g.beginPath();g.moveTo(x,hz-10);g.lineTo(x+5,hz-2);g.lineTo(x,hz-2);g.fill();g.fillRect(x-4,hz-2,11,2)}
  g.fillStyle='#e4dcc4';for(let x=420;x<700;x+=7+(rnd()*8|0))g.fillRect(x,hz-3-rnd()*9,7,11);g.fillStyle='#d8ccb0';g.fillRect(0,hz+2,w,8)});
Object.assign(DRAW,{
 si:(g,f)=>{g.fillStyle='#141c3a';g.beginPath();g.moveTo(20,56);g.lineTo(25,24);g.lineTo(39,24);g.lineTo(46,56);g.fill();g.fillStyle='#f4f0e4';g.fillRect(27,32,12,22);g.fillStyle='#d08a68';g.beginPath();g.arc(32,16,8,0,7);g.fill();g.fillStyle='#c8c4c0';g.beginPath();g.arc(32,12,9,Math.PI,0);g.fill();g.beginPath();g.arc(32,5,4,0,7);g.fill();g.fillStyle='#111';g.fillRect(28,15,3,2);g.fillRect(34,15,3,2);g.strokeStyle='#c8904a';g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(46,f?26:30);g.lineTo(f?58:56,f?6:12);g.stroke()},
 pp:(g,f)=>{g.fillStyle='#e8c020';g.fillRect(23,46,7,14);g.fillRect(34,46,7,14);g.fillStyle='#14504a';g.fillRect(22,36,20,11);g.fillStyle='#f4f4f0';g.fillRect(21,21,22,16);g.fillStyle='#1a3a8a';for(let y=23;y<36;y+=4)g.fillRect(21,y,22,2);g.fillStyle='#a86844';g.beginPath();g.arc(32,13,7,0,7);g.fill();g.fillStyle='#c01810';g.beginPath();g.arc(32,9,8,Math.PI,0);g.fill();
   g.fillStyle='#993366';g.beginPath();g.arc(51,14,7,0,7);g.fill();g.strokeStyle='#993366';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(47+i*3,18);g.quadraticCurveTo(42+i*6+(f?3:-3),28,46+i*5,34);g.stroke()}g.fillStyle='#fff';g.fillRect(48,12,3,3);g.fillRect(53,12,3,3)},
 pa:(g,f)=>{g.fillStyle='#22242c';g.fillRect(23,44,8,16+(f?-3:0));g.fillRect(34,44,8,16+(f?0:-3));g.fillStyle='#52566a';g.beginPath();g.ellipse(32,32,15,15,0,0,7);g.fill();g.fillStyle='#f6f4ee';g.fillRect(28,20,8,24);g.fillStyle='#c81018';g.fillRect(31,22,3,14);g.fillStyle='#e8906a';g.beginPath();g.arc(32,13,8,0,7);g.fill();g.fillStyle='#141010';g.beginPath();g.arc(32,9,8,Math.PI,0);g.fill();g.fillRect(27,15,10,3);g.fillStyle='#d8dae0';g.fillRect(42,34,20,3);g.fillStyle='#d86a18';g.fillRect(44,26,16,8);g.fillStyle='#c81a08';g.fillRect(46,24,4,3);g.fillRect(54,25,4,3)},
 bur:g=>{g.fillStyle='#fbf8ec';g.beginPath();g.ellipse(32,38,19,18,0,0,7);g.fill();g.beginPath();g.moveTo(24,24);g.lineTo(27,10);g.lineTo(32,16);g.lineTo(38,9);g.lineTo(40,24);g.fill();g.fillStyle='#6a9a3a';g.fillRect(24,21,16,4);g.fillStyle='#e8e0c8';g.beginPath();g.ellipse(39,44,8,9,.5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(25,32,4,0,7);g.fill()},
 bol:g=>{g.fillStyle='#8a6a3a';g.beginPath();g.moveTo(4,40);g.lineTo(32,28);g.lineTo(60,40);g.lineTo(32,52);g.fill();g.fillStyle='#d89838';g.beginPath();g.ellipse(32,34,24,14,0,0,7);g.fill();g.fillStyle='#f0c060';g.beginPath();g.ellipse(32,32,19,10,0,0,7);g.fill();g.fillStyle='#c82a1a';for(const [x,y]of[[24,30],[34,27],[41,34],[30,37]]){g.beginPath();g.arc(x,y,4,0,7);g.fill()}g.fillStyle='#2a3a1a';g.fillRect(28,31,3,3);g.fillRect(38,29,3,3)},
 tar:g=>{g.fillStyle='#e8d8a8';g.fillRect(14,22,36,36);g.fillStyle='#c82a1a';g.fillRect(14,44,36,9);txt(g,'TARALLI',32,48.8,7,'#fff','900');g.strokeStyle='#c8842a';g.lineWidth=4;for(const [x,y]of[[24,18],[36,14],[44,22],[28,32],[40,33]]){g.beginPath();g.arc(x,y,6,0,7);g.stroke()}},
 rcc:g=>{g.fillStyle='#2a1030';g.beginPath();g.arc(32,34,15,0,7);g.fill();g.strokeStyle='#4a1a52';g.lineWidth=2.4;for(let i=0;i<24;i++){const a=i*.262;g.beginPath();g.moveTo(32+Math.cos(a)*13,34+Math.sin(a)*13);g.lineTo(32+Math.cos(a)*26,34+Math.sin(a)*26);g.stroke()}g.fillStyle='#f08a20';g.beginPath();g.arc(32,34,6,0,7);g.fill()},
 ore:g=>{for(const [x,y]of[[22,24],[40,20],[30,38],[46,40],[18,46]]){g.fillStyle='#e8c870';g.beginPath();g.ellipse(x,y,9,8,.4,0,7);g.fill();g.fillStyle='#c89a48';g.beginPath();g.ellipse(x,y,4.5,3.6,.4,0,7);g.fill()}}});
Object.assign(SP,{si:mk('si',2),pp:mk('pp',2),pa:mk('pa',2),bur:mk('bur'),bol:mk('bol'),tar:mk('tar'),rcc:mk('rcc'),ore:mk('ore')});
Object.assign(BEH,{si:'i',pp:'m',pa:'m'});
Object.assign(ST,{si:{hp:3,sp:1.5,dmg:8,z:0,hs:1,ws:.6},pp:{hp:4,sp:1.9,dmg:10,z:0,hs:1.05,ws:.65},pa:{hp:4,sp:2.05,dmg:5,z:0,hs:1.05,ws:.75}});
Object.assign(COLS,{si:[0xffe8f0f8,0xff70c8e8,0xff48a0d8,0xff3a1c14],pp:[0xff663399,0xff9966cc,0xfff0e8c0,0xff20c0e8],pa:[0xff1a6ad8,0xff1030c0,0xff60d8ff,0xfff0f4f8],bur:[0xffffffff,0xfff0fafc,0xffe0f4f8,0xffc8e8f0],mtr:[0xff4890c8,0xff3070a0,0xff78b8e0]});
CITIES.ba={id:'ba',name:'Bari',ht:{w:2.6,M:5.4,X:5.4},wh:{a:3,b:3,c:3,d:3,w:2.6,M:5.4,X:5.4,W:.4},full:'wMX',noShop:'wMX',colCol:0xf0e8d4,day:true,fog:[214,232,242],fogD:34,sunA:.55,sunE:.95,sunC:0xfffaf0,luce:{ombra:[.7,.76,.98],sole:[1.16,1.14,1.04]},balconi:1,
  fogC:0xdcecf4,fogN:14,fogF:52,bgC:0x78bcee,sunI:2.5,hemiI:1.45,expo:.9,wet:0,lay:'na',covSun:()=>.3,facades:'abcd',hazard:'orecchiette',wz:.3,ammoN:25,drop:.45,w:56,h:66,tr:14,
  build(){const {m,set,rect,street}=pen();
    // ---- the sea on three sides: the new port to the north-west, the Adriatic to the east
    const poly=(pts,c)=>{for(let y=1;y<stato.MH-1;y++)for(let x=1;x<stato.MW-1;x++){let n=0;const px=x+.5,py=y+.5;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [ax,ay]=pts[i],[bx,by]=pts[j];if((ay>py)!==(by>py)&&px<(bx-ax)*(py-ay)/(by-ay)+ax)n^=1}if(n)set(x,y,c)}};
    poly([[0,0],[19,0],[13,9],[12,17],[9,21],[0,23]],'W');
    poly([[36,0],[56,0],[56,56],[55,56],[45,47],[43,44],[41,39],[44,36],[50,31],[47,27],[43,23],[38,17],[36,10]],'W');
    // ---- the lungomare and Corso De Tullio around the old town
    street([[21,2],[16,9],[15,16],[12,22],[2,25]],2);
    street([[21,2],[33,2],[34,10],[35,17],[40,25],[46,30],[41,35],[39,40],[39,45]],2);
    // ---- Bari Vecchia: the lanes
    street([[25,3],[21,9],[21,14]],1);street([[21,9],[28,10],[33,10]],1);street([[27,3],[28,10]],1);street([[31,3],[30,10]],1);street([[17,15],[24,18]],1);street([[23,10],[23,22]],1);
    street([[33,10],[32,19],[34,25],[35,31]],1);street([[30,19],[34,22],[39,28]],1);street([[20,17],[17,24]],1);street([[23,20],[19,23],[17,24]],1);
    street([[17,25],[22,25],[34,24]],1);street([[29,20],[29,24]],1);street([[31,24],[31,40]],1);street([[27,24],[27,42]],1);street([[22,25],[22,42]],1);
    street([[14,31],[20,33],[27,32]],1);street([[14,35],[18,37],[22,40]],1);street([[12,37],[17,43]],1);street([[17,37],[34,37]],1);street([[22,40],[36,40]],1);street([[15,43],[30,43]],1);
    street([[36,30],[44,30]],1);street([[35,31],[36,45]],1);street([[31,32],[35,32]],1);
    street([[16,23],[14,30],[11,38],[11,45]],2);                                                     // Piazza Federico II di Svevia
    // ---- the squares
    rect(21,11,25,19,'q');rect(21,11,32,12,'q');rect(32,11,33,19,'q');rect(24,19,32,20,'q');      // Piazza San Nicola
    rect(26,13,31,18,'M');set(26,15,'X');rect(25,14,25,16,'q');                                      // the basilica, its front to the west
    rect(16,26,19,31,'q');rect(19,26,20,26,'q');rect(20,27,20,30,'q');rect(21,27,25,30,'Z');                               // the cathedral of San Sabino
    rect(34,31,39,34,'q');rect(35,35,40,39,'q');                                                     // Piazza Mercantile and del Ferrarese
    // ---- the Norman-Swabian castle and its moat gardens
    rect(2,27,12,38,'q');rect(4,28,9,35,'Z');street([[1,25],[1,45]],1);
    // ---- Corso Vittorio Emanuele, the border between old and new town
    rect(1,44,40,47,'.');
    // ---- the port: N'derr'a la lanza and Molo San Nicola, with Teatro Margherita on the water
    rect(39,45,44,49,'q');street([[43,48],[49,44],[54,41]],2);rect(41,40,44,43,'Z');rect(40,40,40,45,'q');
    // ---- the Murat grid: straight streets, Via Sparano for strolling, Corso Cavour
    for(const x of[4,8,12,16,20,29,34])street([[x,47],[x,64]],1);rect(23,47,25,64,'q');rect(37,47,38,64,'.');
    for(const y of[51,55,59,64])street([[1,y],[38,y]],1);
    street([[42,48],[54,60]],2);rect(39,50,44,53,'q');                                               // Lungomare Nazario Sauro, Piazza Eroi del Mare
    for(const y of[55,59,64])street([[38,y],[48,y]],1);street([[48,55],[48,64]],1);
    rect(41,56,46,62,'Z');rect(39,56,40,62,'q');street([[47,55],[47,63]],1);                         // Teatro Petruzzelli
    // ---- the old town walls above the sea road
    for(let y=1;y<44;y++)for(let x=2;x<54;x++)if(m[y][x]==='#'&&OPEN(m[y][x+1])&&OPEN(m[y][x+2])&&x>32)set(x,y,'w');
    return isolati(skin(m,3112,'a','b','c','d'),'abcd')},
  signs:[[23,18,['PIAZZA','SAN NICOLA']],[17,29,['CATTEDRALE','SAN SABINO']],[15,30,['ARCO','BASSO']],[36,33,['PIAZZA','MERCANTILE']],[37,38,['PIAZZA DEL','FERRARESE']],[14,26,['PIAZZA','FEDERICO II']],[24,46,['VIA','SPARANO']],[36,52,['CORSO','CAVOUR']],[30,45,['CORSO','VITTORIO EMANUELE']],[38,21,['LUNGOMARE','']],[40,48,['N’DERR’A','LA LANZA']],[23,30,['BARI','VECCHIA']]],
  graf:[[19,36,['PORCA','PUTTENA!']],[28,26,['TI SPEZZO','I MENISCHI']],[32,36,['DA GRANDE FARÒ','IL POSTOFISSO']],[23,39,['QUESTA È','L’OBERTÀ!']],[18,23,['SEI ANNI D’AMORE','COL FOTOCHOC']],[30,8,['FORZA','BARI']],[13,58,['SE PARIGI','AVESSE IL MARE...']],[33,21,['NON SCANCELLATE','I MURI']],[21,53,['U PESCE CRUDO','È SALUTE']],[9,49,['POSTO FISSO','O MORTE']],[29,30,['MANGIA','CHE SEI SCIUPATO']],[17,16,['QUESTO È','IL SUD!']]],
  tex(){stato.seed=52;const F=b=>[baFacade(b,'foca'),baFacade(b,'birra'),baFacade(b,'portone'),baFacade(b,'pesce'),baFacade(b,'bombo'),baFacade(b,'tenda')];
    return{WT:{a:F('#f2ead6'),b:F('#e8d4a8'),c:F('#efdcc0'),d:F('#e4c4a0'),w:[baStone('#e4d8b8'),baStone('#dccfae'),baStone('#e8dec0')],M:[baStone('#ece2c8'),baStone('#e8ddc0',g=>{g.fillStyle='#fbf5e4';for(const x of[16,40]){g.fillRect(x-2,18,12,26);g.beginPath();g.arc(x+4,18,6,Math.PI,0);g.fill()}g.fillStyle='#2a3440';for(const x of[16,40]){g.fillRect(x,20,8,22);g.beginPath();g.arc(x+4,20,4,Math.PI,0);g.fill()}})],X:[baDoor(false),baDoor(true)]},
      ARCH:[baArch('#f2ead6'),baArch('#e8d4a8')],SHOPS:['foca','birra','pesce','bombo'].map(k=>texOf(64,64,g=>{const c=baFacade('#efdcc0',k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[baFacade('#e8d4a8','tenda')],
      plaque:l=>texOf(64,128,g=>{const t=baFacade('#efdcc0','portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f8f4ea';g.fillRect(6,41,52,l[1]?19:12);g.strokeStyle='#2a3a6a';g.strokeRect(7.5,42.5,49,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?47+i*7.5:47,s.length>11?4.2:5.6,'#1a1a3a','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=baFacade('#f2ead6','tenda');g.drawImage(t.c,0,0,64,128);g.fillStyle='#e8dcc0';g.fillRect(0,67,64,57);speck(g,0,67,64,57,400,['#0002','#fff3']);g.save();g.translate(32,94);g.rotate(-.07);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11;txt(g,s,0,i*13-6,z,'#111','900');txt(g,s,-.8,i*13-7,z,i?'#d81a20':'#1a3ab8','900')});g.restore()})}},
  arch:(x,y)=>stato.ARCH[hsh(x,y)%2],floors:[baFloor('#cfc4ac','#9a8e76',4),baFloor('#cbb894','#9a8a6c',4),baFloor('#e4dcc4','#b4a890',3),baFloor('#cfc4ac','#9a8e76',4),BAWATER],outFloor:0,vault:VAULT,sky:BASKY,
  start:{x:24.5,y:61.5,a:-Math.PI/2},menu:{x:22.5,y:15.5,a:0},exit:{x:26.5,y:15.5,label:'San Nicola'},
  npcs:[],lights:[],shot:'bur',bolt:'mtr',hpS:'bol',amS:'tar',icon:'pa',band:['#d81a20','#f4f4f2','#d81a20'],noCorpse:'',
  mus:{bpm:128,bass:[45,45,50,52,45,45,52,45],arp:[[69,72,76,72],[69,72,77,76],[74,77,81,77],[76,80,83,80],[69,72,76,81],[72,76,81,76],[76,80,83,86],[69,72,76,72]]},
  mini(mg,s){mg.fillStyle='#f4ecd4';mg.fillRect(26*s,13*s,6*s,6*s);mg.fillRect(21*s,27*s,5*s,4*s);mg.fillStyle='#b89a6a';mg.fillRect(4*s,28*s,6*s,8*s);mg.fillStyle='#b8322a';mg.fillRect(41*s,56*s,6*s,7*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#6a4a2a';mg.fillRect(26*s-1,15*s-1,s+3,s+3)},
  legend:[['si','Signora delle orecchiette'],['pp','Pescatore col polpo'],['pa','Parente al matrimonio']],
  kill:{si:['La signora torna a fare le orecchiette','Mattarello sequestrato','Ha detto che lo dice a tua madre'],pp:['Il polpo torna in mare','Pescatore arricciato come il suo polpo','Stasera niente crudo'],pa:['La zia è sazia di burrata','Niente diciannovesima portata','Il matrimonio è finito, tutti a casa']},
  brag:['Le orecchiette non si toccano!','Tiè, il mattarello!','Ma vedi questo!','Io le faccio da sessant’anni!','Mo’ ti faccio vedere!'],
  boarHit:['Travolto!'],
  col:{mdl:'postofisso',sc:.72,lab:'Posti fissi',emo:'📄',one:'Posto fisso',many:'posti fissi',pts:[[23,61],[2,59],[2,30],[33,5],[52,42],[36,37],[47,62]],
    got:n=>n?`Posto fisso ottenuto! Ne mancano ${n}`:'',lines:['Da grande farò il postofisso!','Il posto fisso è sacro!','Tredicesima e quattordicesima!','Non puoi scancellare sei anni d’amore con il fotochoc','Questo è il Sud! Questa è l’obertà!']},
  txt:{tag:'Burrate, orecchiette e posto fisso',blurb:'Trova i 7 posti fissi e la basilica di San Nicola si aprirà.',
    go:'Uè, andiamo!',coverS:'Al riparo',coverT:'Sotto gli archi',ammo:'Burrate',noAmmo:'Burrate finite! Cerca un sacchetto di taralli',ammoPick:'Taralli: burrate +25',hpPick:'+30 salute',
    hpPickK:{h:'Focaccia barese! +30 salute',f:'Panzerotto bollente! +30 salute',s:'Sgagliozze! +30 salute'},
    obj:n=>`Trova ancora ${n} posti fissi per aprire San Nicola`,open:'San Nicola è aperta: entra dal portone',opened:'Sette posti fissi! La basilica di San Nicola si è aperta',all:'Tutti sistemati: si può andare a mangiare',
    winT:'Bari è salva',win:(tm,k,t)=>`Sei entrato in San Nicola in ${tm}, con 7 posti fissi e ${k} nemici eliminati su ${t}. Adesso però ti aspettano a pranzo.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. «Ti spezzo la noce del capocollo!» Riprova.`}};
furnish(CITIES.ba,{seed:905,props:{views:[[22.5,15.5,0]]},
  coll:[[23,61],[2,59],[2,30],[33,5],[52,42],[36,37],[47,62]],
  foes:[['si',11],['pp',8],['pa',9]],pick:[['h',4],['f',4],['s',3],['r',2],['a',20],['o',3],['x',3]],lamps:30,
  obs(ob){
    for(const x of[4.5,12.5,20.5,28.5,35.5])ob('bapal',x,44.3,.14,2.6,1.2);
    for(const [x,y]of[[17.4,26.6],[34.4,31.4],[39.6,34.6],[22.4,55.5],[25.6,57.5]])ob('batav',x,y,.34,.9,.9);
    ob('baape',42.3,46.2,.45,1,1.2);ob('baprem',24.5,49.5,0,2,1);
    for(const [x,y]of[[21.3,32.4],[18.5,37.4],[30.6,37.4],[24.4,25.3]])ob('basedia',x,y,.18,.6,.6)}});
}

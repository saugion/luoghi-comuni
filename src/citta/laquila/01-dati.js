import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {COLS} from '../../motore/05-logica.js';
import {arcoPortico} from '../arredo.js';
import {pen, skin, furnish} from '../piante/01-comune.js';
import {fBox, mulC, warm} from '../../motore/06-render-base.js';
import {accese} from './04-freddo.js';

let AQSKY;
const PORTICI=1.5;   // the ceiling of the porticoes, in cells
// ================= L'Aquila: textures, sprites and the city =================
// Plan after the street map (ArcGIS World_Street_Map, 13.387-13.409 E, 42.342-42.357 N), simplified, north up:
// the Fontana delle 99 Cannelle down in Borgo Rivera in the west, up through Fontesecco to piazza Duomo, the porticoes
// of the Corso north of the Quattro Cantoni, then south past the Villa and east to Santa Maria di Collemaggio.
// The city is shown whole and bright.

// cornices of white stone, a few small iron balconies, tiled eaves
function aqDet(D,RL,RF,x,y,dx,dy,h,l,eave){const w=warm(l),pietra=mulC([.92,.88,.8],w),ferro=mulC([.12,.11,.1],w),coppo=mulC([.66,.32,.18],w);
  for(let k=1;k<Math.floor(h);k++){const yt=k+1;
    if((x*5+y*3+k)%5===0){fBox(D,x,y,dx,dy,.14,.86,yt-.64,yt-.58,0,.2,pietra);for(let u=.16;u<.86;u+=.09)fBox(D,x,y,dx,dy,u,u+.012,yt-.58,yt-.36,.17,.19,ferro);fBox(D,x,y,dx,dy,.15,.85,yt-.37,yt-.34,.16,.2,ferro)}
    fBox(D,x,y,dx,dy,0,1,yt-1-.015,yt-1+.035,0,.035,pietra)}
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.08,h+.05,0,.09,pietra);fBox(D,x,y,dx,dy,0,1,h+.05,h+.1,-.2,.16,coppo)}}

// squared blocks of white limestone
const conci=(g,x0,y0,w,h,base)=>{g.fillStyle=hex(base,-28);g.fillRect(x0,y0,w,h);
  for(let y=y0,r=0;y<y0+h;y+=9,r++)for(let x=x0-(r%2)*8;x<x0+w;x+=16){g.fillStyle=hex(base,(rnd()*18-9)|0);g.fillRect(Math.max(x0,x+.5),y+.5,Math.min(15,x0+w-x),8)}
  speck(g,x0,y0,w,h,w*h/9,['#6a5a4a22','#fff8e833'])};
const intonaco=(g,x0,y0,w,h,base)=>{g.fillStyle=hex(base,0);g.fillRect(x0,y0,w,h);speck(g,x0,y0,w,h,w*h/8,['#0001','#fff2'])};
const arcata=(g,cx,y,r,giu,fill)=>{g.fillStyle=fill;g.beginPath();g.arc(cx,y,r,Math.PI,0);g.lineTo(cx+r,giu);g.lineTo(cx-r,giu);g.fill()};
const aqShut=['#4a5a3a','#5a3a22','#6a7a72','#7a2a1e'];

// the upper floor: two tall windows with their frames and little gables of stone
function aqUpper(g,base){intonaco(g,0,0,64,64,base);
  for(const x of[9,40]){const p=rnd()<.5;g.fillStyle='#f4eee0';g.fillRect(x-3,13,21,37);
    if(p){g.beginPath();g.moveTo(x-5,13);g.lineTo(x+7.5,5);g.lineTo(x+20,13);g.fill()}else g.fillRect(x-5,9,25,4);
    g.fillStyle='#22282e';g.fillRect(x,17,15,30);g.fillStyle='#f4eee0';g.fillRect(x+7,17,1.4,30);g.fillRect(x,28,15,1.2);
    if(rnd()<.45){g.fillStyle=pick2(aqShut);g.fillRect(x,17,5,30);g.fillRect(x+10,17,5,30)}
    g.fillStyle='#d8d0bc';g.fillRect(x-5,49,25,3)}
  g.fillStyle='#f4eee0';g.fillRect(0,0,64,3)}

function aqFacade(base,lower){const t=texOf(64,128,g=>{aqUpper(g,base);conci(g,0,64,64,64,'#d8d0c0');
  const porta=(fill,r=20)=>{arcata(g,32,90,r+4,128,'#f0eadc');arcata(g,32,90,r,128,fill);g.fillStyle='#f0eadc';g.fillRect(29,64,6,7)};
  const bottega=(bg,title,fill)=>{porta('#1c140e',23);fill();g.fillStyle=bg;g.fillRect(7,65,50,11);txt(g,title,32,70.7,title.length>10?4.6:title.length>7?5.6:7,'#fff4d8','900')};
  if(lower==='torrone')bottega('#5a1a14','TORRONE',()=>{g.fillStyle='#f4e8c8';for(const y of[96,106,116])for(const x of[14,30]){g.fillRect(x,y,19,6);g.fillStyle='#6a3a18';g.fillRect(x,y,19,2);g.fillStyle='#f4e8c8'}});
  else if(lower==='zafferano')bottega('#6a1a6a','ZAFFERANO',()=>{g.fillStyle='#8a5a34';g.fillRect(13,104,38,2);g.fillRect(13,120,38,2);for(const y of[96,112])for(let x=16;x<46;x+=10){g.fillStyle='#f4d878';g.fillRect(x,y,7,8);g.fillStyle='#8a2a9a';g.fillRect(x+2,y+2,3,3)}});
  else if(lower==='arrosticini')bottega('#1a3a2a','ARROSTICINI',()=>{g.fillStyle='#ffc060';g.fillRect(16,98,32,30);g.strokeStyle='#d8c8a0';g.lineWidth=1.2;for(let x=20;x<46;x+=5){g.beginPath();g.moveTo(x,100);g.lineTo(x,124);g.stroke();g.fillStyle='#6a2a10';g.fillRect(x-2,103,4,12)}});
  else if(lower==='caffe')bottega('#14263a','CAFFÈ',()=>{g.fillStyle='#ffd898';g.fillRect(16,94,32,34);g.fillStyle='#6a3a18';g.fillRect(16,112,32,4);g.fillStyle='#fff';for(const x of[22,32,42])g.fillRect(x-3,106,6,6)});
  else if(lower==='finestra'){porta('#e4ded0',18);g.fillStyle='#22282e';g.fillRect(21,90,22,24);g.fillStyle='#55504a';for(let x=24;x<43;x+=6)g.fillRect(x,90,1.4,24);g.fillRect(21,101,22,1.4);g.fillStyle='#f0eadc';g.fillRect(18,114,28,4)}
  else{porta(pick2(['#5a3418','#3a4a3a','#6a2c18']),19);g.fillStyle='#0004';for(let x=18;x<48;x+=7)g.fillRect(x,82,1,46);g.fillStyle='#1c140c';g.fillRect(31,80,2,48);g.fillStyle='#d8a830';g.fillRect(27,108,3,3);g.fillRect(35,108,3,3)}
  g.fillStyle='#8a847a';g.fillRect(0,123,64,5)});t.lay='aq';return t}

// the porticoes of the Corso: an open arch in white stone
const aqArco=base=>arcoPortico(PORTICI,g=>aqUpper(g,base),(g,y,h)=>{intonaco(g,0,y,64,h,base);conci(g,0,96,64,96,'#d8d0c0')},'#f0eadc','#f4eee0');

// the chequered wall of white and pink stone that the city is famous for: the Fountain and Collemaggio are built of it
const scacchi=(g,x0,y0,w,h)=>{const s=5.34;g.fillStyle='#f2e6da';g.fillRect(x0,y0,w,h);
  for(let j=0;j*s<h;j++)for(let i=0;i*s<w;i++){if((i+j)%2)continue;g.fillStyle=hex('#cd8c84',(rnd()*22-11)|0);const cx=x0+i*s+s/2,cy=y0+j*s+s/2;g.beginPath();g.moveTo(cx,cy-s*.72);g.lineTo(cx+s*.72,cy);g.lineTo(cx,cy+s*.72);g.lineTo(cx-s*.72,cy);g.fill()}
  speck(g,x0,y0,w,h,w*h/12,['#7a5a4a22','#fff6'])};

// the three walls of the Fountain: chequers above, white stone below; masks, spouts and basin are built in 02-3d.js
const aqFontana=()=>texOf(64,128,g=>{scacchi(g,0,0,64,66);g.fillStyle='#f0e8d8';g.fillRect(0,0,64,5);g.fillRect(0,62,64,7);
  conci(g,0,69,64,59,'#ded2bc');g.fillStyle='#f0e8d8';g.fillRect(0,0,5,128);g.fillStyle='#c8bca6';g.fillRect(0,122,64,6)});

// The two great fronts are drawn whole, in the measures of their photos, then cut into one slice per cell of seven:
// this keeps doors and windows in proportion. (x0,y0,w) is the front in the photo, `alto` its height on the wall.
const facciata=(x0,y0,w,alto,sfondo,disegna)=>{const W=7*64,H=Math.round(alto*64),tutta=texOf(W,H,g=>{sfondo(g,W,H);g.scale(W/w,W/w);g.translate(-x0,-y0);disegna(g)});
  return Array.from({length:7},(_,i)=>texOf(64,H,g=>g.drawImage(tutta.c,i*tutta.c.width/7,0,tutta.c.width/7,tutta.c.height,0,0,64,H)))};
const riga=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const disco=(g,c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const rosone=(g,x,y,r)=>{disco(g,'#f4eee2',x,y,r+7);disco(g,'#cdbba6',x,y,r+2);disco(g,'#2a2422',x,y,r-3);
  g.strokeStyle='#efe4d4';g.lineWidth=r/16;for(let a=0;a<16;a++){g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a*.393)*(r-3),y+Math.sin(a*.393)*(r-3));g.stroke()}
  for(const k of[.45,.75]){g.beginPath();g.arc(x,y,r*k,0,7);g.stroke()}disco(g,'#efe4d4',x,y,r*.14)};
// a splayed portal: rings of stone round the lunette, the door below
const strombato=(g,cx,cima,R,largo,porta,terra,legno)=>{const y=cima+R;
  ['#f4eee2','#b8a692','#efe4d4','#c8b8a4','#f4eee2','#b8a692'].forEach((c,i)=>arcata(g,cx,y,R-i*(R-largo/2)/6,terra,c));
  arcata(g,cx,y+6,largo/2,terra,legno);riga(g,'#d8a860',cx-largo/2,porta-18,largo,18);disco(g,'#d8a860',cx,porta-18,largo/2-3);
  riga(g,'#f4eee2',cx-largo/2-4,porta-4,largo+8,6);riga(g,legno,cx-largo/2,porta+2,largo,terra-porta-2);riga(g,'#1a0e06',cx-1,porta+2,2,terra-porta)};
// Santa Maria di Collemaggio: a flat rectangle of pink and white chequers, two cornices, pilasters,
// the great rose window in the middle, two small ones at the sides, three portals
const aqCollemaggio=aperta=>facciata(155,180,725,4.9,(g,w,h)=>scacchi(g,0,0,w,h),g=>{
  for(const x of[157,843])riga(g,'#efe4d4',x,180,34,510);for(const x of[343,632])riga(g,'#efe4d4',x,188,20,192);
  for(const x of[172,353,642,860])riga(g,'#c8b8a4',x,188,3,x>300&&x<700?192:500);
  riga(g,'#f4eee2',155,180,725,10);riga(g,'#b8a692',155,190,725,4);riga(g,'#f4eee2',155,378,725,13);riga(g,'#b8a692',155,391,725,5);
  riga(g,'#efe4d4',155,494,725,6);riga(g,'#e8dccc',155,678,725,12);
  rosone(g,497,296,60);rosone(g,272,440,31);rosone(g,742,440,31);
  strombato(g,272,540,60,46,622,690,'#4a2c14');strombato(g,742,540,60,46,622,690,'#4a2c14');
  strombato(g,509,428,106,72,574,690,aperta?'#ffc868':'#4a2c14');if(aperta)riga(g,'#fff0c0',492,590,34,100)});
// San Bernardino: three storeys of white stone, paired columns, round windows, the sun of the saint
const aqBernardino=()=>facciata(645,252,802,6.5,(g,w,h)=>conci(g,0,0,w,h,'#e6d6b4'),g=>{
  const colonne=(y,h,l)=>{for(const x of[665,725,890,945,1145,1200,1368,1423]){riga(g,'#8a7a5e',x-l/2-4,y,4,h);riga(g,'#8a7a5e',x+l/2,y,7,h);riga(g,'#faf4e4',x-l/2,y,l,h);riga(g,'#b09c7c',x+l/6,y,l/3,h);riga(g,'#faf4e4',x-l/2-5,y,l+10,9);riga(g,'#faf4e4',x-l/2-5,y+h-9,l+10,9)}};
  colonne(298,142,18);colonne(486,168,20);colonne(714,202,30);
  for(const [y,h]of[[252,30],[440,44],[655,56]]){riga(g,'#faf6ea',645,y,802,h);riga(g,'#a8987c',645,y+h-6,802,6)}
  txt(g,'DIVO BERNARDINO SERVATORI VRBS AQVILA',1046,462,27,'#5a4a34','900');
  for(let x=660;x<1440;x+=26)riga(g,'#b8a888',x,672,9,24);
  for(const x of[752,865,1112,1218])riga(g,'#faf4e4',x-12,300,4,135);
  disco(g,'#faf6ea',1045,362,62);disco(g,'#c8b89c',1045,362,50);disco(g,'#4a4438',1045,362,40);
  for(const x of[811,1287]){disco(g,'#e8d8b0',x,357,38);g.strokeStyle='#a8863a';g.lineWidth=4;for(let a=0;a<12;a++){g.beginPath();g.moveTo(x,357);g.lineTo(x+Math.cos(a*.524)*33,357+Math.sin(a*.524)*33);g.stroke()}disco(g,'#d8b858',x,357,18);txt(g,'IHS',x,358,17,'#3a2410','900')}
  for(const x of[808,1286]){disco(g,'#faf6ea',x,556,48);disco(g,'#c0b094',x,556,41);disco(g,'#4a4438',x,556,33)}
  arcata(g,1045,536,30,630,'#faf6ea');arcata(g,1045,537,22,628,'#3a3c3c');for(const x of[983,1073]){riga(g,'#faf6ea',x,548,34,82);riga(g,'#3a3c3c',x+6,556,22,72)}
  for(const x of[1000,1091]){disco(g,'#faf6ea',x,522,15);disco(g,'#4a4438',x,522,8)}
  riga(g,'#d8c8a8',645,916,802,8);riga(g,'#faf4e4',645,924,802,76);for(const x of[695,918,1173,1396])riga(g,'#d8c8a8',x-52,930,104,62);
  // the three doors, the side ones under their gables
  for(const x of[804,1282]){riga(g,'#faf6ea',x-52,848,104,152);g.fillStyle='#faf6ea';g.beginPath();g.moveTo(x-62,850);g.lineTo(x,812);g.lineTo(x+62,850);g.fill();riga(g,'#a8987c',x-62,848,124,6);riga(g,'#6a4424',x-30,878,60,122);riga(g,'#2a1a0c',x-1,878,2,122)}
  riga(g,'#faf6ea',958,765,172,235);riga(g,'#a8987c',958,796,172,6);arcata(g,1044,866,52,880,'#c8b898');arcata(g,1044,867,42,878,'#e0d0b0');riga(g,'#6a4424',1002,880,84,120);riga(g,'#2a1a0c',1043,880,2,120)});

// the flank of the Duomo
const aqDuomo=()=>texOf(64,128,g=>{conci(g,0,0,64,128,'#e6dcc6');g.fillStyle='#f6f0e2';g.fillRect(0,0,64,6);g.fillRect(0,50,64,7);g.fillRect(0,122,64,6);
  for(const x of[2,56])g.fillRect(x,6,6,116);arcata(g,32,26,9,44,'#f6f0e2');arcata(g,32,27,6,42,'#22303e');g.fillStyle='#d0c4ac';g.fillRect(20,70,24,40)});

// the cathedral on the square, in the measures of its photo: the flat stone behind the columns, the niches, the door
// in its frame, the half-moon window and the two clocks; what stands out is built in 02-3d.js
const aqCattedrale=()=>facciata(55,250,770,6.45,(g,w,h)=>conci(g,0,0,w,h,'#ddd6c6'),g=>{
  riga(g,'#e8e2d4',55,250,770,265);for(const x of[258,640])riga(g,'#c4bcaa',x,265,5,250);
  riga(g,'#c4bcaa',55,930,770,30);riga(g,'#c4bcaa',55,868,770,8);
  for(const x of[120,400,676])riga(g,'#c4bcaa',x,645,x===400?142:106,46),riga(g,'#e6e0d0',x+5,650,x===400?132:96,36);
  for(const x of[130,697]){riga(g,'#c4bcaa',x,726,74,124);riga(g,'#e2dccc',x+6,732,62,112)}
  for(const x of[132,694]){riga(g,'#c4bcaa',x,650,56,34);disco(g,'#a89e8a',x+28,667,11)}
  for(const x of[268,582]){arcata(g,x+28,755,30,852,'#f0eadc');arcata(g,x+28,756,24,848,'#b4aa96')}
  riga(g,'#f0eadc',394,730,128,230);riga(g,'#c4bcaa',394,740,128,8);riga(g,'#3c463c',416,780,84,180);riga(g,'#1a1e1a',457,780,3,180);riga(g,'#22261e',437,862,42,98);
  disco(g,'#f0eadc',445,420,98);disco(g,'#c4bcaa',445,420,84);riga(g,'#e8e2d4',340,421,210,100);arcata(g,445,378,36,420,'#2e3844');riga(g,'#f0eadc',420,340,4,80);riga(g,'#f0eadc',466,340,4,80);
  for(const x of[165,720]){disco(g,'#c4bcaa',x,355,44);disco(g,'#f4f0e4',x,355,38);g.strokeStyle='#3a342a';g.lineWidth=3;for(let a=0;a<12;a++){const c=Math.cos(a*.524),q=Math.sin(a*.524);g.beginPath();g.moveTo(x+c*27,355+q*27);g.lineTo(x+c*35,355+q*35);g.stroke()}g.beginPath();g.moveTo(x,330);g.lineTo(x,355);g.lineTo(x+15,364);g.stroke()}});

// the flank of the Anime Sante; its curving front is built in 02-3d.js and wears the drawing below (five cells by 4.75)
const aqAnime=()=>texOf(64,128,g=>{conci(g,0,0,64,128,'#e8d8bc');g.fillStyle='#f8f2e4';for(const y of[0,56])g.fillRect(0,y,64,7);for(const x of[1,55])g.fillRect(x,7,8,121)});
export let aqSuffragio;
const disegnaSuffragio=()=>texOf(320,304,g=>{conci(g,0,0,320,304,'#e9dcc0');
  const nicchia=(x,y,w,h)=>{arcata(g,x,y,w/2+5,y+h,'#f8f2e4');arcata(g,x,y+1,w/2,y+h-3,'#a8977a')};
  for(const x of[58,262]){nicchia(x,185,26,66);nicchia(x,59,22,48);g.fillStyle='#f8f2e4';g.fillRect(x-20,262,40,30);g.fillRect(x-20,154,40,12)}
  // the upper order: the great window in its frame
  arcata(g,160,52,30,128,'#f8f2e4');arcata(g,160,53,23,124,'#2e3a48');g.fillStyle='#f8f2e4';g.fillRect(159,32,2,92);g.fillRect(137,70,46,2);g.fillRect(137,97,46,2);g.fillRect(122,126,76,8);
  // the door, and above it the relief of the Virgin with the souls in Purgatory
  g.fillStyle='#f8f2e4';g.fillRect(130,212,60,92);g.fillStyle='#4a2a14';g.fillRect(139,221,42,83);g.fillStyle='#241408';g.fillRect(159,221,2,83);
  g.fillStyle='#f8f2e4';g.beginPath();g.ellipse(160,178,30,24,0,0,7);g.fill();g.fillStyle='#b8a88a';g.beginPath();g.ellipse(160,178,25,19,0,0,7);g.fill();
  g.fillStyle='#f4eee0';g.beginPath();g.arc(160,166,5,0,7);g.fill();g.beginPath();g.moveTo(151,186);g.lineTo(160,171);g.lineTo(169,186);g.fill();for(const x of[144,152,168,176]){g.beginPath();g.arc(x,188,3,0,7);g.fill()}});

const aqFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*24-12)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff3'])});

// the great lawn in front of Collemaggio
const aqPrato=()=>texOf(64,64,g=>{g.fillStyle='#629a3c';g.fillRect(0,0,64,64);speck(g,0,0,64,64,900,['#3f7a2a66','#a8d46655','#2f5f2033'])});

let aqFronti;
const AQCOL=['#ecd9a8','#e8c0a8','#e6e0d0','#d8b074'];

// run once, in the order listed in main.js
export function avvia(){
AQSKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1f68c8');gr.addColorStop(.6,'#8cc4ee');gr.addColorStop(1,'#e4f2fa');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<8;i++){const x=rnd()*w,y=8+rnd()*24;g.fillStyle='rgba(255,255,255,.6)';for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+k*9+rnd()*6,y+rnd()*5,10+rnd()*9,4+rnd()*4,0,0,7);g.fill()}}
  // green mountains all round the basin, and the Gran Sasso with the snow on the Corno Grande to the north east
  const hz=h-3,cresta=(colore,alto,passo)=>{g.fillStyle=colore;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=passo)g.lineTo(x,hz-alto-Math.sin(x*.013)*3-rnd()*4);g.lineTo(w,hz-alto);g.lineTo(w,h);g.fill()};
  cresta('#8aa6c4',9,22);
  const cima=w*.86;const monte=(punti,c)=>{g.fillStyle=c;g.beginPath();punti.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](cima+x,hz-y));g.fill()};
  monte([[-95,4],[-52,20],[-34,18],[-14,37],[-4,31],[6,44],[14,30],[30,33],[48,19],[90,4]],'#8a96aa');
  monte([[-18,33],[-14,37],[-4,31],[6,44],[14,30],[22,31],[14,24],[8,32],[2,23],[-6,27],[-12,24]],'#fafcff');
  monte([[-50,19],[-34,18],[-30,21],[-38,13],[-44,17]],'#fafcff');
  cresta('#4a7a4a',3,14)});
Object.assign(DRAW,{
 aqo:(g,f)=>{g.fillStyle='#6a4020';g.fillRect(23,44,7,16+(f?-3:0));g.fillRect(34,44,7,16+(f?0:-3));g.beginPath();g.ellipse(32,36,15,16,0,0,7);g.fill();g.beginPath();g.arc(32,16,11,0,7);g.fill();g.beginPath();g.arc(23,8,4,0,7);g.arc(41,8,4,0,7);g.fill();g.fillStyle='#c8a070';g.beginPath();g.ellipse(32,20,6,5,0,0,7);g.fill();g.fillStyle='#111';g.fillRect(27,12,3,3);g.fillRect(34,12,3,3);g.fillRect(30,17,4,3)},
 aqm:(g,f)=>{g.fillStyle='#3a2a20';g.fillRect(26,50,5,10+(f?-2:0));g.fillRect(34,50,5,10+(f?0:-2));g.fillStyle='#7a2a6a';g.beginPath();g.moveTo(20,52);g.lineTo(26,22);g.lineTo(38,22);g.lineTo(44,52);g.fill();g.fillStyle='#e8a888';g.beginPath();g.arc(32,16,8,0,7);g.fill();g.fillStyle='#1a6a5a';g.beginPath();g.arc(32,13,9,Math.PI,0);g.fill();g.fillStyle='#7a1a14';g.beginPath();g.ellipse(32,19,3,2+(f?1.5:0),0,0,7);g.fill()},
 aqf:(g,f)=>{g.fillStyle='#2a3a5a';g.fillRect(25,46,6,14+(f?-3:0));g.fillRect(34,46,6,14+(f?0:-3));g.fillStyle='#e84a1a';g.beginPath();g.ellipse(32,34,17,15,0,0,7);g.fill();g.strokeStyle='#a82a0a';g.lineWidth=1.5;for(const y of[28,34,40]){g.beginPath();g.moveTo(17,y);g.lineTo(47,y);g.stroke()}g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#1a6ac8';g.beginPath();g.arc(32,12,9,Math.PI,0);g.fill();g.fillRect(23,19,18,5)},
 aqa:(g,f)=>{g.fillStyle='#5a3414';g.beginPath();g.ellipse(32,34,8,15,0,0,7);g.fill();for(const s of[-1,1]){g.beginPath();g.moveTo(32,28);g.lineTo(32+s*31,f?10:42);g.lineTo(32+s*26,f?28:34);g.lineTo(32+s*20,f?26:44);g.lineTo(32+s*5,42);g.fill()}g.fillStyle='#d8a830';g.beginPath();g.arc(32,18,7,0,7);g.fill();g.fillStyle='#f4c020';g.fillRect(30,20,4,7);g.fillStyle='#111';g.fillRect(28,15,3,3);g.fillRect(34,15,3,3)},
 aqr:g=>{g.save();g.translate(32,32);g.rotate(.7);g.fillStyle='#e8d8a8';g.fillRect(-1.5,-28,3,56);g.fillStyle='#8a3414';for(let y=-22;y<10;y+=8)g.fillRect(-6,y,12,7);g.fillStyle='#4a1a08';for(let y=-20;y<10;y+=8)g.fillRect(-6,y,12,2);g.restore()},
 aqb:g=>{g.fillStyle='#f8f8f4';g.beginPath();g.ellipse(32,30,24,17,0,0,7);g.fill();g.beginPath();g.moveTo(20,42);g.lineTo(14,56);g.lineTo(32,46);g.fill();txt(g,'BLA',32,31,14,'#4a1a5a','900')},
 aqt:g=>{g.fillStyle='#6a3414';g.fillRect(8,22,48,22);g.fillStyle='#f4e8c8';g.fillRect(12,26,40,14);g.fillStyle='#8a5a24';for(const x of[18,28,38,46]){g.beginPath();g.ellipse(x,33,3,2,0,0,7);g.fill()}},
 aqc:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,44,29,14,0,0,7);g.fill();g.strokeStyle='#f4c020';g.lineWidth=3;for(let i=0;i<7;i++){g.beginPath();g.ellipse(32+(i%3-1)*6,36-(i%2)*4,14-i,7,i*.5,0,7);g.stroke()}g.fillStyle='#b8140c';for(const [x,y]of[[26,32],[36,28],[40,38]]){g.beginPath();g.arc(x,y,3,0,7);g.fill()}},
 aqs:g=>{g.strokeStyle='#e8d8a8';g.lineWidth=2;for(let i=-4;i<=4;i++){g.beginPath();g.moveTo(32+i*2,58);g.lineTo(32+i*5,8);g.stroke();g.fillStyle='#8a3414';g.fillRect(29+i*4.6,10,6,18)}g.fillStyle='#c81a20';g.fillRect(20,42,24,7)},
 aqz:g=>{g.fillStyle='#f4d878';g.fillRect(16,14,32,42);g.fillStyle='#8a5a1a';g.fillRect(16,14,32,7);g.fillStyle='#8a2a9a';for(let a=0;a<6;a++){g.beginPath();g.ellipse(32+Math.cos(a*1.047)*7,37+Math.sin(a*1.047)*7,6,4,a*1.047,0,7);g.fill()}g.fillStyle='#d81414';g.fillRect(31,31,2.5,10)}});
Object.assign(SP,{aqo:mk('aqo',2),aqm:mk('aqm',2),aqf:mk('aqf',2),aqa:mk('aqa',2),aqr:mk('aqr'),aqb:mk('aqb'),aqt:mk('aqt'),aqc:mk('aqc'),aqs:mk('aqs'),aqz:mk('aqz')});
// the gossip and the man in the puffer jacket keep their distance and throw ('i'), the bear comes at you
Object.assign(BEH,{aqo:'m',aqm:'i',aqf:'i',aqa:'c'});
Object.assign(ST,{aqo:{hp:5,sp:1.8,dmg:9,z:0,hs:1.06,ws:.8},aqm:{hp:3,sp:1.7,dmg:7,z:0,hs:1.02,ws:.66},aqf:{hp:4,sp:1.5,dmg:7,z:0,hs:1.04,ws:.76},aqa:{hp:2,sp:2.4,dmg:6,z:1.3,hs:.55,ws:.8}});
Object.assign(COLS,{aqo:[0xff20426a,0xff183050,0xff70a0c8,0xff101820],aqm:[0xff6a2a7a,0xff5a6a1a,0xff88a8e8,0xfff4f8fa],aqf:[0xff1a4ae8,0xffc86a1a,0xff88a8e8,0xfff4f8fa],aqa:[0xff14345a,0xff2a5a8a,0xff30a8d8,0xff101820],
  aqr:[0xff14348a,0xff1a5ab0,0xffa8d8e8],aqb:[0xfff4f8fa,0xff8a2a5a,0xffd8d8d8]});
CITIES.aq={id:'aq',name:"L'Aquila",ht:{w:2.3,C:6.45,N:4.75,E:6.5,M:4.9,X:4.9},wh:{a:3,b:3,c:3,d:3,w:2.3,C:6.45,N:4.75,E:6.5,M:4.9,X:4.9},full:'wCNEMX',noShop:'wCNEMX',colCol:0xe8e0cc,day:true,fog:[218,234,250],fogD:38,sunA:.9,
  fogC:0xd8e8f8,fogN:16,fogF:54,bgC:0x8cc4ee,sunI:2.5,sunE:.75,sunC:0xfff0d8,hemiI:1.5,expo:.9,wet:0,lay:'aq',portici:PORTICI,det:aqDet,balconi:1,noBalu:true,covSun:()=>.3,facades:'abcd',hazard:'freddo',ammoN:25,drop:.45,w:62,h:52,tr:14,
  // Borgo Rivera lies low by the river; the climb ends before piazza Duomo, the rest of the city is up on the hill
  rilievo:{verso:[1,0],da:13,a:29,alto:3.4,case:{fianchi:{C:0xe6e0d0,N:0xe6e0d0,E:0xe6e0d0,M:0xe6e0d0,X:0xe6e0d0,a:0xecd9a8,b:0xe8c0a8,c:0xe6e0d0,d:0xd8b074,w:0xd8ccb4},zoccolo:{muro:0xd0c8b8,filo:0x9a9284}}},
  build(){const {m,set,rect,street,portico}=pen();
    // ---- Borgo Rivera: the square of the 99 Cannelle, walled on three sides
    rect(2,7,12,16,'w');rect(3,8,11,15,'q');rect(12,9,12,14,'q');
    // ---- the climb through Fontesecco
    street([[12,12],[17,12],[21,8],[27,8],[31,12],[33,16]],2);
    street([[12,13],[16,19],[24,20],[29,18]],2);
    // ---- piazza Duomo, long and open
    rect(29,14,40,22,'q');
    // ---- the Quattro Cantoni and the porticoes of the Corso going north; via San Bernardino to the basilica
    street([[40,18],[43,16],[43,11]],2);
    portico([[43,11],[43,3]],2);
    street([[43,3],[36,3],[31,6],[27,8]],1);
    street([[43,14],[54,14]],2);rect(50,11,56,17,'q');
    street([[43,8],[50,8],[52,11]],1);
    // ---- Corso Federico II down to the Villa
    street([[40,18],[40,24],[36,30]],2);
    rect(30,29,38,36,'q');
    // ---- side lanes of the old quarters
    street([[29,22],[25,26],[25,32],[30,32]],1);
    street([[41,23],[49,23],[50,17]],1);
    street([[49,23],[46,32],[38,34]],1);
    // ---- viale di Collemaggio and the great lawn
    street([[34,36],[34,41],[40,45],[47,45]],2);
    rect(46,38,55,50,'=');
    // ---- the monuments
    rect(24,15,28,21,'C');                                                                   // the Duomo, facing the square
    rect(32,23,36,25,'N');                                                                   // the Anime Sante
    rect(57,11,59,17,'E');                                                                   // San Bernardino
    rect(56,41,59,47,'M');set(56,44,'X');                                                    // Santa Maria di Collemaggio
    return skin(m,4627,'a','b','c','d')},
  // each great front is laid out cell by cell
  extraTex(ct){const metti=(x,y,t)=>ct.set(y*stato.MW+x,t);
    aqFronti.collemaggio.forEach((t,i)=>i!==3&&metti(56,41+i,t));aqFronti.bernardino.forEach((t,i)=>metti(57,11+i,t));
    aqFronti.duomo.forEach((t,i)=>metti(28,21-i,t));},
  signs:[[13,10,['BORGO','RIVERA']],[22,7,['FONTESECCO']],[31,21,['PIAZZA DUOMO']],[42,15,['QUATTRO','CANTONI']],[44,5,['I PORTICI']],[50,13,['SAN BERNARDINO']],[37,28,['CORSO','FEDERICO II']],[31,30,['VILLA','COMUNALE']],[38,43,['VIALE','COLLEMAGGIO']],[13,15,['99 CANNELLE']]],
  graf:[[19,8,['FA','FRICCHIO']],[21,21,['99 MODI','DI AVERE','FREDDO']],[47,9,['QUATRÀ','NDO VAI?']],[26,27,['ARROSTICINI','O NIENTE']],[45,22,['UNDICI MESI','DE FRIDDU']],[31,7,['FORZA','L’AQUILA']],[47,33,['A FERRAGOSTO','LA FELPA']]],
  tex(){stato.seed=199;const F=b=>[aqFacade(b,'portone'),aqFacade(b,'finestra'),aqFacade(b,'portone'),aqFacade(b,'torrone'),aqFacade(b,'caffe'),aqFacade(b,'zafferano'),aqFacade(b,'arrosticini'),aqFacade(b,'finestra')],[A,B,C,D]=AQCOL;
    aqSuffragio=disegnaSuffragio();
    aqFronti={duomo:aqCattedrale(),collemaggio:aqCollemaggio(false),bernardino:aqBernardino()};
    return{WT:{a:F(A),b:F(B),c:F(C),d:F(D),w:[aqFontana(),aqFontana(),aqFontana()],C:[aqDuomo()],N:[aqAnime()],E:[aqFronti.bernardino[0]],M:[aqFronti.collemaggio[0]],X:[aqFronti.collemaggio[3],aqCollemaggio(true)[3]]},
      ARCH:[aqArco(A),aqArco(B),aqArco(C)],SHOPS:['torrone','caffe','zafferano','arrosticini'].map(k=>texOf(64,64,g=>{const c=aqFacade(C,k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[aqFacade(B,'portone')],
      plaque:l=>texOf(64,128,g=>{const t=aqFacade(C,'finestra');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f6f0e2';g.fillRect(4,67,56,l[1]?19:12);g.strokeStyle='#4a3a2a';g.strokeRect(5.5,68.5,53,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?73+i*7.5:73,s.length>9?4.6:5.6,'#2a1e14','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=aqFacade(A,'portone');g.drawImage(t.c,0,0,64,128);conci(g,0,66,64,58,'#e6e0d0');g.save();g.translate(32,95);g.rotate(-.07);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11,y=(i-(l.length-1)/2)*13;txt(g,s,.8,y+1,z,'#fff','900');txt(g,s,0,y,z,i?'#a8201a':'#22243a','900')});g.restore()})}},
  arch:()=>stato.ARCH[0],floors:[aqFloor('#c4bcb0','#8c847a',5),aqFloor('#ddd6c8','#aaa294',2),aqFloor('#b4aca0','#787068',6),aqPrato()],outFloor:0,vault:VAULT,sky:AQSKY,contorno:{},
  start:{x:8.5,y:12.5,a:0},menu:{x:49.5,y:44.5,a:0},exit:{x:56.5,y:44.5,label:'Collemaggio'},
  npcs:[],lights:[],shot:'aqr',bolt:'aqb',hpS:'aqt',amS:'aqs',icon:'aqo',band:['#1a6a3a','#f4f0e8','#1a6a3a'],noCorpse:'',
  mus:{bpm:108,bass:[48,48,55,48,53,53,55,48],arp:[[72,76,79,84],[72,76,79,84],[71,74,79,83],[72,76,79,84],[69,72,77,81],[69,72,77,81],[71,74,79,83],[72,76,79,84]]},
  mini(mg,s){mg.fillStyle='#e0b8b0';mg.fillRect(56*s,40*s,4*s,9*s);mg.fillStyle='#ff8a20';for(const [x,y]of accese())mg.fillRect(x*s-1.5,y*s-1.5,3,3);mg.fillStyle=stato.doorOpen?'#2fd27a':'#c81a20';mg.fillRect(56*s-1,44*s-1,s+3,s+3)},
  legend:[['aqo','Orso marsicano'],['aqm','La malalingua di Sant’Agnese'],['aqf','Il freddoloso in piumino'],['aqa','L’aquila']],
  kill:{aqo:['Torna nel Parco a pancia piena','Ha mollato il bidone','Il letargo quest’anno comincia prima'],aqm:['Stavolta parlano di lei','Ha perso la voce','Se ne va a sparlare a Pettino'],aqf:['Si toglie il piumino, finalmente','È tornato a casa vicino al camino','Raffreddato, ma vivo'],aqa:['L’aquila torna sul Gran Sasso','Piume ovunque','Resta solo sullo stemma']},
  brag:['Tiè, arrosticino!','E pija questo!','Mo’ te la do io!','Quatrà, spostete!','Alla brace!','Fa fricchio, moviti!'],
  steal:()=>'',
  col:{mdl:'zafferano',sc:1,lab:'Zafferano',emo:'🌸',one:'Bustina',many:'bustine',pts:[[6,9],[27,8],[31,21],[43,4],[54,12],[31,35],[52,48]],
    got:n=>n?`Zafferano! Ne mancano ${n}`:'',lines:['Oro rosso!','Questo è di Navelli','Vale più del portafoglio','Un pizzico e via','Per la chitarra della domenica']},
  txt:{tag:'La città del 99',blurb:'Trova 7 bustine di zafferano e Collemaggio si aprirà.',
    go:'Jemo, quatrà!',coverS:'Al riparo',coverT:'Sotto i portici',ammo:'Arrosticini',noAmmo:'Arrosticini finiti! Cerca un fascio fumante',ammoPick:'Fascio di arrosticini: +25',hpPick:'+30 salute',
    hpPickK:{h:'Torrone! +30 salute',f:'Torrone! +30 salute',s:'Torrone! +30 salute'},full:'Spaghetti alla chitarra: salute piena!',
    obj:n=>`Trova ancora ${n} bustine per aprire Collemaggio`,open:'Collemaggio è aperta: entra dal portale',opened:'Sette bustine! Santa Maria di Collemaggio si apre',all:'Città tranquilla: ora resta solo il freddo',
    winT:'L’Aquila vola!',win:(tm,k,t)=>`Sei arrivato a Collemaggio in ${tm}, con 7 bustine di zafferano e ${k} nemici eliminati su ${t}. Si va di arrosticini.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. Jemo, riprova!`}};
furnish(CITIES.aq,{seed:4627,props:{views:[[49.5,44.5,0]]},
  coll:[[6,9],[27,8],[31,21],[43,4],[54,12],[31,35],[52,48]],
  foes:[['aqo',8],['aqm',8],['aqf',7],['aqa',7]],pick:[['h',5],['f',4],['s',3],['r',2],['a',22]],lamps:28,sgombro:(x,y)=>(x>45&&y>37)||(x<13&&y<17),   // no lamps on the lawn and by the fountain
  obs(ob){
    for(const [x,y]of[[30.4,15.4],[30.4,21.4]])ob('aqdantino',x,y,.5,1.2,1.1);
    ob('aqfiorita',33.5,32.5,.45,.5,1);for(const [x,y]of[[30.5,29.5],[37.5,29.5],[30.5,35.5],[37.5,35.5]])ob('aqabete',x,y,.25,2,.8);
    for(const [x,y]of[[47.5,39.5],[47.5,49.5],[51.5,39.5],[51.5,49.5]])ob('aqabete',x,y,.25,2,.8);
    for(const [x,y]of[[35.4,21.5],[36.4,21.5],[37.4,21.5]])ob('aqbanco',x,y,.3,.9,.8)}});
}

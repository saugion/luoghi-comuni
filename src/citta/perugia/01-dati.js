import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, furnish} from '../piante/01-comune.js';
import {fBox, mulC, warm} from '../../motore/06-render-base.js';

let PGSKY;
// ================= Perugia: textures, sprites and the city =================
// Plan after the street map and the aerial view (ArcGIS World_Street_Map and World_Imagery,
// 12.383-12.395 E, 43.1045-43.1165 N), simplified, north up. Piazza Fortebraccio with the Arco Etrusco and
// Palazzo Gallenga in the north; Via Ulisse Rocchi climbs to the Cathedral and Piazza IV Novembre with the Fontana
// Maggiore; the aqueduct walkway runs alongside to the west, above the roofs; Corso Vannucci goes south past the
// Palazzo dei Priori to Piazza Italia; under it the Rocca Paolina, with Porta Marzia on Via Marzia.
const pgShut=['#5a3a22','#3e2a1c','#46553a','#6a4a30'];
const TRAVERTINO='#d8ccb0';

// window sills, a cornice and a low roof of old tiles
function pgDet(D,RL,RF,x,y,dx,dy,h,l,eave){const w=warm(l),pietra=mulC([.82,.76,.64],w),tegola=mulC([.56,.28,.17],w);
  for(let k=1;k<Math.floor(h);k++){const yt=k+1;for(const wx of[10,41]){const a=wx/64,b=(wx+13)/64,bot=yt-29/64;fBox(D,x,y,dx,dy,a-.04,b+.04,bot-.03,bot,0,.07,pietra)}}
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.1,h-.03,0,.14,mulC([.34,.2,.12],w));fBox(D,x,y,dx,dy,0,1,h-.03,h+.04,0,.22,tegola)}}

// a wall of squared stones, or of bricks when the courses are thin
const concio=(g,x0,y0,w,h,tono,alto,lungo)=>{g.fillStyle=hex(tono,-30);g.fillRect(x0,y0,w,h);for(let y=0;y<h;y+=alto)for(let x=((y/alto)%2)*-lungo/2;x<w;x+=lungo){g.fillStyle=hex(tono,(rnd()*26-13)|0);g.fillRect(x0+x+.4,y0+y+.4,lungo-.9,alto-.9)}};

// the upper floors: stone or brick, windows framed in pale stone under a low brick arch
function pgUpper(g,base,mattoni){concio(g,0,0,64,128,base,mattoni?4:8,mattoni?10:14);speck(g,0,0,64,128,900,['#0002','#fff2','#0001']);
  g.fillStyle=TRAVERTINO;g.fillRect(0,31,64,3);
  for(const y of[10,40]){const sc=pick2(pgShut);for(const x of[10,41]){g.fillStyle='#8a4a30';g.beginPath();g.ellipse(x+6.5,y,10,6,0,Math.PI,0);g.fill();
      g.fillStyle=TRAVERTINO;g.fillRect(x-2,y-1,17,22);g.fillStyle='#232a32';g.fillRect(x,y+1,13,18);g.fillStyle='#8aa0b0';g.fillRect(x+1,y+2,5,6);g.fillStyle=TRAVERTINO;g.fillRect(x+6,y+1,1.2,18);
      if(rnd()<.4){g.fillStyle=sc;g.fillRect(x,y+1,13,18);g.fillStyle='#0005';for(let i=y+3;i<y+19;i+=3)g.fillRect(x,i,13,.8)}}}}

function pgFacade(base,lower,mattoni){const t=texOf(64,128,g=>{pgUpper(g,base,mattoni);concio(g,0,64,64,64,'#a8987c',8,15);g.fillStyle=TRAVERTINO;g.fillRect(0,64,64,3);
  const bottega=(bg,title,fg,fill)=>{g.fillStyle='#8a4a30';g.beginPath();g.arc(32,94,26,Math.PI,0);g.fill();g.fillRect(6,94,52,34);g.fillStyle='#1a120c';g.fillRect(10,86,44,42);fill();g.fillStyle=bg;g.fillRect(5,71,54,11);txt(g,title,32,76.8,title.length>10?4.6:6,fg,'900')};
  if(lower==='torta')bottega('#6a2a10','TORTA AL TESTO','#fff0c8',()=>{g.fillStyle='#f4e4c0';g.fillRect(12,88,40,40);for(const [x,y]of[[22,100],[42,100],[32,114]]){g.fillStyle='#d8a85a';g.beginPath();g.ellipse(x,y,9,6,0,0,7);g.fill();g.fillStyle='#9a5a22';g.fillRect(x-4,y-1,3,2);g.fillRect(x+2,y+1,3,2)}});
  else if(lower==='cioccolato')bottega('#3a1a0c','CIOCCOLATERIA','#f0c860',()=>{g.fillStyle='#ffd890';g.fillRect(12,88,40,40);g.fillStyle='#4a2208';for(let y=96;y<124;y+=10)for(let x=17;x<50;x+=9){g.beginPath();g.arc(x,y,3.5,0,7);g.fill()}g.fillStyle='#8a5a34';for(let y=100;y<128;y+=10)g.fillRect(12,y,40,1.6)});
  else if(lower==='enoteca')bottega('#3a1020','ENOTECA','#f4e4c0',()=>{g.fillStyle='#4a2a18';g.fillRect(12,88,40,40);for(let y=92;y<126;y+=12)for(let x=15;x<50;x+=7){g.fillStyle=(x+y)%3?'#5a0a18':'#1a3a1a';g.fillRect(x,y,4,10);g.fillRect(x+1.2,y-3,1.6,3)}});
  else if(lower==='morto'){
    // the house door, and beside it the narrow raised one walled up long ago: the "porta del morto"
    g.fillStyle=TRAVERTINO;g.beginPath();g.arc(22,94,16,Math.PI,0);g.fill();g.fillRect(6,94,32,34);g.fillStyle='#3a2414';g.beginPath();g.arc(22,94,12,Math.PI,0);g.fill();g.fillRect(10,94,24,34);g.fillStyle='#160c06';g.fillRect(21,84,2,44);
    g.fillStyle=TRAVERTINO;g.beginPath();g.moveTo(44,92);g.lineTo(51,80);g.lineTo(58,92);g.fill();g.fillRect(45,92,12,28);concio(g,47,92,8,28,'#9a5a3c',4,6)}
  else if(lower==='chiuso'){g.fillStyle='#5a4030';g.fillRect(10,82,44,46);g.fillStyle='#4a3022';for(let x=14;x<54;x+=7)g.fillRect(x,82,1.4,46);g.fillStyle='#fff';g.fillRect(12,93,40,20);txt(g,'CHIUSO PER',32,99,5.4,'#8a1010','900');txt(g,'UMBRIA JAZZ',32,108,5,'#111','900')}
  else{g.fillStyle=TRAVERTINO;g.beginPath();g.moveTo(14,128);g.lineTo(14,92);g.quadraticCurveTo(20,74,32,70);g.quadraticCurveTo(44,74,50,92);g.lineTo(50,128);g.fill();g.fillStyle='#34261c';g.beginPath();g.moveTo(19,128);g.lineTo(19,93);g.quadraticCurveTo(24,80,32,77);g.quadraticCurveTo(40,80,45,93);g.lineTo(45,128);g.fill();g.fillStyle='#140c08';g.fillRect(31,82,2,46);g.fillStyle='#d8a830';g.fillRect(27,108,2,4);g.fillRect(35,108,2,4)}
  g.fillStyle='#6a6258';g.fillRect(0,123,64,5)});t.lay='pg';return t}

function pgArch(base,mattoni){const t=texOf(64,128,g=>{pgUpper(g,base,mattoni);g.clearRect(0,64,64,64);concio(g,0,64,64,64,'#a8987c',8,15);g.fillStyle=TRAVERTINO;g.fillRect(0,64,64,3);
  g.fillStyle='#8a4a30';g.beginPath();g.ellipse(32,92,28,23,0,Math.PI,0);g.fill();g.fillRect(4,92,3,36);g.fillRect(57,92,3,36);
  g.globalCompositeOperation='destination-out';g.beginPath();g.ellipse(32,92,25,20,0,Math.PI,0);g.lineTo(57,128);g.lineTo(7,128);g.fill();g.globalCompositeOperation='source-over'});t.lay='pg';return t}

// a wall drawn from the ground to its top has 64 units a metre of the map both ways, so that doors and round windows
// keep their shape however tall it is
const pgStone=(tono,extra,alto=8,lungo=16,h=128)=>texOf(64,h,g=>{concio(g,0,0,64,h,tono,alto,lungo);speck(g,0,0,64,h,h*6,['#0002','#fff2']);if(extra)extra(g)});

// ---------- the Palazzo dei Priori, measured on a photograph of its front ----------
// Drawings are in the pixels of that photograph (1100 wide): the front goes from x 230 to 830 and from the merlons at
// y 155 to the ground at y 650; 75 pixels make a metre of the map
export const PRIORI_ALTO=6.4;
const PIETRA='#c4baa6',CHIARO='#ded4c0',SCURO='#8a7c68',VETRO='#242830',LEGNO='#4a2e18';
// a pointed arch over straight jambs: centre, apex, spring of the curve, foot and width
const ogiva=(g,x,apice,imposta,piede,l,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-l/2,piede);g.lineTo(x-l/2,imposta);g.quadraticCurveTo(x-l/2,apice+(imposta-apice)*.35,x,apice);g.quadraticCurveTo(x+l/2,apice+(imposta-apice)*.35,x+l/2,imposta);g.lineTo(x+l/2,piede);g.fill()};
// three lights under a gable: tall ones on the top floor, plain ones below
const trifora=(g,x)=>{g.fillStyle=CHIARO;g.beginPath();g.moveTo(x-30,322);g.lineTo(x-30,270);g.lineTo(x,242);g.lineTo(x+30,270);g.lineTo(x+30,322);g.fill();
  for(const d of[-15,0,15])ogiva(g,x+d,274,283,318,11,VETRO);g.fillStyle=VETRO;g.beginPath();g.arc(x,264,7,0,7);g.fill()};
const triforetta=(g,x)=>{g.fillStyle=CHIARO;g.fillRect(x-25,461,50,62);for(const d of[-15,0,15])ogiva(g,x+d,466,475,519,12,VETRO)};
// as in the photograph the stone is one pale colour: only the little arches and the teeth under the courses are pink
const ROSA='#b0887a';
const fasce=(g,x0,w)=>{for(const y of[321,448]){g.fillStyle=CHIARO;g.fillRect(x0,y,w,5);g.fillStyle=ROSA;for(let x=x0;x<x0+w;x+=8)g.fillRect(x,y+5,4,4)}
  g.fillStyle=CHIARO;g.fillRect(x0,163,w,8);for(let x=x0+2;x<x0+w;x+=20){g.fillStyle=ROSA;g.beginPath();g.arc(x+8,184,8,Math.PI,0);g.fill();g.fillStyle=PIETRA;g.beginPath();g.arc(x+8,185,5.4,Math.PI,0);g.fill()}};
const foto=(g,w,h,x0,largo)=>{concio(g,0,0,w,h,PIETRA,8,18);speck(g,0,0,w,h,w*h/44,['#0002','#fff2']);g.scale(w/largo,h/495);g.translate(-x0,-155)};
export const pgFacciataPriori=()=>texOf(512,Math.round(64*PRIORI_ALTO),(g,w,h)=>{foto(g,w,h,230,600);fasce(g,230,600);
  for(const x of[585,770]){ogiva(g,x,206,222,252,32,CHIARO);ogiva(g,x,211,224,249,23,VETRO)}
  for(const x of[313,402,491,634,725])trifora(g,x);
  for(const x of[305,493])triforetta(g,x);
  ogiva(g,735,410,446,492,62,CHIARO);ogiva(g,735,428,446,482,32,VETRO);
  g.fillStyle=VETRO;for(const [x,y,l,a]of[[597,420,9,19],[592,458,16,18],[627,463,30,31],[804,466,22,26]])g.fillRect(x,y,l,a);
  // the portal: orders of stone one inside the other, and the wooden door with its wicket
  ogiva(g,401,418,490,581,122,SCURO);[[114,CHIARO],[100,'#a89880'],[90,CHIARO],[78,SCURO]].forEach(([l,c],i)=>ogiva(g,401,426+i*7,494,581,l,c));
  ogiva(g,401,457,494,581,67,LEGNO);g.fillStyle='#160c06';g.fillRect(400,460,2,66);g.fillRect(389,526,25,55)});
// the sides, a cell at a time: the same floors, and here and there a door of the same measures as a man's
const pgPriori=porta=>texOf(64,Math.round(64*PRIORI_ALTO),(g,w,h)=>{foto(g,w,h,0,75);fasce(g,0,80);trifora(g,37.5);triforetta(g,37.5);
  if(porta){ogiva(g,37.5,532,568,650,62,CHIARO);ogiva(g,37.5,541,572,650,50,LEGNO);g.fillStyle='#160c06';g.fillRect(36.5,546,2,104)}});

// the unfinished side of the cathedral: pink and white marble lozenges below, bare stone above, tall pointed windows
// and round ones by turns
const pgDuomo=tondo=>pgStone('#b8a284',g=>{g.fillStyle='#efe6da';g.fillRect(0,141,64,128);for(let y=141;y<269;y+=16)for(let x=((y-141)/16%2)*-8;x<72;x+=16){g.fillStyle='#c88a80';g.beginPath();g.moveTo(x,y+8);g.lineTo(x+8,y);g.lineTo(x+16,y+8);g.lineTo(x+8,y+16);g.fill();g.fillStyle='#efe6da';g.fillRect(x+6,y+6,4,4)}g.fillStyle='#8a7460';g.fillRect(0,137,64,5);
  g.fillStyle='#e8dcc4';if(tondo){g.beginPath();g.arc(32,70,20,0,7);g.fill();g.fillStyle='#2a3448';g.beginPath();g.arc(32,70,15,0,7);g.fill();g.strokeStyle='#e8dcc4';g.lineWidth=2;for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(32,70);g.lineTo(32+Math.cos(a)*15,70+Math.sin(a)*15);g.stroke()}}
  else{ogiva(g,32,30,50,112,24,'#e8dcc4');ogiva(g,32,38,52,108,14,'#2a2420')}},8,16,269);
// Palazzo Gallenga: warm brick with white frames, three floors, as on the Università per Stranieri
const pgGallenga=porta=>texOf(64,256,g=>{concio(g,0,0,64,256,'#b8684a',4,10);g.fillStyle='#f0e8d8';for(const y of[0,82,166])g.fillRect(0,y,64,5);g.fillRect(0,0,6,256);
  const finestra=(y,a)=>{g.fillStyle='#f4ecdc';g.fillRect(17,y,30,a+6);g.beginPath();g.moveTo(14,y);g.lineTo(32,y-10);g.lineTo(50,y);g.fill();g.fillStyle='#2a3038';g.fillRect(21,y+4,22,a);g.fillStyle='#f4ecdc';g.fillRect(31,y+4,2,a);g.fillRect(21,y+a*.4,22,2)};
  finestra(24,40);finestra(106,44);
  if(porta){g.fillStyle='#f4ecdc';g.beginPath();g.arc(32,196,28,Math.PI,0);g.fill();g.fillRect(4,196,56,60);g.fillStyle='#3a2414';g.beginPath();g.arc(32,196,22,Math.PI,0);g.fill();g.fillRect(10,196,44,60);g.fillStyle='#160c06';g.fillRect(31,176,2,80);g.fillStyle='#f4ecdc';g.fillRect(6,156,52,9);txt(g,'UNIVERSITÀ',32,161,5.6,'#3a1a10','900')}
  else finestra(186,46)});
const pgPalazzo=k=>texOf(64,230,g=>{g.fillStyle='#e0d0b4';g.fillRect(0,0,64,230);speck(g,0,0,64,230,1300,['#0001','#fff3']);g.fillStyle='#f4ecdc';for(const y of[0,66,136])g.fillRect(0,y,64,5);
  for(const y of[18,86]){g.fillStyle='#f4ecdc';g.fillRect(17,y,30,40);g.fillStyle='#2a3038';g.fillRect(21,y+4,22,36);g.fillStyle='#f4ecdc';g.fillRect(31,y+4,2,36)}
  concio(g,0,141,64,89,'#c4b498',11,22);const r=k?23:17;g.fillStyle='#2a2420';g.beginPath();g.arc(32,172,r,Math.PI,0);g.fill();g.fillRect(32-r,172,r*2,58)});
// the brick bastions of the Rocca, and the same bricks for their foot where the street falls away below them
export const pgPiedeRocca=()=>pgStone('#9e745c',null,5,12,32);
const pgRocca=()=>pgStone('#9e745c',g=>{g.fillStyle=TRAVERTINO;g.fillRect(0,156,64,5)},5,12,166);
// The little door in the bastion under Porta Marzia, closed, or open on the light inside the Rocca; the Etruscan
// gate itself is built above it
const pgMarzia=open=>pgStone('#9e745c',g=>{const porta=(l,c)=>{g.fillStyle=c;g.beginPath();g.arc(32,118,l/2,Math.PI,0);g.fill();g.fillRect(32-l/2,118,l,48)};
  porta(44,'#b89478');porta(36,open?'#ffb850':'#3a2410');
  if(open){g.fillStyle='#ffe8b0';g.fillRect(24,118,16,48)}else{g.fillStyle='#140c06';g.fillRect(31,100,2,66);for(const y of[128,148])g.fillRect(14,y,36,1.6)}},5,12,166);

const pgFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*24-12)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff3'])});

// the brick vaults of the Rocca and of the covered lanes
const pgVolta=()=>texOf(64,64,g=>{concio(g,0,0,64,64,'#a8603c',8,16);speck(g,0,0,64,64,500,['#0003','#fff2']);const gr=g.createRadialGradient(32,32,2,32,32,44);gr.addColorStop(0,'#ffe0a840');gr.addColorStop(1,'#0006');g.fillStyle=gr;g.fillRect(0,0,64,64);g.fillStyle=TRAVERTINO;g.fillRect(0,0,64,3)});

const PGCOL=[['#b4a284',false],['#c09a74',false],['#b0704c',true],['#a89c88',false]];

// run once, in the order listed in main.js
export function avvia(){
PGSKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a78bc');gr.addColorStop(.6,'#9ac0e0');gr.addColorStop(1,'#eee8da');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<13;i++){g.fillStyle=`rgba(255,255,255,${.25+rnd()*.3})`;g.beginPath();g.ellipse(rnd()*w,12+rnd()*34,30+rnd()*60,4+rnd()*6,0,0,7);g.fill()}
  // the Umbrian hills, one behind the other in the haze
  const hz=h-5;for(const [col,amp,base]of[['#93a2b8',14,14],['#74907c',9,7],['#5c7a48',5,2]]){g.fillStyle=col;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=14)g.lineTo(x,hz-base-Math.sin(x*.012+amp)*amp*.6-rnd()*2.5);g.lineTo(w,h);g.fill()}});
Object.assign(DRAW,{
 ptr:(g,f)=>{g.fillStyle='#26303c';g.fillRect(25,44,6,16+(f?-3:0));g.fillRect(34,44,6,16+(f?0:-3));g.fillStyle='#b01818';g.fillRect(21,22,22,24);g.fillStyle='#1a7a30';g.fillRect(21,30,22,6);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#1a120c';g.fillRect(24,6,16,6);g.fillStyle='#b01818';g.fillRect(44,f?6:10,10,14)},
 pjz:(g,f)=>{g.fillStyle='#141418';g.fillRect(25,44,6,16+(f?-3:0));g.fillRect(34,44,6,16+(f?0:-3));g.fillStyle='#3a1a5a';g.fillRect(21,22,22,24);g.fillStyle='#8a5a3a';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#111';g.fillRect(22,4,20,5);g.fillRect(25,13,14,3);g.strokeStyle='#f0c040';g.lineWidth=5;g.beginPath();g.moveTo(36,24);g.quadraticCurveTo(52,44,42,48);g.stroke()},
 ptu:(g,f)=>{g.fillStyle='#e8a888';g.fillRect(26,46,5,14+(f?-3:0));g.fillRect(34,46,5,14+(f?0:-3));g.fillStyle='#e8c010';g.fillRect(20,22,24,26);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#fff';g.fillRect(22,4,20,7);g.fillStyle='#5a2a0c';g.fillRect(43,f?18:22,11,16);g.fillRect(10,f?22:18,11,16)},
 pdc:(g,f)=>{g.fillStyle='#5a2a0c';g.fillRect(20,28,24,18);g.fillStyle='#f0c860';g.fillRect(29,28,6,18);g.fillStyle='#888';g.fillRect(6,22,52,3);g.fillStyle=f?'#ddd':'#bbb';g.fillRect(2,18,20,3);g.fillRect(42,18,20,3)},
 bac:g=>{g.fillStyle='#c8ccd8';g.beginPath();g.arc(32,34,18,0,7);g.fill();g.fillStyle='#1a3a9a';for(const [x,y]of[[24,28],[38,26],[30,42],[42,40]]){g.beginPath();g.arc(x,y,3,0,7);g.fill()}},
 cio:g=>{g.fillStyle='#4a2208';g.fillRect(16,16,32,32);g.strokeStyle='#8a4a1a';g.lineWidth=2;for(const a of[27,38]){g.beginPath();g.moveTo(a,16);g.lineTo(a,48);g.moveTo(16,a);g.lineTo(48,a);g.stroke()}},
 sbt:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,46,26,11,0,0,7);g.fill();g.fillStyle='#d8a85a';g.beginPath();g.ellipse(32,36,21,13,0,0,7);g.fill();g.fillStyle='#d8707a';g.fillRect(14,38,36,5);g.fillStyle='#9a5a22';for(const [x,y]of[[24,30],[36,28],[42,34]])g.fillRect(x,y,4,2)},
 ccc:g=>{g.fillStyle='#e8e4da';g.fillRect(19,24,26,26);g.strokeStyle='#e8e4da';g.lineWidth=4;g.beginPath();g.arc(47,36,7,-1.4,1.4);g.stroke();g.fillStyle='#4a2208';g.fillRect(21,24,22,7);g.strokeStyle='#fff9';g.lineWidth=2;for(const x of[27,37]){g.beginPath();g.moveTo(x,20);g.quadraticCurveTo(x+6,14,x,6);g.stroke()}},
 pch:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,46,27,12,0,0,7);g.fill();g.fillStyle='#9a4a1a';g.beginPath();g.ellipse(32,36,20,13,0,0,7);g.fill();g.fillStyle='#f0c8a0';g.beginPath();g.ellipse(44,37,8,11,0,0,7);g.fill();g.fillStyle='#4a7a2a';g.fillRect(42,35,4,4)},
 tgl:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,44,29,15,0,0,7);g.fill();g.strokeStyle='#e8b850';g.lineWidth=4;for(let i=0;i<7;i++){g.beginPath();g.ellipse(32,40,18-i*2,9-i,i*.5,0,7);g.stroke()}g.fillStyle='#2a1a10';for(const [x,y]of[[24,36],[34,32],[40,40],[30,42]]){g.beginPath();g.arc(x,y,3,0,7);g.fill()}},
 sca:g=>{g.fillStyle='#1a3a9a';g.fillRect(14,22,36,30);g.fillStyle='#c8ccd8';for(const [x,y]of[[22,30],[34,28],[44,32],[28,42],[40,44]]){g.beginPath();g.arc(x,y,5,0,7);g.fill()}},
 not:g=>{g.fillStyle='#1a1a22';g.beginPath();g.ellipse(24,46,10,8,-.4,0,7);g.fill();g.fillRect(31,10,4,36);g.beginPath();g.moveTo(35,10);g.lineTo(50,18);g.lineTo(46,30);g.lineTo(35,20);g.fill()}});
Object.assign(SP,{ptr:mk('ptr',2),pjz:mk('pjz',2),ptu:mk('ptu',2),pdc:mk('pdc',2),bac:mk('bac'),cio:mk('cio'),sbt:mk('sbt'),ccc:mk('ccc'),pch:mk('pch'),tgl:mk('tgl'),sca:mk('sca'),not:mk('not')});
// the jazz player and the drone keep their distance and throw ('i'); the fan and the tourist come to you
Object.assign(BEH,{ptr:'m',pjz:'i',ptu:'m'});
Object.assign(ST,{ptr:{hp:4,sp:2.1,dmg:8,z:0,hs:1.05,ws:.68},pjz:{hp:3,sp:1.5,dmg:8,z:0,hs:1.04,ws:.66},ptu:{hp:3,sp:1.8,dmg:6,z:0,hs:1.02,ws:.68},pdc:{hp:2,sp:2.0,dmg:7,z:.9,hs:.5,ws:.7}});
BEH.pdc='i';
Object.assign(COLS,{ptr:[0xff1818b0,0xff307a1a,0xff88a8e8,0xff3c3026],pjz:[0xff5a1a3a,0xff40c0f0,0xff181414,0xff3a5a8a],ptu:[0xff10c0e8,0xfff4f8fa,0xff0c2a5a,0xff88a8e8],pdc:[0xff0c2a5a,0xff60c8f0,0xffd8d0c8,0xff404040],
  bac:[0xffd8ccc8,0xff9a3a1a,0xffffffff],cio:[0xff08224a,0xff1a4a8a,0xff60c8f0],not:[0xff9a2a6a,0xffff80c0,0xffffffff]});
CITIES.pg={id:'pg',name:'Perugia',ht:{w:3.2,C:4.2,P:PRIORI_ALTO,H:4,V:3.6,R:2.6,X:2.6},wh:{a:3.2,b:3.2,c:3.2,d:3.2,w:3.2,C:4.2,P:PRIORI_ALTO,H:4,V:3.6,R:2.6,X:2.6},full:'wCPHVRX',noShop:'wCPHVRX',colCol:0xd8ccb0,day:true,fog:[222,224,230],fogD:34,sunA:.9,
  fogC:0xdcdee4,fogN:14,fogF:50,bgC:0x9ac0e0,sunI:2.5,sunE:.72,hemiI:1.45,expo:.9,wet:0,lay:'pg',det:pgDet,balconi:0,noBalu:true,covSun:()=>.3,facades:'abcd',hazard:'sassi',ammoN:25,drop:.45,w:44,h:78,tr:14,
  // the old town sits on its ridge: the ground climbs from the Arco Etrusco to the square, and drops again to Via Marzia
  rilievo:{verso:[0,1],da:13,a:34,alto:2.4,riva:{verso:[0,-1],da:-77,a:-56},case:{zoccolo:{muro:0xa08a70,filo:0x7a6450},piani:[[17,28,27,34],[12,42,20,54],[16,65,30,69],[34,70,36,73]],fianchi:{a:0xb4a284,b:0xc09a74,c:0xb0704c,d:0xa89c88,w:0x948468,R:0xa86a48,volta:0x7a4026}}},
  build(){const {m,set,rect}=pen();
    // ---- Piazza Fortebraccio, with Palazzo Gallenga behind it
    rect(16,4,33,10,'q');rect(17,1,32,3,'H');
    // ---- the Arco Etrusco: two towers, and the way through between them
    rect(22,11,24,12,'Z');rect(29,11,31,12,'Z');rect(25,11,28,13,'.');
    // ---- Via Ulisse Rocchi climbs from the arch round to Piazza Danti
    rect(25,14,27,21,'.');rect(26,21,28,24,'.');rect(28,24,30,29,'.');rect(28,30,33,35,'q');
    // ---- the cathedral shows its long side to Piazza IV Novembre; the Loggia di Braccio at its left end
    rect(17,28,26,33,'C');rect(16,34,29,41,'q');rect(12,39,15,41,'q');rect(27,28,27,33,'C');rect(17,34,19,34,'p');
    rect(21,36,23,38,'Z');                                                                  // the Fontana Maggiore
    rect(17,41,18,41,'Z');                                                                  // the steps of the Palazzo dei Priori
    // ---- the aqueduct walkway: two cells wide above the roofs, from the square at the Arco up into Via Appia
    rect(10,8,15,10,'.');rect(10,11,11,13,'.');
    rect(7,14,9,23,'W');rect(12,14,14,23,'W');rect(10,14,11,23,'=');
    rect(10,24,12,27,'.');rect(12,28,14,30,'.');rect(13,30,16,32,'.');rect(14,32,15,36,'p');rect(14,37,15,38,'.');rect(15,36,16,40,'.');
    // ---- Palazzo dei Priori, with Via dei Priori passing under it
    rect(12,42,19,53,'P');rect(12,47,19,48,'p');rect(5,47,11,48,'.');rect(5,30,6,48,'.');rect(5,28,13,29,'.');
    rect(5,48,6,62,'.');rect(5,57,12,58,'.');
    // ---- Corso Vannucci, Via Fani, Via Mazzini
    rect(20,41,23,58,'q');rect(24,44,31,44,'.');rect(24,50,31,51,'.');
    // ---- Piazza Matteotti and the Volte della Pace that come down to it from Piazza Danti
    rect(33,36,34,39,'p');rect(32,40,35,52,'q');rect(32,53,33,58,'.');
    // ---- Piazza Italia with its palazzo, the Giardini Carducci
    rect(17,59,36,63,'q');rect(8,58,16,64,'q');rect(16,65,29,68,'V');
    // ---- the Rocca Paolina under it: brick vaults, down from the gardens and from the square
    rect(29,64,30,72,'p');rect(12,65,13,72,'p');rect(14,71,28,72,'p');rect(21,69,22,70,'p');rect(16,69,27,70,'R');rect(21,69,22,70,'p');
    rect(31,69,33,74,'R');rect(12,73,33,74,'R');
    // ---- Via Marzia along the outside of the Rocca, with Porta Marzia in its wall
    rect(35,64,37,75,'.');rect(34,66,34,75,'R');set(34,71,'X');rect(29,73,30,75,'R');
    // inside the Rocca there are only its brick walls: no house fronts and no shops
    for(let y=66;y<=75;y++)for(let x=11;x<=31;x++)if(['#','w','V'].includes(m[y][x])&&[-1,0,1].some(dy=>[-1,0,1].some(dx=>m[y+dy]?.[x+dx]==='p')))m[y][x]='R';
    return skin(m,4311,'a','b','c','d')},
  signs:[[25,62,['PIAZZA ITALIA']],[24,54,['CORSO VANNUCCI']],[19,41,['PALAZZO','DEI PRIORI']],[30,30,['PIAZZA DANTI']],[24,8,['ARCO ETRUSCO']],[12,8,['VIA','DELL’ACQUEDOTTO']],[34,64,['VIA MARZIA']],[31,68,['ROCCA PAOLINA']],[9,47,['VIA DEI PRIORI']]],
  graf:[[4,40,['IL PANE','È SCIAPO']],[4,55,['PAPA, IL SALE','TIENITELO']],[24,18,['TERNANO','TORNA A CASA']],[13,44,['1540','NO AL SALE']],[31,47,['JAZZ O','NIENTE']],[9,27,['SCALE MOBILI','O MORTE']],[24,48,['UN BACIO','E PASSA']],[18,57,['FORZA','GRIFO']]],
  tex(){stato.seed=151;const F=([b,m])=>[pgFacade(b,'torta',m),pgFacade(b,'cioccolato',m),pgFacade(b,'portone',m),pgFacade(b,'morto',m),pgFacade(b,'enoteca',m),pgFacade(b,'chiuso',m)],[A,B,C,D]=PGCOL;
    return{WT:{a:F(A),b:F(B),c:F(C),d:F(D),w:[pgStone('#948468'),pgStone('#a08c70'),pgStone('#b0704c',null,5,11)],C:[pgDuomo(false),pgDuomo(true)],P:[pgPriori(false),pgPriori(true)],H:[pgGallenga(false),pgGallenga(true)],V:[pgPalazzo(false),pgPalazzo(true)],R:[pgRocca()],X:[pgMarzia(false),pgMarzia(true)]},
      ARCH:[pgArch(...A),pgArch(...B),pgArch(...C)],SHOPS:['torta','cioccolato','enoteca','morto'].map(k=>texOf(64,64,g=>{const c=pgFacade(D[0],k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[pgFacade(B[0],'portone')],
      plaque:l=>texOf(64,128,g=>{const t=pgFacade(A[0],'portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f0e8d4';g.fillRect(4,67,56,l[1]?20:13);g.strokeStyle='#5a3a1a';g.strokeRect(5.5,68.5,53,l[1]?17:10);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?73+i*8:74,s.length>12?4.2:s.length>9?4.8:5.6,'#2a1a14','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=pgFacade(B[0],'portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#e8dcc0';g.fillRect(0,67,64,57);speck(g,0,67,64,57,400,['#0002','#fff3']);g.save();g.translate(32,94);g.rotate(-.07);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11,y=(i-(l.length-1)/2)*13;txt(g,s,0,y,z,'#111','900');txt(g,s,-.8,y-1,z,i?'#b01818':'#1a1a1a','900')});g.restore()})}},
  arch:()=>stato.ARCH[0],floors:[pgFloor('#a89c8a','#70665a',4),pgFloor('#c4b49c','#8a7c68',2),pgFloor('#a8704e','#704a36',5),pgFloor('#a89c8a','#70665a',4)],outFloor:0,vault:pgVolta(),sky:PGSKY,contorno:{},
  start:{x:26.5,y:61.5,a:-Math.PI*.82},menu:{x:25.5,y:40.5,a:-2.5},exit:{x:34.5,y:71.5,label:'Rocca'},
  npcs:[],lights:[],shot:'bac',bolt:'not',hpS:'sbt',amS:'sca',icon:'ptr',band:['#b01818','#f8f4ec','#b01818'],noCorpse:'pdc',
  mus:{bpm:104,bass:[41,45,48,50,51,50,48,45],arp:[[65,69,72,75],[65,69,72,75],[70,74,77,80],[65,69,72,75],[72,76,79,82],[70,74,77,80],[65,69,72,75],[72,76,79,82]]},
  mini(mg,s){mg.fillStyle='#c8b498';mg.fillRect(17*s,28*s,11*s,6*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#b01818';mg.fillRect(34*s-1,71*s-1,s+3,s+3)},
  legend:[['ptr','Il ternano venuto a provocare'],['pjz','Jazzista di Umbria Jazz'],['ptu','Turista di Eurochocolate'],['pdc','Drone lanciacioccolatini']],
  kill:{ptr:['Riaccompagnato a Terni','Ha perso il derby','Torna giù in superstrada'],pjz:['Ha finito l’assolo','Bis negato','Va a suonare a Orvieto'],ptu:['Indigestione di fondente','Ha mollato le buste','Torna al pullman'],pdc:['Consegna annullata','Batteria al cioccolato finita','Si è sciolto al sole']},
  brag:['Tiè, un bacio!','E mo’ sei servito!','Pe’ me è ’n sì!','Gira al largo, fiolo!','Te lo do io il sale!','Daje che c’è la salita!'],
  steal:()=>'',
  col:{mdl:'sale',sc:.9,lab:'Sale',emo:'🧂',one:'Pacco di sale',many:'pacchi di sale',pts:[[25,7],[11,19],[29,26],[6,36],[33,46],[10,62],[20,72]],
    got:n=>n?`Sale recuperato! Ne mancano ${n}`:'',lines:['Il sale è mio!','Altro che pane sciapo!','Tassa non pagata!','Questo va nella torta!','Alla faccia del Papa!']},
  txt:{tag:'La città del pane sciapo',blurb:'Trova 7 pacchi di sale e Porta Marzia si aprirà.',
    go:'Daje, annamo!',coverS:'Al riparo',coverT:'Sotto le volte',ammo:'Baci',noAmmo:'Baci finiti! Cerca una scatola',ammoPick:'Scatola di Baci: +25',hpPick:'+30 salute',
    hpPickK:{h:'Torta al testo! +30 salute',f:'Porchetta! +30 salute',s:'Cioccolata calda! +30 salute'},full:'Tagliatelle al tartufo: salute piena!',
    obj:n=>`Trova ancora ${n} pacchi di sale per aprire Porta Marzia`,open:'Porta Marzia è aperta: scendi nella Rocca',opened:'Sette pacchi di sale! Porta Marzia si apre',all:'Tutti sistemati: ora goditi la torta',
    winT:'Perugia è tua',win:(tm,k,t)=>`Sei entrato nella Rocca Paolina in ${tm}, con 7 pacchi di sale e ${k} nemici eliminati su ${t}. Stasera il pane sa di qualcosa.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. Pane sciapo pure stavolta. Riprova.`}};
furnish(CITIES.pg,{seed:4311,props:{views:[[25.5,40.5,-2.5]]},
  coll:[[25,7],[11,19],[29,26],[6,36],[33,46],[10,62],[20,72]],
  foes:[['ptr',9],['pjz',8],['ptu',8],['pdc',7]],pick:[['h',5],['f',4],['s',3],['r',2],['a',22]],lamps:30,sgombro:(x,y)=>(x>19&&x<25&&y>34.5&&y<40)||(y>13&&y<24&&x>6&&x<15)||(x>15&&x<21&&y>40&&y<43),
  obs(ob){
    for(const [x,y]of[[9.5,59.5],[13.5,60.5],[9.5,62.5],[13.5,63.3]])ob('pgleccio',x,y,.22,1.8,.9);
    for(const [x,y]of[[11.5,59.3],[11.5,63.6]])ob('pgpanca',x,y,.3,.5,.7);
    ob('pgstatua',30.5,61.5,.45,2,.8);
    for(const [x,y]of[[17.4,37.5],[26.6,40.4]])ob('pgtavolo',x,y,.25,.7,.7)}});
}

import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, furnish} from '../piante/01-comune.js';
import {fBox, mulC, warm} from '../../motore/06-render-base.js';

let MTSKY;
// ================= Matera: textures, sprites and the city =================
// Plan after the street map (ArcGIS World_Street_Map, 16.6005-16.6165 E, 40.6595-40.6715 N), simplified, north up:
// Piazza Vittorio Veneto in the north west, Via del Corso down to Piazza San Francesco, up past the Sedile to the
// cathedral on the Civita, then down the road along the Gravina to Santa Maria de Idris. East of it, the ravine.
export const BORDO=[];        // for each row of the plan, the first column of the ravine

// flat tufa roofs: a coping on top, an old iron balcony here and there
function mtDet(D,RL,RF,x,y,dx,dy,h,l,eave){const w=warm(l),pietra=mulC([.86,.74,.52],w),ferro=mulC([.12,.11,.1],w),coppo=mulC([.62,.34,.18],w);
  for(let k=1;k<Math.floor(h);k++){const yt=k+1;
    if((x*7+y*3+k)%7===0){fBox(D,x,y,dx,dy,.12,.88,yt-.62,yt-.56,0,.18,pietra);for(let u=.14;u<.88;u+=.1)fBox(D,x,y,dx,dy,u,u+.014,yt-.56,yt-.36,.15,.17,ferro);fBox(D,x,y,dx,dy,.13,.87,yt-.37,yt-.34,.14,.18,ferro)}}
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.06,h+.07,0,.06,pietra);if((x+y*2)%4===0)fBox(D,x,y,dx,dy,0,1,h+.07,h+.11,-.2,.12,coppo)}}

// blocks of tufa: warm, uneven, pitted
const tufo=(g,x0,y0,w,h,base)=>{g.fillStyle=hex(base,-30);g.fillRect(x0,y0,w,h);
  for(let y=y0,r=0;y<y0+h;y+=8,r++)for(let x=x0-(r%2)*7;x<x0+w;x+=14){g.fillStyle=hex(base,(rnd()*30-15)|0);g.fillRect(Math.max(x0,x+.6),y+.6,Math.min(12.8,x0+w-x),6.8)}
  speck(g,x0,y0,w,h,w*h/7,['#5a3a1a33','#fff4d033','#0002'])};
const arcata=(g,cx,y,r,giu,fill)=>{g.fillStyle=fill;g.beginPath();g.arc(cx,y,r,Math.PI,0);g.lineTo(cx+r,giu);g.lineTo(cx-r,giu);g.fill()};
const mtShut=['#5a3a20','#4a5a3a','#6a2a1a','#3a4a5a'];

// the upper floor: two small deep windows, one of them arched
function mtUpper(g,base){tufo(g,0,0,64,64,base);
  for(const x of[11,41]){const arco=rnd()<.4,y=arco?22:16;g.fillStyle=hex(base,30);g.fillRect(x-3,y-3,18,arco?27:28);if(arco)arcata(g,x+6,y,9,y+2,hex(base,30));
    g.fillStyle='#1c140c';g.fillRect(x,y,12,arco?20:22);if(arco)arcata(g,x+6,y,6,y+2,'#1c140c');
    if(rnd()<.45){g.fillStyle=pick2(mtShut);g.fillRect(x,y,12,arco?20:22);g.fillStyle='#0005';g.fillRect(x+5.5,y,1,22)}
    g.fillStyle=hex(base,-45);g.fillRect(x-3,y+(arco?21:23),18,2)}
  g.fillStyle=hex(base,26);g.fillRect(0,0,64,3)}

function mtFacade(base,lower){const t=texOf(64,128,g=>{mtUpper(g,base);tufo(g,0,64,64,64,base);
  const porta=(fill,r=20)=>{arcata(g,32,92,r+4,128,hex(base,28));arcata(g,32,92,r,128,fill)};
  const bottega=(bg,title,fill)=>{porta('#1a100a',22);fill();g.fillStyle=bg;g.fillRect(8,65,48,10);txt(g,title,32,70.2,title.length>10?4.6:6,'#fff4d8','900')};
  if(lower==='pane')bottega('#6a3a12','PANE DI MATERA',()=>{g.fillStyle='#e8b860';for(const [x,y]of[[22,100],[42,100],[32,114]]){g.beginPath();g.ellipse(x,y,8,6,0,0,7);g.fill()}g.strokeStyle='#8a5a20';g.lineWidth=1.5;for(const [x,y]of[[22,100],[42,100],[32,114]]){g.beginPath();g.arc(x,y+2,5,3.6,5.8);g.stroke()}g.fillStyle='#6a4a2a';g.fillRect(14,107,36,2)});
  else if(lower==='cucu')bottega('#14406a','CUCÙ',()=>{for(const y of[96,112]){g.fillStyle='#8a5a34';g.fillRect(13,y+9,38,2);for(const [i,x]of[20,32,44].entries()){g.fillStyle=['#c81a20','#1a6ab8','#e8a818'][(i+y/16)%3|0];g.beginPath();g.ellipse(x,y+4,4,5,0,0,7);g.fill();g.fillRect(x-1,y-4,2,4);g.fillStyle='#fff';g.fillRect(x-2,y+2,4,1.5)}}});
  else if(lower==='osteria')bottega('#6a1a14','OSTERIA',()=>{g.fillStyle='#ffc870';g.fillRect(16,96,32,32);g.fillStyle='#5a2a10';g.fillRect(22,108,20,3);g.fillRect(31,111,2,17);for(const x of[24,32,40]){g.fillStyle='#c81a14';g.beginPath();g.ellipse(x,98,2.5,6,0,0,7);g.fill()}});
  else if(lower==='grotta'){// the mouth of an old cave house, with its broken edge
    g.fillStyle=hex(base,-40);g.beginPath();g.moveTo(6,128);g.lineTo(9,98);g.lineTo(18,82);g.lineTo(31,77);g.lineTo(47,83);g.lineTo(56,101);g.lineTo(58,128);g.fill();
    arcata(g,32,100,17,128,'#140c06');g.fillStyle='#6a4a2a';g.fillRect(22,106,3,22);g.fillRect(39,106,3,22);g.fillRect(22,106,20,3)}
  else if(lower==='finestra'){porta(hex(base,-18),18);g.fillStyle='#1c140c';g.fillRect(20,92,24,22);g.fillStyle='#8a847a';for(let x=23;x<44;x+=6)g.fillRect(x,92,1.4,22);g.fillRect(20,102,24,1.4);g.fillStyle=hex(base,30);g.fillRect(17,114,30,4)}
  else{porta(pick2(['#5a3418','#4a5232','#6a2c18']),18);g.fillStyle='#0004';for(let x=20;x<46;x+=6)g.fillRect(x,82,1,46);g.fillStyle='#1c140c';g.fillRect(31,88,2,40);g.fillStyle='#d8a830';g.fillRect(27,108,3,3)}
  g.fillStyle=hex(base,-35);g.fillRect(0,123,64,5)});t.lay='mt';return t}

// walls in `full` show one picture from the ground to their top: 64 px a cell both ways (see CITY-GUIDE), and
// everything is measured up from the ground, where a person is 77 px tall
const muro=(alto,disegna)=>texOf(64,Math.round(64*alto),(g,w,h)=>disegna(g,h));

// calcarenite in its uneven layers, pitted with holes
const mtRoccia=(tone,alto,extra)=>muro(alto,(g,h)=>{g.fillStyle=hex(tone,0);g.fillRect(0,0,64,h);
  for(let y=0;y<h;y+=6+(rnd()*9|0)){g.fillStyle=hex(tone,(rnd()*40-20)|0);g.fillRect(0,y,64,4+rnd()*7);
    g.fillStyle='#3a2a1a30';for(let x=0;x<64;x+=8)g.fillRect(x,y+(rnd()*3|0),8,1.5)}
  g.fillStyle='#4a361e88';for(let i=0;i<h/9;i++){g.beginPath();g.ellipse(rnd()*64,rnd()*h,1+rnd()*3.5,.8+rnd()*2,0,0,7);g.fill()}
  speck(g,0,0,64,h,h*8,['#3a2a1a44','#fff2c033','#4a5a2a33']);if(extra)extra(g,h)});

// the cathedral flank on the square, after its photos: the windows of the nave above a cornice, the blind arches
// hanging on thin pilasters (0), and the two portals (1)
const mtDuomo=k=>muro(4.6,(g,h)=>{tufo(g,0,0,64,h,'#d9c295');
  arcata(g,32,34,11,70,'#efe2c0');arcata(g,32,36,8,67,'#2a3a50');g.fillStyle='#efe2c0';g.fillRect(31.2,29,1.6,38);
  g.fillRect(0,0,64,6);g.fillRect(0,96,64,7);g.fillRect(0,h-6,64,6);
  g.strokeStyle='#efe2c0';g.lineWidth=3;for(const x of[8,24,40,56]){g.beginPath();g.arc(x,116,8,Math.PI,0);g.stroke();g.fillRect(x-9.5,115,3,5)}
  for(const x of[0,64])g.fillRect(x-1.5,116,3,h-116);
  if(k){arcata(g,32,h-70,21,h,'#efe2c0');arcata(g,32,h-70,17,h,'#c8ae80');arcata(g,32,h-66,12,h,'#3a2414');g.fillStyle='#1c100a';g.fillRect(31,h-78,2,78)}});

// the Palazzo del Sedile: a great arch between niches with their statues
const mtSedile=k=>muro(3.8,(g,h)=>{tufo(g,0,0,64,h,'#e2cfa4');g.fillStyle='#f4ead0';for(const y of[0,92,116])g.fillRect(0,y,64,5);
  const statua=(x,testa,piede)=>{g.fillStyle='#d8ccb0';g.fillRect(x-3.5,testa+4,7,piede-testa-4);g.beginPath();g.arc(x,testa,4,0,7);g.fill()};
  if(k){arcata(g,32,h-86,28,h,'#f4ead0');arcata(g,32,h-86,23,h,'#2a1a10');g.fillStyle='#e8c060';g.fillRect(28,h-78,8,9)}
  else for(const x of[16,48]){arcata(g,x,h-72,11,h-14,'#f4ead0');arcata(g,x,h-71,8,h-17,'#6a5838');statua(x,h-64,h-18)}
  for(const x of[16,48]){arcata(g,x,42,10,80,'#f4ead0');arcata(g,x,43,7,77,'#6a5838');statua(x,48,76)}});

// the baroque fronts of the squares (San Francesco, San Domenico, San Pietro Caveoso)
const mtChiesa=k=>muro(3.6,(g,h)=>{tufo(g,0,0,64,h,'#ddc596');g.fillStyle='#f2e6c8';for(const x of[2,54])g.fillRect(x,8,8,h-8);for(const y of[6,104])g.fillRect(0,y,64,7);
  if(k){arcata(g,32,h-76,20,h,'#f2e6c8');g.fillStyle='#3a2414';arcata(g,32,h-74,14,h,'#3a2414');g.fillStyle='#22303e';g.beginPath();g.arc(32,60,14,0,7);g.fill();g.strokeStyle='#f2e6c8';g.lineWidth=3.5;g.stroke()}
  else{arcata(g,32,h-72,11,h-24,'#f2e6c8');g.fillStyle='#22303e';g.fillRect(26,h-72,12,42);arcata(g,32,50,10,84,'#8a744c')}});

// the front of Santa Maria de Idris, built of tufa blocks into the rock; the door is the way out
const mtIdris=aperta=>mtRoccia('#b89a6c',3.2,(g,h)=>{g.save();g.beginPath();g.moveTo(5,h);g.lineTo(5,h-118);g.lineTo(32,h-146);g.lineTo(59,h-118);g.lineTo(59,h);g.clip();tufo(g,5,h-146,54,146,'#e4d4ac');g.restore();
  arcata(g,32,h-68,20,h,'#f4ead0');arcata(g,32,h-68,15,h,aperta?'#ffc060':'#3a2410');
  if(aperta){g.fillStyle='#fff0c0';g.fillRect(26,h-68,12,68);g.fillStyle='#3a2410';g.fillRect(17,h-68,6,68);g.fillRect(41,h-68,6,68)}else{g.fillStyle='#1a1008';for(let x=21;x<45;x+=5)g.fillRect(x,h-76,1,76);g.fillStyle='#c8a860';g.fillRect(36,h-30,3,4)}});

// the big pale slabs of the streets, and the darker paving of the squares
const mtFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*26-13)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,700,['#0002','#fff3'])});

const MTCOL=['#d9bd8a','#e3cb9c','#cdb080','#e8d8b2'];

// run once, in the order listed in main.js
export function avvia(){
MTSKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2f74c0');gr.addColorStop(.62,'#9cc4e6');gr.addColorStop(1,'#f4ead2');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<9;i++){const x=rnd()*w,y=10+rnd()*30;g.fillStyle='rgba(255,255,255,.5)';for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+k*9+rnd()*6,y+rnd()*5,10+rnd()*9,4+rnd()*4,0,0,7);g.fill()}}
  // the bare tableland of the Murgia on the horizon
  const hz=h-3;g.fillStyle='#8a8a5a';g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=16)g.lineTo(x,hz-4-Math.sin(x*.007)*2-rnd()*1.6);g.lineTo(w,h);g.fill()});
Object.assign(DRAW,{
 mts:(g,f)=>{g.fillStyle='#d8a878';g.fillRect(26,44,5,16+(f?-3:0));g.fillRect(34,44,5,16+(f?0:-3));g.fillStyle='#e8602a';g.fillRect(21,22,22,22);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#f4ecd8';g.fillRect(22,5,20,5);g.fillRect(26,1,12,5);g.fillStyle='#1a7ac8';g.fillRect(44,32,13,22);g.fillStyle='#222';g.fillRect(49,22,2,10);g.fillRect(45,54,4,4);g.fillRect(52,54,4,4)},
 mco:(g,f)=>{g.fillStyle='#b8a078';g.fillRect(19,22,26,36);g.fillStyle='#8a2a1a';g.fillRect(21,22,8,36);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#4a2a14';g.fillRect(25,18,14,8);g.fillStyle='#8a5a34';g.fillRect(48,10,3,48);g.fillStyle='#222';g.fillRect(26,58+(f?-2:0),5,3);g.fillRect(34,58,5,3)},
 mag:(g,f)=>{g.fillStyle='#101014';g.fillRect(25,42,6,18+(f?-3:0));g.fillRect(34,42,6,18+(f?0:-3));g.fillRect(21,22,22,22);g.fillStyle='#f8f4ec';g.fillRect(29,22,6,13);g.fillStyle='#101014';g.fillRect(27,23,10,3);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#2a1a0c';g.fillRect(24,6,16,5);g.fillStyle='#111';g.fillRect(25,12,14,4)},
 map:(g,f)=>{g.fillStyle='#2a3a5a';g.fillRect(25,42,6,18+(f?-3:0));g.fillRect(34,42,6,18+(f?0:-3));g.fillStyle='#22242a';g.fillRect(21,22,22,22);txt(g,'STAFF',32,33,6,'#ffd23a','900');g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#c81a20';g.fillRect(23,4,19,6);g.fillStyle='#f4f0e8';g.beginPath();g.moveTo(40,20);g.lineTo(58,10+(f?2:0));g.lineTo(58,30);g.fill()},
 mcl:g=>{g.fillStyle='#c81a20';g.fillRect(8,26,40,20);g.fillStyle='#f4f0e8';g.beginPath();g.moveTo(10,26);g.quadraticCurveTo(28,4,48,26);g.fill();g.fillStyle='#222';for(const x of[16,44]){g.beginPath();g.arc(x,50,7,0,7);g.fill()}g.fillStyle='#9ac8e8';g.fillRect(34,28,12,9)},
 fgr:(g,f)=>{g.fillStyle='#b8622a';g.beginPath();g.ellipse(32,34,8,15,0,0,7);g.fill();for(const s of[-1,1]){g.beginPath();g.moveTo(32,28);g.lineTo(32+s*30,f?14:42);g.lineTo(32+s*20,f?28:36);g.lineTo(32+s*5,40);g.fill()}g.fillStyle='#7a8a9a';g.beginPath();g.arc(32,19,7,0,7);g.fill();g.fillStyle='#e8c030';g.fillRect(30,21,4,5);g.fillStyle='#111';g.fillRect(28,16,3,3);g.fillRect(34,16,3,3)},
 pcr:g=>{g.save();g.translate(32,32);g.rotate(.6);g.fillStyle='#b8140c';g.beginPath();g.moveTo(-8,-18);g.quadraticCurveTo(14,-14,8,4);g.quadraticCurveTo(4,20,-12,26);g.quadraticCurveTo(-2,8,-8,-18);g.fill();g.fillStyle='#3a6a1a';g.fillRect(-7,-27,4,10);g.restore()},
 oli:g=>{g.fillStyle='#8aa830';g.beginPath();g.ellipse(32,32,11,15,.6,0,7);g.fill();g.fillStyle='#d81414';g.beginPath();g.arc(37,23,4,0,7);g.fill();g.fillStyle='#fff7';g.fillRect(24,28,4,9)},
 pnm:g=>{g.fillStyle='#c8862c';g.beginPath();g.moveTo(6,48);g.quadraticCurveTo(10,16,28,24);g.quadraticCurveTo(34,6,46,18);g.quadraticCurveTo(62,30,58,48);g.fill();g.strokeStyle='#7a4a12';g.lineWidth=2.5;g.beginPath();g.moveTo(16,42);g.quadraticCurveTo(26,26,40,30);g.stroke();g.fillStyle='#f4e0a8';g.fillRect(8,45,48,5)},
 crp:g=>{g.fillStyle='#8a4a22';g.beginPath();g.ellipse(32,44,27,13,0,0,7);g.fill();g.fillStyle='#c89038';g.beginPath();g.ellipse(32,39,22,9,0,0,7);g.fill();for(const [i,[x,y]]of[[20,37],[28,42],[36,36],[44,40],[32,39],[40,44]].entries()){g.fillStyle=['#f0dca0','#6a3a18','#5a8a2a'][i%3];g.beginPath();g.arc(x,y,3,0,7);g.fill()}},
 cps:g=>{g.fillStyle='#8a5a2a';g.beginPath();g.moveTo(12,34);g.lineTo(52,34);g.lineTo(46,58);g.lineTo(18,58);g.fill();g.strokeStyle='#5a3416';g.lineWidth=2;for(const y of[40,46,52]){g.beginPath();g.moveTo(15,y);g.lineTo(49,y);g.stroke()}g.fillStyle='#b8140c';for(const x of[18,26,34,42]){g.beginPath();g.moveTo(x,34);g.quadraticCurveTo(x+10,14,x+2,8);g.quadraticCurveTo(x+4,22,x-4,34);g.fill()}},
 cuc:g=>{g.fillStyle='#f4ead0';g.beginPath();g.ellipse(32,40,13,16,0,0,7);g.fill();g.beginPath();g.arc(32,20,9,0,7);g.fill();g.fillStyle='#c81a20';g.fillRect(27,6,10,8);g.fillStyle='#1a6ab8';g.fillRect(20,34,24,5);g.fillStyle='#e8a818';g.fillRect(22,44,20,4);g.fillStyle='#111';g.fillRect(27,18,3,3);g.fillRect(35,18,3,3)}});
Object.assign(SP,{mts:mk('mts',2),mco:mk('mco',2),mag:mk('mag',2),map:mk('map',2),mcl:mk('mcl'),fgr:mk('fgr',2),pcr:mk('pcr'),oli:mk('oli'),pnm:mk('pnm'),crp:mk('crp'),cps:mk('cps'),cuc:mk('cuc')});
// the extra, the agent and the assistant keep their distance and throw ('i'), the tourist and the little three-wheeler come at you
Object.assign(BEH,{mts:'m',mco:'i',mag:'i',map:'i',mcl:'m',fgr:'c'});
Object.assign(ST,{mts:{hp:3,sp:2.0,dmg:7,z:0,hs:1,ws:.68},mco:{hp:4,sp:1.5,dmg:7,z:0,hs:1.04,ws:.66},mag:{hp:3,sp:1.9,dmg:8,z:0,hs:1.04,ws:.66},map:{hp:3,sp:1.6,dmg:7,z:0,hs:1.04,ws:.66},mcl:{hp:5,sp:2.3,dmg:9,z:0,hs:.86,ws:.95},fgr:{hp:2,sp:2.3,dmg:6,z:1.3,hs:.55,ws:.65}});
Object.assign(COLS,{mts:[0xff2a60e8,0xffc87a1a,0xfff4f8fa,0xff88a8e8],mco:[0xff78a0b8,0xff1a2a8a,0xff507890,0xffd8e0e8],mag:[0xff100c0c,0xfff4f8fa,0xff88a8e8,0xff302020],map:[0xff2020c8,0xff2a2a2a,0xff3ad2ff,0xfff4f8fa],
  mcl:[0xff1410c0,0xfff0f4f4,0xff222222,0xffe8c89a],fgr:[0xff2a62b8,0xff9a8a7a,0xff30c0e8,0xff1a3a6a],pcr:[0xff1a20c8,0xff2040e8,0xff2a8a3a],oli:[0xff2a7a5a,0xff3a9a7a,0xffc8a878]});
CITIES.mt={id:'mt',name:'Matera',ht:{w:3.2,C:4.6,M:3.8,N:3.6,X:3.2},balconi:1,wh:{a:2,b:2,c:2,d:2,w:3.2,C:4.6,M:3.8,N:3.6,X:3.2},full:'wCMNX',noShop:'wCMNX',colCol:0xdcc89a,day:true,fog:[240,230,208],fogD:38,sunA:2.1,
  fogC:0xe6dcc4,fogN:15,fogF:52,bgC:0x9cc4e6,sunI:2.45,sunE:.8,sunC:0xffe4b8,hemiI:1.45,expo:.88,wet:0,lay:'mt',det:mtDet,noBalu:true,covSun:()=>.3,facades:'abcd',hazard:'ciak',ammoN:25,drop:.45,w:60,h:44,tr:14,
  // the Civita and the cathedral stand high in the north; the Caveoso is down below. Only the street slopes
  rilievo:{verso:[0,-1],da:-30,a:-9,alto:3.4,case:{fianchi:{C:0xd9c295,M:0xe2cfa4,N:0xddc596,X:0xd9c295,a:0xd9bd8a,b:0xe3cb9c,c:0xcdb080,d:0xe8d8b2,w:0xb89a6c},zoccolo:{muro:0xb4a078,filo:0x8a764e}}},
  build(){const {m,set,rect,street}=pen();
    // ---- Piazza Vittorio Veneto, with San Domenico at its head
    rect(2,2,11,8,'q');rect(3,0,8,1,'N');
    // ---- Via del Corso down to Piazza San Francesco, then up to the Sedile and the cathedral
    street([[9,8],[10,14],[21,22],[26,24]],2);
    rect(24,22,28,27,'q');
    street([[26,24],[30,20],[30,16]],2);
    rect(28,14,31,18,'q');
    street([[30,16],[32,12],[38,11],[40,9]],2);
    rect(38,7,49,9,'q');
    street([[49,9],[56,9]],2);
    // ---- Via Madonna delle Virtù, along the edge of the Gravina
    street([[56,9],[56,13],[53,17],[51,20],[47,21],[46,25],[45,31],[42,33],[40,35]],2);
    // ---- the lanes of the Sassi: Barisano in the north, Caveoso in the south
    street([[11,5],[18,8],[24,7],[33,6],[36,8],[39,8]],1);
    street([[18,8],[18,13],[22,16],[28,16]],1);
    street([[10,13],[18,13]],1);
    street([[25,27],[25,34],[29,38],[36,38]],2);
    street([[30,20],[34,25],[36,30],[39,35]],1);
    street([[34,25],[46,25]],1);
    street([[25,31],[36,30],[45,30]],1);
    rect(35,35,43,39,'q');
    // ---- the monuments
    rect(21,25,23,28,'N');                                                                  // San Francesco d'Assisi
    rect(32,14,35,18,'M');                                                                   // Palazzo del Sedile
    rect(40,2,47,6,'C');                                                                     // the cathedral
    rect(37,40,43,42,'w');set(40,40,'X');                                                    // Santa Maria de Idris, on its rock
    rect(44,35,45,38,'N');                                                                   // San Pietro Caveoso
    // ---- the Gravina: east of the last street of each row there is nothing but the drop
    for(let y=0;y<stato.MH;y++){let ultimo=-1;for(let x=0;x<stato.MW;x++)if(m[y][x]!=='#'&&m[y][x]!=='w')ultimo=x;
      const da=y>=9&&y<=33?ultimo+1:y<9?58:47;BORDO[y]=da;for(let x=da;x<stato.MW;x++)if(m[y][x]==='#')m[y][x]='W'}
    return skin(m,1663,'a','b','c','d')},
  // portals and main doorways sit in one place each, not wherever chance puts them
  extraTex(ct){const metti=(x,y,t)=>ct.set(y*stato.MW+x,t),porta=mtDuomo(1),facciata=mtChiesa(1);
    metti(42,6,porta);metti(46,6,porta);metti(32,16,mtSedile(1));
    for(const [x,y]of[[5,1],[23,26],[44,36]])metti(x,y,facciata)},
  signs:[[6,9,['PIAZZA','VITTORIO VENETO']],[16,19,['VIA DEL CORSO']],[32,13,['SEDILE']],[37,10,['CIVITA']],[43,10,['CATTEDRALE']],[18,10,['SASSO','BARISANO']],[32,28,['SASSO','CAVEOSO']],[38,34,['SANTA MARIA','DE IDRIS']],[23,23,['SAN FRANCESCO']]],
  graf:[[13,4,['CIAK!','SI GIRA']],[20,14,['BOND','GO HOME']],[27,36,['AFFITTASI','GROTTA VISTA','GROTTA']],[33,23,['QUI HANNO','GIRATO','TUTTO']],[44,27,['COMPARSE','CERCASI']],[12,17,['CRUSCHI','O NIENTE']],[31,32,['VIVA LA','BRUNA']],[20,7,['NON È','UN PRESEPE']]],
  tex(){stato.seed=163;const F=b=>[mtFacade(b,'portone'),mtFacade(b,'grotta'),mtFacade(b,'finestra'),mtFacade(b,'portone'),mtFacade(b,'pane'),mtFacade(b,'cucu'),mtFacade(b,'osteria'),mtFacade(b,'grotta')],[A,B,C,D]=MTCOL;
    return{WT:{a:F(A),b:F(B),c:F(C),d:F(D),w:[mtRoccia('#b89a6c',3.2),mtRoccia('#a88c60',3.2),mtRoccia('#c2a676',3.2)],C:[mtDuomo(0)],M:[mtSedile(0)],N:[mtChiesa(0)],X:[mtIdris(false),mtIdris(true)]},
      ARCH:[mtFacade(A,'portone'),mtFacade(B,'portone'),mtFacade(C,'portone')],SHOPS:['pane','cucu','osteria','portone'].map(k=>texOf(64,64,g=>{const c=mtFacade(D,k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[mtFacade(B,'portone')],
      plaque:l=>texOf(64,128,g=>{const t=mtFacade(A,'finestra');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4ead0';g.fillRect(4,67,56,l[1]?19:12);g.strokeStyle='#6a4a22';g.strokeRect(5.5,68.5,53,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?73+i*7.5:73,s.length>9?4.6:5.6,'#3a2410','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=mtFacade(B,'portone');g.drawImage(t.c,0,0,64,128);tufo(g,0,66,64,58,C);g.save();g.translate(32,95);g.rotate(-.07);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11,y=(i-(l.length-1)/2)*13;txt(g,s,.8,y+1,z,'#f4ead0','900');txt(g,s,0,y,z,i?'#a8201a':'#241810','900')});g.restore()})}},
  arch:()=>stato.ARCH[0],floors:[mtFloor('#cdbb94','#8a7a58',3),mtFloor('#d8c8a4','#9a8a68',2),mtFloor('#b8a682','#706246',5),mtFloor('#cdbb94','#8a7a58',3)],outFloor:0,vault:VAULT,sky:MTSKY,contorno:{},
  start:{x:6.5,y:6.5,a:1.25},menu:{x:43.5,y:9.6,a:-1.5708},exit:{x:40.5,y:40.5,label:'Santa Maria de Idris'},
  npcs:[],lights:[],shot:'pcr',bolt:'oli',hpS:'pnm',amS:'cps',icon:'mco',band:['#e8c88a','#8a2a1a','#e8c88a'],noCorpse:'',
  mus:{bpm:104,bass:[45,45,52,45,43,43,50,43],arp:[[69,72,76,81],[69,72,76,81],[68,71,74,77],[69,72,76,81],[67,71,74,79],[67,71,74,79],[68,71,76,80],[69,72,76,81]]},
  mini(mg,s){mg.fillStyle='#c8b088';mg.fillRect(40*s,2*s,8*s,5*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#c81a20';mg.fillRect(40*s-1,40*s-1,s+3,s+3)},
  legend:[['mts','Il turista col trolley'],['mco','La comparsa in tunica'],['mag','L’agente segreto in smoking'],['map','L’assistente di produzione'],['mcl','Il calessino abusivo'],['fgr','Falco grillaio']],
  kill:{mts:['Gli è partito il trolley giù per le scale','Recensione: una stella, troppi gradini','Ha perso il cappellino e il gruppo'],mco:['Finalmente va a togliersi i sandali','La sua scena è stata tagliata','Torna a fare il geometra'],mag:['Licenza di uccidere revocata','Agitato, non mescolato','Lo smoking va in lavanderia'],map:['Silenzio. Il megafono è scarico','Va a prendere i caffè per tutti','Licenziato in diretta'],mcl:['Il calessino è in riserva','Fine della corsa, niente ricevuta','Parcheggiato. Finalmente'],fgr:['Il grillaio torna sul suo tetto','Penne sul set','Se ne va offeso verso la Murgia']},
  brag:['Sant’Eustachio, guarda che mira!','Questa è per Sant’Eustachio!','Sant’Eustachio, dammi la mira!','Buona la prima!','Ciak, sparisci!','Mangiati il crusco!'],
  steal:()=>'',
  col:{mdl:'cucu',sc:1,lab:'Cucù',emo:'🐓',one:'Cucù',many:'cucù',pts:[[5,3],[16,20],[30,15],[44,8],[53,17],[25,34],[41,36]],
    got:n=>n?`Cucù! Ne mancano ${n}`:'',lines:['Grazie, Sant’Eustachio!','Questo fischia bene','Terracotta vera, non calamita','Uno in meno sul banco','Porta bene, dicono']},
  txt:{tag:'La città che è un set',blurb:'Trova 7 cucù e Santa Maria de Idris si aprirà.',
    go:'Motore, azione!',coverS:'Al riparo',coverT:'Sotto gli archi',ammo:'Cruschi',noAmmo:'Cruschi finiti! Cerca una cesta di peperoni',ammoPick:'Cesta di cruschi: +25',hpPick:'+30 salute',
    hpPickK:{h:'Pane di Matera! +30 salute',f:'Pane di Matera! +30 salute',s:'Pane di Matera! +30 salute'},full:'Crapiata fumante: salute piena!',
    obj:n=>`Trova ancora ${n} cucù per aprire la chiesa`,open:'La chiesa nella roccia è aperta: entra',opened:'Sette cucù! Santa Maria de Idris si apre',all:'Set sgomberato: ora resta solo il regista',
    winT:'Buona la prima!',win:(tm,k,t)=>`Sei arrivato a Santa Maria de Idris in ${tm}, con 7 cucù e ${k} nemici eliminati su ${t}. Si va a mangiare.`,
    lose:(tm,k,t)=>`Scena finita dopo ${tm}, con ${k} nemici eliminati su ${t}. Stop! La rifacciamo.`}};
furnish(CITIES.mt,{seed:1663,props:{views:[[43.5,9.6,-1.5708]]},
  coll:[[5,3],[16,20],[30,15],[44,8],[53,17],[25,34],[41,36]],
  foes:[['mts',8],['mco',7],['mag',6],['map',6],['mcl',4],['fgr',7]],pick:[['h',5],['f',4],['s',3],['r',2],['a',22]],lamps:26,sgombro:(x,y)=>x>34&&x<46&&y>33,   // no lamps in front of the rock church
  obs(ob){
    ob('mtfontana',5.5,2.45,.55,2.4,1.3);
    for(const [x,y]of[[9.6,3.2],[29.4,14.6],[39,7.6],[26.6,26.4]])ob('mtcuchi',x,y,.3,1.1,.8);
    for(const [x,y]of[[2.6,7.4],[10.4,7.4]])ob('mttavolo',x,y,.25,.7,.7);
    ob('mtmacchina',47.4,7.4,.3,1.4,.8);ob('mtsedia',37.2,36.2,.22,.9,.6)}});
}

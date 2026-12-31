import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, furnish} from '../piante/01-comune.js';
import {fBox, mulC, warm} from '../../motore/06-render-base.js';

let TPSKY;
// ================= Tropea: textures, sprites and the city =================
// Plan after the street map and the aerial view (ArcGIS, 15.8915-15.9025 E, 38.6735-38.6805 N), simplified, north up.
// The sea is in the north; in front of it the rock of Santa Maria dell'Isola with its sanctuary, then the beach, then
// the cliff with the old town on top: the Corso runs north to south and ends on a balcony over the sea.
// The stairs go down to the beach on the west side and climb the rock on the other.
const tpShut=['#4a5a3a','#6a3a22','#2a4a5a','#7a2a22'];
const TPCOL=['#ecd08a','#e8b878','#f0e0b8','#d89a70'];

// window sills, an iron balcony here and there, a cornice and a low terracotta roof
function tpDet(D,RL,RF,x,y,dx,dy,h,l,eave){const w=warm(l),tufo=mulC([.86,.74,.52],w),ferro=mulC([.1,.09,.09],w),coppo=mulC([.66,.32,.18],w);
  for(let k=1;k<Math.floor(h);k++){const yt=k+1;
    if((x*5+y*7+k)%4===0){fBox(D,x,y,dx,dy,.08,.92,yt-.62,yt-.55,0,.2,tufo);for(let u=.1;u<.92;u+=.09)fBox(D,x,y,dx,dy,u,u+.014,yt-.55,yt-.33,.17,.19,ferro);fBox(D,x,y,dx,dy,.09,.91,yt-.34,yt-.31,.16,.2,ferro);continue}
    for(const wx of[10,41]){const a=wx/64,b=(wx+13)/64,bot=yt-29/64;fBox(D,x,y,dx,dy,a-.04,b+.04,bot-.03,bot,0,.06,tufo);fBox(D,x,y,dx,dy,a-.03,b+.03,yt-9/64,yt-6/64,0,.05,tufo)}}
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.09,h-.02,0,.1,tufo);for(let u=0;u<.98;u+=.14)fBox(D,x,y,dx,dy,u+.01,u+.12,h-.02,h+.04,0,.18,coppo)}}

// a braid of red onions hung by the door
function treccia(g,x,y,n){g.strokeStyle='#d8b060';g.lineWidth=2;g.beginPath();g.moveTo(x,y-3);g.lineTo(x,y+n*5);g.stroke();
  for(let i=0;i<n;i++)for(const s of[-1,1]){g.fillStyle='#7a1244';g.beginPath();g.ellipse(x+s*2.6,y+i*5+(s>0?2.5:0),3.4,3,0,0,7);g.fill();g.fillStyle='#c86090';g.fillRect(x+s*2.6-1.6,y+i*5+(s>0?1:-1.5),1.2,1.2)}}

// the upper floors: warm plaster, windows framed in tufa with their shutters
function tpUpper(g,base){g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,900,['#0001','#fff3','#a0602022']);
  g.fillStyle='#c8a46c';g.fillRect(0,0,64,4);g.fillRect(0,31,64,3);
  for(const y of[10,40]){const sc=pick2(tpShut);for(const x of[10,41]){g.fillStyle='#c8a46c';g.fillRect(x-2,y-3,17,24);g.fillStyle='#22303e';g.fillRect(x,y,13,19);g.fillStyle='#8ab0cc';g.fillRect(x+1,y+1,5,7);g.fillStyle='#f0e8d8';g.fillRect(x+6,y,1.2,19);
    if(rnd()<.4){g.fillStyle=sc;g.fillRect(x,y,13,19);g.fillStyle='#0004';for(let i=y+2;i<y+19;i+=3)g.fillRect(x,i,13,.8)}else{g.fillStyle=sc;g.fillRect(x-6,y,5,19);g.fillRect(x+14,y,5,19)}}}}

// a portal of squared tufa blocks, the mark of the old palazzi
const portale=(g,cx,top,half)=>{for(let y=top;y<123;y+=8)for(const s of[-1,1]){g.fillStyle=hex('#c89c60',(rnd()*26-13)|0);g.fillRect(cx+s*half-(s>0?0:7),y,7,7.2)}
  for(let i=0;i<=8;i++){const a=Math.PI+i*Math.PI/8;g.save();g.translate(cx+Math.cos(a)*(half+3),top+Math.sin(a)*(half+3));g.rotate(a);g.fillStyle=hex('#c89c60',(i%2)*18-8);g.fillRect(-4,-4,8,7.4);g.restore()}};

function tpFacade(base,lower){const t=texOf(64,128,g=>{tpUpper(g,base);
  g.fillStyle='#d8c498';g.fillRect(0,64,64,64);speck(g,0,64,64,64,500,['#0002','#fff3']);g.fillStyle='#b8945c';g.fillRect(0,64,64,3);
  const shop=(title,bg,fg,fill)=>{g.fillStyle='#4a2c18';g.fillRect(11,82,42,46);g.fillStyle='#1a100a';g.fillRect(14,86,36,42);fill();g.fillStyle=bg;g.fillRect(6,69,52,11);txt(g,title,32,74.8,title.length>10?4.6:6,fg,'900')};
  if(lower==='cipolle')shop('CIPOLLE','#7a1244','#fff4d0',()=>{g.fillStyle='#f4e4c0';g.fillRect(16,88,32,40);for(const x of[22,32,42])treccia(g,x,92,6)});
  else if(lower==='gelati')shop('GELATI','#1a6a8a','#fff',()=>{g.fillStyle='#e8f4f8';g.fillRect(16,88,32,40);['#f088a0','#f8e070','#90c860','#8a5030'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.ellipse(20+i*8,108,4,5,0,Math.PI,0);g.fill()});g.fillStyle='#c8ccd4';g.fillRect(16,108,32,6)});
  else if(lower==='nduja')shop('NDUJA & CO','#8a1008','#ffd040',()=>{g.fillStyle='#f4dcb0';g.fillRect(16,88,32,40);for(const x of[22,32,42]){g.fillStyle='#a8200c';g.beginPath();g.ellipse(x,104,4,11,0,0,7);g.fill();g.strokeStyle='#d8b060';g.beginPath();g.moveTo(x,93);g.lineTo(x,88);g.stroke()}g.fillStyle='#d81808';for(let i=0;i<14;i++)g.fillRect(17+i*2.2,118+(i%3)*2,1.6,6)});
  else if(lower==='chiuso'){g.fillStyle='#5a3a24';g.fillRect(13,84,38,44);g.fillStyle='#4a2e1a';for(let x=17;x<50;x+=6)g.fillRect(x,84,1.3,44);portale(g,32,86,19);g.fillStyle='#fff';g.fillRect(15,94,34,19);txt(g,'TORNO',32,100,6,'#8a1010','900');txt(g,'DOPO IL MARE',32,108,3.8,'#111','900')}
  else{portale(g,32,94,17);g.fillStyle='#3a2416';g.fillRect(16,92,32,36);g.beginPath();g.arc(32,94,16,Math.PI,0);g.fill();g.fillStyle='#140c08';g.fillRect(31,80,2,48);g.fillStyle='#d8a830';g.fillRect(27,108,2,4);g.fillRect(35,108,2,4);if(rnd()<.5)treccia(g,57,90,5)}
  g.fillStyle='#8a745c';g.fillRect(0,123,64,5)});t.lay='tp';return t}

// the cliff: rough blocks of tufa with shaded hollows, tufts of caper and prickly pear
const rupe=(tone,verde)=>texOf(64,128,g=>{g.fillStyle=hex(tone,-20);g.fillRect(0,0,64,128);
  for(let i=0;i<90;i++){const x=rnd()*64,y=rnd()*128,rx=5+rnd()*11,ry=3+rnd()*7,masso=(dy,colore)=>{g.fillStyle=colore;for(const ox of[-64,0,64]){g.beginPath();g.ellipse(x+ox,y+dy,rx,ry,(i%5-2)*.12,0,7);g.fill()}};
    masso(2.5,hex(tone,-58));masso(0,hex(tone,(rnd()*52-24)|0));masso(-ry*.35,'#fff1')}
  speck(g,0,0,64,128,1400,['#0003','#fff3','#6a3a1033']);
  for(let i=0;i<verde;i++){const x=6+rnd()*52,y=8+rnd()*108;for(let k=0;k<22;k++){g.fillStyle=pick2(['#3a6a24','#5a8a30','#2a4a1a','#7a9a40']);g.beginPath();g.ellipse(x+rnd()*14-7,y+rnd()*9-4,2.6,1.8,rnd()*3,0,7);g.fill()}}});

// Santa Maria dell'Isola: a pale front with its arched door and round window
const santuario=porta=>texOf(64,128,g=>{g.fillStyle='#efe6d4';g.fillRect(0,0,64,128);speck(g,0,0,64,128,700,['#0001','#fff4']);g.fillStyle='#d8c8a4';g.fillRect(0,40,64,5);g.fillRect(0,0,64,4);
  g.fillStyle='#d8c8a4';g.beginPath();g.arc(32,62,9,0,7);g.fill();g.fillStyle='#2a3448';g.beginPath();g.arc(32,62,6,0,7);g.fill();
  if(porta!==undefined){g.fillStyle='#c8b088';g.fillRect(12,88,40,40);g.beginPath();g.arc(32,90,20,Math.PI,0);g.fill();g.fillStyle=porta?'#ffc060':'#4a2a14';g.fillRect(17,92,30,36);g.beginPath();g.arc(32,92,15,Math.PI,0);g.fill();
    if(porta){g.fillStyle='#fff0c0';g.fillRect(25,94,14,34)}else{g.fillStyle='#8a6a2a';for(let y=92;y<124;y+=10)for(const x of[19,34]){g.fillRect(x,y,11,7)}g.fillStyle='#4a2a14';g.fillRect(31,80,2,48)}}
  else{g.fillStyle='#2a3448';g.fillRect(27,92,10,20);g.beginPath();g.arc(32,92,5,Math.PI,0);g.fill()}});

// the cathedral: blocks of yellow tufa banded with dark lava stone, and the rose window
const duomo=rosone=>texOf(64,128,g=>{g.fillStyle='#8a6a40';g.fillRect(0,0,64,128);for(let y=0;y<128;y+=8)for(let x=((y/8)%2)*-8;x<64;x+=16){g.fillStyle=hex(y%32===24?'#5a504a':'#d0a860',(rnd()*26-13)|0);g.fillRect(x+.5,y+.5,15,7)}speck(g,0,0,64,128,900,['#0002','#fff2']);
  if(rosone){g.fillStyle='#e8d8b0';g.beginPath();g.arc(32,52,21,0,7);g.fill();g.fillStyle='#2a3448';g.beginPath();g.arc(32,52,17,0,7);g.fill();g.strokeStyle='#e8d8b0';g.lineWidth=2;for(let i=0;i<10;i++){const a=i*Math.PI/5;g.beginPath();g.moveTo(32,52);g.lineTo(32+Math.cos(a)*17,52+Math.sin(a)*17);g.stroke()}
    g.fillStyle='#e8d8b0';g.fillRect(16,92,32,36);g.beginPath();g.arc(32,94,16,Math.PI,0);g.fill();g.fillStyle='#3a2414';g.fillRect(21,98,22,30);g.beginPath();g.arc(32,98,11,Math.PI,0);g.fill()}
  else{g.fillStyle='#2a2420';g.fillRect(27,42,10,28);g.beginPath();g.arc(32,42,5,Math.PI,0);g.fill()}});

const basso=()=>texOf(64,64,g=>{g.fillStyle='#d8c498';g.fillRect(0,0,64,64);speck(g,0,0,64,64,500,['#0002','#fff3']);g.fillStyle='#ecdcb4';g.fillRect(0,0,64,10);g.fillStyle='#8a704844';g.fillRect(0,10,64,3);g.fillRect(0,34,64,1.5);for(const [x,y]of[[20,13],[52,13],[4,35],[36,35]])g.fillRect(x,y,1.5,21);g.fillStyle='#b8945c';g.fillRect(0,56,64,8)});

const lastre=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*22-11)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff3'])});
const sabbia=()=>texOf(64,64,g=>{g.fillStyle='#ecd6a4';g.fillRect(0,0,64,64);speck(g,0,0,64,64,1600,['#a8803840','#fff6','#c8a05850','#7a5a3030'])});

// run once, in the order listed in main.js
export function avvia(){
TPSKY=texOf(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1668c8');gr.addColorStop(.65,'#7abcf0');gr.addColorStop(1,'#d8f0f4');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<7;i++){g.fillStyle=`rgba(255,255,255,${.3+rnd()*.3})`;const x=rnd()*w,y=14+rnd()*30;for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+k*11-22,y+rnd()*3,14+rnd()*10,4+rnd()*3,0,0,7);g.fill()}}
  // far out on the water: Stromboli, with its smoke
  const hz=h-3,sx=w*.74;g.fillStyle='#5a7a9a';g.beginPath();g.moveTo(sx-60,h);g.lineTo(sx-10,hz-14);g.lineTo(sx+4,hz-13);g.lineTo(sx+62,h);g.fill();g.fillStyle='#e8ecf0aa';for(let k=0;k<6;k++){g.beginPath();g.ellipse(sx-3+k*7,hz-18-k*2.6,5+k*1.6,3+k*.8,0,0,7);g.fill()}});
const gambe=(g,f,c)=>{g.fillStyle=c;g.fillRect(25,44,6,16+(f?-3:0));g.fillRect(34,44,6,16+(f?0:-3))},testa=(g,pelle,capelli)=>{g.fillStyle=pelle;g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle=capelli;g.fillRect(24,5,16,6)};
Object.assign(DRAW,{
 tps:(g,f)=>{gambe(g,f,'#e05038');g.fillStyle='#f4f4f0';g.fillRect(26,52,5,8);g.fillRect(34,52,5,8);g.fillStyle='#f0eee8';g.fillRect(21,22,22,22);g.fillStyle='#8a7440';g.fillRect(22,42,20,8);testa(g,'#e05038','#f0d060');g.fillStyle='#111';g.fillRect(27,30,10,7);g.fillStyle='#8a5020';g.fillRect(44,f?6:10,7,15)},
 tpv:(g,f)=>{gambe(g,f,'#38322c');g.fillStyle='#2a6a34';g.fillRect(20,22,24,24);g.fillStyle='#eee4c4';g.fillRect(23,32,18,20);testa(g,'#c07048','#4a3a28');for(let i=0;i<5;i++){g.fillStyle='#8a1450';g.beginPath();g.arc(22+i*5,25+Math.sin(i*.8)*5,3.2,0,7);g.fill();g.beginPath();g.arc(47,(f?10:13)+i*5,3.4,0,7);g.fill()}},
 tpb:(g,f)=>{gambe(g,f,'#c07048');g.fillStyle='#c07048';g.fillRect(19,22,26,22);g.fillStyle='#0a3ab0';g.fillRect(21,40,22,11);g.fillStyle='#e8302a';g.fillRect(20,22,7,20);testa(g,'#c07048','#f0c010');g.fillStyle='#111';g.fillRect(25,13,14,4);g.fillStyle='#f4f0e4';g.fillRect(44,f?1:5,11,26);g.fillStyle='#1a7ab8';for(let y=0;y<4;y++)g.fillRect(44,(f?3:7)+y*6,11,3)},
 tpc:(g,f)=>{g.fillStyle='#14161c';g.fillRect(7,28,50,18);g.fillRect(15,15,34,16);g.fillStyle='#5a8ab0';g.fillRect(19,18,26,11);g.fillStyle='#c07048';g.beginPath();g.arc(38,24,5,0,7);g.fill();g.fillStyle='#d81818';g.fillRect(20,7,20,9);g.fillStyle='#fff';g.fillRect(24,37,16,6);g.fillStyle='#0a2a9a';g.fillRect(24,37,3,6);g.fillStyle='#ffe8a0';g.fillRect(9,33,8,5);g.fillRect(47,33,8,5);g.fillStyle='#050505';g.fillRect(11,46,9,9+(f?1:0));g.fillRect(44,46,9,9+(f?0:1))},
 tpm:(g,f)=>{const y=f?30:34;for(let i=0;i<4;i++){g.fillStyle=i%2?'#ff7010':'#10a0d8';g.fillRect(14+i*9,y-6,9,30)}g.fillStyle='#f4f0e4';g.fillRect(13,y-12,38,9);g.fillStyle='#fff';g.fillRect(22,y-2,7,7);g.fillRect(35,y-2,7,7);g.fillStyle='#111';g.fillRect(25,y,3,4);g.fillRect(36,y,3,4);g.fillRect(21,y-5,9,2.5);g.fillRect(34,y-5,9,2.5)},
 cip:g=>{g.fillStyle='#7a1244';g.beginPath();g.ellipse(32,36,19,17,0,0,7);g.fill();g.fillStyle='#c86090';g.beginPath();g.ellipse(26,31,5,8,.5,0,7);g.fill();g.strokeStyle='#d8b060';g.lineWidth=4;g.beginPath();g.moveTo(32,20);g.lineTo(36,7);g.moveTo(32,20);g.lineTo(28,9);g.stroke()},
 san:g=>{g.save();g.translate(32,32);g.rotate(.6);g.fillStyle='#8a5020';g.beginPath();g.ellipse(0,0,13,26,0,0,7);g.fill();g.strokeStyle='#3a1c08';g.lineWidth=5;g.beginPath();g.moveTo(-12,-8);g.lineTo(12,-8);g.moveTo(-12,6);g.lineTo(12,6);g.stroke();g.restore()},
 tfi:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,44,28,14,0,0,7);g.fill();g.strokeStyle='#f0d070';g.lineWidth=5;for(let i=0;i<6;i++){g.beginPath();g.moveTo(14+i*5,46-(i%3)*3);g.quadraticCurveTo(24+i*5,28+(i%2)*6,30+i*4,44);g.stroke()}g.fillStyle='#b81808';for(const [x,y]of[[26,38],[36,36],[31,43],[42,42]]){g.beginPath();g.arc(x,y,3.5,0,7);g.fill()}},
 tgr:g=>{g.fillStyle='#d8ecf4';g.beginPath();g.moveTo(18,20);g.lineTo(46,20);g.lineTo(39,54);g.lineTo(25,54);g.fill();g.fillStyle='#e83868';g.beginPath();g.moveTo(21,26);g.lineTo(43,26);g.lineTo(38,52);g.lineTo(26,52);g.fill();g.fillStyle='#f8a0b8';g.beginPath();g.ellipse(32,22,13,7,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(37,4,4,22)},
 tnd:g=>{g.fillStyle='#c88430';g.beginPath();g.ellipse(32,42,28,15,0,0,7);g.fill();g.fillStyle='#f0d8a0';g.beginPath();g.ellipse(32,38,24,10,0,0,7);g.fill();g.fillStyle='#c8200c';g.beginPath();g.ellipse(30,37,17,7,0,0,7);g.fill();g.strokeStyle='#8a1450';g.lineWidth=3;g.beginPath();g.arc(36,36,8,0,4);g.stroke()},
 cas:g=>{g.fillStyle='#a8703a';g.fillRect(10,32,44,26);g.fillStyle='#6a4420';g.fillRect(10,42,44,3);for(let i=0;i<7;i++){g.fillStyle='#8a1450';g.beginPath();g.arc(15+i*6,30-(i%2)*5,6,0,7);g.fill()}txt(g,'IGP',32,51,9,'#fff','900')}});
Object.assign(SP,{tps:mk('tps',2),tpv:mk('tpv',2),tpb:mk('tpb',2),tpc:mk('tpc',2),tpm:mk('tpm',2),cip:mk('cip'),san:mk('san'),tfi:mk('tfi'),tgr:mk('tgr'),tnd:mk('tnd'),cas:mk('cas')});
// three keep their distance and throw ('i'), the SUV comes at you ('m'), the air bed swoops ('c')
Object.assign(BEH,{tps:'i',tpv:'i',tpb:'i',tpc:'m',tpm:'c'});
Object.assign(ST,{tps:{hp:3,sp:1.8,dmg:7,z:0,hs:1.04,ws:.66},tpv:{hp:4,sp:1.5,dmg:7,z:0,hs:1.02,ws:.68},tpb:{hp:4,sp:1.4,dmg:8,z:0,hs:1.04,ws:.7},tpc:{hp:4,sp:2.3,dmg:9,z:0,hs:.78,ws:1},tpm:{hp:2,sp:2.2,dmg:6,z:1.3,hs:.45,ws:.8}});
Object.assign(COLS,{tps:[0xff2850e0,0xfff0f4f4,0xff40d0f0,0xff305070],tpv:[0xff50148a,0xff346a2a,0xffc4e4ee,0xff60b0d8],tpb:[0xff4870c0,0xffb03a0a,0xff10c0f0,0xfff0f4f4],tpc:[0xff1c1614,0xffb08a5a,0xff1818d8,0xffffffff],tpm:[0xffd8a010,0xff1070ff,0xfff0f4f4],
  cip:[0xff50148a,0xff9060c8,0xff60b0d8],san:[0xff20508a,0xff081c3a]});
CITIES.tp={id:'tp',name:'Tropea',ht:{w:3,C:3.8,M:2.6,X:2.6,R:2.4,r:.9,P:.45},wh:{a:3,b:3,c:3,d:3,w:3,C:3.8,M:2.6,X:2.6,R:2.4,r:.9,P:.45},full:'CMXRrP',noShop:'wCMXRrP',colCol:0xd8c498,day:true,fog:[200,230,244],fogD:36,sunA:1.9,sunE:.8,
  fogC:0xcce8f4,fogN:15,fogF:52,bgC:0x7abcf0,sunI:2.5,hemiI:1.5,expo:.9,wet:0,lay:'tp',det:tpDet,balconi:1,noBalu:true,covSun:()=>.3,facades:'abcd',hazard:'camiuzzu',ammoN:25,drop:.45,w:56,h:62,tr:14,
  bassi:[[29,18,40,19]],     // the parapet of the balcony: you see the sea over it
  // the ground climbs from the beach: the town stands above it to the south, the sanctuary above it to the north
  rilievo:{verso:[0,1],da:10,a:20,alto:3,fianco:{verso:[0,-1],da:-9,a:-3},case:{fianchi:{a:0xecd08a,b:0xe8b878,c:0xf0e0b8,d:0xd89a70,w:0xc8a46c,R:0xb89060,r:0xb89060},zoccolo:{muro:0xa88a64}}},
  build(){const {m,set,rect,street}=pen();
    rect(0,0,55,17,'W');                                                                         // the Tyrrhenian
    rect(6,10,52,17,'=');rect(12,8,33,9,'=');                                                   // the beach
    // ---- the rock of the Island: the stairs cut into it, the terrace, the sanctuary
    rect(18,1,31,8,'r');rect(21,0,27,2,'M');rect(21,3,27,5,'q');rect(23,6,24,9,'q');set(24,2,'X');
    // ---- the cliff, the stairs down to the beach and the balcony at the end of the Corso
    rect(0,18,55,21,'R');rect(0,9,5,17,'R');rect(51,9,55,17,'R');                                                 // the cliff and the headland
    rect(29,18,40,18,'P');rect(30,19,39,22,'q');rect(14,12,15,23,'q');rect(12,23,19,29,'q');   // the stairs, the square of Porta Vaticana
    street([[34,22],[34,58]],2);                                                                // Corso Vittorio Emanuele
    street([[19,27],[28,29],[34,32]]);street([[19,35],[34,35]]);                                // via Pietro Vianeo, via Indipendenza
    street([[16,29],[20,40],[27,50],[33,53]],2);                                                // via Umberto I
    street([[27,27],[27,46]]);street([[21,35],[21,41]]);street([[22,46],[34,46]]);
    rect(31,34,38,38,'q');                                                                      // Piazza Ercole
    street([[38,23],[50,23]]);street([[35,29],[46,29]]);street([[41,23],[41,40]]);              // via Lauro and the lanes east
    rect(46,26,51,31,'q');street([[49,31],[49,38]]);                                            // Largo Galluppi
    street([[35,40],[47,40]],2);rect(42,38,50,43,'q');rect(43,44,49,49,'C');                    // via Roma, Largo Duomo, the cathedral
    street([[50,43],[50,51],[35,51]]);
    rect(29,53,40,58,'q');                                                                      // Piazza Vittorio Veneto
    return skin(m,2719,'a','b','c','d')},
  signs:[[33,42,['CORSO','VITT. EMANUELE']],[30,36,['PIAZZA ERCOLE']],[45,37,['LARGO DUOMO']],[45,31,['LARGO GALLUPPI']],[28,23,['AFFACCIO','SUL MARE']],[11,25,['PORTA VATICANA']],[41,52,['PIAZZA V. VENETO']],[26,30,['VIA VIANEO']]],
  graf:[[33,26,['LA CIPOLLA','È DOLCE']],[36,32,['AGOSTO','TUTTO L’ANNO']],[23,34,['NDUJA O','NIENTE']],[40,36,['PARCHEGGIO','PIENO']],[28,44,['A MILANO','NON C’È']],[48,35,['OCCUPATO','DALLE 6']],[18,37,['DOMANI,','CON CALMA']],[35,48,['AFFITTASI','CON VISTA']],[22,44,['MARE','CHIUSO']]],
  tex(){stato.seed=233;const F=b=>[tpFacade(b,'cipolle'),tpFacade(b,'gelati'),tpFacade(b,'portone'),tpFacade(b,'nduja'),tpFacade(b,'chiuso'),tpFacade(b,'portone')],[A,B,C,D]=TPCOL;
    return{WT:{a:F(A),b:F(B),c:F(C),d:F(D),w:[tpFacade(C,'portone')],C:[duomo(false),duomo(true),duomo(false),duomo(false)],M:[santuario()],X:[santuario(false),santuario(true)],R:[rupe('#bc9464',3),rupe('#c8a474',2),rupe('#b08858',5)],r:[rupe('#c4a070',6),rupe('#b89868',9)],P:[basso()]},
      ARCH:[tpFacade(A,'portone'),tpFacade(B,'portone'),tpFacade(C,'portone')],SHOPS:['cipolle','gelati','nduja','portone'].map(k=>texOf(64,64,g=>{const c=tpFacade(D,k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[tpFacade(B,'portone')],
      plaque:l=>texOf(64,128,g=>{const t=tpFacade(C,'portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4ecd8';g.fillRect(4,69,56,l[1]?19:12);g.strokeStyle='#7a1244';g.strokeRect(5.5,70.5,53,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?75+i*7.5:75,s.length>9?4.6:5.6,'#3a1a14','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=tpFacade(B,'portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4ecd8';g.fillRect(0,67,64,57);speck(g,0,67,64,57,400,['#0002','#fff3']);g.save();g.translate(32,94);g.rotate(-.07);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11,y=(i-(l.length-1)/2)*13;txt(g,s,0,y,z,'#111','900');txt(g,s,-.8,y-1,z,i?'#a81250':'#1a1a1a','900')});g.restore()})}},
  arch:()=>stato.ARCH[0],floors:[lastre('#b0a494','#776c5e',5),lastre('#c8bca8','#948870',3),lastre('#d8c8a8','#a89878',2),sabbia()],outFloor:0,vault:VAULT,sky:TPSKY,contorno:{},
  start:{x:34.5,y:56.5,a:-Math.PI/2},menu:{x:34.5,y:44,a:-Math.PI/2},exit:{x:24.5,y:2.5,label:'Santuario'},
  npcs:[],lights:[],shot:'cip',bolt:'san',hpS:'tfi',amS:'cas',icon:'tps',band:['#7a1244','#f4ecd8','#1668c8'],noCorpse:'',
  mus:{bpm:126,bass:[45,52,45,52,50,57,52,45],arp:[[69,72,76,81],[68,71,74,77],[69,72,76,81],[68,71,76,80],[74,77,81,86],[69,72,76,81],[68,71,76,80],[69,72,76,81]]},
  mini(mg,s){mg.fillStyle='#e8dcc0';mg.fillRect(21*s,0,7*s,3*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#7a1244';mg.fillRect(24*s-1,2*s-1,s+3,s+3)},
  legend:[['tps','Tedesco ustionato: sandali volanti'],['tpv','Venditore di "vere" cipolle'],['tpb','Bagnante delle sei: lettini'],['tpc','L’emigrato col SUV'],['tpm','Materassino volante'],['ga','Gabbiano']],
  kill:{tps:['Va a mettersi la crema, finalmente','Torna a casa color peperoncino','Si toglie i calzini e se ne pente'],tpv:['Le cipolle venivano da molto lontano','Banco chiuso per accertamenti','Ha pianto lui, per una volta'],tpb:['Ha perso il posto in prima fila','Ombrellone sequestrato','Il lettino torna libero'],tpc:['Il SUV torna a Milano in carro attrezzi','Parcheggiato. In divieto','Ripartirà il 31, come tutti'],tpm:['Sgonfiato','Deriva verso Stromboli','Bucato: non si ripara'],ga:['Il gabbiano digiuna','Niente più granita per lui','Offeso, va a Pizzo']},
  brag:['Beccati il lettino!','Prima c’ero io!','Cipolla vera, amico!','Qua il posto è mio!','A Milano questo non succede!','Ach, mein Sandal!'],
  steal:()=>'',
  col:{mdl:'treccia',sc:.8,lab:'Trecce',emo:'🧅',one:'Treccia',many:'trecce',pts:[[19,27],[34,20],[48,28],[46,41],[22,46],[14,15],[40,13]],
    got:n=>n?`Treccia di cipolle vere! Ne mancano ${n}`:'',lines:['Questa è di Tropea davvero!','Dolce come dicono!','Non mi fa piangere!','La porto a casa!','Profumo di vacanza!']},
  txt:{tag:'La perla del Tirreno, ad agosto',blurb:'Trova 7 trecce di cipolla e il santuario si aprirà.',
    go:'Jamu, andiamo!',coverS:'Al riparo',coverT:'Sotto i portici',ammo:'Cipolle',noAmmo:'Cipolle finite! Cerca una cassetta',ammoPick:'Cassetta di cipolle: +25',hpPick:'+30 salute',
    hpPickK:{h:'Fileja! +30 salute',f:'Granita! +30 salute',s:'Granita! +30 salute'},full:'Pane, ’nduja e cipolla: salute piena!',
    obj:n=>`Trova ancora ${n} trecce per aprire il santuario`,open:'Il santuario è aperto: sali sullo scoglio',opened:'Sette trecce! Santa Maria dell’Isola si apre',all:'Spiaggia libera: non era mai successo',
    winT:'Tropea è tua',win:(tm,k,t)=>`Sei salito a Santa Maria dell’Isola in ${tm}, con 7 trecce e ${k} nemici eliminati su ${t}. E senza piangere.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. Mettiti la crema e riprova.`}};
furnish(CITIES.tp,{seed:2719,props:{views:[[34.5,44,-1.57]]},
  coll:CITIES.tp.col.pts,
  foes:[['tps',8],['tpv',7],['tpb',7],['tpc',5],['tpm',5],['ga',4]],pick:[['h',5],['f',5],['s',2],['r',2],['a',22]],lamps:26,
  sgombro:(x,y)=>y<22,                                                                        // no street lamps on the beach
  obs(ob){
    ob('tpcannone',13.2,24.2,.4,.6,1.1);ob('tpbanco',31.5,34.5,.35,1,1);ob('tpbanco',44.3,38.5,.35,1,1);
    for(const [x,y]of[[8.5,11.5],[10.5,14.5],[8.5,16.5],[20.5,12.5],[23.5,15.5],[27.5,11.5],[31.5,14.5],[36.5,11.5],[43.5,15.5],[47.5,12.5],[50.5,16.5],[29.5,10.5],[34.5,12.5],[40.5,15.5],[18.5,15.5],[30.5,16.5]])ob('tpombrellone',x,y,.14,1.3,1.1);
    for(const [x,y]of[[37.5,34.5],[37.5,37.5],[50.3,27.3]])ob('tptavolo',x,y,.25,.7,.7);
    for(const [x,y]of[[30.3,53.4],[39.6,53.4],[18.4,11.3],[47.5,31.3]])ob('tppalma',x,y,.16,2.4,.8)}});
}

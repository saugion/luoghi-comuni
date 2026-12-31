import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, furnish} from '../piante/01-comune.js';
import {fBox, mulC, warm} from '../../motore/06-render-base.js';

// ================= Aosta: textures, sprites and the city =================
// Plan after the street map (ArcGIS World_Street_Map, 7.3095-7.3305 E, 45.7345-45.7415 N), turned so that the Roman
// streets run west-east, north up: the Arch of Augustus at the east end, Via Sant'Anselmo to the Porta Praetoria,
// the theatre behind it to the north, Sant'Orso north east, Piazza Chanoux, and the cathedral in the north west.
// The centre is flat.

// roofs of stone slabs (le lose), with snow resting on them, and wooden balconies here and there
function aoDet(D,RL,RF,x,y,dx,dy,h,l,eave){const w=warm(l),pietra=mulC([.62,.6,.56],w),losa=mulC([.3,.31,.34],w),neve=mulC([1.05,1.08,1.14],w),legno=mulC([.34,.19,.09],w);
  for(let k=1;k<Math.floor(h);k++){const yt=k+1;
    if((x*7+y*3+k)%6===0){fBox(D,x,y,dx,dy,.08,.92,yt-.66,yt-.61,0,.2,legno);for(let u=.1;u<.92;u+=.12)fBox(D,x,y,dx,dy,u,u+.04,yt-.61,yt-.4,.17,.19,legno);fBox(D,x,y,dx,dy,.08,.92,yt-.4,yt-.36,.15,.21,legno)}}
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.04,h+.04,0,.1,pietra);fBox(D,x,y,dx,dy,0,1,h+.04,h+.12,-.3,.16,losa);fBox(D,x,y,dx,dy,0,1,h+.12,h+.16,-.3,.08,neve)}}

// rough mountain stone
const sasso=(g,x0,y0,w,h,base)=>{g.fillStyle=hex(base,-38);g.fillRect(x0,y0,w,h);
  for(let y=y0,r=0;y<y0+h;y+=7,r++)for(let x=x0-(r%2)*6;x<x0+w;){const l=8+rnd()*10;g.fillStyle=hex(base,(rnd()*36-18)|0);g.beginPath();g.roundRect(Math.max(x0,x+.7),y+.7,Math.min(l-1.4,x0+w-x),5.6,2);g.fill();x+=l}
  speck(g,x0,y0,w,h,w*h/8,['#2a2a2a33','#ffffff33','#0002'])};
const arcata=(g,cx,y,r,giu,fill)=>{g.fillStyle=fill;g.beginPath();g.arc(cx,y,r,Math.PI,0);g.lineTo(cx+r,giu);g.lineTo(cx-r,giu);g.fill()};
const aoShut=['#3a5a3a','#6a2a22','#2a4a6a','#5a3a20'];
const intonaco=(g,x0,y0,w,h,base)=>{g.fillStyle=hex(base,0);g.fillRect(x0,y0,w,h);speck(g,x0,y0,w,h,w*h/9,['#0001','#fff2','#0002'])};

// the upper floor: two framed windows with painted shutters, red geraniums gone for the winter
function aoUpper(g,base,pietra){if(pietra)sasso(g,0,0,64,64,base);else intonaco(g,0,0,64,64,base);
  for(const x of[10,40]){g.fillStyle='#e8e4da';g.fillRect(x-3,13,20,31);g.fillStyle='#23262e';g.fillRect(x,16,14,25);g.fillStyle='#e8e4da';g.fillRect(x+6.4,16,1.2,25);g.fillRect(x,27,14,1.2);
    if(rnd()<.75){const c=pick2(aoShut);g.fillStyle=c;g.fillRect(x-8,15,6,27);g.fillRect(x+16,15,6,27);g.fillStyle='#0004';for(let y=18;y<40;y+=4){g.fillRect(x-8,y,6,1);g.fillRect(x+16,y,6,1)}}
    g.fillStyle='#f4f8ff';g.fillRect(x-3,42,20,3)}
  g.fillStyle=hex(base,pietra?20:-14);g.fillRect(0,0,64,3)}

function aoFacade(base,lower,pietra){const t=texOf(64,128,g=>{aoUpper(g,base,pietra);if(pietra)sasso(g,0,64,64,64,base);else intonaco(g,0,64,64,64,base);
  const porta=(fill,r=20)=>{arcata(g,32,92,r+4,128,'#a8a296');arcata(g,32,92,r,128,fill)};
  const bottega=(bg,title,fill)=>{porta('#1a140e',22);fill();g.fillStyle=bg;g.fillRect(6,65,52,10);txt(g,title,32,70.2,title.length>10?4.8:6,'#fff4d8','900')};
  if(lower==='fontina')bottega('#6a3a12','FONTINA D’ALPEGGIO',()=>{for(const [x,y,r]of[[22,110,10],[43,112,9],[32,97,8]]){g.fillStyle='#b8782c';g.beginPath();g.ellipse(x,y,r,r*.7,0,0,7);g.fill();g.fillStyle='#f0d070';g.beginPath();g.ellipse(x,y-2,r-1.5,r*.5,0,0,7);g.fill()}g.fillStyle='#6a4a2a';g.fillRect(14,119,36,3)});
  else if(lower==='legno')bottega('#4a2a10','SCULTURE IN LEGNO',()=>{g.fillStyle='#c88c48';for(const [x,h]of[[19,20],[32,27],[45,16]]){g.fillRect(x-4,124-h,8,h);g.beginPath();g.arc(x,121-h,5,0,7);g.fill()}g.fillStyle='#8a5a24';g.fillRect(12,124,40,3)});
  else if(lower==='osteria')bottega('#6a1a14','OSTERIA',()=>{g.fillStyle='#ffc870';g.fillRect(16,96,32,32);g.fillStyle='#5a2a10';g.fillRect(22,108,20,3);g.fillRect(31,111,2,17);g.fillStyle='#b8bcc4';g.beginPath();g.ellipse(32,104,9,4,0,0,7);g.fill()});
  else if(lower==='carburanti')bottega('#14406a','BUONI BENZINA',()=>{g.fillStyle='#e8ecf4';g.fillRect(17,94,30,34);g.fillStyle='#c81a20';g.fillRect(25,102,14,22);g.fillStyle='#222';g.fillRect(28,106,8,6);txt(g,'ZONA FRANCA',32,98,3.6,'#14406a','900')});
  else if(lower==='finestra'){porta(hex(base,-18),18);g.fillStyle='#ffd88a';g.fillRect(20,92,24,22);g.fillStyle='#5a3a20';g.fillRect(31,92,2,22);g.fillRect(20,102,24,1.6);g.fillStyle='#f4f8ff';g.fillRect(17,114,30,4)}
  else{porta(pick2(['#5a3418','#6a2c18','#3a4a2a']),18);g.fillStyle='#0004';for(let x=20;x<46;x+=6)g.fillRect(x,82,1,46);g.fillStyle='#1c140c';g.fillRect(31,88,2,40);g.fillStyle='#d8a830';g.fillRect(27,108,3,3)}
  g.fillStyle='#6a665e';g.fillRect(0,122,64,6)});t.lay='ao';return t}

// the town hall on Piazza Chanoux: a long neoclassical front, arches below, tall windows above
const aoMunicipio=k=>texOf(64,128,g=>{intonaco(g,0,0,64,128,'#e8d9a8');g.fillStyle='#f6f2e6';for(const y of[0,52,58])g.fillRect(0,y,64,4);g.fillRect(0,0,6,128);g.fillRect(58,0,6,128);
  arcata(g,32,22,9,46,'#f6f2e6');arcata(g,32,23,6,44,'#2a3240');arcata(g,32,92,23,128,'#f6f2e6');arcata(g,32,92,18,128,k?'#3a2414':'#5a4a34');
  if(k){g.fillStyle='#c81a20';g.fillRect(24,60,8,14);g.fillStyle='#14161a';g.fillRect(32,60,8,14);txt(g,'HÔTEL DE VILLE',32,80,4.8,'#2a2014','900')}});

// the flanks of the two churches, plain: their fronts are painted whole in 07-facciate.js
const aoDuomo=()=>texOf(64,128,g=>{intonaco(g,0,0,64,128,'#e6e4de');g.fillStyle='#f6f4ee';g.fillRect(0,0,64,8);g.fillRect(0,120,64,8);arcata(g,32,50,9,96,'#bab6ac');arcata(g,32,51,6,93,'#2a3240')});
const aoOrso=()=>texOf(64,128,g=>{intonaco(g,0,0,64,128,'#dcc08c');g.fillStyle='#9a3e22';g.fillRect(0,0,64,5);arcata(g,32,50,8,88,'#f0dcb0');arcata(g,32,51,5,85,'#2a2a30')});

// the cathedral door, behind the opening of the porch: it opens at the end
const aoPortone=aperta=>texOf(64,128,g=>{g.fillStyle=aperta?'#ffc860':'#4a2a14';g.fillRect(0,0,64,128);
  if(aperta){g.fillStyle='#fff0c0';g.fillRect(14,64,36,64);g.fillStyle='#4a2a14';g.fillRect(0,64,7,64);g.fillRect(57,64,7,64)}
  else{g.fillStyle='#22140a';g.fillRect(31,64,2,64);for(let y=70;y<128;y+=14){g.fillRect(3,y,26,2);g.fillRect(35,y,26,2)}g.fillStyle='#c8a850';for(const x of[26,38])g.fillRect(x-1,100,3,4)}});

// small grey cobbles with two smooth tracks of stone, and the slabs of the squares
const aoPav=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*26-13)|0);g.beginPath();g.roundRect(x*s+(y%2)*s/2+.5,y*s+.5,s-1,s-1,cells>5?3:1);g.fill()}speck(g,0,0,64,64,700,['#0002','#fff3'])});

const AOCOL=['#e2c9a0','#d8a890','#e8e0d0','#9c968a'];

// run once, in the order listed in main.js
export function avvia(){
const AOSKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2a6cc0');gr.addColorStop(.6,'#8fbce8');gr.addColorStop(1,'#e8f0f8');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<7;i++){const x=rnd()*w,y=8+rnd()*24;g.fillStyle='rgba(255,255,255,.55)';for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+k*9+rnd()*6,y+rnd()*5,9+rnd()*9,3+rnd()*4,0,0,7);g.fill()}}
  // the mountains all round: Grand Combin to the north, Becca di Nona and Emilius to the south, snow on their tops
  const catena=(passo,alto,colore,neve)=>{const punte=[];for(let x=0;x<=w;x+=passo)punte.push([x+rnd()*passo*.5-passo*.25,h-alto*(.45+rnd()*.55)]);
    punte[0]=[0,h-alto*.7];punte.push([w,h-alto*.7]);
    g.fillStyle=colore;g.beginPath();g.moveTo(0,h);for(let i=0;i<punte.length;i++){g.lineTo(...punte[i]);if(i+1<punte.length)g.lineTo((punte[i][0]+punte[i+1][0])/2,h-alto*.3)}g.lineTo(w,h);g.fill();
    if(neve)for(let i=1;i+1<punte.length;i++){const [x,y]=punte[i],k=(h-alto*.3-y)*.55,s=passo*.26;g.fillStyle='#f6faff';g.beginPath();g.moveTo(x,y);g.lineTo(x+s,y+k);g.lineTo(x+s*.35,y+k*.7);g.lineTo(x,y+k*1.05);g.lineTo(x-s*.4,y+k*.65);g.lineTo(x-s,y+k);g.fill()}};
  catena(92,h*.5,'#7a90b0',true);catena(64,h*.27,'#4a6478',true);catena(40,h*.11,'#33493e',false)});
Object.assign(DRAW,{
 ycr:(g,f)=>{g.fillStyle='#16161c';g.fillRect(25,42,6,18+(f?-3:0));g.fillRect(34,42,6,18+(f?0:-3));g.fillStyle='#1a5a3a';g.fillRect(21,22,22,22);g.fillStyle='#f8f4ec';g.fillRect(29,22,6,12);g.fillStyle='#c81a20';g.fillRect(27,22,10,4);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#1a1410';g.fillRect(24,6,16,5);g.fillStyle='#f8f4ec';for(let i=0;i<3;i++){g.save();g.translate(48,32);g.rotate(-.4+i*.4);g.fillRect(-4,-12,8,13);g.restore()}},
 ylz:(g,f)=>{g.fillStyle='#c81a20';g.fillRect(25,42,6,18+(f?-3:0));g.fillStyle='#1a5ac0';g.fillRect(34,42,6,18+(f?0:-3));g.fillStyle='#d8301a';g.fillRect(21,22,11,22);g.fillStyle='#e8b820';g.fillRect(32,22,11,22);g.fillStyle='#e8a888';g.beginPath();g.arc(32,16,7,0,7);g.fill();g.fillStyle='#222';g.fillRect(25,10,14,4);g.fillStyle='#e8b820';g.fillRect(24,3,16,7);for(const [x,c]of[[25,'#e83aa0'],[32,'#2fd27a'],[39,'#3ad2ff']]){g.fillStyle=c;g.beginPath();g.arc(x,3,3,0,7);g.fill()}g.fillStyle='#cfe8ff';g.fillRect(29,5,6,4)},
 yar:(g,f)=>{g.fillStyle='#4a3a2a';g.fillRect(25,42,6,18+(f?-3:0));g.fillRect(34,42,6,18+(f?0:-3));g.fillStyle='#8a1a1a';g.fillRect(21,22,22,22);g.fillStyle='#8a5a34';g.fillRect(25,30,14,16);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#e8e4da';g.beginPath();g.arc(32,20,6,0,Math.PI);g.fill();g.fillStyle='#2a2a2a';g.fillRect(24,5,16,6);g.fillStyle='#c88c48';g.fillRect(44,28,13,8);g.fillRect(48,24,7,5)},
 ysb:(g,f)=>{g.fillStyle='#8a5a30';g.beginPath();g.ellipse(30,38,18,11,0,0,7);g.fill();for(const x of[18,26,36,43])g.fillRect(x,44,4,14+((x+(f?4:0))%8?0:-3));g.beginPath();g.arc(46,26,9,0,7);g.fill();g.strokeStyle='#4a3a28';g.lineWidth=5;g.beginPath();g.moveTo(46,19);g.quadraticCurveTo(36,0,16,14);g.stroke();g.fillStyle='#111';g.fillRect(48,23,3,3);g.fillStyle='#e8e0d0';g.fillRect(50,30,6,4)},
 yga:(g,f)=>{g.fillStyle='#14141a';g.beginPath();g.ellipse(32,34,8,13,0,0,7);g.fill();for(const s of[-1,1]){g.beginPath();g.moveTo(32,28);g.lineTo(32+s*30,f?14:42);g.lineTo(32+s*20,f?28:36);g.lineTo(32+s*5,40);g.fill()}g.beginPath();g.arc(32,19,7,0,7);g.fill();g.fillStyle='#f0c020';g.fillRect(30,21,5,6);g.fillStyle='#fff';g.fillRect(28,16,3,3);g.fillRect(34,16,3,3)},
 ytg:g=>{g.fillStyle='#c8862c';g.beginPath();g.ellipse(32,32,18,12,.3,0,7);g.fill();g.strokeStyle='#8a5218';g.lineWidth=3;g.stroke();g.fillStyle='#8a5218';for(const [x,y]of[[25,28],[36,33],[30,38],[41,29]])g.fillRect(x,y,3,3)},
 yfc:g=>{g.fillStyle='#c81a20';g.beginPath();g.arc(32,32,15,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.setLineDash([7,8]);g.beginPath();g.arc(32,32,12,0,7);g.stroke();g.setLineDash([])},
 yzc:g=>{g.fillStyle='#c88c48';g.beginPath();g.moveTo(10,40);g.quadraticCurveTo(14,22,32,26);g.quadraticCurveTo(50,28,56,18);g.quadraticCurveTo(58,44,40,46);g.lineTo(12,46);g.fill();g.fillStyle='#5a3416';g.beginPath();g.ellipse(21,30,7,4,0,0,7);g.fill()},
 ypo:g=>{g.fillStyle='#8a4a22';g.beginPath();g.ellipse(32,42,26,13,0,0,7);g.fill();g.fillStyle='#f0b820';g.beginPath();g.ellipse(32,36,21,11,0,0,7);g.fill();g.fillStyle='#ffe488';g.fillRect(23,31,7,5);g.fillRect(35,36,8,4)},
 yzu:g=>{g.fillStyle='#8a4a22';g.beginPath();g.ellipse(32,44,27,13,0,0,7);g.fill();g.fillStyle='#e8c060';g.beginPath();g.ellipse(32,39,23,10,0,0,7);g.fill();g.fillStyle='#a86a20';for(const [x,y]of[[22,37],[32,42],[42,38],[30,35]])g.fillRect(x,y,7,4)},
 yce:g=>{g.fillStyle='#8a5a2a';g.beginPath();g.moveTo(12,34);g.lineTo(52,34);g.lineTo(46,58);g.lineTo(18,58);g.fill();g.strokeStyle='#5a3416';g.lineWidth=2;for(const y of[40,46,52]){g.beginPath();g.moveTo(15,y);g.lineTo(49,y);g.stroke()}g.fillStyle='#c8862c';for(const [x,y]of[[22,30],[34,26],[44,31],[28,22]]){g.beginPath();g.ellipse(x,y,10,6,.3,0,7);g.fill()}},
 ygl:g=>{g.fillStyle='#c88c48';g.beginPath();g.ellipse(32,38,13,15,0,0,7);g.fill();g.beginPath();g.arc(32,19,9,0,7);g.fill();g.fillStyle='#8a3a14';g.fillRect(27,5,10,8);g.fillRect(14,28,8,16);g.fillStyle='#111';g.fillRect(27,17,3,3);g.fillRect(35,17,3,3);g.fillStyle='#8a5a24';g.fillRect(22,54,20,5)}});
Object.assign(SP,{ycr:mk('ycr',2),ylz:mk('ylz',2),yar:mk('yar',2),ysb:mk('ysb',2),yga:mk('yga',2),ytg:mk('ytg'),yfc:mk('yfc'),yzc:mk('yzc'),ypo:mk('ypo'),yzu:mk('yzu'),yce:mk('yce'),ygl:mk('ygl')});
// the croupier and the woodcarver keep their distance and throw ('i'), the landzetta comes at you, the ibex lowers
// its head and charges ('k'), the chough dives ('c')
Object.assign(BEH,{ycr:'i',ylz:'m',yar:'i',ysb:'k',yga:'c'});
Object.assign(ST,{ycr:{hp:3,sp:1.7,dmg:7,z:0,hs:1.04,ws:.66},ylz:{hp:4,sp:2.2,dmg:8,z:0,hs:1.1,ws:.68},yar:{hp:4,sp:1.4,dmg:8,z:0,hs:1.02,ws:.68},ysb:{hp:5,sp:1.7,dmg:12,z:0,hs:.95,ws:.95},yga:{hp:2,sp:2.3,dmg:6,z:1.3,hs:.52,ws:.65}});
Object.assign(COLS,{ycr:[0xff3a5a1a,0xfff4f8fa,0xff2020c8,0xff101010],ylz:[0xff1a30d8,0xff20b8e8,0xffc05a1a,0xfff4f8fa],yar:[0xff1a1a8a,0xff34588a,0xff488cc8,0xffd8e0e8],
  ysb:[0xff30588a,0xff1a2a4a,0xffd0d8e0,0xff283a48],yga:[0xff141418,0xff2a2a30,0xff20c0f0,0xff404048],ytg:[0xff2c86c8,0xff1852a0,0xff70b8e8],yfc:[0xff2018c8,0xfff4f8fa,0xff181818]});
CITIES.ao={id:'ao',name:'Aosta',ht:{w:3,C:3.4,N:4.2,S:3.6,X:4.2},balconi:1,wh:{a:2,b:2,c:2,d:2,w:3,C:3.4,N:4.2,S:3.6,X:4.2},full:'wCNSX',noShop:'wCNSX',colCol:0xb8b2a6,day:true,fog:[214,228,244],fogD:38,sunA:2.1,
  fogC:0xd4e2f0,fogN:15,fogF:52,bgC:0x8fbce8,sunI:2.3,sunE:.8,sunC:0xfff0dc,hemiI:1.55,expo:.88,wet:0,lay:'ao',det:aoDet,noBalu:true,covSun:()=>.3,facades:'abcd',ammoN:25,drop:.45,w:62,h:42,tr:14,
  build(){const {m,set,rect,street}=pen();
    // ---- the square of the Arch of Augustus, and Via Sant'Anselmo going west
    rect(44,19,59,34,'q');rect(38,26,43,27);
    // ---- the Porta Praetoria: the court between its two walls
    rect(31,22,37,31,'q');
    // ---- Via Porta Pretoria, and the Roman theatre behind the gate, to the north
    rect(23,26,30,27);rect(29,21,30,25);
    rect(24,18,38,21,'q');rect(24,16,25,17,'q');rect(37,16,38,17,'q');rect(24,9,38,15,'q');
    // ---- Sant'Orso, north east
    rect(43,15,44,25);rect(39,8,49,14,'q');
    // ---- Piazza Chanoux, Via Xavier de Maistre, Via De Sales and the square before the cathedral
    rect(9,17,21,25,'q');rect(22,12,23,27);rect(21,26,21,27);rect(8,12,21,13);rect(2,3,8,13,'q');
    // ---- Via Aubert and Via Croce di Città
    rect(2,26,8,27);rect(3,14,4,25);rect(9,23,9,27,'q');
    // ---- the southern lanes, down to Via Festaz
    rect(4,36,55,37);for(const [x,y]of[[4,28],[15,26],[34,32],[44,28],[54,32]])rect(x,y,x+1,35);
    // ---- the park round the Arch, the Roman walls before the theatre, the pits of the Porta Praetoria
    rect(46,15,59,18,'Z');rect(60,19,60,34,'Z');
    for(const [x,y,x1]of[[25,19,26],[33,19,34],[36,20,37]])rect(x,y,x1,y,'Z');
    for(const y of[22,30])rect(32,y,36,y+1,'Z');
    // ---- the monuments
    for(const [y0,y1]of[[23,25],[28,30]])rect(52,y0,53,y1,'Z');                                      // the Arch of Augustus
    for(const x of[31,37])for(const [y0,y1]of[[22,23],[25,25],[28,28],[30,31]])rect(x,y0,x,y1,'Z');   // the Porta Praetoria: three ways through each wall
    rect(26,16,36,17,'Z');                                                                          // the front of the theatre
    rect(10,15,20,16,'C');                                                                          // the town hall
    rect(9,3,18,10,'N');set(9,6,'X');                                                               // the cathedral, door to the west
    rect(40,3,47,7,'S');                                                                            // Sant'Orso
    rect(39,10,40,11,'Z');                                                                          // its bell tower
    return skin(m,2077,'a','b','c','d')},
  extraTex(ct){const metti=(x,y,t)=>ct.set(y*stato.MW+x,t);
    metti(15,16,aoMunicipio(1))},
  signs:[[55,27,['ARCO DI','AUGUSTO']],[43,26,['VIA','SANT’ANSELMO']],[34,27,['PORTA','PRAETORIA']],[31,19,['TEATRO ROMANO']],[15,20,['PIAZZA','CHANOUX']],[5,9,['CATTEDRALE']],[44,12,['SANT’ORSO']],[5,27,['VIA AUBERT']],[27,27,['RUE PORTE','PRÉTORIENNE']]],
  graf:[[24,36,['BONJOUR','ANCHE','A TE']],[12,36,['FONTINA','LIBERA']],[46,36,['BUONI','BENZINA','O MORTE']],[7,31,['PIOVE?','NO, NEVICA']],[30,36,['VIVA LA','POLENTA']],[50,36,['AFFITTASI','BAITA','6 MQ']],[18,36,['SIAMO','BILINGUI','NOUS AUSSI']],[40,36,['W LA','FOIRE']]],
  tex(){stato.seed=277;const F=(b,p)=>['portone','finestra','portone','fontina','legno','osteria','carburanti','finestra'].map(k=>aoFacade(b,k,p)),[A,B,C,D]=AOCOL;
    return{WT:{a:F(A),b:F(B),c:F(C),d:F(D,true),w:[texOf(64,128,g=>sasso(g,0,0,64,128,'#8e836e'))],C:[aoMunicipio(0)],N:[aoDuomo()],S:[aoOrso()],X:[aoPortone(false),aoPortone(true)]},
      ARCH:[aoFacade(A,'portone'),aoFacade(B,'portone'),aoFacade(C,'portone')],SHOPS:['fontina','legno','osteria','carburanti'].map(k=>texOf(64,64,g=>{const c=aoFacade(C,k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[aoFacade(B,'portone')],
      plaque:l=>texOf(64,128,g=>{const t=aoFacade(A,'finestra');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4f0e4';g.fillRect(4,67,56,l[1]?19:12);g.strokeStyle='#6a1a14';g.strokeRect(5.5,68.5,53,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?73+i*7.5:73,s.length>9?4.6:5.6,'#3a1410','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=aoFacade(D,'portone',true);g.drawImage(t.c,0,0,64,128);sasso(g,0,66,64,58,D);g.save();g.translate(32,95);g.rotate(-.07);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11,y=(i-(l.length-1)/2)*13;txt(g,s,.8,y+1,z,'#f4f0e8','900');txt(g,s,0,y,z,i?'#a8201a':'#14181e','900')});g.restore()})}},
  arch:()=>stato.ARCH[0],floors:[aoPav('#9a968c','#4e4a44',8),aoPav('#b8b2a4','#6a665c',3),aoPav('#8c8880','#46423c',6),aoPav('#9a968c','#4e4a44',8)],outFloor:0,vault:VAULT,sky:AOSKY,contorno:{},
  start:{x:57.5,y:27,a:Math.PI},menu:{x:58.2,y:26.4,a:Math.PI},exit:{x:9.5,y:6.5,label:'Cattedrale'},
  npcs:[],lights:[],shot:'ytg',bolt:'yfc',hpS:'ypo',amS:'yce',icon:'ylz',band:['#c81a20','#f6f2e6','#14161a'],noCorpse:'',
  boarHit:['Incornato dallo stambecco!','Lo stambecco non si sposta: ti sposta','Gran Paradiso, gran cornata'],
  mus:{bpm:108,bass:[43,50,43,50,48,55,43,50],arp:[[67,71,74,79],[67,71,74,79],[69,72,76,81],[69,72,76,81],[72,76,79,84],[74,78,81,86],[67,71,74,79],[67,71,74,79]]},
  mini(mg,s){mg.fillStyle='#d8d4cc';mg.fillRect(9*s,3*s,10*s,8*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#c81a20';mg.fillRect(9*s-1,6*s-1,s+3,s+3)},
  legend:[['ycr','Il croupier di Saint-Vincent'],['ylz','La landzetta del carnevale'],['yar','L’artigiano di Sant’Orso'],['ysb','Lo stambecco'],['yga','Il gracchio alpino']],
  kill:{ycr:['Il banco ha perso','Rien ne va plus','Torna al tavolo senza fiches'],ylz:['Ha finito il carnevale in anticipo','Gli specchietti non l’hanno protetta','Via a togliersi il costume'],yar:['Ripone la sgorbia','Bottega chiusa fino a gennaio','Senza zoccoli torna scalzo'],ysb:['Lo stambecco torna in quota','Il parco lo reclama','Si offende e risale'],yga:['Il gracchio torna sui picchi','Penne sulla neve','Voleva solo le briciole']},
  brag:['Questa è per la Valle!','Merci e arrivederci!','Meglio di una grolla!','Al volo, come una tegola!','Toma e porta a casa!','Sant’Orso, che mira!'],
  steal:()=>'',
  col:{mdl:'galletto',sc:1,lab:'Galletti',emo:'🐓',one:'Galletto',many:'galletti',pts:[[57,23],[41,9],[25,10],[11,19],[3,4],[5,36],[46,36]],
    got:n=>n?`Galletto! Ne mancano ${n}`:'',lines:['Legno vero, non plastica','Questo viene dalla Fiera','Un galletto per la nonna','Intagliato a mano!','Porta fortuna, dicono']},
  txt:{tag:'La Roma delle Alpi',blurb:'Trova 7 galletti di legno e la Cattedrale si aprirà.',
    go:'Allez!',coverS:'Al riparo',coverT:'Sotto gli archi',ammo:'Tegole',noAmmo:'Tegole finite! Cerca una cesta',ammoPick:'Cesta di tegole: +25',hpPick:'+30 salute',
    hpPickK:{h:'Polenta concia! +30 salute',f:'Polenta concia! +30 salute',s:'Polenta concia! +30 salute'},full:'Zuppa alla valpellinentze: salute piena!',
    obj:n=>`Trova ancora ${n} galletti per aprire la Cattedrale`,open:'La Cattedrale è aperta: entra',opened:'Sette galletti! La Cattedrale si apre',all:'Aosta è libera: restano solo le montagne',
    winT:'Très bien!',win:(tm,k,t)=>`Sei arrivato in Cattedrale in ${tm}, con 7 galletti e ${k} nemici eliminati su ${t}. Ora polenta.`,
    lose:(tm,k,t)=>`Fuori pista dopo ${tm}, con ${k} nemici eliminati su ${t}. Ci vuole una fonduta.`}};
furnish(CITIES.ao,{seed:2077,props:{views:[[58.2,26.4,Math.PI]]},
  coll:[[57,23],[41,9],[25,10],[11,19],[3,4],[5,36],[46,36]],
  foes:[['ycr',8],['ylz',8],['yar',7],['ysb',5],['yga',7]],pick:[['h',5],['f',4],['s',3],['r',2],['a',22]],lamps:26,
  sgombro:(x,y)=>(x<9&&y<14)||(x>50&&y>21&&y<32)||(x>30&&x<39&&y>21&&y<32),   // no lamps in front of the door, under the arch or in the gate
  obs(ob){
    ob('aotiglio',40.8,12.8,.3,3,2.2);
    for(const [x,y]of[[10.6,18.6],[19.4,18.6]])ob('aofontana',x,y,.55,1.6,1.3);
    for(const [x,y,g]of[[27,12,0],[33.5,11,1],[29,13.6,2],[35.8,13.4,0]])ob(['aorudere','aorudere2','aorudere'][g],x,y,.35,.55,.9);
    ob('aomucca',50.6,30.4,.4,1,1.3);
    for(const [x,y]of[[12,24.4],[18,24.4]])ob('aotavolo',x,y,.25,.7,.7)}});
}

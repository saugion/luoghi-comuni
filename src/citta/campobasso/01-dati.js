import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, furnish} from '../piante/01-comune.js';
import {fBox, mulC, warm} from '../../motore/06-render-base.js';

let CBSKY;
// ================= Campobasso: textures, sprites and the city =================
// Plan after the street map (ArcGIS World_Street_Map, 14.656-14.669 E, 41.557-41.566 N), north up, simplified:
// Castello Monforte on the hill at the top, the borgo antico climbing to it, the straight streets of the lower town.
const cbShut=['#5a3a22','#3a5a4a','#6a2a1a'];

// stone sills, little iron balconies and a tiled eave
function cbDet(D,RL,RF,x,y,dx,dy,h,l,eave){const w=warm(l),st=mulC([.94,.9,.8],w),iron=mulC([.16,.15,.16],w),tile=mulC([.66,.3,.18],w);
  for(let k=1;k<Math.floor(h);k++){const yt=k+1;for(const wx of[10,41]){const a=wx/64,b=(wx+13)/64,bot=yt-29/64;
      fBox(D,x,y,dx,dy,a-.05,b+.05,bot-.03,bot,0,.06,st);
      if((x*5+y*11+k+wx)%4===0){fBox(D,x,y,dx,dy,a-.07,b+.07,bot-.06,bot-.03,0,.13,st);fBox(D,x,y,dx,dy,a-.07,b+.07,bot+.11,bot+.125,.12,.13,iron);
        for(let i=0;i<5;i++){const u=a-.065+i*(b-a+.12)/4;fBox(D,x,y,dx,dy,u,u+.01,bot-.03,bot+.12,.122,.13,iron)}}}}
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.07,h+.01,0,.15,tile);for(let i=0;i<6;i++)fBox(D,x,y,dx,dy,i/6+.02,i/6+.14,h-.1,h-.06,0,.17,tile)}}

function cbUpper(g,base){g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,1100,['#0002','#fff2','#0001','#7a5a3a20']);
  g.fillStyle='#e8dcc0';g.fillRect(0,0,64,4);g.fillStyle='#0003';g.fillRect(0,4,64,1.5);
  for(const y of[10,40]){const sc=pick2(cbShut);for(const x of[10,41]){g.fillStyle='#e4d8bc';g.fillRect(x-2.5,y-3,18,24);g.fillStyle='#8a7a60';g.fillRect(x-2.5,y-3,18,1.2);
      const shut=rnd()<.35;g.fillStyle=shut?sc:'#202830';g.fillRect(x,y,13,19);
      if(shut){g.fillStyle='#0004';for(let i=y+1;i<y+19;i+=2)g.fillRect(x,i,13,.7);g.fillRect(x+6,y,.8,19)}else{g.fillStyle='#90aec4';g.fillRect(x+1,y+1,5,6);g.fillStyle=sc;g.fillRect(x+6,y,1,19)}
      if(rnd()<.18){g.fillStyle='#b8602a';g.fillRect(x+3,y+15,6,4);g.fillStyle='#c81a20';g.fillRect(x+2,y+12,8,3)}}}}

function cbFacade(base,lower){const t=texOf(64,128,g=>{cbUpper(g,base);
  // the stone ground floor
  g.fillStyle='#b4a890';g.fillRect(0,64,64,64);for(let y=66;y<128;y+=9)for(let x=((y/9)%2|0)*-8;x<64;x+=16){g.fillStyle=hex('#b4a890',(rnd()*24-12)|0);g.fillRect(x+.5,y+.5,15,8)}g.fillStyle='#e8dcc0';g.fillRect(0,64,64,3);
  const shop=(bg,title,fg,fill)=>{g.fillStyle='#e8dcc0';g.fillRect(7,73,50,55);g.fillStyle='#1a120c';g.fillRect(10,82,44,46);fill();g.fillStyle=bg;g.fillRect(6,70,52,9);txt(g,title,32,74.8,title.length>11?4.4:5.4,fg,'900')};
  if(lower==='cacio')shop('#7a4a14','CASEIFICIO','#fff4d0',()=>{g.fillStyle='#f0e4c0';g.fillRect(12,84,40,44);for(let i=0;i<8;i++){const x=17+(i%4)*10,y=94+(i/4|0)*18;g.strokeStyle='#8a6a3a';g.beginPath();g.moveTo(x,84);g.lineTo(x,y);g.stroke();g.fillStyle='#e8c060';g.beginPath();g.ellipse(x,y+4,4,6,0,0,7);g.arc(x,y-2,2,0,7);g.fill()}});
  else if(lower==='pasta')shop('#8a1a14','PASTA FRESCA','#fff',()=>{g.fillStyle='#f4ead0';g.fillRect(12,84,40,44);g.fillStyle='#e8c870';for(let i=0;i<60;i++)g.fillRect(14+rnd()*34,96+rnd()*28,5,2)});
  else if(lower==='coltelli')shop('#2a3a5a','COLTELLERIA','#fff',()=>{g.fillStyle='#d8d0c0';g.fillRect(12,84,40,44);for(let i=0;i<6;i++){g.fillStyle='#b8c0c8';g.fillRect(15+i*6.4,88,2.4,22);g.fillStyle='#4a2a14';g.fillRect(14.5+i*6.4,110,3.4,12)}});
  else if(lower==='bar')shop('#1a5a3a','BAR IL MOLISE','#ffd23a',()=>{const gr=g.createLinearGradient(0,82,0,128);gr.addColorStop(0,'#ffe0a0');gr.addColorStop(1,'#a8682a');g.fillStyle=gr;g.fillRect(12,84,40,44);g.fillStyle='#4a2a14';g.fillRect(12,108,40,20)});
  else if(lower==='chiuso'){g.fillStyle='#5a5e62';g.fillRect(10,80,44,48);g.fillStyle='#4a4e52';for(let y=82;y<128;y+=4)g.fillRect(10,y,44,1.4);g.fillStyle='#fff';g.fillRect(17,92,30,16);txt(g,'TORNO',32,97,5,'#111','900');txt(g,'SUBITO',32,103,5,'#111','900')}
  else{g.fillStyle='#e8dcc0';g.fillRect(16,82,32,46);g.beginPath();g.arc(32,90,16,Math.PI,0);g.fill();g.fillStyle='#5a3a20';g.fillRect(20,90,24,38);g.beginPath();g.arc(32,90,12,Math.PI,0);g.fill();g.fillStyle='#2a1a0c';g.fillRect(31,80,2,48)}
  g.fillStyle='#6a6050';g.fillRect(0,124,64,4)});t.lay='cb';return t}

function cbArch(base){const t=texOf(64,128,g=>{cbUpper(g,base);g.clearRect(0,64,64,64);g.fillStyle='#c4b8a0';g.fillRect(0,64,64,64);g.fillStyle='#e8dcc0';g.fillRect(0,64,64,4);
  g.globalCompositeOperation='destination-out';g.beginPath();g.arc(32,94,23,Math.PI,0);g.lineTo(55,128);g.lineTo(9,128);g.fill();g.globalCompositeOperation='source-over'});t.lay='cb';return t}

const cbStone=(tone,extra)=>texOf(64,128,g=>{g.fillStyle=hex(tone,-30);g.fillRect(0,0,64,128);for(let y=0;y<128;y+=8)for(let x=((y/8)%2)*-8;x<64;x+=16){g.fillStyle=hex(tone,(rnd()*26-13)|0);g.fillRect(x+.6,y+.6,14.8,6.8)}speck(g,0,0,64,128,900,['#0002','#fff2']);if(extra)extra(g)});

const cbDoor=open=>cbStone('#b8ac94',g=>{g.fillStyle='#e0d4b8';g.fillRect(8,56,48,72);g.beginPath();g.arc(32,62,24,Math.PI,0);g.fill();
  g.fillStyle=open?'#ffc060':'#3a2410';g.fillRect(13,68,38,60);g.beginPath();g.arc(32,68,19,Math.PI,0);g.fill();
  if(open){g.fillStyle='#fff0c0';g.fillRect(24,72,16,56);g.fillStyle='#3a2410';g.fillRect(13,68,7,60);g.fillRect(44,68,7,60)}else{g.fillStyle='#1a1008';for(let x=14;x<52;x+=6)g.fillRect(x,52,1,76);g.fillStyle='#8a8a90';for(let y=74;y<124;y+=10)for(let x=17;x<48;x+=8)g.fillRect(x,y,2,2)}
  txt(g,'CASTELLO MONFORTE',32,30,5,'#2a1a10','900')});

const cbFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*24-12)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff3'])});

// run once, in the order listed in main.js
export function avvia(){
CBSKY=texOf(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a74bc');gr.addColorStop(.55,'#86b2dc');gr.addColorStop(.9,'#dce8ee');gr.addColorStop(1,'#e8e8dc');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<14;i++){g.fillStyle=`rgba(255,255,255,${.25+rnd()*.3})`;g.beginPath();g.ellipse(rnd()*w,14+rnd()*34,30+rnd()*60,5+rnd()*7,0,0,7);g.fill()}
  // the mountains all round, the Matese still with some snow
  const hz=h-6;for(const [col,amp,base]of[['#8a9ab4',30,18],['#6a8a72',18,8],['#56764a',9,2]]){g.fillStyle=col;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=16)g.lineTo(x,hz-base-Math.abs(Math.sin(x*.009+amp))*amp-rnd()*3);g.lineTo(w,h);g.fill()}});
Object.assign(DRAW,{
 zm:(g,f)=>{g.fillStyle='#4a3420';g.fillRect(23,44,8,16+(f?-3:0));g.fillRect(34,44,8,16+(f?0:-3));g.fillStyle='#ece4d0';g.fillRect(20,22,24,26);g.fillStyle='#4a2a14';g.fillRect(16,22,6,30);g.fillStyle='#d8906a';g.beginPath();g.arc(32,15,7,0,7);g.fill();g.fillStyle='#241810';g.fillRect(20,8,24,3);g.beginPath();g.moveTo(25,9);g.lineTo(32,0);g.lineTo(39,9);g.fill();g.fillStyle='#e0d0a8';g.beginPath();g.ellipse(40,36,11,10,0,0,7);g.fill();g.strokeStyle='#7a4a1a';g.lineWidth=3;g.beginPath();g.moveTo(42,28);g.lineTo(52,f?6:9);g.moveTo(40,44);g.lineTo(44,58);g.stroke()},
 nn:(g,f)=>{g.fillStyle='#141418';g.beginPath();g.moveTo(22,24);g.lineTo(42,24);g.lineTo(48,58);g.lineTo(16,58);g.fill();g.fillStyle='#ece8e0';g.fillRect(25,34,14,22);g.fillStyle='#d8a080';g.beginPath();g.arc(32,18,8,0,7);g.fill();g.fillStyle='#d8d4d0';g.beginPath();g.arc(32,15,9,Math.PI,0);g.fill();g.beginPath();g.arc(32,6,4,0,7);g.fill();g.fillStyle='#c8642a';g.fillRect(40,34,16,11);g.fillStyle='#f0d070';g.fillRect(42,31,12,4);g.strokeStyle='#c8904a';g.lineWidth=3;g.beginPath();g.moveTo(18,36);g.lineTo(f?6:10,16);g.stroke()},
 sm:(g,f)=>{g.fillStyle='#c89878';g.fillRect(24,44,7,16+(f?-3:0));g.fillRect(34,44,7,16+(f?0:-3));g.fillStyle='#1a8cb8';g.fillRect(21,22,22,24);g.fillStyle='#eaa080';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#e8cc80';g.fillRect(19,8,26,3);g.fillRect(25,3,14,6);g.fillStyle='#f4f0dc';g.fillRect(14,28,36,20);g.strokeStyle='#d8601a';g.beginPath();g.moveTo(16,44);g.lineTo(26,34);g.lineTo(34,40);g.stroke();txt(g,'?',41,38,13,'#c81a14','900')},
 im:(g,f)=>{g.fillStyle='#4a4a54';g.fillRect(24,44,7,16+(f?-3:0));g.fillRect(34,44,7,16+(f?0:-3));g.fillStyle='#5c6648';g.fillRect(21,22,22,24);g.fillStyle='#f4f4f8';g.fillRect(28,22,8,16);g.fillStyle='#741a1e';g.fillRect(31,24,3,14);g.fillStyle='#d8a888';g.beginPath();g.arc(32,14,8,0,7);g.fill();g.strokeStyle='#111';g.strokeRect(26,12,5,4);g.strokeRect(33,12,5,4);g.fillStyle='#8a5a2a';g.fillRect(46,f?6:10,7,12);g.fillStyle='#c81a14';g.fillRect(44,f?18:22,11,4);g.fillStyle='#fff';g.fillRect(8,30,13,17);txt(g,'NO',14.5,39,7,'#c81a14','900')},
 cvt:g=>{g.strokeStyle='#f4d478';g.lineWidth=8;g.lineCap='round';for(const [x,y,a]of[[22,24,.6],[40,22,-.7],[32,40,1.5]]){g.beginPath();g.moveTo(x-Math.cos(a)*9,y-Math.sin(a)*9);g.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*9);g.stroke()}},
 nta:g=>{g.fillStyle='#1a1a22';g.beginPath();g.ellipse(24,46,10,8,-.4,0,7);g.fill();g.fillRect(31,10,4,36);g.beginPath();g.moveTo(35,10);g.lineTo(50,18);g.lineTo(46,30);g.lineTo(35,20);g.fill()},
 tmb:g=>{g.fillStyle='#8a5a2a';g.fillRect(24,6,16,24);g.fillStyle='#4a2a14';g.fillRect(14,30,36,14);g.fillStyle='#c81a14';g.fillRect(12,44,40,8);txt(g,'NO',32,38,9,'#fff','900')},
 ccv:g=>{g.fillStyle='#e8b850';g.beginPath();g.ellipse(32,42,17,19,0,0,7);g.arc(32,20,9,0,7);g.fill();g.strokeStyle='#8a5a20';g.lineWidth=3;g.beginPath();g.moveTo(24,27);g.lineTo(40,27);g.moveTo(32,11);g.lineTo(32,2);g.stroke()},
 cvp:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,42,27,15,0,0,7);g.fill();g.fillStyle='#b8301a';g.beginPath();g.ellipse(32,39,19,10,0,0,7);g.fill();g.fillStyle='#f4d478';for(const [x,y]of[[24,36],[34,34],[40,41],[28,43]])g.fillRect(x,y,8,3.5)},
 spr:g=>{g.save();g.translate(32,32);g.rotate(-.6);g.fillStyle='#8a2418';g.fillRect(-24,-10,48,20);g.fillStyle='#f4e8d8';for(const [x,y]of[[-16,-4],[-4,3],[8,-3],[16,4]])g.fillRect(x,y,4,4);g.strokeStyle='#e8d8b0';for(let x=-18;x<24;x+=12){g.beginPath();g.moveTo(x,-10);g.lineTo(x,10);g.stroke()}g.restore()},
 pal:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,46,27,12,0,0,7);g.fill();g.fillStyle='#e8c050';for(const [x,y]of[[22,40],[40,40],[31,32],[32,46]]){g.beginPath();g.arc(x,y,9,0,7);g.fill()}g.fillStyle='#b8301a';for(const [x,y]of[[22,37],[40,37],[31,29]])g.fillRect(x-4,y,8,4)},
 sck:g=>{g.fillStyle='#d8c090';g.beginPath();g.moveTo(20,20);g.lineTo(44,20);g.lineTo(52,56);g.lineTo(12,56);g.fill();g.fillStyle='#f4d478';for(const x of[22,30,38])g.fillRect(x,12,6,10);txt(g,'CAVATELLI',32,40,6.5,'#5a2a0a','900')},
 prv:g=>{g.fillStyle='#f0d890';g.fillRect(12,14,40,36);g.fillStyle='#c8a860';g.fillRect(9,14,5,36);g.fillRect(50,14,5,36);txt(g,'MOLISE',32,26,9,'#2a1a0a','900');txt(g,'ESISTE',32,36,7,'#2a1a0a','900');g.fillStyle='#c81a14';g.beginPath();g.arc(42,45,7,0,7);g.fill()}});
Object.assign(SP,{zm:mk('zm',2),nn:mk('nn',2),sm:mk('sm',2),im:mk('im',2),cvt:mk('cvt'),nta:mk('nta'),tmb:mk('tmb'),ccv:mk('ccv'),cvp:mk('cvp'),spr:mk('spr'),pal:mk('pal'),sck:mk('sck'),prv:mk('prv')});
// the bagpiper and the clerk keep their distance and throw ('i'); the granny and the lost tourist come to you
Object.assign(BEH,{zm:'i',nn:'m',sm:'m',im:'i'});
Object.assign(ST,{zm:{hp:3,sp:1.7,dmg:8,z:0,hs:1.05,ws:.7},nn:{hp:4,sp:1.9,dmg:8,z:0,hs:.95,ws:.65},sm:{hp:2,sp:2.4,dmg:5,z:0,hs:1.02,ws:.65},im:{hp:3,sp:1.5,dmg:8,z:0,hs:1,ws:.6}});
Object.assign(COLS,{zm:[0xffd0e4ec,0xff20406a,0xff30a0d0,0xff202020],nn:[0xff181414,0xffe8e8f0,0xff2a6ad8,0xff70d0f8],sm:[0xffb88c1a,0xff80ccf0,0xffffffff,0xff2a50d8],im:[0xff48665c,0xfff8f4f4,0xff1a1ac8,0xffffffff],
  cvt:[0xff78d4f4,0xffa8e8ff,0xff2a8ad8,0xffffffff],nta:[0xffffe0a0,0xffffffff,0xff30d0ff,0xff202020]});
CITIES.cb={id:'cb',name:'Campobasso',ht:{w:2.6,M:4.4,X:3.4},wh:{a:3.2,b:3.2,c:3.2,d:3.2,w:2.6,M:4.4,X:3.4},full:'wMX',noShop:'wMX',colCol:0xc4b8a0,day:true,fog:[206,218,228],fogD:34,sunA:.9,
  fogC:0xd0dce4,fogN:14,fogF:52,bgC:0x86b2dc,sunI:2.4,hemiI:1.45,expo:.9,wet:0,lay:'cb',det:cbDet,covSun:()=>.3,facades:'abcd',hazard:'transumanza',ammoN:25,drop:.45,w:56,h:62,tr:14,
  // the hill: flat in the lower town, up through the borgo antico, flat again around the castle. Only the streets
  // slope: each house stands upright (`case`), the three churches of the borgo each in one piece (`piani`)
  rilievo:{verso:[0,-1],da:-44,a:-12,alto:7,segui:true,
    case:{piani:[[23,17,25,19],[9,23,12,25],[27,28,28,29]],fianchi:{a:0xd8c098,b:0xc8947a,c:0xe0cc9c,d:0xc4b8a0,other:0xb0a48c,volta:0x8a6a44}}},
  build(){const {m,set,rect,street,portico}=pen();
    // ---- Castello Monforte on the top of the hill, with its open terrace
    rect(17,7,35,12,'q');rect(21,2,31,7,'w');set(26,7,'X');rect(19,8,20,8,'q');
    street([[17,9],[10,9],[6,12],[6,17]],2);street([[35,9],[44,9],[49,13],[50,20]],2);       // the Via Matris and the road round the hill
    // ---- Viale del Castello: the hairpins that climb from the east side
    street([[50,20],[40,17],[34,17],[30,13],[27,12]],2);street([[50,20],[46,26],[36,25]],2);
    // ---- the borgo antico: narrow lanes, stairs and little squares
    street([[26,42],[26,36],[22,31],[24,25],[20,19],[22,12]],1);                             // Salita San Giorgio
    street([[26,36],[31,32],[30,25],[34,21],[34,17]],1);                                     // Via Chiarizia
    street([[6,17],[11,20],[20,19]],1);street([[20,19],[28,20],[34,17]],1);street([[6,17],[8,27],[5,34],[8,42]],1);
    street([[11,20],[14,27],[22,31]],1);street([[14,27],[13,35],[18,42]],1);street([[8,27],[14,27]],1);
    street([[24,25],[30,25],[36,25],[40,31],[37,36],[42,42]],1);street([[22,31],[31,32],[40,31]],1);
    street([[5,34],[13,35],[18,35],[26,36],[37,36]],1);street([[18,35],[18,42]],1);street([[36,25],[34,21]],1);
    street([[46,26],[46,34],[50,42]],2);
    rect(17,17,22,20,'q');rect(30,9,31,9,'q');rect(27,28,31,30,'q');rect(9,30,11,32,'q');    // the squares of the borgo
    set(27,28,'M');rect(23,17,24,18,'M');rect(9,23,11,24,'M');                               // San Bartolomeo, San Giorgio, San Leonardo
    // ---- the lower town: Via Marconi, Corso Vittorio Emanuele, Via Mazzini and the grid
    street([[3,42],[53,42]],2);street([[3,52],[53,52]],2);street([[3,60],[53,60]],2);
    street([[8,42],[8,60]],2);street([[18,42],[18,60]],2);street([[28,42],[28,60]],3);street([[42,42],[42,60]],2);street([[52,42],[52,60]],2);
    portico([[30,52],[41,52]],2);                                                             // under the arcades of Via Mazzini
    rect(31,44,40,50,'q');rect(34,44,38,45,'M');                                              // Piazza Gabriele Pepe and the cathedral
    rect(20,44,25,50,'q');rect(21,45,24,47,'Z');                                              // the Prefettura
    rect(3,44,6,50,'q');rect(10,44,16,50,'q');                                                // Villa de Capoa
    rect(44,54,50,58,'q');rect(45,57,49,58,'Z');                                              // the station
    return skin(m,8811,'a','b','c','d')},
  signs:[[28,8,['CASTELLO','MONFORTE']],[24,19,['SAN','GIORGIO']],[29,28,['SAN','BARTOLOMEO']],[36,46,['PIAZZA','G. PEPE']],[27,55,['CORSO','VITT. EMAN.']],[44,56,['STAZIONE','CAMPOBASSO']],[8,46,['VILLA','DE CAPOA']],[25,38,['SALITA','SAN GIORGIO']],[46,30,['VIALE DEL','CASTELLO']],[36,53,['VIA','MAZZINI']]],
  graf:[[30,42,['IL MOLISE','ESISTE']],[18,36,['IL MOLISE','NON ESISTE']],[22,31,['SE LEGGI','ESISTI']],[42,55,['ULTIMO TRENO:','BOH']],[12,42,['MANGIA','CHE SEI','SCIUPATO']],[36,26,['ABRUZZO?','NO, GRAZIE']],[28,46,['CI SIAMO','PURE NOI']],[50,45,['ATTENTI','ALLE MUCCHE']],[8,31,['CAVATELLI','O NIENTE']]],
  tex(){stato.seed=91;const F=b=>[cbFacade(b,'cacio'),cbFacade(b,'pasta'),cbFacade(b,'portone'),cbFacade(b,'coltelli'),cbFacade(b,'bar'),cbFacade(b,'chiuso')];
    return{WT:{a:F('#d8c098'),b:F('#c8947a'),c:F('#e0cc9c'),d:F('#c4b8a0'),w:[cbStone('#b0a48c'),cbStone('#a89c84'),cbStone('#bcb098')],
        M:[cbStone('#d4c8ac'),cbStone('#d4c8ac',g=>{g.fillStyle='#e8dcc0';g.fillRect(20,70,24,58);g.beginPath();g.arc(32,70,12,Math.PI,0);g.fill();g.fillStyle='#4a2e18';g.fillRect(24,74,16,54);g.beginPath();g.arc(32,74,8,Math.PI,0);g.fill();g.fillStyle='#26343a';g.beginPath();g.arc(32,34,11,0,7);g.fill()})],X:[cbDoor(false),cbDoor(true)]},
      ARCH:[cbArch('#d8c098'),cbArch('#e0cc9c')],SHOPS:['cacio','pasta','coltelli','bar'].map(k=>texOf(64,64,g=>{const c=cbFacade('#d8c098',k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[cbFacade('#c8947a','portone')],
      plaque:l=>texOf(64,128,g=>{const t=cbFacade('#e0cc9c','portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f8f4ea';g.fillRect(6,41,52,l[1]?19:12);g.strokeStyle='#5a3a1a';g.strokeRect(7.5,42.5,49,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?47+i*7.5:47,s.length>9?4.6:5.6,'#2a1a14','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=cbFacade('#d8c098','portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#ece4d0';g.fillRect(0,67,64,57);speck(g,0,67,64,57,400,['#0002','#fff3']);g.save();g.translate(32,94);g.rotate(-.07);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11,y=(i-(l.length-1)/2)*13;txt(g,s,0,y,z,'#111','900');txt(g,s,-.8,y-1,z,i?'#c81a20':'#1a5a2a','900')});g.restore()})}},
  arch:()=>stato.ARCH[0],floors:[cbFloor('#b0a490','#776c58',5),cbFloor('#c4baa4','#88806e',3),cbFloor('#b8a888','#80705a',4),cbFloor('#b0a490','#776c58',4)],outFloor:0,vault:VAULT,sky:CBSKY,
  start:{x:28.5,y:58.5,a:-Math.PI/2},menu:{x:28.5,y:47.5,a:-Math.PI/2},exit:{x:26.5,y:7.5,label:'Castello'},
  npcs:[],lights:[],shot:'cvt',bolt:'nta',hpS:'ccv',amS:'sck',icon:'im',band:['#1a5a2a','#f4ecd8','#1a5a2a'],noCorpse:'',
  mus:{bpm:112,bass:[38,45,38,45,43,38,45,38],arp:[[62,66,69,74],[62,66,69,74],[67,71,74,79],[69,73,76,81],[62,69,74,78],[67,71,74,79],[69,73,76,81],[62,66,69,74]]},
  mini(mg,s){mg.fillStyle='#d8ccb0';mg.fillRect(21*s,2*s,10*s,5*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#c81a20';mg.fillRect(26*s-1,7*s-1,s+3,s+3);mg.fillStyle='#fff';for(const v of stato.MANDRIA||[])mg.fillRect(v.x*s-1,v.y*s-1,3,3)},
  legend:[['zm','Zampognaro fuori stagione'],['nn','Nonna che ti ingozza'],['sm','Turista che cerca il Molise'],['im','Impiegato: «Lei non esiste»']],
  kill:{zm:['Si è sgonfiata la zampogna','Tanti saluti a Natale','Lo zampognaro torna a dicembre'],nn:['La nonna va a fare la scorta','Ha detto che sei troppo magro','Ritirata strategica in cucina'],sm:['Ha trovato l’Abruzzo, si accontenta','Il navigatore si arrende','Torna a casa senza averlo visto'],im:['Pratica archiviata','Sportello chiuso fino a lunedì','Manca la marca da bollo']},
  brag:['Torni domani!','Lei non esiste!','Manca un timbro!','Buon Natale, pure a luglio!','Le suono la novena!'],
  steal:()=>'',
  col:{mdl:'prova',sc:.9,lab:'Prove',emo:'📜',one:'Prova che il Molise esiste',many:'prove che il Molise esiste',pts:[[9,9],[49,13],[6,31],[29,29],[12,47],[47,56],[40,31]],
    got:n=>n?`Prova trovata! Ne mancano ${n}`:'',lines:['Una cartolina con il timbro!','C’è scritto Campobasso, nero su bianco','Questa la mando al telegiornale','Allora ci siamo davvero','La nonna l’aveva detto']},
  txt:{tag:'La città che (forse) non esiste',blurb:'Trova le 7 prove che il Molise esiste e il Castello si aprirà.',
    go:'Jamme!',coverS:'Al riparo',coverT:'Sotto i portici',ammo:'Cavatelli',noAmmo:'Cavatelli finiti! Cerca un sacchetto',ammoPick:'Sacchetto di cavatelli: +25',hpPick:'+30 salute',
    hpPickK:{h:'Caciocavallo impiccato! +30 salute',f:'Cavatelli al sugo! +30 salute',s:'Soppressata! +30 salute'},full:'Pallotte cacio e ova: salute piena!',
    obj:n=>`Trova ancora ${n} prove per aprire il Castello`,open:'Il Castello è aperto: entra dal portone',opened:'Sette prove! Il Molise esiste e il Castello si apre',all:'Tutti sistemati: si sente solo il vento',
    winT:'Campobasso esiste',win:(tm,k,t)=>`Sei salito al Castello Monforte in ${tm}, con 7 prove e ${k} nemici eliminati su ${t}. Adesso però non ci crede nessuno.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. Sul giornale scrivono «in Abruzzo». Riprova.`}};
furnish(CITIES.cb,{seed:1561,props:{views:[[28.5,47.5,-Math.PI/2]]},
  coll:[[9,9],[49,13],[6,31],[29,29],[12,47],[47,56],[40,31]],
  foes:[['zm',8],['nn',8],['sm',8],['im',7]],pick:[['h',4],['f',4],['s',3],['r',2],['a',22]],lamps:30,
  obs(ob){
    for(const [x,y]of[[3.5,45.5],[5.5,49.5],[11.5,45.5],[15.5,45.5],[11.5,49.5],[15.5,49.5],[18.5,11.5],[33.5,11.5]])ob('cbalbero',x,y,.18,2.2,1.3);
    ob('cbfontana',13.5,47.5,.55,.8,1.3);
    for(const [x,y]of[[31.5,49.5],[40.4,45.5]])ob('cbbanco',x,y,.3,.8,.9)}});
}

import {sponde} from './07-sponde.js';
import {waterMat} from '../../motore/11-grafica.js';
import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, furnish} from '../piante/01-comune.js';
import {fBox, mulC, warm} from '../../motore/06-render-base.js';

let BZSKY;
// ================= Bolzano / Bozen: textures, sprites and the city =================
// Plan after the street map (ArcGIS World_Street_Map, 11.344-11.362 E, 46.493-46.504 N), north up, simplified:
// the Talvera on the west, the Isarco on the south, the Portici and Piazza Walther in the middle,
// Castel Roncolo up the snowy slope to the north.
const bzShut=['#3a6a3a','#8a2a22','#5a3a20','#2a4a6a'];

// shutters' sills with geraniums, a bay window here and there and a steep eave
function bzDet(D,RL,RF,x,y,dx,dy,h,l,eave){const w=warm(l),legno=mulC([.45,.28,.16],w),st=mulC([.96,.93,.86],w),red=mulC([.85,.1,.08],w),verde=mulC([.2,.45,.14],w),tile=mulC([.55,.2,.14],w),vetro=mulC([.22,.32,.4],w),neve=mulC([.96,.97,1],w);
  for(let k=1;k<Math.floor(h);k++){const yt=k+1;
    if((x*7+y*3+k)%6===0){fBox(D,x,y,dx,dy,.26,.74,yt-.82,yt-.16,0,.17,st);fBox(D,x,y,dx,dy,.32,.48,yt-.7,yt-.28,.17,.18,vetro);fBox(D,x,y,dx,dy,.52,.68,yt-.7,yt-.28,.17,.18,vetro);
      fBox(D,x,y,dx,dy,.22,.78,yt-.16,yt-.09,0,.21,tile);fBox(D,x,y,dx,dy,.3,.7,yt-.92,yt-.82,0,.12,legno);continue}
    for(const wx of[10,41]){const a=wx/64,b=(wx+13)/64,bot=yt-29/64;fBox(D,x,y,dx,dy,a-.05,b+.05,bot-.03,bot,0,.06,legno);
      if((x*5+y*11+k+wx)%3===0){fBox(D,x,y,dx,dy,a-.03,b+.03,bot,bot+.05,.02,.1,verde);for(let i=0;i<4;i++){const u=a+i*(b-a)/4;fBox(D,x,y,dx,dy,u,u+.035,bot+.045,bot+.08,.05,.095,red)}}}}
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.09,h+.01,0,.2,tile);fBox(D,x,y,dx,dy,0,1,h+.01,h+.05,0,.17,neve);for(let i=0;i<3;i++)fBox(D,x,y,dx,dy,i/3+.12,i/3+.19,h-.17,h-.09,0,.15,legno)}}

function bzUpper(g,base){g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,800,['#0002','#fff3','#fff2']);
  g.fillStyle='#f4ecd8';g.fillRect(0,0,64,4);g.fillStyle='#0003';g.fillRect(0,4,64,1.5);
  for(const y of[10,40]){const sc=pick2(bzShut);for(const x of[10,41]){g.fillStyle='#f6f0e0';g.fillRect(x-2,y-3,17,24);g.fillStyle='#283444';g.fillRect(x,y,13,19);g.fillStyle='#8ab0cc';g.fillRect(x+1,y+1,5,7);g.fillStyle='#f6f0e0';g.fillRect(x+6,y,1.2,19);g.fillRect(x,y+9,13,1.2);
      // wooden shutters open on both sides, each with its little heart
      for(const sx of[x-8,x+15]){g.fillStyle=sc;g.fillRect(sx,y,6,19);g.fillStyle='#0003';for(let i=y+2;i<y+19;i+=3)g.fillRect(sx,i,6,.7);g.fillStyle='#f6f0e0';g.fillRect(sx+2,y+4,2,2)}
      if(rnd()<.3){g.fillStyle='#3a6a1a';g.fillRect(x-1,y+17,15,3);g.fillStyle='#e01a14';for(let i=0;i<5;i++)g.fillRect(x+i*3,y+15+rnd()*2,2.4,2.4)}}}}

function bzFacade(base,lower){const t=texOf(64,128,g=>{bzUpper(g,base);
  g.fillStyle='#e8e0d0';g.fillRect(0,64,64,64);speck(g,0,64,64,64,300,['#0001','#fff4']);g.fillStyle='#8a5a34';g.fillRect(0,64,64,3);
  const shop=(bg,title,fg,fill)=>{g.fillStyle='#6a4022';g.fillRect(7,73,50,55);g.fillStyle='#1a120c';g.fillRect(10,82,44,46);fill();g.fillStyle=bg;g.fillRect(5,69,54,11);txt(g,title,32,74.8,title.length>11?4.4:5.4,fg,'900')};
  if(lower==='speck')shop('#5a1a10','SPECK · SPECK','#fff4d0',()=>{g.fillStyle='#f0e4c8';g.fillRect(12,84,40,44);for(let i=0;i<5;i++){const x=17+i*7.5;g.strokeStyle='#8a6a3a';g.beginPath();g.moveTo(x,84);g.lineTo(x,90);g.stroke();g.fillStyle='#6a2414';g.fillRect(x-3,90,6,18);g.fillStyle='#f4e0c8';g.fillRect(x-1,91,1.6,16)}});
  else if(lower==='strudel')shop('#1a4a2a','BÄCKEREI · PANE','#fff',()=>{g.fillStyle='#ffe4a8';g.fillRect(12,84,40,44);g.fillStyle='#b86a24';for(let i=0;i<4;i++){g.beginPath();g.ellipse(22+(i%2)*20,94+(i/2|0)*18,9,4.5,.3,0,7);g.fill()}});
  else if(lower==='loden')shop('#2a3a22','LODEN · TRACHT','#f4ecd0',()=>{g.fillStyle='#d8d0c0';g.fillRect(12,84,40,44);for(const [x,c]of[[21,'#3a5a3a'],[43,'#8a1a1a']]){g.fillStyle=c;g.beginPath();g.moveTo(x-5,90);g.lineTo(x+5,90);g.lineTo(x+9,120);g.lineTo(x-9,120);g.fill();g.fillStyle='#e8b080';g.beginPath();g.arc(x,87,3.4,0,7);g.fill()}});
  else if(lower==='birra')shop('#7a4a10','BIRRERIA · BRÄU','#fff4d0',()=>{const gr=g.createLinearGradient(0,82,0,128);gr.addColorStop(0,'#ffd890');gr.addColorStop(1,'#9a5a20');g.fillStyle=gr;g.fillRect(12,84,40,44);for(const x of[18,30,42]){g.fillStyle='#e8a018';g.fillRect(x,108,8,12);g.fillStyle='#fff';g.fillRect(x-1,104,10,5)}});
  else if(lower==='chiuso'){g.fillStyle='#5a3a22';g.fillRect(10,80,44,48);g.fillStyle='#4a2e1a';for(let x=14;x<54;x+=7)g.fillRect(x,80,1.4,48);g.fillStyle='#fff';g.fillRect(16,91,32,18);txt(g,'GESCHLOSSEN',32,96,3.9,'#111','900');txt(g,'(CHIUSO)',32,104,4.6,'#111','900')}
  else{g.fillStyle='#b8a890';g.fillRect(16,82,32,46);g.beginPath();g.arc(32,90,16,Math.PI,0);g.fill();g.fillStyle='#5a3a20';g.fillRect(20,90,24,38);g.beginPath();g.arc(32,90,12,Math.PI,0);g.fill();g.fillStyle='#2a1a0c';g.fillRect(31,80,2,48);g.fillStyle='#d8a830';g.fillRect(27,108,2,4);g.fillRect(35,108,2,4)}
  g.fillStyle='#6a6050';g.fillRect(0,124,64,4)});t.lay='bz';return t}

function bzArch(base){const t=texOf(64,128,g=>{bzUpper(g,base);g.clearRect(0,64,64,64);g.fillStyle='#ece4d4';g.fillRect(0,64,64,64);g.fillStyle='#8a5a34';g.fillRect(0,64,64,3);
  g.globalCompositeOperation='destination-out';g.beginPath();g.ellipse(32,92,25,18,0,Math.PI,0);g.lineTo(57,128);g.lineTo(7,128);g.fill();g.globalCompositeOperation='source-over'});t.lay='bz';return t}

const bzStone=(tone,extra)=>texOf(64,128,g=>{g.fillStyle=hex(tone,-30);g.fillRect(0,0,64,128);for(let y=0;y<128;y+=8)for(let x=((y/8)%2)*-8;x<64;x+=16){g.fillStyle=hex(tone,(rnd()*26-13)|0);g.fillRect(x+.6,y+.6,14.8,6.8)}speck(g,0,0,64,128,900,['#0002','#fff2']);if(extra)extra(g)});

const bzDoor=open=>bzStone('#c0947a',g=>{g.fillStyle='#e4d4c0';g.fillRect(8,56,48,72);g.beginPath();g.arc(32,62,24,Math.PI,0);g.fill();
  g.fillStyle=open?'#ffc060':'#3a2410';g.fillRect(13,68,38,60);g.beginPath();g.arc(32,68,19,Math.PI,0);g.fill();
  if(open){g.fillStyle='#fff0c0';g.fillRect(24,72,16,56);g.fillStyle='#3a2410';g.fillRect(13,68,7,60);g.fillRect(44,68,7,60)}else{g.fillStyle='#1a1008';for(let x=14;x<52;x+=6)g.fillRect(x,52,1,76);g.fillStyle='#b8b8c0';for(let y=74;y<124;y+=10)for(let x=17;x<48;x+=8)g.fillRect(x,y,2,2)}
  txt(g,'CASTEL RONCOLO',32,28,5.4,'#2a1a10','900');txt(g,'RUNKELSTEIN',32,37,5.4,'#2a1a10','900')});

const bzFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*24-12)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff3'])});

// run once, in the order listed in main.js
export function avvia(){
BZSKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#2f6ab8');gr.addColorStop(.55,'#8ab8e4');gr.addColorStop(.9,'#e4eef4');gr.addColorStop(1,'#eef0ec');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<9;i++){g.fillStyle=`rgba(255,255,255,${.25+rnd()*.3})`;g.beginPath();g.ellipse(rnd()*w,12+rnd()*26,26+rnd()*50,4+rnd()*6,0,0,7);g.fill()}
  // the Dolomites in the evening pink, then the snowy woods all round
  const hz=h-6;for(const [col,cima,amp,base,passo]of[['#d8a0a0','#fff0ec',34,20,14],['#7a92a8','#f4f8fc',20,9,22],['#3a5a44',null,8,3,7]]){
    const P=[];for(let x=0;x<=w+passo;x+=passo)P.push([x,hz-base-Math.abs(Math.sin(x*.013+amp))*amp-rnd()*(cima?9:5)]);
    g.fillStyle=col;g.beginPath();g.moveTo(0,h);for(const p of P)g.lineTo(...p);g.lineTo(w,h);g.fill();
    if(cima){g.fillStyle=cima;for(const [x,y]of P){g.beginPath();g.moveTo(x,y);g.lineTo(x+passo*.6,y+8);g.lineTo(x,y+5);g.lineTo(x-passo*.6,y+9);g.fill()}}}});
Object.assign(DRAW,{
 tl:(g,f)=>{g.fillStyle='#e0a888';g.fillRect(24,42,7,18+(f?-3:0));g.fillRect(34,42,7,18+(f?0:-3));g.fillStyle='#e8e0cc';g.fillRect(24,51,7,8);g.fillRect(34,51,7,8);g.fillStyle='#f4f0e8';g.fillRect(20,22,24,18);g.fillStyle='#5c3416';g.fillRect(21,36,22,12);g.fillStyle='#1e6a30';g.fillRect(24,22,4,16);g.fillRect(36,22,4,16);g.fillRect(24,30,16,4);g.fillStyle='#e0a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#8a4a14';g.fillRect(27,18,10,3);g.fillStyle='#215229';g.fillRect(20,8,24,3);g.fillRect(25,1,14,7);g.fillStyle='#fff';g.fillRect(39,0,3,8);g.fillStyle='#e8a010';g.fillRect(46,f?28:32,9,13);g.fillStyle='#fff';g.fillRect(45,f?25:29,11,4)},
 di:(g,f)=>{g.fillStyle='#e0a888';g.fillRect(27,50,4,10+(f?-2:0));g.fillRect(34,50,4,10+(f?0:-2));g.fillStyle='#a81420';g.beginPath();g.moveTo(24,34);g.lineTo(40,34);g.lineTo(49,54);g.lineTo(15,54);g.fill();g.fillStyle='#5a8ad8';g.fillRect(26,36,12,17);g.fillStyle='#1a4a2a';g.fillRect(25,26,14,10);g.fillStyle='#f8f4ec';g.fillRect(22,22,20,6);g.fillStyle='#ecb438';g.beginPath();g.arc(32,14,10,0,7);g.fill();g.fillRect(20,14,5,14);g.fillRect(39,14,5,14);g.fillStyle='#e0a888';g.beginPath();g.arc(32,16,7,0,7);g.fill();g.strokeStyle='#c89048';g.lineWidth=4;g.beginPath();g.moveTo(46,36);g.lineTo(54,f?16:20);g.stroke()},
 co:(g,f)=>{g.fillStyle='#2a241e';g.fillRect(24,44,7,16+(f?-3:0));g.fillRect(34,44,7,16+(f?0:-3));g.fillStyle='#b8281c';g.fillRect(21,22,22,24);g.fillStyle='#142c80';g.fillRect(23,32,18,20);g.fillStyle='#e0a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#736660';g.fillRect(26,19,12,5);g.fillStyle='#e8cc80';g.fillRect(19,8,26,3);g.fillRect(25,3,14,6);g.fillStyle='#8a5622';g.fillRect(8,34,15,10);g.fillStyle='#c8100c';for(const x of[11,16,20]){g.beginPath();g.arc(x,34,3,0,7);g.fill()}g.beginPath();g.arc(49,f?9:13,5,0,7);g.fill()},
 cnd:g=>{for(const [x,y]of[[22,36],[42,38],[32,22]]){g.fillStyle='#d8b87a';g.beginPath();g.arc(x,y,11,0,7);g.fill();g.fillStyle='#8a2a18';for(const [a,b]of[[-4,-3],[3,2],[-1,5]])g.fillRect(x+a,y+b,3,3);g.fillStyle='#2a7a2a';g.fillRect(x+4,y-5,2,2)}},
 mel:g=>{g.fillStyle='#d01810';g.beginPath();g.arc(27,36,15,0,7);g.arc(38,36,15,0,7);g.fill();g.fillStyle='#5a3414';g.fillRect(31,12,3,12);g.fillStyle='#3a8a20';g.beginPath();g.ellipse(40,17,8,4,-.5,0,7);g.fill()},
 spt:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,42,27,15,0,0,7);g.fill();g.strokeStyle='#e8c050';g.lineWidth=4;g.lineCap='round';for(let i=0;i<16;i++){const x=18+(i%6)*5,y=32+(i%4)*4;g.beginPath();g.moveTo(x,y);g.lineTo(x+7,y+(i%3)*3-3);g.stroke()}g.fillStyle='#8a2418';for(const x of[22,33,42])g.fillRect(x,34,4,4)},
 str:g=>{g.save();g.translate(32,34);g.rotate(-.4);g.fillStyle='#c87a28';g.beginPath();g.ellipse(0,0,27,13,0,0,7);g.fill();g.strokeStyle='#8a4a14';g.lineWidth=2;for(let x=-16;x<20;x+=9){g.beginPath();g.moveTo(x,-10);g.lineTo(x+5,10);g.stroke()}g.fillStyle='#fff';for(let i=0;i<30;i++)g.fillRect(-20+rnd()*40,-9+rnd()*8,1.6,1.6);g.restore()},
 vbr:g=>{g.fillStyle='#8a1a2a';g.fillRect(18,28,24,28);g.strokeStyle='#e8e4da';g.lineWidth=4;g.beginPath();g.arc(43,40,9,-1.4,1.4);g.stroke();g.fillStyle='#e8e4da';g.fillRect(18,26,24,4);g.strokeStyle='#ffffffa0';g.lineWidth=2;for(const x of[24,32]){g.beginPath();g.moveTo(x,22);g.quadraticCurveTo(x+7,15,x,6);g.stroke()}},
 pad:g=>{g.fillStyle='#2a2a2e';g.beginPath();g.ellipse(30,42,25,14,0,0,7);g.fill();g.fillRect(52,38,12,5);g.fillStyle='#e8c050';g.beginPath();g.ellipse(30,39,20,10,0,0,7);g.fill();g.fillStyle='#8a2418';for(const [x,y]of[[20,34],[32,40],[38,33],[25,42]])g.fillRect(x,y,7,4);g.fillStyle='#2a7a2a';for(const [x,y]of[[28,35],[18,40],[40,40]])g.fillRect(x,y,2.4,2.4)},
 vas:g=>{g.fillStyle='#8a5a2a';g.fillRect(8,42,48,8);for(const [x,y]of[[20,36],[32,34],[44,36],[26,26],[38,26]]){g.fillStyle='#d8b87a';g.beginPath();g.arc(x,y,8,0,7);g.fill();g.fillStyle='#8a2a18';g.fillRect(x-2,y-2,3,3);g.fillStyle='#2a7a2a';g.fillRect(x+2,y+2,2,2)}},
 spk:g=>{g.fillStyle='#a86a30';g.fillRect(6,42,52,9);g.fillStyle='#4a1a0c';g.fillRect(10,20,32,22);g.fillStyle='#b81a14';g.fillRect(42,22,8,20);g.fillStyle='#f8e8d0';g.fillRect(42,27,8,4);g.fillRect(42,36,8,2);txt(g,'SPECK',26,31,8,'#fff0d8','900')}});
Object.assign(SP,{tl:mk('tl',2),di:mk('di',2),co:mk('co',2),cnd:mk('cnd'),mel:mk('mel'),spt:mk('spt'),str:mk('str'),vbr:mk('vbr'),pad:mk('pad'),vas:mk('vas'),spk:mk('spk')});
// the Tyrolean and the lady in her dirndl come to you, the farmer keeps his distance and throws apples ('i')
Object.assign(BEH,{tl:'m',di:'m',co:'i'});
Object.assign(ST,{tl:{hp:4,sp:1.8,dmg:8,z:0,hs:1.05,ws:.68},di:{hp:3,sp:2.2,dmg:7,z:0,hs:.98,ws:.66},co:{hp:3,sp:1.6,dmg:8,z:0,hs:1.04,ws:.66}});
Object.assign(COLS,{tl:[0xff16345c,0xfff0f4f8,0xff306a1e,0xff18a0e8],di:[0xff2014a8,0xffd88a5a,0xff38b4ec,0xfff8f4f0],co:[0xff1c28b8,0xff802c14,0xff0c10c8,0xff80ccf0],
  cnd:[0xff7ab8d8,0xffb0dcf0,0xff183a8a,0xff2a7a2a],mel:[0xff1018d0,0xff3050ff,0xff20a060,0xffffffff]});
CITIES.bz={id:'bz',name:'Bolzano',ht:{w:2.6,M:4.4,X:3.6},wh:{a:3.2,b:3.2,c:3.2,d:3.2,w:2.6,M:4.4,X:3.6},full:'wMX',noShop:'wMX',colCol:0xece4d4,day:true,fog:[210,224,238],fogD:34,sunA:.9,
  fogC:0xd4e0ec,fogN:14,fogF:52,bgC:0x8ab8e4,sunI:2.3,sunE:.7,hemiI:1.55,expo:.88,wet:0,lay:'bz',det:bzDet,covSun:()=>.3,facades:'abcd',hazard:'sciatori',ammoN:25,drop:.45,w:56,h:60,tr:14,
  // flat in the centre, at the station and along the rivers; the snowy slopes climb to the north and to the east. Kept
  // gentle, so that the houses do not need tall bases
  rilievo:{verso:[0,-1],da:-19,a:-7,fianco:{verso:[1,0],da:43,a:54},riva:{verso:[0,-1],da:-46,a:-31},alto:3,
    case:{fianchi:{a:0xf0d890,b:0xe8a890,c:0xb8d0b0,d:0xf0e8d8,w:0xb89880}}},
  build(){const {m,set,rect,street,portico}=pen();
    rect(0,0,4,59,'W');rect(0,57,55,59,'W');                                                  // the Talvera and the Isarco
    rect(5,8,6,53,'q');rect(8,14,10,19,'q');                                                  // the Talvera meadows and Parco Petrarca
    street([[7,8],[7,54]],2);street([[7,54],[50,54]],2);                                       // Lungo Talvera and Passeggiata Isarco
    // ---- Castel Roncolo on its rock at the top of the slope, with its terrace
    rect(22,7,36,9,'q');rect(25,9,34,12,'q');rect(22,2,36,6,'w');set(29,6,'X');
    street([[29,9],[29,13]],2);street([[23,8],[15,9],[10,12],[7,16]],2);street([[35,8],[44,8],[49,12],[50,18],[50,26]],2);
    // ---- Via Vanga, Via Vintler and Via Streiter
    street([[7,16],[11,14],[20,13],[36,13],[42,13],[50,18]],2);street([[20,18],[43,18]],1);
    // ---- Via Museo, Piazza delle Erbe and the Portici
    street([[7,23],[20,23]],2);rect(19,20,21,27,'q');portico([[22,23],[42,23]],2);
    for(const x of[26,32,38])street([[x,13],[x,23]],1);
    street([[43,13],[43,26]],2);street([[43,23],[50,26],[50,34],[46,40],[46,47]],2);           // Via Molini and Via Renon
    // ---- the lanes between the Portici and Piazza Walther
    street([[20,27],[43,26]],1);street([[7,29],[20,29]],1);street([[12,31],[43,31]],1);
    for(const x of[26,32,38])street([[x,23],[x,34]],1);street([[43,26],[43,37]],1);
    street([[14,23],[14,47]],2);street([[20,27],[20,47]],2);street([[12,39],[20,39]],1);
    rect(21,35,25,39,'q');rect(21,36,22,38,'M');street([[25,37],[32,37]],2);                   // Piazza Domenicani and its church
    rect(32,34,41,41,'q');rect(28,40,33,43,'M');rect(27,44,35,45,'q');                         // Piazza Walther and the Duomo
    street([[26,39],[26,47]],1);street([[37,41],[37,47]],2);street([[41,38],[46,43],[51,45]],2);// Viale Stazione
    rect(48,46,53,50,'q');rect(49,49,53,50,'M');rect(51,29,53,31,'M');                         // the station and the Renon cable car
    // ---- the lower town
    street([[7,47],[46,47]],2);for(const x of[14,26,37,46])street([[x,47],[x,54]],1);
    return skin(m,3912,'a','b','c','d')},
  signs:[[36,35,['PIAZZA WALTHER','WALTHERPLATZ']],[20,21,['PIAZZA ERBE','OBSTPLATZ']],[30,23,['VIA PORTICI','LAUBENGASSE']],[29,10,['CASTEL RONCOLO','RUNKELSTEIN']],[12,23,['MUSEO','MUSEUM']],[46,42,['STAZIONE','BAHNHOF']],[49,31,['FUNIVIA','SEILBAHN']],[23,37,['DOMENICANI','DOMINIKANER']],[7,30,['TALVERA','TALFER']],[30,54,['ISARCO','EISACK']]],
  graf:[[34,13,['BOZEN!','NO, BOLZANO!']],[14,35,['SÜDTIROL','IST NICHT','ITALIEN']],[26,45,['CIAO','= SERVUS']],[43,20,['AUTONOMIA','SÌ, GRAZIE']],[38,30,['TEDESCO','O ITALIANO?','BOH']],[20,44,['W L’AUSTRIA']],[24,18,['CANEDERLI','O KNÖDEL?']],[46,37,['IL TRENO','È IN ORARIO.','SOSPETTO']],[10,47,['SPECK','PEACE']]],
  tex(){stato.seed=97;const F=b=>[bzFacade(b,'speck'),bzFacade(b,'strudel'),bzFacade(b,'portone'),bzFacade(b,'loden'),bzFacade(b,'birra'),bzFacade(b,'chiuso')];
    return{WT:{a:F('#f0d890'),b:F('#e8a890'),c:F('#b8d0b0'),d:F('#f0e8d8'),w:[bzStone('#b89880'),bzStone('#ac8c78'),bzStone('#c4a48a')],
        M:[bzStone('#d8a868'),bzStone('#d8a868',g=>{g.fillStyle='#f0e4c8';g.fillRect(22,58,20,70);g.beginPath();g.moveTo(22,58);g.lineTo(32,40);g.lineTo(42,58);g.fill();g.fillStyle='#26343a';g.fillRect(27,62,10,40)})],X:[bzDoor(false),bzDoor(true)]},
      ARCH:[bzArch('#f0d890'),bzArch('#e8a890'),bzArch('#b8d0b0')],SHOPS:['speck','strudel','loden','birra'].map(k=>texOf(64,64,g=>{const c=bzFacade('#f0e8d8',k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[bzFacade('#e8a890','portone')],
      plaque:l=>texOf(64,128,g=>{const t=bzFacade('#f0e8d8','portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f8f4ea';g.fillRect(4,41,56,l[1]?19:12);g.strokeStyle='#8a1a14';g.strokeRect(5.5,42.5,53,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?47+i*7.5:47,s.length>9?4.6:5.6,'#2a1a14','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=bzFacade('#f0d890','portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4ecd8';g.fillRect(0,67,64,57);speck(g,0,67,64,57,400,['#0002','#fff3']);g.save();g.translate(32,94);g.rotate(-.07);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11,y=(i-(l.length-1)/2)*13;txt(g,s,0,y,z,'#111','900');txt(g,s,-.8,y-1,z,i?'#c81a20':'#1a1a1a','900')});g.restore()})}},
  arch:()=>stato.ARCH[0],floors:[bzFloor('#b4a498','#7c6c60',5),bzFloor('#d0c0b0','#948476',3),bzFloor('#bcac9c','#84745e',4),bzFloor('#b4a498','#7c6c60',4)],outFloor:0,vault:VAULT,sky:BZSKY,contorno:{acqua:()=>waterMat(0x5a9a80,0x2e5c48),sponde},
  start:{x:37.5,y:51.5,a:-Math.PI/2},menu:{x:37.5,y:40.5,a:-Math.PI/2},exit:{x:29.5,y:6.5,label:'Castello'},
  npcs:[],lights:[],shot:'cnd',bolt:'mel',hpS:'spt',amS:'vas',icon:'tl',band:['#c81a20','#f8f4ec','#c81a20'],noCorpse:'',
  mus:{bpm:124,bass:[43,50,43,50,48,43,50,43],arp:[[67,71,74,79],[67,71,74,79],[66,69,72,74],[66,69,72,74],[72,76,79,84],[67,71,74,79],[66,69,74,78],[67,71,74,79]]},
  mini(mg,s){mg.fillStyle='#d8b8a0';mg.fillRect(22*s,2*s,15*s,4*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#c81a20';mg.fillRect(29*s-1,6*s-1,s+3,s+3);mg.fillStyle='#ff7a10';for(const v of stato.SCIATORI||[])mg.fillRect(v.x*s-1,v.y*s-1,3,3)},
  legend:[['tl','Tirolese: «Non siamo italiani!»'],['di','Signora in dirndl col mattarello'],['co','Contadino che tira le mele']],
  kill:{tl:['Se n’è andato a Innsbruck','Ha chiesto asilo a Vienna','Torna su al maso, offeso'],di:['Il mattarello torna in cucina','Se ne va sbattendo le trecce','Va a impastare i canederli, da sola'],co:['Le mele tornano in cassetta','Va a potare, è meglio','Ha il trattore in doppia fila']},
  brag:['Mele DOP, mica sassi!','Giù dal mio prato!','Questa è della Val di Non… no, scusa!','Una mela al giorno, tieni!','Qui si parla tedesco!'],
  steal:()=>'',
  col:{mdl:'speck',sc:.9,lab:'Speck',emo:'🥓',one:'Speck',many:'speck',pts:[[9,17],[50,14],[13,44],[23,37],[50,48],[20,54],[36,8]],
    got:n=>n?`Speck trovato! Ne mancano ${n}`:'',lines:['Profuma di maso!','Affumicato come si deve','Questo non lo divido','Tagliato a coltello, mai a macchina','Ne manca sempre un pezzo']},
  txt:{tag:'Qui non siamo in Italia (dicono)',blurb:'Trova 7 speck e Castel Roncolo si aprirà.',
    go:'Servus!',coverS:'Al riparo',coverT:'Sotto i portici',ammo:'Canederli',noAmmo:'Canederli finiti! Cerca un vassoio',ammoPick:'Vassoio di canederli: +25',hpPick:'+30 salute',
    hpPickK:{h:'Spätzle agli spinaci! +30 salute',f:'Strudel caldo! +30 salute',s:'Vin brulé! +30 salute'},full:'Padellata di spätzle allo speck: salute piena!',
    obj:n=>`Trova ancora ${n} speck per aprire il Castello`,open:'Castel Roncolo è aperto: entra dal portone',opened:'Sette speck! Il Castello si apre',all:'Tutti sistemati: ora si sente solo uno jodel lontano',
    winT:'Bozen è tua (anzi, Bolzano)',win:(tm,k,t)=>`Sei salito a Castel Roncolo in ${tm}, con 7 speck e ${k} nemici eliminati su ${t}. Il cartello all’uscita è in due lingue e litiga da solo.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. Te l’avevano detto: qui non sei in Italia. Riprova.`}};
furnish(CITIES.bz,{seed:3912,props:{views:[[37.5,40.5,-Math.PI/2]]},
  coll:[[9,17],[50,14],[13,44],[23,37],[50,48],[20,54],[36,8]],
  foes:[['tl',12],['di',10],['co',9]],pick:[['h',5],['f',4],['s',3],['r',2],['a',22]],lamps:30,
  obs(ob){
    for(const [x,y]of[[5.5,11.5],[5.5,21.5],[5.5,33.5],[5.5,45.5],[8.5,14.5],[10.5,18.5],[23.5,9.5],[35.5,9.5]])ob('bzabete',x,y,.22,2.4,1.3);
    ob('bzfontana',20.5,25.5,.45,.9,1);ob('bzstatua',36.5,37.5,.55,2.6,1.3);
    for(const [x,y]of[[19.5,21.5],[21.5,24.5],[33.5,35.5],[39.5,35.5],[39.5,40.5]])ob('bzbanco',x,y,.3,.8,.9)}});
}

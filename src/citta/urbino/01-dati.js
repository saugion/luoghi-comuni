import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {COLS} from '../../motore/05-logica.js';
import {pen, skin, furnish} from '../piante/01-comune.js';
import {fBox, mulC, warm} from '../../motore/06-render-base.js';

let URSKY;
// ================= Urbino: textures, sprites and the city =================
// Plan after the street map (ArcGIS World_Street_Map), simplified, north up. Borgo Mercatale in the south-west under
// the two little towers of the Palazzo Ducale; Via Mazzini climbs to Piazza della Repubblica; from there Via Raffaello
// climbs north-west to Piazzale Roma, with the Fortezza Albornoz beside it, and Via Vittorio Veneto south-east to the
// cathedral and the palace. Everything is pinkish brick.
const urShut=['#3e5a40','#5a3820','#6a5a48','#7a3a24'];

// stone sills, a cornice and a low terracotta roof
function urDet(D,RL,RF,x,y,dx,dy,h,l,eave){const w=warm(l),pietra=mulC([.86,.82,.72],w),tegola=mulC([.62,.3,.18],w);
  for(let k=1;k<Math.floor(h);k++){const yt=k+1;for(const wx of[10,41]){const a=wx/64,b=(wx+13)/64,bot=yt-29/64;fBox(D,x,y,dx,dy,a-.04,b+.04,bot-.03,bot,0,.06,pietra)}}
  if(eave){fBox(D,x,y,dx,dy,0,1,h-.09,h-.03,0,.13,mulC([.7,.45,.32],w));fBox(D,x,y,dx,dy,0,1,h-.03,h+.04,0,.21,tegola)}}

// the brickwork of the town: courses with every brick a shade of its own
function mattoni(g,x,y,w,h,base){g.fillStyle=hex(base,-30);g.fillRect(x,y,w,h);
  for(let j=0;j*4<h;j++)for(let i=-1;i*9<w;i++){g.fillStyle=hex(base,(rnd()*34-17)|0);const bx=x+i*9+(j%2)*4.5;g.fillRect(Math.max(x,bx),y+j*4,Math.min(8.2,x+w-Math.max(x,bx)),3.3)}
  speck(g,x,y,w,h,500,['#0002','#fff2'])}

function urUpper(g,base){mattoni(g,0,0,64,128,base);g.fillStyle='#c8a890';g.fillRect(0,0,64,3);g.fillRect(0,31,64,2);
  for(const y of[10,40]){const sc=pick2(urShut);for(const x of[10,41]){g.fillStyle='#e4dccb';g.fillRect(x-2,y-3,17,24);g.fillStyle='#231a14';g.fillRect(x,y,13,19);g.fillStyle='#8aa8c4';g.fillRect(x+1,y+1,5,7);g.fillStyle='#e4dccb';g.fillRect(x+6,y,1.2,19);
      if(rnd()<.4){g.fillStyle=sc;g.fillRect(x,y,13,19);g.fillStyle='#0004';for(let i=y+2;i<y+19;i+=3)g.fillRect(x,i,13,.8)}}}}

function urFacade(base,lower){const t=texOf(64,128,g=>{urUpper(g,base);
  mattoni(g,0,64,64,64,base);g.fillStyle='#d8ccb4';g.fillRect(0,64,64,3);
  const bottega=(fondo,titolo,fg,dentro)=>{g.fillStyle='#e0d6c0';g.beginPath();g.arc(32,94,26,Math.PI,0);g.fill();g.fillRect(6,94,52,34);g.fillStyle='#1a120c';g.fillRect(10,86,44,42);dentro();g.fillStyle=fondo;g.fillRect(5,71,54,11);txt(g,titolo,32,76.8,titolo.length>9?4.8:6,fg,'900')};
  if(lower==='crescia')bottega('#8a1a12','CRESCIA','#fff0c8',()=>{g.fillStyle='#ffd890';g.fillRect(12,88,40,40);for(const [x,y]of[[24,104],[40,108],[31,116]]){g.fillStyle='#d8982c';g.beginPath();g.ellipse(x,y,10,6,0,0,7);g.fill();g.fillStyle='#8a4a14';g.fillRect(x-5,y-1,10,1.5)}});
  else if(lower==='copisteria')bottega('#14305a','COPISTERIA','#fff',()=>{g.fillStyle='#dce8f4';g.fillRect(12,88,40,40);g.fillStyle='#fff';for(let y=96;y<122;y+=7){g.fillRect(18,y,28,5);g.fillStyle='#445';g.fillRect(20,y+2,20,1);g.fillStyle='#fff'}});
  else if(lower==='bar')bottega('#1e4a30','BAR','#f8e0a0',()=>{g.fillStyle='#ffc870';g.fillRect(12,88,40,40);g.fillStyle='#5a2a10';for(let x=16;x<50;x+=8){g.fillRect(x,94,4,12);g.fillRect(x+1,90,2,4)}g.fillStyle='#6a4024';g.fillRect(12,112,40,5)});
  else if(lower==='affitto'){g.fillStyle='#6a4428';g.fillRect(12,84,40,44);g.fillStyle='#4a2e18';g.fillRect(31,84,2,44);g.fillStyle='#fffdf2';g.fillRect(9,90,46,24);txt(g,'AFFITTASI',32,97,6,'#a81410','900');txt(g,'POSTO LETTO',32,105,4.8,'#111','900');txt(g,'400 €',32,111,4.6,'#111','900')}
  else{g.fillStyle='#e0d6c0';g.fillRect(16,86,32,42);g.beginPath();g.arc(32,90,16,Math.PI,0);g.fill();g.fillStyle='#4a2c1a';g.fillRect(20,90,24,38);g.beginPath();g.arc(32,90,12,Math.PI,0);g.fill();g.fillStyle='#1c100a';g.fillRect(31,80,2,48);g.fillStyle='#c89830';g.fillRect(27,108,2,4);g.fillRect(35,108,2,4)}
  g.fillStyle='#9a8474';g.fillRect(0,123,64,5)});t.lay='ur';return t}

function urArch(base){const t=texOf(64,128,g=>{urUpper(g,base);g.clearRect(0,64,64,64);mattoni(g,0,64,64,64,base);g.fillStyle='#d8ccb4';g.fillRect(0,64,64,3);
  g.globalCompositeOperation='destination-out';g.beginPath();g.ellipse(32,92,25,18,0,Math.PI,0);g.lineTo(57,128);g.lineTo(7,128);g.fill();g.globalCompositeOperation='source-over'});t.lay='ur';return t}

// Walls of palace, cathedral and bastions are one picture over their whole height, so the picture is as tall as the
// wall (64 pixels a cell): drawn any shorter, doors and windows come out stretched
const urMuro=(tone,extra,alto=4.4)=>{const H=Math.round(64*alto);return texOf(64,H,g=>{mattoni(g,0,0,64,H,tone);if(extra)extra(g)})};
// a window of the palace: white stone frame, cross mullions
const crociera=(g,x,y,w,h)=>{g.fillStyle='#ece6d6';g.fillRect(x-3,y-4,w+6,h+7);g.fillStyle='#2a2430';g.fillRect(x,y,w,h);g.fillStyle='#ece6d6';g.fillRect(x+w/2-1,y,2,h);g.fillRect(x,y+h*.36,w,2)};
// Palazzo Ducale, from its photographs: white marble below with the portals, tall framed windows above, small ones
// under the eaves and the rows of scaffold holes in the brick
const urPalazzo=portale=>urMuro('#c08a66',g=>{g.fillStyle='#4a2e20';for(let y=14;y<180;y+=17)for(let x=4+(y%34?8:0);x<62;x+=24)g.fillRect(x,y,2.5,2.5);
  crociera(g,26,28,12,14);crociera(g,24,70,16,26);crociera(g,21,128,22,46);
  g.fillStyle='#e6e0d0';g.fillRect(0,188,64,94);g.fillStyle='#0002';for(let y=204;y<282;y+=16)g.fillRect(0,y,64,1);g.fillStyle='#f6f2e6';g.fillRect(0,186,64,7);
  if(portale){g.fillStyle='#f6f2e6';g.fillRect(12,204,40,78);g.fillRect(9,198,46,7);g.fillStyle='#4a2c1a';g.fillRect(19,212,26,70);g.fillStyle='#2e1a0e';g.fillRect(31,212,2,70);for(let y=218;y<276;y+=20)for(const x of[22,36])g.fillRect(x,y,6,14)}
  else{g.fillStyle='#f6f2e6';g.fillRect(22,218,20,26);g.fillStyle='#2a2430';g.fillRect(25,221,14,20);g.fillStyle='#8a8476';for(const x of[29,34])g.fillRect(x,221,1,20)}});
// the flanks of the cathedral are brick: stone cornices and, every other bay, a tall arched window (the white front
// is modelled in 02-3d.js)
const urDuomo=finestra=>urMuro('#b98460',g=>{g.fillStyle='#e0d8c6';g.fillRect(0,12,64,7);g.fillRect(0,150,64,5);
  if(finestra){g.fillStyle='#e0d8c6';g.fillRect(19,62,26,62);g.beginPath();g.arc(32,62,13,Math.PI,0);g.fill();g.fillStyle='#2a3240';g.fillRect(23,63,18,57);g.beginPath();g.arc(32,63,9,Math.PI,0);g.fill()}});

const urUscita=open=>urMuro('#c08a66',g=>{g.fillStyle='#ece6d6';g.fillRect(8,190,48,92);g.fillRect(5,184,54,9);g.fillStyle=open?'#ffc060':'#3a2414';g.fillRect(15,214,34,68);g.beginPath();g.arc(32,216,17,Math.PI,0);g.fill();
  if(open){g.fillStyle='#fff0c0';g.fillRect(25,218,14,64);g.fillStyle='#3a2414';g.fillRect(15,214,6,68);g.fillRect(43,214,6,68)}else{g.fillStyle='#1c1008';g.fillRect(31,200,2,82);for(let y=224;y<278;y+=12)for(const x of[20,26,37,43])g.fillRect(x,y,2,2)}
  crociera(g,22,92,20,40);txt(g,'FE·DUX',32,168,11,'#ece6d6','900')});

const urFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*26-13)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff3'])});

const URCOL=['#c8906a','#bc8262','#d0a078','#b87c5c'];

// run once, in the order listed in main.js
export function avvia(){
URSKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a7cc8');gr.addColorStop(.6,'#9ec6ec');gr.addColorStop(1,'#f0ece0');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<10;i++){g.fillStyle=`rgba(255,255,255,${.3+rnd()*.3})`;g.beginPath();g.ellipse(rnd()*w,10+rnd()*30,20+rnd()*40,4+rnd()*6,0,0,7);g.fill()}
  // the hills of the Montefeltro, two lines of them
  for(const [su,colore]of[[14,'#8aa2b0'],[6,'#5f7c58']]){const hz=h-4;g.fillStyle=colore;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=10)g.lineTo(x,hz-su-Math.sin(x*.017+su)*6-rnd()*2);g.lineTo(w,h);g.fill()}});
Object.assign(DRAW,{
 uft:(g,f)=>{g.fillStyle='#2a4a8a';g.fillRect(25,42,6,18+(f?-3:0));g.fillRect(34,42,6,18+(f?0:-3));g.fillStyle='#c8341a';g.fillRect(21,22,22,22);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#4a2410';g.fillRect(23,5,18,7);g.fillStyle='#16807a';g.fillRect(44,32,14,22);g.fillStyle='#222';g.fillRect(50,22,2,10)},
 ups:(g,f)=>{g.fillStyle='#38343a';g.fillRect(25,44,6,16+(f?-3:0));g.fillRect(34,44,6,16+(f?0:-3));g.fillStyle='#e8e4dc';g.fillRect(21,22,22,24);g.fillStyle='#c81a14';g.fillRect(21,28,22,5);g.fillStyle='#d89878';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#888';g.fillRect(24,6,16,4);g.fillStyle='#fff';g.fillRect(40,6,18,14);g.fillStyle='#c81a14';g.fillRect(40,11,18,4)},
 ucr:(g,f)=>{g.fillStyle='#222228';g.fillRect(25,42,6,18+(f?-3:0));g.fillRect(34,42,6,18+(f?0:-3));g.fillStyle='#34343c';g.fillRect(21,22,22,22);g.fillStyle='#c8a820';g.fillRect(28,22,8,20);g.fillStyle='#e8a888';g.beginPath();g.arc(32,15,8,0,7);g.fill();g.fillStyle='#7a1a1a';g.beginPath();g.ellipse(32,7,12,5,-.2,0,7);g.fill();g.strokeStyle='#111';g.lineWidth=1.6;g.strokeRect(25,12,6,5);g.strokeRect(33,12,6,5)},
 utz:(g,f)=>{g.save();g.translate(32,32);for(let i=0;i<3;i++){g.rotate(f?.45:-.45);g.fillStyle='#fbf8ee';g.fillRect(-12,-16,24,30);g.fillStyle='#667';for(let y=-12;y<10;y+=5)g.fillRect(-8,y,16,1.6)}g.restore()},
 cas:g=>{g.fillStyle='#e8c468';g.beginPath();g.ellipse(32,32,22,18,0,0,7);g.fill();g.fillStyle='#f8e8a8';g.beginPath();g.moveTo(32,32);g.lineTo(54,24);g.lineTo(52,44);g.fill();g.strokeStyle='#b07a2a';g.lineWidth=3;g.beginPath();g.ellipse(32,32,22,18,0,0,7);g.stroke()},
 par:g=>{g.fillStyle='#fff';g.beginPath();g.ellipse(32,30,28,19,0,0,7);g.fill();g.beginPath();g.moveTo(20,44);g.lineTo(14,56);g.lineTo(32,47);g.fill();txt(g,'BLA BLA',32,31,11,'#7a1a1a','900')},
 crs:g=>{g.fillStyle='#d8982c';g.beginPath();g.ellipse(32,40,27,14,0,0,7);g.fill();g.fillStyle='#f0c060';g.beginPath();g.ellipse(32,36,23,10,0,0,7);g.fill();g.fillStyle='#8a4a14';for(const [x,y]of[[22,34],[34,32],[42,38],[28,40]])g.fillRect(x,y,4,2);g.fillStyle='#e87870';g.fillRect(10,42,44,5)},
 vcg:g=>{g.fillStyle='#f4f0e4';g.fillRect(10,40,44,14);g.fillStyle='#e8b040';g.fillRect(14,24,36,18);g.fillStyle='#b83a1a';for(const y of[28,35])g.fillRect(14,y,36,3);g.fillStyle='#f8e8b0';g.fillRect(14,22,36,3)},
 vsc:g=>{g.fillStyle='#d8ecf4';g.fillRect(22,20,20,34);g.fillStyle='#7a0a2a';g.fillRect(24,34,16,18);g.fillStyle='#d8ecf4';g.fillRect(28,8,8,14);g.fillStyle='#8a5a2a';g.fillRect(28,5,8,5)},
 pas:g=>{g.fillStyle='#e8e4da';g.beginPath();g.ellipse(32,42,29,15,0,0,7);g.fill();g.fillStyle='#e8b838';g.beginPath();g.ellipse(32,38,23,9,0,0,7);g.fill();g.strokeStyle='#f8e8a0';g.lineWidth=3;for(const [x,y]of[[20,36],[28,40],[36,35],[44,39]]){g.beginPath();g.moveTo(x,y);g.lineTo(x+6,y+2);g.stroke()}},
 frm:g=>{g.fillStyle='#e8c468';g.fillRect(12,26,40,26);g.fillStyle='#f8e8a8';g.beginPath();g.ellipse(32,26,20,8,0,0,7);g.fill();g.strokeStyle='#b07a2a';g.lineWidth=3;g.strokeRect(12,26,40,26);txt(g,'DOP',32,40,10,'#7a1a12','900')}});
Object.assign(SP,{uft:mk('uft',2),ups:mk('ups',2),ucr:mk('ucr',2),utz:mk('utz',2),cas:mk('cas'),par:mk('par'),crs:mk('crs'),vcg:mk('vcg'),vsc:mk('vsc'),pas:mk('pas'),frm:mk('frm')});
// the student drags a trolley at you, the man from Pesaro and the critic keep their distance, the pages fly
Object.assign(BEH,{uft:'m',ups:'i',ucr:'i',utz:'c'});
Object.assign(ST,{uft:{hp:3,sp:2.2,dmg:8,z:0,hs:1.04,ws:.66},ups:{hp:4,sp:1.5,dmg:8,z:0,hs:1.04,ws:.66},ucr:{hp:3,sp:1.6,dmg:7,z:0,hs:1.04,ws:.66},utz:{hp:2,sp:2.2,dmg:6,z:1.25,hs:.55,ws:.6}});
Object.assign(COLS,{uft:[0xff1a34c8,0xff8a4a2a,0xff7a8016,0xff88a8e8],ups:[0xff141ac8,0xffdce4e8,0xff3a3438,0xff7898d8],ucr:[0xff20a8c8,0xff3c3434,0xff1a1a7a,0xff88a8e8],utz:[0xffeef8fb,0xffffffff,0xff776666],
  cas:[0xff68c4e8,0xffa8e8f8,0xff2a7ab0],par:[0xffffffff,0xff1a1a7a,0xffcccccc]});
CITIES.ur={id:'ur',name:'Urbino',ht:{a:2.6,b:2.6,c:2.6,d:2.6,w:2.4,M:4.4,N:4,X:4.4},wh:{a:2.6,b:2.6,c:2.6,d:2.6,w:1.2,M:4.4,N:4,X:4.4,Z:1},full:'wMNX',noShop:'wMNX',colCol:0xd8b098,day:true,fog:[232,224,214],fogD:36,sunA:.8,
  fogC:0xdfd8d4,fogN:14,fogF:52,bgC:0x9ec6ec,sunI:2.4,sunE:.6,sunC:0xffe4bc,hemiI:1.45,expo:.9,wet:0,lay:'ur',det:urDet,balconi:0,noBalu:true,covSun:()=>.3,facades:'abcd',hazard:'aquiloni',ammoN:25,drop:.45,w:50,h:62,tr:14,
  // Borgo Mercatale is the low corner; the street climbs north-west to Piazzale Roma and south-east to the cathedral
  rilievo:{verso:[-.6,-.8],da:-48,a:-10,alto:2.6,fianco:{verso:[.6,.8],da:40,a:58},riva:{verso:[.8,-.6],da:-18,a:-6},
    // the cathedral and Porta Valbona are each one level piece, like the palace
    case:{piani:[[28,40,35,45],[12,49,15,51]],fianchi:{a:0xc8906a,b:0xbc8262,c:0xd0a078,d:0xb87c5c,w:0xb47e60,M:0xc08a66}}},
  build(){const {m,set,rect,street,portico}=pen();
    // ---- Borgo Mercatale, the gardens under the palace and Porta Valbona
    rect(20,53,25,60,'w');rect(8,50,19,59,'q');
    street([[13,50],[13,46],[16,44],[20,39],[23,33],[26,28],[29,25]],2);        // Via Mazzini
    street([[19,52],[21,49],[24,43],[26,35],[28,29],[29,25]],1);                // Corso Garibaldi
    street([[20,39],[25,41]],1);                                                // a stepped lane between the two
    street([[24,29],[19,32],[15,35],[14,40],[16,44]],1);                        // Via Barocci and Via Volte
    // ---- Piazza della Repubblica with the porticoes of the Collegio Raffaello
    rect(27,23,32,27,'q');rect(33,23,33,27,'p');
    street([[29,24],[35,18],[40,11],[42,6]],2);                                 // Via Cesare Battisti
    // ---- Via Raffaello up to Piazzale Roma, the park and the Fortezza Albornoz
    street([[29,24],[23,18],[18,11],[13,6],[11,4]],2);
    street([[23,18],[28,12],[30,4]],1);street([[30,12],[38,13]],1);street([[30,4],[42,6]],1);
    rect(3,1,13,8,'q');rect(8,3,9,4,'Z');
    rect(4,9,9,20,'=');rect(1,11,3,17,'Z');street([[9,19],[16,24],[24,29]],1);
    // ---- Via Vittorio Veneto to the cathedral, and the eastern lanes
    street([[31,26],[35,29],[37,33],[37,38],[37,40]],2);
    street([[35,29],[40,34],[45,40],[46,47],[43,52],[38,52]],2);
    street([[37,38],[45,40]],1);street([[38,46],[46,47]],1);
    // ---- cathedral, Piazza Duca Federico, Piazza Rinascimento and the palace
    rect(28,40,34,44,'N');rect(35,39,38,45,'q');rect(29,46,38,48,'q');rect(36,49,38,60,'q');
    rect(26,49,35,60,'M');set(35,54,'X');
    street([[38,59],[43,56],[43,52]],1);
    return skin(m,8061,'a','b','c','d')},
  signs:[[11,52,['BORGO','MERCATALE']],[14,48,['PORTA VALBONA']],[22,37,['VIA MAZZINI']],[31,23,['PIAZZA DELLA','REPUBBLICA']],[19,14,['VIA RAFFAELLO','CASA NATALE']],[6,7,['PIAZZALE ROMA']],[6,18,['FORTEZZA','ALBORNOZ']],[39,42,['DUOMO']],[39,55,['PALAZZO DUCALE']],[39,50,['PIAZZA','RINASCIMENTO']]],
  graf:[[17,40,['FUORISEDE','E FUORICORSO']],[25,32,['CERCASI','COINQUILINO']],[34,17,['IL TRENO?','MAI VISTO']],[21,19,['URBINO','CAPOLUOGO!']],[41,36,['28 E LODE','ANZI NO']],[24,45,['SALITA','PURE QUESTA']],[15,9,['ALZA','L’AQUILONE']],[45,44,['LAUREA','O MORTE']],[32,31,['QUI DORMIVA','IL DUCA?']]],
  tex(){stato.seed=77;const F=b=>[urFacade(b,'crescia'),urFacade(b,'copisteria'),urFacade(b,'portone'),urFacade(b,'bar'),urFacade(b,'affitto')],[A,B,C,D]=URCOL;
    return{WT:{a:F(A),b:F(B),c:F(C),d:F(D),w:[urMuro('#b47e60',null,2.4),urMuro('#a87458',null,2.4)],N:[urDuomo(false),urDuomo(true)],M:[urPalazzo(false),urPalazzo(true)],X:[urUscita(false),urUscita(true)]},
      ARCH:[urArch(A),urArch(B),urArch(C)],SHOPS:['crescia','bar','copisteria','portone'].map(k=>texOf(64,64,g=>{const c=urFacade(D,k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[urFacade(B,'portone')],
      plaque:l=>texOf(64,128,g=>{const t=urFacade(A,'portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4efe2';g.fillRect(4,69,56,l[1]?19:12);g.strokeStyle='#7a5a44';g.strokeRect(5.5,70.5,53,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?75+i*7.5:75,s.length>9?4.6:5.6,'#2a1a14','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=urFacade(B,'portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f4ecd8';g.fillRect(0,67,64,57);speck(g,0,67,64,57,400,['#0002','#fff3']);g.save();g.translate(32,94);g.rotate(-.06);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11,y=(i-(l.length-1)/2)*13;txt(g,s,0,y,z,'#111','900');txt(g,s,-.8,y-1,z,i?'#c81a20':'#1a1a1a','900')});g.restore()})}},
  arch:()=>stato.ARCH[0],floors:[urFloor('#b8927a','#7a5e4c',5),urFloor('#c8a890','#8a7060',3),urFloor('#a8886e','#6a5444',6),urFloor('#b8927a','#7a5e4c',5)],outFloor:0,vault:VAULT,sky:URSKY,contorno:{},
  start:{x:12.5,y:57.5,a:-.55},menu:{x:11.5,y:55,a:-.2},exit:{x:35.5,y:54.5,label:'Palazzo Ducale'},
  npcs:[],lights:[],shot:'cas',bolt:'par',hpS:'crs',amS:'frm',icon:'uft',band:['#c8a018','#1a3a8a','#c8a018'],noCorpse:'',
  mus:{bpm:104,bass:[43,50,43,50,48,43,50,43],arp:[[67,71,74,79],[67,71,74,79],[66,69,72,74],[66,69,72,74],[72,76,79,84],[67,71,74,79],[66,69,74,78],[67,71,74,79]]},
  mini(mg,s){mg.fillStyle='#c09878';mg.fillRect(26*s,49*s,10*s,12*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#c81a20';mg.fillRect(35*s-1,54*s-1,s+3,s+3)},
  legend:[['uft','Fuorisede col trolley'],['ups','Il pesarese: «Il capoluogo è Pesaro»'],['ucr','Critico d’arte logorroico'],['utz','Pagine di tesi volanti']],
  kill:{uft:['Torna a casa per le feste, per sempre','Ha perso la corriera','Va a studiare, finalmente'],ups:['Torna al mare','Si tiene il capoluogo e se ne va','La palla di Pomodoro lo aspetta'],ucr:['Ha finito gli aggettivi','Va a spiegare un altro quadro','Recensione ritirata'],utz:['Capitolo cestinato','Il relatore non l’avrebbe letta comunque','Bocciata la bibliografia']},
  brag:['Casciotta per tutti!','Questa è DOP!','Alla salute del Duca!','Prendi il formaggio!','Passo io, permesso!'],
  steal:()=>'',
  col:{mdl:'pennello',sc:.9,lab:'Pennelli',emo:'🖌️',one:'Pennello',many:'pennelli',pts:[[11,54],[8,6],[31,25],[5,15],[37,43],[45,40],[20,39]],
    got:n=>n?`Pennello di Raffaello! Ne mancano ${n}`:'',lines:['È di Raffaello!','Questo vale più di me','Mi dipingo da solo','Non toccare il colore!','Al museo, subito']},
  txt:{tag:'La città del Duca e dei fuorisede',blurb:'Trova 7 pennelli di Raffaello e il palazzo si aprirà.',
    go:'Su, in salita!',coverS:'Al riparo',coverT:'Sotto i portici',ammo:'Casciotta',noAmmo:'Casciotta finita! Cerca una forma intera',ammoPick:'Forma di casciotta: +25',hpPick:'+30 salute',
    hpPickK:{h:'Crescia sfogliata! +30 salute',f:'Vincisgrassi! +30 salute',s:'Vino di visciole! +30 salute'},full:'Passatelli in brodo: salute piena!',
    obj:n=>`Trova ancora ${n} pennelli per aprire il palazzo`,open:'Il Palazzo Ducale è aperto: entra dal portone',opened:'Sette pennelli! Il Duca ti apre il palazzo',all:'Tutti sistemati: resta solo la salita',
    winT:'Urbino ai tuoi piedi',win:(tm,k,t)=>`Sei entrato a Palazzo Ducale in ${tm}, con 7 pennelli e ${k} nemici eliminati su ${t}. Il Duca approva di profilo.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. Anche Raffaello è andato a Roma. Riprova.`}};
furnish(CITIES.ur,{seed:8061,props:{views:[[11.5,55,-.2]]},
  coll:[[11,54],[8,6],[31,25],[5,15],[37,43],[45,40],[20,39]],
  foes:[['uft',9],['ups',7],['ucr',7],['utz',8]],pick:[['h',5],['f',4],['s',3],['r',2],['a',22]],lamps:28,sgombro:(x,y)=>(x>7&&x<21&&y>49&&y<60)||(x<11&&y<9),
  obs(ob){
    ob('urobelisco',37.5,56.5,.3,2.6,.7);
    for(const [x,y]of[[28.4,24.4],[31.4,26.4]])ob('urtavolo',x,y,.25,.7,.7)}});
}

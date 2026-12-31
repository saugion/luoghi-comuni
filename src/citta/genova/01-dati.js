import {stato} from '../../stato.js';
import {rnd, texOf, hex, speck, txt, texLater} from '../../motore/01-opzioni.js';
import {VAULT, SKYW, SKYH, DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {pick2} from '../palermo/01-dati.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {COLS} from '../../motore/05-logica.js';
import {OPEN, pen, skin, furnish} from '../piante/01-comune.js';
import {fBox, mulC, warm} from '../../motore/06-render-base.js';

export let GEWATER;
let GESKY;
// ================= Genova: textures, sprites and the city =================
// Plan after the street map (ArcGIS World_Street_Map, 8.920-8.938 E, 44.402-44.414 N), north up, about 20 map pixels a cell.
// The Lanterna (2 km to the west) and Boccadasse (3 km to the east) are brought to the edges of the old town.
const geShut=['#2f6a48','#2f6a48','#3a7a5a','#6a3a22'];

// Genoa's house fronts are flat, with green shutters and a slate cornice: no balconies (so the old ladies' windows stay in sight)
function geDet(D,RL,RF,x,y,dx,dy,h,l,eave){const w=warm(l),st=mulC([.95,.9,.78],w),gr=mulC([.2,.44,.3],w),slate=mulC([.34,.35,.4],w);
  for(let k=1;k<Math.floor(h);k++){const yt=k+1;for(const r of[10,40])for(const wx of[10,41]){const a=wx/64,b=(wx+13)/64,top=yt-r/64,bot=yt-(r+19)/64;
      fBox(D,x,y,dx,dy,a-.05,b+.05,top,top+.035,0,.05,st);fBox(D,x,y,dx,dy,a-.05,b+.05,bot-.03,bot,0,.07,st);
      if((x*7+y*13+k+wx+r)%3){fBox(D,x,y,dx,dy,a-.075,a-.012,bot,top,0,.028,gr);fBox(D,x,y,dx,dy,b+.012,b+.075,bot,top,0,.028,gr)}}}
  if(eave)fBox(D,x,y,dx,dy,0,1,h-.09,h,0,.13,slate)}

// the painted house fronts: windows with green shutters, and the false frames Genoa paints around them
function geUpper(g,base){g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,900,['#0002','#fff2','#0001','#6a3a2a18']);
  g.fillStyle='#f4ead0';g.fillRect(0,0,64,4);g.fillStyle='#0003';g.fillRect(0,4,64,1.5);
  for(const y of[10,40]){const sc=pick2(geShut);for(const x of[10,41]){g.fillStyle='#f4e6c4';g.fillRect(x-2.5,y-3,18,25);g.fillStyle=hex(base,-40);g.fillRect(x-1.5,y-2,16,23);
      g.fillStyle='#f4e6c4';g.beginPath();g.moveTo(x-3,y-3);g.lineTo(x+6.5,y-8);g.lineTo(x+16,y-3);g.fill();
      const shut=rnd()<.4;g.fillStyle=shut?sc:'#202a34';g.fillRect(x,y,13,19);
      if(shut){g.fillStyle='#0004';for(let i=y+1;i<y+19;i+=2)g.fillRect(x,i,13,.7);g.fillRect(x+6,y,.8,19)}else{g.fillStyle='#8fb0c8';g.fillRect(x+1,y+1,5,6);g.fillStyle=sc;g.fillRect(x-5,y,4,19);g.fillRect(x+14,y,4,19)}
      g.fillStyle='#d8d0c0';g.fillRect(x-3,y+20,19,2);if(rnd()<.2){g.fillStyle='#b8602a';g.fillRect(x+3,y+15,6,4);g.fillStyle='#4a8a3a';g.fillRect(x+2,y+11,8,4)}}}}

function geFacade(base,lower){const t=texOf(64,128,g=>{geUpper(g,base);
  // the slate and marble of the ground floor
  g.fillStyle='#8a8a90';g.fillRect(0,64,64,64);speck(g,0,64,64,64,400,['#0003','#fff3']);g.fillStyle='#f4ead0';g.fillRect(0,64,64,3);
  const shop=(bg,title,fg,fill)=>{g.fillStyle='#f0ece0';g.fillRect(7,73,50,55);g.fillStyle='#1a120c';g.fillRect(10,82,44,46);fill();g.fillStyle=bg;g.fillRect(6,70,52,9);txt(g,title,32,74.8,title.length>11?4.4:5.4,fg,'900')};
  if(lower==='foca')shop('#c8782a','FOCACCERIA','#fff4d0',()=>{g.fillStyle='#f0d8a0';g.fillRect(12,84,40,44);for(let i=0;i<4;i++){g.fillStyle='#d89c30';g.fillRect(15+(i%2)*18,89+(i/2|0)*17,16,11);g.fillStyle='#a86a18';for(let k=0;k<6;k++)g.fillRect(17+(i%2)*18+(k%3)*5,91+(i/2|0)*17+(k/3|0)*4,2,2)}});
  else if(lower==='pesto')shop('#1a6a34','DROGHERIA','#fff',()=>{g.fillStyle='#e8e0c0';g.fillRect(12,84,40,44);for(let i=0;i<12;i++){g.fillStyle='#3a8a2a';g.fillRect(14+(i%4)*9.6,90+(i/4|0)*12,7,9);g.fillStyle='#c8a048';g.fillRect(14+(i%4)*9.6,88+(i/4|0)*12,7,2)}});
  else if(lower==='fritto')shop('#1a4a8a','SCIAMADDA','#fff',()=>{const gr=g.createLinearGradient(0,82,0,128);gr.addColorStop(0,'#ffe0a0');gr.addColorStop(1,'#a8682a');g.fillStyle=gr;g.fillRect(12,84,40,44);g.fillStyle='#5a2418';g.fillRect(16,96,32,26);g.fillStyle='#ff9020';g.beginPath();g.arc(32,122,12,Math.PI,0);g.fill()});
  else if(lower==='banco')shop('#3a3a40','BANCO DEI PEGNI','#ffd23a',()=>{g.fillStyle='#4a4a52';g.fillRect(12,84,40,44);g.fillStyle='#888';for(let x=14;x<52;x+=5)g.fillRect(x,82,1.6,46)});
  else if(lower==='portone'){g.fillStyle='#f0ece0';g.fillRect(14,78,36,50);g.beginPath();g.arc(32,90,18,Math.PI,0);g.fill();g.fillStyle='#3a4a3a';g.fillRect(18,90,28,38);g.beginPath();g.arc(32,90,14,Math.PI,0);g.fill();g.fillStyle='#141c14';g.fillRect(31,78,2,50);g.fillStyle='#c9a24a';g.beginPath();g.arc(28,104,1.6,0,7);g.arc(36,104,1.6,0,7);g.fill()}
  else{for(let y=67;y<124;y+=10){g.fillStyle=(y/10|0)%2?'#e8e4d8':'#4a4a54';g.fillRect(0,y,64,10)}g.fillStyle='#1e1810';g.fillRect(22,90,20,38);g.beginPath();g.arc(32,90,10,Math.PI,0);g.fill()}
  g.fillStyle='#5a5a62';g.fillRect(0,124,64,4)});t.lay='ge';return t}

// the porticoes of Sottoripa and Via XX Settembre
function geArch(base){const t=texOf(64,128,g=>{geUpper(g,base);g.clearRect(0,64,64,64);g.fillStyle='#d8d4cc';g.fillRect(0,64,64,64);g.fillStyle='#f4ead0';g.fillRect(0,64,64,4);g.fillStyle='#6a6a72';g.fillRect(0,121,10,7);g.fillRect(54,121,10,7);
  g.globalCompositeOperation='destination-out';g.beginPath();g.arc(32,94,23,Math.PI,0);g.lineTo(55,128);g.lineTo(9,128);g.fill();g.globalCompositeOperation='source-over'});t.lay='ge';return t}

const geStone=(tone,extra)=>texOf(64,128,g=>{g.fillStyle=tone;g.fillRect(0,0,64,128);for(let y=0;y<128;y+=8)for(let x=((y/8)%2)*-8;x<64;x+=16){g.fillStyle=hex(tone,(rnd()*20-10)|0);g.fillRect(x+.5,y+.5,15,7)}speck(g,0,0,64,128,900,['#0002','#fff3']);if(extra)extra(g)});
// the black and white bands of San Lorenzo
const geStripes=extra=>texOf(64,128,g=>{for(let y=0;y<128;y+=10){g.fillStyle=(y/10)%2?'#34343c':'#ece6d8';g.fillRect(0,y,64,10)}speck(g,0,0,64,128,700,['#0002','#fff2']);if(extra)extra(g)});

const geDoor=open=>geStone('#d8d0bc',g=>{g.fillStyle='#f4f0e4';g.fillRect(8,54,48,74);g.beginPath();g.arc(32,62,24,Math.PI,0);g.fill();
  g.fillStyle=open?'#ffc060':'#26343a';g.fillRect(13,68,38,60);g.beginPath();g.arc(32,68,19,Math.PI,0);g.fill();
  if(open){g.fillStyle='#fff0c0';g.fillRect(24,72,16,56);g.fillStyle='#26343a';g.fillRect(13,68,7,60);g.fillRect(44,68,7,60)}else{g.fillStyle='#101a1e';g.fillRect(31,52,2,76);g.fillStyle='#5a6a70';for(let y=74;y<124;y+=10)for(let x=17;x<48;x+=8)g.fillRect(x,y,2,2)}
  txt(g,'LA LANTERNA',32,30,6,'#3a2a20','900')});

const geFloor=(tone,line,cells)=>texOf(64,64,g=>{g.fillStyle=line;g.fillRect(0,0,64,64);const s=64/cells;for(let y=0;y<cells;y++)for(let x=-1;x<cells;x++){g.fillStyle=hex(tone,(rnd()*20-10)|0);g.fillRect(x*s+(y%2)*s/2+.6,y*s+.6,s-1.2,s-1.2)}speck(g,0,0,64,64,600,['#0002','#fff3'])});

// the hills behind the city: terraces of tall painted houses climbing them, thinning out towards the forts on the crests.
// The sky is stretched round a wide cylinder, so a house is only a few pixels of it
function geColline(g,w,hz){
  const tinte=['#e8b878','#d9785a','#efe0b0','#e8a890','#c8d0b0','#f0ead8','#d8a050'];
  for(const [verde,amp,base,velo]of[['#8aa89a',22,14,.45],['#5f8a6a',14,6,.15]]){
    const cima=x=>hz-base-Math.abs(Math.sin(x*.011+amp))*amp;
    g.fillStyle=verde;g.beginPath();g.moveTo(0,hz+6);for(let x=0;x<=w;x+=8)g.lineTo(x,cima(x));g.lineTo(w,hz+6);g.fill();
    for(let y=hz-30;y<=hz+4;y+=3.2)for(let x=rnd()*4;x<w-4;x+=3.4+rnd()*2.4){
      const l=2.6+rnd()*1.4,a=2.4+rnd()*1.8,su=y-a,alto=(hz-y)/(hz-cima(x));
      if(su<cima(x+l/2)+1||rnd()<alto*.9)continue;
      g.fillStyle=tinte[rnd()*tinte.length|0];g.fillRect(x,su,l,a);
      g.fillStyle='#9a5a48';g.fillRect(x-.2,su-.5,l+.4,.7);
      g.fillStyle='#3a4650';for(let v=su+.7;v<y-.6;v+=1.2)for(let u=x+.5;u<x+l-.6;u+=1.1)g.fillRect(u,v,.45,.6);
      g.globalAlpha=velo;g.fillStyle=verde;g.fillRect(x-.2,su-.5,l+.4,a+.5);g.globalAlpha=1}
    // a fort on each other crest: a low wall with its battlements
    for(let n=1;n<5;n+=2){const x=((n+.5)*Math.PI-amp)/.011,y=cima(x);if(x>w-12)continue;g.fillStyle='#b8a890';g.fillRect(x-6,y-2,12,3);g.fillRect(x-2,y-4.5,4,3);for(let u=-6;u<6;u+=2.4)g.fillRect(x+u,y-3,1.2,1)}}}

// run once, in the order listed in main.js
export function avvia(){
GEWATER=texOf(64,64,g=>{g.fillStyle='#1c5a86';g.fillRect(0,0,64,64);for(let i=0;i<90;i++){g.fillStyle=rnd()<.5?'#3a88ae':'#124468';g.fillRect(rnd()*64,rnd()*64,3+rnd()*9,1.2)}});
GESKY=texLater(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#3a7ac0');gr.addColorStop(.55,'#8ab8de');gr.addColorStop(.9,'#dde9ee');gr.addColorStop(1,'#ece8da');g.fillStyle=gr;g.fillRect(0,0,w,h);
  for(let i=0;i<14;i++){g.fillStyle=`rgba(255,255,255,${.25+rnd()*.3})`;g.beginPath();g.ellipse(rnd()*w,14+rnd()*34,30+rnd()*60,5+rnd()*7,0,0,7);g.fill()}
  geColline(g,w,h-6)});
Object.assign(DRAW,{
 ve:(g,f)=>{g.fillStyle='#5a3420';g.fillRect(10,4,44,56);g.fillStyle='#1a1008';g.fillRect(15,9,34,42);g.fillStyle='#522460';g.fillRect(21,32,22,19);g.fillStyle='#d8906a';g.beginPath();g.arc(32,24,8,0,7);g.fill();g.fillStyle='#d8d4d0';g.beginPath();g.arc(32,21,9,Math.PI,0);g.fill();g.beginPath();g.arc(32,12,4,0,7);g.fill();g.fillStyle='#111';g.fillRect(28,23,3,2);g.fillRect(34,23,3,2);g.fillStyle='#8a929c';g.beginPath();g.moveTo(34,f?36:40);g.lineTo(52,f?36:40);g.lineTo(49,f?52:56);g.lineTo(37,f?52:56);g.fill();g.fillStyle='#c8c0b0';g.fillRect(8,50,48,6)},
 cm:(g,f)=>{g.fillStyle='#283248';g.fillRect(23,44,8,16+(f?-3:0));g.fillRect(34,44,8,16+(f?0:-3));g.fillStyle='#f4f4f0';g.fillRect(20,22,24,24);g.fillStyle='#c81a14';for(let y=25;y<44;y+=5)g.fillRect(20,y,24,2);g.fillStyle='#a86844';g.beginPath();g.arc(32,14,7,0,7);g.fill();g.fillStyle='#14244a';g.beginPath();g.arc(32,11,8,Math.PI,0);g.fill();g.fillStyle='#b88c50';g.beginPath();g.ellipse(48,18,11,15,.3,0,7);g.fill();g.fillStyle='#8a5a28';g.fillRect(8,32,14,13)},
 fo:(g,f)=>{g.fillStyle='#5a5e66';g.fillRect(23,44,8,16+(f?-3:0));g.fillRect(34,44,8,16+(f?0:-3));g.fillStyle='#f4f4f0';g.beginPath();g.ellipse(31,33,14,14,0,0,7);g.fill();g.fillStyle='#2a6a38';g.fillRect(24,30,14,17);g.fillStyle='#e8906a';g.beginPath();g.arc(31,16,8,0,7);g.fill();g.fillStyle='#fff';g.fillRect(25,4,12,8);g.fillStyle='#141010';g.fillRect(26,18,10,3);g.strokeStyle='#c8904a';g.lineWidth=4;g.beginPath();g.moveTo(48,44);g.lineTo(f?52:49,16);g.stroke();g.fillStyle='#c8904a';g.fillRect(f?45:42,3,14,14)},
 br:(g,f)=>{g.fillStyle='#322e24';g.fillRect(24,44,7,16+(f?-3:0));g.fillRect(34,44,7,16+(f?0:-3));g.fillStyle='#484030';g.fillRect(21,22,22,24);g.fillStyle='#d8a080';g.beginPath();g.arc(32,14,8,0,7);g.fill();g.fillStyle='#28241e';g.fillRect(23,6,20,5);g.strokeStyle='#222';g.lineWidth=1;g.strokeRect(26,12,5,4);g.strokeRect(33,12,5,4);g.fillStyle='#6a2a10';g.beginPath();g.ellipse(32,35,9,8,0,0,7);g.fill();g.fillStyle='#e8b840';g.fillRect(28,26,8,3)},
 pst:g=>{g.fillStyle='#4a9a24';for(const [x,y,r]of[[32,34,15],[21,28,7],[45,30,8],[26,48,6],[43,46,7],[36,16,5]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}g.fillStyle='#8ad04a';g.beginPath();g.arc(27,29,5,0,7);g.fill()},
 trf:g=>{g.strokeStyle='#e8c870';g.lineWidth=7;g.lineCap='round';for(const [x,y,a]of[[20,22,.5],[40,18,-.6],[30,36,1.4],[46,40,.2],[18,46,-.9]]){g.beginPath();g.moveTo(x-Math.cos(a)*8,y-Math.sin(a)*8);g.quadraticCurveTo(x+4,y+4,x+Math.cos(a)*8,y+Math.sin(a)*8);g.stroke()}},
 pst2:g=>{g.fillStyle='#d8a058';g.fillRect(28,14,8,28);g.beginPath();g.arc(32,46,13,0,7);g.fill();g.beginPath();g.arc(32,13,7,0,7);g.fill()},
 fcc:g=>{g.fillStyle='#d89c30';g.fillRect(10,20,44,28);g.fillStyle='#f0c060';g.fillRect(13,23,38,22);g.fillStyle='#a86a18';for(let y=27;y<44;y+=8)for(let x=18;x<50;x+=9){g.beginPath();g.arc(x,y,2.4,0,7);g.fill()}},
 pdp:g=>{g.fillStyle='#e8dcc0';g.fillRect(17,24,30,34);g.fillStyle='#2a7a24';g.fillRect(20,32,24,23);g.fillStyle='#c8a048';g.fillRect(15,18,34,8);txt(g,'PESTO',32,43,8,'#fff','900')},
 cap:g=>{g.fillStyle='#f4f4f0';g.beginPath();g.moveTo(14,26);g.lineTo(50,26);g.lineTo(44,54);g.lineTo(20,54);g.fill();g.strokeStyle='#f4f4f0';g.lineWidth=5;g.beginPath();g.arc(50,38,8,-1.4,1.4);g.stroke();g.fillStyle='#c89060';g.beginPath();g.ellipse(32,26,18,5,0,0,7);g.fill();g.fillStyle='#d89c30';g.fillRect(27,8,10,20)},
 sec:g=>{g.fillStyle='#8a929c';g.beginPath();g.moveTo(14,20);g.lineTo(50,20);g.lineTo(44,54);g.lineTo(20,54);g.fill();g.fillStyle='#4aa0e0';g.beginPath();g.ellipse(32,20,18,6,0,0,7);g.fill()},
 csc:g=>{g.fillStyle='#b07a38';g.fillRect(12,18,40,36);g.strokeStyle='#6a4418';g.lineWidth=4;g.strokeRect(14,20,36,32);g.beginPath();g.moveTo(14,20);g.lineTo(50,52);g.stroke()},
 mzz:g=>{for(let i=0;i<3;i++){g.fillStyle=i%2?'#8ad08a':'#5ab868';g.fillRect(8+i*2,42-i*12,46,13);g.fillStyle='#f4ecc8';g.fillRect(26+i*2,42-i*12,10,13)}txt(g,'500',18,23,8,'#1a4a24','900')}});
Object.assign(SP,{ve:mk('ve',2),cm:mk('cm',2),fo:mk('fo',2),br:mk('br',2),pst:mk('pst'),trf:mk('trf'),pst2:mk('pst2'),fcc:mk('fcc'),pdp:mk('pdp'),cap:mk('cap'),sec:mk('sec'),csc:mk('csc'),mzz:mk('mzz')});
// the old lady and the docker hold their ground and throw ('i'), the baker runs at you, the tight-fisted one picks your pockets
Object.assign(BEH,{ve:'i',cm:'i',fo:'m',br:'w'});
Object.assign(ST,{ve:{hp:2,sp:0,dmg:8,z:.82,hs:.62,ws:.7},cm:{hp:4,sp:1.4,dmg:8,z:0,hs:1.05,ws:.7},fo:{hp:4,sp:2.1,dmg:9,z:0,hs:1.1,ws:.65},br:{hp:3,sp:2.3,dmg:4,z:0,hs:1,ws:.55}});
Object.assign(COLS,{ve:[0xff602452,0xffd8d4d0,0xff6a92d8,0xffe0a060],cm:[0xfff0f4f4,0xff141ac8,0xff508cb8,0xff28344a],fo:[0xfff0f4f4,0xff30a0d8,0xff386a2a,0xff60c8f0],br:[0xff304048,0xff105878,0xff40b8e8,0xffd8e0e8],
  pst:[0xff24a04a,0xff4ad08a,0xff187a2a,0xff80e8c0],csc:[0xff38689a,0xff20486a,0xff508cb8,0xff283850],sec:[0xffe0b050,0xfffff0d0,0xffd89030,0xffffffff]});
CITIES.ge={id:'ge',name:'Genova',ht:{w:2.4,M:4.6,X:4},wh:{a:3.2,b:3.2,c:3.2,d:3.2,w:2.4,M:4.6,X:4,W:.4},full:'wMX',noShop:'wMX',colCol:0xd8d4cc,day:true,
  bassi:[[53,35,54,36]],   // the fountain of De Ferrari: you see over it
  // the hill, as in the real town: flat along the harbour and by the sea, up through the caruggi to Piazza De Ferrari
  // (nearly level), then higher still to Castelletto in the north-east. The rules of the slopes are in
  // motore/28-rilievo.js; here only the heights, the two monuments wider than their cells and Genoa's stone
  rilievo:{verso:[.94,-.34],da:21,a:40,alto:7,primo:.45,riva:{verso:[0,-1],da:-54,a:-40},fianco:{verso:[.55,-.83],da:10,a:30},
    case:{inMezzo:true,piani:[[39,30,46,35],[46,44,53,46]],fianchi:{a:0xd8883a,b:0xc2523a,c:0xe8b84a,d:0xd88a72}}},fog:[206,222,230],fogD:34,sunA:.9,sunE:.55,
  fogC:0xd2e0e6,fogN:14,fogF:52,bgC:0x8ab8de,sunI:2.3,hemiI:1.45,expo:.9,wet:0,lay:'ge',det:geDet,covSun:()=>.3,facades:'abcd',hazard:'macaia',wz:.3,ammoN:25,drop:.45,w:68,h:64,tr:14,
  build(){const {m,set,rect,street,portico}=pen();
    const poly=(pts,c)=>{for(let y=1;y<stato.MH-1;y++)for(let x=1;x<stato.MW-1;x++){let n=0;const px=x+.5,py=y+.5;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [ax,ay]=pts[i],[bx,by]=pts[j];if((ay>py)!==(by>py)&&px<(bx-ax)*(py-ay)/(by-ay)+ax)n^=1}if(n)set(x,y,c)}};
    // ---- the Porto Antico and the open sea, west and south of the old town
    poly([[0,0],[20,0],[23,6],[27,15],[27,24],[26,33],[24,39],[26,45],[31,51],[36,56],[43,59],[50,59],[52,56],[57,55],[60,60],[68,61],[68,64],[0,64]],'W');
    // the Molo Vecchio with the cotton warehouses, the piers of the Porto Antico
    rect(11,31,24,35,'q');rect(17,36,24,39,'q');rect(8,34,11,35,'q');
    rect(9,21,27,22,'q');                                                  // Ponte Spinola, to the Aquarium
    rect(17,14,29,15,'q');                                                 // Ponte Calvi
    rect(20,27,27,28,'q');                                                 // Calata Cattaneo, by the Bigo
    // ---- the Lanterna on its rock, reached along the mole
    rect(2,45,10,53,'q');street([[13,35],[9,40],[6,45]],2);rect(3,47,6,50,'w');set(6,48,'X');
    // ---- the sea road: Via Gramsci and the porticoes of Sottoripa
    portico([[23,3],[27,9],[29,16],[30,23],[29,29],[28,34],[27,39]],2);
    // ---- the caruggi, one cell wide
    street([[23,3],[29,4],[33,6]],1);street([[26,8],[33,9],[37,7]],1);street([[28,12],[34,11],[40,13]],1);
    street([[33,6],[35,13],[34,19],[35,25]],1);                              // Via San Luca
    street([[37,7],[40,13],[39,19],[42,23]],1);street([[30,17],[35,16],[39,19]],1);
    street([[30,21],[35,23],[39,19],[44,18]],1);                              // Via della Maddalena
    street([[35,25],[42,23],[47,21],[49,17]],1);                              // Via degli Orefici and Via Luccoli
    street([[44,18],[47,21],[46,28],[50,33]],1);street([[42,23],[46,28],[44,32]],1);
    street([[35,25],[37,29],[41,27],[46,28]],1);street([[30,26],[35,25]],1);
    street([[29,30],[37,35],[46,40]],1);                                      // Via di Canneto il Lungo
    street([[28,33],[33,38],[39,42],[43,42]],1);                              // Via dei Giustiniani
    street([[27,37],[32,42],[37,45],[39,50]],1);                              // Via di San Bernardo
    street([[33,31],[31,35],[33,38],[32,42]],1);street([[39,37],[36,40],[37,45]],1);street([[43,42],[41,47],[39,50],[43,54]],1);
    street([[46,40],[49,45],[45,48],[43,54]],1);street([[29,39],[30,45],[35,49],[39,50]],1);street([[37,45],[41,47],[45,48]],1);
    street([[28,34],[29,39],[32,42]],1);
    // ---- the creuze that climb to the belvedere of Castelletto
    rect(46,3,53,6,'q');street([[40,5],[43,7],[47,6]],1);street([[51,17],[51,12],[53,9],[52,6]],1);
    // ---- the wide streets
    street([[26,29],[32,29],[38,34],[44,36],[50,36]],2);                       // Via San Lorenzo, past the cathedral to De Ferrari
    street([[37,7],[41,13],[46,15],[51,17]],2);                                // Via Garibaldi
    street([[33,4],[40,5],[46,10],[51,17],[53,24],[54,34]],2);                 // Largo della Zecca, Via Roma
    portico([[54,38],[60,41],[65,44]],2);                                      // Via XX Settembre
    street([[50,39],[49,45],[46,49]],1);street([[46,49],[48,54],[44,57],[39,53]],1);   // up to Porta Soprana and Piazza di Sarzano
    // ---- the squares
    rect(31,6,32,7,'q');rect(27,22,32,26,'q');                                 // Piazza Caricamento
    rect(38,35,39,39,'q');rect(38,35,44,36,'q');                               // the steps of San Lorenzo
    rect(40,30,45,34,'M');rect(38,30,39,34,'q');                                // the cathedral, its front to the west
    rect(50,32,58,41,'q');rect(53,35,54,36,'Z');                                // Piazza De Ferrari and its fountain
    rect(45,37,48,39,'Z');                                                      // Palazzo Ducale
    rect(50,29,52,32,'Z');                                                      // Teatro Carlo Felice, front to the square
    rect(45,43,54,46,'q');rect(46,44,47,45,'Z');rect(51,44,52,45,'Z');           // Porta Soprana and its two towers
    rect(30,23,31,24,'Z');                                                      // Palazzo San Giorgio
    rect(13,19,19,20,'Z');rect(9,23,19,23,'q');                                  // the Aquarium beside its pier
    rect(21,29,23,30,'q');rect(21,29,21,29,'Z');                                 // the Bigo
    // ---- Corso Italia and Boccadasse, the fishing village with its little beach
    street([[65,44],[64,50],[61,53],[58,54]],2);street([[48,54],[54,52],[61,53]],2);
    rect(54,52,62,55,'q');rect(53,49,66,51,'.');street([[56,49],[55,54]],1);rect(57,49,59,50,'a');rect(62,49,63,50,'b');
    return skin(m,4471,'a','b','c','d')},
  signs:[[50,31,['PIAZZA','DE FERRARI']],[37,29,['SAN','LORENZO']],[52,46,['PORTA','SOPRANA']],[44,13,['VIA','GARIBALDI']],[32,22,['PIAZZA','CARICAMENTO']],[34,15,['VIA','SAN LUCA']],[31,13,['SOTTORIPA','']],[30,32,['PORTO','ANTICO']],[58,48,['BOCCADASSE','']],[58,39,['VIA XX','SETTEMBRE']],[36,44,['VIA SAN','BERNARDO']],[40,22,['VIA','OREFICI']],[49,8,['CASTELLETTO','']]],
  graf:[[36,21,['BELIN!']],[33,34,['MUGUGNO','LIBERO']],[41,45,['IL PESTO COL','FRULLATORE','È REATO']],[31,41,['TORTA DI RISO?','FINITA!']],[37,17,['CHI OFFRE?','...']],[50,22,['SPENDI MENO,','SPENDI GENOVA']],[35,9,['SAMPDORIA','O GENOA?']],[47,52,['CHI VA CIAN','VA SAN']],[29,44,['FOCACCIA NEL','CAPPUCCINO']]],
  tex(){stato.seed=88;const F=b=>[geFacade(b,'foca'),geFacade(b,'pesto'),geFacade(b,'portone'),geFacade(b,'fritto'),geFacade(b,'banco'),geFacade(b,'strisce')];
    return{WT:{a:F('#d8883a'),b:F('#c2523a'),c:F('#e8b84a'),d:F('#d88a72'),w:[geStone('#b8b0a0'),geStone('#aca494'),geStone('#c4bcac')],
        M:[geStripes(),geStripes(g=>{g.fillStyle='#ece6d8';for(const x of[14,40]){g.fillRect(x-2,30,14,30);g.beginPath();g.arc(x+5,30,7,0,7);g.fill()}g.fillStyle='#20262e';for(const x of[14,40]){g.fillRect(x+1,32,8,24);g.beginPath();g.arc(x+5,32,4,Math.PI,0);g.fill()}})],X:[geDoor(false),geDoor(true)]},
      ARCH:[geArch('#d8883a'),geArch('#e8b84a')],SHOPS:['foca','pesto','fritto','banco'].map(k=>texOf(64,64,g=>{const c=geFacade('#e8b84a',k).c;g.drawImage(c,0,c.height/2,c.width,c.height/2,0,0,64,64)})),
      water:[geFacade('#c2523a','strisce')],
      plaque:l=>texOf(64,128,g=>{const t=geFacade('#e8b84a','portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#f8f4ea';g.fillRect(6,41,52,l[1]?19:12);g.strokeStyle='#8a1a1a';g.strokeRect(7.5,42.5,49,l[1]?16:9);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?47+i*7.5:47,s.length>9?4.6:5.6,'#2a1a14','900'))}),
      graffiti:l=>texOf(64,128,g=>{const t=geFacade('#d8883a','portone');g.drawImage(t.c,0,0,64,128);g.fillStyle='#e8e0cc';g.fillRect(0,67,64,57);speck(g,0,67,64,57,400,['#0002','#fff3']);g.save();g.translate(32,94);g.rotate(-.07);l.forEach((s,i)=>{if(!s)return;const z=s.length>12?5:s.length>9?6:s.length>6?8:11,y=(i-(l.length-1)/2)*13;txt(g,s,0,y,z,'#111','900');txt(g,s,-.8,y-1,z,i?'#c81a20':'#1a3ab8','900')});g.restore()})}},
  arch:(x,y)=>stato.ARCH[hsh(x,y)%2],floors:[geFloor('#b4aca0','#807868',5),geFloor('#c8c4bc','#8a8680',3),geFloor('#c0b4a0','#8a7e6a',4),geFloor('#b4aca0','#807868',4),GEWATER],outFloor:0,vault:VAULT,sky:GESKY,
  start:{x:28.5,y:23.5,a:0},menu:{x:49.5,y:36.5,a:0},exit:{x:6.5,y:48.5,label:'Lanterna'},
  npcs:[],lights:[],shot:'pst',bolt:'csc',hpS:'fcc',amS:'pdp',icon:'br',band:['#f4f4f2','#c81a20','#f4f4f2'],noCorpse:'',
  mus:{bpm:104,bass:[43,43,48,50,43,47,50,43],arp:[[67,71,74,71],[67,71,76,74],[72,76,79,76],[74,78,81,78],[67,71,74,79],[71,74,79,74],[74,78,81,84],[67,71,74,71]]},
  mini(mg,s){mg.fillStyle='#ece6d8';mg.fillRect(40*s,30*s,6*s,5*s);mg.fillStyle='#f4f4f4';mg.fillRect(3*s,47*s,4*s,4*s);mg.fillStyle='#6ad0ff';mg.fillRect(53*s,35*s,2*s,2*s);mg.fillStyle=stato.doorOpen?'#2fd27a':'#c81a20';mg.fillRect(6*s-1,48*s-1,s+3,s+3)},
  legend:[['ve','Vecchietta del mugugno'],['cm','Camallo del porto'],['fo','Focacciaio offeso'],['br','Genovese col braccino corto']],
  kill:{ve:['La vecchietta richiude le persiane','Mugugno sospeso fino a nuovo ordine','Il secchio è finito, per oggi'],cm:['Il camallo va in pausa','Sciopero del porto!','Caffè scaricato, turno finito'],fo:['Il focacciaio torna al forno','Ha ammesso: nel cappuccino è meglio','Pala sequestrata'],br:['Ha mollato l’osso, e pure il resto','Questa la paga lui, miracolo!','Braccino allungato a forza'],cg:['Il cinghiale torna nel Bisagno','Un cinghiale in meno sul lungomare']},
  brag:['Belin, levati!','Sto lavorando, belin!','Occhio alla cassa!','Caffè fresco di giornata!','Ma vatene a ramengo!'],
  boarHit:['Un cinghiale del Bisagno ti ha preso in pieno!','Grunf! Il cinghiale va al mare'],
  steal:(n,q)=>n?`Il braccino ti ha preso ${n} colpi: «${q}»`:'«Non hai niente? Meglio, non mi devi niente»',
  col:{mdl:'mazzo',sc:.9,lab:'Mazzette',emo:'💶',one:'Mazzo di banconote',many:'mazzi di banconote',pts:[[34,20],[46,29],[33,39],[57,54],[11,22],[62,43],[40,6]],
    got:n=>n?`Banconote recuperate! Mancano ${n} mazzi`:'',lines:['Non li conto qui, che poi me li chiedono','Questi vanno sotto il materasso','Il resto, mi raccomando il resto','Belin, che bel mazzo!','A Genova non si butta via niente']},
  txt:{tag:'Pesto, mugugno e braccino corto',blurb:'Trova i 7 mazzi di banconote e la Lanterna si aprirà.',
    go:'Belin, andiamo!',coverS:'Al riparo',coverT:'Sotto i portici',ammo:'Pesto',noAmmo:'Pesto finito! Cerca un vasetto',ammoPick:'Vasetto: pesto +25',hpPick:'+30 salute',
    hpPickK:{h:'Focaccia calda! +30 salute',f:'Farinata! +30 salute',s:'Pansoti al sugo di noci! +30 salute'},
    obj:n=>`Trova ancora ${n} mazzi di banconote per aprire la Lanterna`,open:'La Lanterna è aperta: entra dalla porta',opened:'Sette mazzi! Per la gioia un genovese ti apre la Lanterna',all:'Tutti sistemati: si può mugugnare in pace',
    winT:'Genova è salva',win:(tm,k,t)=>`Sei salito sulla Lanterna in ${tm}, con 7 mazzi di banconote e ${k} nemici eliminati su ${t}. Il genovese li ha ricontati due volte.`,
    lose:(tm,k,t)=>`Ti hanno steso dopo ${tm}, con ${k} nemici eliminati su ${t}. «E il conto chi lo paga?» Riprova.`}};
furnish(CITIES.ge,{seed:1147,props:{views:[[49.5,36.5,0]]},
  coll:[[34,20],[46,29],[33,39],[57,54],[11,22],[62,43],[40,6]],
  foes:[['ve',8],['cm',8],['fo',7],['br',5],['cg',4]],pick:[['h',4],['f',4],['s',3],['r',2],['a',22],['o',3],['x',3],['c',3]],lamps:34,
  obs(ob){
    for(const [x,y]of[[56.4,53.5],[58.6,54.4],[60.5,53.3]])ob('gebarca',x,y,.4,.5,1.1);
    for(const [x,y]of[[13.5,32.5],[18.5,33.5],[22.5,37.5],[25.4,27.6],[9.5,49.5]])ob('gecassa',x,y,.32,.7,.7);
    for(const x of[51.15,56.85])for(const y of[33.15,39.85])ob('gepalma',x,y,.14,2.4,1.1);
    for(const [x,y]of[[31.4,25.6],[52.5,40.5]])ob('gebanco',x,y,.3,.8,.9)}});
}

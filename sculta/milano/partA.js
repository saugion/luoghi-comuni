// ================= Milano: textures, sprites and the city =================
function miFacade(base,lower){const t=miFacade_(base,lower);t.lay='na';return t}
function miFacade_(base,lower){return texOf(64,128,g=>{g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,600,['#0002','#fff2']);
  g.fillStyle='#efe8dc';g.fillRect(0,0,64,6);g.fillStyle='#0003';g.fillRect(0,6,64,2);for(let x=2;x<64;x+=5){g.fillStyle='#d8d0c2';g.fillRect(x,6,2,3)}
  for(const y of[12,38]){for(const x of[10,40]){g.fillStyle='#ece4d6';g.fillRect(x-3,y-4,20,27);g.fillStyle='#d8d0c0';g.beginPath();g.moveTo(x-4,y-3);g.lineTo(x+7,y-8);g.lineTo(x+18,y-3);g.fill();
      if(rnd()<.45){g.fillStyle='#5a6a5e';g.fillRect(x,y,14,20);g.fillStyle='#46564a';for(let i=y+1;i<y+20;i+=2)g.fillRect(x,i,14,1);g.fillStyle='#34443a';g.fillRect(x+6,y,2,20)}
      else{g.fillStyle='#26303a';g.fillRect(x,y,14,20);g.fillStyle='#8ab0cc';g.beginPath();g.moveTo(x,y+8);g.lineTo(x+8,y);g.lineTo(x+12,y);g.lineTo(x,y+12);g.fill();g.fillStyle='#f0ece4';g.fillRect(x+6,y,2,20);g.fillRect(x,y+9,14,1);
        if(rnd()<.3){g.fillStyle='#ffd88a';g.fillRect(x+1,y+11,5,8);g.fillRect(x+8,y+11,5,8)}}
      g.fillStyle='#ece4d6';g.fillRect(x-3,y+20,20,3)}}
  if(rnd()<.35){g.fillStyle='#2a2a2e';g.fillRect(0,34,64,2);for(let i=0;i<64;i+=3)g.fillRect(i,28,1,6);g.fillRect(0,28,64,1)}
  g.fillStyle='#0003';g.fillRect(0,62,64,2);g.fillStyle=hex(base,-22);g.fillRect(0,64,64,64);for(let y=70;y<128;y+=8){g.fillStyle='#0002';g.fillRect(0,y,64,1)}speck(g,0,64,64,64,250,['#0003','#fff1']);
  g.fillStyle='#bdb4a6';g.fillRect(0,64,64,4);
  if(lower==='vetrina'){g.fillStyle='#1a1a1c';g.fillRect(8,76,48,52);const gr=g.createLinearGradient(0,78,0,128);gr.addColorStop(0,'#fff6e0');gr.addColorStop(1,'#d8c8a8');g.fillStyle=gr;g.fillRect(11,79,42,49);
    for(const [x,c]of[[20,'#b01828'],[32,'#111'],[44,'#e8d8b0']]){g.fillStyle='#e8c8a8';g.beginPath();g.arc(x,88,3,0,7);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(x-5,93);g.lineTo(x+5,93);g.lineTo(x+7,116);g.lineTo(x-7,116);g.fill();g.fillStyle='#888';g.fillRect(x-1,116,2,8)}
    g.fillStyle='#c8a050';g.fillRect(8,72,48,4);txt(g,['ATELIER','MAISON','BOUTIQUE','SARTORIA'][(rnd()*4)|0],32,74,4,'#1a1a1a','900')}
  else if(lower==='portone'){g.fillStyle='#3a2a1c';g.fillRect(18,84,28,44);g.fillStyle='#2a1c12';g.fillRect(31,84,2,44);for(const y of[92,104,116]){g.fillStyle='#4a3626';g.fillRect(20,y,10,8);g.fillRect(34,y,10,8)}g.strokeStyle='#d8d0c0';g.lineWidth=3;g.strokeRect(17,83,30,46);g.fillStyle='#c9a24a';g.fillRect(29,106,2,3);g.fillRect(33,106,2,3)}
  else{g.fillStyle='#5a5c62';g.fillRect(8,78,48,50);g.fillStyle='#46484e';for(let y=80;y<128;y+=3)g.fillRect(8,y,48,1);if(rnd()<.3){g.save();g.translate(32,100);g.rotate(-.08);txt(g,['FRA','BRO','ZIO'][(rnd()*3)|0],0,0,9,'#3ad6ff','900');g.restore()}}
  g.fillStyle='#8a8478';g.fillRect(0,124,64,4)})}
function miArch(base){const t=texOf(64,128,g=>{const f=miFacade_(base,'shut');g.drawImage(f.c,0,0,f.w,f.h);g.clearRect(0,64,64,64);
  g.fillStyle=hex(base,-8);g.fillRect(0,64,64,64);g.fillStyle='#ece4d6';g.fillRect(0,64,64,4);g.fillRect(0,124,10,4);g.fillRect(54,124,10,4);
  g.fillStyle='#d8d0c2';g.beginPath();g.arc(32,92,26,Math.PI,0);g.lineTo(58,128);g.lineTo(6,128);g.fill();
  g.globalCompositeOperation='destination-out';g.beginPath();g.arc(32,92,22,Math.PI,0);g.lineTo(54,128);g.lineTo(10,128);g.fill();g.globalCompositeOperation='source-over'});t.lay='na';return t}
function miShop(kind){return texOf(64,64,g=>{g.fillStyle='#d8cfc0';g.fillRect(0,0,64,64);speck(g,0,0,64,64,200,['#0002','#fff2']);g.fillStyle='#16161a';g.fillRect(4,8,56,56);
  if(kind===0){txt(g,'ATELIER',32,13,7,'#e8c870');g.fillStyle='#f4ece0';g.fillRect(8,18,48,40);for(const [x,c]of[[18,'#c01830'],[32,'#16161a'],[46,'#e8d0a0']]){g.fillStyle='#e8c8a8';g.beginPath();g.arc(x,24,3,0,7);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(x-5,28);g.lineTo(x+5,28);g.lineTo(x+8,50);g.lineTo(x-8,50);g.fill()}g.fillStyle='#c8a050';g.fillRect(8,54,48,4)}
  else if(kind===1){txt(g,'APERITIVO',32,13,6,'#ff8a3a');g.fillStyle='#2a1a14';g.fillRect(8,18,48,40);for(const x of[14,26,38,50]){g.fillStyle='#ff7a1a';g.beginPath();g.moveTo(x-4,30);g.lineTo(x+4,30);g.lineTo(x+3,42);g.lineTo(x-3,42);g.fill();g.fillStyle='#ffe0a0';g.fillRect(x-1,42,2,6);g.fillStyle='#3aa040';g.beginPath();g.arc(x+2,30,2,0,7);g.fill()}g.fillStyle='#c89060';g.fillRect(8,48,48,10);for(let x=12;x<54;x+=6){g.fillStyle='#e8c060';g.beginPath();g.arc(x,52,2,0,7);g.fill()}}
  else if(kind===2){txt(g,'GIOIELLI',32,13,7,'#f0d080');g.fillStyle='#1a1430';g.fillRect(8,18,48,40);for(let i=0;i<10;i++){g.fillStyle=['#f0d080','#e0e8f0','#e04060','#40c0f0'][i%4];g.beginPath();g.arc(12+(i%5)*10,30+(i/5|0)*14,3,0,7);g.fill()}}
  else if(kind===3){txt(g,'PANETTONI',32,13,6,'#ffe08a');g.fillStyle='#f4e8d0';g.fillRect(8,18,48,40);for(const x of[16,32,48]){g.fillStyle='#4a2a60';g.fillRect(x-7,38,14,14);g.fillStyle='#c8782a';g.beginPath();g.arc(x,38,7,Math.PI,0);g.fill();g.fillStyle='#e8a84a';g.fillRect(x-1,32,2,4)}}
  else if(kind===4){txt(g,'COTOLETTERIA',32,13,5,'#fff');g.fillStyle='#f0ece0';g.fillRect(8,18,48,40);g.fillStyle='#d89a3a';g.beginPath();g.ellipse(30,38,16,10,-.2,0,7);g.fill();g.fillStyle='#b87a2a';for(let i=0;i<20;i++)g.fillRect(16+rnd()*28|0,30+rnd()*14|0,2,2);g.fillStyle='#f4f0e8';g.fillRect(44,34,10,3);g.fillStyle='#f0e040';g.beginPath();g.arc(48,48,4,0,7);g.fill()}
  else{txt(g,'SARTORIA',32,13,7,'#e8c870');g.fillStyle='#24283a';g.fillRect(8,18,48,40);g.fillStyle='#3a4a7a';g.fillRect(22,22,20,30);g.fillStyle='#f4f4f4';g.beginPath();g.moveTo(28,22);g.lineTo(36,22);g.lineTo(32,32);g.fill();g.fillStyle='#c01830';g.fillRect(31,26,2,10)}})}
const MPIAZ=texOf(64,64,g=>{g.fillStyle='#4a4a4e';g.fillRect(0,0,64,64);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=hex('#9a9aa0',(rnd()*18-9)|0);g.fillRect(x*16+1,y*16+1,14,14)}g.fillStyle='#d8d0c8';g.fillRect(0,31,64,2);g.fillRect(31,0,2,64);g.fillStyle='#b8a8a0';g.beginPath();g.moveTo(32,22);g.lineTo(42,32);g.lineTo(32,42);g.lineTo(22,32);g.fill();speck(g,0,0,64,64,500,['#0002','#fff2'])});
const MGAL=texOf(64,64,g=>{g.fillStyle='#e8dcc4';g.fillRect(0,0,64,64);speck(g,0,0,64,64,300,['#0001','#fff3']);g.strokeStyle='#8a2a22';g.lineWidth=2;g.strokeRect(4,4,56,56);g.fillStyle='#2a4a7a';for(const [x,y]of[[4,4],[56,4],[4,56],[56,56]]){g.beginPath();g.arc(x,y,4,0,7);g.fill()}g.strokeStyle='#c8a050';g.lineWidth=1;g.beginPath();g.arc(32,32,14,0,7);g.stroke();g.fillStyle='#8a2a22';g.beginPath();g.moveTo(32,22);g.lineTo(42,32);g.lineTo(32,42);g.lineTo(22,32);g.fill();g.fillStyle='#e8dcc4';g.beginPath();g.moveTo(32,27);g.lineTo(37,32);g.lineTo(32,37);g.lineTo(27,32);g.fill()});
const MSIDE=texOf(64,64,g=>{g.fillStyle='#6a6662';g.fillRect(0,0,64,64);for(let y=0;y<8;y++)for(let x=0;x<4;x++){g.fillStyle=hex('#a8a29a',(rnd()*20-10)|0);g.fillRect(x*16+(y%2)*8+1,y*8+1,14,6)}speck(g,0,0,64,64,400,['#0002','#fff1'])});
const ASPH=texOf(64,64,g=>{g.fillStyle='#3a3a3e';g.fillRect(0,0,64,64);speck(g,0,0,64,64,900,['#4c4c52','#2a2a2e','#55555a','#323236']);g.fillStyle='#0002';g.fillRect(20,10,18,3);g.fillRect(6,44,10,2)});
const MSKY=texOf(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7e94ae');gr.addColorStop(.6,'#b8c4d0');gr.addColorStop(1,'#dde2e6');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const sx=2.6/6.2832*w;const sg=g.createRadialGradient(sx,34,2,sx,34,70);sg.addColorStop(0,'rgba(255,250,235,.9)');sg.addColorStop(.25,'rgba(255,245,220,.5)');sg.addColorStop(1,'rgba(255,240,220,0)');g.fillStyle=sg;g.fillRect(sx-70,0,140,100);
  for(let i=0;i<14;i++){g.fillStyle=`rgba(255,255,255,${.12+rnd()*.15})`;g.beginPath();g.ellipse(rnd()*w,20+rnd()*50,60+rnd()*90,8+rnd()*10,0,0,7);g.fill()}
  const hz=h-6,sil='#a6aeb8',sil2='#98a2ae';g.fillStyle=sil;for(let x=0;x<w;x+=8+(rnd()*10|0)){const hh=6+rnd()*14;g.fillRect(x,hz-hh,10,hh+6)}
  const tw=(x,hh,ww,c)=>{g.fillStyle=c||sil2;g.fillRect(x,hz-hh,ww,hh+6)};
  tw(140,30,7);g.fillStyle=sil2;g.fillRect(138,hz-31,11,2);                                                          // Pirelli
  tw(200,22,8);g.fillRect(197,hz-29,14,8);g.fillRect(203,hz-33,2,4);                                                  // Velasca
  tw(330,30,9);g.fillRect(334,hz-48,1,18);                                                                             // the spire tower
  tw(360,24,7,'#8a9e8c');tw(370,20,6,'#8a9e8c');for(let i=0;i<20;i++){g.fillStyle='#7a927a';g.fillRect(360+rnd()*16|0,hz-24+rnd()*22|0,2,1)}   // vertical forest
  tw(560,32,6);g.save();g.translate(590,hz);g.fillStyle=sil2;g.beginPath();g.moveTo(0,0);for(let i=0;i<=10;i++){g.lineTo(Math.sin(i*.4)*2-3,-i*3)}for(let i=10;i>=0;i--){g.lineTo(Math.sin(i*.4)*2+4,-i*3)}g.fill();g.restore();
  g.beginPath();g.moveTo(612,hz);g.quadraticCurveTo(612,hz-22,622,hz-26);g.lineTo(622,hz);g.fill();                    // three towers
  g.fillStyle='#9aa4ae';g.fillRect(0,hz,w,6)});
Object.assign(DRAW,{
 z:(g,f)=>{g.fillStyle='#111';g.fillRect(24,38,7,20);g.fillRect(34,38,7,20);g.fillStyle='#eee';g.fillRect(29,38,1,20);g.fillRect(40,38,1,20);g.fillStyle='#f4f4f4';g.fillRect(21,57,12,6);g.fillRect(33,57,12,6);g.fillStyle='#333';g.fillRect(21,61,24,2);
   g.fillStyle='#141416';g.fillRect(20,18,26,22);g.fillStyle='#eee';g.fillRect(20,18,2,20);g.fillRect(44,18,2,20);g.fillStyle='#222';g.fillRect(24,26,12,8);g.strokeStyle='#222';g.lineWidth=2;g.beginPath();g.moveTo(22,20);g.lineTo(40,30);g.stroke();
   g.fillStyle='#d8a888';g.beginPath();g.arc(33,11,7,0,7);g.fill();g.fillStyle='#e8e8ea';g.fillRect(25,2,16,6);g.fillRect(36,6,9,3);g.fillStyle='#111';g.fillRect(30,10,3,2);g.fillRect(36,10,3,2);g.fillStyle='#f0c040';g.fillRect(29,18,8,2);
   g.fillStyle='#141416';if(f){g.fillRect(46,6,5,14);g.fillStyle='#d8a888';g.fillRect(45,2,7,5)}else{g.fillRect(46,20,14,5);g.fillStyle='#111';g.fillRect(56,14,4,8)}},
 i:(g,f)=>{g.fillStyle='#1a2448';g.fillRect(24,40,7,18);g.fillRect(34,40,7,18);g.fillStyle='#e0b090';g.fillRect(25,56,5,3);g.fillRect(35,56,5,3);g.fillStyle='#7a4a1a';g.fillRect(22,59,10,4);g.fillRect(33,59,10,4);
   g.fillStyle='#1a2448';g.fillRect(19,18,28,24);g.fillStyle='#f8f8f8';g.beginPath();g.moveTo(29,18);g.lineTo(37,18);g.lineTo(33,30);g.fill();g.fillStyle='#d02040';g.fillRect(40,22,4,3);
   g.fillStyle='#e8b898';g.beginPath();g.arc(33,11,7,0,7);g.fill();g.fillStyle='#4a3020';g.fillRect(26,3,15,4);g.fillStyle='#111';g.fillRect(27,9,13,3);g.fillStyle='#6a4a30';g.fillRect(28,14,10,3);
   g.fillStyle='#1a2448';g.fillRect(14,14,6,12);g.fillStyle='#111';g.fillRect(15,4,4,10);g.fillStyle='#f0c040';g.fillRect(47,32,5,4);
   if(f){g.fillStyle='#e0c0f0';g.fillRect(50,8,12,7);txt(g,'€',56,11,6,'#6a2a8a','900')}},
 mo:(g,f)=>{g.fillStyle='#eac8b0';g.fillRect(27,44,4,16);g.fillRect(34,44,4,16);g.fillStyle='#111';g.fillRect(26,59,6,3);g.fillRect(33,59,6,3);g.fillStyle='#c01020';g.beginPath();g.moveTo(25,18);g.lineTo(40,18);g.lineTo(44,46);g.lineTo(21,46);g.fill();g.fillStyle='#f0c040';g.fillRect(25,30,15,2);
   g.fillStyle='#eac8b0';g.beginPath();g.arc(32,11,6,0,7);g.fill();g.fillStyle='#f0d070';g.fillRect(25,4,14,5);g.fillRect(25,6,4,16);g.fillRect(36,6,4,14);g.fillStyle='#111';g.fillRect(27,10,10,3);g.fillStyle='#f4ece0';g.fillRect(42,26,8,6)},
 ct:(g,f)=>{g.translate(32,32);g.rotate(f*Math.PI/3);g.fillStyle='#4a2a08';g.beginPath();g.ellipse(0,0,28,20,-.3,0,7);g.fill();g.fillStyle='#d8962a';g.beginPath();g.ellipse(0,0,25,17,-.3,0,7);g.fill();g.fillStyle='#f0be5a';g.beginPath();g.ellipse(-4,-4,16,10,-.3,0,7);g.fill();g.fillStyle='#a86a1a';for(let i=0;i<30;i++)g.fillRect(-20+rnd()*40|0,-12+rnd()*24|0,2,2);g.fillStyle='#f4f0e4';g.fillRect(18,-14,12,4);g.beginPath();g.arc(30,-12,3,0,7);g.fill()},
 pt:g=>{g.fillStyle='#4a2a60';g.fillRect(14,34,36,26);g.fillStyle='#f0c040';g.fillRect(14,40,36,2);g.fillRect(14,54,36,2);g.fillStyle='#c8782a';g.beginPath();g.moveTo(12,36);g.bezierCurveTo(12,6,52,6,52,36);g.fill();g.fillStyle='#e8a84a';g.beginPath();g.ellipse(32,18,12,5,0,0,7);g.fill();g.fillStyle='#6a3a10';for(const [x,y]of[[22,28],[40,24],[30,32],[44,32]]){g.fillRect(x,y,3,2)}g.fillStyle='#fff3c0';g.fillRect(28,14,8,2)},
 rs:g=>{g.fillStyle='#f4f2ec';g.beginPath();g.ellipse(32,44,28,12,0,0,7);g.fill();g.fillStyle='#d8d4cc';g.beginPath();g.ellipse(32,44,28,12,0,0,Math.PI);g.fill();g.fillStyle='#f0c020';g.beginPath();g.ellipse(32,40,20,8,0,0,7);g.fill();g.fillStyle='#ffe060';for(let i=0;i<30;i++)g.fillRect(14+rnd()*36|0,34+rnd()*10|0,2,1);g.fillStyle='#3a9a3a';g.fillRect(30,36,3,2);g.fillRect(36,39,2,2)},
 cb:g=>{g.fillStyle='#e8e4da';g.fillRect(6,44,52,10);g.fillStyle='#c8c4ba';g.fillRect(6,52,52,2);for(const [x,y]of[[20,38],[40,36],[30,44]]){g.fillStyle='#8a5a1a';g.beginPath();g.ellipse(x,y,12,7,-.2,0,7);g.fill();g.fillStyle='#e0a040';g.beginPath();g.ellipse(x-1,y-1,10,5,-.2,0,7);g.fill()}g.fillStyle='#f0e040';g.beginPath();g.arc(52,38,4,0,7);g.fill()},
 bn:(g,f)=>{g.translate(32,32);g.rotate(f*.5);for(let i=0;i<3;i++){g.fillStyle=['#b080c0','#c898d8','#e0c0f0'][i];g.fillRect(-18+i*2,-10+i*3,36,18)}txt(g,'€500',2,4,8,'#5a2a7a','900')},
 cr:g=>{for(const x of[14,48]){g.fillStyle='#111';g.beginPath();g.arc(x,52,7,0,7);g.fill();g.fillStyle='#aaa';g.beginPath();g.arc(x,52,3,0,7);g.fill()}g.fillStyle='#111';g.beginPath();g.moveTo(4,50);g.lineTo(6,36);g.lineTo(18,34);g.lineTo(26,22);g.lineTo(46,22);g.lineTo(54,34);g.lineTo(60,38);g.lineTo(60,50);g.fill();g.fillStyle='#4a6a8a';g.fillRect(28,25,8,9);g.fillRect(38,25,8,9);g.fillStyle='#fff7c0';g.fillRect(56,40,4,4);txt(g,'BEEP!',32,12,9,'#ff3a1a','900')}});
Object.assign(SP,{z:mk('z',2),i:mk('i',2),mo:mk('mo'),ct:mk('ct',3),pt:mk('pt'),rs:mk('rs'),cb:mk('cb'),bn:mk('bn',2),cr:mk('cr')});
Object.assign(BEH,{z:'w',i:'i'});Object.assign(ST,{z:{hp:3,sp:2.6,dmg:6,z:0,hs:.95,ws:.6},i:{hp:3,sp:1.7,dmg:8,z:0,hs:1,ws:.6}});
const pick=a=>a[(Math.random()*a.length)|0];
CITIES.mi={id:'mi',name:'Milano',ht:{M:5,X:5},full:'MX',mdl:{M:'duomo',X:'duomo'},vaultH:(x,y)=>((x>=10&&x<=12&&y<=12)||(y>=7&&y<=8&&x<=16))?2.8:1,colCol:0xe4dccc,day:true,fog:[200,206,212],fogD:26,sunA:2.6,fogC:0xc6ccd4,fogN:7,fogF:40,bgC:0xb4c0cc,sunI:2.3,hemiI:1.75,
  covSun:(x,y)=>((x>=10&&x<=12&&y<=12)||(y>=7&&y<=8&&x<=16))?.66:.25,wh:{f:3,j:3,v:3,b:3,M:5,X:5},facades:'fjvb',hazard:'traffico',tramRow:25,tramSoft:true,
  lanes:[{y:23.5,dir:1},{y:24.5,dir:-1}],ammoN:30,drop:.45,
  build(){const m=blank(),rect=rectOn(m);
    rect(3,1,14,3,'q');                                    // Piazza della Scala
    rect(15,2,30,3,'.');                                   // Via Montenapoleone
    rect(21,6,30,6,'.');rect(26,4,26,5,'.');               // Via della Spiga and Via Sant'Andrea
    rect(17,4,20,12,'p');rect(18,4,19,12,'.');             // Corso Vittorio Emanuele with its porticoes
    rect(21,10,29,11,'.');rect(21,12,30,12,'.');rect(30,4,30,22,'.');   // streets around the apse
    rect(10,4,12,12,'p');rect(5,7,16,8,'p');               // Galleria Vittorio Emanuele II, a glass cross
    rect(3,4,4,12,'.');                                    // Via Mengoni down to the piazza
    rect(3,13,22,13,'p');                                  // northern porticoes of the piazza
    rect(3,14,22,21,'q');                                  // Piazza del Duomo
    rect(23,13,29,21,'M');m[17][23]='X';                   // the Duomo
    rect(1,22,30,22,'.');rect(1,23,30,25,'=');rect(1,26,30,26,'.');   // Via Torino: two lanes of traffic and the tram
    seed=909;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(m[y][x]==='#'){const r=rnd();m[y][x]=r<.3?'f':r<.55?'j':r<.8?'v':'b'}return m},
  signs:[[20,1,['VIA','MONTENAPOLEONE']],[8,0,['PIAZZA','DELLA SCALA']],[13,12,['GALLERIA','V. EMANUELE II']],[3,14,['PIAZZA','DEL DUOMO']],[21,8,['CORSO','V. EMANUELE']],[24,5,['VIA DELLA','SPIGA']],[15,27,['VIA','TORINO']]],
  graf:[[6,27,['MILANO','DA BERE']],[25,27,['FRA, CHE','GUARDI?']],[16,4,['APERITIVO','ALLE 18']],[2,10,['NEBBIA IN','VAL PADANA']],[30,1,['MILANO NON','SI FERMA']],[29,27,['SCIURA','ATTENTA']]],
  tex(){seed=31;const F=b=>[miFacade(b,'vetrina'),miFacade(b,'portone'),miFacade(b,'shut')];
    return{WT:{f:F('#e2b866'),j:F('#c8c2b6'),v:F('#dca690'),b:F('#e8dcc4'),M:[miFacade('#ece6dc','portone')],X:[miFacade('#ece6dc','portone'),miFacade('#ece6dc','portone')]},ARCH:[miArch('#e2b866'),miArch('#c8c2b6')],SHOPS:[0,1,2,3,4,5].map(miShop),
      plaque:l=>texOf(64,128,g=>{g.drawImage(miFacade_('#e8dcc4','portone').c,0,0,64,128);g.fillStyle='#f4f0ea';g.fillRect(6,68,52,22);g.strokeStyle='#8a8478';g.strokeRect(7.5,69.5,49,19);l.forEach((s,i)=>txt(g,s,32,74+i*9,s.length>9?6:8,'#1a1a1a'))}),
      graffiti:l=>texOf(64,128,g=>{g.drawImage(miFacade_('#c8c2b6','shut').c,0,0,64,128);g.save();g.translate(32,98);g.rotate(-.1);l.forEach((s,i)=>{const z=s.length>8?7:10;txt(g,s,0,i*11-4,z,'#111','900');txt(g,s,-1,i*11-5,z,i?'#ff4fb0':'#3ad6ff','900')});g.restore()})}},
  arch:(x,y)=>ARCH[hsh(x,y)%2],floors:[MSIDE,MGAL,MPIAZ,ASPH,MSIDE],outFloor:0,vault:VAULT,sky:MSKY,noShop:'M',
  start:{x:8.5,y:2,a:Math.PI/2},menu:{x:9.5,y:17.5,a:0},exit:{x:23,y:17.5,label:'Duomo'},
  foes:[['z',13,2],['z',20,3],['z',28,6],['z',18,9],['z',4,9],['z',6,16],['z',14,19],['z',20,20],['z',24,22],['z',11,26],
    ['i',25,2],['i',29,3],['i',12,7],['i',30,10],['i',8,15],['i',17,17],['i',3,20],['i',26,12],
    ['c',9,17],['c',13,15],['c',16,20],['c',5,19],['c',11,10],['c',28,22],['c',22,6]],
  pick:[['h',14,2],['h',23,6],['h',4,6],['h',20,15],['h',30,18],['r',11,11],['r',6,20],['r',25,26],['r',30,8],
    ['a',6,3],['a',29,2],['a',24,10],['a',19,20],['a',4,11],['a',28,3],['a',8,22],['a',30,15],['a',18,6],['a',15,8],['a',3,15],['a',12,21],['a',21,22],['a',16,26],['a',27,10]],
  npcs:[[16.5,2.5,28.5,2.5],[22.5,6.5,29.5,6.5],[11.5,4.5,11.5,12.2],[6,7.5,16,7.5],[6.5,15.5,19.5,15.5],[5.5,20.5,15.5,20.5]],
  obs(ob){for(const [x,y]of[[6.5,14.6],[14.5,14.6],[6.5,21.3],[14.5,21.3],[21.5,14.6],[21.5,21.3],[17.4,2.2],[23.5,2.2],[29.5,3.8],[25.5,22.2],[8.5,22.2],[17.5,26.6]])ob('L',x,y,.15,1.8,.45);
    ob('xt',8.5,19.5,.7,3.2,1.6);
    for(const [x,y]of[[18.3,13.6],[19.7,13.6],[3.4,13.6],[4.6,13.6],[22.6,22.3],[2.5,22.3],[30.4,21.5],[26.5,12.4],[29.5,12.4],[18.3,3.6],[19.7,3.6]])ob('pn',x,y,.22,.45,.5);
    for(const [x,y]of[[15,3.4],[22,3.4],[27.6,2.4],[7,8.4],[14,7.3],[11.6,9.6]])ob('ap',x,y,.35,.7,.9)},
  lights:[],shot:'ct',bolt:'bn',hpS:'pt',amS:'cb',icon:'i',band:['#2a5aa8','#fff','#c0202a'],noCorpse:'',
  mus:{bpm:124,bass:[41,41,44,44,39,39,46,46],arp:[[53,56,60,65],[53,56,60,65],[56,60,63,68],[56,60,63,68],[51,55,58,63],[51,55,58,63],[58,62,65,70],[58,62,65,70]]},
  mini(mg,s){mg.fillStyle='#ece6dc';mg.fillRect(23*s,13*s,7*s,9*s);mg.fillStyle=doorOpen?'#2fd27a':'#6a4a2a';mg.fillRect(23*s-1,17*s-1,s+2,s+2);mg.fillStyle='#ffd23a';for(const c of CARS)if(c.on)mg.fillRect(c.x*s-2,c.y*s-1,4,2)},
  legend:[['z','Maranza col borsello'],['i','Imprenditore sborone'],['c','Piccione del Duomo'],['mo','Modella (non si tocca)'],['cr','Traffico'],['ct','Cotoletta, il tuo colpo'],['pt','Panettone, salute'],['rs','Risotto, salute']],
  kill:{z:['Maranza fermato: il borsello era vuoto','«Fra, non vale!» e se ne va'],i:['Imprenditore abbattuto: call terminata','Ha perso il round di investimento','Aperitivo di networking annullato'],c:['Piccione del Duomo abbattuto: i turisti ringraziano']},
  brag:['Uè terún, va a laurà!','Uè terún, va a laurà!','Uè figa, ho appena chiuso un deal!','Figa, che traffico stamattina','Taac, fatturato!','Figa, ma tu non lavori?','Uè figa, l\'aperitivo è alle sette, eh','Figa, Milano è un altro pianeta','Figa, ti mando una mail','Io fatturo, tu?','Sono in call con Dubai, ti richiamo','Ho appena chiuso un round da dieci milioni','Facciamo un aperitivo di networking?','La mia startup vale più di questa piazza','Il SUV lo parcheggio dove voglio','Mettimi in CC, che sono pieno','Il weekend? Portofino, come tutti','A Milano si lavora, mica come a Roma','Sono il CEO di me stesso','Ti giro un preventivo, ma costa','Facciamo un brainstorming asap','Il panettone lo prendo solo artigianale, da 80 euro','Ho la barca, ma non la uso mai','Io alle 7 ho già fatto crossfit e due call'],
  steal:n=>{const q=n?'Fra, mi dai una cotoletta?':'Fra, che guardi?';talk(q,'z');return n?`«${q}» Te ne ha fregate ${n}`:`«${q}»`},
  zline:['Fra, che guardi?','Bella zio, dove vai?','Oh fra, stai calmo','Zio, questa è la mia zona','Fra, mi offri un aperitivo?'],
  chic:['«Sfilata in corso, tesoro»','«Non disturbare, sto lavorando»','«Quella giacca è della scorsa stagione»','«Ciao, sei in lista?»','«Fashion week, amore, fashion week»'],
  txt:{tag:'Cotoletta, panettone e traffico',blurb:"I maranza col borsello vogliono la tua cotoletta, gli imprenditori ti tirano dietro i soldi tra una call e l'altra, i piccioni del Duomo sono incazzati e il traffico non perdona. Il tram no, quello è tranquillo. Arriva al Duomo.",
    go:'Milano non si ferma!',coverS:'In Galleria',coverT:'Al riparo dai piccioni',ammo:'Cotolette',noAmmo:'Cotolette finite! Cerca un vassoio',ammoPick:'Vassoio di cotolette +30',hpPick:'Panettone! +30 salute',hpPick2:'Risotto giallo! +30 salute',
    obj:n=>`Elimina ancora ${n} nemici per aprire il Duomo`,open:'Il Duomo è aperto: corri in Piazza del Duomo',opened:'Il Duomo si è aperto! Corri in piazza',all:'Milano è libera! Ora al Duomo',
    winT:'Milano è salva',win:(tm,k,t)=>`Sei entrato in Duomo in ${tm}, con ${k} nemici eliminati su ${t}.${k===t?' Città ripulita del tutto: aperitivo offerto. Ma lo paghi tu.':' Qualche imprenditore è ancora in call: tranquillo, ti richiama lui.'}`,
    lose:(tm,k,t)=>`Ti hanno fermato dopo ${tm}, con ${k} nemici eliminati su ${t}. Ricorda: in Galleria i piccioni non ti prendono, e guarda prima di attraversare Via Torino.`}};
let CARS=[],NPCS=[],npcSay=0;
// voices: the phone/browser speech synthesis reads the lines aloud, each character with its own pitch and speed
let VOX=null,VCLIP=null,VBUF={},VEND=0;
fetch('./models/voci.json').then(r=>r.ok?r.json():null).then(j=>{VCLIP=j}).catch(()=>{});
function b64ab(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer}
function playClip(k){const go=buf=>{if(buf)VBUF[k]=buf;if(!buf||AC.currentTime<VEND)return;const s=AC.createBufferSource();s.buffer=buf;const g=AC.createGain();g.gain.value=1.6;s.connect(g);g.connect(SFX);s.start();VEND=AC.currentTime+buf.duration+.15;
    if(DUCK){const t=AC.currentTime;DUCK.gain.cancelScheduledValues(t);DUCK.gain.setTargetAtTime(.35,t,.05);DUCK.gain.setTargetAtTime(1,t+buf.duration,.3)}};
  if(VBUF[k]){go(VBUF[k]);return true}
  const p=AC.decodeAudioData(b64ab(VCLIP[k]),go,()=>{});if(p&&p.catch)p.catch(()=>{});return true}
function talk(text,who){try{if(!OPT.voci||!OPT.audio)return;const k=text.replace(/[«»]/g,'');
  if(AC&&VCLIP&&VCLIP[k]){if(AC.state==='suspended')AC.resume();playClip(k);return}
  if(!window.speechSynthesis)return;const S=speechSynthesis;if(S.speaking)return;
  if(!VOX){const v=S.getVoices().filter(v=>/^it/i.test(v.lang));VOX=v.length?v:null}
  const u=new SpeechSynthesisUtterance(k);u.lang='it-IT';const P={i:[.72,1.08],z:[1.2,1.28],mo:[1.45,.95]}[who]||[1,1];u.pitch=P[0];u.rate=P[1];u.volume=1;
  if(VOX){u.voice=VOX[who==='mo'?Math.min(1,VOX.length-1):who==='z'?VOX.length-1:0]}S.speak(u)}catch(_){}}
if(window.speechSynthesis)speechSynthesis.onvoiceschanged=()=>{VOX=null};

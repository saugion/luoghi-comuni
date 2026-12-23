// ================= Venezia: textures, sprites and the city =================
function veFacade(base,lower){const t=veFacade_(base,lower);t.lay='ve';return t}
function veOgee(g,x,y,w,h,frame){   // a Venetian gothic window: white Istrian frame, ogee head, dark glass
  const head=(px,py,pw,ph)=>{g.beginPath();g.moveTo(px,py+ph);g.lineTo(px,py+ph*.42);g.quadraticCurveTo(px,py+ph*.16,px+pw*.3,py+ph*.12);g.quadraticCurveTo(px+pw*.48,py+ph*.08,px+pw/2,py);g.quadraticCurveTo(px+pw*.52,py+ph*.08,px+pw*.7,py+ph*.12);g.quadraticCurveTo(px+pw,py+ph*.16,px+pw,py+ph*.42);g.lineTo(px+pw,py+ph);g.closePath();g.fill()};
  g.fillStyle=frame||'#f2eee4';head(x-2,y-3,w+4,h+4);g.fillStyle='#14161a';head(x,y,w,h);
  g.fillStyle='#4a6274';g.beginPath();g.moveTo(x+1,y+h*.55);g.lineTo(x+w*.45,y+h*.25);g.lineTo(x+w*.6,y+h*.25);g.lineTo(x+1,y+h*.8);g.fill();
  g.fillStyle=frame||'#f2eee4';g.fillRect(x+w/2-.6,y+2,1.2,h-2);g.fillRect(x,y+h*.45,w,1)}
function veFacade_(base,lower){return texOf(64,128,g=>{g.fillStyle=base;g.fillRect(0,0,64,128);speck(g,0,0,64,128,1100,['#0002','#fff2','#0001','#5a3a2a14']);
  // plaster eaten by the salt: patches of bare brick
  for(let i=0;i<4;i++){const px=rnd()*56,py=rnd()*110,pw=6+rnd()*12,ph=4+rnd()*9;g.fillStyle='#8a4a34';g.fillRect(px,py,pw,ph);for(let yy=py;yy<py+ph;yy+=2.2){g.fillStyle='#6a3424';g.fillRect(px,yy,pw,.6);for(let xx=px+((yy|0)%2)*2;xx<px+pw;xx+=4.4)g.fillRect(xx,yy,.5,2.2)}g.fillStyle='#ffffff18';g.fillRect(px-1,py-1,pw+2,1)}
  for(let i=0;i<6;i++){g.fillStyle=rnd()<.6?'#00000012':'#ffffff16';g.beginPath();g.ellipse(rnd()*64,rnd()*62,5+rnd()*14,4+rnd()*10,rnd()*3,0,7);g.fill()}
  g.fillStyle='#ece6da';g.fillRect(0,0,64,4);g.fillStyle='#0003';g.fillRect(0,4,64,2);for(let x=1;x<64;x+=4){g.fillStyle='#d6cfc2';g.fillRect(x,4,2,2)}   // dentil cornice
  g.fillStyle='#ece6da';g.fillRect(0,35,64,1.5);
  const poli=rnd()<.3;
  for(const y of[11,40]){if(poli&&y===11){for(let i=0;i<4;i++)veOgee(g,10+i*11,y,8,20);g.fillStyle='#f2eee4';g.fillRect(7,y+20,50,3);continue}   // a quadrifora on the piano nobile
    for(const x of[8,40]){veOgee(g,x,y,16,20);
      if(rnd()<.45){g.fillStyle=pick2(['#2e4a34','#3a2a1e','#2a3e3a']);g.fillRect(x-7,y,5,20);g.fillRect(x+18,y,5,20);g.fillStyle='#0003';for(let i=y+1;i<y+20;i+=2){g.fillRect(x-7,i,5,1);g.fillRect(x+18,i,5,1)}}
      g.fillStyle='#f2eee4';g.fillRect(x-4,y+20,24,2.5);g.fillStyle='#0003';g.fillRect(x-4,y+22.5,24,1);
      if(rnd()<.4)for(let px=x-2;px<x+18;px+=5){g.fillStyle='#b8602a';g.fillRect(px,y+17,4,3);g.fillStyle=pick2(['#e8304a','#f0f0f0','#e86ab0','#f0a020']);g.fillRect(px,y+14,4,3)}   // geraniums
      if(rnd()<.15){g.fillStyle='#e8e4dc';g.fillRect(x-2,y+23,20,1);for(let i=0;i<4;i++){g.fillStyle=pick2(['#f4f4f4','#d83a3a','#3a7ad8','#f0d040','#f0a0c0']);g.fillRect(x-1+i*5,y+24,4,6+rnd()*3)}}}}
  if(rnd()<.35){g.fillStyle='#f2eee4';g.fillRect(28,44,8,8);g.fillStyle='#c8b070';g.beginPath();g.arc(32,48,2.6,0,7);g.fill()}   // a patera, the round stone relief
  if(rnd()<.2){g.fillStyle='#f4f0e6';g.fillRect(27,46,10,14);g.fillStyle='#3a5aa8';g.fillRect(28,47,8,8);g.fillStyle='#f0d8b0';g.beginPath();g.arc(32,50,2,0,7);g.fill();g.fillStyle='#e8a020';g.beginPath();g.arc(32,49,3.2,Math.PI,0);g.fill()}   // capitello: a little shrine
  // ground floor in Istrian stone with the green tide line of acqua alta
  g.fillStyle='#0003';g.fillRect(0,62,64,2);g.fillStyle=hex(base,-16);g.fillRect(0,64,64,64);speck(g,0,64,64,64,300,['#0003','#fff1']);g.fillStyle='#ece6da';g.fillRect(0,64,64,3);
  const tide=g.createLinearGradient(0,108,0,128);tide.addColorStop(0,'#3a4a3000');tide.addColorStop(.35,'#3a4a3066');tide.addColorStop(1,'#26341ecc');g.fillStyle=tide;g.fillRect(0,108,64,20);
  for(let i=0;i<10;i++){g.fillStyle='#ffffff22';g.fillRect(rnd()*64,110+rnd()*8,2+rnd()*5,1)}   // salt crust
  if(lower==='bacaro'){g.fillStyle='#f2eee4';g.fillRect(9,74,46,54);g.fillStyle='#2a1a12';g.fillRect(12,78,40,50);const gr=g.createLinearGradient(0,80,0,128);gr.addColorStop(0,'#ffd890');gr.addColorStop(1,'#a8682a');g.fillStyle=gr;g.fillRect(14,80,36,48);
    g.fillStyle='#5a3418';g.fillRect(14,102,36,4);for(let i=0;i<7;i++){const x=17+i*5;g.fillStyle='#d8a860';g.fillRect(x-2,99,4,3);g.fillStyle=pick2(['#f4f0e8','#8a5a3a','#e8d8a0','#c84a2a']);g.fillRect(x-1.6,97.5,3.2,2)}
    for(const x of[20,28,36,44]){g.fillStyle='#e8701a';g.fillRect(x-1.5,86,3,6);g.fillStyle='#f0f0f0';g.fillRect(x-1.5,85,3,1)}   // spritz glasses
    g.fillStyle='#7a1a1a';g.fillRect(8,68,48,6);txt(g,'BACARO',32,71,5.5,'#ffe8b0','900')}
  else if(lower==='maschere'){g.fillStyle='#f2eee4';g.fillRect(9,74,46,54);g.fillStyle='#1a0e14';g.fillRect(12,78,40,50);g.fillStyle='#4a1020';g.fillRect(14,80,36,40);
    for(let i=0;i<6;i++){const x=19+(i%3)*13,y=88+(i/3|0)*16,c=pick2(['#f4f0e8','#e8c040','#c82a3a','#2a4ab8','#e8e8e8','#30a050']);g.fillStyle=c;g.beginPath();g.ellipse(x,y,5,4,0,0,7);g.fill();g.fillStyle='#111';g.fillRect(x-3,y-1,2,1.5);g.fillRect(x+1,y-1,2,1.5);g.fillStyle='#e8c040';g.fillRect(x-5,y-5,10,1)}
    g.fillStyle='#2a1a40';g.fillRect(8,68,48,6);txt(g,'MASCHERE',32,71,5,'#f0d070','900')}
  else if(lower==='murano'){g.fillStyle='#f2eee4';g.fillRect(9,74,46,54);g.fillStyle='#0e1418';g.fillRect(12,78,40,50);g.fillStyle='#1e2a30';g.fillRect(14,80,36,40);
    for(let s=0;s<2;s++){g.fillStyle='#c8d8e0';g.fillRect(14,96+s*14,36,1);for(let i=0;i<6;i++){const x=17+i*6,c=pick2(['#e83a6a','#3a8ae8','#3ad06a','#f0c020','#a040e0','#f07a1a']);g.fillStyle=c;g.beginPath();g.ellipse(x,93+s*14,2.2,3.4,0,0,7);g.fill();g.fillStyle='#ffffff88';g.fillRect(x-1,91+s*14,1,2)}}
    g.fillStyle='#0a3a6a';g.fillRect(8,68,48,6);txt(g,'VETRO MURANO',32,71,4.2,'#fff','900');g.fillStyle='#ffe23a';g.fillRect(36,116,14,5);txt(g,'-70%',43,118.5,3.6,'#c8102e','900')}
  else if(lower==='souvenir'){g.fillStyle='#f2eee4';g.fillRect(9,74,46,54);g.fillStyle='#181410';g.fillRect(12,78,40,50);
    for(let i=0;i<12;i++){const x=15+(i%4)*9,y=82+(i/4|0)*12;g.fillStyle=pick2(['#c82a3a','#2a4ab8','#f0d040','#f4f4f4','#30a050','#e86ab0']);g.fillRect(x,y,7,9);g.fillStyle='#0004';g.fillRect(x,y+7,7,2)}
    g.fillStyle='#c8102e';g.fillRect(8,68,48,6);txt(g,'SOUVENIR',32,71,5,'#fff','900');g.fillStyle='#fff';g.fillRect(14,118,36,7);txt(g,'I ♥ VENEZIA',32,121.5,3.8,'#c8102e','900')}
  else if(lower==='acqua'){g.fillStyle='#f2eee4';g.fillRect(16,76,32,52);g.beginPath();g.arc(32,86,16,Math.PI,0);g.fill();g.fillStyle='#2a2a26';g.fillRect(19,86,26,42);g.beginPath();g.arc(32,86,13,Math.PI,0);g.fill();   // water door with its steps
    g.fillStyle='#3a2a1a';for(let i=0;i<5;i++)g.fillRect(20+i*5,88,4,34);g.fillStyle='#d8d2c4';g.fillRect(18,122,28,3);g.fillRect(17,125,30,3)}
  else if(lower==='portone'){g.fillStyle='#f2eee4';g.fillRect(14,78,36,50);g.beginPath();g.arc(32,90,18,Math.PI,0);g.fill();g.fillStyle='#3a2414';g.fillRect(18,90,28,38);g.beginPath();g.arc(32,90,14,Math.PI,0);g.fill();
    g.fillStyle='#2a1a0c';g.fillRect(31,80,2,48);for(const yy of[96,110]){g.fillStyle='#4a3020';g.fillRect(20,yy,10,10);g.fillRect(34,yy,10,10)}g.fillStyle='#c9a24a';g.beginPath();g.arc(28,106,1.6,0,7);g.arc(36,106,1.6,0,7);g.fill();
    g.fillStyle='#c8c0b0';g.fillRect(52,96,6,10);for(let i=0;i<4;i++){g.fillStyle='#222';g.fillRect(53,97+i*2.3,4,1.4)}}
  else{g.fillStyle='#5e6066';g.fillRect(8,76,48,52);g.fillStyle='#4c4e54';for(let yy=78;yy<128;yy+=3)g.fillRect(8,yy,48,1);
    if(rnd()<.75){g.save();g.translate(32,98);g.rotate(-.12+rnd()*.14);const w=pick2(['NO GRANDI NAVI','SPRITZ','OSTREGA','CIÒ','VENEXIA','NO MOSE','W SAN MARCO']);const z=w.length>7?5.5:9;txt(g,w,0,0,z,'#111','900');txt(g,w,-1,-1,z,pick2(['#f0d040','#40c0f0','#f0f0f0','#f05a5a']),'900');g.restore()}}
  g.fillStyle='#5a5a52';g.fillRect(0,124,64,4)})}
function veShop(){return texOf(64,64,g=>{g.fillStyle='#e8dcc8';g.fillRect(0,0,64,64)})}
const VMAS=texOf(64,64,g=>{g.fillStyle='#6a6a6c';g.fillRect(0,0,64,64);for(let y=0;y<4;y++)for(let x=0;x<2;x++){g.fillStyle=hex('#8e8e90',(rnd()*20-10)|0);g.fillRect(x*32+(y%2)*16-16+1,y*16+1,30,14);g.fillRect(x*32+(y%2)*16+16+1,y*16+1,30,14);for(let i=0;i<24;i++){g.fillStyle='#0000001a';g.fillRect(x*32+(y%2)*16+rnd()*28|0,y*16+2+rnd()*12,.9,.35)}}speck(g,0,0,64,64,500,['#0002','#fff2'])});   // masegni, the grey trachyte slabs
const VPIAZ=texOf(64,64,g=>{g.fillStyle='#6a6a6c';g.fillRect(0,0,64,64);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=hex('#8a8a8e',(rnd()*20-10)|0);g.fillRect(x*16+1,y*16+1,14,14)}speck(g,0,0,64,64,500,['#0002','#fff2']);
  g.fillStyle='#ece8dc';g.fillRect(0,0,64,3);g.fillRect(0,0,3,64);g.fillStyle='#0002';g.fillRect(3,3,61,1)});   // the Piazza's grid of white Istrian bands
const VSKY=texOf(SKYW,SKYH,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#5a9ad8');gr.addColorStop(.5,'#a8cdec');gr.addColorStop(.86,'#f0e8d8');gr.addColorStop(1,'#e8dcc4');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const sx=2.3/6.2832*w;const sg=g.createRadialGradient(sx,58,2,sx,58,96);sg.addColorStop(0,'rgba(255,246,220,.95)');sg.addColorStop(.3,'rgba(255,232,190,.45)');sg.addColorStop(1,'rgba(255,220,180,0)');g.fillStyle=sg;g.fillRect(sx-96,0,192,128);
  for(let i=0;i<10;i++){g.fillStyle=`rgba(255,252,246,${.16+rnd()*.2})`;softCloud(g,rnd()*w,12+rnd()*40,50+rnd()*90,5+rnd()*8)}
  const hz=h-8,sil='#b8b0a8',sil2='#a8a098';
  g.fillStyle=sil;for(let x=0;x<w;x+=6+(rnd()*8|0)){const hh=3+rnd()*7;g.fillRect(x,hz-hh,8,hh+8)}
  const camp=(x,s)=>{g.fillStyle=sil2;g.fillRect(x-2*s,hz-26*s,4*s,26*s);g.beginPath();g.moveTo(x-2.6*s,hz-26*s);g.lineTo(x,hz-33*s);g.lineTo(x+2.6*s,hz-26*s);g.fill()};
  const dome=(x,r,lan)=>{g.fillStyle=sil2;g.fillRect(x-r-2,hz-12,2*r+4,12);g.beginPath();g.ellipse(x,hz-12,r,r*1.1,0,Math.PI,0);g.fill();if(lan){g.fillRect(x-1.5,hz-12-r*1.1-5,3,5)}};
  dome(300,14,1);dome(318,7,1);camp(336,.9);camp(288,.6);                     // La Salute
  dome(640,11,1);camp(668,1.05);g.fillStyle=sil2;g.fillRect(620,hz-9,60,9);      // San Giorgio Maggiore
  camp(120,.8);camp(470,.7);camp(860,.75);camp(960,.6);dome(180,8,1);dome(520,7,1);
  g.fillStyle='#d8d0c0';g.fillRect(0,hz,w,8)});
// Venetian "nizioleti": street names painted on the plaster in a black frame
function veNiz(g,l){g.fillStyle='#f6f4ee';g.fillRect(6,40,52,l[1]?20:13);g.strokeStyle='#111';g.lineWidth=1;g.strokeRect(7.5,41.5,49,l[1]?17:10);l.forEach((s,i)=>s&&txt(g,s,32,l[1]?46+i*7.5:46.5,s.length>11?4.2:s.length>8?5:6,'#111','900'))}
Object.assign(DRAW,{
 mv:(g,f)=>{g.fillStyle='#141416';g.fillRect(22,42,8,18);g.fillRect(34,42,8,18);g.fillStyle='#0a0a0a';g.fillRect(20,58,12,4);g.fillRect(32,58,12,4);
   g.fillStyle='#f4f4f2';g.beginPath();g.ellipse(32,32,14,13,0,0,7);g.fill();g.fillStyle='#1e2a7a';for(let y=22;y<44;y+=4)g.fillRect(18,y,28,2);g.fillStyle='#d81a20';g.fillRect(26,18,12,4);
   g.fillStyle='#b8865a';g.beginPath();g.arc(32,12,7,0,7);g.fill();g.fillStyle='#111';g.fillRect(27,13,10,2);g.fillStyle='#eecf80';g.fillRect(21,5,22,3);g.fillRect(25,0,14,6);g.fillStyle='#d81a20';g.fillRect(25,4,14,2);
   g.fillStyle='#5a3a2a';g.fillRect(44,30,16,3);for(let i=0;i<4;i++){g.fillStyle=['#e83a6a','#3a8ae8','#3ad06a','#f0c020'][i];g.beginPath();g.arc(47+i*4,27,2.2,0,7);g.fill()}
   g.fillStyle='#3a8ae8';if(f){g.beginPath();g.ellipse(10,12,4,6,0,0,7);g.fill()}else{g.beginPath();g.ellipse(12,30,4,6,0,0,7);g.fill()}},
 am:(g,f)=>{g.fillStyle='#7a7060';g.fillRect(23,42,7,18);g.fillRect(34,42,7,18);g.fillStyle='#f4f4f4';g.fillRect(21,58,11,4);g.fillRect(32,58,11,4);
   g.fillStyle='#f4f4f2';g.beginPath();g.ellipse(32,32,13,12,0,0,7);g.fill();g.fillStyle='#c81a20';for(let y=23;y<44;y+=4)g.fillRect(19,y,26,2);g.fillStyle='#8a6a40';g.fillRect(8,14,9,30);
   for(let i=0;i<4;i++){g.fillStyle=['#f0c020','#e83a3a','#f4f4f4','#3a6ae8'][i];g.beginPath();g.ellipse(12.5,18+i*7,3,2.4,0,0,7);g.fill()}
   g.fillStyle='#8a5a3a';g.beginPath();g.arc(32,12,7,0,7);g.fill();g.fillStyle='#eecf80';g.fillRect(21,5,22,3);g.fillRect(25,0,14,6);g.fillStyle='#2a4ab8';g.fillRect(25,4,14,2);
   const c=f?['#ff40c0','#40c0ff']:['#40ff80','#ffd040'];for(let i=0;i<2;i++){g.fillStyle=c[i];g.beginPath();g.ellipse(52,14+i*8,8,2.4,0,0,7);g.fill()}g.fillStyle='#ddd';g.fillRect(46,14,1,24)},
 tu:(g,f)=>{g.fillStyle='#f2a088';g.fillRect(24,42,6,14);g.fillRect(34,42,6,14);g.fillStyle='#f4f4f4';g.fillRect(23,54,8,4);g.fillRect(33,54,8,4);g.fillStyle='#8a5a2a';g.fillRect(22,58,10,3);g.fillRect(32,58,10,3);
   g.fillStyle='#d8cfa0';g.fillRect(22,36,20,8);g.fillStyle='#f0602a';g.beginPath();g.ellipse(32,28,13,11,0,0,7);g.fill();g.fillStyle='#ffe040';for(let i=0;i<6;i++)g.fillRect(22+rnd()*18,20+rnd()*14,2,2);
   g.fillStyle='#f2a088';g.beginPath();g.arc(32,11,7,0,7);g.fill();g.fillStyle='#f4f4f0';g.fillRect(22,4,20,3);g.fillRect(26,1,12,5);g.fillStyle='#111';g.fillRect(27,10,10,2);g.fillStyle='#2a6ab8';g.fillRect(12,20,8,14);
   g.fillStyle='#1a1a1a';g.fillRect(29,26,7,5);if(f){g.fillStyle='#fff';g.beginPath();g.arc(32,28,6,0,7);g.fill()}},
 ci:(g,f)=>{g.translate(32,32);g.rotate(f*Math.PI/3);g.fillStyle='#b8782a';g.beginPath();g.ellipse(0,0,20,12,0,0,7);g.fill();g.fillStyle='#e8b860';g.beginPath();g.ellipse(-1,-2,18,10,0,0,7);g.fill();
   g.fillStyle='#f6f2e8';g.beginPath();g.ellipse(-1,-6,12,7,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.ellipse(-4,-8,5,3,0,0,7);g.fill();g.fillStyle='#3a8a2a';g.fillRect(2,-10,3,2)},
 cic:g=>{g.fillStyle='#8a5a2a';g.fillRect(4,40,56,12);g.fillStyle='#6a4018';g.fillRect(4,50,56,2);for(const [x,c]of[[14,'#f6f2e8'],[32,'#c87a3a'],[50,'#e8d0a0']]){g.fillStyle='#d8a050';g.fillRect(x-7,33,14,7);g.fillStyle=c;g.beginPath();g.ellipse(x,32,6,4,0,0,7);g.fill()}txt(g,'CICCHETTI',32,60,5.5,'#7a1a1a','900')},
 spz:g=>{g.fillStyle='#d8eef4';g.beginPath();g.moveTo(18,14);g.lineTo(46,14);g.lineTo(42,52);g.lineTo(22,52);g.fill();g.fillStyle='#f06a10';g.beginPath();g.moveTo(19,22);g.lineTo(45,22);g.lineTo(42,50);g.lineTo(22,50);g.fill();
   g.fillStyle='#ffffffaa';for(let i=0;i<5;i++)g.fillRect(24+i*4,26+i*4,5,5);g.fillStyle='#f8a020';g.beginPath();g.arc(44,20,8,0,7);g.fill();g.fillStyle='#ffd060';g.beginPath();g.arc(44,20,5,0,7);g.fill();g.fillStyle='#3a7a2a';g.beginPath();g.arc(26,18,3,0,7);g.fill();g.fillStyle='#f4f4f4';g.fillRect(30,54,4,8);g.fillRect(24,60,16,2)},
 gd:g=>{g.fillStyle='#111';g.beginPath();g.moveTo(4,40);g.quadraticCurveTo(32,58,60,34);g.lineTo(60,30);g.quadraticCurveTo(32,50,4,36);g.fill();g.fillStyle='#ccc';g.fillRect(56,24,3,8);g.fillStyle='#a01020';g.fillRect(26,40,10,5);
   g.fillStyle='#f4f4f2';g.fillRect(12,20,8,16);g.fillStyle='#1e2a7a';for(let y=22;y<36;y+=4)g.fillRect(12,y,8,2);g.fillStyle='#b8865a';g.beginPath();g.arc(16,15,4,0,7);g.fill();g.fillStyle='#eecf80';g.fillRect(10,10,12,2);g.fillStyle='#8a6a40';g.fillRect(20,22,2,26)},
 sv:g=>{g.fillStyle='#f0c010';g.fillRect(24,10,18,38);g.beginPath();g.ellipse(36,50,16,9,0,0,7);g.fill();g.fillStyle='#111';g.fillRect(18,56,28,4);g.fillRect(22,8,22,4);txt(g,'VE',33,30,9,'#c8102e','900')},
 mg:g=>{const c=['#e83a6a','#3a8ae8','#3ad06a','#f0c020'];for(let i=0;i<4;i++){g.fillStyle=c[i];g.beginPath();g.arc(20+(i%2)*24,20+(i>>1)*24,8,0,7);g.fill();g.fillStyle='#ffffffaa';g.beginPath();g.arc(17+(i%2)*24,17+(i>>1)*24,2.5,0,7);g.fill()}}});
Object.assign(SP,{mv:mk('mv',2),am:mk('am',2),tu:mk('tu',2),ci:mk('ci',3),cic:mk('cic'),spz:mk('spz'),gd:mk('gd'),sv:mk('sv'),mg:mk('mg')});
Object.assign(BEH,{mv:'i',am:'w'});
Object.assign(ST,{mv:{hp:3,sp:1.7,dmg:7,z:0,hs:1,ws:.62},am:{hp:2,sp:2.5,dmg:4,z:0,hs:.95,ws:.6}});
// every bridge: the cells it spans, the axis it climbs along and how high its crest is (the camera climbs too)
const VBR=[{k:'rialto',x0:15,x1:17,y0:10.3,y1:14.7,ax:'y',H:.75},{k:'accademia',x0:5,x1:6,y0:10.3,y1:14.7,ax:'y',H:.55},
  {k:'ponte',x0:11,x1:12,y0:3.4,y1:5.6,ax:'y',H:.38,cx:11.5,cy:4.5,rot:1},{k:'ponte',x0:11,x1:12,y0:7.4,y1:9.6,ax:'y',H:.38,cx:11.5,cy:8.5,rot:1},
  {k:'ponte',x0:3,x1:4,y0:16.4,y1:18.6,ax:'y',H:.38,cx:3.5,cy:17.5,rot:1},{k:'ponte',x0:3,x1:4,y0:21.4,y1:23.6,ax:'y',H:.38,cx:3.5,cy:22.5,rot:1},
  {k:'ponte',x0:30,x1:31,y0:25.4,y1:27.6,ax:'y',H:.38,cx:30.5,cy:26.5,rot:1}];
// small bridges cross the rii from west to east: their climbing axis is x
for(const b of VBR)if(b.rot){const cx=b.cx,cy=b.cy;b.ax='x';b.x0=cx-1.1;b.x1=cx+1.1;b.y0=cy-.5;b.y1=cy+.5}
function veBH(x,y){for(const b of VBR){if(x<b.x0||x>b.x1||y<b.y0||y>b.y1)continue;const u=b.ax==='y'?(y-b.y0)/(b.y1-b.y0):(x-b.x0)/(b.x1-b.x0);return b.H*Math.sin(Math.PI*u)}return 0}
CITIES.ve={id:'ve',name:'Venezia',ht:{T:3.3,X:3.3,K:9,D:3.3,O:4.2},full:'TXKDO',mdl:{T:'basilica',X:'basilica',K:'campanile',D:'ducale',O:'orologio'},colCol:0xece6da,day:true,fog:[232,226,214],fogD:30,sunA:2.3,fogC:0xe8e2d4,fogN:12,fogF:50,bgC:0xa8cdec,sunI:3.1,hemiI:1.6,
  covSun:(x,y)=>.3,wh:{a:3,b:3,c:3,d:3,T:3.3,X:3.3,K:9,D:3.3,O:4.2,W:.1},facades:'abcd',hazard:'acquaalta',noBalu:true,wz:.3,ammoN:30,drop:.4,
  build(){const m=blank(),rect=rectOn(m);
    rect(0,11,31,13,'W');                                   // Canal Grande
    rect(15,11,16,13,'B');rect(5,11,5,13,'B');              // Ponte di Rialto, Ponte dell'Accademia
    // ---- north: San Polo and the Rialto markets
    rect(2,2,8,6,'q');                                      // Campo San Polo
    rect(5,7,5,10,'.');rect(4,10,6,10,'.');                 // down to the Accademia
    rect(11,1,11,10,'W');rect(11,4,11,4,'B');rect(11,8,11,8,'B');   // Rio di San Polo and its two bridges
    rect(9,4,10,4,'.');rect(9,8,10,8,'.');rect(9,7,9,8,'.');rect(7,7,9,7,'.');
    rect(12,2,29,2,'.');rect(12,3,12,4,'.');                // the Ruga
    rect(13,6,19,9,'q');rect(12,8,12,8,'.');rect(13,3,13,5,'.');   // the Erbaria
    rect(14,10,24,10,'.');                                  // Riva del Vin
    rect(21,5,27,8,'q');rect(20,7,20,7,'.');rect(24,3,24,4,'.');   // the Pescaria
    rect(28,2,28,9,'.');rect(25,9,28,9,'.');rect(29,5,30,5,'.');rect(30,3,30,5,'.');
    // ---- south: San Marco
    rect(4,14,20,14,'.');                                   // Riva del Ferro
    rect(14,15,18,16,'q');                                  // Campo San Bortolomio
    rect(1,17,13,17,'.');rect(1,15,1,26,'.');rect(1,22,2,22,'.');
    rect(3,14,3,26,'W');rect(3,17,3,17,'B');rect(3,22,3,22,'B');   // Rio di San Moisè
    rect(6,15,6,16,'.');rect(9,15,10,16,'q');               // Campo San Luca
    rect(17,17,17,18,'.');m[18][18]='O';                    // the Marzaria and the clock tower
    rect(6,19,23,22,'q');                                   // Piazza San Marco
    rect(4,22,5,22,'.');                                    // Calle Larga XXII Marzo
    rect(20,23,23,25,'q');m[23][20]='K';                    // the Piazzetta and the Campanile
    rect(24,19,27,22,'T');m[20][24]='X';m[21][24]='X';      // the Basilica
    rect(24,18,27,18,'q');rect(28,15,28,22,'.');            // Piazzetta dei Leoncini, Calle de la Canonica
    rect(24,23,29,25,'D');                                  // Palazzo Ducale
    rect(19,15,22,15,'.');rect(22,15,27,17,'q');            // Campo Santa Maria Formosa
    rect(29,19,29,22,'.');rect(30,19,30,25,'W');            // Rio di Palazzo
    rect(4,26,31,26,'.');rect(30,26,30,26,'B');             // the Molo and the Ponte della Paglia
    rect(0,27,31,27,'W');rect(2,26,3,26,'W');              // Bacino di San Marco
    seed=7171;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(m[y][x]==='#'){const r=rnd();m[y][x]=r<.3?'a':r<.55?'b':r<.8?'c':'d'}return m},
  signs:[[5,1,['CAMPO','SAN POLO']],[17,5,['ERBARIA','']],[20,9,['RIVA','DEL VIN']],[24,4,['PESCARIA','']],[9,14,['RIVA','DEL FERRO']],[16,17,['CAMPO','S. BORTOLOMIO']],[18,17,['MARZARIA','S. ZULIAN']],
    [9,18,['PROCURATIE','VECIE']],[25,14,['CAMPO S. MARIA','FORMOSA']],[29,17,['CALLE DE LA','CANONICA']],[5,23,['CALLE LARGA','XXII MARZO']],[11,18,['CAMPO','S. LUCA']],[2,14,['FONDAMENTA','S. MOISÈ']],[29,27,['RIVA DEI','SCHIAVONI']]],
  graf:[[13,16,['NO GRANDI NAVI','']],[8,8,['VENEXIA NO XE','DISNEYLAND']],[26,4,['TOURIST','GO HOME']],[2,20,['SPRITZ','O MORTE']],[29,10,['OSTREGA','']],[22,1,['W SAN MARCO','']],[12,24,['ACQUA ALTA?','BOH']]],
  extraTex(ct){const m=this.build(),T=this.T;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(!'abcd'.includes(m[y][x])||ct.has(y*MW+x))continue;if([[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>(m[y+dy]||[])[x+dx]==='W'))ct.set(y*MW+x,T.water[hsh(x,y)%4])}},
  tex(){seed=88;const F=b=>[veFacade(b,'bacaro'),veFacade(b,'maschere'),veFacade(b,'murano'),veFacade(b,'portone'),veFacade(b,'souvenir'),veFacade(b,'shut')];
    return{WT:{a:F('#c86a50'),b:F('#e0a878'),c:F('#d8806a'),d:F('#e8c89a'),T:[veFacade('#e8e0d0','portone')],X:[veFacade('#e8e0d0','portone'),veFacade('#e8e0d0','portone')],K:[veFacade('#a85a3a','shut')],D:[veFacade('#e8b0a0','shut')],O:[veFacade('#ece6da','portone')]},
      ARCH:[veFacade('#c86a50','shut'),veFacade('#e0a878','shut')],SHOPS:[veShop()],
      water:[veFacade('#c86a50','acqua'),veFacade('#e0a878','acqua'),veFacade('#d8806a','acqua'),veFacade('#e8c89a','acqua')],
      plaque:l=>texOf(64,128,g=>{g.drawImage(veFacade_('#e0a878','portone').c,0,0,64,128);veNiz(g,l)}),
      graffiti:l=>texOf(64,128,g=>{g.drawImage(veFacade_('#d8806a','shut').c,0,0,64,128);g.save();g.translate(32,98);g.rotate(-.1);l.forEach((s,i)=>{if(!s)return;const z=s.length>9?5:s.length>6?7:10;txt(g,s,0,i*11-4,z,'#111','900');txt(g,s,-1,i*11-5,z,i?'#f0d040':'#40c0f0','900')});g.restore()})}},
  arch:(x,y)=>ARCH[hsh(x,y)%2],floors:[VMAS,VMAS,VPIAZ,VMAS,WATER],outFloor:0,vault:VAULT,sky:VSKY,noShop:'TXKDO',
  start:{x:4.5,y:3.5,a:Math.PI/2},menu:{x:9.5,y:20.5,a:0},exit:{x:23.3,y:21,label:'Basilica di San Marco'},
  foes:[['mv',3,3],['mv',7,5],['mv',18,7],['mv',23,6],['mv',28,4],['mv',17,15],['mv',10,21],['mv',19,21],['mv',22,24],['mv',26,16],
    ['am',14,2],['am',19,2],['am',13,8],['am',25,7],['am',8,14],['am',10,16],['am',1,20],['am',14,20],['am',28,19],['am',12,26],
    ['c',8,20],['c',12,22],['c',16,19],['c',20,20],['c',14,7],['u',22,26],['u',8,26],['u',18,10],['u',4,14]],
  pick:[['h',3,6],['r',8,7],['e',14,9],['h',27,8],['r',30,3],['h',12,17],['e',1,25],['r',27,15],['h',15,22],['e',29,20],['h',6,26],['r',21,24],
    ['a',2,2],['a',12,2],['a',19,6],['a',22,8],['a',21,10],['a',28,9],['a',5,14],['a',14,15],['a',10,16],['a',6,22],['a',13,19],['a',22,21],['a',18,26],['a',1,15],['a',28,17],['a',26,26]],
  npcs:[[2.5,3.0,7.5,3.0],[14.5,6.4,18.5,6.4],[7.5,19.6,16.5,19.6],[8.5,22.4,18.5,22.4],[22.4,16.4,26.6,16.4],[6.5,26.3,18.5,26.3]],
  obs(ob){
    for(const [x,y]of[[5.5,4.5],[16.5,8.1],[24.5,6.5],[24.5,15.4]])ob('vp',x,y,.42,.9,1);                                   // vere da pozzo, the well heads of the campi
    for(const [x,y,r]of[[13.6,6.6,0],[19.4,8.4,0],[22.2,5.5,1.57],[26.8,7.4,1.57],[15.5,15.4,0]])ob('vk',x,y,.5,1.3,1.4),obs[obs.length-1].rot=r;   // stalls of masks and fake glass
    for(const [x,y]of[[21.6,7.5],[25,5.5]])ob('vf',x,y,.5,1.2,1.4);                                                                  // fish stalls of the Pescaria
    for(const [x,y]of[[8.4,2.6],[27.3,16.6],[22.6,17.4]])ob('vt',x,y,.4,.9,1);                                                        // bacaro tables
    for(const [x,y]of[[16.5,15.6]])ob('vg',x,y,.32,1.8,.6);                                                                          // Goldoni, laughing
    for(const [x,y]of[[8.3,19.15],[12.3,19.15],[16.3,19.15],[8.3,22.85],[12.3,22.85],[16.3,22.85],[7.5,14.15],[19.5,14.15],[4.5,26.75],[13.5,26.75],[27.5,26.75]])ob('L',x,y,.12,1.8,.45);
    for(const [x,y]of[[20.6,26.0],[23.4,26.0]])ob('_cl',x,y,.3,4,.6);                                                                // the two columns (drawn with the city)
    for(const [x,y]of[[25.2,18.15],[26.8,18.15]])ob('vl',x,y,.28,.5,.8)},                                                                // the red lions of the Leoncini
  lights:[],shot:'ci',bolt:'mg',hpS:'spz',amS:'cic',icon:'mv',band:['#f06a10','#f4f4f2','#1e2a7a'],noCorpse:'',
  mus:{bpm:118,bass:[57,50,55,48,53,50,52,45],arp:[[69,72,76,81],[69,74,77,81],[67,71,74,79],[67,72,76,79],[65,69,72,77],[65,69,74,77],[64,68,71,76],[64,69,72,76]]},
  mini(mg,s){mg.fillStyle='#d8b070';for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(map[y][x]==='B')mg.fillRect(x*s,y*s,s,s);
    mg.fillStyle='#f0e6d0';mg.fillRect(24*s,19*s,4*s,4*s);mg.fillStyle=doorOpen?'#2fd27a':'#6a4a2a';mg.fillRect(24*s-1,20*s-1,s+2,2*s+2);mg.fillStyle='#e8a090';mg.fillRect(24*s,23*s,6*s,3*s);mg.fillStyle='#b85a3a';mg.fillRect(20*s,23*s,s,s);
    mg.fillStyle='#ffd8b0';for(const t of VTOUR)mg.fillRect(t.x*s-1,t.y*s-1,2,2);mg.fillStyle='#111';for(const g of VGOND)mg.fillRect(g.x*s-2,g.y*s-1,4,2)},
  legend:[['mv','Venditore di "vetro di Murano"'],['am','Ambulante di gondole luminose'],['tu','Turisti: se ti chiudono, spara e scappano'],['gd','Gondolieri nei canali'],['sv','Stivali per l\'acqua alta'],['ci','Cicchetto, il tuo colpo'],['spz','Spritz, salute']],
  kill:{mv:['Venditore abbattuto: pioggia di vetro "di Murano" made in China','«Murano, Mur...» e giù una cascata di gondoline','Il vetro di Murano era plastica: rimbalza ovunque','Saldi finali: tutto a terra, gratis'],
    am:['Ambulante abbattuto: le gondole luminose lampeggiano ancora per terra','Piovono maschere di plastica da tre euro','Fine della svendita: «Ultimo prezzo, amico!»'],
    c:['Piccione di San Marco abbattuto','Un piccione in meno sopra la tua testa'],u:['Gabbiano abbattuto: lo spritz è salvo','Il gabbiano non ti ruberà il cicchetto']},
  brag:['Murano, Murano, amico!','Vero vetro di Murano, made in China!','Amico! Prezzo speciale per te!','Dieci euro, amico, solo per te!','Murano originale, guarda, guarda!','Tre per dieci, amico, tre per dieci!','Vetro di Murano, garanzia una settimana!','Amico, ti faccio sconto, ultimo prezzo!','Pesciolino di Murano, bello per la mamma!','Questo è vetro vero, l\'ho fatto io stamattina!'],
  vline:['Gondola luminosa, amico! Cinque euro!','Maschera originale veneziana! Made in China!','Selfie stick, amico? Selfie stick!','Amico, guarda! Si accende! Bellissima!','Cappello da gondoliere, dieci euro!','Calamita, portachiavi, tutto un euro!'],
  steal:n=>{const q='Cinque euro, amico! Paghi in cicchetti!';talk(q,'am');return n?`«${q}» Ti ha fregato ${n} cicchetti per una gondolina di plastica`:`«Niente cicchetti? Allora compri gondola!» e se ne va offeso`},
  tline:['Excuse me! Photo please?','Where is San Marco?','Oh my god, so romantic!','Is this the Rialto?','Selfie! Selfie!','Wow, Venice is like Las Vegas!','How much for the gondola?','Do you speak English?'],
  gline:['Gondola, gondola! Ottanta euro mezz\'ora!','Ocio! Ocio al gondolin!','Oooh sole mioo!','Gondola, amore! Gondola!','Pope! Premi a sinistra!'],
  chic:['Bondì, foresto!','Xe Carnevale tuto l\'ano, cocco!','Ocio, che el sior xe mascarà!','Ma che bel spritz che te ga in man!','Semo veneziani, mica turisti!'],
  col:{mdl:'stivale',sc:.62,lab:'Stivali',emo:'🥾',one:'Stivale di gomma',many:'stivali di gomma',pts:[[2,6],[30,4],[24,8],[1,24],[10,15],[27,17],[29,22]],
    got:n=>n?`Stivale di gomma! Ne mancano ${n}`:'',lines:['Di gomma, giallo, numero 44','Con l\'acqua alta servono, fidati','Ostrega, un altro stivale!','Il veneziano vero ne ha sette paia','Profuma di laguna']},
  txt:{tag:'Spritz, cicchetti e acqua alta',blurb:"Venditori di finto vetro di Murano che urlano «Murano, Murano, amico!», ambulanti di gondole luminose e maschere made in China, piccioni e gabbiani. Orde di turisti ti bloccano le calli: se ti chiudono in un angolo, un colpo e scappano. Trova i 7 stivali di gomma per l'acqua alta e la Basilica di San Marco si aprirà.",
    go:'Ciò, andemo!',coverS:'Al coperto',coverT:'Al riparo',ammo:'Cicchetti',noAmmo:'Cicchetti finiti! Cerca un bacaro',ammoPick:'Tagliere di cicchetti +30',hpPick:'Spritz! +30 salute',hpPickK:{h:'Spritz Aperol! +30 salute',r:'Spritz al Select, quello vero! +30 salute',e:'Spritz al Campari! +30 salute'},
    obj:n=>`Trova ancora ${n} stivali per aprire San Marco`,open:'La Basilica di San Marco è aperta: entra dal portale centrale',opened:'Tutti e 7 gli stivali! La Basilica di San Marco si è aperta',all:'Tutti i venditori abusivi eliminati!',
    winT:'Venezia è salva',win:(tm,k,t)=>`Sei entrato in San Marco in ${tm}, con 7 stivali di gomma e ${k} nemici eliminati su ${t}.${k===t?' Le calli sono libere dai venditori abusivi: spritz per tutti, anche per i piccioni.':' Qualche «amico» vende ancora gondoline luminose, ma ormai nessuno compra più.'}`,
    lose:(tm,k,t)=>`Ti hanno fermato dopo ${tm}, con ${k} nemici eliminati su ${t}. Ricorda: se i turisti ti chiudono, un colpo e scappano; e nell'acqua alta ogni stivale ti fa andare più svelto.`}};
let VTOUR=[],VGOND=[],VSOUV=[],VALTA=null;

const WAKE={m:()=>snd(150,.15,'square',.05,200),d:()=>snd(260,.15,'square',.05,200),c:()=>snd(1100,.15,'square',.05,-500),
  s:()=>{for(const t of[0,.17]){snd(420,.12,'square',.06,0,t);snd(525,.12,'square',.05,0,t)}},w:()=>{snd(1800,.08,'sine',.08);snd(1500,.14,'sine',.08,0,.1)},u:()=>snd(1300,.35,'sawtooth',.05,-700),r:()=>noise(.4,.1,6000,3000)};
function loadCity(id){C=CITIES[id];WH=C.wh;setDims(C);CLIP[1].constant=MW-1.02;
  if(!C.T){C.T=C.tex();const m=C.build();C.ct=new Map();const T=C.T;
    for(const [x,y,l]of placeSigns(m,C.signs,C.facades))C.ct.set(y*MW+x,T.plaque(l));for(const [x,y,l]of placeSigns(m,C.graf,C.facades))C.ct.set(y*MW+x,T.graffiti(l));if(C.extraTex)C.extraTex(C.ct);placeScritte(m,T)}
  WT=C.T.WT;ARCH=C.T.ARCH;SHOPS=C.T.SHOPS;CELLTEX=C.ct;DAY=!!C.day;[FR,FG,FB]=C.fog||[24,12,34];FOGD=C.fogD||17;LMO=DAY?1:0;LC=DAY?[.6,.62,.64,.52,.74,.36]:[.74,1.05,.74,.7,.76,.22];SA=C.sunA||0;SUX=Math.cos(SA);SUY=Math.sin(SA);document.body.classList.toggle('day',DAY);
  for(const [id2,k]of[['i_h',C.hpS],['i_t',C.shot]]){const g=$(id2).getContext('2d');g.clearRect(0,0,64,64);g.drawImage(SP[k].can[0],0,0)}{const g=$('i_e').getContext('2d');g.clearRect(0,0,64,64);g.font='46px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(C.col.emo,32,35)}$('foesL').textContent=C.col.lab;
  $('ammoL').textContent=C.txt.ammo;$('coverS').textContent=C.txt.coverS;$('coverT').textContent=C.txt.coverT}

const hsh=(x,y)=>((x*73856093)^(y*19349663))>>>0;


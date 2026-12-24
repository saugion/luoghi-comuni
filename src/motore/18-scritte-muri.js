import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {rnd, texOf, speck, txt} from './01-opzioni.js';
import {WORLD} from './06-render-base.js';

// ================= scritte sui muri: more folk graffiti in every city, and the Maradona mural in Napoli =================
export const SCRITTE={
 bo:[['IL RAGÙ CON','GLI SPAGHETTI','È REATO'],['TORTELLINI','SOLO IN BRODO'],['SÓCC’MEL!'],['LA PANNA','DENUNCIATELA'],['CERCO STANZA,','OFFRO UN','RENE']],
 na:[['JUVE','MERDA'],['CHE VI SIETE','PERSI!'],['MARADONA','È MEGLIO','’E PELÉ'],['SAN GENNÀ,','PIENZACE TU'],['ANANAS SULLA','PIZZA:','41 BIS'],['CCÀ NISCIUNO','È FESSO']],
 mi:[['MONOLOCALE','9 MQ','1.200 €'],['TAAAC!'],['FIGA,','IL FATTURATO!'],['TI AMO,','MA HO','UNA CALL'],['LA NEBBIA','ERA MEGLIO']],
 rm:[['AÓOO!'],['STI CAZZI'],['MECOJONI'],['ANTO’,','FA CALDO'],['CINGHIALE','LIBERO'],['ER COLOSSEO','È DA FINÌ'],['LAURA TORNA,','T’HO LAVATO','’A PANDA']],
 pa:[['IL PROBLEMA','È IL TRAFFICO'],['SUCA'],['ARANCINO?','A CATANIA!'],['U PANI CA','MEUSA CURA','TUTTO'],['POSTEGGIO','MIO DAL','1987']],
 ve:[['CAFFÈ 15 €','SEDUTO 40'],['MONA','CHI LEGGE'],['← DI QUA','PER','SAN MARCO →'],['NO XE','UN LAGO'],['COCAI LADRI','DE PANINI']],
 ca:[['CONTINENTE?','NO, GRAZIE'],['ICHNUSA,','NON ACQUA'],['SU PORCEDDU','NON SI TOCCA'],['IL POETTO','È MEGLIO','DEI CARAIBI'],['CHI RUBA','SABBIA È UNU','CONCA ’E','MODDIZZOSU']]};

const MURALE={x:14,y:3};

// Quartieri Spagnoli, the wall on Via Toledo (two cells: y and y+1)
export const INK={bo:'#b0121c',na:'#0a55b8',mi:'#111111',rm:'#8a1010',pa:'#c4106a',ve:'#0b4f7a',ca:'#9a1a10'};

function scritta(base,lines,ink,k){return texOf(64,128,g=>{g.drawImage(base.c,0,0,64,128);
  // a rough coat of lime, so the words can be read over shutters and doors
  stato.seed=900+k*37;g.fillStyle='#efe6d2';g.beginPath();const P=[[2,74],[20,71],[44,73],[62,71],[61,96],[63,121],[42,123],[18,121],[1,123],[3,98]];P.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x+rnd()*2-1,y+rnd()*3-1.5));g.fill();speck(g,3,74,58,46,160,['#0000001c','#ffffff50']);
  g.save();g.translate(32,97);g.rotate((k%2?1:-1)*.06);
  g.font='900 10px Rubik,Arial,sans-serif';const wid=Math.max(...lines.map(s=>g.measureText(s).width)),z=Math.min(19,10*55/wid,40/(lines.length*1.08)),lh=z*1.12;
  lines.forEach((s,i)=>{const y=(i-(lines.length-1)/2)*lh;txt(g,s,.6,y+.6,z,'#0003','900');txt(g,s,0,y,z,i&&lines.length>1&&i===lines.length-1?'#141414':ink,'900')});g.restore()})}

export function placeScritte(m,T){const list=SCRITTE[stato.C.id];if(!list)return;
  const open=(x,y)=>{const c=(m[y]||[])[x];return c==='.'||c==='q'||c==='='||c==='p'},walk=new Set(stato.C.cells.map(([x,y])=>y*stato.MW+x));
  const taken=[...stato.C.ct.keys()].map(k=>[k%stato.MW,(k/stato.MW)|0]);
  if(stato.C.id==='na')for(const dy of[0,1]){const t=texOf(64,128,g=>{g.fillStyle='#d9c9a8';g.fillRect(0,0,64,128);speck(g,0,0,64,128,500,['#0002','#fff3'])});stato.C.ct.set((MURALE.y+dy)*stato.MW+MURALE.x,t);taken.push([MURALE.x,MURALE.y+dy])}
  // walls you can stand back from and read
  const cand=[];for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){if(!stato.C.facades.includes(m[y][x])||stato.C.ct.has(y*stato.MW+x))continue;let best=0;const sides=[[1,0],[-1,0],[0,1],[0,-1]];
    // not under a portico (shop fronts and arches hide the wall there), and no lamp post right in front
    if(sides.some(([dx,dy])=>(m[y+dy]||[])[x+dx]==='p'))continue;
    for(const [dx,dy]of sides)if(open(x+dx,y+dy)&&walk.has((y+dy)*stato.MW+x+dx)&&!stato.C.solid.concat(stato.C.lampAt).some(q=>{const i=typeof q[0]==='string'?1:0;return(q[i]|0)===x+dx&&(q[i+1]|0)===y+dy}))best=Math.max(best,open(x+2*dx,y+2*dy)?2:1);if(best)cand.push([x,y,best])}
  const far=(p,set)=>Math.min(99,...set.map(([x,y])=>Math.hypot(p[0]-x,p[1]-y))),st=[stato.C.start.x|0,stato.C.start.y|0];
  const base=T.graffiti(['','']),done=[];
  const put=(p,k)=>{taken.push(p);done.push(p);stato.C.ct.set(p[1]*stato.MW+p[0],scritta(base,list[k],INK[stato.C.id],k))};
  let pool=cand.filter(c=>c[2]===2&&c[0]>2&&c[1]>2&&c[0]<stato.MW-3&&c[1]<stato.MH-3);if(pool.length<list.length*3)pool=cand;
  // the first ones are where you pass right away and by the way out, the others spread over the middle of town
  const ex=[stato.C.exit.x|0,stato.C.exit.y|0],mid=[stato.MW/2,stato.MH/2],want=[[st,5],[st,10],[ex,6],[st,15]];
  list.forEach((l,k)=>{if(stato.C.id==='rm'&&k===2){const a=done[1];return put(cand.filter(c=>far(c,taken)>0).sort((p,q)=>far(p,[a])-far(q,[a]))[0],k)}
    let free=pool.filter(c=>far(c,taken)>=3);if(!free.length)free=cand.filter(c=>far(c,taken)>0);
    const score=c=>k<want.length?-Math.abs(far(c,[want[k][0]])-want[k][1]):Math.min(11,far(c,done))-far(c,[mid])*.25;
    put(free.map(c=>[c,score(c)]).sort((a,b)=>b[1]-a[1])[0][0],k)});
  stato.C.scritteAt=done}

function maradonaTex(){const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');
  const circ=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()},box=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
  const sky=g.createLinearGradient(0,0,0,512);sky.addColorStop(0,'#0b4ea8');sky.addColorStop(1,'#4db4f0');box(0,0,512,512,sky);
  g.strokeStyle='#ffffff30';g.lineWidth=16;for(let a=0;a<24;a++){g.beginPath();g.moveTo(256,200);g.lineTo(256+Math.cos(a/24*6.283)*520,200+Math.sin(a/24*6.283)*520);g.stroke()}
  g.strokeStyle='#ffd23a';g.lineWidth=13;g.beginPath();g.ellipse(256,70,86,22,0,0,7);g.stroke();
  // jersey
  g.fillStyle='#6cc6f4';g.beginPath();g.moveTo(92,512);g.lineTo(116,350);g.quadraticCurveTo(180,290,256,292);g.quadraticCurveTo(332,290,396,350);g.lineTo(420,512);g.fill();
  g.fillStyle='#fff';g.beginPath();g.moveTo(212,294);g.lineTo(256,338);g.lineTo(300,294);g.lineTo(286,288);g.lineTo(256,316);g.lineTo(226,288);g.fill();
  box(230,250,52,52,'#c98a62');circ(256,200,78,'#d99c70');circ(180,208,16,'#c98a62');circ(332,208,16,'#c98a62');
  // the curls
  stato.seed=1986;for(let i=0;i<150;i++){const a=3.05+rnd()*3.32,r=66+rnd()*34;circ(256+Math.cos(a)*r,196+Math.sin(a)*r*1.02,16+rnd()*10,rnd()<.85?'#1a1008':'#3a2414')}
  for(let i=0;i<34;i++){const s=i%2?1:-1;circ(256+s*(72+rnd()*22),190+rnd()*78,13+rnd()*9,'#1a1008')}
  g.lineCap='round';g.strokeStyle='#1a1008';g.lineWidth=9;for(const s of[-1,1]){g.beginPath();g.moveTo(256+s*46,176);g.quadraticCurveTo(256+s*28,164,256+s*12,176);g.stroke();circ(256+s*28,193,8,'#24140c')}
  g.strokeStyle='#a86a48';g.lineWidth=7;g.beginPath();g.moveTo(256,194);g.lineTo(250,228);g.lineTo(264,229);g.stroke();
  g.fillStyle='#5a2418';g.beginPath();g.moveTo(224,244);g.quadraticCurveTo(256,276,290,244);g.quadraticCurveTo(256,256,224,244);g.fill();
  txt(g,'10',256,420,110,'#fff','900');txt(g,'D10S',84,88,58,'#ffd23a','900');
  circ(432,120,46,'#fff');g.fillStyle='#222';for(const [x,y,r]of[[432,120,15],[432,80,9],[470,108,9],[456,154,9],[408,154,9],[394,108,9]])circ(x,y,r,'#222');
  box(0,450,512,62,'#08306a');txt(g,'DIEGO VIVE',256,483,52,'#fff','900');
  g.strokeStyle='#f4f0e4';g.lineWidth=14;g.strokeRect(7,7,498,498);return c}

export function buildMaradona(){const M=MURALE,X=M.x+1,Z=M.y+1,G=new THREE.Group(),std=(col,o)=>new THREE.MeshStandardMaterial(Object.assign({color:col,roughness:.8},o||{}));
  const tx=new THREE.CanvasTexture(maradonaTex());tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
  const art=new THREE.Mesh(new THREE.PlaneGeometry(1.66,1.66),std(0xffffff,{map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.18}));art.rotation.y=Math.PI/2;art.position.set(X+.012,1.16,Z);G.add(art);
  const add=(geo,mat,x,y,z)=>{const q=new THREE.Mesh(geo,mat);q.position.set(X+x,y,Z+z);q.castShadow=true;G.add(q);return q};
  const B=(w,h,d,col,x,y,z)=>add(new THREE.BoxGeometry(w,h,d),std(col),x,y,z);
  // the little altar: table, cloth, candles, flowers, a framed photo and a scarf
  B(.2,.2,1.0,0x6a3a1a,.11,.1,0);B(.24,.03,1.1,0xf4f4f4,.12,.215,0);B(.012,.09,1.1,0x3aa0e8,.245,.175,0);
  const wax=std(0xf8f0d8),fire=new THREE.MeshBasicMaterial({color:0xffc24a});
  for(const [z,h,col]of[[-.46,.13,0],[-.33,.09,1],[-.19,.15,0],[.2,.11,1],[.33,.16,0],[.46,.08,0]]){add(new THREE.CylinderGeometry(.028,.028,h,8),col?std(0xd02828):wax,.14,.23+h/2,z);const f=add(new THREE.SphereGeometry(.022,8,6),fire,.14,.252+h,z);f.scale.y=1.8;f.castShadow=false}
  B(.02,.14,.13,0xd8a83a,.07,.3,0);B(.024,.1,.09,0x2a70c8,.072,.3,0);
  for(let i=0;i<14;i++){const z=(i<7?-1:1)*(.07+(i%7)*.012);add(new THREE.SphereGeometry(.022,6,5),std([0xe83a4a,0xffffff,0xffd23a,0x3aa0e8][i%4]),.19+(i%3)*.012,.255+(i%2)*.025,z)}
  for(let i=0;i<12;i++)B(.014,.07,.16,i%2?0xffffff:0x3aa0e8,.022,2.08-Math.sin(i/11*Math.PI)*.07,-.88+i*.16);
  WORLD.add(G)}

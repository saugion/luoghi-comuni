import * as THREE from '../../../three/three.module.min.js';
import {stato} from '../../stato.js';
import {DRAW, mk, SP} from '../../motore/02-grafica-2d.js';
import {BEH, ST, CITIES} from '../bologna-napoli/01-dati.js';
import {WAKE} from '../../motore/03b-carica-mappa.js';
import {P, foes, items, AC, snd, noise} from '../../motore/04-stato-audio-input.js';
import {burst, COLS} from '../../motore/05-logica.js';
import {CAM, MUZ, PLIGHT, WORLD, box, cyl, sph, mergeByMat, MODELS, PROPS} from '../../motore/06-render-base.js';
import {std, mesh, sphG} from '../../motore/07-nemici-3d.js';
import {fromGLB, glowS} from '../venezia/02-3d.js';
import {setDims} from '../piante/01-comune.js';
import {FREEC} from '../../motore/13-casualita.js';
import {CGLB} from '../../motore/14-caricamento.js';

// ================= Bologna: the drunk students of Piazza Verdi and the junkies of the Montagnola =================
// Needs CITIES.bo.zone = {verdi:[x0,y0,x1,y1], montagnola:[x0,y0,x1,y1]} from the town plan.
export let GH=()=>0;

// run once, in the order listed in main.js
export function avvia(){
// height of the ground: only the Montagnola is raised
{const BO=CITIES.bo,Z=BO.zone;if(Z){
const inZ=(z,x,y,m=0)=>x>=z[0]-m&&x<z[2]+1+m&&y>=z[1]-m&&y<z[3]+1+m;
Object.assign(DRAW,{
 su:(g,f)=>{g.fillStyle='#1c2a50';g.fillRect(24,42,6,17);g.fillRect(34,42+(f?-2:0),6,17);g.fillStyle='#8a1424';g.fillRect(22,21,20,23);g.fillStyle='#f2c060';g.fillRect(19,21,26,4);g.fillStyle='#eba884';g.beginPath();g.arc(32,13,9,0,7);g.fill();g.fillStyle='#48240f';g.fillRect(23,3,18,7);g.fillStyle='#e8342c';g.beginPath();g.arc(32,15,2.4,0,7);g.fill();g.fillStyle='#1a6a2a';g.fillRect(46,14,6,14);g.fillRect(48,6,2,8)},
 sl:(g,f)=>{DRAW.su(g,f);g.fillStyle='#101838';g.fillRect(22,25,20,19);g.fillStyle='#e82a2a';g.fillRect(30,24,4,14);g.strokeStyle='#2a8a2a';g.lineWidth=4;g.beginPath();g.arc(32,10,10,3.3,6.1);g.stroke()},
 fz:(g,f)=>{g.fillStyle='#3a3c46';g.fillRect(24,42,6,17);g.fillRect(34,42+(f?-2:0),6,17);g.fillStyle='#343c28';g.fillRect(21,20,22,24);g.beginPath();g.arc(32,14,12,0,7);g.fill();g.fillStyle='#b8a88c';g.beginPath();g.arc(32,15,7,0,7);g.fill();g.fillStyle='#4a2040';g.fillRect(27,15,4,2);g.fillRect(34,15,4,2);g.fillStyle='#e8f0f4';g.fillRect(47,12,5,15);g.fillStyle='#8ae83a';g.fillRect(48,19,3,8);g.fillStyle='#ccc';g.fillRect(49,4,1,8)}});
Object.assign(SP,{su:mk('su',2),sl:mk('sl',2),fz:mk('fz',2)});
Object.assign(BEH,{su:'i',sl:'i',fz:'i'});
Object.assign(ST,{su:{hp:3,sp:1.3,dmg:8,z:0,hs:1,ws:.6},sl:{hp:4,sp:1.4,dmg:8,z:0,hs:1,ws:.6},fz:{hp:2,sp:1.1,dmg:7,z:0,hs:.96,ws:.6}});
Object.assign(COLS,{su:[0xff30c850,0xff1a6a2a,0xffe8f0c0,0xff24148a],sl:[0xff30c850,0xffffd040,0xffe82a2a,0xff1a8a2a],fz:[0xff3ae88a,0xff28503c,0xffe8f4f8,0xff505060]});
const gulp=()=>{snd(190,.09,'sine',.14,120);snd(230,.09,'sine',.12,140,.13);snd(70,.35,'sawtooth',.08,-30,.32)};
const sniff=()=>{noise(.18,.09,2600,900);noise(.22,.09,3000,1200,null,AC&&AC.currentTime+.24)};
Object.assign(WAKE,{su:gulp,sl:gulp,fz:sniff});
const SAY={
  su:['Dottoreee! Dottoreee!','Offri tu? No? E allora prendi!','Sono fuori corso ma ho la mira!','Ultimo giro, poi studio. Giuro!','Il vuoto a rendere te lo rendo io!','Domani ho l’esame... quale esame?','Piazza Verdi è nostra, regaz!','Birra a due euro, chi la vuole in testa?'],
  sl:['Dottore nel buco del culo, vaffancul!','Centodieci e lode di lancio!','Mi sono laureato! Festeggia anche tu!','Babbo, mamma, scusate il disturbo!'],
  fz:['Zio, c’hai un euro?','Fermo lì, ti faccio il richiamo!','Due spicci per il treno, dai!','La Montagnola è chiusa, gira al largo!','Bello, c’hai una sigaretta?','Non è mia, me la tenevo per un amico!','Puntura! Non fa male, quasi.']};
BO.vl=Object.assign(BO.vl||{},SAY);
// the thrower shouts his own kind of line: behaviour 'i' reads C.brag right after it has thrown
// (each bolt carries in `by` the kind of foe that fired it; drones keep the plain ragù parcel)
Object.defineProperty(BO,'brag',{get:()=>SAY[stato.bolts.at(-1)?.by]||SAY.su,configurable:true});
Object.assign(BO.kill,{su:['Studente rimandato alla prossima sessione','Regaz a nanna, la piazza ringrazia','Sbronza smaltita di colpo','Il fuori corso va fuori campo'],
  sl:['Laurea revocata per lancio di bottiglia','La corona d’alloro finisce nel ragù'],
  fz:['Fattone spedito a fare un sonnellino','La Montagnola torna ai bambini','Niente euro, niente siringa']});
BO.legend=BO.legend.concat([['su','Studente ubriaco di Piazza Verdi'],['fz','Fattone della Montagnola']]);
// ---- the models
CGLB.bo.push('studente','laureato','fattone');
{const W=MODELS.w,man=(n,h)=>()=>{const w=fromGLB(n,W,h,true);w.rotation.order='YXZ';return w};
  Object.assign(MODELS,{su:man('studente',1),sl:man('laureato',1.02),fz:man('fattone',.96)})}
// ---- who stands where: students only in Piazza Verdi, junkies only in the park
const HOME={su:'verdi',sl:'verdi',fz:'montagnola'},NUM={su:7,sl:2,fz:8};
const freeIn=(z,cells)=>cells.filter(([x,y])=>inZ(z,x,y)&&Math.hypot(x+.5-BO.start.x,y+.5-BO.start.y)>6);
function place(list,cells){const used=new Set(list.filter(f=>!HOME[f[0]]).map(f=>(f[2]|0)*stato.MW+(f[1]|0)));for(const f of list){const z=Z[HOME[f[0]]];if(!z)continue;
    let L=freeIn(z,cells).filter(([x,y])=>!used.has(y*stato.MW+x));if(!L.length)continue;
    // of a few random cells, the one farthest from the others
    let best=L[0],bv=-1;for(let i=0;i<8;i++){const c=L[Math.random()*L.length|0],d=Math.min(99,...list.filter(o=>o!==f&&HOME[o[0]]).map(o=>Math.hypot(o[1]-c[0],o[2]-c[1])));if(d>bv){bv=d;best=c}}
    f[1]=best[0];f[2]=best[1];used.add(best[1]*stato.MW+best[0])}}
{const had=stato.C;setDims(BO);for(const [k,n]of Object.entries(NUM))for(let i=0;i<n;i++)BO.foes.push([k,Z[HOME[k]][0],Z[HOME[k]][1]]);place(BO.foes,BO.cells);if(had)setDims(had)}
{const sc=stato.shuffleCity;stato.shuffleCity=function(){sc();if(stato.C===BO&&FREEC.bo)place(stato.C.foes,FREEC.bo)}}
// ---- the look of the two places
const grassT=()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');g.fillStyle='#35602a';g.fillRect(0,0,128,128);for(let i=0;i<1400;i++){g.fillStyle=['#3f7430','#2c5022','#55863a','#6a7a34','#4a6a28'][Math.random()*5|0];g.fillRect(Math.random()*128,Math.random()*128,1.5,2+Math.random()*4)}
  for(let i=0;i<22;i++){g.fillStyle=Math.random()<.5?'#c8902c':'#a85a20';g.beginPath();g.ellipse(Math.random()*128,Math.random()*128,3,1.8,Math.random()*3,0,7);g.fill()}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t};
const plate=(lines,w,h,bg,fg)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const g=c.getContext('2d');g.fillStyle=bg;g.fillRect(0,0,c.width,c.height);g.strokeStyle=fg;g.lineWidth=8;g.strokeRect(10,10,c.width-20,c.height-20);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
  lines.forEach((s,i)=>{let px=c.height/(lines.length+1)*1.1;do{g.font=`900 ${px}px Rubik,Arial,sans-serif`;px-=2}while(g.measureText(s).width>c.width-50);g.fillText(s,256,c.height*(i+1)/(lines.length+1))});const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map:t,emissive:0x222018,side:THREE.DoubleSide}))};
const bottleM=()=>{const g=new THREE.Group(),gl=std(0x2a8a3a,.15,.3,{emissive:0x0c4a14,emissiveIntensity:.7});g.add(cyl(.05,.05,.17,gl,0,0,0,12),cyl(.018,.05,.05,gl,0,.11,0,10),cyl(.018,.018,.06,gl,0,.165,0,8),cyl(.052,.052,.06,std(0xf2e8c8,.8),0,-.01,0,12),cyl(.022,.022,.012,std(0xd8b040,.3,.8),0,.2,0,8));return g};
const syrM=(k=1)=>{const g=new THREE.Group(),clear=std(0xe8f4fa,.1,.1,{transparent:true,opacity:.6}),liq=std(0x8af030,.2,0,{emissive:0x3a9a10,emissiveIntensity:1}),steel=std(0xd0d4da,.2,1),orange=std(0xff7a10,.5);
  // built along x, needle first
  const c=(r,l,m,x)=>{const o=cyl(r,r,l,m,x,0,0,10);o.rotation.z=Math.PI/2;return o};g.add(c(.034,.19,clear,0),c(.027,.13,liq,.02),c(.005,.14,steel,.165),c(.02,.02,orange,.1),c(.01,.08,steel,-.13),c(.04,.012,orange,-.17),c(.046,.008,orange,-.095));g.scale.setScalar(k);return g};
Object.assign(PROPS,{
  vtree(o){const g=new THREE.Group(),bark=std(0x8a7a64,.95),pale=std(0xc4bca4,.95),lf=[std(0x3c6e2c,.9),std(0x56873a,.9),std(0x8a8a30,.9)];const h=1.7;g.add(cyl(.11,.17,h,bark,0,h/2,0,10));// the plane tree's peeling patches are slivers of the trunk itself, so they follow its taper
    const raggio=y=>.17-.06*y/h+.003;for(let i=0;i<5;i++){const y=.3+i*.27;g.add(mesh(new THREE.CylinderGeometry(raggio(y+.08),raggio(y-.08),.16,4,1,true,i*2.5,.8),pale,0,y,0))}
    for(const [x,y,z,r,m]of[[0,2.25,0,.62,0],[.4,2.05,.18,.4,1],[-.38,2.1,-.2,.44,1],[.05,2.75,-.1,.42,2],[-.2,2.0,.4,.34,0]]){const s=mesh(sphG(r,12,9),lf[m],x,y,z);s.scale.y=.82;g.add(s)}g.traverse(q=>{if(q.isMesh){q.castShadow=true}});return g},
  vbench(){const g=new THREE.Group(),w=std(0x2e5a34,.7),iron=std(0x1c1c20,.5,.7);for(let i=0;i<3;i++)g.add(box(.7,.025,.07,w,0,.24,-.08+i*.085),box(.7,.07,.025,w,0,.34+i*.085,-.14-i*.012));for(const x of[-.3,.3])g.add(box(.035,.24,.24,iron,x,.12,0),box(.035,.34,.03,iron,x,.4,-.15));return g},
  vbott(o){const g=new THREE.Group(),m=bottleM();g.userData.salta=true;for(let i=0;i<7;i++){const b=m.clone(),a=i*2.4+o.x;b.position.set(Math.cos(a)*(.08+i*.025),i%3?.052:.085,Math.sin(a)*(.08+i*.025));if(i%3){b.rotation.z=Math.PI/2;b.rotation.y=a*1.7}g.add(b)}
    g.add(box(.2,.012,.2,std(0xd8b070,.9),.2,.008,-.18),cyl(.035,.028,.09,std(0xe82a2a,.5),-.2,.045,.15,10));return g},
  vsyr(o){const g=new THREE.Group();g.userData.salta=true;for(let i=0;i<3;i++){const s=syrM(.7),a=i*2.1+o.y;s.position.set(Math.cos(a)*.16,.03,Math.sin(a)*.16);s.rotation.y=a*1.9;g.add(s)}return g},
  vpost(o){const g=new THREE.Group(),iron=std(0x22262a,.5,.7);const txt=o.x<Z.montagnola[2]+2&&inZ(Z.montagnola,o.x,o.y,1)?['PARCO DELLA','MONTAGNOLA']:['PIAZZA VERDI','ZONA UNIVERSITARIA'];
    g.add(cyl(.03,.035,1.25,iron,-.42,.62,0,8),cyl(.03,.035,1.25,iron,.42,.62,0,8));const p=plate(txt,1,.42,txt[0][1]==='A'?'#1e4a2a':'#f2ead6',txt[0][1]==='A'?'#f4f0d8':'#6a1a1a');p.position.set(0,1.18,0);g.add(p);return g},
  vteatro(){const g=new THREE.Group(),p=plate(['TEATRO COMUNALE'],2.4,.36,'#e8dcc0','#5a2a18');p.position.set(0,1.45,0);g.add(p);const iron=std(0x22262a,.5,.7);for(const x of[-1.15,1.15])g.add(cyl(.03,.04,1.63,iron,x,.81,0,8));return g}});
// trees, benches and litter go on cells that are open all round, so nothing ever blocks the way
function decorate(add){const m=BO.cells,open=new Set(m.map(([x,y])=>y*stato.MW+x)),roomy=(x,y)=>{for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)if(!open.has((y+b)*stato.MW+x+a))return false;return true};
  const flight=(x,y)=>{for(const [a,b]of[[.5,.5],[-.5,.5],[1.5,.5],[.5,1.5],[.5,-.5]]){const h=ground_(x+a,y+b);if(h>0&&h<MH_)return true}return false};
  const cells=z=>m.filter(([x,y])=>inZ(z,x,y)&&roomy(x,y)&&!flight(x,y)&&Math.hypot(x+.5-BO.start.x,y+.5-BO.start.y)>3);
  for(const [x,y]of cells(Z.montagnola)){const h=(x*7+y*13)%17;if(x%3===0&&y%3===0)add('vtree',x+.5,y+.5,.2,2.8,1.4);else if(h===4)add('vbench',x+.5,y+.5,.3,.6,.7);else if(h===9||h===13)add('vsyr',x+.5,y+.5,0,.1,.4)}
  for(const [x,y]of cells(Z.verdi)){const h=(x*5+y*11)%9;if(h===2)add('vbott',x+.5,y+.5,0,.2,.5);else if(h===6&&x%2)add('vbench',x+.5,y+.5,.3,.6,.7)}
  for(const z of[Z.montagnola,Z.verdi]){const L=cells(z);if(L.length){const d=([x,y])=>Math.hypot(x+.5-BO.start.x,y+.5-BO.start.y),[x,y]=L.reduce((a,b)=>d(b)<d(a)?b:a);add('vpost',x+.5,y+.5,.12,1.4,1)}}}
{const ob0=BO.obs;BO.obs=ob=>{const up=(k,x,y,r,h,ws,z)=>ob(k,x,y,r,h,ws,(z||0)+ground_(x,y));ob0(up);decorate(up);
  // the Teatro Comunale's name, on its own posts along the north side of the square
  const z=Z.verdi;ob('vteatro',(z[0]+z[2]+1)/2,z[1]+.03,0,.1,.1,0)}}
// ---- the Montagnola stands above the street: a terrace with a flight of steps on the south and one on the west
const MH_=.9,RUN=2.5,M=Z.montagnola,X0=M[0],Y0=M[1],X1=M[2]+1,Y1=M[3]+1;
const mid=(a,b)=>Math.floor((a+b)/2)-2,STS={a:mid(X0,X1),b:mid(X0,X1)+4},STW={a:mid(Y0,Y1),b:mid(Y0,Y1)+3};
const ground_=(x,y)=>{if(x<X0||x>=X1||y<Y0||y>=Y1)return 0;if(x>=STS.a&&x<STS.b&&y>Y1-RUN)return MH_*(Y1-y)/RUN;if(y>=STW.a&&y<STW.b&&x<X0+RUN)return MH_*(x-X0)/RUN;return MH_};
GH=(x,y)=>stato.C===BO?ground_(x,y):0;
// nobody steps up or down the retaining wall: the only way is by the stairs
{const tm=stato.tryMove;stato.tryMove=function(o,dx,dy,r,fly){if(stato.C===BO&&!fly){const h=GH(o.x,o.y),bad=(x,y)=>Math.abs(GH(x,y)-h)>.3;
    if(dx&&bad(o.x+dx+Math.sign(dx)*.18,o.y))dx=0;if(dy&&bad(o.x,o.y+dy+Math.sign(dy)*.18))dy=0;if(!dx&&!dy)return false}return tm(o,dx,dy,r,fly)}}
// shots stop against the wall from below; from the terrace you can fire down, they cannot throw down on you
{const up=stato.update;stato.update=function(dt){if(stato.C!==BO)return up(dt);const a=stato.shots.map(s=>[s,GH(s.x,s.y)]),b=stato.bolts.map(s=>[s,GH(s.x,s.y)]);up(dt);
  const hit=s=>{s.dead=true;burst(s.x,s.y,.3,8,COLS[stato.C.shot],1.2,.4)};
  for(const [s,h]of a)if(GH(s.x,s.y)-h>.45)hit(s);for(const [s,h]of b)if(Math.abs(GH(s.x,s.y)-h)>.45)s.dead=true;
  stato.shots=stato.shots.filter(s=>!s.dead);stato.bolts=stato.bolts.filter(s=>!s.dead)}}
function terrace(){const list=[],put=m=>{m.updateMatrix();list.push([m,m.matrix.clone()])},stone=std(0xd8cbb0,.85),wall=std(0xa85a3a,.95),step=std(0xc8bca4,.9),gravel=std(0xb89a70,1);
  const grass=new THREE.MeshLambertMaterial({map:grassT(),emissive:0x10200a}),flat=new THREE.PlaneGeometry(1,1),top=(x,y,m)=>{const p=new THREE.Mesh(flat,m);p.rotation.x=-Math.PI/2;p.position.set(x+.5,MH_+.004,y+.5);put(p)};
  const onS=x=>x>=STS.a&&x<STS.b,onW=y=>y>=STW.a&&y<STW.b;
  for(let y=Y0;y<Y1;y++)for(let x=X0;x<X1;x++){if((onS(x)&&y+1>Y1-RUN)||(onW(y)&&x<X0+RUN)){
        // the half cell left flat at the head of a flight
        if(onS(x)&&y<Y1-RUN)put(box(1,.04,Y1-RUN-y,step,x+.5,MH_-.02,(y+Y1-RUN)/2));else if(onW(y)&&x+1>X0+RUN)put(box(x+1-X0-RUN,.04,1,step,(X0+RUN+x+1)/2,MH_-.02,y+.5));continue}
      top(x,y,onS(x)||onW(y)?gravel:grass)}
  const N=8;for(let i=0;i<N;i++){const h=MH_*(i+1)/N,d=RUN/N;put(box(STS.b-STS.a,h,d,step,(STS.a+STS.b)/2,h/2,Y1-(i+.5)*d));put(box(d,h,STW.b-STW.a,step,X0+(i+.5)*d,h/2,(STW.a+STW.b)/2));
    put(box(STS.b-STS.a,.025,.05,stone,(STS.a+STS.b)/2,h,Y1-i*d-.02));put(box(.05,.025,STW.b-STW.a,stone,X0+i*d+.02,h,(STW.a+STW.b)/2))}
  // a run of wall with its white balustrade, from a to b along x (or along y)
  const run=(alongX,a,b,at,low=0)=>{if(b-a<.01)return;const L=b-a,c=(a+b)/2,bx=(w,h,t,m,u,yy)=>put(box(alongX?w:t,h,alongX?t:w,m,alongX?u:at,yy,alongX?at:u));
    bx(L,MH_,.12,wall,c,MH_/2);bx(L,.07,.17,stone,c,MH_+.02);bx(L,.05,.1,stone,c,MH_+.31);for(let u=a+.14;u<b;u+=.28)put(cyl(.028,.045,.24,stone,alongX?u:at,MH_+.17,alongX?at:u,6))};
  run(true,X0,X1,Y0+.06);run(false,Y0,Y1,X1-.06);run(true,X0,STS.a,Y1-.06);run(true,STS.b,X1,Y1-.06);run(false,Y0,STW.a,X0+.06);run(false,STW.b,Y1,X0+.06);
  run(false,Y1-RUN,Y1,STS.a-.06);run(false,Y1-RUN,Y1,STS.b+.06);run(true,X0,X0+RUN,STW.a-.06);run(true,X0,X0+RUN,STW.b+.06);
  for(const [x,z]of[[STS.a,Y1-.06],[STS.b,Y1-.06],[X0+.06,STW.a],[X0+.06,STW.b]]){put(box(.24,MH_+.4,.24,stone,x,(MH_+.4)/2,z));put(sph(.13,stone,x,MH_+.53,z))}
  for(const g of mergeByMat(list)){g.receiveShadow=true;WORLD.add(g)}}
BO.T=null;
{const bw=stato.buildWorld;stato.buildWorld=function(){bw();if(stato.C===BO)terrace()}}   // after the solid-things scan: the stairs are walked on, not bumped into
// ---- the drunks stagger
{const up=stato.update;stato.update=function(dt){up(dt);if(stato.state!=='play'||stato.C!==BO)return;
  for(const f of foes){if(f.dead||!f.awake||(f.k!=='su'&&f.k!=='sl'))continue;const a=Math.atan2(P.y-f.y,P.x-f.x)+Math.PI/2,v=Math.sin(f.ph*.3)*.55*dt;const nx=f.x+Math.cos(a)*v,ny=f.y+Math.sin(a)*v;if(inZ(Z.verdi,nx,ny,2))stato.tryMove(f,Math.cos(a)*v,Math.sin(a)*v,.25,false)}
  P.high=Math.max(0,(P.high||0)-dt*.6)}}
// a syringe that hits leaves your head swimming for a moment
{const h0=stato.hurtP;stato.hurtP=function(n,sx,sy,tier){if(stato.C===BO&&stato.state==='play'&&n===8&&stato.bolts.some(b=>b.dead&&b.sx===sx&&b.sy===sy&&b.by==='fz')){P.high=1.2;if(stato.msgT<=0||Math.random()<.5)stato.say('Punto! Ti gira tutto...',1.4)}h0(n,sx,sy,tier)}}
let EYE=null;const dizzy=a=>{if(!EYE){if(!a)return;EYE=document.createElement('div');EYE.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:3;background:radial-gradient(circle at 50% 50%,#7aff4a22 0,#7a3aa888 65%,#3a1a60cc 100%);opacity:0';document.body.appendChild(EYE)}EYE.style.opacity=a};
const OWN=[];
BO.onNew=((o)=>function(){P.high=0;dizzy(0);if(o)o.apply(this,arguments)})(BO.onNew);
BO.onRender=((o)=>function(t){if(o)o.apply(this,arguments);
  const hi=stato.state==='play'?Math.min(1,P.high||0):0;dizzy(hi);CAM.rotation.z=hi?Math.sin(t*5)*.05*hi:0;
  const h=GH(P.x,P.y);CAM.position.y+=h;PLIGHT.position.y=.85+h;MUZ.position.y=.5+h;
  for(const f of foes)if(f.m)f.m.position.y+=GH(f.x,f.y);for(const n of stato.NPCS)if(n.m)n.m.position.y=GH(n.x,n.y);for(const it of items)if(it.m&&!it.got&&it.k!=='q')it.m.position.y+=GH(it.x,it.y);for(const it of items)if(it.m&&!it.got&&it.k==='q')it.m.position.y=.12+Math.sin(t*2.4+it.x)*.06+GH(it.x,it.y);
  stato.shots.forEach((s,i)=>{const o=stato.ENTS.userData.shots[i];if(o)o.position.y+=GH(s.x,s.y)});stato.bolts.forEach(b=>b.gh=GH(b.x,b.y));
  for(const f of foes){const m=f.m;if(!m||f.dead||!HOME[f.k])continue;const u=m.userData,drunk=f.k!=='fz';m.rotation.x=Math.sin(t*(drunk?2.3:1.1)+f.ph*.2)*(drunk?.13:.05);m.rotation.z=drunk?0:-.07;
    if(u.arms&&u.arms[1]&&f.wind>0)u.arms[1].rotation.z=-1.1+(1-f.wind/.45)*2.2}
  // bottles and syringes in place of the plain bolt
  const B=stato.ENTS.userData.bolts;while(OWN.length<stato.bolts.length){const g=new THREE.Group(),b=bottleM(),s=syrM(1.35),gb=glowS(0x80ff70,.28),gs=glowS(0x9aff40,.28);const bw=new THREE.Group();bw.add(b,gb);const sw=new THREE.Group();sw.add(s,gs);g.add(bw,sw);g.userData={bw,sw,b};OWN.push(g)}
  OWN.forEach((g,i)=>{const b=stato.bolts[i];if(!b){g.visible=false;return}if(g.parent!==stato.ENTS)stato.ENTS.add(g);const k=b.by;if(!HOME[k]){g.visible=false;return}if(B[i])B[i].visible=false;g.visible=true;g.position.set(b.x,b.z+b.gh,b.y);const u=g.userData,syr=k==='fz';u.bw.visible=!syr;u.sw.visible=syr;
    if(syr)g.rotation.set(0,-Math.atan2(b.vy,b.vx)+.55,.18);else{g.rotation.set(0,t*3,0);u.b.rotation.z=t*13}})})(BO.onRender);
// glass breaking where a bottle ends
{const up=stato.update;stato.update=function(dt){const was=stato.C===BO?stato.bolts.slice():[];up(dt);for(const b of was)if(b.dead&&(b.by==='su'||b.by==='sl')){snd(2600,.07,'square',.05,-900);snd(3400,.09,'triangle',.06,-1500,.04);noise(.16,.12,6000,2500)}}}
}}
}

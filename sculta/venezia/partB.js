// ---------- Venezia: models, props, pickups, water, bridges, gondolas, tourists, acqua alta and the rain of souvenirs ----------
Object.assign(COLS,{mv:[0xfff4f4f4,0xff7a2a1e,0xff6a3ae8,0xffe88a3a,0xff3ad06a],am:[0xfff4f4f4,0xff201ac8,0xffff40c0,0xff40c0ff,0xff40ff80],ci:[0xff3a7ab8,0xffe8f2f6,0xff60b8e8,0xff2a5a8a],mg:[0xff6a3ae8,0xffe88a3a,0xff3ad06a,0xff20c0f0,0xffffffff]});
function tinkle(v=1,at=0){for(let i=0;i<3;i++)snd(2400+Math.random()*1800,.08,'sine',.035*v,0,at+i*.05)}
function siren(){duck(3.2);const n=[523,659,784,988];n.forEach((f,i)=>{snd(f,.9,'sine',.07,0,i*.75);snd(f*1.005,.9,'triangle',.035,0,i*.75)})}   // the acqua alta siren: one rising note per 10 cm
function splash(v=1){noise(.18,.12*v,1800,300);snd(220,.1,'sine',.03*v,-80)}
Object.assign(WAKE,{mv:()=>{snd(1300,.06,'triangle',.05);const q=pick(C.brag);talk(q,'i');if(msgT<=0)say('«'+q+'»',2)},
  am:()=>{snd(1600,.07,'square',.03);snd(1900,.07,'square',.03,0,.09);if(Math.random()<.75){const q=pick(C.vline);talk(q,'am');if(msgT<=0)say('«'+q+'»',1.9)}}});
{const PW=MODELS.w;Object.assign(MODELS,{
  mv:()=>fromGLB('murano',PW,1.06,true),
  am:()=>fromGLB('ambulante',PW,1.04,true)})}
// ---- food: cicchetti and spritz
function crostino(top){const g=new THREE.Group(),bread=std(0xd8a050,.85,0,{emissive:0x2a1400,emissiveIntensity:.3});const b=mesh(geo('cro',()=>new THREE.CylinderGeometry(.06,.06,.025,16)),bread);b.scale.set(1.35,1,.85);g.add(b);
  if(top==='bac'){const t=mesh(sphG(.05,14,10),std(0xf6f2e6,.7,0,{emissive:0x302a20,emissiveIntensity:.35}),0,.025,0);t.scale.set(1.3,.45,.8);g.add(t);g.add(box(.02,.006,.02,std(0x2a7a2a,.6),.02,.05,0))}
  else if(top==='sar'){const o=mesh(sphG(.045,12,8),std(0xe8d0a0,.6),0,.025,0);o.scale.set(1.2,.35,.8);g.add(o);const f=mesh(geo('sard',()=>new THREE.CylinderGeometry(.012,.018,.11,8)),std(0x9ab0c0,.3,.5),0,.045,0);f.rotation.z=Math.PI/2;g.add(f)}
  else{const p=mesh(sphG(.035,12,10),std(0x6a3a1a,.8,0,{emissive:0x1a0800,emissiveIntensity:.3}),0,.045,0);g.add(p);g.add(box(.004,.12,.004,std(0xe8d8b0,.6),0,.08,0))}
  return g}
function mkCicchetti(){const g=new THREE.Group(),wood=std(0x9a6a3a,.7);g.add(box(.5,.035,.26,wood,0,.018,0),box(.12,.03,.06,wood,.3,.018,0));
  const kinds=['bac','sar','pol','bac','sar','pol'];kinds.forEach((k,i)=>{const c=crostino(k);c.position.set(-.17+(i%3)*.17,.05,(i<3?-.06:.07));c.rotation.y=Math.random();g.add(c)});
  const lb=new THREE.Mesh(geo('ciL',()=>new THREE.PlaneGeometry(.34,.07)),new THREE.MeshLambertMaterial({map:LBL('CICCHETTI',90,20,'#f6f2e8','#7a1a1a',12)}));lb.position.set(0,.02,.132);g.add(lb);return bake(g)}
function mkSpritz(col){const g=new THREE.Group(),glass=new THREE.MeshStandardMaterial({color:0xddeeff,roughness:.05,metalness:.1,transparent:true,opacity:.4}),liq=std(col,.15,0,{emissive:col,emissiveIntensity:.35,transparent:true,opacity:.92});
  const bowl=mesh(geo('spzb',()=>new THREE.SphereGeometry(.12,20,14,0,Math.PI*2,Math.PI*.38,Math.PI*.62)),glass,0,.22,0);g.add(bowl);const lq=mesh(geo('spzl',()=>new THREE.SphereGeometry(.112,20,12,0,Math.PI*2,Math.PI*.5,Math.PI*.5)),liq,0,.22,0);g.add(lq);
  g.add(cyl(.11,.11,.004,liq,0,.22,0,20));g.add(cyl(.012,.012,.12,glass,0,.07,0,8),cyl(.07,.07,.01,glass,0,.005,0,18));
  for(let i=0;i<4;i++){const ice=box(.04,.04,.04,new THREE.MeshStandardMaterial({color:0xffffff,roughness:.05,transparent:true,opacity:.6}),(Math.random()-.5)*.1,.215,(Math.random()-.5)*.1);ice.rotation.set(Math.random(),Math.random(),0);g.add(ice)}
  const sl=mesh(geo('ors',()=>new THREE.CylinderGeometry(.06,.06,.015,18,1,false,0,Math.PI)),std(0xf8901a,.5,0,{emissive:0x3a1800,emissiveIntensity:.3}),.09,.27,0);sl.rotation.x=Math.PI/2;g.add(sl);
  g.add(cyl(.004,.004,.2,std(0xd8c890,.6),-.04,.3,.02,6));g.add(sph(.022,std(0x3a6a1a,.4),-.04,.36,.02));g.add(cyl(.006,.006,.26,std(0xf04040,.4),.04,.32,-.03,6));
  g.add(cyl(.17,.16,.015,std(0xf6f4ee,.3),0,.008,0,22));return bake(g)}
function mkVeItem(k){return k==='a'?mkCicchetti():k==='h'?mkSpritz(0xf06a10):k==='r'?mkSpritz(0xd8301a):mkSpritz(0xb0101e)}
const mkCiShot=()=>{const g=new THREE.Group(),c=crostino('bac');c.scale.setScalar(1.25);g.add(c,glowS(0xfff0d0,.32));return g};
const mkMurano=()=>{const g=new THREE.Group(),c=[0xe83a6a,0x3a8ae8,0x3ad06a,0xf0c020,0xa040e0][Math.random()*5|0];g.add(mesh(sphG(.07,14,10),new THREE.MeshStandardMaterial({color:c,roughness:.05,metalness:.2,emissive:c,emissiveIntensity:.45,transparent:true,opacity:.85})));
  const sw=mesh(geo('mgs',()=>new THREE.TorusGeometry(.05,.012,6,16)),std(0xffffff,.1,0,{emissive:0xffffff,emissiveIntensity:.4}));sw.rotation.x=1;g.add(sw,glowS(c,.5));return g};
// ---- props
Object.assign(PROPS,{
  vp(){const g=new THREE.Group(),st=std(0xece6da,.7),st2=std(0xd8d0c0,.8);g.add(cyl(.5,.52,.08,std(0x8a8a8c,.9),0,.04,0,24),cyl(.4,.42,.12,st2,0,.12,0,8),cyl(.34,.36,.5,st,0,.42,0,8),cyl(.38,.34,.08,st2,0,.71,0,8));
    for(let i=0;i<8;i++){const a=i/8*6.28+Math.PI/8;g.add(box(.12,.24,.02,std(0xd8ccb4,.8),Math.cos(a)*.355,.42,Math.sin(a)*.355).rotateY(-a+Math.PI/2))}
    const lid=cyl(.3,.3,.03,std(0x3a3e3a,.4,.7),0,.76,0,16);g.add(lid);g.add(cyl(.035,.035,.08,std(0x3a3e3a,.4,.7),0,.8,0,8));return g},
  vk(o){const g=new THREE.Group(),wood=std(0x6a4a2a,.8),tarp=std(pick([0x8a1a2a,0x1a3a8a,0x1a6a4a]),.8,0,{side:THREE.DoubleSide});
    g.add(box(1.1,.06,.55,wood,0,.62,0));for(const [x,z]of[[-.5,-.24],[.5,-.24],[-.5,.24],[.5,.24]])g.add(box(.05,.62,.05,wood,x,.31,z));for(const x of[-.52,.52])g.add(box(.04,1.55,.04,std(0x888888,.4,.6),x,.78,-.25));
    const aw=box(1.2,.02,.75,tarp,0,1.5,.05);aw.rotation.x=-.2;g.add(aw);g.add(box(1.04,.9,.03,std(0x2a1a14,.8),0,1.08,-.26));
    const mc=[0xf4f0e8,0xe8c040,0xc82a3a,0x2a4ab8,0x30a050,0xe86ab0,0xf4f4f4,0x8a2ac8];
    for(let i=0;i<8;i++){const m=mesh(sphG(.07,12,8),std(mc[i],.25,.3),-.39+(i%4)*.26,.82+(i>>2)*.3,-.22);m.scale.set(1.1,.85,.35);g.add(m);g.add(box(.1,.012,.02,std(0xe8c040,.3,.8),-.39+(i%4)*.26,.9+(i>>2)*.3,-.2))}
    for(let i=0;i<9;i++){const c=[0xe83a6a,0x3a8ae8,0x3ad06a,0xf0c020,0xa040e0][i%5],gm=new THREE.MeshStandardMaterial({color:c,roughness:.05,metalness:.2,emissive:c,emissiveIntensity:.3,transparent:true,opacity:.8});
      const v=mesh(geo('vase'+(i%3),()=>new THREE.CylinderGeometry(.02+(i%3)*.01,.045,.12+(i%3)*.04,12)),gm,-.42+(i%5)*.2,.72+(i%3)*.02,.05+(i/5|0)*.14);g.add(v)}
    const sg=new THREE.Mesh(geo('vksg',()=>new THREE.PlaneGeometry(.5,.16)),new THREE.MeshLambertMaterial({map:LBL(pick(['MURANO ORIGINALE','MADE IN VENICE','TUTTO 5 EURO','MASCHERE ORIGINALI']),128,40,'#f8f4e8','#c8202a',12),side:THREE.DoubleSide}));sg.position.set(0,1.38,.33);sg.rotation.x=-.25;g.add(sg);
    g.rotation.y=o&&o.rot||0;return g},
  vf(){const g=new THREE.Group(),wood=std(0x8a6a42,.8),ice=std(0xf0f8ff,.2,0,{emissive:0x203038,emissiveIntensity:.3});g.add(box(1.1,.06,.6,wood,0,.62,0),box(1.04,.06,.54,ice,0,.68,0));for(const [x,z]of[[-.5,-.26],[.5,-.26],[-.5,.26],[.5,.26]])g.add(box(.05,.62,.05,wood,x,.31,z));
    for(let i=0;i<7;i++){const f=mesh(sphG(.06,12,8),std(pick([0x9ab0c0,0xb8c0c8,0xd87a6a]),.25,.4),-.4+i*.13,.73,(Math.random()-.5)*.3);f.scale.set(2.2,.5,.7);f.rotation.y=Math.random()-.5;g.add(f)}
    for(let i=0;i<5;i++){const s=mesh(sphG(.05,10,8),std(0xe86a4a,.5),-.35+i*.17,.74,.18);s.scale.set(1,.5,1.4);g.add(s)}
    const sg=new THREE.Mesh(geo('vfsg',()=>new THREE.PlaneGeometry(.36,.14)),new THREE.MeshLambertMaterial({map:LBL(pick(['MOECHE','SCHIE','BACCALÀ']),96,36,'#f8f4e8','#1a3a8a',13),side:THREE.DoubleSide}));sg.position.set(0,.95,.25);g.add(sg,cyl(.01,.01,.3,wood,0,.8,.25,6));return g},
  vt(){const g=new THREE.Group(),wood=std(0x6a3e1e,.6),band=std(0x3a3a3a,.4,.6);g.add(cyl(.22,.22,.7,wood,0,.35,0,16),cyl(.225,.225,.04,band,0,.15,0,16),cyl(.225,.225,.04,band,0,.55,0,16),cyl(.26,.26,.03,wood,0,.71,0,16));
    for(const [x,z]of[[.1,0],[-.08,.08],[-.02,-.1]]){const s=mkSpritz(0xf06a10);s.scale.setScalar(.55);s.position.set(x,.72,z);g.add(s)}const c=mkCicchetti();c.scale.setScalar(.5);c.position.set(.0,.73,.12);g.add(c);return g},
  vg(){const g=new THREE.Group(),st=std(0xd8d0c0,.7),br=std(0x4a5a44,.4,.7);g.add(box(.6,.7,.6,st,0,.35,0),box(.7,.08,.7,st,0,.74,0));
    g.add(cyl(.12,.17,.6,br,0,1.08,0,12),sph(.13,br,0,1.52,0),cyl(.1,.1,.08,br,0,1.68,0,12),box(.24,.04,.04,br,0,1.66,0),cyl(.04,.035,.42,br,.16,1.2,.05,8));
    const t=cyl(.03,.03,.3,br,-.12,1.3,.12,6);t.rotation.x=.6;g.add(t);return g},
  vl(){const g=new THREE.Group(),m=std(0xb84a3a,.45);const b=mesh(sphG(.22,16,12),m,0,.18,0);b.scale.set(1.5,.6,.65);g.add(b);g.add(sph(.13,m,.3,.28,0),box(.5,.06,.36,std(0xd8d0c0,.7),0,.03,0));const h=mesh(sphG(.15,14,10),m,.3,.3,0);h.scale.set(.8,1.05,1.1);g.add(h);return g}});
// ---- helpers
const veWaterT=()=>{const t=T3(WATER).clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(40,26);t.needsUpdate=true;return t};
const veWallT=()=>ctex('veWall',64,64,(g,w,h)=>{g.fillStyle='#8a4a34';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=5){g.fillStyle='#6a3424';g.fillRect(0,y,w,1);for(let x=((y/5)%2)*6;x<w;x+=12)g.fillRect(x,y,1,5)}
  for(let i=0;i<300;i++){g.fillStyle=pick(['#0002','#fff1','#9a5a40']);g.fillRect(Math.random()*w,Math.random()*h,2,1)}
  g.fillStyle='#ece6da';g.fillRect(0,0,w,7);g.fillStyle='#0003';g.fillRect(0,7,w,1);const gr=g.createLinearGradient(0,18,0,h);gr.addColorStop(0,'#2a3a2400');gr.addColorStop(.4,'#2a4a2acc');gr.addColorStop(1,'#1a2a18ff');g.fillStyle=gr;g.fillRect(0,18,w,h-18)});
function vePali(x,z,n=3){const g=new THREE.Group(),cols=[[0xf4f4f4,0x1a3a9a],[0xf4f4f4,0xc8202a],[0xf0d040,0x1a1a1a]][Math.random()*3|0];
  for(let i=0;i<n;i++){const t=ctex('palo'+cols[1],32,128,(q,w,h)=>{for(let y=-h;y<h*2;y+=24){q.fillStyle='#'+cols[0].toString(16).padStart(6,'0');q.fillRect(0,0,w,h)}for(let y=-64;y<h+64;y+=28){q.fillStyle='#'+cols[1].toString(16).padStart(6,'0');q.beginPath();q.moveTo(0,y);q.lineTo(w,y-16);q.lineTo(w,y-4);q.lineTo(0,y+12);q.fill()}});
    const p=new THREE.Mesh(geo('palo',()=>new THREE.CylinderGeometry(.06,.07,2.1,10)),new THREE.MeshStandardMaterial({map:t,roughness:.6}));p.position.set(x+i*.22,.55,z+(i%2)*.08);p.rotation.z=(Math.random()-.5)*.08;g.add(p);
    const cap=mesh(geo('palocap',()=>new THREE.SphereGeometry(.07,10,6,0,6.28,0,1.6)),std(0xd8b048,.3,.8),x+i*.22,1.6,z+(i%2)*.08);g.add(cap)}return g}
// a picture plane far away: palazzi along the canal, or the lagoon with San Giorgio
function veBackdrop(kind){return ctex('veBack'+kind,512,192,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#9cc6ea');gr.addColorStop(.6,'#e8e4d8');g.fillStyle=gr;g.fillRect(0,0,w,h);
  const wl=kind==='lag'?118:150;g.fillStyle='#3a7a74';g.fillRect(0,wl,w,h-wl);for(let i=0;i<90;i++){g.fillStyle='#ffffff40';g.fillRect(Math.random()*w,wl+4+Math.random()*(h-wl-4),6+Math.random()*14,1)}
  if(kind==='lag'){g.fillStyle='#c8c0b0';g.fillRect(150,98,120,20);g.fillStyle='#e8e0d0';g.fillRect(190,72,46,46);g.beginPath();g.moveTo(186,72);g.lineTo(213,54);g.lineTo(240,72);g.fill();g.fillStyle='#a8a098';g.beginPath();g.ellipse(250,82,16,18,0,Math.PI,0);g.fill();g.fillRect(246,58,8,8);
    g.fillStyle='#b05a3a';g.fillRect(290,44,12,74);g.fillStyle='#4a8a70';g.beginPath();g.moveTo(287,44);g.lineTo(296,24);g.lineTo(305,44);g.fill();g.fillStyle='#7a9a6a';g.fillRect(130,108,40,10);g.fillRect(270,106,60,12);
    g.fillStyle='#f4f4f0';g.fillRect(380,110,60,8);g.fillStyle='#e8c020';g.fillRect(392,104,30,6);g.fillStyle='#1a1a1a';g.fillRect(380,116,60,3);   // a vaporetto
    g.fillStyle='#111';g.beginPath();g.moveTo(60,124);g.quadraticCurveTo(90,130,120,120);g.lineTo(120,122);g.quadraticCurveTo(90,133,60,126);g.fill()}
  else{for(let i=0;i<9;i++){const x=i*58-10,bw=52,bh=70+Math.random()*50,c=pick(['#c86a50','#e0a878','#d8806a','#e8c89a','#c8a090','#e8e0d0']);g.fillStyle=c;g.fillRect(x,wl-bh,bw,bh);g.fillStyle='#ece6da';g.fillRect(x,wl-bh,bw,4);
      for(let r=0;r<3;r++)for(let k=0;k<4;k++){g.fillStyle='#f2eee4';g.fillRect(x+5+k*12,wl-bh+12+r*22,9,15);g.fillStyle='#202428';g.fillRect(x+6.5+k*12,wl-bh+13.5+r*22,6,13)}
      g.fillStyle='#2a3a2a88';g.fillRect(x,wl-8,bw,8);g.fillStyle='#7a3a22';g.fillRect(x-2,wl-bh-4,bw+4,4)}
    for(let i=0;i<14;i++){const x=Math.random()*w;g.fillStyle=pick(['#f4f4f4','#1a3a9a','#c8202a']);g.fillRect(x,wl-24,3,34)}}})}
// ---- the city in 3D
const VSOUP={};let BASIL=null,VFLOOD=null,VWATER=null,VDUCK=[];
function buildVenezia3d(){
  BASIL=glbStatic('basilica',/^(door_|glow_in)/);if(BASIL){BASIL.g.position.set(24,0,21);WORLD.add(BASIL.g);if(BASIL.nodes.glow_in){BASIL.nodes.glow_in.visible=false;BASIL.nodes.glow_in.traverse(o=>{if(o.isMesh)o.material=new THREE.MeshBasicMaterial({color:0xffc060})})}
    const F=new THREE.Group(),halo=glowS(0xffa030,2.2);halo.position.set(23.6,1.0,21);const halo2=glowS(0xffd080,1.1);halo2.position.set(23.4,.8,21);F.add(halo,halo2);
    const ar=new THREE.Group(),gm=new THREE.MeshBasicMaterial({color:0x2fd27a});const cone=new THREE.Mesh(new THREE.ConeGeometry(.35,.6,4),gm);cone.rotation.x=Math.PI;ar.add(cone,box(.18,.5,.18,gm,0,.5,0));ar.position.set(23.1,2.5,21);F.add(ar);
    const sg=new THREE.Sprite(new THREE.SpriteMaterial({map:LBL('ENTRA!',96,32,'#2fd27a','#ffffff',20),depthTest:false}));sg.scale.set(1.5,.5,1);sg.position.set(23.1,3.5,21);F.add(sg);
    const lt=new THREE.PointLight(0xffa040,6,7,1.5);lt.position.set(23.2,1.2,21);F.add(lt);
    for(let k=0;k<6;k++){const s=new THREE.Mesh(new THREE.PlaneGeometry(.25,.6),new THREE.MeshBasicMaterial({color:0xffc060,transparent:true,opacity:.55-k*.07,depthWrite:false}));s.rotation.x=-Math.PI/2;s.rotation.z=Math.PI/2;s.position.set(23.6-k*.45,.02,21);F.add(s)}
    F.userData={ar,halo};F.visible=false;WORLD.add(F);BASIL.fx=F}
  const put=(k,x,z,ry=0)=>{const S=glbStatic(k);if(S){S.g.position.set(x,0,z);S.g.rotation.y=ry;WORLD.add(S.g)}return S};
  put('campanile',20.5,23.5);put('ducale',24,26);put('orologio',18.5,19);put('rialto',16,12.5);put('accademia',5.5,12.5);put('colonne',22,26);put('sospiri',30.5,24);
  for(const b of VBR)if(b.k==='ponte')put('ponte',b.cx,b.cy,Math.PI/2);
  // the water: one big sheet under the city, lower than the fondamenta
  const wt=veWaterT();VWATER=new THREE.Mesh(new THREE.PlaneGeometry(120,90),new THREE.MeshStandardMaterial({map:wt,color:0x4a9a8c,roughness:.22,metalness:.08,emissive:0x0a3a34,emissiveIntensity:.45}));
  VWATER.rotation.x=-Math.PI/2;VWATER.position.set(16,-.3,20);VWATER.receiveShadow=true;WORLD.add(VWATER);
  // canal walls: brick, white Istrian coping, green algae down to the water; and the white curb along every fondamenta
  const wet=(x,y)=>{const c=cell(x,y);return c==='W'||c==='B'},inside=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH,CW=new GB(),cur=[];const wc=[1,1,1];
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(!wet(x,y))continue;for(const [dx,dy]of N4){const nx=x+dx,ny=y+dy;if(!inside(nx,ny)||wet(nx,ny))continue;
      const cx=x+.5+dx*.5,cz=y+.5+dy*.5,rx=dy*.5,rz=-dx*.5;CW.quad([cx-rx,-.55,cz-rz],[cx+rx,-.55,cz+rz],[cx+rx,0,cz+rz],[cx-rx,0,cz-rz],[[0,0],[1,0],[1,1],[0,1]],[wc,wc,wc,wc]);
      const n=cell(nx,ny);if(n==='.'||n==='q')cur.push([cx-dx*.04,cz-dy*.04,dx!==0])}}
  const cwm=CW.mesh(new THREE.MeshStandardMaterial({map:veWallT(),roughness:.9,side:THREE.DoubleSide,vertexColors:true}));cwm.castShadow=false;WORLD.add(cwm);
  {const cm=std(0xece6da,.7),list=[];for(const [x,z,v]of cur){const m=new THREE.Mesh(geo('curb',()=>new THREE.BoxGeometry(1.0,.05,.16)),cm);m.position.set(x,.02,z);if(v)m.rotation.y=Math.PI/2;m.updateMatrix();list.push([m,m.matrix.clone()])}for(const m of mergeByMat(list)){m.castShadow=false;WORLD.add(m)}}
  // houses at the map's edge get their outer side closed, as they stand on the Canal Grande and the Bacino
  {const SB=new Map();for(let y=0;y<MH;y++)for(const x of[0,MW-1]){const ch=map[y][x];if(!'abcd'.includes(ch))continue;const dx=x?1:-1,t=tall(WT[ch][hsh(x,y)%WT[ch].length]);let e=SB.get(t.c);if(!e){e={t,b:new GB()};SB.set(t.c,e)}
      const cx=x+.5+dx*.5,cz=y+.5;e.b.quad([cx,-.55,cz+.5*dx],[cx,-.55,cz-.5*dx],[cx,3,cz-.5*dx],[cx,3,cz+.5*dx],[[0,-.18],[1,-.18],[1,1],[0,1]],[[1.1,1.08,1.05],[1.1,1.08,1.05],[1.2,1.18,1.15],[1.2,1.18,1.15]])}
    for(const {t,b}of SB.values())WORLD.add(b.mesh(new THREE.MeshStandardMaterial({map:T3(t),roughness:.9,vertexColors:true,side:THREE.DoubleSide})))}
  // Venetian bell-shaped chimneys on the roofs
  {const list=[],br=std(0xa8583a,.9),wh=std(0xe8e2d6,.8);seed=515;for(let y=1;y<MH-1;y++)for(let x=0;x<MW;x++){if(!'abcd'.includes(map[y][x])||rnd()>.13)continue;const px=x+.25+rnd()*.5,pz=y+.25+rnd()*.5;
      for(const m of[mesh(geo('chs',()=>new THREE.CylinderGeometry(.07,.08,.7,8)),br,px,3.35,pz),mesh(geo('chf',()=>new THREE.CylinderGeometry(.2,.07,.35,10)),br,px,3.85,pz),mesh(geo('chc',()=>new THREE.CylinderGeometry(.21,.21,.05,10)),wh,px,4.04,pz)]){m.updateMatrix();list.push([m,m.matrix.clone()])}}
    for(const m of mergeByMat(list))WORLD.add(m)}
  // laundry hung across the narrow calli
  {const list=[],line=std(0xdddddd,.6);seed=616;for(let y=1;y<MH-1;y++)for(let x=1;x<MW-1;x++){if(map[y][x]!=='.'||rnd()>.18)continue;const ew='abcd'.includes(map[y][x-1])&&'abcd'.includes(map[y][x+1]),ns='abcd'.includes(map[y-1][x])&&'abcd'.includes(map[y+1][x]);if(!ew&&!ns)continue;
      const h=2.1+rnd()*.5,w=new THREE.Group();w.add(box(1,.01,.01,line,0,h,0));for(let i=0;i<4;i++)w.add(box(.14,.2+rnd()*.12,.01,std(pick([0xf4f4f4,0xd83a3a,0x3a7ad8,0xf0d040,0xf0a0c0,0x3aa05a]),.9,0,{side:THREE.DoubleSide}),-.36+i*.24,h-.12,0));
      w.position.set(x+.5,0,y+.5);w.rotation.y=ew?0:Math.PI/2;w.updateMatrixWorld(true);w.traverse(o=>{if(o.isMesh)list.push([o,o.matrixWorld.clone()])})}
    for(const m of mergeByMat(list)){m.castShadow=false;WORLD.add(m)}}
  // mooring poles along the Canal Grande and in the Bacino
  for(const [x,z]of[[2.3,11.3],[9.4,11.3],[21.3,11.3],[27.4,11.3],[7.3,13.7],[24.3,13.7],[29.3,13.7],[6.4,27.3],[12.6,27.3],[18.6,27.3],[25.4,27.3]])WORLD.add(vePali(x,z,2+(x|0)%2));
  // far away: the canal goes on beyond the map, and the lagoon opens to the south with San Giorgio
  for(const [x,z,ry,w,h,k]of[[-6,12.5,Math.PI/2,14,5.2,'can'],[38,12.5,-Math.PI/2,14,5.2,'can'],[16,34,Math.PI,60,10,'lag']]){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:veBackdrop(k),fog:false}));p.position.set(x,h/2-.6-(k==='lag'?1.4:.4),z);p.rotation.y=ry;WORLD.add(p)}
  // the acqua alta: a sheet of water that rises over the Piazza, the Piazzetta and the Molo
  {const fg=new GB(),fc=[1,1,1];for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(VFLOODC(x,y))fg.quad([x,0,y+1],[x+1,0,y+1],[x+1,0,y],[x,0,y],[[x/4,y/4],[(x+1)/4,y/4],[(x+1)/4,(y+1)/4],[x/4,(y+1)/4]],[fc,fc,fc,fc]);
    const ft=veWaterT();ft.repeat.set(1,1);VFLOOD=fg.mesh(new THREE.MeshStandardMaterial({map:ft,color:0x9ad0c4,roughness:.08,metalness:.3,transparent:true,opacity:.72,emissive:0x0a3a34,emissiveIntensity:.5,depthWrite:false}));VFLOOD.castShadow=false;VFLOOD.receiveShadow=false;VFLOOD.visible=false;VFLOOD.position.y=-.05;WORLD.add(VFLOOD)}
  // moored gondolas in front of the Molo, bows to the lagoon
  VDUCK=[];for(let i=0;i<7;i++){const S=glbStatic('gondola');if(!S)break;S.g.position.set(7.2+i*1.05+(i>3?6:0),-.3,29.3);S.g.rotation.y=-Math.PI/2+(Math.random()-.5)*.06;S.g.scale.setScalar(.9);WORLD.add(S.g);VDUCK.push(S.g)}}
const VFLOODC=(x,y)=>{const c=cell(x,y);return(c==='q'&&y>=18&&x>=6&&x<=27)||(c==='.'&&y===26&&x>=4)||(c==='.'&&(x===28||x===29)&&y>=19)};
// ---- tourists: groups led by a guide with an umbrella, they stop for photos and fill the calli
const VSIGHTS=[[16,12.5],[16.5,8],[5,4],[12,21],[22,24.5],[14,26.5],[16,15.5],[24,6.5],[5.5,12.5],[25,16],[26,18.5],[29,26.5],[19,21],[9,21.5]];
function veWalk(x,y){const c=cell(x,y);return c==='.'||c==='q'||c==='B'}
function vePath(ax,ay,bx,by){const W=MW,H=MH,s=(ay|0)*W+(ax|0),t=(by|0)*W+(bx|0),prev=new Int32Array(W*H).fill(-1),q=[s];prev[s]=s;
  while(q.length){const c=q.shift();if(c===t)break;const cx=c%W,cy=c/W|0;for(const [dx,dy]of N4){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(prev[n]>=0||!veWalk(nx,ny))continue;prev[n]=c;q.push(n)}}
  if(prev[t]<0)return null;const out=[];for(let c=t;c!==s;c=prev[c])out.push([(c%W)+.5,(c/W|0)+.5]);out.reverse();return out}
function veTourNew(){VTOUR=[];const G=[[12,21,'guida'],[16,8,'guida'],[16,15.5,'guida'],[22,24.5,'guida']];let gi=0;
  for(const [x,y]of G){const grp={gx:x,gy:y,path:[],wait:2+gi*1.7,trail:[],sight:-1,id:gi};const lead={grp,lead:true,x:x+.5,y:y+.5,h:0,k:'guida',mv:0,say:0,ph:Math.random()*6};VTOUR.push(lead);grp.lead=lead;
    const n=gi%2?3:4;for(let i=0;i<n;i++)VTOUR.push({grp,lead:false,idx:i,x:x+.5-(i+1)*.3,y:y+.5,h:0,k:i%2?'turista2':'turista',mv:0,flash:0,fcd:3+Math.random()*6,ph:Math.random()*6,tint:(gi*5+i)%TOURC.length});gi++}}
const TOURC=[0xf0602a,0x3aa0e8,0xe8d040,0x58c060,0xe85aa0,0xf4f4f4,0x8a5ae8,0xe83a3a];
function veTourUpdate(dt){let slow=1,bump=null;
  for(const t of VTOUR){const g=t.grp;
    if(t.lead){if(g.wait>0){g.wait-=dt;t.mv=0;if(g.wait<=0){let k;do k=Math.random()*VSIGHTS.length|0;while(k===g.sight);g.sight=k;g.path=vePath(t.x,t.y,VSIGHTS[k][0],VSIGHTS[k][1])||[]}}
      else if(g.path.length){const [tx,ty]=g.path[0],ex=tx-t.x,ey=ty-t.y,e=Math.hypot(ex,ey),sp=.85*dt;if(e<sp){t.x=tx;t.y=ty;g.path.shift()}else{t.x+=ex/e*sp;t.y+=ey/e*sp;t.h=Math.atan2(ey,ex)}t.mv=1}
      else g.wait=4+Math.random()*4;
      const tr=g.trail,lp=tr[tr.length-1];if(!lp||Math.hypot(t.x-lp[0],t.y-lp[1])>.1){tr.push([t.x,t.y]);if(tr.length>80)tr.shift()}}
    else{const tr=g.trail,j=tr.length-1-(t.idx+1)*4;let tx=t.x,ty=t.y;if(j>=0){tx=tr[j][0];ty=tr[j][1]}
      // while the guide talks the group spreads a little around him
      if(g.wait>0&&g.lead){const a=t.idx*1.9+g.id;const ox=g.lead.x+Math.cos(a)*.55,oy=g.lead.y+Math.sin(a)*.55;if(veWalk(ox,oy)){tx=ox;ty=oy}}
      const ex=tx-t.x,ey=ty-t.y,e=Math.hypot(ex,ey),sp=Math.min(e,Math.max(.9,e*2)*dt);if(e>.03){t.x+=ex/e*sp;t.y+=ey/e*sp;t.h=Math.atan2(ey,ex);t.mv=1}else t.mv=0;
      t.flash=Math.max(0,t.flash-dt);t.fcd-=dt;if(t.fcd<=0){t.fcd=5+Math.random()*7;const d=Math.hypot(P.x-t.x,P.y-t.y);if(d<9){t.flash=.25;t.fh=Math.atan2(P.y-t.y,P.x-t.x);snd(2600,.03,'square',.03);noise(.05,.05,5000,2000);
        if(d<3.6&&los(t.x,t.y,P.x,P.y)){const c=cam(),dot=-(c.dx*(t.x-P.x)+c.dy*(t.y-P.y))/d;if(dot<-.3){P.blind=.55;addTrauma(.06);if(msgT<=0)say('FLASH! Un turista ti ha fotografato: «One more! Smile!»',1.8)}}}}}
    // you can push through a crowd, but it slows you right down
    const dx=P.x-t.x,dy=P.y-t.y,d=Math.hypot(dx,dy);if(d<.46){slow=Math.min(slow,.32);bump=t;const k=(.46-d)/.46*.04;if(d>1e-3){tryMove(P,dx/d*k,dy/d*k,.22,false);const nx=t.x-dx/d*k*.6,ny=t.y-dy/d*k*.6;if(veWalk(nx,ny)){t.x=nx;t.y=ny}}}}
  P.tourSay=(P.tourSay||0)-dt;if(bump&&P.tourSay<=0){P.tourSay=5;const q=pick(C.tline);talk(q,'tu');say('«'+q+'»'+(Math.random()<.5?' · Bloccato dalla comitiva':''),1.8)}
  return slow}
// ---- gondolas: up and down the canals, the gondolier ducks under the small bridges
const VGROUTES=[[[-4,11.75],[36,11.75]],[[36,12.65],[-4,12.65]],[[11.5,3.2],[11.5,8.6]],[[3.5,16.2],[3.5,25]]];
function veGondNew(){VGOND=VGROUTES.map((R,i)=>({R,u:(i*.37)%1,dir:1,pz:0,x:R[0][0],y:R[0][1],h:Math.atan2(R[1][1]-R[0][1],R[1][0]-R[0][0]),say:0,ph:i*1.3,rev:i>1}))}
function veGondUpdate(dt){for(const g of VGOND){const [a,b]=g.R,L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(g.pz>0){g.pz-=dt;if(g.pz<=0)g.dir*=-1}else{g.u+=g.dir*dt*.7/L;if(g.u>=1||g.u<=0){g.u=Math.max(0,Math.min(1,g.u));g.pz=2.2}}
    g.x=a[0]+(b[0]-a[0])*g.u;g.y=a[1]+(b[1]-a[1])*g.u;const th=g.rev?Math.atan2(b[1]-a[1],b[0]-a[0]):Math.atan2((b[1]-a[1])*g.dir,(b[0]-a[0])*g.dir);let da=th-g.h;da=Math.atan2(Math.sin(da),Math.cos(da));g.h+=da*Math.min(1,dt*(g.pz>0?1.2:3));
    g.say-=dt;const d=Math.hypot(P.x-g.x,P.y-g.y);if(g.say<=0&&d<3.2&&msgT<=0){g.say=11;const q=pick(C.gline);talk(q,'gd');say('Il gondoliere: «'+q+'»',2)}}}
// ---- acqua alta
function veAltaUpdate(dt){const A=VALTA;A.t-=dt;
  if(A.st==='calm'&&A.t<=0){A.st='siren';A.t=3.2;siren();say('Sirena! Acqua alta in arrivo: +110 cm a San Marco',3)}
  else if(A.st==='siren'&&A.t<=0){A.st='rise';A.t=3}
  else if(A.st==='rise'){A.lv=Math.min(1,A.lv+dt/3);if(A.t<=0){A.st='high';A.t=12+Math.random()*4;if(msgT<=0)say(coll?`Piazza San Marco allagata! Con ${coll} stivali vai un po' più svelto`:'Piazza San Marco allagata! Senza stivali si arranca',2.4)}}
  else if(A.st==='high'&&A.t<=0){A.st='fall';A.t=4}
  else if(A.st==='fall'){A.lv=Math.max(0,A.lv-dt/4);if(A.lv<=0){A.st='calm';A.t=26+Math.random()*12}}
  const inP=VFLOODC(P.x|0,P.y|0)&&A.lv>.3;if(inP){A.st2=(A.st2||0)-dt;if(A.st2<=0&&Math.hypot(P.vx||0,P.vy||0)>.01){A.st2=.32;splash(.8)}}
  return inP?.5+.07*coll:1}
// ---- the rain of souvenirs: every hit on a vendor scatters his stock, a kill empties it
const SOUVK=['gond','mask','glass','led'];
function veSouvSpawn(x,y,z,n,big){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(big?1.2:.7)+Math.random()*(big?2.2:1.2);VSOUV.push({k:SOUVK[Math.random()*4|0],x,y,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:(big?2.5:1.6)+Math.random()*2.4,rx:Math.random()*6,ry:Math.random()*6,sp:4+Math.random()*8,life:5+Math.random()*2,c:Math.random()*5|0,rest:0})}
  if(VSOUV.length>140)VSOUV.splice(0,VSOUV.length-140);tinkle(big?1.4:.8)}
function veSouvUpdate(dt){for(const s of VSOUV){s.life-=dt;if(s.rest){continue}s.vz-=9*dt;let nx=s.x+s.vx*dt,ny=s.y+s.vy*dt;const ch=cell(nx,ny);if(isSolid(ch)&&ch!=='W'){s.vx*=-.4;s.vy*=-.4;nx=s.x;ny=s.y}s.x=nx;s.y=ny;s.z+=s.vz*dt;
    const wetc=cell(s.x,s.y)==='W',fl=wetc?-.3:veBH(s.x,s.y);if(s.z<=fl){if(wetc){s.life=0;burst(s.x,s.y,-.25,6,[0xffe8f2f6,0xff9ac8c0],1.2,.4);continue}s.z=fl;if(s.vz<-1.2){s.vz*=-.38;s.vx*=.6;s.vy*=.6;if(Math.random()<.3&&Math.hypot(s.x-P.x,s.y-P.y)<8)tinkle(.3)}else{s.rest=1;s.vz=0}}}
  VSOUV=VSOUV.filter(s=>s.life>0)}
function veSouvModel(k,c){const g=new THREE.Group(),cols=[0xe83a6a,0x3a8ae8,0x3ad06a,0xf0c020,0xa040e0];
  if(k==='gond'){const h=mesh(geo('sgh',()=>new THREE.BoxGeometry(.24,.035,.06)),std(0x0a0a0c,.2,.3));g.add(h);g.add(box(.02,.06,.01,std(0xd8d8e0,.2,.9),.12,.04,0),box(.08,.012,.05,std(0xa01020,.8),0,.025,0))}
  else if(k==='mask'){const m=mesh(sphG(.07,12,8),std([0xf4f0e8,0xe8c040,0xc82a3a,0x2a4ab8,0x30a050][c],.25,.3));m.scale.set(1,.8,.35);g.add(m);g.add(box(.025,.012,.03,std(0x111111,.8),-.025,.01,.022),box(.025,.012,.03,std(0x111111,.8),.025,.01,.022))}
  else if(k==='glass'){const col=cols[c];g.add(mesh(geo('sgg',()=>new THREE.CylinderGeometry(.02,.04,.1,10)),new THREE.MeshStandardMaterial({color:col,roughness:.05,metalness:.2,emissive:col,emissiveIntensity:.35,transparent:true,opacity:.85})))}
  else{const col=cols[c];const h=mesh(geo('sgl',()=>new THREE.BoxGeometry(.2,.03,.05)),new THREE.MeshBasicMaterial({color:col}));g.add(h,glowS(col,.28))}
  return g}
// ---- hooks
CITIES.ve.npcMdl=n=>{const m=fromGLB(NPCS.indexOf(n)%2?'dama':'maschera',MODELS.w,1.02,true);return m};
CITIES.ve.onNew=function(){for(const k in VSOUP)delete VSOUP[k];P.slow=1;P.lx=P.x;P.ly=P.y;P.blind=0;P.tourSay=2;veTourNew();veGondNew();VSOUV=[];VALTA={st:'calm',t:22,lv:0};for(const f of foes)f.lhp=f.hp;
  for(const t of VTOUR)t.m=null;for(const g of VGOND)g.m=null};
CITIES.ve.onUpdate=function(dt){P.vx=(P.x-P.lx)/Math.max(dt,1e-4);P.vy=(P.y-P.ly)/Math.max(dt,1e-4);P.lx=P.x;P.ly=P.y;
  const s1=veTourUpdate(dt);veGondUpdate(dt);const s2=veAltaUpdate(dt);P.slow=Math.min(s1,s2);
  for(const f of foes){if(f.k!=='mv'&&f.k!=='am'){continue}if(f.hp<f.lhp){veSouvSpawn(f.x,f.y,(f.hs||1)*.7,f.dead?22:4,f.dead)}f.lhp=f.hp;
    if(!f.dead&&VALTA.lv>.3&&VFLOODC(f.x|0,f.y|0)){if(!f.sp0)f.sp0=f.sp;f.sp=f.sp0*.55}else if(f.sp0){f.sp=f.sp0}}
  veSouvUpdate(dt);P.blind=Math.max(0,(P.blind||0)-dt);
  if(VALTA.st==='calm'&&Math.random()<dt*.05)snd(1500+Math.random()*400,.18,'sawtooth',.012,-700)};   // a far seagull

CITIES.ve.onRender=function(t){
  CAM.position.y+=veBH(P.x,P.y);RND.toneMappingExposure=1.02+(P.blind>0?P.blind*1.8:0);
  if(VWATER)VWATER.material.map.offset.set(t*.012,Math.sin(t*.3)*.01);
  if(VFLOOD){VFLOOD.visible=VALTA&&VALTA.lv>0;if(VFLOOD.visible){VFLOOD.position.y=-.06+VALTA.lv*.13;VFLOOD.material.map.offset.set(t*.03,t*.01)}}
  for(let i=0;i<VDUCK.length;i++){const g=VDUCK[i];g.position.y=-.3+Math.sin(t*1.3+i)*.025;g.rotation.z=Math.sin(t*1.1+i*2)*.025}
  if(BASIL){if(BASIL.fx){const F=BASIL.fx;F.visible=doorOpen;if(doorOpen){F.userData.ar.position.y=2.5+Math.sin(t*4)*.18;F.userData.ar.rotation.y=t*2;F.userData.halo.material.opacity=.75+.25*Math.sin(t*6)}}
    const n=BASIL.nodes;if(n.door_l){const tg=doorOpen?1.35:0;n.door_l.rotation.y+=(tg-n.door_l.rotation.y)*.04;n.door_r.rotation.y=-n.door_l.rotation.y;if(n.glow_in)n.glow_in.visible=doorOpen}}
  // everything standing on a bridge climbs with it
  for(const f of foes)if(f.m&&!f.dead&&f.z<.5)f.m.position.y+=veBH(f.x,f.y);
  for(const it of items)if(it.m&&!it.got)it.m.position.y+=veBH(it.x,it.y);
  // tourists
  for(const tu of VTOUR){if(!tu.m){tu.m=fromGLB(tu.k,MODELS.w,tu.lead?1.0:.97,true);const c=TOURC[tu.tint||0];tu.m.traverse(o=>{if(o.isMesh){o.castShadow=true;const ms=[].concat(o.material).map(x=>{if(x.name==='shirt'&&!tu.lead){x=x.clone();x.color.setHex(c)}return x});o.material=Array.isArray(o.material)?ms:ms[0]}});
      const fl=glowS(0xffffff,1.4);fl.visible=false;tu.m.add(fl);tu.m.userData.fl=fl;ENTS.add(tu.m)}
    const m=tu.m,d=Math.hypot(tu.x-P.x,tu.y-P.y);m.visible=d<20;if(!m.visible)continue;m.position.set(tu.x,veBH(tu.x,tu.y)+(tu.mv?Math.abs(Math.sin(t*7+tu.ph))*.012:0),tu.y);
    const a=tu.flash>0?tu.fh:tu.mv?tu.h:(tu.grp.lead===tu?tu.h:Math.atan2(tu.grp.lead.y-tu.y,tu.grp.lead.x-tu.x));let da=-a-m.rotation.y;da=Math.atan2(Math.sin(da),Math.cos(da));m.rotation.y+=da*.15;
    const u=m.userData;if(u.legs){const sw=tu.mv?Math.sin(t*7+tu.ph)*.45:0;u.legs[0].rotation.z=sw;u.legs[1].rotation.z=-sw;if(u.arms&&u.arms[0]&&tu.k!=='guida')u.arms[0].rotation.z=-sw*.5}
    if(u.fl){u.fl.visible=tu.flash>0;u.fl.position.set(.25,.75,0)}}
  // gondolas and their gondoliers
  for(const g of VGOND){if(!g.m){const w=new THREE.Group(),S=glbStatic('gondola'),R=glbStatic('gondoliere',/^arm_row$/);if(S)w.add(S.g);if(R){R.g.scale.setScalar(.56);R.g.position.set(-1.62,.2,0);w.add(R.g);w.userData.row=R.nodes.arm_row;w.userData.man=R.g}w.traverse(o=>{if(o.isMesh)o.castShadow=true});ENTS.add(w);g.m=w}
    const m=g.m,d=Math.hypot(g.x-P.x,g.y-P.y);m.visible=d<26;if(!m.visible)continue;m.position.set(g.x,-.3+Math.sin(t*1.6+g.ph)*.02,g.y);m.rotation.y=-g.h;m.rotation.z=Math.sin(t*1.2+g.ph)*.02;
    const u=m.userData;if(u.row)u.row.rotation.y=g.pz>0?0:Math.sin(t*1.8+g.ph)*.35;if(u.man){const under=veBH(g.x,g.y)>0||veBH(g.x+Math.cos(g.h)*1.4,g.y+Math.sin(g.h)*1.4)>0||veBH(g.x-Math.cos(g.h)*1.6,g.y-Math.sin(g.h)*1.6)>0;
      const tg=under?.62:1;u.man.scale.y+=(tg*.56-u.man.scale.y)*.15}}
  // the souvenirs on the ground
  const by={};for(const s of VSOUV)(by[s.k]||(by[s.k]=[])).push(s);
  for(const k of SOUVK){const list=by[k]||[],pool=VSOUP[k]||(VSOUP[k]=[]);while(pool.length<list.length){const m=veSouvModel(k,pool.length%5);ENTS.add(m);pool.push(m)}
    for(let i=0;i<pool.length;i++){const m=pool[i],s=list[i];if(!s||!m.parent){m.visible=false;continue}m.visible=true;const sc=Math.min(1,s.life/.6);m.scale.setScalar(Math.max(.01,sc));m.position.set(s.x,s.z+.02,s.y);if(!s.rest){s.rx+=s.sp*.016;s.ry+=s.sp*.012}m.rotation.set(s.rest?0:s.rx,s.ry,s.rest?0:s.rx*.5)}}};

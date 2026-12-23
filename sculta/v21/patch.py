# v21-base.html (the published Luoghi Comuni) -> index.html: real town plans (bigger cities), one architecture per city, brighter Bologna, chunked world
import re,os
R=os.path.dirname(os.path.abspath(__file__))+'/../../'
s=open(R+'v21-base.html').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(a,c)
    s=s.replace(a,b)
rep("const MW=32,MH=28,TR=14;","let MW=32,MH=28,TR=14;")
rep("function loadCity(id){C=CITIES[id];WH=C.wh;","function loadCity(id){C=CITIES[id];WH=C.wh;setDims(C);CLIP[1].constant=MW-1.02;")
rep("C.ct=new Map();const T=C.T;","C.ct=new Map();const T=C.T;")
# minimap and cars follow the city size
rep("const s=3;mg.clearRect(0,0,96,84);","const s=Math.min(96/MW,84/MH);mg.clearRect(0,0,96,84);")
rep("x:L.dir>0?2+k*8:29-k*8","x:L.dir>0?2+k*(MW-3)/4:MW-3-k*(MW-3)/4")
rep("const TR=C.tramRow||14,","const TR=C.tramRow||C.tr,")
rep("Math.abs(P.y-14)<6","Math.abs(P.y-C.laneMid)<6")
rep("const rmColo=(x,y)=>((x+.5-21.5)/5.3)**2+((y+.5-22.5)/4.4)**2<=1;","const rmColo=(x,y)=>((x+.5-C.colo[0])/5.3)**2+((y+.5-C.colo[1])/4.4)**2<=1;")
rep("const paFont=(x,y)=>((x+.5-21.5)/2.2)**2+((y+.5-20)/2.0)**2<=1;","const paFont=(x,y)=>((x+.5-C.pret[0])/2.2)**2+((y+.5-C.pret[1])/2.0)**2<=1;")
# shadows follow the player (the cities are now much bigger than one shadow box)
rep("sc.left=-26;sc.right=26;sc.top=26;sc.bottom=-26;","sc.left=-20;sc.right=20;sc.top=20;sc.bottom=-20;")
rep("SKYM.position.set(P.x,41,P.y);","SKYM.position.set(P.x,41,P.y);{const tx=Math.round(P.x),tz=Math.round(P.y);MOON.target.position.set(tx,0,tz);if(DAY)MOON.position.set(tx+SUX*30,24,tz+SUY*30);else MOON.position.set(tx+18,30,tz-18)}")
rep("RND.toneMappingExposure=day?1.02:1.25;","RND.toneMappingExposure=C.expo||(day?1.02:1.25);")
rep("HEMI.intensity=day?(C.hemiI||1.55):1.25;","HEMI.intensity=C.hemiI||(day?1.55:1.25);")
rep("SCN.fog.far=day?(C.fogF||55):27;","SCN.fog.far=C.fogF||(day?55:27);")
# the world is cut in blocks of 13x13 cells, so what is behind you is not drawn
rep("groups=new Map(),grp=(t,opt={})=>{const k=t.c?t.c:t;let e=groups.get(k);if(!e){e={t,b:new GB(),opt};groups.set(k,e)}return e.b};",
    "groups=new Map(),mats=new Map();let CK=0;const grp=(t,opt={})=>{const k=t.c?t.c:t;let by=groups.get(k);if(!by){by=new Map();groups.set(k,by)}let e=by.get(CK);if(!e){e={t,b:new GB(),opt};by.set(CK,e)}return e.b};")
rep("const eave=new GB(),cols=[],DET=new GB(),RAIL=new GB(),ROOF=new GB();","const cols=[],CHK=new Map(),chunk=()=>{let c=CHK.get(CK);if(!c){c=[new GB(),new GB(),new GB(),new GB()];CHK.set(CK,c)}return c};let eave,DET,RAIL,ROOF;")
rep("for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const ch=map[y][x];\n    if(!open(ch)){","for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const ch=map[y][x];CK=((y/13)|0)*16+((x/13)|0);[eave,DET,RAIL,ROOF]=chunk();\n    if(!open(ch)){")
a=s.index("  for(const [k,e]of groups){let m;");b=s.index("  // columns of the porticoes, one per joint between arches")
blk=s[a:b]
blk=blk.replace("for(const [k,e]of groups){let m;","for(const [k,by]of groups)for(const e of by.values()){let m;")
blk=blk.replace("if(k==='X'){const ta=WT.X[0],tb=WT.X[1];XMAT=lam(0xffffff,{map:T3(ta),vertexColors:true});XMAT.userData={a:T3(ta),b:T3(tb)};m=e.b.mesh(XMAT)}",
  "if(k==='X'){if(!mats.has(k)){const ta=WT.X[0],tb=WT.X[1];XMAT=lam(0xffffff,{map:T3(ta),vertexColors:true});XMAT.userData={a:T3(ta),b:T3(tb)};mats.set(k,XMAT)}m=e.b.mesh(mats.get(k))}")
blk=blk.replace("else{const g=GLOW(e.t);m=e.b.mesh(new THREE.MeshStandardMaterial(","else{const g=GLOW(e.t);let mt=mats.get(k);if(!mt){mt=new THREE.MeshStandardMaterial(")
blk=blk.replace("...(e.opt.arch?{alphaTest:.5,side:THREE.DoubleSide}:{})}))}","...(e.opt.arch?{alphaTest:.5,side:THREE.DoubleSide}:{})});mats.set(k,mt)}m=e.b.mesh(mt)}")
i=blk.index("  WORLD.add(eave.mesh(")
blk=blk[:i]+'''  {const rt=ROOFT();rt.wrapS=rt.wrapT=THREE.RepeatWrapping;const tr=RAILT();tr.wrapS=THREE.RepeatWrapping;
   const em=lam(0xffffff,{vertexColors:true}),dmat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,metalness:0}),rmat=new THREE.MeshStandardMaterial({map:rt,vertexColors:true,roughness:.75,side:THREE.DoubleSide}),rlm=new THREE.MeshStandardMaterial({map:tr,alphaTest:.5,side:THREE.DoubleSide,roughness:.5,metalness:.6,color:0x666666});
   for(const [ev,dt,rl,rf]of CHK.values()){if(ev.p.length)WORLD.add(ev.mesh(em));
     if(dt.p.length){const m=dt.mesh(dmat);m.receiveShadow=true;m.castShadow=!matchMedia('(pointer:coarse)').matches;WORLD.add(m)}if(rf.p.length){const m=rf.mesh(rmat);m.castShadow=m.receiveShadow=true;WORLD.add(m)}if(rl.p.length){const m=rl.mesh(rlm);m.castShadow=true;WORLD.add(m)}}}
'''
s=s[:a]+blk+s[b:]
# each city may draw its own window dressing
rep("const w=warm(l),st=mulC([.93,.88,.78],w)","if(C.det&&lay===C.lay){C.det(D,RL,RF,x,y,dx,dy,h,l,eave);return}const w=warm(l),st=mulC([.93,.88,.78],w)")
# landmarks move with their city
rep("g.position.set(x+.5,0,y+.5);g.rotation.z=lean;","g.position.set(x+.5,0,y+.5);g.rotation.z=lean;",1)
rep("for(const [x,y,h,lean]of[[23,4,9,0],[25,5,5.5,.07]]){","for(const [x,y,h,lean]of[[...C.towers[0],9,0],[...C.towers[1],5.5,.07]]){")
rep("PETRO.g.position.set(10.5,0,27.0);","PETRO.g.position.set(C.mpos[0],0,C.mpos[1]);")
rep("const wire=new THREE.Mesh(new THREE.BoxGeometry(31,.015,.015),lam(0x222222));wire.position.set(16,1.75,TR+.5);","const wire=new THREE.Mesh(new THREE.BoxGeometry(C.wireX,.015,.015),lam(0x222222));wire.position.set(C.wireX/2+.5,1.75,TR+.5);")
rep("for(let x=2;x<31;x+=4){const p=new THREE.Mesh(","for(let x=2;x<C.wireX;x+=4){const p=new THREE.Mesh(")
# Napoli
rep("WATER3.position.set(16,-.14,23+60);","WATER3.position.set(MW/2,-.14,C.seaY+60);")
rep("for(const [x,z,s]of[[24.6,25.2,.5],[31.3,26,.6],[25,27.6,.55],[30.8,24.8,.4],[26.4,24.7,.3],[28.6,24.7,.32]]){","for(const [x,z,s]of[[19.6,47.2,.5],[29.3,48,.6],[20,49.6,.55],[28.8,46.8,.4],[21.4,46.7,.3],[26.6,46.7,.32]]){")
rep("ch.g.position.set(3.0,0,17.5);","ch.g.position.set(C.mpos.church[0],0,C.mpos.church[1]);")
rep("NCAS.g.position.set(28,0,26.5);","NCAS.g.position.set(C.mpos.castle[0],0,C.mpos.castle[1]);")
# Milano
rep("DUOMO.g.position.set(23,0,17.5);","DUOMO.g.position.set(C.mpos[0],0,C.mpos[1]);")
rep("F.userData={ar,halo};F.visible=false;WORLD.add(F);DUOMO.fx=F}","F.position.set(C.mpos[0]-23,0,C.mpos[1]-17.5);F.userData={ar,halo};F.visible=false;WORLD.add(F);DUOMO.fx=F}")
rep("for(const dz of[-.2,.2])WORLD.add(box(29.8,.025,.05,rl,15.9,.013,TRy+dz));","for(const dz of[-.2,.2])WORLD.add(box(MW-2.2,.025,.05,rl,MW/2-.1,.013,TRy+dz));")
rep("WORLD.add(box(31,.015,.015,lam(0x222222),16,1.75,TRy));for(let x=2;x<31;x+=4){const p=cyl(.035,.045,1.95,lam(0x2a2a30),x+.5,.97,26.6,6);p.castShadow=true;WORLD.add(p,box(.03,.03,1.15,lam(0x2a2a30),x+.5,1.82,26.05))}",
    "WORLD.add(box(MW-1,.015,.015,lam(0x222222),MW/2,1.75,TRy));for(let x=2;x<MW-1;x+=4){const p=cyl(.035,.045,1.95,lam(0x2a2a30),x+.5,.97,TRy+1.1,6);p.castShadow=true;WORLD.add(p,box(.03,.03,1.15,lam(0x2a2a30),x+.5,1.82,TRy+.55))}")
rep("for(let x=1.3;x<30.8;x+=.9)WORLD.add(box(.45,.01,.05,wh,x,.006,24));for(const z of[23.03,24.97])WORLD.add(box(29.8,.01,.04,wh,15.9,.006,z));",
    "for(let x=1.3;x<MW-1.2;x+=.9)WORLD.add(box(.45,.01,.05,wh,x,.006,C.laneMid-1+.0));for(const z of[C.laneMid-1.97,C.laneMid-.03])WORLD.add(box(MW-2.2,.01,.04,wh,MW/2-.1,.006,z));")
rep("for(const x0 of[8.5,20.5])for(let k=0;k<6;k++)WORLD.add(box(.6,.012,.14,wh,x0,.007,23.15+k*.32));","for(const x0 of C.zebra)for(let k=0;k<6;k++)WORLD.add(box(.6,.012,.14,wh,x0,.007,C.laneMid-1.85+k*.32));")
rep("for(const [x,z,ty,r]of[[30.5,14.2,'suv',Math.PI/2],[30.5,19.6,'taxi',-Math.PI/2],[21.6,11.5,'lambo',0]]){","for(const [x,z,ty,r]of C.parked){")
# Roma
rep("TREVI.g.position.set(6,0,1);","TREVI.g.position.set(C.trevi[0],0,C.trevi[1]);")
rep("ARCO.g.position.set(10.5,0,21.5);","ARCO.g.position.set(C.arco[0],0,C.arco[1]);")
rep("COLO.g.position.set(21.5,0,22.5);","COLO.g.position.set(C.colo[0],0,C.colo[1]);")
rep("F.userData={ar,halo};F.visible=false;WORLD.add(F);COLO.fx=F}","F.position.set(C.colo[0]-21.5,0,C.colo[1]-22.5);F.userData={ar,halo};F.visible=false;WORLD.add(F);COLO.fx=F}")
rep("for(let x=1.3;x<30.8;x+=.9)WORLD.add(box(.45,.01,.05,wh,x,.006,16));for(const z of[15.03,16.97])WORLD.add(box(29.8,.01,.04,wh,15.9,.006,z));",
    "for(let x=1.3;x<MW-1.2;x+=.9)WORLD.add(box(.45,.01,.05,wh,x,.006,C.laneMid));for(const z of[C.laneMid-.97,C.laneMid+.97])WORLD.add(box(MW-2.2,.01,.04,wh,MW/2-.1,.006,z));")
rep("for(const x0 of[13,23])for(let k=0;k<6;k++)WORLD.add(box(.6,.012,.14,wh,x0,.007,15.15+k*.32));","for(const x0 of C.zebra)for(let k=0;k<6;k++)WORLD.add(box(.6,.012,.14,wh,x0,.007,C.laneMid-.85+k*.32));")
rep("for(const [x,z,ty,r]of[[30.5,11.5,'taxirm',-Math.PI/2],[12.4,12.3,'panda',Math.PI/2],[1.5,18.6,'suv',0]]){","for(const [x,z,ty,r]of C.parked){")
# Palermo
rep("TEATRO.g.position.set(16,0,6);","TEATRO.g.position.set(C.teatro[0],0,C.teatro[1]);")
rep("F.userData={ar,halo};F.visible=false;WORLD.add(F);TEATRO.fx=F}","F.position.set(C.teatro[0]-16,0,C.teatro[1]-6);F.userData={ar,halo};F.visible=false;WORLD.add(F);TEATRO.fx=F}")
rep("for(const [x,z,r]of[[14.5,11.5,Math.PI/4],[17.5,11.5,-Math.PI/4],[14.5,16.5,Math.PI*3/4],[17.5,16.5,-Math.PI*3/4]]){const Q=glbStatic('qcanti');if(Q){Q.g.position.set(x,0,z);",
    "for(const [x,z,r]of[[-1.5,-2.5,Math.PI/4],[1.5,-2.5,-Math.PI/4],[-1.5,2.5,Math.PI*3/4],[1.5,2.5,-Math.PI*3/4]]){const Q=glbStatic('qcanti');if(Q){Q.g.position.set(C.qc[0]+x,0,C.qc[1]+z);")
rep("PRET.g.position.set(21.5,0,20);","PRET.g.position.set(C.pret[0],0,C.pret[1]);")
rep("PN.g.position.set(1,0,14);","PN.g.position.set(1,0,C.laneMid);")
rep("PF.g.position.set(31,0,14);","PF.g.position.set(MW-1,0,C.laneMid);")
rep("PSEA.position.set(34.5,1.8,14);","PSEA.position.set(MW+2.5,1.8,C.laneMid);")
rep("WORLD.add(box(4,.02,4,std(0x8a8478,.9),33,0,14))}","WORLD.add(box(4,.02,4,std(0x8a8478,.9),MW+1,0,C.laneMid))}")
rep("for(let x=1.3;x<30.8;x+=.9)WORLD.add(box(.45,.01,.05,wh,x,.006,14));for(const z of[13.03,14.97])WORLD.add(box(29.8,.01,.04,wh,15.9,.006,z));",
    "for(let x=1.3;x<MW-1.2;x+=.9)WORLD.add(box(.45,.01,.05,wh,x,.006,C.laneMid));for(const z of[C.laneMid-.97,C.laneMid+.97])WORLD.add(box(MW-2.2,.01,.04,wh,MW/2-.1,.006,z));")
rep("for(const x0 of[8,15.9,24])for(let k=0;k<6;k++)WORLD.add(box(.6,.012,.14,wh,x0,.007,13.15+k*.32));","for(const x0 of[10,24,40])for(let k=0;k<6;k++)WORLD.add(box(.6,.012,.14,wh,x0,.007,C.laneMid-.85+k*.32));")
rep("for(const z of[18.5,21.5,24.5]){const arc=","for(const z of C.lum){const arc=")
rep("arc.position.set(16,1.9,z);","arc.position.set(C.qc[0],1.9,z);")
rep("16+Math.cos(a)*1.05,1.9+Math.sin(a)*1.05,z))","C.qc[0]+Math.cos(a)*1.05,1.9+Math.sin(a)*1.05,z))")
rep("16+s*1.05,.95,z,6))","C.qc[0]+s*1.05,.95,z,6))")
# Venezia
rep("BASIL.g.position.set(24,0,21);","BASIL.g.position.set(C.bpos[0],0,C.bpos[1]);")
rep("F.userData={ar,halo};F.visible=false;WORLD.add(F);BASIL.fx=F}","F.position.set(C.bpos[0]-24,0,C.bpos[1]-21);F.userData={ar,halo};F.visible=false;WORLD.add(F);BASIL.fx=F}")
rep("put('campanile',20.5,23.5);put('ducale',24,26);put('orologio',18.5,19);put('rialto',16,12.5);put('accademia',5.5,12.5);put('colonne',22,26);put('sospiri',30.5,24);",
    "put('campanile',31.5,28);put('ducale',34,32);put('orologio',33.5,21);{const R=put('rialto',25.5,11.5,Math.PI/2);if(R)R.g.scale.z=7.8/4.4;const A=put('accademia',9.5,37.5,0);if(A)A.g.scale.z=7.8/4.4}put('colonne',32.5,33);put('sospiri',40.5,29);")
rep("for(const b of VBR)if(b.k==='ponte')put('ponte',b.cx,b.cy,Math.PI/2);","for(const b of VBR)if(b.k==='ponte'){const S=put('ponte',b.cx,b.cy,b.rot?0:Math.PI/2);if(S){const L=b.rot?b.y1-b.y0:b.x1-b.x0,W=b.rot?b.x1-b.x0:b.y1-b.y0;S.g.scale.set(W,1,L/2.2)}}")
rep("VWATER.position.set(16,-.3,20);","VWATER.position.set(MW/2,-.3,MH/2);")
rep("for(const [x,z]of[[2.3,11.3],[9.4,11.3],[21.3,11.3],[27.4,11.3],[7.3,13.7],[24.3,13.7],[29.3,13.7],[6.4,27.3],[12.6,27.3],[18.6,27.3],[25.4,27.3]])","for(const [x,z]of C.poles)")
rep("for(const [x,z,ry,w,h,k]of[[-6,12.5,Math.PI/2,14,5.2,'can'],[38,12.5,-Math.PI/2,14,5.2,'can'],[16,34,Math.PI,60,10,'lag']]){","for(const [x,z,ry,w,h,k]of[[17,-7,0,14,5.2,'can'],[MW+7,39,-Math.PI/2,22,5.2,'can'],[MW/2,MH+8,Math.PI,90,12,'lag']]){")
rep("S.g.position.set(7.2+i*1.05+(i>3?6:0),-.3,29.3);","S.g.position.set(23+i*1.05+(i>3?8:0),-.3,35.3);")
rep("const VFLOODC=(x,y)=>{const c=cell(x,y);return(c==='q'&&y>=18&&x>=6&&x<=27)||(c==='.'&&y===26&&x>=4)||(c==='.'&&(x===28||x===29)&&y>=19)};","const VFLOODC=(x,y)=>C.flood(x,y);")
a=s.index("const VSIGHTS=[[");b=s.index("\n",a);s=s[:a]+"const VSIGHTS={get length(){return C.sights.length},at:i=>C.sights[i]};"+s[b:]
rep("VSIGHTS[k][0],VSIGHTS[k][1]","VSIGHTS.at(k)[0],VSIGHTS.at(k)[1]")
rep("const G=[[12,21,'guida'],[16,8,'guida'],[16,15.5,'guida'],[22,24.5,'guida']];","const G=C.tourG;")
# gondolas follow the bends of the canals
a=s.index("function veGondNew(){");b=s.index("// ---- acqua alta\nfunction veAltaUpdate")
s=s[:a]+'''function veGondAt(R,u){let t=u*R.len;for(let i=0;i+1<R.pts.length;i++){const [ax,ay]=R.pts[i],[bx,by]=R.pts[i+1],l=Math.hypot(bx-ax,by-ay);if(t<=l||i+2===R.pts.length){const k=t/l;return[ax+(bx-ax)*k,ay+(by-ay)*k,Math.atan2(by-ay,bx-ax)]}t-=l}}
function veGondNew(){const Rs=C.gond.map(pts=>({pts,len:pts.slice(1).reduce((a,p,i)=>a+Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]),0)}));
  VGOND=[Rs[0],Rs[0],Rs[0],...Rs.slice(1)].map((R,i)=>{const u=i<3?i/3+.1:(i*.37)%1,[x,y,h]=veGondAt(R,u);return{R,u,dir:1,pz:0,x,y,h,say:0,ph:i*1.3}})}
function veGondUpdate(dt){for(const g of VGOND){if(g.pz>0){g.pz-=dt;if(g.pz<=0)g.dir*=-1}else{g.u+=g.dir*dt*.7/g.R.len;if(g.u>=1||g.u<=0){g.u=Math.max(0,Math.min(1,g.u));g.pz=2.2}}
    const [x,y,th0]=veGondAt(g.R,g.u);g.x=x;g.y=y;const th=g.dir>0?th0:th0+Math.PI;let da=th-g.h;da=Math.atan2(Math.sin(da),Math.cos(da));g.h+=da*Math.min(1,dt*(g.pz>0?1.2:3));
    g.say-=dt;const d=Math.hypot(P.x-g.x,P.y-g.y);if(g.say<=0&&d<3.2&&msgT<=0){g.say=11;const q=pick(C.gline);talk(q,'gd');say('Il gondoliere: «'+q+'»',2)}}}
'''+s[b:]
# walls facing a bridge cell were never built: from outside you saw through the block (floating balconies)
rep("if(!(open(n)||n==='W')||x+dx<0","if(!(open(n)||n==='W'||n==='B')||x+dx<0")
# the new module goes in just before the game boots
new=''.join(open(R+'sculta/v21/'+f).read() for f in('geo.js','arch.js','cities.js','gabbiano.js','menu.js'))
rep("await preloadGLB();init3d();",new+"await preloadGLB();init3d();")
open(R+'index.html','w').write(s)
print(len(s))

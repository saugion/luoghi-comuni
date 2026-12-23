# v22 = graphics pass, applied on top of v21: runs v21/patch.py first (index.html), then the edits below.
# Edit v21/*.js for cities and plans, v22/gfx.js for light, materials, water, ground floors and the weapon.
import re,os,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__));R=H+'/../../'
subprocess.run([sys.executable,'-I',H+'/../v21/patch.py'],check=True)
s=open(R+'index.html').read()
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(a[:120],c)
    s=s.replace(a,b)
# plaster and stone grain: many small soft grains instead of big square pixels (same random draws, so the cities stay identical)
rep("g.fillRect(x+rnd()*w|0,y+rnd()*h|0,1,1)}g.globalAlpha=1}","const px=x+rnd()*w,py=y+rnd()*h,z=.22+(i%5)*.1;g.fillRect(px,py,z*1.3,z);g.fillRect(x+(px*7.13-x+w)%w,y+(py*5.37-y+h)%h,z,z)}g.globalAlpha=1}")
# clouds with soft edges
s,n=re.subn(r"g\.beginPath\(\);g\.ellipse\((rnd\(\)\*w,\d+\+rnd\(\)\*\d+,\d+\+rnd\(\)\*\d+,\d+\+rnd\(\)\*\d+),0,0,7\);g\.fill\(\)",r"softCloud(g,\1)",s)
assert n==4,n
gfx=open(H+'/gfx.js').read()
a=gfx.index("function softCloud");b=gfx.index("// ---- water that moves")
cloud,gfx=gfx[:a]+gfx[b:],gfx[a:b]
gfx,cloud=cloud,gfx
rep("const SKYW=1024,SKYH=128;","const SKYW=1024,SKYH=128;\n"+cloud)
# materials and corners
rep("mats.set(k,mt)}m=e.b.mesh(mt)}","weather(mt,floorC.has(k));mats.set(k,mt)}m=e.b.mesh(mt)}")
rep("  const open=c=>c==='.'||c==='q'","  const floorC=new Set(C.floors.map(f=>f.c));\n  const open=c=>c==='.'||c==='q'")
rep("cl=(a,b)=>warm(lmAt(a,b)*(ch==='p'?1.25:1))","cl=(a,b)=>{const k=floorAO(a,b);return warm(lmAt(a,b)*(ch==='p'?1.25:1)).map(c=>c*k)}")
rep("const lay=t.lay;t=tall(t);","const lay=t.lay,low=t.low;if(low)groundDetail(DET,x,y,dx,dy,low,h,l);t=tall(t);")
# frame
rep("RND.clear();RND.render(SCN,CAM);RND.clearDepth();RND.render(GSCN,GCAM)}\n\n","WTIME.value=t;if(PSEA)PSEA.visible=Math.abs(P.y-C.laneMid)<4;blobs();present()}\n\n")
rep("const avg=PR.acc/PR.n,pr=RND.getPixelRatio();if(avg>26&&pr>.7)","const avg=PR.acc/PR.n,pr=RND.getPixelRatio();if(avg>30&&pr<=1&&OPT.fx&&!FXOFF)FXOFF=true;else if(avg>26&&pr>.7)")
# weapon light: reflections for the brass
rep("GUN=buildGun();","GSCN.environment=envFor(true);GSCN.environmentIntensity=.75;GUN=buildGun();")
rep("GSCN.add(new THREE.HemisphereLight(0xffe2c8,0x3a2018,2.2))","GSCN.add(new THREE.HemisphereLight(0xffe8d4,0x4a2c20,1.1))")
rep("if(WATER3){WATER3.material.map.offset","if(WATER3&&WATER3.material.map){WATER3.material.map.offset")
rep("if(VWATER)VWATER.material.map.offset","if(VWATER&&VWATER.material.map)VWATER.material.map.offset")
# roofs: hipped corners instead of tiles sticking up past the edge of the house
rep("fQuad(RF,x,y,dx,dy,-.02,1.02,h+.015,h+.42,.17,-.5,","roofQuad(RF,x,y,dx,dy,h,",2)
rep("HEMI.color.set(day?0xd8e8ff","HEMI.color.set(day?0xe6ecf4")
# the weapon sits a little higher, so the hand and the cuff are in view
rep("-.115-bob*.5","-.1-bob*.5")
# round sparks
rep("new THREE.PointsMaterial({size:.07,vertexColors:true,","new THREE.PointsMaterial({size:.085,map:GLOWT(),alphaTest:.35,vertexColors:true,")
rep("PTS.frustumCulled=false;","PTS.frustumCulled=false;PTS.material.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <logdepthbuf_vertex>','gl_PointSize=min(gl_PointSize,16.);\\n#include <logdepthbuf_vertex>')};")
# Venice: the palazzi and the lagoon in the distance are cut out, without a painted sky and sea around them
rep("gr.addColorStop(0,'#9cc6ea');gr.addColorStop(.6,'#e8e4d8');g.fillStyle=gr;g.fillRect(0,0,w,h);\n  const wl=kind==='lag'?118:150;g.fillStyle='#3a7a74';g.fillRect(0,wl,w,h-wl);for(let i=0;i<90;i++){g.fillStyle='#ffffff40';g.fillRect(Math.random()*w,wl+4+Math.random()*(h-wl-4),6+Math.random()*14,1)}",
    "g.clearRect(0,0,w,h);const wl=kind==='lag'?118:150;")
rep("new THREE.MeshBasicMaterial({map:veBackdrop(k),fog:false})","new THREE.MeshBasicMaterial({map:veBackdrop(k),fog:false,transparent:true,alphaTest:.4,side:THREE.DoubleSide})")
rep("p.position.set(x,h/2-.6-(k==='lag'?1.4:.4),z)","p.position.set(x,k==='lag'?.115*h:.281*h,z)");rep("[MW/2,MH+8,Math.PI,90,12,'lag']","[MW/2,MH+12,Math.PI,64,9,'lag']")
# finer chisel marks on the paving slabs
rep("y*32+2+rnd()*27|0,2,1)","y*32+2+rnd()*27,.9,.35)");rep("y*16+2+rnd()*12|0,2,1)","y*16+2+rnd()*12,.9,.35)")
# gulls: feathers on the grey wings
rep("grey=flatC(0x465a72,DS)","grey=flatC(0xffffff,{...DS,map:gullWingT()})")
gfx+='''let FTH=null;function gullWingT(){if(FTH)return FTH;const c=canvasOf(128,128,g=>{for(let i=0;i<8;i++){const y=i*16,gr=g.createLinearGradient(0,y,0,y+16);gr.addColorStop(0,'#566b85');gr.addColorStop(.8,'#4c617b');gr.addColorStop(1,'#33465c');g.fillStyle=gr;g.fillRect(0,y,128,16);}});FTH=new THREE.CanvasTexture(c);FTH.colorSpace=THREE.SRGBColorSpace;FTH.wrapS=FTH.wrapT=THREE.RepeatWrapping;FTH.repeat.set(4,4.2);return FTH}
'''
# loading: cards first, models per city (load.js); each model is fetched once, and again if the network failed
rep("fetch('./models/voci.json').then(r=>r.ok?r.json():null).then(j=>{VCLIP=j}).catch(()=>{});\n","")
rep("async function preloadGLB(){","const GLBP={};async function preloadGLB(names){")
s,n=re.subn(r"\n  const names=\['scooter'[^\]]*\];","",s);assert n==1
rep("names.map(n=>fetch('./models/'","names.map(n=>GLBP[n]||(GLBP[n]=fetch('./models/'")
rep(".catch(e=>console.warn('model',n,e))))}",".catch(e=>{delete GLBP[n];console.warn('model',n,e)}))))}")
rep("await preloadGLB();init3d();loadCity('bo');buildCards();newGame();Object.assign(P,C.menu);requestAnimationFrame(frame);\n",gfx+open(H+'/collide.js').read()+open(H+'/random.js').read()+open(H+'/load.js').read())
rep("body.day #vig{","body.fx #vig,body.fx.day #vig{background:none}\nbody.day #vig{")
open(R+'index.html','w').write(s);print('v22',len(s))

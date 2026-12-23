import sys
P='/mnt/project-files/portici2026/index.html'
s=open('/mnt/project-files/portici2026/v14.html').read()
def R(a,b,n=1):
  global s
  c=s.count(a)
  if c!=n: sys.exit(f'count {c}!={n}: {a[:80]}')
  s=s.replace(a,b)
BLOCK=r'''
// ---------- collectibles: the exit opens only after finding them all; health only from pickups ----------
CITIES.bo.col={mdl:'bici',sc:.46,lab:'Bici',emo:'🚲',one:'Bici rubata',many:'bici rubate',
  pts:[[4,7],[20,8],[27,12],[1,13],[30,15],[28,21],[9,24]],
  got:n=>n?`Bici rubata recuperata! Ne mancano ${n}`:'',lines:['Ah, la mia bici! Grazie!','Era legata con il lucchetto, eh','Rubata in Via Zamboni, ovvio','Ora manca solo il sellino']};
CITIES.na.col={mdl:'cornetto',sc:.55,lab:'Cornetti',emo:'🌶️',one:'Cornetto portafortuna',many:'cornetti portafortuna',
  pts:[[6,3],[17,9],[30,4],[29,14],[26,18],[1,22],[5,19]],
  got:n=>n?`Cornetto portafortuna! Ne mancano ${n}`:'',lines:['Tié! Contro il malocchio','Non è vero, ma ci credo','Rosso, cavo e fatto a mano','Mo sì che va tutto bene']};
CITIES.mi.col={mdl:'borsa',sc:.5,lab:'Borse',emo:'👜',one:'Borsa rubata',many:'borse rubate',
  pts:[[30,4],[3,9],[11,5],[22,11],[30,20],[4,26],[15,19]],
  got:n=>n?`Borsa rubata recuperata! Ne mancano ${n}`:'',lines:['Borsa da 3000 euro, figa','Edizione limitata, eh','La sciura la ringrazia','Dentro c\'è solo uno scontrino del Peck']};
Object.assign(CITIES.bo.txt,{obj:n=>`Trova ancora ${n} bici rubate per aprire San Petronio`,opened:'Tutte le bici recuperate! San Petronio si è aperta',all:'Tutti i nemici eliminati!'});
Object.assign(CITIES.na.txt,{obj:n=>`Trova ancora ${n} cornetti portafortuna per aprire Castel dell'Ovo`,opened:"Tutti i cornetti trovati! Castel dell'Ovo è aperto",all:'Tutti i nemici eliminati!',hpPick2:'Sfogliatella! +30 salute'});
Object.assign(CITIES.mi.txt,{obj:n=>`Trova ancora ${n} borse rubate per aprire il Duomo`,opened:'Tutte le borse recuperate! Il Duomo è aperto',all:'Tutti i nemici eliminati!'});
CITIES.bo.txt.blurb+=' Ritrova le 7 bici rubate per aprire San Petronio.';
CITIES.na.txt.blurb+=" Trova i 7 cornetti portafortuna per aprire Castel dell'Ovo.";
CITIES.mi.txt.blurb+=' Recupera le 7 borse rubate per aprire il Duomo.';
// Naples: sfogliatelle join the babà as health; a couple more health pickups everywhere now that health no longer regenerates
CITIES.na.pick=CITIES.na.pick.map(([k,x,y])=>[(k==='h'&&((x===12&&y===8)||(x===28&&y===21)||(x===3&&y===4)))?'r':k,x,y]).concat([['r',17,16],['h',3,11]]);
CITIES.bo.pick=CITIES.bo.pick.concat([['h',13,13],['h',25,6]]);
'''
R('function newGame(){',BLOCK+'function newGame(){')
R('let P,foes,items,obs,shots,bolts,parts,kills,total,need,','let P,foes,items,obs,shots,bolts,parts,kills,total,need,coll=0,')
R("items=C.pick.map(([k,x,y])=>({k,x:x+.5,y:y+.5}));","items=C.pick.map(([k,x,y])=>({k,x:x+.5,y:y+.5}));for(const [x,y] of C.col.pts)items.push({k:'q',x:x+.5,y:y+.5});")
R("need=Math.ceil(total*.6);","need=C.col.pts.length;coll=0;")
R("if(OPT.easy&&P.hp<100&&P.hp>0&&performance.now()-(P.lastHit||0)>3500){const h0=Math.ceil(P.hp);P.hp=Math.min(100,P.hp+5*dt);if(Math.ceil(P.hp)!==h0)updHud()}","")
R("for(const it of items){if(!it.got&&Math.hypot(it.x-P.x,it.y-P.y)<.6){if(it.k!=='a'){",
  "for(const it of items){if(!it.got&&Math.hypot(it.x-P.x,it.y-P.y)<.6){if(it.k==='q'){it.got=true;coll++;addTrauma(.12);[660,880,1100,1320].forEach((f,i)=>snd(f,.14,'triangle',.12,0,i*.07));burst(it.x,it.y,.4,40,[0xffffe060,0xffffffff,0xff60e0ff],3,.8);"
  "if(coll>=need&&!doorOpen){doorOpen=true;say(C.txt.opened,3.5);bell()}else say(C.col.got(need-coll)+(rnd()<.6?' · «'+pick(C.col.lines)+'»':''),2.2);updHud();continue}if(it.k!=='a'){")
R("if(kills===need){doorOpen=true;say(C.txt.opened,3.5);bell()}else if(kills===total)say(C.txt.all,3)","if(kills===total)say(C.txt.all,3)")
R("popBox('foes',(total-kills)+'/'+total)","popBox('foes',coll+'/'+need)")
R("$('foes').textContent=(total-kills)+'/'+total;","$('foes').textContent=coll+'/'+need;")
R("C.txt.obj(Math.max(0,need-kills))","C.txt.obj(Math.max(0,need-coll))")
R("say(`Porta chiusa: elimina ancora ${need-kills} nemici`,1.6)","say(`Porta chiusa: trova ancora ${need-coll} ${C.col.many}`,1.8)")
R("else{let best=null,bd=1e9;for(const f of foes)if(!f.dead){const d=Math.hypot(f.x-P.x,f.y-P.y);if(d<bd){bd=d;best=f}}if(!best){$('compass').style.display='none';return}tx=best.x;ty=best.y;label='Nemico più vicino'}",
  "else{let best=null,bd=1e9;for(const f of items)if(f.k==='q'&&!f.got){const d=Math.hypot(f.x-P.x,f.y-P.y);if(d<bd){bd=d;best=f}}if(!best){$('compass').style.display='none';return}tx=best.x;ty=best.y;label=C.col.one}")
R("mg.fillStyle='#ff5040';for(const f of foes)if(!f.dead)mg.fillRect(f.x*s-1,f.y*s-1,2,2);",
  "mg.fillStyle='#ff5040';for(const f of foes)if(!f.dead)mg.fillRect(f.x*s-1,f.y*s-1,2,2);if(!doorOpen&&(performance.now()/300|0)%2){mg.fillStyle='#ffe040';for(const it of items)if(it.k==='q'&&!it.got)mg.fillRect(it.x*s-2,it.y*s-2,4,4)}")
R("<small>Nemici</small><span id=\"foes\">","<small id=\"foesL\">Oggetti</small><span id=\"foes\">")
R("for(const [id2,k]of[['i_h',C.hpS],['i_t',C.shot],['i_e',C.icon]]){const g=$(id2).getContext('2d');g.clearRect(0,0,64,64);g.drawImage(SP[k].can[0],0,0)}",
  "for(const [id2,k]of[['i_h',C.hpS],['i_t',C.shot]]){const g=$(id2).getContext('2d');g.clearRect(0,0,64,64);g.drawImage(SP[k].can[0],0,0)}{const g=$('i_e').getContext('2d');g.clearRect(0,0,64,64);g.font='46px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(C.col.emo,32,35)}$('foesL').textContent=C.col.lab;")
# 3D
R("function mkItem3(it){it.m=",
  "function mkSfoglia(){const g=new THREE.Group(),gold=new THREE.MeshStandardMaterial({color:0xd89a48,roughness:.45,emissive:0x2a1400});g.add(cyl(.2,.2,.02,lam(0xf4f0ea),0,.01,0,24));"
  "for(let i=0;i<7;i++){const r=.16-i*.017,t=new THREE.Mesh(new THREE.TorusGeometry(r,.022,8,20,Math.PI),gold);t.rotation.x=-Math.PI/2;t.rotation.z=0;t.scale.set(1,1.35,1);t.position.set(0,.04+i*.012,-.06+i*.018);g.add(t)}"
  "for(let i=0;i<9;i++)g.add(sph(.012,lam(0xffffff,{emissive:0x505050}),(rnd()-.5)*.2,.12,(rnd()-.3)*.12));return bake(g)}\n"
  "function mkColl(){const S=glbStatic(C.col.mdl);let g;if(S){g=S.g;g.scale.setScalar(C.col.sc);g.traverse(o=>{if(o.isMesh)o.castShadow=false})}else{g=new THREE.Group();g.add(sph(.15,lam(0xffd040,{emissive:0x604000}),0,.15,0))}"
  "const w=new THREE.Group();w.add(g);const halo=glowS(0xffe070,1.3);halo.position.y=.25;w.add(halo);"
  "const beam=new THREE.Mesh(new THREE.CylinderGeometry(.09,.2,3,16,1,true),new THREE.MeshBasicMaterial({color:0xffe070,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));beam.position.y=1.5;w.add(beam);w.userData.coll=1;return w}\n"
  "function mkItem3(it){if(it.k==='q'){it.m=mkColl();ENTS.add(it.m);return}it.m=")
R("C.id==='na'?(it.k==='h'?mkBaba():mkPizzaBox())","C.id==='na'?(it.k==='h'?mkBaba():it.k==='r'?mkSfoglia():mkPizzaBox())")
R("if(!it.got){it.m.position.set(it.x,.06+Math.sin(t*2.4+it.x)*.04,it.y);it.m.rotation.y=t*1.2+it.y}",
  "if(!it.got){if(it.k==='q'){it.m.position.set(it.x,.12+Math.sin(t*2.4+it.x)*.06,it.y);it.m.children[0].rotation.y=t*1.6+it.y;it.m.children[1].material.opacity=.7+.3*Math.sin(t*5+it.x)}else{it.m.position.set(it.x,.06+Math.sin(t*2.4+it.x)*.04,it.y);it.m.rotation.y=t*1.2+it.y}}")
R("'lambo','duomo'];","'lambo','duomo','bici','cornetto','borsa'];")
open(P,'w').write(s);print('ok',len(s))

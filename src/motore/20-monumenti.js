import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {WATER} from '../citta/bologna-napoli/01-dati.js';
import {WORLD, T3, LBL, geo, box, cyl} from './06-render-base.js';
import {std, mesh, sphG} from './07-nemici-3d.js';
import {DUOMO} from '../citta/milano/02-3d.js';

// run once, in the order listed in main.js
export function avvia(){
// ================= v27: the monuments that belong to each square =================
// Each one stands on a block of 'Z' cells of the town plan. f = side the front looks to: 'n','s','e','w'.
{const M=(c,r=.9)=>std(c,r,0),dark=M(0x1c1612),gold=std(0xc9a23a,.35,.8),bronze=std(0x4c5a3e,.45,.6);
// a building seen from its front: x along the front (width W), z towards the viewer (depth D, front at z=D/2)
function place(x0,y0,x1,y1,f,base=0x8f877a){const g=new THREE.Group(),w=x1-x0+1,d=y1-y0+1,side=f==='e'||f==='w',W=side?d:w,D=side?w:d;
  g.position.set(x0+w/2,0,y0+d/2);g.rotation.y={s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[f];WORLD.add(g);g.add(box(W,.06,D,M(base),0,.03,0));return{g,W,D}}
const put=(g,...a)=>{g.add(...a);return a[0]};
// windows on all four faces of a W x D block, from height y0, in rows
function windows(g,W,D,rows,y0,dy,ww,wh,frame,arch,cx=0,cz=0){for(const [len,off,rot]of[[W,D/2,0],[W,-D/2,Math.PI],[D,W/2,Math.PI/2],[D,-W/2,-Math.PI/2]]){const n=Math.max(1,Math.floor(len/(ww*2.1)));
  for(let r=0;r<rows;r++)for(let i=0;i<n;i++){const u=-len/2+(i+.5)*len/n,o=new THREE.Group();o.add(box(ww+.08,wh+.08,.05,frame),box(ww,wh,.07,dark));
    if(arch){const a=cyl(ww/2+.04,ww/2+.04,.05,frame,0,wh/2,0,12),b=cyl(ww/2,ww/2,.07,dark,0,wh/2,0,12);a.rotation.x=b.rotation.x=Math.PI/2;o.add(a,b)}
    o.position.set(cx+Math.sin(rot)*off+Math.cos(rot)*u,y0+r*dy,cz+Math.cos(rot)*off-Math.sin(rot)*u);o.rotation.y=rot;g.add(o)}}}
function block(g,W,D,H,wall,trim,x=0,z=0,y=0){g.add(box(W,H,D,wall,x,y+H/2,z),box(W+.14,.14,D+.14,trim,x,y+H,z),box(W+.08,.1,D+.08,trim,x,y+.32,z))}
function merlons(g,W,D,y,mat,x=0,z=0,s=.22){for(let u=-W/2+s/2;u<=W/2;u+=s*2){g.add(box(s,s,s*.6,mat,x+u,y+s/2,z+D/2),box(s,s,s*.6,mat,x+u,y+s/2,z-D/2))}for(let u=-D/2+s*1.5;u<D/2-s;u+=s*2){g.add(box(s*.6,s,s,mat,x+W/2,y+s/2,z+u),box(s*.6,s,s,mat,x-W/2,y+s/2,z+u))}}
function tower(g,x,z,r,H,wall,trim,cone){g.add(cyl(r,r*1.08,H,wall,x,H/2,z,18),cyl(r*1.18,r*1.02,.28,trim,x,H,z,18));
  if(cone)g.add(cyl(0,r*1.15,r*1.4,cone,x,H+.14+r*.7,z,18));else for(let i=0;i<10;i++){const a=i/10*Math.PI*2,m=box(.18,.22,.16,wall,x+Math.cos(a)*r*1.05,H+.25,z+Math.sin(a)*r*1.05);m.rotation.y=-a;g.add(m)}
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,m=box(.1,.24,.1,dark,x+Math.cos(a)*r*1.02,H*.68,z+Math.sin(a)*r*1.02);m.rotation.y=-a;g.add(m)}}
function arch(g,x,y,z,w,h,frame){g.add(box(w+.18,h,.06,frame,x,y+h/2,z),box(w,h,.09,dark,x,y+h/2,z));const a=cyl(w/2+.09,w/2+.09,.06,frame,x,y+h,z,18),b=cyl(w/2,w/2,.09,dark,x,y+h,z,18);a.rotation.x=b.rotation.x=Math.PI/2;g.add(a,b)}
function pediment(g,x,y,z,w,h,mat){const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();g.add(mesh(geo('ped'+w+h,()=>new THREE.ExtrudeGeometry(s,{depth:.14,bevelEnabled:false})),mat,x,y,z-.07))}
function columns(g,n,x0,x1,z,y,h,r,mat){for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/(n-1);g.add(cyl(r*.85,r,h,mat,x,y+h/2,z,12),box(r*2.6,.08,r*2.6,mat,x,y+h,z),box(r*2.6,.1,r*2.6,mat,x,y+.05,z))}}
function dome(g,x,y,z,r,mat,lant){g.add(mesh(geo('dm'+r,()=>new THREE.SphereGeometry(r,24,12,0,Math.PI*2,0,Math.PI/2)),mat,x,y,z),cyl(r*.2,r*.22,r*.45,lant,x,y+r+r*.15,z,10),mesh(sphG(r*.14,10,8),gold,x,y+r+r*.5,z))}
function statue(g,x,y,z,s,mat){const o=new THREE.Group();o.add(cyl(.05,.09,.34,mat,0,.17,0,8),mesh(sphG(.065,8,6),mat,0,.41,0),box(.24,.04,.05,mat,0,.28,0));o.scale.setScalar(s);o.position.set(x,y,z);g.add(o)}
const MON={
 mi(){ // Castello Sforzesco: brick curtain, two round towers, the Torre del Filarete over the gate, facing via Dante
  {const {g,W,D}=place(16,20,22,27,'s'),br=M(0x9a4a30),st=M(0xd8ccb4),roof=M(0x6a3424);
   block(g,W-.9,D-.9,2.2,br,st);merlons(g,W-.9,D-.9,2.27,br);windows(g,W-.9,D-.9,1,1.35,1,.24,.4,st,true);
   for(const x of[-W/2+.85,W/2-.85]){tower(g,x,D/2-.85,.82,3,br,st);tower(g,x,-D/2+.85,.62,2.6,br,st,roof)}
   const z=D/2-.75;g.add(box(1.7,4.2,1.3,br,0,2.1,z),box(1.9,.18,1.5,st,0,4.2,z));merlons(g,1.9,1.5,4.29,br,0,z,.18);
   block(g,1.15,1,1.3,br,st,0,z,4.2);block(g,.72,.72,.9,st,br,0,z,5.5);dome(g,0,6.4,z,.36,roof,st);
   arch(g,0,0,z+.66,.72,.85,st);const c=cyl(.3,.3,.06,st,0,3.2,z+.67,20),h=box(.03,.22,.02,dark,0,3.28,z+.71),m=box(.16,.03,.02,dark,.06,3.2,z+.71);c.rotation.x=Math.PI/2;g.add(c,h,m)}
  // Palazzo Reale: the neoclassical palace closing Piazza del Duomo to the south
  {const {g,W,D}=place(36,46,43,48,'n'),ye=M(0xd9c9a2),st=M(0xece4d0);block(g,W,D-.1,2.9,ye,st);windows(g,W,D-.1,2,.95,1.1,.34,.55,st,false);
   columns(g,6,-1.6,1.6,D/2+.04,.35,2.3,.09,st);g.add(box(3.6,.18,.3,st,0,2.75,D/2));pediment(g,0,2.98,D/2,3.6,.62,st);for(const x of[-3.4,-2.4,2.4,3.4])statue(g,x,2.97,D/2-.2,1,st)}
  // Teatro alla Scala, on its piazza: the porch, the four columns above it and the pediment
  {const {g,W,D}=place(35,21,39,22,'s'),ye=M(0xe0d3ae),st=M(0xcabfa4);block(g,W,D-.1,2.6,ye,st);windows(g,W,D-.1,1,1.75,1,.3,.46,st,false);
   g.add(box(2.6,.95,.55,st,0,.47,D/2+.1));for(const x of[-.75,0,.75])arch(g,x,0,D/2+.38,.45,.45,ye);columns(g,6,-1.15,1.15,D/2+.14,1,1.3,.07,ye);for(let i=0;i<5;i++)arch(g,-.92+i*.46,1.05,D/2-.02,.24,.55,st);
   g.add(box(2.6,.2,.4,st,0,2.4,D/2+.05));pediment(g,0,2.68,D/2,2.6,.6,ye)}},
 rm(){ romaExtra();
  // the ground of the amphitheatre
  {const d=mesh(geo('arena',()=>new THREE.CircleGeometry(1,48)),M(0xb8a888),stato.C.colo[0],.004,stato.C.colo[1]);d.rotation.x=-Math.PI/2;d.scale.set(5.9,5,1);WORLD.add(d)}
  // Altare della Patria: steps, the long colonnade, the two quadrigae and the equestrian statue, facing Piazza Venezia
  const {g,W,D}=place(37,35,45,39,'n'),wh=M(0xf2eee4,.7),sh=M(0xd8d2c4,.7);
  for(let i=0;i<5;i++)g.add(box(W-i*.22,.22,D-i*.52,i%2?sh:wh,0,.11+i*.22,-i*.26));
  const b=-D/2+.55;g.add(box(W-.5,1.3,.9,wh,0,1.75,b),box(W-.3,.16,1.1,sh,0,2.46,b));
  g.add(box(W-1.8,2.3,.3,sh,0,3.65,b-.3));columns(g,14,-(W-1.9)/2,(W-1.9)/2,b+.28,2.54,1.95,.085,wh);g.add(box(W-1.6,.4,.85,wh,0,4.72,b));
  for(const x of[-W/2+.55,W/2-.55]){g.add(box(1,2.5,.9,wh,x,3.79,b),box(1.14,.16,1.04,sh,x,5.1,b));pediment(g,x,5.18,b+.4,1.05,.3,wh);
    for(const k of[-.24,0,.24]){const h=box(.11,.18,.36,bronze,x+k,5.62,b+.1),hd=box(.09,.2,.11,bronze,x+k,5.78,b+.3);g.add(h,hd)}statue(g,x,5.45,b-.2,1.6,bronze);for(const s of[-1,1]){const w=box(.34,.05,.14,bronze,x+s*.2,5.98,b-.2);w.rotation.z=s*.7;g.add(w)}}
  const z=.25;g.add(box(.9,1,.7,wh,0,1.6,z),box(.3,.34,.8,gold,0,2.5,z),box(.18,.4,.2,gold,0,2.75,z+.36));statue(g,0,2.62,z-.05,1.3,gold);for(const x of[-.11,.11])for(const k of[-.3,.28])g.add(box(.07,.34,.07,gold,x,2.2,z+k))},
 ve(){ // Santa Maria della Salute: white octagon with volutes and the great dome, facing the Canal Grande
  const {g,W,D}=place(23,41,25,43,'n'),wh=M(0xece8de,.75),sh=M(0xcfc9bc,.75),lead=std(0x9aa8b0,.45,.5);
  g.add(box(W,.3,D,sh,0,.15,0),cyl(1.45,1.5,2.5,wh,0,1.55,0,8),cyl(1.6,1.6,.16,sh,0,2.85,0,8),cyl(1.05,1.1,.95,wh,0,3.4,0,16),cyl(1.18,1.18,.12,sh,0,3.92,0,16));dome(g,0,3.96,0,1.08,lead,wh);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2,v=mesh(geo('vol',()=>new THREE.TorusGeometry(.2,.07,8,16)),wh,Math.sin(a)*1.3,3.12,Math.cos(a)*1.3);v.rotation.y=a+Math.PI/2;g.add(v)}
  const f=D/2-.02;arch(g,0,.3,f,.7,1.2,wh);columns(g,2,-.72,-.54,f+.06,.3,1.9,.07,wh);columns(g,2,.54,.72,f+.06,.3,1.9,.07,wh);g.add(box(1.7,.16,.24,sh,0,2.32,f));pediment(g,0,2.4,f,1.7,.5,wh);statue(g,0,2.92,f,1.2,wh);statue(g,0,5.55,0,1,gold)},
 na(){ // the body of San Francesco di Paola: the model is only the front and the domes, so from the lane behind it you saw them floating
  {const g=new THREE.Group(),st=M(0xdcd6c8),tr=M(0xf0ebde);WORLD.add(g);block(g,1.72,6,3.8,st,tr,5.86,31);windows(g,1.72,6,1,2.3,1,.4,.7,tr,true,5.86,31)}
  plebiscito();
  // dark round towers and the white marble arch between two of them
  {const {g,W,D}=place(33,12,36,14,'w'),tu=M(0x9a8a72),pip=M(0x57524c),wh=M(0xf0e8da,.7);
   block(g,W-.8,D-.8,2.5,tu,pip);merlons(g,W-.8,D-.8,2.57,tu);windows(g,W-.8,D-.8,1,1.6,1,.22,.34,pip,false);
   for(const [x,z]of[[-W/2+.55,D/2-.55],[W/2-.55,D/2-.55],[-W/2+.55,-D/2+.55],[W/2-.55,-D/2+.55]])tower(g,x,z,.55,3.5,pip,tu);
   const f=D/2-.36;g.add(box(.86,3.1,.16,wh,0,1.55,f));arch(g,0,0,f+.09,.46,.7,wh);arch(g,0,1.55,f+.09,.36,.42,wh);for(const y of[1.3,2.45,3.12])g.add(box(1,.1,.26,wh,0,y,f));pediment(g,0,3.18,f,.9,.34,wh)}
  // Palazzo Reale on Piazza del Plebiscito, with the eight kings in their niches
  {const {g,W,D}=place(23,26,29,36,'w'),red=M(0xa8503a),st=M(0xc9c0ac);block(g,W,D-.1,3.1,red,st);g.add(box(W+.03,.9,D-.07,st,0,.45,0));windows(g,W,D-.1,2,1.45,1,.34,.52,st,false);
   for(let i=0;i<8;i++){const x=-W/2+(i+.5)*W/8;arch(g,x,0,D/2-.02,.46,.55,st);statue(g,x,.08,D/2+.05,1.25,M(0xf2ece0,.6))}
   g.add(box(1.4,.5,.2,st,0,3.4,D/2-.15));const c=cyl(.19,.19,.05,M(0xffffff),0,3.42,D/2-.03,16);c.rotation.x=Math.PI/2;g.add(c)}
  // Teatro San Carlo: the arcaded base, the loggia and the statue on top
  {const {g,W,D}=place(23,24,28,25,'n'),cr=M(0xe2d8c0),st=M(0xb8ac94),red=M(0xa8503a);block(g,W,D-.1,2.9,cr,st);g.add(box(W+.03,1.05,D-.07,st,0,.52,0));
   for(let i=0;i<5;i++)arch(g,-1.8+i*.9,0,D/2-.02,.5,.6,cr);columns(g,12,-2.4,2.4,D/2+.07,1.12,1.3,.06,cr);for(let i=0;i<9;i++)g.add(box(.3,.7,.04,dark,-2.2+i*.55,1.65,D/2-.03));
   g.add(box(W,.2,.3,st,0,2.55,D/2));pediment(g,0,2.98,D/2-.1,3,.5,red);statue(g,0,3.45,D/2-.1,1.7,cr)}},
 pa(){ // the Cathedral: honey stone, battlements, the corner towers with pinnacles and the dome
  {const {g,W}=place(7,18,11,19,'s'),D=2,st=M(0xcfa66a),li=M(0xe4c690),gr=std(0x6a8a72,.5,.4);
   block(g,W-.2,D-.2,2.5,st,li);merlons(g,W-.2,D-.2,2.57,li,0,0,.14);windows(g,W-.2,D-.2,1,1.75,1,.24,.34,li,true);
   for(const x of[-W/2+.38,W/2-.38]){g.add(box(.66,4,.66,st,x,2,.5),box(.76,.12,.76,li,x,4,.5),cyl(0,.34,1.2,li,x,4.66,.5,4));for(const k of[-.28,.28])for(const j of[-.28,.28])g.add(cyl(0,.08,.5,li,x+k,4.3,.5+j,6))
     ;for(let r=0;r<3;r++)arch(g,x,1.7+r*.7,.84,.2,.28,li)}
   dome(g,0,2.57,-.2,.75,gr,li);for(const x of[-.55,0,.55])arch(g,x,0,D/2-.08,.34,x?.6:.85,li);pediment(g,0,2.62,D/2-.18,1.7,.55,st)}
  // Palazzo dei Normanni beside Porta Nuova
  {const {g,W,D}=place(3,26,6,29,'n'),st=M(0xc99a60),li=M(0xe2c48e);block(g,W-.1,D-.1,3,st,li);merlons(g,W-.1,D-.1,3.07,st,0,0,.18);windows(g,W-.1,D-.1,2,1.15,1,.26,.46,li,true);
   block(g,1.2,D-.2,3.9,st,li,-W/2+.65,0);merlons(g,1.2,D-.2,3.97,st,-W/2+.65,0,.16);arch(g,.3,0,D/2-.02,.7,.8,li);for(const x of[-.3,.9])g.add(cyl(.02,.02,.9,dark,x,3.5,D/2-.1,6),box(.4,.24,.02,M(x<0?0xc8102e:0xe8b81a),x+.2,3.8,D/2-.1))}},
 ca(){ // the Roman amphitheatre: stone tiers cut in the rock, stepping down to the sand
  {const {g,W,D}=place(3,5,11,12,'s',0xa88a5e),rock=M(0xb89a6c),st=M(0xd0b684),sand=M(0xd8bc80);
   g.add(mesh(geo('sand',()=>new THREE.CircleGeometry(1,32)),sand,0,.075,0));g.children[g.children.length-1].rotation.x=-Math.PI/2;g.children[g.children.length-1].scale.set(W*.2,D*.2,1);
   for(let k=0;k<6;k++){const rx=W*.2+k*W*.047,rz=D*.2+k*D*.047,n=34;for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI*2;if(Math.cos(a)>.97||Math.sin(a)>.985)continue;   // the two gates
       const x=Math.cos(a)*rx,z=Math.sin(a)*rz,h=.08+k*.085,len=Math.hypot(rx*Math.sin(a),rz*Math.cos(a))*Math.PI*2/n*1.12,m=box(len,h,W*.056,(i+k)%5?st:rock,x,h/2,z);m.rotation.y=Math.atan2(-rz*Math.cos(a),-rx*Math.sin(a));g.add(m)}}
   for(let i=0;i<14;i++){const a=i*2.4;g.add(mesh(sphG(.1+i%3*.05,7,5),rock,Math.cos(a)*W*.47,.1,Math.sin(a)*D*.46))}}
  // Palazzo Civico: white stone, two slender towers, on via Roma
  {const {g,W,D}=place(3,36,7,37,'s'),wh=M(0xece4d2),st=M(0xcfc2a4),gr=std(0x6f9a80,.5,.4);block(g,W,D-.1,2.8,wh,st);windows(g,W,D-.1,2,1.05,1,.3,.5,st,true);
   for(const x of[-W/2+.5,W/2-.5]){block(g,.8,.8,1.5,wh,st,x,D/2-.45,2.8);for(let i=0;i<4;i++){const a=i*Math.PI/2,o=box(.22,.4,.04,dark,x+Math.sin(a)*.4,3.7,D/2-.45+Math.cos(a)*.4);o.rotation.y=a;g.add(o)}dome(g,x,4.35,D/2-.45,.34,gr,wh)}
   for(const x of[-.8,0,.8])arch(g,x,0,D/2-.02,.46,.65,st);g.add(box(1.8,.4,.14,st,0,3,D/2-.12))}},
};
// ---- shared pieces
const water=()=>std(0x3aa8c8,.12,.2,{emissive:0x0a3a48,emissiveIntensity:.5});
const prop=(x,y)=>{const g=new THREE.Group();g.position.set(x,0,y);WORLD.add(g);return g};
function fountain(x,y,r,mat,mid){const g=prop(x,y);g.add(cyl(r,r*1.08,.3,mat,0,.15,0,18),cyl(r*.86,r*.86,.04,water(),0,.31,0,18));
  if(mid==='obelisk'){const rock=M(0xcfc4b0);for(let i=0;i<7;i++){const a=i*.9;g.add(mesh(sphG(.2+i%3*.05,8,6),rock,Math.cos(a)*r*.32,.42,Math.sin(a)*r*.32))}
    for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;statue(g,Math.cos(a)*r*.52,.45,Math.sin(a)*r*.52,1.5,mat)}g.add(cyl(.09,.15,2.3,M(0xc99a78),0,1.7,0,4),cyl(0,.12,.25,gold,0,2.98,0,4))}
  else if(mid==='column'){g.add(cyl(.07,.09,1.1,mat,0,.85,0,8));statue(g,0,1.4,0,1.2,mat)}
  else{g.add(cyl(.08,.12,.5,mat,0,.55,0,8),cyl(.32,.12,.14,mat,0,.86,0,14),cyl(.27,.27,.03,water(),0,.94,0,14));statue(g,0,.94,0,1.1,mat)}
  return g}
function obelisk(x,y,h,mat,ball=true){const g=prop(x,y);g.add(box(.8,.3,.8,M(0xd8d0c0),0,.15,0),box(.5,.5,.5,M(0xd8d0c0),0,.55,0),cyl(.1,.2,h,mat,0,.8+h/2,0,4),cyl(0,.14,.3,gold,0,.95+h,0,4));if(ball)g.add(mesh(sphG(.07,8,6),gold,0,1.14+h,0))}
// low stone parapets wherever a street meets the river or a canal
function embankments(mat,cap,rail){const MAP=stato.C.build(),op=c=>'.pq='.includes(c||'#'),a=[],b=[];
  for(let y=1;y<stato.MH-1;y++)for(let x=1;x<stato.MW-1;x++){if(MAP[y][x]!=='W')continue;for(const [dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!op(MAP[y+dy][x+dx]))continue;const cx=x+.5+dx*.46,cz=y+.5+dy*.46;a.push([cx,cz,dx?0:1]);}}
  if(rail){const iron=M(0x1a2620,.5);for(const [cx,cz,flat]of a){const g=prop(cx,cz);g.add(box(flat?1.04:.16,.07,flat?.16:1.04,cap,0,.035,0),box(flat?1.04:.03,.025,flat?.03:1.04,iron,0,.3,0));for(let i=0;i<4;i++)g.add(box(.028,.25,.028,iron,flat?-.39+i*.26:0,.185,flat?0:-.39+i*.26))}return}
  for(const [cx,cz,flat]of a){WORLD.add(box(flat?1.04:.14,.3,flat?.14:1.04,mat,cx,.15,cz),box(flat?1.04:.2,.05,flat?.2:1.04,cap,cx,.32,cz))}}
// river and canals: one moving sheet laid over the water cells
function riverSheet(col,skip){const MAP=stato.C.build(),pos=[],uv=[],idx=[];let n=0;
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){if(MAP[y][x]!=='W'||(skip&&skip(x,y)))continue;pos.push(x,.02,y+1,x+1,.02,y+1,x+1,.02,y,x,.02,y);uv.push(x/3,-(y+1)/3,(x+1)/3,-(y+1)/3,(x+1)/3,-y/3,x/3,-y/3);idx.push(n,n+1,n+2,n,n+2,n+3);n+=4}
  if(!n)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const t=T3(WATER).clone();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.needsUpdate=true;
  const m=new THREE.Mesh(g,new THREE.MeshPhongMaterial({map:t,color:col,specular:0xfff0d0,shininess:80,emissive:0x0a2a30,emissiveIntensity:.4}));m.receiveShadow=true;
  m.onBeforeRender=()=>{const k=performance.now()/1000;t.offset.set(k*.02,k*.035)};WORLD.add(m)}
function romaExtra(){riverSheet(0x8fd0c0,(x,y)=>x>=45&&y>=14&&y<=16);const tr=M(0xe8dcc0),wh=M(0xf0ece0,.7),brick=M(0xb06a48),dk=M(0x3a3026);
  embankments(M(0xa89878),tr);
  {const {g,W}=place(7,2,11,6,'s'),r=W/2-.15,st=M(0xb98a62);  // Castel Sant'Angelo: the square bastion, the round drum, the angel
   block(g,W-.1,W-.1,.9,st,tr);merlons(g,W-.1,W-.1,.97,st);g.add(cyl(r*.86,r*.92,2.1,st,0,1.95,0,28),cyl(r*.95,r*.95,.16,tr,0,3.05,0,28),cyl(r*.55,r*.55,.9,M(0xc99a70),0,3.55,0,20),cyl(r*.6,r*.6,.12,tr,0,4.05,0,20),box(.9,.7,.7,st,0,4.4,0));
   for(let i=0;i<18;i++){const a=i/18*Math.PI*2,w=box(.16,.3,.06,dark,Math.sin(a)*r*.89,2.2,Math.cos(a)*r*.89);w.rotation.y=a;g.add(w)}arch(g,0,0,W/2-.03,.7,.5,tr);
   statue(g,0,4.75,0,2.4,bronze);for(const s of[-1,1]){const w=box(.5,.08,.04,bronze,s*.26,5.55,0);w.rotation.z=s*.9;g.add(w)}}
  for(const x of[8.5,10.5,12.5,14.5,16.5])for(const z of[11.95,13.05]){const g=prop(x,z);g.add(box(.16,.5,.16,tr,0,.25,0));statue(g,0,.5,0,1.1,wh)}   // the angels of the bridge
  {const {g,W,D}=place(28,18,34,24,'n'),st=M(0xc8b090),gr=M(0x8a8078,.8);  // the Pantheon: portico, drum and the flat dome with its eye
   g.add(cyl(3.3,3.3,2.9,brick,0,1.45,-.3,36),cyl(3.42,3.42,.14,tr,0,2.9,-.3,36),cyl(3.0,3.1,.3,st,0,3.1,-.3,36),cyl(2.75,2.85,.25,st,0,3.35,-.3,36));
   const d=mesh(geo('pan',()=>new THREE.SphereGeometry(2.6,32,10,0,Math.PI*2,0,Math.PI/2)),gr,0,3.45,-.3);d.scale.y=.55;g.add(d,cyl(.45,.45,.06,dark,0,4.9,-.3,20));
   const f=D/2-.25;g.add(box(5,.2,1.4,st,0,.1,f-.55),box(4.6,2.6,.5,brick,0,1.3,f-1.25));arch(g,0,.2,f-.99,.9,1.2,st);
   columns(g,8,-2.2,2.2,f,.2,2.2,.15,st);columns(g,4,-1.55,1.55,f-.65,.2,2.2,.13,st);g.add(box(4.9,.46,1.4,tr,0,2.65,f-.55));pediment(g,0,2.88,f+.08,4.9,1.05,tr);
   const sg=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.3),new THREE.MeshBasicMaterial({map:LBL('M·AGRIPPA·L·F·COS·TERTIVM·FECIT',512,42,'#e8dcc0','#4a3a20',24)}));sg.position.set(0,2.65,f+.16);g.add(sg)}
  obelisk(31.5,15.5,1.6,M(0xc99a78));fountain(31.5,15.5,.75,tr,'bowl');
  // Piazza Navona: the Four Rivers with its obelisk, the Moor and Neptune; Sant'Agnese with dome and two bell towers
  fountain(22,22,1.05,wh,'obelisk');fountain(21.5,17.5,.52,wh,'column');fountain(21.5,26.5,.52,wh,'column');
  {const {g,W,D}=place(17,20,18,23,'e');block(g,W,D-.1,2.6,tr,wh);columns(g,6,-1.6,1.6,D/2,.0,2.2,.09,wh);arch(g,0,0,D/2+.02,.6,1,wh);pediment(g,0,2.68,D/2-.1,2,.55,wh);
   for(const x of[-W/2+.45,W/2-.45]){block(g,.8,.8,1.7,tr,wh,x,0,2.6);arch(g,x,3,.42,.28,.5,wh);dome(g,x,4.32,0,.38,std(0x6a8a8a,.5,.4),wh)}g.add(cyl(.95,1,.9,tr,0,3.1,-.2,16));dome(g,0,3.55,-.2,.95,std(0x6a8a8a,.5,.4),wh)}
  obelisk(37.5,2.5,2.6,M(0xc99a78));fountain(37.5,2.5,.85,tr,'bowl');
  // the Spanish Steps, Trinita dei Monti on top and the Barcaccia below
  {const {g,W,D}=place(45,2,51,6,'s');for(let i=0;i<14;i++){const h=(i+1)*.14,z=D/2-.1-i*.2,w=i<5?W-.5-i*.2:i<9?W-2.6+(i-5)*.3:W-1.4-(i-9)*.25;g.add(box(w,h,.21,i%2?tr:wh,0,h/2,z))}
   const z=-D/2+.95;block(g,W,1.8,1.96,tr,wh,0,z);for(const s of[-1,1])for(let r=0;r<2;r++)for(const u of[-.45,.3])g.add(box(.05,.46,.3,wh,s*W/2,.6+r*.8,z+u),box(.07,.4,.24,dark,s*W/2,.6+r*.8,z+u));
   for(let r=0;r<2;r++)for(let i=0;i<8;i++){const x=-W/2+.55+i*(W-1.1)/7;g.add(box(.36,.46,.05,wh,x,.6+r*.8,z-.9),box(.3,.4,.07,dark,x,.6+r*.8,z-.9))}block(g,3,1.2,2,wh,tr,0,z-.2,1.96);arch(g,0,1.96,z+.42,.6,.8,tr);
   for(const x of[-1.15,1.15]){block(g,.8,.8,3,wh,tr,x,z,1.96);arch(g,x,4.1,z+.42,.3,.45,tr);dome(g,x,4.96,z,.36,M(0x9a8a70),tr)}obelisk(48.5,6.6,1.2,M(0xc99a78),false)}
  {const g=prop(48.5,8.5),h=cyl(.42,.34,.24,tr,0,.2,0,16);h.scale.x=1.9;g.add(cyl(.75,.8,.1,water(),0,.05,0,18),h,cyl(.34,.34,.03,water(),0,.31,0,14),cyl(.05,.07,.4,tr,0,.45,0,8))}
  // Campo de' Fiori: Giordano Bruno and the market stalls
  {const g=prop(21.5,39.5);g.add(box(.8,.9,.8,M(0x8a7a6a),0,.45,0),box(.96,.12,.96,tr,0,.9,0));statue(g,0,.96,0,2.6,M(0x3a3830))}
  for(const [x,z,c]of[[19.4,38,0xc8302a],[23.6,38,0x2a7a3a],[19.6,40.8,0xe8b020],[23.4,40.9,0x2a5aa8]]){const g=prop(x,z);for(const a of[-.45,.45])for(const b of[-.3,.3])g.add(box(.05,1,.05,dk,a,.5,b));const t=box(1.2,.06,.85,M(c),0,1.04,0);t.rotation.x=.12;g.add(t,box(1,.34,.55,M(0x8a6a40),0,.2,0));
    for(let i=0;i<12;i++)g.add(mesh(sphG(.07,6,5),M([0xe83a2a,0xf0a020,0x4a9a30,0xf0d040][i%4]),-.4+(i%6)*.16,.42,-.12+(i>5?.22:0)))}
  // the ruins: the Forum and Largo Argentina
  {const st=M(0xd8cbb0);for(const [x,z,h]of[[31,35,0],[41,47,1.9],[42,47,1.9],[43,47,1.9],[44,47,1.9],[30.8,39.2,1.2],[32.2,39.2,1.2],[33.4,37,.7],[39,49,.8],[45.5,45,1.3]]){if(!h)continue;const g=prop(x,z);g.add(cyl(.13,.15,h,st,0,h/2,0,10),box(.38,.12,.38,st,0,h+.03,0),box(.4,.1,.4,st,0,.05,0))}
   const g=prop(42.5,47);g.add(box(3.5,.24,.42,st,0,2.12,0));pediment(g,0,2.22,0,3.5,.6,st)}
}
// the Duomo a little smaller, so that a street runs along each of its flanks (inside buildMilano3d: the player's collisions are read afterwards)
{const o=stato.buildMilano3d;stato.buildMilano3d=()=>{o();if(DUOMO)DUOMO.g.scale.setScalar(.78)}}
// where the road or the tram rails reach the edge of the town they go into an underpass, not into a house
function underpass(z0,z1,h,label,off=1.16){const st=M(0xb9b2a4),black=new THREE.MeshBasicMaterial({color:0x07060a}),w=z1-z0,zc=(z0+z1)/2;
  const plate=new THREE.MeshBasicMaterial({map:LBL(label,128,24,'#1a3a8a','#ffffff',16)});
  for(const [x,d]of[[off,1],[stato.MW-off,-1]]){const g=new THREE.Group();g.position.set(x,0,zc);g.rotation.y=d*Math.PI/2;WORLD.add(g);
    g.add(mesh(geo('up'+w+h,()=>new THREE.PlaneGeometry(w,h)),black,0,h/2,0),box(.22,h+.1,.2,st,-w/2-.11,(h+.1)/2,.08),box(.22,h+.1,.2,st,w/2+.11,(h+.1)/2,.08),box(w+.5,.46,.22,st,0,h+.23,.08),
      mesh(geo('upl'+w,()=>new THREE.PlaneGeometry(Math.min(w,1.9),.34)),plate,0,h+.23,.2))}}
// an arch you can walk under: two piers on 'Z' cells, the vault and the attic above
function gate(xa,xb,z,d,h,mat,trim,top){const g=prop((xa+xb)/2,z),w=xb-xa,sp=w-1;
  for(const s of[-1,1]){g.add(box(.98,h,d,mat,s*w/2,h/2,0),box(1.1,.12,d+.12,trim,s*w/2,.1,0),box(1.08,.1,d+.1,trim,s*w/2,h*.62,0));columns(g,2,s*w/2-.32,s*w/2+.32,d/2+.06,0,h*.95,.07,trim);columns(g,2,s*w/2-.32,s*w/2+.32,-d/2-.06,0,h*.95,.07,trim)}
  g.add(box(w+1,.5,d,mat,0,h+.25,0),box(w+1.14,.12,d+.14,trim,0,h+.52,0),box(w*.8,.55,d-.1,mat,0,h+.85,0),box(w*.84,.1,d,trim,0,h+1.16,0));
  const a=mesh(geo('gt'+sp,()=>new THREE.TorusGeometry(sp/2,.09,8,20,Math.PI)),trim,0,h-sp*.42,d/2);a.scale.y=.8;const b=a.clone();b.position.z=-d/2;g.add(a,b);
  if(top==='sestiga'){for(const x of[-.5,-.25,0,.25,.5])g.add(box(.12,.24,.34,bronze,x,h+1.38,.1),box(.08,.22,.1,bronze,x,h+1.55,.28));statue(g,0,h+1.3,-.15,2.2,bronze);for(const x of[-w*.36,w*.36])statue(g,x,h+1.22,0,1.6,bronze)}
  else pediment(g,0,h+1.2,0,w*.7,.45,mat)}
function lawn(x0,y0,x1,y1,skip){const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');q.fillStyle='#4f7a34';q.fillRect(0,0,128,128);for(let i=0;i<900;i++){q.fillStyle=['#5c8a3c','#44692c','#6a9444'][i%3];q.fillRect(Math.random()*128,Math.random()*128,2,3)}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;const mat=new THREE.MeshLambertMaterial({map:t});const MAP=stato.C.build();
  const pos=[],uv=[],idx=[];let n=0;for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){if(MAP[y][x]!=='q'||(skip&&skip(x,y)))continue;pos.push(x,.006,y+1,x+1,.006,y+1,x+1,.006,y,x,.006,y);uv.push(x/2,-(y+1)/2,(x+1)/2,-(y+1)/2,(x+1)/2,-y/2,x/2,-y/2);idx.push(n,n+1,n+2,n,n+2,n+3);n+=4}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,mat);m.receiveShadow=true;WORLD.add(m)}
function milanoExtra(){const wh=M(0xece6da,.75),st=M(0xcfc4ac),br=M(0x9a4a30),dk=M(0x3a3026),roof=M(0x8a4a34);
  riverSheet(0x5fb8b0);embankments(M(0x8f877a),wh,true);
  lawn(2,2,21,18,(x,y)=>(x>=6&&x<=8)||(y>=13&&y<=14));   // the lawns of the park, with its two avenues
  gate(5.5,9.5,4,1.9,2.4,wh,st,'sestiga');          // Arco della Pace
  gate(55.5,59.5,63,1.7,2.2,st,wh,'attic');         // Porta Romana
  // Porta Ticinese on the Darsena: a Ionic gateway across the way to the columns
  {const g=prop(21.5,59);for(const z of[-1.5,1.5]){g.add(box(.9,2.4,.9,wh,0,1.2,z));columns(g,2,-.3,.3,z+Math.sign(-z)*.5,0,2.2,.08,st)}g.add(box(1,.4,3.9,wh,0,2.6,0),box(1.14,.1,4,st,0,2.84,0));const p=prop(21.5,59);p.rotation.y=Math.PI/2;pediment(p,0,2.88,0,3.2,.6,wh)}
  // the sixteen columns of San Lorenzo, and the emperor in front of them
  {const marble=M(0xd8ceb8);for(let i=0;i<14;i++){const g=prop(23.5+i*.5,63.5);g.add(cyl(.09,.11,2.1,marble,0,1.15,0,10),box(.28,.1,.28,marble,0,.05,0),box(.3,.14,.3,marble,0,2.24,0))}const g=prop(26.5,63.5);g.add(box(7,.2,.34,marble,0,2.4,0));
   const e=prop(26.5,65.2);e.add(box(.5,.7,.5,st,0,.35,0));statue(e,0,.7,0,2,bronze)}
  // Sant'Ambrogio: the brick basilica, its arcaded front and the two uneven towers
  {const {g,W,D}=place(3,35,7,41,'s');block(g,W-.3,D-2.2,2.4,br,st,0,-1);pediment(g,0,2.45,-1+(D-2.2)/2,W-.3,1.2,br);for(let i=0;i<5;i++){arch(g,-1.6+i*.8,0,-1+(D-2.2)/2+.02,.46,.6,st);if(i<3)arch(g,-.8+i*.8,1.5,-1+(D-2.2)/2+.02,.4,.3,st)}
   for(const [x,h]of[[-W/2+.45,3.6],[W/2-.45,4.6]]){block(g,.8,.8,h,br,st,x,-1+(D-2.2)/2-.4);arch(g,x,h-.6,-1+(D-2.2)/2+.02,.28,.3,st);g.add(mesh(geo('pyr',()=>new THREE.ConeGeometry(.62,.55,4)),roof,x,h+.35,-1+(D-2.2)/2-.4))}
   for(const x of[-W/2+.25,W/2-.25])for(let i=0;i<3;i++){const z=D/2-.3-i*.75;g.add(box(.3,1.1,.3,br,x,.55,z),box(.42,.12,.8,st,x,1.2,z))}}
  // the park: trees, the pond's benches and lamps; boats and bar umbrellas along the canals
  {const tr=M(0x6a4a30),lf=[M(0x4a7a34),M(0x5c8a3c),M(0x3d6a2e)];let i=0;for(const [x,z]of[[3,7],[3,11],[3,16],[5.5,10],[6,17],[10,16.5],[11,4],[13,2.6],[17,3],[20,4],[19,8],[17,11],[20,13],[18,16.5],[15,12],[9,12],[16,6]]){const g=prop(x,z),k=1+(i%3)*.15;g.add(cyl(.1,.15,1.3*k,tr,0,.65*k,0,8),mesh(sphG(.7,9,7),lf[i%3],0,1.7*k,0),mesh(sphG(.45,8,6),lf[(i+1)%3],.35,2.2*k,.15));i++}}
  for(const [x,z,c]of[[11,57,0x8a3a2a],[16,59,0x2a5a7a],[2.5,59.5,0x6a5a3a],[13.7,65,0x7a2a4a]]){const g=prop(x,z);g.add(box(1.3,.22,.5,M(c),0,.1,0),box(1.15,.05,.36,M(0xc8a878),0,.23,0))}
  for(const [x,z,c]of[[2.5,55.8,0xc8302a],[6.5,55.8,0x2a7a5a],[2.5,62.6,0xe8a020],[7,62.6,0x8a2a6a],[11,64.5,0x2a5aa8]]){const g=prop(x,z);g.add(cyl(.025,.025,1.3,dk,0,.65,0,6),cyl(0,.6,.3,M(c),0,1.42,0,10),cyl(.25,.25,.04,wh,0,.55,0,12),cyl(.03,.03,.55,dk,0,.28,0,6))}
}
// Piazza del Plebiscito as everybody knows it, Gesu Nuovo and the Duomo
function plebiscito(){const wh=M(0xe8e2d4,.75),st=M(0xc8c0ae),lead=std(0x9aa4ac,.45,.5),pip=M(0x6a645c);
  const P=t=>[12-5*Math.cos(t),31.5+6.5*Math.sin(t)],P2=t=>[12-5.75*Math.cos(t),31.5+7.25*Math.sin(t)],N=13;
  {const MAP=stato.C.build(),slab=M(0x8f8a80);for(let y=23;y<=39;y++)for(let x=4;x<12;x++)if(MAP[y][x]==='Z')WORLD.add(box(1,.03,1,slab,x+.5,.015,y+.5))}
  for(const s of[-1,1])for(let i=0;i<=N;i++){const t=s*(.5+(Math.PI/2-.5)*i/N);
    for(const Q of[P,P2]){const [x,z]=Q(t),g=prop(x,z);g.add(cyl(.11,.14,2.3,wh,0,1.2,0,10),box(.34,.1,.34,st,0,.05,0),box(.34,.12,.34,st,0,2.4,0))}
    if(i<N){const t2=s*(.5+(Math.PI/2-.5)*(i+1)/N),a=P(t),b=P(t2),c=P2(t),d=P2(t2),x=(a[0]+b[0]+c[0]+d[0])/4,z=(a[1]+b[1]+c[1]+d[1])/4,len=Math.hypot(d[0]-c[0],d[1]-c[1])+.12,g=prop(x,z);g.rotation.y=-Math.atan2(d[1]-c[1],d[0]-c[0]);
      g.add(box(len,.34,1.05,wh,0,2.62,0),box(len,.1,1.2,st,0,2.84,0),box(len,.22,.12,wh,0,3.0,.5));statue(g,0,3.1,.5,.9,wh)}}
  for(const [z,flip]of[[28.5,0],[34.5,1]]){const g=prop(12.5,z);g.rotation.y=Math.PI/2;g.add(box(.9,1.1,1,M(0xd8d0c0),0,.55,0),box(1.04,.14,1.14,wh,0,1.14,0));
    g.add(box(.34,.36,.82,bronze,0,1.78,0),box(.2,.44,.22,bronze,0,2.1,.4),box(.16,.18,.34,bronze,0,2.34,.52));for(const x of[-.11,.11])for(const k of[-.3,.3])g.add(box(.08,.45,.08,bronze,x,1.42,k));if(flip)g.add(box(.08,.3,.08,bronze,.11,1.6,.5));statue(g,0,1.9,-.05,1.6,bronze)}
  // Gesu Nuovo: the front of dark diamond stones, and the spire of the Immacolata before it
  {const {g,W,D}=place(19,5,23,7,'n');block(g,W,D-.1,3.1,pip,st);const dia=geo('dia',()=>new THREE.ConeGeometry(.17,.14,4));
   for(let r=0;r<8;r++)for(let i=0;i<13;i++){const x=-W/2+.25+i*(W-.5)/12+(r%2)*.1,y=.55+r*.34;if(Math.abs(x)<.55&&y<1.6)continue;const m=mesh(dia,M(0x8a847a),x,y,D/2+.02);m.rotation.set(Math.PI/2,Math.PI/4,0,'YXZ');g.add(m)}
   arch(g,0,0,D/2+.02,.7,1,wh);pediment(g,0,3.18,D/2-.1,2.4,.6,pip)}
  {const g=prop(21.5,4.5);g.add(box(.7,.5,.7,wh,0,.25,0),cyl(.2,.34,1.2,wh,0,1.1,0,8),cyl(.1,.2,1,st,0,2.2,0,8),box(.5,.1,.5,wh,0,1.72,0));statue(g,0,2.7,0,1.3,gold)}
  // the Duomo: the white neo-gothic front with three portals and its pinnacles
  {const {g,W,D}=place(40,6,45,9,'n');block(g,W-.2,D-.2,2.9,wh,st);const f=D/2-.1;for(const [x,w,h]of[[-1.8,.7,1],[0,.95,1.3],[1.8,.7,1]]){arch(g,x,0,f+.02,w,h,st);pediment(g,x,h+w/2+.1,f+.05,w+.45,.75,wh)}
   pediment(g,0,2.98,f-.08,3,1.2,wh);for(const x of[-2.8,-1.1,1.1,2.8]){g.add(box(.3,4,.3,wh,x,2,f),cyl(0,.2,.8,st,x,4.4,f,6))}const c=cyl(.34,.34,.05,dark,0,2.5,f+.03,20);c.rotation.x=Math.PI/2;g.add(c)}
}
// Palermo: the Politeama with its quadriga, the red domes of San Cataldo, the Martorana, the ficus of Piazza Marina
function palermoExtra(){const st=M(0xd8b878),li=M(0xe8d0a0),red=std(0xb8382c,.6),br=M(0x6a5038),lf=M(0x2f5a2a);
  {const {g,W,D}=place(27,1,33,5,'s'),pom=M(0xb8503a);g.add(cyl(W*.42,W*.42,2.3,pom,0,1.15,-.7,28),cyl(W*.44,W*.44,.16,li,0,2.35,-.7,28));dome(g,0,2.4,-.7,W*.3,std(0x8a9a9a,.5,.4),li);
   columns(g,12,-W/2+.25,W/2-.25,D/2-.35,0,1.3,.08,li);g.add(box(W,.14,.6,li,0,1.4,D/2-.4));columns(g,12,-W/2+.25,W/2-.25,D/2-.6,1.46,1,.06,li);g.add(box(W,.14,.6,li,0,2.52,D/2-.6));
   block(g,2.2,.9,3.2,st,li,0,D/2-.75);arch(g,0,0,D/2-.28,1,1.5,li);for(const x of[-.42,-.14,.14,.42])g.add(box(.14,.26,.36,bronze,x,3.56,D/2-.65),box(.09,.24,.11,bronze,x,3.74,D/2-.47));statue(g,0,3.4,D/2-.85,2.2,bronze);for(const x of[-.9,.9])statue(g,x,3.28,D/2-.6,1.6,bronze)}
  {const {g,W,D}=place(28,36,30,37,'n');block(g,W-.1,D-.1,2.1,st,li);merlons(g,W-.1,D-.1,2.17,li,0,0,.13);for(const x of[-.85,0,.85]){g.add(cyl(.42,.42,.3,st,x,2.36,0,18));g.add(mesh(sphG(.42,16,10),red,x,2.55,0))}for(let i=0;i<3;i++)arch(g,-.8+i*.8,.7,D/2-.02,.28,.55,li)}
  {const {g,W,D}=place(32,36,34,37,'n');block(g,W-.1,D-.1,2.3,li,st);for(let i=0;i<4;i++)arch(g,-1+i*.66,0,D/2-.02,.36,.75,st);dome(g,.6,2.34,0,.5,red,st);
   for(let i=0;i<4;i++){block(g,.8-i*.05,.8-i*.05,1,st,li,-.95,0,i);arch(g,-.95,i+.25,.42-i*.025,.24,.4,li)}g.add(mesh(sphG(.34,12,8),red,-.95,4.15,0))}
  for(const z of[28.5,29.5]){const g=prop(45.5,z);g.add(cyl(.22,.34,1.5,br,0,.75,0,9));for(let i=0;i<9;i++){const a=i*.7;g.add(cyl(.025,.04,1.7,br,Math.cos(a)*.65,.85,Math.sin(a)*.4,5),mesh(sphG(.75,9,7),lf,Math.cos(a)*1.1,2.1+(i%3)*.25,Math.sin(a)*.8))}}
  for(const [x,z,c]of[[47,5,0x2a5aa8],[48.5,8,0xc8302a],[47.5,11,0xf0f0f0],[49,14,0x2a8a5a]]){const g=prop(x,z);g.add(box(1.3,.2,.46,M(c),0,.1,0),box(.04,1.5,.04,br,.1,.9,0),box(.6,.05,.32,M(0xf4f0e0),-.1,.3,0))}
}
// Cagliari: the cathedral and the sanctuary of Bonaria (the two Pisan towers are props of partB)
function cagliariExtra(){const wh=M(0xeae4d4,.75),st=M(0xd8c493),dk=M(0x6a5030);
  {const {g,W,D}=place(32,7,34,13,'w');block(g,W-.2,D-.3,2.8,wh,st);pediment(g,0,2.85,D/2-.2,W-.3,1,wh);for(const x of[-2,0,2])arch(g,x,0,D/2-.13,x?.6:.85,x?.9:1.2,st);for(let r=0;r<2;r++)for(let i=0;i<9;i++)arch(g,-2.4+i*.6,1.75+r*.5,D/2-.13,.24,.2,st);
   block(g,.9,.9,4.6,st,wh,W/2-.55,-D/2+.7);for(let i=0;i<3;i++)arch(g,W/2-.55,3.2+i*.45,-D/2+1.16,.24,.2,wh);dome(g,-.6,2.84,-.2,.7,std(0x7a8a80,.5,.4),wh)}
  {const {g,W,D}=place(43,31,46,33,'s');block(g,W-.5,D-.5,3,wh,st,0,-.2,.0);pediment(g,0,3.05,D/2-.5,W-.5,.9,wh);for(const x of[-1.1,0,1.1])arch(g,x,.5,D/2-.43,x?.55:.75,x?.8:1.1,st);const c=cyl(.3,.3,.05,dark,0,2.5,D/2-.43,20);c.rotation.x=Math.PI/2;g.add(c);dome(g,0,3.1,-.6,.8,std(0x8a9a92,.5,.4),wh);
   for(let i=0;i<4;i++)g.add(box(W-.3-i*.2,.12,.22,wh,0,.06+i*.12,D/2-.02-i*.11))}
}
{const pa=MON.pa;MON.pa=()=>{pa();palermoExtra()};const ca=MON.ca;MON.ca=()=>{ca();cagliariExtra()}}
{const mi=MON.mi;MON.mi=()=>{mi();milanoExtra();underpass(50,53,2.3,'SOTTOPASSO',1.34)};MON.bo=()=>underpass(28.75,30.25,2.3,'TRAM')}
// hundreds of little pieces would be hundreds of draw calls: weld what shares a material, one mesh per 16x16 tile
function weldMonuments(made){const bins=new Map(),v=new THREE.Vector3();WORLD.updateMatrixWorld(true);
  for(const root of made)root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||o.material.map||o.material.transparent||o.children.length)return;
    const m=o.material;v.setFromMatrixPosition(o.matrixWorld);
    const k=[m.type,m.color.getHex(),m.roughness,m.metalness,m.emissive?m.emissive.getHex():0,m.side,m.vertexColors,o.castShadow,o.receiveShadow,v.x>>4,v.z>>4].join();
    (bins.get(k)||bins.set(k,[]).get(k)).push(o)});
  for(const list of bins.values()){if(list.length<2)continue;
    const gs=list.map(o=>{const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();return g.applyMatrix4(o.matrixWorld)}),n=gs.reduce((a,g)=>a+g.attributes.position.count,0),out=new THREE.BufferGeometry();
    for(const [name,size]of[['position',3],['normal',3],['uv',2],...(list[0].material.vertexColors?[['color',3]]:[])]){const arr=new Float32Array(n*size);let at=0;
      for(const g of gs){if(g.attributes[name])arr.set(g.attributes[name].array,at);at+=g.attributes.position.count*size}out.setAttribute(name,new THREE.BufferAttribute(arr,size))}
    const w=new THREE.Mesh(out,list[0].material);w.castShadow=list[0].castShadow;w.receiveShadow=list[0].receiveShadow;WORLD.add(w);for(const o of list)o.removeFromParent();gs.forEach(g=>g.dispose())}}
{const bw=stato.buildWorld;stato.buildWorld=function(){bw();if(MON[stato.C.id]){const had=new Set(WORLD.children);MON[stato.C.id]();weldMonuments(WORLD.children.filter(o=>!had.has(o)))}}}
}
}

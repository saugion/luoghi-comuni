// ================= a different game every time: foes, pickups and treasures drawn again over the free street cells =================
const FREEC={};
// cells whose middle the player can really stand on, measured on the finished city (walls, columns, stalls, holes)
function freeCells(){if(FREEC[C.id])return FREEC[C.id];const S=4,W=MW*S,H=MH*S,seen=new Uint8Array(W*H),q=[],ok=(i,j)=>{const x=(i+.5)/S,y=(j+.5)/S;return!blocked(x,y,.22,false,x,y)&&hits(x,y)===0};
  let s=null,bd=1e9;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const d=Math.hypot((i+.5)/S-C.start.x,(j+.5)/S-C.start.y);if(d<bd&&d<1.5&&ok(i,j)){bd=d;s=j*W+i}}
  if(s===null)return C.cells;q.push(s);seen[s]=1;for(let k=0;k<q.length;k++){const i=q[k]%W,j=q[k]/W|0;for(const [a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(j+b)*W+i+a;if(i+a>=0&&j+b>=0&&i+a<W&&j+b<H&&!seen[n]&&ok(i+a,j+b)){seen[n]=1;q.push(n)}}}
  const road=y=>C.laneMid?Math.abs(y+.5-C.laneMid)<2.5:C.tramRow||C.hazard==='tram'?Math.abs(y-(C.tramRow||TR))<2:false,holes=C.buche||[];
  return FREEC[C.id]=C.cells.filter(([x,y])=>map[y][x]!=='B'&&!road(y)&&hits(x+.5,y+.5,.24)===0&&seen[(y*S+S/2)*W+x*S+S/2]&&!holes.some(h=>Math.hypot(h[0]-x-.5,h[1]-y-.5)<.9)&&Math.hypot(x+.5-C.exit.x,y+.5-C.exit.y)>2)}
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// n random cells, as far apart as they fit: start with a wide gap and narrow it until everybody has a place
function scatter(n,used,fromStart,gap){const L=mix(FREEC[C.id].filter(([x,y])=>!used.has(y*MW+x)&&Math.hypot(x+.5-C.start.x,y+.5-C.start.y)>fromStart)),out=[];
  for(let D=gap;out.length<n&&D>.9;D*=.9)for(const c of L){if(out.length>=n)break;if(out.every(o=>Math.hypot(o[0]-c[0],o[1]-c[1])>=D))out.push(c)}
  for(const [x,y]of out)for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)used.add((y+b)*MW+x+a);return mix(out)}
function shuffleCity(){if(!C.cells||HITC!==C.id||!freeCells().length||!FREEC[C.id])return;const used=new Set(),R=Math.hypot(MW,MH);
  const q=scatter(C.col.pts.length,used,9,R*.42);if(q.length===C.col.pts.length)C.col.pts=q;
  // ammunition and food are each spread on their own, whatever the kind of food
  const ks=C.pick.map(p=>p[0]),pk=[];for(const g of[ks.filter(k=>k==='a'),mix(ks.filter(k=>k!=='a'))])scatter(g.length,used,3,R*.4).forEach(([x,y],i)=>pk.push([g[i],x,y]));if(pk.length===ks.length)C.pick=pk;
  const fk=C.foes.map(f=>f[0]),fo=[];
  // in Rome about half of the boars wait next to a bin, never the same ones
  if(C.bins&&C.hideIn){const n=Math.min(5,fk.filter(k=>k===C.hideIn).length);for(const [bx,by]of mix(C.bins.filter(b=>Math.hypot(b[0]-C.start.x,b[1]-C.start.y)>11))){if(fo.length>=n)break;const c=FREEC[C.id].filter(([x,y])=>!used.has(y*MW+x)&&Math.hypot(x+.5-bx,y+.5-by)<1.6)[0];if(!c)continue;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)used.add((c[1]+b)*MW+c[0]+a);fo.push([C.hideIn,...c]);fk.splice(fk.indexOf(C.hideIn),1)}}
  const pos=scatter(fk.length,used,11,R*.3);if(pos.length===fk.length)C.foes=fo.concat(mix(fk).map((k,i)=>[k,...pos[i]]))}
let FRESH=false;{const st=start;start=function(id){FRESH=true;try{st(id)}finally{FRESH=false}}}
{const ng=newGame;newGame=function(){if(FRESH&&RND){if(HITC!==C.id)ng();shuffleCity()}ng();   // the menu keeps the city as it is
  for(const f of foes)if(f.path){const R=f.path,u=Math.random(),x=R[0]+(R[2]-R[0])*u,y=R[1]+(R[3]-R[1])*u;if(Math.hypot(x-P.x,y-P.y)>9){f.mu=u;f.x=x;f.y=y}f.mdir=Math.random()<.5?1:-1}}}

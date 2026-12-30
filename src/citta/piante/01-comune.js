import {hsh} from '../../motore/03b-carica-mappa.js';
import {stato} from '../../stato.js';
import {rnd} from '../../motore/01-opzioni.js';
import {blank} from '../bologna-napoli/01-dati.js';

// ================= v21: town plans after the real street maps, bigger cities =================
// All plans are north-up (Roma and Palermo are turned so that the Fori and the Cassaro run west-east).
export const OPEN=c=>c==='.'||c==='p'||c==='q'||c==='='||c==='B';

// one colour for each building, three cells wide, so that neighbours read as different houses
export function isolati(m,muri){for(let y=0;y<m.length;y++)for(let x=0;x<m[y].length;x++)if(muri.includes(m[y][x]))m[y][x]=muri[(hsh(x/3|0,y/3|0)>>>5)%muri.length];return m}

export function pen(){const m=blank(),set=(x,y,c)=>{if(x>=0&&y>=0&&x<stato.MW&&y<stato.MH)m[y][x]=c},rect=(x0,y0,x1,y1,c='.')=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)set(x,y,c)};
  const along=(pts,r,fn)=>{for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)for(let i=0;i+1<pts.length;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],vx=bx-ax,vy=by-ay,u=Math.max(0,Math.min(1,((x-ax)*vx+(y-ay)*vy)/(vx*vx+vy*vy||1)));
      if(Math.hypot(x-ax-vx*u,y-ay-vy*u)<=r){fn(x,y);break}}};
  const street=(pts,w=1,c='.')=>along(pts,Math.max((w-1)/2+.25,.72),(x,y)=>set(x,y,c));
  // a porticoed street: the covered band only takes walls, never an open street that is already there
  const portico=(pts,w=2)=>{along(pts,(w-1)/2+1.3,(x,y)=>{if(x>0&&y>0&&x<stato.MW-1&&y<stato.MH-1&&m[y][x]==='#')m[y][x]='p'});street(pts,w)};
  return{m,set,rect,street,portico}}

export const skin=(m,sd,a,b,c,d,t1=.3,t2=.55,t3=.8)=>{stato.seed=sd;for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if(m[y][x]==='#'){const r=rnd();m[y][x]=r<t1?a:r<t2?b:r<t3?c:d}return m};

// cells the player can actually walk to
function reachable(m,sx,sy){const seen=new Set([(sy|0)*stato.MW+(sx|0)]),q=[[sx|0,sy|0]];for(let i=0;i<q.length;i++){const [x,y]=q[i];for(const [dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,k=ny*stato.MW+nx;if(nx<0||ny<0||nx>=stato.MW||ny>=stato.MH||seen.has(k)||!OPEN(m[ny][nx]))continue;seen.add(k);q.push([nx,ny])}}return q}

const nearest=(cells,x,y,used)=>{let best=null,bd=1e9;for(const [cx,cy]of cells){if(used&&used.has(cy*stato.MW+cx))continue;const d=(cx-x)**2+(cy-y)**2;if(d<bd){bd=d;best=[cx,cy]}}if(used)used.add(best[1]*stato.MW+best[0]);return best};

// n cells as far from each other (and from what is already there) as the streets allow
function spread(cells,n,near,ok){const out=[],pool=cells.filter(c=>!ok||ok(c)),d=pool.map(([x,y])=>Math.min(1e9,...near.map(([a,b])=>(x-a)**2+(y-b)**2)));
  for(let k=0;k<n&&pool.length;k++){let bi=0,bv=-1;for(let i=0;i<pool.length;i++){const v=d[i]*(.6+.4*rnd());if(v>bv){bv=v;bi=i}}const [x,y]=pool[bi];out.push([x,y]);for(let i=0;i<pool.length;i++)d[i]=Math.min(d[i],(pool[i][0]-x)**2+(pool[i][1]-y)**2)}return out}

export function setDims(c){stato.MW=c.w;stato.MH=c.h;stato.TR=c.tr||14}

// populate a city from its plan: foes and pickups spread over the streets, named things snapped to real street cells
export function furnish(c,o){Object.assign(c,o.props);setDims(c);stato.C=c;const m=c.build(),cells=reachable(m,c.start.x,c.start.y),used=new Set([(c.start.y|0)*stato.MW+(c.start.x|0)]);
  c.col.pts=o.coll.map(([x,y])=>nearest(cells,x,y,used));
  const solid=(o.props_||[]).map(([k,x,y,r,hs,ws,z])=>{const [a,b]=nearest(cells,Math.floor(x),Math.floor(y),used);return[k,a+x%1,b+y%1,r,hs,ws,z||0]});
  stato.seed=o.seed;const kinds=[];for(const [k,n]of o.foes)for(let i=0;i<n;i++)kinds.push(k);
  for(let i=kinds.length-1;i>0;i--){const j=rnd()*(i+1)|0;[kinds[i],kinds[j]]=[kinds[j],kinds[i]]}
  const road=y=>c.laneMid?Math.abs(y+.5-c.laneMid)<2.5:c.hazard==='tram'&&Math.abs(y-stato.TR)<2;
  const far=([x,y])=>Math.hypot(x+.5-c.start.x,y+.5-c.start.y)>11&&!used.has(y*stato.MW+x)&&!road(y);
  const fc=spread(cells,kinds.length,[[c.start.x|0,c.start.y|0]],far);c.foes=fc.map(([x,y],i)=>[kinds[i],x,y]);for(const [x,y]of fc)used.add(y*stato.MW+x);
  const pk=[];for(const [k,n]of o.pick){const pc=spread(cells,n,c.col.pts.concat(pk.map(p=>[p[1],p[2]]),[[c.start.x|0,c.start.y|0]]),([x,y])=>!used.has(y*stato.MW+x));for(const [x,y]of pc){pk.push([k,x,y]);used.add(y*stato.MW+x)}}c.pick=pk;
  // street lamps hug a wall, so even a one-cell alley stays passable
  const sides=[];for(const [x,y]of cells){if(used.has(y*stato.MW+x)||m[y][x]==='B'||Math.hypot(x+.5-c.exit.x,y+.5-c.exit.y)<3||(c.tramRow||c.hazard==='tram')&&Math.abs(y-(c.tramRow||stato.TR))<2)continue;for(const [dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(m[y+dy]||[])[x+dx];if(n&&!OPEN(n)&&n!=='W'){sides.push([x,y,dx,dy]);break}}}
  const lamps=spread(sides.map(s=>[s[0],s[1]]),o.lamps||22,[],null).map(([x,y])=>{const s=sides.find(q=>q[0]===x&&q[1]===y);return[x+.5+s[2]*.37,y+.5+s[3]*.37]})
    .filter(([x,y])=>!o.sgombro?.(x,y));       // where a city keeps a view clear of lamps
  c.lampAt=lamps;c.solid=solid;c.cells=cells;
  c.obs=ob=>{for(const [x,y]of lamps)ob(c.lamp||'L',x,y,.12,1.8,.45);for(const s of solid){ob(...s)}if(o.obs)o.obs(ob)};
  c.T=null}

export const miniDoor=(mg,s,c)=>{mg.fillStyle=stato.doorOpen?'#2fd27a':'#a06a2a';mg.fillRect((c.exit.x|0)*s-1,(c.exit.y|0)*s-1,s+3,s+3)};

export const miniCars=(mg,s)=>{mg.fillStyle='#ffffff';for(const c of stato.CARS)if(c.on)mg.fillRect(c.x*s-2,c.y*s-1,4,2)};

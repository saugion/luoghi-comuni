import {stato} from '../stato.js';
import {P, foes} from './04-stato-audio-input.js';
import {blocked} from './05-logica.js';
import {RND} from './06-render-base.js';
import {HITC, hits} from './12-collisioni.js';
import {LV} from './16-difficolta.js';

// ================= a different game every time: foes, pickups and treasures drawn again over the free street cells =================
export const FREEC={};

// cells whose middle the player can really stand on, measured on the finished city (walls, columns, stalls, holes)
function freeCells(){if(FREEC[stato.C.id])return FREEC[stato.C.id];const S=4,W=stato.MW*S,H=stato.MH*S,seen=new Uint8Array(W*H),q=[],ok=(i,j)=>{const x=(i+.5)/S,y=(j+.5)/S;return!blocked(x,y,.22,false,x,y)&&hits(x,y)===0};
  let s=null,bd=1e9;for(let j=0;j<H;j++)for(let i=0;i<W;i++){const d=Math.hypot((i+.5)/S-stato.C.start.x,(j+.5)/S-stato.C.start.y);if(d<bd&&d<1.5&&ok(i,j)){bd=d;s=j*W+i}}
  if(s===null)return stato.C.cells;q.push(s);seen[s]=1;for(let k=0;k<q.length;k++){const i=q[k]%W,j=q[k]/W|0;for(const [a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=(j+b)*W+i+a;if(i+a>=0&&j+b>=0&&i+a<W&&j+b<H&&!seen[n]&&ok(i+a,j+b)){seen[n]=1;q.push(n)}}}
  const road=y=>stato.C.laneMid?Math.abs(y+.5-stato.C.laneMid)<2.5:stato.C.tramRow||stato.C.hazard==='tram'?Math.abs(y-(stato.C.tramRow||stato.TR))<2:false,holes=stato.C.buche||[];
  return FREEC[stato.C.id]=stato.C.cells.filter(([x,y])=>stato.map[y][x]!=='B'&&!road(y)&&hits(x+.5,y+.5,.24)===0&&seen[(y*S+S/2)*W+x*S+S/2]&&!holes.some(h=>Math.hypot(h[0]-x-.5,h[1]-y-.5)<.9)&&Math.hypot(x+.5-stato.C.exit.x,y+.5-stato.C.exit.y)>2)}

const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

// n random cells, as far apart as they fit: start with a wide gap and narrow it until everybody has a place
function scatter(n,used,fromStart,gap,dentro){const L=mix(FREEC[stato.C.id].filter(([x,y])=>(!dentro||x>=dentro[0]&&x<=dentro[2]&&y>=dentro[1]&&y<=dentro[3])&&!used.has(y*stato.MW+x)&&Math.hypot(x+.5-stato.C.start.x,y+.5-stato.C.start.y)>fromStart)),out=[];
  for(let D=gap;out.length<n&&D>.9;D*=.9)for(const c of L){if(out.length>=n)break;if(out.every(o=>Math.hypot(o[0]-c[0],o[1]-c[1])>=D))out.push(c)}
  for(const [x,y]of out)for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)used.add((y+b)*stato.MW+x+a);return mix(out)}

// health pickups by size of the city: the full-health ones stay as they are, the ordinary ones make up the number
const HEALTH=['h','r','e','f','s','pl','vt','bc','sp'],FULL={fi:'r',ba:'r',ge:'r',cb:'r',bz:'r',tr:'r',pg:'r',ur:'r',tp:'r',mt:'r',ao:'r',aq:'r',to:'bc'};
function sized(ks){if(!LV.ogni)return ks;const full=FULL[stato.C.id]||'sp',plain=mix(ks.filter(k=>HEALTH.includes(k)&&k!==full));if(!plain.length)return ks;
  const rest=ks.filter(k=>!plain.includes(k)),n=Math.max(10,Math.round(FREEC[stato.C.id].length/LV.ogni))-rest.filter(k=>k===full).length;
  return rest.concat(Array.from({length:Math.max(1,n)},(_,i)=>plain[i%plain.length]))}

function shuffleCity(){if(!stato.C.cells||HITC!==stato.C.id||!freeCells().length||!FREEC[stato.C.id])return;const used=new Set(),R=Math.hypot(stato.MW,stato.MH);
  const q=scatter(stato.C.col.pts.length,used,9,R*.42);if(q.length===stato.C.col.pts.length)stato.C.col.pts=q;
  // ammunition and food are each spread on their own, whatever the kind of food
  const ks=sized(stato.C.pick.map(p=>p[0])),pk=[];for(const g of[ks.filter(k=>k==='a'),mix(ks.filter(k=>k!=='a'))])scatter(g.length,used,3,R*.4).forEach(([x,y],i)=>pk.push([g[i],x,y]));if(pk.length===ks.length)stato.C.pick=pk;
  const fk=stato.C.foes.map(f=>f[0]),fo=[];
  // in Rome about half of the boars wait next to a bin, never the same ones
  if(stato.C.bins&&stato.C.hideIn){const n=Math.min(5,fk.filter(k=>k===stato.C.hideIn).length);for(const [bx,by]of mix(stato.C.bins.filter(b=>Math.hypot(b[0]-stato.C.start.x,b[1]-stato.C.start.y)>11))){if(fo.length>=n)break;const c=FREEC[stato.C.id].filter(([x,y])=>!used.has(y*stato.MW+x)&&Math.hypot(x+.5-bx,y+.5-by)<1.6)[0];if(!c)continue;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++)used.add((c[1]+b)*stato.MW+c[0]+a);fo.push([stato.C.hideIn,...c]);fk.splice(fk.indexOf(stato.C.hideIn),1)}}
  const pos=scatter(fk.length,used,11,R*.3);if(pos.length===fk.length)stato.C.foes=fo.concat(mix(fk).map((k,i)=>[k,...pos[i]]));
  // some kinds never leave their own corner of town (the satanists, round Piazza Statuto)
  for(const [k,zona]of Object.entries(stato.C.recinti||{})){const loro=stato.C.foes.filter(f=>f[0]===k);scatter(loro.length,used,3,3,zona).forEach((c,i)=>{loro[i][1]=c[0];loro[i][2]=c[1]})}}

let FRESH=false;

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.shuffleCity=shuffleCity;
}

// run once, in the order listed in main.js
export function avvia(){
{const st=stato.start;stato.start=function(id){FRESH=true;try{st(id)}finally{FRESH=false}}}
{const ng=stato.newGame;stato.newGame=function(){if(FRESH&&RND){if(HITC!==stato.C.id)ng();stato.shuffleCity()}ng();   // the menu keeps the city as it is
  for(const f of foes)if(f.path){const R=f.path,u=Math.random(),x=R[0]+(R[2]-R[0])*u,y=R[1]+(R[3]-R[1])*u;if(Math.hypot(x-P.x,y-P.y)>9){f.mu=u;f.x=x;f.y=y}f.mdir=Math.random()<.5?1:-1}}}
}

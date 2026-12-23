// ================= three difficulty levels =================
// foes/hp/am multiply how many enemies, health pickups and ammo pickups are on the streets; dmg is how hard you get hit
const LIV={facile:{n:'Facile',foes:.6,hp:1.4,am:1,dmg:.4,ammo:120,easy:true,d:'Pochi nemici, fanno poco male, tanta salute in giro.'},
  medio:{n:'Medio',foes:1.15,hp:1,am:1,dmg:.6,ammo:120,easy:true,d:'Una bella schiera di nemici, colpi in abbondanza.'},
  difficile:{n:'Difficile',foes:1.4,hp:.9,am:1.3,dmg:.85,ammo:150,easy:false,d:'Più nemici e più svelti, ancora più colpi.'}};
if(!LIV[OPT.lvl])OPT.lvl=OPT.easy===false?'difficile':'medio';
let LV=LIV[OPT.lvl];   // the level of the game being played: a change in the pause menu counts from the next one
for(const c of Object.values(CITIES))if(c.foes&&c.pick){c.foes0=c.foes.slice();c.pick0=c.pick.slice()}
function scaled(base,k){const by={},out=[];for(const e of base)(by[e[0]]||(by[e[0]]=[])).push(e);for(const g of Object.values(by)){const n=Math.max(1,Math.round(g.length*k(g[0][0])));for(let i=0;i<n;i++)out.push(g[i%g.length].slice())}return out}
{const ng=newGame;newGame=function(){LV=LIV[OPT.lvl];OPT.easy=LV.easy;
  if(C.foes0){C.foes=scaled(C.foes0,()=>LV.foes);C.pick=scaled(C.pick0,k=>k==='a'?LV.am:LV.hp)}
  ng();P.ammo=LV.ammo;P.jamT=0;P.anchor=null;updHud()}}
function renderLiv(){for(const el of document.querySelectorAll('[data-liv]')){el.innerHTML=`<b>Livello</b><div>${Object.entries(LIV).map(([k,l])=>`<button type="button" data-l="${k}" aria-pressed="${OPT.lvl===k}">${l.n}</button>`).join('')}</div><small>${LIV[OPT.lvl].d}${el.dataset.liv==='pause'?' Vale da quando ricominci.':''}</small>`}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;OPT.lvl=b.dataset.l;try{localStorage.setItem('portici2026-opt',JSON.stringify(OPT))}catch(_){}renderLiv()});
{const css=document.createElement('style');css.textContent=`.liv{margin:12px auto;max-width:520px;text-align:center;font-family:Rubik,system-ui,sans-serif;color:#fff}
.liv>b{display:block;font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#ffd23a;margin-bottom:6px}
.liv>div{display:flex;gap:8px}.liv button{flex:1;min-height:48px;margin:0;padding:8px 4px;border-radius:12px;border:2px solid #e8a83a;background:#0000004d;color:#fff;font:800 17px Rubik,system-ui,sans-serif;cursor:pointer}
.liv button[aria-pressed=true]{background:#ffd23a;border-color:#ffd23a;color:#2a1020}.liv small{display:block;margin-top:6px;font-size:13px;line-height:1.35}`;document.head.appendChild(css);renderLiv()}
// ================= extras and street enemies are solid: nobody gets walked through =================
const ER=.46;
function bodies(){const L=NPCS.filter(n=>!(n.run>0));if(C.id==='ve')L.push(...VTOUR.filter(t=>!(t.run>0)));for(const f of foes)if(!(f.ghost>0)&&!f.dead&&!f.hid&&f.z<.6&&ground(f.k)&&BEH[f.k]!=='v')L.push(f);return L}
const standable=(x,y)=>veWalk(x,y)&&hits(x,y,.1)===0;
{const tm=tryMove;tryMove=function(o,dx,dy,r,fly){if(o!==P||state!=='play')return tm(o,dx,dy,r,fly);
  const L=bodies(),hit=(x,y)=>L.find(e=>{const d=Math.hypot(e.x-x,e.y-y);return d<ER&&d<Math.hypot(e.x-P.x,e.y-P.y)-1e-6});
  let moved=false;const go=(mx,my)=>{const e=hit(P.x+mx,P.y+my);if(!e){if(tm(P,mx,my,r,fly))moved=true;return}
    P.jamT=.35;   // somebody is in the way: see the update below
    // a tourist or the guide gives way a little when pushed, so a crowd can never wall you into a calle
    if(e.grp&&standable(e.x+mx*.6,e.y+my*.6)){e.x+=mx*.6;e.y+=my*.6}};
  if(dx)go(dx,0);if(dy)go(0,dy);
  if(!moved){const l=Math.hypot(dx,dy);if(l>1e-5)for(const s of[1.2,-1.2]){const c=Math.cos(s),q=Math.sin(s),ax=(dx*c-dy*q)*.7,ay=(dx*q+dy*c)*.7;go(ax,0);go(0,ay);if(moved)break}}
  return moved}}
// ...and they do not walk into you either: who is strolling turns round, a tourist steps aside
// ---- nobody can pen you in: a shot, or a long push against somebody, sends the extras running (passable while they run)
const extras=()=>C.id==='ve'?NPCS.concat(VTOUR):NPCS.slice(),shepherd=e=>C.id==='ca'&&!e.grp;
const RUNTXT={ve:e=>e.grp?'I turisti scappano: «Run! Run!»':'La maschera se la svigna',mi:()=>'La modella scappa sui tacchi',ca:()=>'Il pastore si scansa brontolando'};
function scare(e){const g=e.grp?VTOUR.filter(t=>t.grp===e.grp):[e];if(!(e.run>0)){say((RUNTXT[C.id]||(()=>'Via di corsa!'))(e),1.6);snd(900,.18,'sawtooth',.05,500)}for(const t of g){t.run=3;if(t.x0!==undefined)t.pause=0}}
function runOff(e,x,y,u,dt){const v=2.6*dt,a=Math.atan2(y-P.y,x-P.x);
  if(e.x0!==undefined){const rx=e.x1-e.x0,ry=e.y1-e.y0,L=Math.hypot(rx,ry)||1;e.dir=rx*(x-P.x)+ry*(y-P.y)>=0?1:-1;e.u=Math.max(0,Math.min(1,u+e.dir*v/L));e.x=e.x0+rx*e.u;e.y=e.y0+ry*e.u;return}
  e.x=x;e.y=y;for(const o of[0,.7,-.7,1.4,-1.4,2.3,-2.3,3.14]){const nx=x+Math.cos(a+o)*v,ny=y+Math.sin(a+o)*v;if(standable(nx,ny)){e.x=nx;e.y=ny;e.h=a+o;e.mv=1;break}}}
{const up=update;update=function(dt){const was=[...new Set(bodies().concat(extras()))].map(e=>[e,e.x,e.y,e.u]);up(dt);if(state!=='play')return;
  // shots make the extras run (the shepherd only shouts)
  for(const s of shots)for(const e of extras()){if(s.dead||shepherd(e)||s.z>1.2)continue;const ax=s.x-s.vx*dt,ay=s.y-s.vy*dt,dx=s.x-ax,dy=s.y-ay,k=Math.max(0,Math.min(1,((e.x-ax)*dx+(e.y-ay)*dy)/(dx*dx+dy*dy||1)));
    if(Math.hypot(ax+dx*k-e.x,ay+dy*k-e.y)<.3){s.dead=true;scare(e)}}
  shots=shots.filter(s=>!s.dead);
  // pushing for most of a second without getting anywhere: whoever is around clears off
  if(P.jamT>0){P.jamT-=dt;if(!P.anchor||Math.hypot(P.x-P.anchor[0],P.y-P.anchor[1])>.45){P.anchor=[P.x,P.y];P.jam=0}P.jam+=dt;
    if(P.jam>.8){P.jam=0;for(const e of bodies())if(Math.hypot(e.x-P.x,e.y-P.y)<1.4){if(foes.includes(e))e.ghost=2;else scare(e)}}}else P.anchor=null;
  for(const f of foes)if(f.ghost>0)f.ghost-=dt;
  // never stuck with an empty launcher: after a few seconds someone hands you a bit more
  P.dry=P.ammo>0?0:(P.dry||0)+dt;if(P.dry>6){P.dry=0;P.ammo=15;say(`Un passante impietosito: +15 ${C.txt.ammo.toLowerCase()}`,2.2);updHud()}
  for(const [e,x,y,u]of was){
    if(e.run>0){e.run-=dt;runOff(e,x,y,u,dt);
      // the group stops where it ended up, and the guide picks a new way from there
      if(e.run<=0&&e.lead){e.grp.path=[];e.grp.wait=2.5;e.grp.trail=[]}continue}
    // after scattering, a tourist rejoins the guide along the calli, never through a wall or over water
    if(e.grp&&!e.lead&&!veWalk(e.x,e.y)&&veWalk(x,y)){e.x=x;e.y=y;const q=vePath(x,y,e.grp.lead.x,e.grp.lead.y);if(q&&q.length){const ex=q[0][0]-x,ey=q[0][1]-y,l=Math.hypot(ex,ey)||1,v=Math.min(l,1.2*dt);e.x+=ex/l*v;e.y+=ey/l*v}}
    if(e.ghost>0)continue;const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d>=ER)continue;
    if(e.grp){const k=d>1e-3?ER/d:0,nx=P.x+dx*k,ny=P.y+dy*k;if(k&&standable(nx,ny)){e.x=nx;e.y=ny}else if(d<Math.hypot(x-P.x,y-P.y)){e.x=x;e.y=y}}
    else if(d<Math.hypot(x-P.x,y-P.y)-1e-6){e.x=x;e.y=y;if(e.x0!==undefined){e.u=u;e.dir*=-1;e.pause=.4}}}}}
// ================= the gondolier lies low under every bridge =================
function veDuck(g,u){const c=Math.cos(g.h),s=Math.sin(g.h);
  // from a little behind the stern, where he stands, to well ahead of him, so he is down before the arch arrives
  let under=false;for(let a=-2.4;a<=.5&&!under;a+=.29)under=veBH(g.x+c*a,g.y+s*a)>0;
  g.duck=(g.duck||0)+((under?1:0)-(g.duck||0))*(under?.2:.08);const k=g.duck,m=u.man;
  m.rotation.z=-1.45*k;m.scale.y=.56*(1-.3*k);if(u.row)u.row.visible=k<.5}

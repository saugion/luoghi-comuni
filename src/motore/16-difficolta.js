import {stato} from '../stato.js';
import {OPT} from './01-opzioni.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';
import {P, updHud} from './04-stato-audio-input.js';

export let LV;
// ================= three difficulty levels =================
// foes/hp/am multiply how many enemies, health pickups and ammo pickups are on the streets; dmg is how hard you get hit
export const LIV={facile:{n:'Facile',foes:.6,hp:1.4,am:1,dmg:.4,ammo:120,easy:true,d:'Pochi nemici, fanno poco male, tanta salute in giro.'},
  // vita: health given by one pickup (30 if not set); ogni: one health pickup every so many free street cells, the same in every city
  medio:{n:'Medio',vita:20,ogni:80,foes:1.15,hp:1,am:1,dmg:.6,ammo:120,easy:true,d:'Una bella schiera di nemici, colpi in abbondanza, ogni vita ridà 20.'},
  difficile:{n:'Difficile',foes:1.4,hp:.9,am:1.3,dmg:.85,ammo:150,easy:false,d:'Più nemici e più svelti, ancora più colpi.'}};

function scaled(base,k){const by={},out=[];for(const e of base)(by[e[0]]||(by[e[0]]=[])).push(e);for(const g of Object.values(by)){const n=Math.max(1,Math.round(g.length*k(g[0][0])));for(let i=0;i<n;i++)out.push(g[i%g.length].slice())}return out}

function renderLiv(){for(const el of document.querySelectorAll('[data-liv]')){el.innerHTML=`<b>Livello</b><div>${Object.entries(LIV).map(([k,l])=>`<button type="button" data-l="${k}" aria-pressed="${OPT.lvl===k}">${l.n}</button>`).join('')}</div><small>${LIV[OPT.lvl].d}${el.dataset.liv==='pause'?' Vale da quando ricominci.':''}</small>`}}

// run once, in the order listed in main.js
export function avvia(){
if(!LIV[OPT.lvl])OPT.lvl=OPT.easy===false?'difficile':'medio';
LV=LIV[OPT.lvl];
// the level of the game being played: a change in the pause menu counts from the next one
for(const c of Object.values(CITIES))if(c.foes&&c.pick){c.foes0=c.foes.slice();c.pick0=c.pick.slice()}
// an arcade journey keeps the level it started with
{const ng=stato.newGame;stato.newGame=function(){LV=LIV[stato.sfida?.livello??stato.arcade?.livello??OPT.lvl];OPT.easy=LV.easy;
  if(stato.C.foes0){stato.C.foes=scaled(stato.C.foes0,()=>LV.foes);stato.C.pick=scaled(stato.C.pick0,k=>k==='a'?LV.am:LV.hp)}
  ng();P.ammo=LV.ammo;P.jamT=0;P.anchor=null;updHud()}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;OPT.lvl=b.dataset.l;try{localStorage.setItem('portici2026-opt',JSON.stringify(OPT))}catch(_){}renderLiv()});
{const css=document.createElement('style');css.textContent=`.liv{margin:12px auto;max-width:520px;text-align:center;font-family:Rubik,system-ui,sans-serif;color:#fff}
.liv>b{display:block;font-size:13px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#ffd23a;margin-bottom:6px}
.liv>div{display:flex;gap:8px}.liv button{flex:1;min-height:48px;margin:0;padding:8px 4px;border-radius:12px;border:2px solid #e8a83a;background:#0000004d;color:#fff;font:800 17px Rubik,system-ui,sans-serif;cursor:pointer}
.liv button[aria-pressed=true]{background:#ffd23a;border-color:#ffd23a;color:#2a1020}.liv small{display:block;margin-top:6px;font-size:13px;line-height:1.35}`;document.head.appendChild(css);renderLiv()}
}

import {stato} from '../stato.js';
import {$} from '../motore/00-base.js';
import {ITALIA, proietta} from '../arcade/italia.js';
import {PERCORSO} from '../arcade/percorso.js';

// ================= free play: every city at once on the map of Italy; a tap opens its card, with Gioca and a close button =================
// The map is drawn much bigger than its window and is dragged around: names have room, and what is out of view invites to move.
// where the name of each city sits, in the units of the map outline, spread out so that none covers another
const NOMI={pa:[204,385],ca:[78,345],tp:[322,341],na:[200,275],mt:[338,273],ba:[346,240],cb:[292,214],aq:[249,192],rm:[138,212],
  pg:[222,164],ur:[224,132],fi:[106,152],bo:[144,88],ge:[62,135],to:[10,104],ao:[6,36],mi:[70,47],ve:[172,47],tr:[256,56],bz:[146,7]};
const QUADRO={x:-20,y:-12,w:400,h:440},SCALA=1.9;   // screen pixels per unit of the outline
const percento=(v,da,lungo)=>`${((v-da)/lungo*100).toFixed(2)}%`;
let scelta,scheda;

function apri(id){
  scelta=id;
  for(const c of $('cities').children)c.hidden=c.dataset.city!==id;
  scheda.setAttribute('aria-labelledby',`cn-${id}`);
  scheda.showModal();$('cities').scrollTop=0}

function cartina(){
  const punti=PERCORSO.map(c=>({...c,qui:proietta(c.lon,c.lat).map(v=>+v.toFixed(1)),nome_:NOMI[c.id]}));
  const righe=punti.map(({qui:[x,y],nome_:[a,b]})=>`<path class="filo" d="M${x} ${y}L${a} ${b}"/><circle cx="${x}" cy="${y}" r="5"/>`).join('');
  const nomi=punti.map(({id,nome,nome_:[x,y]})=>`<button type="button" data-apri="${id}" style="left:${percento(x,QUADRO.x,QUADRO.w)};top:${percento(y,QUADRO.y,QUADRO.h)}">${nome}</button>`).join('');
  return `<svg viewBox="${Object.values(QUADRO).join(' ')}" aria-hidden="true"><path class="terra" d="${ITALIA}"/>${righe}</svg>${nomi}`}

// ---- the window on the map: dragged with a finger or the mouse, with a count of the cities waiting beyond each side ----
// The page's own swipe scrolling leaves [data-trascina] alone (motore/15-ottimizzazione.js).
const VERSI={su:['\u25B2','a nord',0,-1],giu:['\u25BC','a sud',0,1],sx:['\u25C0','a ovest',-1,0],dx:['\u25B6','a est',1,0]};
const PARTENZA=[140,100],CENTRO=[178,172];   // the opening glide, from the north down to the middle of Italy
function trascinabile(){
  const f=$('finestra'),posto=f.parentElement,nomi=[...$('cartina').querySelectorAll('[data-apri]')];
  const suggerimento=document.createElement('p');suggerimento.id='suggerimento';suggerimento.innerHTML=`<i aria-hidden="true">\u261D\uFE0F</i>Trascina: ${PERCORSO.length} citt\u00E0 da scoprire`;suggerimento.style.margin=0;
  const frecce=Object.entries(VERSI).map(([verso,[,,dx,dy]])=>{const b=document.createElement('button');b.type='button';b.className='oltre';b.dataset.verso=verso;
    b.addEventListener('click',()=>{mossa();f.scrollBy({left:dx*f.clientWidth*.7,top:dy*f.clientHeight*.7,behavior:'smooth'})});return b});
  posto.append(suggerimento,...frecce);

  const guarda=([x,y])=>{const c=$('cartina');f.scrollTo(c.offsetLeft+(x-QUADRO.x)*SCALA-f.clientWidth/2,c.offsetTop+(y-QUADRO.y)*SCALA-f.clientHeight/2)};
  const conta=()=>{if(!f.clientWidth)return;const v=f.getBoundingClientRect(),n={su:0,giu:0,sx:0,dx:0};
    for(const b of nomi){const r=b.getBoundingClientRect(),x=(r.left+r.right)/2,y=(r.top+r.bottom)/2;
      const fx=x<v.left?x-v.left:x>v.right?x-v.right:0,fy=y<v.top?y-v.top:y>v.bottom?y-v.bottom:0;
      if(fx||fy)n[Math.abs(fx)>Math.abs(fy)?fx<0?'sx':'dx':fy<0?'su':'giu']++}
    for(const b of frecce){const k=b.dataset.verso,[segno,dove]=VERSI[k];b.hidden=!n[k];b.textContent=`${segno} ${n[k]}`;b.setAttribute('aria-label',`Altre citt\u00E0 ${dove}: ${n[k]}`)}};

  // the player's place on the map is kept while the menu is hidden
  let qui=null,giro=0;
  f.addEventListener('scroll',()=>{if(f.clientWidth)qui=[f.scrollLeft,f.scrollTop];conta()},{passive:true});
  const ferma=()=>{cancelAnimationFrame(giro);giro=0};
  const mossa=()=>{ferma();suggerimento.hidden=true};
  new ResizeObserver(()=>{if(!f.clientWidth)return;if(qui)f.scrollTo(...qui);else guarda(PARTENZA);conta()}).observe(f);

  let dito=null,trascinato=false;
  f.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button)return;ferma();trascinato=false;dito={id:e.pointerId,x:e.clientX,y:e.clientY,sx:f.scrollLeft,sy:f.scrollTop,t:e.timeStamp,px:e.clientX,py:e.clientY,vx:0,vy:0}});
  f.addEventListener('pointermove',e=>{if(e.pointerId!==dito?.id)return;
    if(!trascinato){if(Math.hypot(e.clientX-dito.x,e.clientY-dito.y)<8)return;trascinato=true;mossa();f.setPointerCapture(e.pointerId);f.classList.add('presa')}
    const dt=Math.max(1,e.timeStamp-dito.t);dito.vx=(dito.px-e.clientX)/dt;dito.vy=(dito.py-e.clientY)/dt;Object.assign(dito,{t:e.timeStamp,px:e.clientX,py:e.clientY});
    f.scrollTo(dito.sx+dito.x-e.clientX,dito.sy+dito.y-e.clientY)});
  const lascia=e=>{if(e.pointerId!==dito?.id)return;const d=dito;dito=null;f.classList.remove('presa');
    if(!trascinato||e.timeStamp-d.t>90)return;   // a finger that stopped before lifting leaves the map still
    let x=f.scrollLeft,y=f.scrollTop,prima=performance.now();
    const scivola=ora=>{const dt=Math.min(40,Math.max(0,ora-prima)),freno=Math.pow(.995,dt);prima=ora;x+=d.vx*dt;y+=d.vy*dt;d.vx*=freno;d.vy*=freno;f.scrollTo(x,y);
      giro=Math.hypot(d.vx,d.vy)>.03?requestAnimationFrame(scivola):0};
    giro=requestAnimationFrame(scivola)};
  f.addEventListener('pointerup',lascia);f.addEventListener('pointercancel',lascia);
  f.addEventListener('click',e=>{if(trascinato){e.stopPropagation();e.preventDefault();trascinato=false}},true);   // a drag is not a tap on a city
  f.addEventListener('wheel',mossa,{passive:true});

  // once the loading screen is gone, the map glides by itself: it shows there is more of it
  const invito=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return guarda(CENTRO);
    const inizio=performance.now();const passo=ora=>{const k=Math.min(1,Math.max(0,(ora-inizio-500)/1800)),e=k<.5?2*k*k:1-(2-2*k)**2/2;
      guarda(PARTENZA.map((v,i)=>v+(CENTRO[i]-v)*e));giro=k<1?requestAnimationFrame(passo):0};giro=requestAnimationFrame(passo)};
  const velo=$('boot');
  if(velo.classList.contains('hide'))invito();
  else new MutationObserver((_,o)=>{if(velo.classList.contains('hide')){o.disconnect();invito()}}).observe(velo,{attributeFilter:['class']})}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`#start .mappa{flex:1;position:relative;width:calc(100% + 16px);min-height:300px;border:2px solid #e3a43c99;border-radius:14px;overflow:hidden;background:#0f2633}
#finestra{position:absolute;inset:0;overflow:hidden;cursor:grab}
#finestra.presa{cursor:grabbing}
#cartina{position:relative;width:${QUADRO.w*SCALA}px;height:${QUADRO.h*SCALA}px;margin:auto}
#cartina svg{display:block;width:100%;height:100%}
#cartina .terra{fill:#7a4a34;stroke:#e3a43c;stroke-width:1.2;stroke-linejoin:round}
#cartina .filo{stroke:#fbeedd;stroke-width:1;opacity:.7}
#cartina circle{fill:#ffd23a;stroke:#170c12;stroke-width:1.5}
#cartina button{-webkit-tap-highlight-color:transparent;position:absolute;transform:translate(-50%,-50%);min-height:36px;padding:4px 11px;font:800 14px/1.2 Rubik,system-ui,sans-serif;white-space:nowrap;border-width:2px;border-radius:18px;box-shadow:0 3px 0 #0008}
#cartina button::after{content:"";position:absolute;inset:-5px}
#cartina button:active{transform:translate(-50%,calc(-50% + 2px));box-shadow:0 1px 0 #0008}
#start .mappa .oltre{position:absolute;min-height:36px;padding:2px 10px;font:800 13px Rubik,system-ui,sans-serif;background:#170c12e6;border:2px solid #ffd23a;border-radius:18px;color:#ffd23a;box-shadow:0 2px 8px #000a}
#start .mappa .oltre[hidden],#suggerimento[hidden]{display:none}
.oltre[data-verso=su]{top:6px;left:50%;translate:-50% 0}.oltre[data-verso=giu]{bottom:6px;left:50%;translate:-50% 0}
.oltre[data-verso=sx]{left:6px;top:50%;translate:0 -50%}.oltre[data-verso=dx]{right:6px;top:50%;translate:0 -50%}
#suggerimento{position:absolute;left:50%;bottom:50px;translate:-50% 0;display:flex;align-items:center;gap:8px;padding:8px 16px;white-space:nowrap;pointer-events:none;font:800 14px Rubik,system-ui,sans-serif;background:#fbeedd;color:#170c12;border-radius:22px;box-shadow:0 4px 14px #000b}
#suggerimento i{font-style:normal;font-size:22px;animation:trascina 1.4s ease-in-out infinite}
@keyframes trascina{0%,100%{transform:translate(-6px,3px)}50%{transform:translate(8px,-3px)}}
@media(prefers-reduced-motion:reduce){#suggerimento i{animation:none}}
#scheda{width:min(100%,560px);height:100%;max-width:100%;max-height:100%;margin:auto;padding:0 12px;border:0;background:#170c12;color:var(--ink)}
#scheda[open]{display:flex;flex-direction:column}
#scheda::backdrop{background:#170c12ee}
#cities{flex:1;min-height:0;overflow:auto;padding:12px 0}
#chiudiScheda{position:absolute;z-index:1;top:20px;right:22px;width:44px;min-height:44px;padding:0;font:800 20px/1 Rubik,system-ui,sans-serif;background:#170c12cc;border-width:2px;box-shadow:none}
#scheda .sotto{padding:4px 0 max(14px,env(safe-area-inset-bottom));text-align:center}
#scheda .liv{margin:0 auto 10px}
#gioca{width:100%;max-width:520px}
@media(max-height:620px){#scheda .liv>b,#scheda .liv small{display:none}#scheda .liv button{min-height:40px}}`;
document.head.appendChild(css);
scheda=$('scheda');$('cartina').innerHTML=cartina();
trascinabile();
$('cartina').addEventListener('click',e=>{const b=e.target.closest('[data-apri]');if(b)apri(b.dataset.apri)});
$('chiudiScheda').addEventListener('click',()=>scheda.close());
$('gioca').addEventListener('click',()=>{scheda.close();stato.start(scelta)})}

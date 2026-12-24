import {stato} from '../stato.js';
import {loadCity} from './03b-carica-mappa.js';
import {P, initAudio} from './04-stato-audio-input.js';
import {RND, init3d} from './06-render-base.js';
import {preloadGLB} from '../citta/venezia/02-3d.js';

// ================= loading: the menu comes first, each city brings only its own models =================
export const CGLB={bo:['petronio','neptune','pigeon','scooter','drone','bici'],
  na:['church','castle','vespa','rdrone','drone','parking','cornetto'],
  mi:['duomo','suv','taxi','lambo','panda','maranza','impr','modella','pigeon','borsa'],
  rm:['trevi','colosseo','arco','taxirm','panda','suv','centurione','cinghiale','biglietto'],
  pa:['teatro','pnuova','pfelice','pretoria','qcanti','ape','taxi','panda','suv','mafioso','picciotto','motorino','cane'],
  ve:['orologio','basilica','campanile','ducale','rialto','accademia','colonne','sospiri','ponte','gondola','gondoliere','murano','ambulante','parking','pigeon','turista','turista2','guida','maschera','dama','stivale']};

export const nap=ms=>new Promise(r=>setTimeout(r,ms));

export const cityGLB=(id,tick)=>{let n=0;const L=CGLB[id];return Promise.all(L.map(k=>preloadGLB([k]).then(()=>tick&&tick(++n/L.length))))};

// each city brings its own voices too; they add up in stato.VCLIP as cities are visited
const VOXP={};

export const loadVoices=id=>VOXP[id]||(VOXP[id]=fetch(`./models/voci-${id}.json`).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()}).then(j=>{stato.VCLIP={...stato.VCLIP,...j}}).catch(()=>{delete VOXP[id]}));

export let wanted=null;

export const boot3d=id=>{init3d();loadCity(id);stato.newGame();Object.assign(P,stato.C.menu);requestAnimationFrame(stato.frame)};

// run once, in the order listed in main.js
export function avvia(){
{const start0=stato.start,bar=document.createElement('div'),css=document.createElement('style');bar.id='ld';bar.className='hide';bar.setAttribute('role','status');bar.innerHTML='<i></i><span></span>';
  css.textContent=`#ld{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);width:min(340px,86vw);height:46px;border-radius:23px;background:#2a1020;border:2px solid #e8a83a;box-shadow:0 6px 20px #000a;overflow:hidden;z-index:99;font:800 16px/42px Rubik,system-ui,sans-serif;color:#fff;text-align:center;pointer-events:none}
#ld.hide{display:none}#ld i{position:absolute;inset:0;background:#d8622a;transform-origin:0 50%;transform:scaleX(0);transition:transform .2s}#ld span{position:relative}`;document.head.appendChild(css);document.body.appendChild(bar);
  stato.start=async id=>{initAudio();id=id||stato.C.id;if(wanted===id)return;wanted=id;const tick=k=>{if(wanted===id)bar.firstChild.style.transform=`scaleX(${k})`};
    if(stato.state==='menu'){tick(0);bar.lastChild.textContent=`Carico ${document.querySelector(`.city[data-city=${id}] .cn`).textContent.replace(' 3D','')}…`;bar.classList.remove('hide')}
    loadVoices(id);await cityGLB(id,tick);if(wanted!==id)return;if(stato.state==='menu')await nap(60);if(wanted!==id)return;   // let the bar show before the city is built
    if(!RND)boot3d(id);wanted=null;bar.classList.add('hide');start0(id)}}
}

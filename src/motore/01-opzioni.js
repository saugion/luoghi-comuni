import {stato} from '../stato.js';
import {$} from './00-base.js';
import {applyAudio} from './04-stato-audio-input.js';

// ================= options (accessibility + audio) =================
export const OPT={audio:true,music:true,shake:true,noflash:false,easy:true,voci:true};

export const OPTL=[['audio','Suoni'],['voci','Voci dei personaggi'],['music','Musica'],['shake','Tremolio schermo'],['noflash','Riduci lampi']];

export function renderOpts(){document.body.classList.toggle('noflash',OPT.noflash);for(const id of['opts1','opts2']){const el=$(id);el.innerHTML=OPTL.map(([k,l])=>`<button data-o="${k}" aria-pressed="${!!OPT[k]}">${l}: ${OPT[k]?'sì':'no'}</button>`).join('')}}

export const rnd=()=>(stato.seed=(stato.seed*16807)%2147483647)/2147483647;

export const canvasOf=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn(g,w,h);return c};

export const TS=4;

export const texOf=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w*TS;c.height=h*TS;const g=c.getContext('2d');g.scale(TS,TS);fn(g,w,h);return{w,h,c}};

// textures are drawn 4x for crisp 3D surfaces

// The same texture, painted only when first asked for: the sky of a city never opened takes no memory.
// The painter runs once straight away on a throwaway 1x1 canvas, so it uses up the same random numbers as
// before and every picture, this one and the later ones, comes out as if it had been painted at start-up.
export function texLater(w,h,fn){const seed=stato.seed,scrap=document.createElement('canvas');scrap.width=scrap.height=1;fn(scrap.getContext('2d'),w,h);
  let tex;return{w,h,get c(){if(!tex){const now=stato.seed;stato.seed=seed;tex=texOf(w,h,fn);stato.seed=now}return tex.c},libera(){tex=null}}}
export const hex=(h,v=0)=>{const n=parseInt(h.slice(1),16),c=s=>Math.max(0,Math.min(255,((n>>s)&255)+v));return`rgb(${c(16)},${c(8)},${c(0)})`};

export function speck(g,x,y,w,h,n,cols,a=1){g.globalAlpha=a;for(let i=0;i<n;i++){g.fillStyle=cols[(rnd()*cols.length)|0];const px=x+rnd()*w,py=y+rnd()*h,z=.22+(i%5)*.1;g.fillRect(px,py,z*1.3,z);g.fillRect(x+(px*7.13-x+w)%w,y+(py*5.37-y+h)%h,z,z)}g.globalAlpha=1}

export function brickRows(g,x,y,w,h,base,mortar,bh=4,bw=10){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=mortar;g.fillRect(x,y,w,h);for(let r=0;r*bh<h;r++)for(let k=-1;k*bw<w+bw;k++){g.fillStyle=hex(base,(rnd()*36-18)|0);g.fillRect(x+k*bw+(r%2?bw/2:0)+1,y+r*bh+1,bw-1,bh-1)}g.restore()}

export function txt(g,s,x,y,size,col,font='bold'){g.font=`${font} ${size}px Rubik,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y)}

export function shutterWin(g,x,y,w,h,lit){g.fillStyle='#e9dcc4';g.fillRect(x-2,y+h,w+4,2);g.fillStyle=lit?'#ffcf6b':'#1c1420';g.fillRect(x+3,y,w-6,h);if(lit){g.fillStyle='#d98a2a';g.fillRect(x+3,y+h/2,w-6,1);g.fillRect(x+w/2,y,1,h)}
  g.fillStyle='#2f6a42';g.fillRect(x-1,y,4,h);g.fillRect(x+w-3,y,4,h);g.fillStyle='#1f4a2c';for(let i=1;i<h;i+=2){g.fillRect(x-1,y+i,4,1);g.fillRect(x+w-3,y+i,4,1)}}

// run once, in the order listed in main.js
export function avvia(){
try{Object.assign(OPT,JSON.parse(localStorage.getItem('portici2026-opt')||'{}'))}catch(_){}
document.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;const k=b.dataset.o;OPT[k]=!OPT[k];try{localStorage.setItem('portici2026-opt',JSON.stringify(OPT))}catch(_){}renderOpts();applyAudio()});
// ================= helpers =================
stato.seed=7;
}

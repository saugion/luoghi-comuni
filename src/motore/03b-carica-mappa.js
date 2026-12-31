import {stato} from '../stato.js';
import {$} from './00-base.js';
import {SP} from './02-grafica-2d.js';
import {placeSigns, CITIES} from '../citta/bologna-napoli/01-dati.js';
import {snd, noise} from './04-stato-audio-input.js';
import {scordaVoci} from './03-voci.js';
import {CLIP} from '../citta/milano/02-3d.js';
import {setDims} from '../citta/piante/01-comune.js';
import {placeScritte} from './18-scritte-muri.js';

export const WAKE={m:()=>snd(150,.15,'square',.05,200),d:()=>snd(260,.15,'square',.05,200),c:()=>snd(1100,.15,'square',.05,-500),
  s:()=>{for(const t of[0,.17]){snd(420,.12,'square',.06,0,t);snd(525,.12,'square',.05,0,t)}},w:()=>{snd(1800,.08,'sine',.08);snd(1500,.14,'sine',.08,0,.1)},u:()=>snd(1300,.35,'sawtooth',.05,-700),r:()=>noise(.4,.1,6000,3000)};

// The pictures of the city left behind are let go, or a long game piles up all of them. Every painter starts from the
// city's own seed, so coming back paints the very same ones.
function scorda(c){c.T=c.ct=c._ch=null;c.sky.libera?.();scordaVoci()}

export function loadCity(id){if(stato.C?.T&&stato.C.id!==id)scorda(stato.C);stato.C=CITIES[id];stato.WH=stato.C.wh;setDims(stato.C);CLIP[1].constant=stato.MW-1.02;
  if(!stato.C.T){stato.C.T=stato.C.tex();const m=stato.C.build();stato.C.ct=new Map();const T=stato.C.T;
    for(const [x,y,l]of placeSigns(m,stato.C.signs,stato.C.facades))stato.C.ct.set(y*stato.MW+x,T.plaque(l));for(const [x,y,l]of placeSigns(m,stato.C.graf,stato.C.facades))stato.C.ct.set(y*stato.MW+x,T.graffiti(l));if(stato.C.extraTex)stato.C.extraTex(stato.C.ct);placeScritte(m,T)}
  stato.WT=stato.C.T.WT;stato.ARCH=stato.C.T.ARCH;stato.SHOPS=stato.C.T.SHOPS;stato.CELLTEX=stato.C.ct;stato.DAY=!!stato.C.day;[stato.FR,stato.FG,stato.FB]=stato.C.fog||[24,12,34];stato.FOGD=stato.C.fogD||17;stato.LMO=stato.DAY?1:0;stato.LC=stato.DAY?[.6,.62,.64,.52,.74,.36]:[.74,1.05,.74,.7,.76,.22];stato.SA=stato.C.sunA||0;stato.SUX=Math.cos(stato.SA);stato.SUY=Math.sin(stato.SA);stato.SUH=stato.C.sunE?30*Math.tan(stato.C.sunE):24;document.body.classList.toggle('day',stato.DAY);
  for(const [id2,k]of[['i_h',stato.C.hpS],['i_t',stato.C.shot]]){const g=$(id2).getContext('2d');g.clearRect(0,0,64,64);g.drawImage(SP[k].can[0],0,0)}{const g=$('i_e').getContext('2d');g.clearRect(0,0,64,64);g.font='46px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(stato.C.col.emo,32,35)}$('foesL').textContent=stato.C.col.lab;
  $('ammoL').textContent=stato.C.txt.ammo;$('coverS').textContent=stato.C.txt.coverS;$('coverT').textContent=stato.C.txt.coverT}

export const hsh=(x,y)=>((x*73856093)^(y*19349663))>>>0;

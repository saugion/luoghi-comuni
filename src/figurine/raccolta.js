// What the player owns, kept in this browser. No screen here: only the rules of the album.
import {FIGURE} from './elenco.js';

const CHIAVE='luoghi-comuni-figurine';
export const COLPI=5;   // foes of a kind to take down for its common sticker

let stato={colpi:{},avute:{}};
try{const s=JSON.parse(localStorage.getItem(CHIAVE));if(s?.colpi&&s?.avute)stato=s}catch(_){}
const salva=()=>{try{localStorage.setItem(CHIAVE,JSON.stringify(stato))}catch(_){}};

export const avuta=f=>stato.avute[f.img]||null;   // 'vinta', 'regalo' or null
export const colpite=f=>stato.colpi[f.img]||0;
export const quante=(figure=FIGURE)=>figure.filter(avuta).length;

// true when the sticker is new for the player: winning one that was a gift makes it theirs
function dai(f,come){
  const prima=avuta(f);
  if(prima==='vinta'||prima===come)return false;
  stato.avute[f.img]=come;return !prima}

// a foe went down: returns the sticker it has just completed, if any
export function abbattuto(citta,nemico){
  const f=FIGURE.find(x=>x.citta===citta&&x.nemico===nemico);
  if(!f||avuta(f)==='vinta')return null;
  stato.colpi[f.img]=colpite(f)+1;
  const nuova=colpite(f)>=COLPI&&dai(f,'vinta');
  salva();return nuova?f:null}

// a city was freed: returns the new stickers
export function vinta(citta,difficile){
  const nuove=FIGURE.filter(f=>f.citta===citta&&(f.tipo==='rara'||(f.tipo==='leggendaria'&&difficile))&&dai(f,'vinta'));
  salva();return nuove}

// only rare stickers can be given away: returns the sticker a gift link points to
export function regalo(img){
  const f=FIGURE.find(x=>x.img===img&&x.tipo==='rara');
  if(!f)return null;
  dai(f,'regalo');salva();return f}

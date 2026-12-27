import {PERCORSO} from './percorso.js';
import {punti} from '../motore/21-cartolina.js';
import {LIV} from '../motore/16-difficolta.js';

// ================= the journey being played, kept in the browser so it can be resumed another day =================
// {livello:'medio', tappe:[{citta,secondi,nemici,salute,combo}], morti:0}: one tappa for each city freed
const CASSA='lc-arcade';
// journeys saved before a tappa carried its city went through these, in this order
const PRIMA=['pa','ca','na','ba','rm','fi','bo','ge','to','mi','ve'];

export function leggi(){try{const v=JSON.parse(localStorage.getItem(CASSA));return Array.isArray(v?.tappe)?{...v,tappe:unaPerCitta(v)}:null}catch(_){return null}}
// Campobasso was added in the middle of the route, so journeys counted by position replayed a city: keep the better go.
// Past the old eleven they were already playing by position on the new route.
function unaPerCitta({tappe,livello}){
  const migliori=new Map(),vale=t=>punti({...t,livello:LIV[livello].n});
  tappe.forEach((t,i)=>{const citta=t.citta??PRIMA[i]??PERCORSO[i]?.id,altra=migliori.get(citta);
    if(citta&&(!altra||vale(t)>vale(altra)))migliori.set(citta,{...t,citta})});
  return[...migliori.values()]}
export function scrivi(v){try{localStorage.setItem(CASSA,JSON.stringify(v))}catch(_){}}

export const nuovo=livello=>({livello,tappe:[],morti:0});
export const liberate=v=>new Set(v?.tappe.map(t=>t.citta));
// the city to play now; undefined once Italy is free
export const prossima=v=>{const fatte=liberate(v);return PERCORSO.find(c=>!fatte.has(c.id))};
export const totale=(v,livello)=>v.tappe.reduce((somma,t)=>somma+punti({...t,livello}),0);

import {PERCORSO} from './percorso.js';
import {punti} from '../motore/21-cartolina.js';

// ================= the journey being played, kept in the browser so it can be resumed another day =================
// {livello:'medio', tappe:[{secondi,nemici,salute,combo}], morti:0}: one tappa for each city freed, in PERCORSO order
const CASSA='lc-arcade';

export function leggi(){try{const v=JSON.parse(localStorage.getItem(CASSA));return Array.isArray(v?.tappe)?v:null}catch(_){return null}}
export function scrivi(v){try{localStorage.setItem(CASSA,JSON.stringify(v))}catch(_){}}

export const nuovo=livello=>({livello,tappe:[],morti:0});
// the city to play now; undefined once Italy is free
export const prossima=v=>PERCORSO[v.tappe.length];
export const totale=(v,livello)=>v.tappe.reduce((somma,t)=>somma+punti({...t,livello}),0);

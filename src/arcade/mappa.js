import {ITALIA, proietta} from './italia.js';
import {PERCORSO} from './percorso.js';

const SPOSTA={sopra:[0,-10,'middle'],sotto:[0,19,'middle'],sinistra:[-9,4,'end'],destra:[9,4,'start']};

// the map as an SVG string: `fatte` holds the ids of the freed cities, the first one left in route order is where you are
export function mappa(fatte){
  const punti=PERCORSO.map(c=>proietta(c.lon,c.lat).map(v=>+v.toFixed(1)));
  const prossima=PERCORSO.findIndex(c=>!fatte.has(c.id)),qui=prossima<0?PERCORSO.length-1:prossima;
  // the road is golden where it joins two freed cities, or leads from one to where you are
  const strada=punti.slice(1).map((p,i)=>`<polyline class="${fatte.has(PERCORSO[i].id)&&(fatte.has(PERCORSO[i+1].id)||i+1===qui)?'fatta-strada':'da-fare'}" points="${punti[i]} ${p}"/>`).join('');
  const citta=PERCORSO.map((c,i)=>{const [x,y]=punti[i],[dx,dy,ancora]=SPOSTA[c.lato],stato=fatte.has(c.id)?'fatta':i===qui?'qui':'dopo';
    return `<g class="${stato}"><circle cx="${x}" cy="${y}" r="${stato==='qui'?8:5.5}"/><text x="${x+dx}" y="${y+dy}" text-anchor="${ancora}">${c.nome}</text></g>`}).join('');
  const dove=prossima<0?'tutte le città liberate':`prossima città ${PERCORSO[qui].nome}`;
  return `<svg viewBox="-34 -6 420 444" role="img" aria-label="Mappa d'Italia: ${fatte.size} città su ${PERCORSO.length}, ${dove}"><path class="terra" d="${ITALIA}"/>`+
    strada+citta+'</svg>'}

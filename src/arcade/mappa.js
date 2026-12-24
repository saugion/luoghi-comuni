import {ITALIA, proietta} from './italia.js';
import {PERCORSO} from './percorso.js';

const SPOSTA={sopra:[0,-10,'middle'],sotto:[0,19,'middle'],sinistra:[-9,4,'end'],destra:[9,4,'start']};

// the map as an SVG string: the first `fatte` cities are freed, the next one is where you are
export function mappa(fatte){
  const punti=PERCORSO.map(c=>proietta(c.lon,c.lat).map(v=>+v.toFixed(1)));
  const linea=(da,a,classe)=>a>da?`<polyline class="${classe}" points="${punti.slice(da,a+1).join(' ')}"/>`:'';
  const ultima=PERCORSO.length-1,qui=Math.min(fatte,ultima);
  const citta=PERCORSO.map((c,i)=>{const [x,y]=punti[i],[dx,dy,ancora]=SPOSTA[c.lato],stato=i<fatte?'fatta':i===fatte?'qui':'dopo';
    return `<g class="${stato}"><circle cx="${x}" cy="${y}" r="${stato==='qui'?8:5.5}"/><text x="${x+dx}" y="${y+dy}" text-anchor="${ancora}">${c.nome}</text></g>`}).join('');
  const dove=fatte>ultima?'tutte le città liberate':`prossima città ${PERCORSO[qui].nome}`;
  return `<svg viewBox="-34 -6 420 444" role="img" aria-label="Mappa d'Italia: ${fatte} città su ${PERCORSO.length}, ${dove}"><path class="terra" d="${ITALIA}"/>`+
    linea(qui,ultima,'da-fare')+linea(0,qui,'fatta-strada')+citta+'</svg>'}

import {stato} from '../stato.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';
import {MOON, RND, SCN} from '../motore/06-render-base.js';
import {ritocco} from './ritocco.js';

// Trial art directions on Bologna, to choose one before it reaches every city: ?stile=vignetta|manifesto|plastico
// Without the parameter nothing here changes the game.

// each look has its own hour of the day, decided before the city is built
const STILI={
  vignetta:{fogC:0xf0d4ae,fogN:16,fogF:55,bgC:0x7ab4d8,sunI:2.6,hemiI:1.7,expo:1.02,sunA:2.2},
  manifesto:{fogC:0xd89a7c,fogN:14,fogF:52,bgC:0xe8a060,sunI:2.9,hemiI:2,expo:1.08,sunA:2.2,sole:0xffb878},
  plastico:{fogC:0xd8e4ee,fogN:20,fogF:60,bgC:0x9cc4e8,sunI:3.2,hemiI:2.4,expo:1.2,sunA:1.2,sole:0xfff2dc}};

const scelto=new URLSearchParams(location.search).get('stile');

// run once, in the order listed in main.js
export function avvia(){
  const s=STILI[scelto];
  if(!s)return;
  Object.assign(CITIES.bo,{day:true,covSun:()=>.55},s);
  const costruisci=stato.buildWorld;
  stato.buildWorld=function(){costruisci();if(stato.C.id==='bo'&&s.sole)MOON.color.set(s.sole)};
  let disegna;   // made on the first frame, when the renderer exists
  // the other cities keep today's look
  stato.presenta=()=>{if(stato.C.id!=='bo')return false;document.body.classList.remove('fx');(disegna??=ritocco(scelto))();return true};
}

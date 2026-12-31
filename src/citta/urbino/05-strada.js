import {installa, FERRO, PIETRA, VETRO} from '../../motore/30-strada.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {cubetti, lanterna, coppi} from '../arredo.js';

// Urbino's street: tight brick fronts, stone door arches, the odd tie plate, iron lanterns, notice boards of rooms
// to let, and brick herringbone underfoot. No washing and no flower boxes: they are not of this town.

const TINTE=[[1.08,.98,.9],[1.16,1,.86],[.98,.9,.86],[1.2,1.08,.94],[1.02,.94,.92],[1.12,.96,.82]];
const MATTONE=[.5,.22,.12],PIETRA_CHIARA=[.74,.68,.55];
const TENDE=[[.3,.05,.04],[.04,.16,.1]];
const INSEGNE=['CRESCIA','COPISTERIA','CARTOLERIA','OSTERIA','CAFFÈ','LIBRERIA','ALIMENTARI','TABACCHI'];
const FONDI=['#5a1a10','#1a2a44','#14382a','#3a2812'];

function arreda(box,palo,f,insegna){const {cella,n,h,alto,portico}=f;
  // the stone string course above the ground floor and a brick pilaster between one house and the next
  box(0,1,.99,1.04,0,.035,PIETRA_CHIARA);
  if(cella===0)box(0,.08,0,alto-.1,0,.03,MATTONE);
  if(!portico&&h%5===1){const c=TENDE[n%TENDE.length];for(let i=0;i<6;i++)box.cuneo(.14+i*.12,.26+i*.12,.91,.82,.97,0,.26,i%2?c:PIETRA_CHIARA)}
  if(h%5===2)lanterna(box);
  if(h%7===3)for(const [u,v]of[[.47,1.0],[.47,2.0]])if(v<alto){box(u,u+.06,v-.08,v+.12,0,.012,FERRO);box(u-.02,u+.08,v,v+.04,0,.012,FERRO)}   // tie plates
  if(cella===1&&n%3!==1){box(.49,.51,1.465,1.48,0,.42,FERRO);insegna(f,(h>>>5)%INSEGNE.length)}
  if(cella===2&&alto>=3&&hsh(h,3)%4===0){box(.3,.52,alto-.02,alto+.42,-.3,-.06,MATTONE);box(.27,.55,alto+.42,alto+.47,-.33,-.03,PIETRA);box(.36,.46,alto+.47,alto+.56,-.25,-.11,VETRO)}   // chimneys
  if(h%9===4&&!portico)coppi(box,1.02,.12)}

// run once, in the order listed in main.js
export function avvia(){
  installa('ur',{muri:'abcd',tinte:TINTE,pavimento:()=>cubetti('#6a5040','#b08a70'),insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

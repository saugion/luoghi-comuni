import {texOf, hex, speck} from '../../motore/01-opzioni.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {installa, PIETRA, FERRO} from '../../motore/30-strada.js';
import {gerani, lanterna, madonnella, stesiAllaFinestra} from '../arredo.js';

// Genoa's caruggi: tall painted houses, fronts with painted stone frames, shrines, washing at the windows
// and the brick "crêuza" underfoot. Everything stays on the wall, because the street climbs.

const TINTE=[[1.2,1.02,.86],[1.16,.9,.84],[1.24,1.14,.82],[1.08,1.1,.96],[1.22,1.18,1.08],[1.1,.82,.66]];
const STUCCO=[.82,.76,.6],ROSSO=[.42,.08,.05];
const INSEGNE=['FOCACCIA','PESTO','FARINATA','FRIGGITORIA','DROGHERIA','OSTERIA','PESCHE','TRIPPERIA'];
const FONDI=['#8a3a08','#12482a','#6a5008','#14486a','#3a2412','#5a1410','#0c3c5a','#4a2810'];
// where the windows of this city's fronts are (they differ from the common ones)
const FINESTRE=[10/64,41/64],LARGA=13/64,DAVANZALI=[5/64,35/64];

function arreda(box,palo,f,insegna,pittura,capo){const {cella,n,h,alto,portico}=f;
  // the painted stone of the corners
  if(cella===0)for(let v=.06,k=0;v<alto-.12;v+=.14,k++)box(0,k%2?.07:.11,v,v+.11,0,.018,STUCCO);
  if(n%3===0)box(0,1,.99,1.05,0,.03,ROSSO);
  for(let piano=1;piano<alto-.5;piano++)for(const [i,sill]of DAVANZALI.entries())for(const [j,u]of FINESTRE.entries()){const q=hsh(h+piano*7+i*3+j,5)>>>6,w={u,b:u+LARGA,basso:piano+sill};
    if(q%11===0)gerani(box,pittura,f,w,true);else if(q%17===0&&piano<3)stesiAllaFinestra(box,capo,f,w,.09)}
  if(h%7===3)madonnella(box);else if(portico?h%2:h%6===1)lanterna(box);
  if(cella===1&&n%3===0){box(.49,.51,1.465,1.48,0,.45,FERRO);insegna(f,(h>>>5)%INSEGNE.length)}
  if(h%9===0)box(.3,.7,1.0,1.02,0,.06,PIETRA)}

// the crêuza: red bricks on edge at the sides, a paved strip of pale sea pebbles in the middle
function creuza(){return texOf(64,64,g=>{g.fillStyle='#6a4a40';g.fillRect(0,0,64,64);
  for(let y=0;y<64;y+=4)for(let x=(y/4%2)*-4;x<64;x+=8){g.fillStyle=hex('#a8624a',(hsh(x+9,y)>>>5)%36-18);g.fillRect(x+.4,y+.4,7.2,3.2)}
  g.fillStyle='#8a8478';g.fillRect(20,0,24,64);
  for(let y=2;y<64;y+=4)for(let x=22;x<43;x+=4){const q=hsh(x,y)>>>5;g.fillStyle=hex(['#d8d2c4','#a8a298','#6e6c6a'][q%3],q%18-9);g.beginPath();g.ellipse(x+(y%8?2:0),y,2,1.5,0,0,7);g.fill()}
  speck(g,0,0,64,64,300,['#0002','#fff2'])})}

// run once, in the order listed in main.js
export function avvia(){
  installa('ge',{muri:'abcd',tinte:TINTE,pavimento:creuza,insegne:INSEGNE,fondi:FONDI,quota:1.22,arreda});
}

import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {OPEN, pen, skin, setDims, furnish, miniDoor} from '../piante/01-comune.js';

// plaques and graffiti go on the nearest house wall that faces a street
export function snapWalls(c){setDims(c);stato.C=c;const m=c.build(),ok=(x,y)=>(c.facades||'abcd').includes(m[y]?.[x])&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>OPEN(m[y+b]?.[x+a]||'#'))&&x>0&&y>0&&x<stato.MW-1&&y<stato.MH-1,used=new Set();
  for(const list of[c.signs,c.graf])for(const g of list){let best=null,bd=1e9;for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){const d=(x-g[0])**2+(y-g[1])**2;if(d<bd&&!used.has(y*stato.MW+x)&&ok(x,y)){bd=d;best=[x,y]}}if(best){g[0]=best[0];g[1]=best[1];used.add(best[1]*stato.MW+best[0])}}}

// run once, in the order listed in main.js
export function avvia(){
// ---------- Bologna: Rizzoli and the tram, the Two Towers with the five streets fanning out, Piazza Maggiore, the Quadrilatero ----------
furnish(CITIES.bo,{seed:101,props:{views:[[16.5,21,1.57],[25,29,0],[14.5,39,1.57],[33,29,-.3],[43,21.5,-.75],[24,37,0]],w:52,h:58,tr:29,ht:{N:4.4,X:4.4},
  towers:[[38,26],[36,26]],mpos:[14.5,44],wireX:44,expo:1.68,hemiI:2.4,fogF:40,ombra:.95,
  zone:{verdi:[43,19,50,25],montagnola:[18,2,31,11]},
  build(){const {m,set,rect,street,portico}=pen();
    portico([[16,1],[16,27]],3);                                    // Via dell'Indipendenza, up to the Montagnola
    portico([[9,25],[9,1]],1);street([[2,19],[16,19]],1);street([[2,14],[9,14]],1);street([[2,6],[16,6]],1);   // Via Galliera, Via Monte Grappa, Via Milazzo
    street([[17,12],[37,12]],1);street([[34,12],[44,13]],1);       // Via Irnerio, below the park
    street([[17,22],[37,23]],1);street([[27,12],[26,27]],1);street([[32,12],[31,27]],2);street([[17,16],[31,15],[44,18]],1);  // Altabella, Oleari, Oberdan, Marsala
    rect(1,28,36,30);                                               // Via Ugo Bassi and Via Rizzoli
    rect(33,25,41,34);                                              // Piazza di Porta Ravegnana
    portico([[39,25],[50,14]],2);                                   // Via Zamboni
    rect(40,28,50,30);                                              // Via San Vitale
    portico([[41,31],[50,41]],2);                                   // Strada Maggiore
    portico([[38,34],[39,42],[46,54]],2);                           // Via Santo Stefano
    street([[34,34],[34,54]],2);                                    // Via Castiglione
    rect(13,31,18,35,'q');                                          // Piazza del Nettuno
    rect(9,36,20,43,'q');rect(20,31,24,35,'#');rect(25,31,26,34,'q');   // Piazza Maggiore, Palazzo del Podestà, Piazza Re Enzo
    rect(8,36,8,43,'p');rect(21,36,21,43,'p');rect(9,35,12,35,'p');  // the porticoes around the square
    rect(9,44,19,51,'N');set(14,44,'X');                            // San Petronio, facade to the north
    rect(8,44,8,53);                                                // Via de' Pignattari, along the west flank
    rect(20,44,20,52,'p');street([[21,44],[21,52]],1);              // the Pavaglione, along the Archiginnasio (east flank)
    // the Quadrilatero: the narrow market lanes east of the square
    street([[22,33],[34,33]],1);street([[22,37],[34,37]],1);street([[22,41],[34,41]],1);street([[27,31],[27,45]],1);street([[31,31],[31,45]],1);
    street([[6,31],[6,53]],2);portico([[7,46],[7,53]],1);street([[2,31],[2,53]],1);street([[2,38],[8,38]],1);street([[2,47],[6,47]],1);   // Via d'Azeglio, Via Battisti, Via IV Novembre
    rect(19,54,26,56,'q');                                          // Piazza Galvani
    street([[2,54],[46,54]],2);street([[21,52],[22,54]],1);         // Via Farini
    rect(18,2,31,11,'q');                                           // the park of the Montagnola
    rect(43,19,50,25,'q');                                          // Piazza Verdi, on Via Zamboni
    return skin(m,4242,'o','y','#','o',.35,.6,.85)},
  start:{x:16.5,y:14.5,a:Math.PI/2},menu:{x:14.5,y:37.5,a:Math.PI/2},exit:{x:14.5,y:44,label:'San Petronio'},
  signs:[[18,20,['VIA','INDIPENDENZA']],[24,27,['VIA','RIZZOLI']],[10,27,['VIA UGO','BASSI']],[33,24,['PIAZZA','RAVEGNANA']],[47,27,['VIA','SAN VITALE']],[46,39,['STRADA','MAGGIORE']],[45,18,['VIA','ZAMBONI']],[43,45,['VIA SANTO','STEFANO']],[7,36,['PIAZZA','MAGGIORE']],[22,46,['VIA DELL’','ARCHIGINNASIO']],[29,32,['VIA DEGLI','OREFICI']],[29,38,['VIA','CLAVATURE']],[7,48,['VIA DE’','PIGNATTARI']]],
  graf:[[20,27,['BASTA','CANTIERI!']],[30,31,['TRAM?','NO GRAZIE']],[29,40,['VIVA LA','SFOGLIA']],[22,35,['UMARELL','APPROVA']],[3,27,['LAVORI','FINO AL 2030']],[10,20,['MORTE AI','MONOPATTINI']]],
  lights:[[14.5,43,5,1],[37,29,5,.7],[15.5,33,4,.7],[14,39,6,.5]],
  mini(mg,s){mg.fillStyle='#4a8a3a';mg.fillRect(18*s,2*s,14*s,10*s);mg.fillStyle='#e0a070';for(const [x,y]of stato.C.towers)mg.fillRect(x*s,y*s,s+1,s+1);miniDoor(mg,s,stato.C)}},
  coll:[[2,6],[46,17],[50,40],[46,53],[2,53],[31,41],[23,55]],
  foes:[['m',11],['d',8],['c',10]],pick:[['h',12],['sp',2],['a',16]],lamps:38,
  props_:[['N',15.5,33.5,1,2.3,1.9]],
  obs(ob){const t=29;for(const x of[5,6,11,12,22,23,28,29])ob('B',x+.5,t-.7,.35,.75,1);for(const x of[3,8,9,19,20,25,26,31])ob('B',x+.5,t+1.7,.35,.75,1);
    for(const [x,y]of[[14.4,28.3],[18.6,30.6],[27.4,28.4],[32.6,30.5]])ob('K',x,y,.25,.5,.4)}});
}

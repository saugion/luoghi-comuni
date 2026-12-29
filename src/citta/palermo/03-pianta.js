import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {paFont} from './01-dati.js';
import {obs} from '../../motore/04-stato-audio-input.js';
import {pen, skin, isolati, furnish, miniDoor, miniCars} from '../piante/01-comune.js';
import {snapWalls} from '../bologna/01-pianta.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Palermo: the Cassaro crosses via Maqueda at the Quattro Canti; Teatro Massimo to the north, the Cala to the north-east ----------
snapWalls(CITIES.rm);
furnish(CITIES.pa,{seed:505,props:{views:[[24,31,-1.57],[19,13,-1.57],[14,39,-1.57],[24,42,-1.57],[10,22.5,0],[31,30,-.3]],w:52,h:48,
  lanes:[{y:23.5,dir:1},{y:24.5,dir:-1}],laneMid:24,laneSafe:[22.45,25.55],
  qc:[24,24],teatro:[19,8],backs:'T',   // houses around the theatre keep their fronts: the model doesn't fill its corners
    pret:[31,30],seaX:52,lum:[29,33,37],apes:[[34,13,0],[13,39,0]],expo:.9,sunI:2.6,hemiI:1.35,fogC:0xe4d2b4,
  build(){const {m,set,rect,street,portico}=pen();
    rect(12,2,25,7,'T');set(18,7,'X');set(19,7,'X');rect(12,8,26,14,'q');            // Teatro Massimo and Piazza Verdi
    // a street all round it, joined to the one of il Capo. The model is narrower than its cells (the drawn walls stop the player),
    // so the cells along its sides, its back and its front corners are street too
    rect(10,2,12,2,'q');rect(11,3,12,7,'q');rect(25,2,26,7,'q');rect(11,1,26,1,'q');rect(13,2,24,2,'q');set(13,7,'q');set(24,7,'q');
    rect(11,8,11,14,'q');   // the piazza is as wide as the streets beside the theatre, so the house fronts run straight
    rect(23,14,25,45);                                                                // Via Maqueda
    rect(1,22,50,22,'.');rect(1,23,50,24,'=');rect(1,25,50,25,'.');                   // Corso Vittorio Emanuele, the Cassaro
    for(const [x,y]of[[22,21],[26,21],[22,26],[26,26]])set(x,y,'.');                  // the four chamfered corners of the Quattro Canti
    street([[26,26],[28,27]],2);rect(27,26,35,34,'q');for(let y=25;y<=35;y++)for(let x=26;x<=36;x++)if(paFont(x,y))m[y][x]='F';   // Piazza Pretoria
    street([[35,3],[38,21],[40,45]],2);                                               // Via Roma
    rect(31,13,36,19,'q');street([[33,19],[33,22]],1);street([[26,16],[31,16]],1);street([[29,8],[29,22]],1);street([[26,10],[35,10]],1);   // the Vucciria
    rect(2,10,9,13,'q');street([[5,13],[5,22]],1);street([[9,11],[12,11]],1);street([[2,17],[23,17]],1);street([[13,14],[13,22]],1);street([[18,14],[19,22]],1);street([[9,2],[9,11]],1);street([[2,2],[9,2]],1);   // il Capo
    rect(2,15,4,16,'q');                                                              // behind the Cathedral
    rect(7,18,11,20,'Z');rect(5,20,12,21,'q');                                        // the Cathedral on the Cassaro
    rect(9,34,19,40,'q');street([[14,25],[14,34]],1);street([[2,30],[23,30]],1);street([[2,25],[2,45]],1);street([[2,37],[9,37]],1);street([[19,37],[23,37]],1);street([[19,30],[19,34]],1);street([[7,25],[7,45]],1);street([[2,45],[45,45]],1);   // l'Albergheria and Ballarò
    street([[25,39],[40,39]],1);street([[31,34],[31,45]],1);street([[40,31],[50,31]],1);street([[46,25],[46,45]],1);street([[40,38],[50,38]],1);rect(43,33,49,36,'q');   // la Kalsa
    for(let y=2;y<=20;y++)for(let x=43;x<=51;x++)if(x+(20-y)*.2>=45)set(x,y,'W');     // the Cala
    rect(41,4,42,20,'.');street([[36,6],[41,6]],1);street([[38,16],[41,16]],1);street([[40,20],[50,20]],1);street([[50,20],[50,45]],1);
    for(let y=22;y<=25;y++){m[y][0]='n';m[y][stato.MW-1]='f'}                               // Porta Nuova and Porta Felice
    rect(3,26,6,29,'Z');                                                              // Palazzo dei Normanni, by Porta Nuova
    rect(26,6,35,8,'q');rect(27,1,33,5,'Z');                                          // Piazza Castelnuovo and the Politeama
    rect(27,35,35,38,'q');rect(28,36,30,37,'Z');rect(32,36,34,37,'Z');               // Piazza Bellini: San Cataldo and the Martorana
    rect(43,26,48,31,'q');set(45,28,'Z');set(45,29,'Z');                               // Piazza Marina and the great ficus
    return isolati(skin(m,4242,'a','b','c','d'),'abcd')},
  start:{x:14.5,y:39.5,a:-Math.PI/2},menu:{x:24,y:29,a:-Math.PI/2},exit:{x:19,y:8.2,label:'Teatro Massimo'},
  signs:[[22,16,['VIA','MAQUEDA']],[15,21,['CORSO','V. EMANUELE']],[26,20,['QUATTRO','CANTI']],[36,30,['PIAZZA','PRETORIA']],[15,35,['MERCATO','BALLARÒ']],[30,12,['VUCCIRIA','']],[6,9,['IL CAPO','']],[45,32,['LA KALSA','']],[42,10,['LA CALA','']],[37,27,['VIA','ROMA']]],
  graf:[[10,16,['ADDIOPIZZO','']],[28,21,['ARANCINA','È FEMMINA']],[3,33,['PIZZO?','NO GRAZIE']],[21,29,['ROSANERO','PER SEMPRE']],[47,30,['SANTA ROSALIA','PENSACI TU']],[34,44,['TALÌA','CHI SUCCIRI']],[6,44,['CAMURRIA','']]],
  tex0:CITIES.pa.tex0||CITIES.pa.tex,
  tex(){const T=this.tex0();T.WT.M=[stato.paFacade('#d8b880','portone')];return T},
  extraTex(ct){},
  ht:{T:4.2,X:4.2,F:1,n:4,f:4,M:4.6},wh:{a:3,b:3,c:3,d:3,T:4.2,X:4.2,F:1,n:4,f:4,M:4.6,W:.4},full:'TXFnfM',
  moto:[[1.5,22.4,20.5,22.4],[50.5,25.6,28,25.6],[24.5,26.6,24.5,44.5],[13.5,9.5,25.5,9.5],[50.5,22.4,28,22.4],[1.5,25.6,20.5,25.6],[2.5,45.4,44.5,45.4]],
  lights:[],
  mini(mg,s){mg.fillStyle='#e8e2d6';for(let y=25;y<=35;y++)for(let x=26;x<=36;x++)if(paFont(x,y))mg.fillRect(x*s,y*s,s,s);mg.fillStyle='#e2cfa6';mg.fillRect(12*s,2*s,14*s,6*s);mg.fillRect(7*s,18*s,5*s,3*s);miniDoor(mg,s,stato.C);miniCars(mg,s);mg.fillStyle='#f0a060';for(const d of stato.PADOG)mg.fillRect(d.x*s-1,d.y*s-1,3,3)}},
  coll:[[2,2],[41,4],[50,45],[2,45],[46,38],[3,11],[34,18]],
  foes:[['mf',11],['pc',10],['mt',7]],pick:[['h',5],['r',4],['sp',2],['e',3],['a',18]],lamps:26,
  obs(ob){for(const [x,y]of[[13,9],[25,9],[13,13.6],[25,13.6],[27.4,26.4],[35.6,26.4],[27.4,34.6],[35.6,34.6]])ob('pa',x,y,.18,3.4,2.6);
    for(const [x,y]of[[15.5,11.5],[22,11.5]])ob('ki',x,y,.55,2.2,1.4);
    for(const [x,y,r]of[[32,14,0],[35.4,16,1.57],[32,18.4,0],[10.4,35,0],[18,35.4,1.57],[11,39.4,0],[17.6,39,1.57],[8.4,12.6,0]])ob('st',x,y,.5,1.3,1.4,0),obs[obs.length-1].rot=r;
    for(const [x,y]of[[25.8,13.6],[14.2,14]])ob('tv',x,y,.35,.8,1);
    for(const [x,y]of[[5,15],[9,3],[29,12],[29,19],[14,28],[18,37],[33,45]])ob('ln',x,y+.5,0,.7,1,1.25);
    for(const [x,y]of[[2.5,27.5],[20,30.5],[46.5,43],[13,17.5],[30.5,45.5]])ob('mz',x,y,.22,.6,.9);
    for(const [ox,oy]of[[-1.7,-2.7],[-1.35,-3],[-2,-2.4],[1.7,-2.7],[1.45,-2.9],[1.9,-2.45],[-1.7,2.7],[-1.9,2.45],[-1.45,2.9],[1.7,2.7],[1.9,2.45],[1.45,2.9]])ob('_qc',24+ox*.9,24+oy*.9,.26,1,1);
    for(const [x,y]of CITIES.pa.apes)ob('_ap',x,y,.5,1,1)}});
}

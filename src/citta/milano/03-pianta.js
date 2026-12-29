import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {pen, skin, isolati, furnish, miniDoor, miniCars} from '../piante/01-comune.js';
import {snapWalls} from '../bologna/01-pianta.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Milano: the Duomo facing west onto its square, the Galleria up to La Scala, Cordusio, via Dante, via Torino ----------
furnish(CITIES.mi,{seed:303,props:{views:[[37,43,0],[36,39,-1.57],[19,31,-1.57],[14,55,1.57],[57,65,-1.57],[10,14,-1.9]],w:66,h:68,tramRow:52,tr:52,
  lanes:[{y:50.5,dir:1},{y:51.5,dir:-1}],laneMid:52,laneSafe:[49.55,53.45],
  mpos:[45,43],parked:[[58.5,36.5,'suv',0],[48,47.4,'taxi',0],[32,48.4,'lambo',0]],zebra:[8.5,28.5,38.5,54.5],
  vaultH:(x,y)=>((x>=35&&x<=37&&y>=29&&y<=38)||(y>=32&&y<=33&&x>=32&&x<=40))?2.8:1,
  covSun:(x,y)=>((x>=35&&x<=37&&y>=29&&y<=38)||(y>=32&&y<=33&&x>=32&&x<=40))?.66:.25,
  build(){const {m,set,rect,street,portico}=pen();
    // ---- the centre: Scala, Galleria, Duomo, Palazzo Reale
    rect(33,23,40,27,'q');rect(35,21,39,22,'Z');                     // Piazza della Scala and the theatre
    rect(35,28,37,38,'p');rect(32,32,40,33,'p');rect(31,39,43,39,'p');   // Galleria Vittorio Emanuele II, the northern porticoes
    rect(32,40,44,48,'q');rect(45,39,50,46,'M');set(45,43,'X');rect(36,46,43,48,'Z');   // Piazza del Duomo, the Duomo, Palazzo Reale
    rect(45,37,56,38);rect(51,39,56,49);rect(44,47,56,49);           // the streets all round the Duomo
    portico([[44,37],[54,36],[61,34]],2);rect(60,31,64,36,'q');      // Corso Vittorio Emanuele to San Babila
    street([[45,33],[62,33]],1);street([[44,25],[61,31]],1);street([[43,25],[43,37]],1);
    street([[40,23],[48,14]],2);street([[61,31],[49,15]],2);street([[48,14],[50,15]],1);street([[50,22],[58,17]],1);street([[54,25],[62,20]],1);street([[45,19],[54,25]],1);   // Manzoni, Montenapoleone, Spiga
    street([[34,24],[31,14]],2);street([[23,19],[31,19]],1);street([[24,19],[24,42]],1);street([[23,14],[39,14]],1);   // Brera
    // ---- the Castello Sforzesco, and behind it the Parco Sempione with the Arco della Pace
    rect(2,2,21,18,'q');rect(11,8,14,11,'W');set(5,3,'Z');set(5,4,'Z');set(9,3,'Z');set(9,4,'Z');
    rect(16,20,22,27,'Z');rect(15,19,23,19,'q');rect(15,19,15,28);rect(23,19,23,28);rect(15,28,23,32,'q');
    // ---- via Dante, Cordusio, the old lanes and via Torino
    rect(24,40,29,44,'q');street([[29,42],[32,43]],3);portico([[25,40],[17,31]],2);
    street([[16,31],[16,46]],1);street([[16,46],[25,42]],1);street([[16,37],[23,42]],1);street([[29,25],[33,25]],1);street([[29,25],[26,40]],1);street([[24,33],[32,33]],1);
    street([[27,44],[35,50],[34,54],[25,58]],2);street([[18,58],[44,58]],1);street([[18,46],[18,58]],1);street([[27,45],[22,58]],1);
    street([[41,49],[41,58]],2);street([[44,48],[48,58]],1);street([[55,49],[61,58]],2);street([[56,42],[64,42]],1);street([[64,36],[64,49]],1);street([[48,58],[61,58]],1);
    // ---- Sant'Ambrogio and corso Magenta
    rect(3,35,7,41,'Z');rect(2,42,9,45,'q');street([[2,22],[2,48]],1);street([[2,33],[16,33]],1);street([[9,33],[9,48]],1);street([[2,47],[18,47]],1);street([[2,22],[15,24]],1);
    // ---- Porta Romana at the end of its corso
    street([[46,53],[55,61]],2);street([[61,53],[61,61]],1);rect(50,59,63,66,'q');set(55,62,'Z');set(55,63,'Z');set(59,62,'Z');set(59,63,'Z');
    // ---- the Navigli: the Darsena, Naviglio Grande and Pavese, Porta Ticinese, the columns of San Lorenzo
    rect(1,54,21,66,'q');rect(9,56,18,60,'W');rect(1,59,8,60,'W');rect(13,61,14,66,'W');
    rect(4,59,5,60);rect(13,63,14,63);                                // two footbridges
    set(21,57,'Z');set(21,60,'Z');rect(22,62,31,65,'q');for(const x of[23,25,27,29])set(x,63,'Z');
    street([[5,53],[5,55]],1);street([[20,53],[20,55]],1);street([[30,58],[30,62]],2);street([[21,59],[27,58]],2);
    rect(1,49,64,49);rect(1,50,64,52,'=');rect(1,53,64,53);          // the tram street: two lanes of traffic
    return isolati(skin(m,909,'f','j','v','b'),'fjvb')},
  start:{x:13.5,y:16.5,a:-2.2},menu:{x:37,y:43.5,a:0},exit:{x:45,y:43.5,label:'Duomo'},
  signs:[[53,20,['VIA','MONTENAPOLEONE']],[32,24,['PIAZZA','DELLA SCALA']],[38,39,['GALLERIA','V. EMANUELE II']],[31,42,['PIAZZA','DEL DUOMO']],[50,34,['CORSO','V. EMANUELE']],[46,16,['VIA','MANZONI']],[20,33,['VIA','DANTE']],[28,39,['PIAZZA','CORDUSIO']],[30,50,['VIA','TORINO']],[64,35,['PIAZZA','SAN BABILA']],[22,12,['PARCO','SEMPIONE']],[1,56,['NAVIGLIO','GRANDE']],[22,61,['COLONNE DI','S. LORENZO']],[10,41,['PIAZZA','S. AMBROGIO']],[52,58,['PORTA','ROMANA']],[47,55,['CORSO DI','PORTA ROMANA']]],
  graf:[[28,54,['MILANO','DA BERE']],[44,54,['FRA, CHE','GUARDI?']],[38,13,['APERITIVO','ALLE 18']],[25,22,['NEBBIA IN','VAL PADANA']],[60,21,['MILANO NON','SI FERMA']],[52,48,['SCIURA','ATTENTA']]],
  lights:[[44,43.5,5,.6],[36,32,6,.5]],
  npcs:[[50,16.3,58,27],[45,25.5,60,31],[46,36.5,59,35],[33,25,39,25],[36,29,36,38],[33,45,43,45]],
  mini(mg,s){mg.fillStyle='#5a8a46';mg.fillRect(2*s,2*s,20*s,17*s);mg.fillStyle='#3a86a8';mg.fillRect(9*s,56*s,10*s,5*s);mg.fillRect(1*s,59*s,8*s,2*s);mg.fillRect(13*s,61*s,2*s,6*s);mg.fillStyle='#f0ece4';mg.fillRect(45*s,39*s,6*s,8*s);mg.fillStyle='#b0583a';mg.fillRect(16*s,20*s,7*s,8*s);miniDoor(mg,s,stato.C);miniCars(mg,s)}},
  coll:[[2,2],[20,3],[2,65],[62,65],[63,20],[3,23],[40,65]],
  foes:[['z',13],['i',10],['c',8]],pick:[['h',7],['r',6],['sp',2],['a',22]],lamps:36,
  obs:null});
snapWalls(CITIES.mi);
}

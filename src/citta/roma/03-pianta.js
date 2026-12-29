import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {hsh} from '../../motore/03b-carica-mappa.js';
import {rmTunnel, rmColo} from './01-dati.js';
import {pen, skin, furnish, miniDoor, miniCars} from '../piante/01-comune.js';

// one colour for each building, three cells wide, so that neighbours read as different houses
const isolati=m=>{for(let y=0;y<m.length;y++)for(let x=0;x<m[y].length;x++)if('abcd'.includes(m[y][x]))m[y][x]='abcd'[(hsh(x/3|0,y/3|0)>>>5)%4];return m};

// run once, in the order listed in main.js
export function avvia(){
// ---------- Roma: the Fori run west-east from Piazza Venezia to the Colosseum; the Corso climbs to Trevi ----------
furnish(CITIES.rm,{seed:404,props:{views:[[37.5,8,1.57],[29.3,14.4,.9],[21.5,27,-1.57],[50,39,.8],[14,12,3.6],[48.5,12,-1.57]],w:67,h:54,
  lanes:[{y:30.5,dir:1},{y:31.5,dir:-1}],laneMid:31,laneSafe:[29.45,32.55],
  colo:[58.5,46.5],arco:[52,51],trevi:[49,15],parked:[[40,26.4,'taxirm',0],[24,42.9,'panda',0],[55,29.4,'suv',0]],zebra:[16,31,44],
  build(){const {m,set,rect,street,portico}=pen();
    rect(5,1,14,8,'q');                                                               // the gardens round Castel Sant'Angelo
    const river=[[19,0],[18,5],[12,9],[8,15],[7,24],[8,32],[12,40],[18,46],[20,53]];  // the Tevere
    for(let i=0;i+1<river.length;i++){const [ax,ay]=river[i],[bx,by]=river[i+1];for(let k=0;k<=24;k++){const x=ax+(bx-ax)*k/24,y=ay+(by-ay)*k/24;
      for(let yy=Math.floor(y)-2;yy<=y+2;yy++)for(let xx=Math.floor(x)-2;xx<=x+2;xx++)if(Math.hypot(xx+.5-x,yy+.5-y)<=1.8)set(xx,yy,'W')}}
    rect(7,2,11,6,'Z');                                                               // Castel Sant'Angelo
    street([[1,4],[5,4]],2);street([[1,10],[4,9],[6,8]],1);street([[3,8],[3,52]],1);    // Borgo, then Trastevere across the river
    for(const y of[18,38,46])street([[1,y],[4,y]],1);
    rect(7,12,17,12);rect(7,8,7,12);                                                  // Ponte Sant'Angelo
    rect(3,45,21,45);                                                                 // Ponte Sisto
    street([[23,1],[22,6],[15,11],[12,16],[11,24],[12,31],[15,38],[21,44],[23,52]],1);   // the Lungotevere
    street([[13,15],[27,15]],1);street([[11,26],[19,26]],1);street([[15,20],[15,35]],1);street([[13,21],[17,21]],1);   // Coronari, Governo Vecchio
    rect(19,16,23,27,'q');rect(17,20,18,23,'Z');                                      // Piazza Navona and Sant'Agnese
    set(21,17,'Z');rect(21,21,21,22,'Z');set(21,26,'Z');                              // its three fountains
    street([[25,13],[25,29]],1);street([[23,19],[27,19]],1);street([[22,3],[37,3]],1);street([[24,9],[37,9]],1);street([[30,3],[30,13]],1);
    rect(27,14,35,17,'q');rect(28,18,34,24,'Z');set(31,15,'Z');                       // Piazza della Rotonda and the Pantheon
    street([[27,18],[27,25]],1);street([[35,18],[35,25]],1);street([[25,25],[37,25]],1);
    street([[37,3],[37,29]],2);                                                       // Via del Corso
    rect(33,1,42,5,'q');set(37,2,'Z');                                                // Piazza del Popolo and its obelisk
    rect(45,7,52,10,'q');rect(45,2,51,6,'Z');set(48,8,'Z');street([[38,9],[45,9]],1);street([[52,8],[58,8]],1);   // Piazza di Spagna, the Steps, via Condotti
    rect(45,15,52,20,'q');for(let x=45;x<=52;x++)set(x,14,'V');rect(46,15,51,16,'W');   // Fontana di Trevi
    street([[38,12],[65,12]],1);street([[38,22],[53,22]],1);street([[43,3],[43,22]],1);street([[53,2],[53,28]],1);street([[43,1],[53,1],[65,3]],1);
    street([[52,18],[65,18]],1);street([[59,3],[59,28]],1);street([[64,3],[64,28]],1);street([[53,26],[65,23]],1);      // Quirinale and Monti
    rect(1,29,65,29,'.');rect(1,30,65,31,'=');rect(1,32,65,32,'.');                   // Corso Vittorio Emanuele, then via Nazionale
    rect(35,25,48,28,'q');rect(35,33,48,34,'q');rect(37,35,45,39,'Z');                // Piazza Venezia and the Altare della Patria
    street([[36,33],[36,43]],1);street([[47,33],[47,40]],1);street([[36,42],[47,42]],1);
    street([[13,35],[35,35]],1);street([[16,43],[35,43]],1);street([[22,32],[22,35]],1);street([[29,32],[29,52]],1);street([[35,35],[35,52]],1);
    rect(18,37,25,41,'q');set(21,39,'Z');street([[21,35],[21,37]],1);street([[21,41],[21,43]],1);   // Campo de' Fiori
    rect(30,36,34,40,'q');                                                            // Largo Argentina
    street([[47,33],[50,38],[54,41]],4);                                              // Via dei Fori Imperiali
    rect(38,44,47,50,'q');street([[35,47],[38,47]],2);                                // the Roman Forum
    rect(50,39,65,52,'q');street([[47,47],[50,47]],2);
    for(let y=39;y<=52;y++)for(let x=50;x<stato.MW;x++)if(rmColo(x,y))m[y][x]='K';set(53,46,'X');   // the Colosseum, its door facing the Fori
    street([[24,52],[65,52]],1);street([[24,45],[24,52]],1);
    return isolati(skin(m,1212,'a','b','c','d'))},
  start:{x:37.5,y:5.5,a:Math.PI/2},menu:{x:29.3,y:14.4,a:.9},exit:{x:53,y:46.5,label:'Colosseo'},
  signs:[[36,7,['VIA','DEL CORSO']],[44,14,['FONTANA','DI TREVI']],[44,7,['PIAZZA','DI SPAGNA']],[19,15,['PIAZZA','NAVONA']],[27,13,['PIAZZA DELLA','ROTONDA']],[34,28,['PIAZZA','VENEZIA']],[18,33,['CORSO VITTORIO','EMANUELE II']],[18,42,['CAMPO','DE’ FIORI']],[14,11,['LUNGOTEVERE','']],[34,5,['PIAZZA','DEL POPOLO']],[46,37,['VIA DEI FORI','IMPERIALI']],[55,26,['VIA','NAZIONALE']]],
  graf:[[28,33,['BUCHE: 3','ROMA: 0']],[24,30,['DAJE','ROMA']],[26,16,['LA CARBONARA','CO LA PANNA?']],[54,7,['ATAC:','FORSE PASSA']],[30,26,['IL 64','NUN PASSA']],[44,23,['AHÓ','GUARDA LÀ']]],
  extraTex(ct){for(const y of[30,31])for(const x of[0,stato.MW-1])ct.set(y*stato.MW+x,rmTunnel())},
  tex0:CITIES.rm.tex0||CITIES.rm.tex,
  tex(){const T=this.tex0();T.WT.M=[stato.rmFacade('#f0e8d8','portone')];return T},
  ht:{V:4.6,K:5,X:5,M:4.4},wh:{a:3,b:3,c:3,d:3,V:4.6,K:5,X:5,M:4.4,W:.4},full:'VKXM',
  buche:[[37.4,12.5],[37.8,21.5],[25.5,15.5],[22.5,35.5],[29.5,44],[18.5,30.6],[33.6,31.5],[44.5,30.4],[57,31.6],[43.5,18],[59.5,15],[16,26.5],[53.5,24],[47.5,9.5],[12.5,30.5],[36.5,47]],
  bins:[[26,3.5],[41,12.5],[55,18.5],[31,43.5],[14,35.5],[45,22.5],[62,12.5],[26,52.5],[3.5,26],[32,25.5]],
  mini(mg,s){mg.fillStyle='#d8c8a0';for(let y=39;y<stato.MH;y++)for(let x=50;x<stato.MW;x++)if(rmColo(x,y))mg.fillRect(x*s,y*s,s,s);mg.fillStyle='#e8dcc0';mg.fillRect(45*s,14*s,8*s,s);mg.fillRect(37*s,35*s,9*s,5*s);mg.fillRect(28*s,18*s,7*s,7*s);mg.fillRect(7*s,2*s,5*s,5*s);
    mg.fillStyle='#1a1a1a';for(const [x,y]of stato.C.buche)mg.fillRect(x*s-1,y*s-1,2,2);miniDoor(mg,s,stato.C);miniCars(mg,s)}},
  coll:[[1,4],[3,51],[64,3],[64,51],[24,51],[41,2],[3,38]],
  foes:[['cg',11],['ce',9],['ga',12]],pick:[['h',5],['r',5],['sp',2],['e',4],['a',19]],lamps:30,
  obs(ob){for(const [x,y]of CITIES.rm.bins)ob('cs',x,y,.3,.6,.8);
    for(const [x,y]of[[29,14.5],[33,14.5],[35.5,28],[47,25.5],[38.5,4]])ob('ns',x,y,.12,.5,.4);
    for(const [x,y]of[[5.5,7],[13,2],[50.5,40],[64.5,40],[64.5,51],[39,44.5],[46.5,49.5],[46.5,25.5],[36.5,25.5],[34,1.6],[41.5,4.5]])ob('pi',x,y,.18,3.2,2.4);
    for(const x of[40,43,46])for(const y of[45.5,49])ob('cl',x,y,.2,1,1);
    for(const [x,y]of[[31,37],[33,39]])ob('cl',x,y,.2,1,1);
    ob('fm',24.5,29.4,0,1.4,.5);ob('fm',48,32.9,0,1.4,.5);
    for(const [x,y]of[[15,24],[25,22],[35,21],[14,35]])ob('ln',x,y+.5,0,.7,1,1.25)}});
}

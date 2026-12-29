import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {pen, skin, isolati, furnish, miniDoor} from '../piante/01-comune.js';

// run once, in the order listed in main.js
export function avvia(){
// ---------- Napoli: Quartieri Spagnoli, Toledo, the Galleria, Plebiscito, the harbour and Castel dell'Ovo on its spit of land ----------
furnish(CITIES.na,{seed:202,props:{views:[[6.5,3,1.57],[16.5,12,1.57],[17,31,3.14],[23.5,40,1.57],[28,40,1.2],[20,31,3.14]],w:48,h:50,ht:{D:4,C:2.5,X:2.5,M:3.6},wh:{n:2,r:2,k:2,e:2,D:4,C:2.5,X:2.5,M:3.6,W:.4},full:'DCXM',backs:'D',
  mpos:{church:[7,31],castle:[24,48.5]},seaY:44,
  vaultH:(x,y)=>x>=19&&y>=15&&y<=21?2.6:1,covSun:(x,y)=>x>=19&&y<=21?.62:.22,
  balconi:4,
  build(){const {m,set,rect,street,portico}=pen();
    for(const x of[3,6,9,12])street([[x,1],[x,19]]);for(const y of[2,5,8,11,14,17])street([[2,y],[15,y]]);   // the grid of the Quartieri Spagnoli
    rect(15,1,17,23);                                               // Via Toledo
    street([[17,3],[47,3]],1);street([[17,8],[29,8]],1);street([[24,3],[24,16]],1);street([[29,3],[31,11]],1);    // Spaccanapoli and Via Santa Brigida
    rect(19,17,28,19,'p');rect(22,15,24,22,'p');street([[17,18],[19,18]],1);                                        // Galleria Umberto I
    rect(31,10,41,17,'q');street([[29,3],[36,10]],2);                                                              // Piazza Municipio
    rect(33,12,36,14,'Z');                                                                                          // the Maschio Angioino
    street([[17,23],[23,22],[31,17]],2);                                                                            // Via San Carlo
    rect(15,23,21,25,'q');                                                                                          // Piazza Trieste e Trento
    // ---- Piazza del Plebiscito: the half-moon colonnade round San Francesco di Paola, Palazzo Reale in front of it
    rect(12,25,22,37,'q');
    for(let y=23;y<=39;y++)for(let x=4;x<12;x++){const e=(rx,ry)=>((x+.5-12)/rx)**2+((y+.5-31.5)/ry)**2;if(e(5,6.5)<=1)set(x,y,'q');else if(e(6.3,7.8)<=1)set(x,y,'Z')}
    rect(5,28,6,34,'D');set(7,31,'q');set(12,28,'Z');set(12,34,'Z');        // the church and the two kings on horseback
    rect(23,26,29,36,'Z');                                                  // Palazzo Reale
    rect(23,24,28,25,'Z');                                                  // Teatro San Carlo, beside the palace
    // ---- Piazza del Gesu Nuovo and the Duomo
    rect(19,4,23,4,'q');set(19,4,'Z');rect(19,5,23,7,'Z');                     // the spire stands to one side, clear of the church door
    street([[38,3],[38,10]],1);street([[46,3],[46,10],[41,14]],1);rect(39,4,45,5,'q');rect(40,6,45,9,'Z');
    street([[36,17],[32,26],[31,37],[33,40]],2);                                                                    // Via Acton
    street([[15,24],[10,22],[4,24],[2,30],[2,40]],1);street([[2,23],[2,33]],1);street([[3,38],[3,42]],1);street([[2,37],[7,37]],1);    // Via Chiaia and Pizzofalcone
    street([[4,38],[8,40],[17,39],[22,38]],1);street([[13,37],[13,42]],1);street([[18,37],[18,42]],1);
    street([[21,37],[24,40],[24,42]],2);street([[22,38],[30,39],[33,40]],2);street([[29,37],[29,42]],1);           // Via Santa Lucia, Via Cesario Console
    rect(23,24,28,25,'Z');                                                                                          // Teatro San Carlo, beside the palace
    rect(1,42,33,43);                                                                                               // the Lungomare, Via Partenope
    rect(0,44,47,49,'W');                                                                                           // the gulf
    for(let y=18;y<=43;y++)for(let x=34;x<=47;x++)if(x>=34+(y<26?26-y:0))set(x,y,'W');                              // the harbour, Molo Beverello
    rect(30,30,42,31,'.');                                                                                          // the Molo San Vincenzo
    rect(20,47,28,49,'C');rect(23,44,25,46,'.');set(23,47,'X');                                                     // Castel dell'Ovo at the end of the causeway
    return isolati(skin(m,777,'n','r','k','e'),'nrke')},
  start:{x:6.5,y:2.5,a:Math.PI/2},menu:{x:18.5,y:31.5,a:Math.PI},exit:{x:23.5,y:47,label:"Castel dell'Ovo"},
  signs:[[18,6,['VIA','TOLEDO']],[4,0,['QUARTIERI','SPAGNOLI']],[21,2,['SPACCA','NAPOLI']],[14,27,['PIAZZA DEL','PLEBISCITO']],[20,16,['GALLERIA','UMBERTO I']],[30,13,['PIAZZA','MUNICIPIO']],[4,22,['VIA','CHIAIA']],[18,3,['PIAZZA','DEL GESÙ']],[39,3,['IL DUOMO','SAN GENNARO']],[26,37,['SANTA','LUCIA']],[16,41,['VIA','PARTENOPE']]],
  graf:[[18,11,['FORZA','NAPOLI']],[7,6,['D10S','10']],[18,27,['IL CASCO?','NUN SERVE']],[20,40,['VEDI NAPOLI','E POI FUJE']],[30,20,['PARCHEGGIO','IN 3ª FILA']],[10,13,['O VESUVIO','RUTTA']]],
  tex0:CITIES.na.tex0||CITIES.na.tex,
  tex(){const T=this.tex0();T.WT.M=[stato.napFacade('#b06a4a','shut')];return T},
  extraTex(ct){},
  arch:(x,y)=>x<18?stato.ARCH[0]:stato.ARCH[1],
  lights:[[23.5,45.5,3.5,1.1],[23.5,18,6,.5],[16,31,4,.6]],
  mini(mg,s){mg.fillStyle='#c9a86a';mg.fillRect(20*s,47*s,9*s,3*s);mg.fillStyle='#e8e0d0';mg.fillRect(5*s,28*s,2*s,7*s);mg.fillRect(19*s,5*s,5*s,3*s);mg.fillRect(40*s,6*s,6*s,4*s);mg.fillRect(23*s,26*s,7*s,11*s);mg.fillStyle='#8a7a6a';mg.fillRect(33*s,12*s,4*s,3*s);mg.fillRect(24*s,26*s,6*s,9*s);miniDoor(mg,s,stato.C)}},
  coll:[[3,17],[40,3],[40,11],[41,31],[2,40],[18,42],[25,17]],
  foes:[['s',10],['w',7],['u',9],['r',6]],pick:[['h',6],['r',5],['sp',2],['a',13]],lamps:16,lamp:'L',
  obs(ob){for(const [x,y]of[[3.8,3.5],[6.8,9.5],[9.8,6.5],[12.8,12.5],[2.2,14.8]])ob('mz',x,y,.22,.6,.9);
    for(const [x,y]of[[12,27.6],[21.5,34.5]])ob('cn',x,y,.5,1.9,1);for(const [x,y]of[[5,42.2],[9,42.2],[14,42.2],[27,42.2],[31,42.2]])ob('pm',x,y,.2,2.3,1.4);
    for(const y of[3.5,7.5,11.5,15.5,19.5])ob('fe',16.5,y,0,.45,3,1.6);
    for(const y of[2,5,8,11,14,17])for(const x of[4.5,7.5,10.5,13.5])ob('ln',x,y+.5,0,.7,1,1.25)}});
}

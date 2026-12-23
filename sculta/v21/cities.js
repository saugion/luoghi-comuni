// ---------- Bologna: Rizzoli and the tram, the Two Towers with the five streets fanning out, Piazza Maggiore, the Quadrilatero ----------
furnish(CITIES.bo,{seed:101,props:{views:[[16.5,21,1.57],[25,29,0],[14.5,39,1.57],[33,29,-.3],[43,21.5,-.75],[24,37,0]],w:52,h:58,tr:29,ht:{N:4.4,X:4.4},
  towers:[[38,26],[36,26]],mpos:[14.5,44],wireX:44,expo:1.68,hemiI:2.4,fogF:40,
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
  mini(mg,s){mg.fillStyle='#4a8a3a';mg.fillRect(18*s,2*s,14*s,10*s);mg.fillStyle='#e0a070';for(const [x,y]of C.towers)mg.fillRect(x*s,y*s,s+1,s+1);miniDoor(mg,s,C)}},
  coll:[[2,6],[46,17],[50,40],[46,53],[2,53],[31,41],[23,55]],
  foes:[['m',11],['d',8],['c',10]],pick:[['h',14],['a',16]],lamps:38,
  props_:[['N',15.5,33.5,1,2.3,1.9]],
  obs(ob){const t=29;for(const x of[5,6,11,12,22,23,28,29])ob('B',x+.5,t-.7,.35,.75,1);for(const x of[3,8,9,19,20,25,26,31])ob('B',x+.5,t+1.7,.35,.75,1);
    for(const [x,y]of[[14.4,28.3],[18.6,30.6],[27.4,28.4],[32.6,30.5]])ob('K',x,y,.25,.5,.4)}});

// plaques and graffiti go on the nearest house wall that faces a street
function snapWalls(c){setDims(c);C=c;const m=c.build(),ok=(x,y)=>(c.facades||'abcd').includes(m[y]?.[x])&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>OPEN(m[y+b]?.[x+a]||'#'))&&x>0&&y>0&&x<MW-1&&y<MH-1,used=new Set();
  for(const list of[c.signs,c.graf])for(const g of list){let best=null,bd=1e9;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const d=(x-g[0])**2+(y-g[1])**2;if(d<bd&&!used.has(y*MW+x)&&ok(x,y)){bd=d;best=[x,y]}}if(best){g[0]=best[0];g[1]=best[1];used.add(best[1]*MW+best[0])}}}
// ---------- Napoli: Quartieri Spagnoli, Toledo, the Galleria, Plebiscito, the harbour and Castel dell'Ovo on its spit of land ----------
furnish(CITIES.na,{seed:202,props:{views:[[6.5,3,1.57],[16.5,12,1.57],[17,31,3.14],[23.5,40,1.57],[28,40,1.2],[20,31,3.14]],w:48,h:50,ht:{D:4,C:2.5,X:2.5,M:3.6},wh:{n:2,r:2,k:2,e:2,D:4,C:2.5,X:2.5,M:3.6,W:.4},full:'DCXM',
  mpos:{church:[7,31],castle:[24,48.5]},seaY:44,
  vaultH:(x,y)=>x>=19&&y>=15&&y<=21?2.6:1,covSun:(x,y)=>x>=19&&y<=21?.62:.22,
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
    rect(19,4,23,4,'q');set(21,4,'Z');rect(19,5,23,7,'Z');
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
    return skin(m,777,'n','r','k','e')},
  start:{x:6.5,y:2.5,a:Math.PI/2},menu:{x:18.5,y:31.5,a:Math.PI},exit:{x:23.5,y:47,label:"Castel dell'Ovo"},
  signs:[[18,6,['VIA','TOLEDO']],[4,0,['QUARTIERI','SPAGNOLI']],[21,2,['SPACCA','NAPOLI']],[14,27,['PIAZZA DEL','PLEBISCITO']],[20,16,['GALLERIA','UMBERTO I']],[30,13,['PIAZZA','MUNICIPIO']],[4,22,['VIA','CHIAIA']],[18,3,['PIAZZA','DEL GESÙ']],[39,3,['IL DUOMO','SAN GENNARO']],[26,37,['SANTA','LUCIA']],[16,41,['VIA','PARTENOPE']]],
  graf:[[18,11,['FORZA','NAPOLI']],[7,6,['D10S','10']],[18,27,['IL CASCO?','NUN SERVE']],[20,40,['VEDI NAPOLI','E POI FUJE']],[30,20,['PARCHEGGIO','IN 3ª FILA']],[10,13,['O VESUVIO','RUTTA']]],
  tex0:CITIES.na.tex0||CITIES.na.tex,
  tex(){const T=this.tex0();T.WT.M=[napFacade('#b06a4a','shut')];return T},
  extraTex(ct){},
  arch:(x,y)=>x<18?ARCH[0]:ARCH[1],
  lights:[[23.5,45.5,3.5,1.1],[23.5,18,6,.5],[16,31,4,.6]],
  mini(mg,s){mg.fillStyle='#c9a86a';mg.fillRect(20*s,47*s,9*s,3*s);mg.fillStyle='#e8e0d0';mg.fillRect(5*s,28*s,2*s,7*s);mg.fillRect(19*s,5*s,5*s,3*s);mg.fillRect(40*s,6*s,6*s,4*s);mg.fillRect(23*s,26*s,7*s,11*s);mg.fillStyle='#8a7a6a';mg.fillRect(33*s,12*s,4*s,3*s);mg.fillRect(24*s,26*s,6*s,9*s);miniDoor(mg,s,C)}},
  coll:[[3,17],[40,3],[40,11],[41,31],[2,40],[18,42],[25,17]],
  foes:[['s',10],['w',7],['u',9],['r',6]],pick:[['h',7],['r',6],['a',13]],lamps:16,lamp:'L',
  obs(ob){for(const [x,y]of[[3.8,3.5],[6.8,9.5],[9.8,6.5],[12.8,12.5],[2.2,14.8]])ob('mz',x,y,.22,.6,.9);
    for(const [x,y]of[[12,27.6],[21.5,34.5]])ob('cn',x,y,.5,1.9,1);for(const [x,y]of[[5,42.2],[9,42.2],[14,42.2],[27,42.2],[31,42.2]])ob('pm',x,y,.2,2.3,1.4);
    for(const y of[3.5,7.5,11.5,15.5,19.5])ob('fe',16.5,y,0,.45,3,1.6);
    for(const y of[2,5,8,11,14,17])for(const x of[4.5,7.5,10.5,13.5])ob('ln',x,y+.5,0,.7,1,1.25)}});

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
    return skin(m,909,'f','j','v','b')},
  start:{x:13.5,y:16.5,a:-2.2},menu:{x:37,y:43.5,a:0},exit:{x:45,y:43.5,label:'Duomo'},
  signs:[[53,20,['VIA','MONTENAPOLEONE']],[32,24,['PIAZZA','DELLA SCALA']],[38,39,['GALLERIA','V. EMANUELE II']],[31,42,['PIAZZA','DEL DUOMO']],[50,34,['CORSO','V. EMANUELE']],[46,16,['VIA','MANZONI']],[20,33,['VIA','DANTE']],[28,39,['PIAZZA','CORDUSIO']],[30,50,['VIA','TORINO']],[64,35,['PIAZZA','SAN BABILA']],[22,12,['PARCO','SEMPIONE']],[1,56,['NAVIGLIO','GRANDE']],[22,61,['COLONNE DI','S. LORENZO']],[10,41,['PIAZZA','S. AMBROGIO']],[52,58,['PORTA','ROMANA']],[47,55,['CORSO DI','PORTA ROMANA']]],
  graf:[[28,54,['MILANO','DA BERE']],[44,54,['FRA, CHE','GUARDI?']],[38,13,['APERITIVO','ALLE 18']],[25,22,['NEBBIA IN','VAL PADANA']],[60,21,['MILANO NON','SI FERMA']],[52,48,['SCIURA','ATTENTA']]],
  lights:[[44,43.5,5,.6],[36,32,6,.5]],
  npcs:[[50,16.3,58,27],[45,25.5,60,31],[46,36.5,59,35],[33,25,39,25],[36,29,36,38],[33,45,43,45]],
  mini(mg,s){mg.fillStyle='#5a8a46';mg.fillRect(2*s,2*s,20*s,17*s);mg.fillStyle='#3a86a8';mg.fillRect(9*s,56*s,10*s,5*s);mg.fillRect(1*s,59*s,8*s,2*s);mg.fillRect(13*s,61*s,2*s,6*s);mg.fillStyle='#f0ece4';mg.fillRect(45*s,39*s,6*s,8*s);mg.fillStyle='#b0583a';mg.fillRect(16*s,20*s,7*s,8*s);miniDoor(mg,s,C);miniCars(mg,s)}},
  coll:[[2,2],[20,3],[2,65],[62,65],[63,20],[3,23],[40,65]],
  foes:[['z',13],['i',10],['c',8]],pick:[['h',8],['r',7],['a',22]],lamps:36,
  obs:null});
snapWalls(CITIES.mi);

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
    for(let y=39;y<=52;y++)for(let x=50;x<MW;x++)if(rmColo(x,y))m[y][x]='K';set(53,46,'X');   // the Colosseum, its door facing the Fori
    street([[24,52],[65,52]],1);street([[24,45],[24,52]],1);
    return skin(m,1212,'a','b','c','d')},
  start:{x:37.5,y:5.5,a:Math.PI/2},menu:{x:29.3,y:14.4,a:.9},exit:{x:53,y:46.5,label:'Colosseo'},
  signs:[[36,7,['VIA','DEL CORSO']],[44,14,['FONTANA','DI TREVI']],[44,7,['PIAZZA','DI SPAGNA']],[19,15,['PIAZZA','NAVONA']],[27,13,['PIAZZA DELLA','ROTONDA']],[34,28,['PIAZZA','VENEZIA']],[18,33,['CORSO VITTORIO','EMANUELE II']],[18,42,['CAMPO','DE’ FIORI']],[14,11,['LUNGOTEVERE','']],[34,5,['PIAZZA','DEL POPOLO']],[46,37,['VIA DEI FORI','IMPERIALI']],[55,26,['VIA','NAZIONALE']]],
  graf:[[28,33,['BUCHE: 3','ROMA: 0']],[24,30,['DAJE','ROMA']],[26,16,['LA CARBONARA','CO LA PANNA?']],[54,7,['ATAC:','FORSE PASSA']],[30,26,['IL 64','NUN PASSA']],[44,23,['AHÓ','GUARDA LÀ']]],
  extraTex(ct){for(const y of[30,31])for(const x of[0,MW-1])ct.set(y*MW+x,rmTunnel())},
  tex0:CITIES.rm.tex0||CITIES.rm.tex,
  tex(){const T=this.tex0();T.WT.M=[rmFacade('#f0e8d8','portone')];return T},
  ht:{V:4.6,K:5,X:5,M:4.4},wh:{a:3,b:3,c:3,d:3,V:4.6,K:5,X:5,M:4.4,W:.4},full:'VKXM',
  buche:[[37.4,12.5],[37.8,21.5],[25.5,15.5],[22.5,35.5],[29.5,44],[18.5,30.6],[33.6,31.5],[44.5,30.4],[57,31.6],[43.5,18],[59.5,15],[16,26.5],[53.5,24],[47.5,9.5],[12.5,30.5],[36.5,47]],
  bins:[[26,3.5],[41,12.5],[55,18.5],[31,43.5],[14,35.5],[45,22.5],[62,12.5],[26,52.5],[3.5,26],[32,25.5]],
  mini(mg,s){mg.fillStyle='#d8c8a0';for(let y=39;y<MH;y++)for(let x=50;x<MW;x++)if(rmColo(x,y))mg.fillRect(x*s,y*s,s,s);mg.fillStyle='#e8dcc0';mg.fillRect(45*s,14*s,8*s,s);mg.fillRect(37*s,35*s,9*s,5*s);mg.fillRect(28*s,18*s,7*s,7*s);mg.fillRect(7*s,2*s,5*s,5*s);
    mg.fillStyle='#1a1a1a';for(const [x,y]of C.buche)mg.fillRect(x*s-1,y*s-1,2,2);miniDoor(mg,s,C);miniCars(mg,s)}},
  coll:[[1,4],[3,51],[64,3],[64,51],[24,51],[41,2],[3,38]],
  foes:[['cg',11],['ce',9],['ga',12]],pick:[['h',6],['r',6],['e',4],['a',19]],lamps:30,
  obs(ob){for(const [x,y]of CITIES.rm.bins)ob('cs',x,y,.3,.6,.8);
    for(const [x,y]of[[29,14.5],[33,14.5],[35.5,28],[47,25.5],[38.5,4]])ob('ns',x,y,.12,.5,.4);
    for(const [x,y]of[[5.5,7],[13,2],[50.5,40],[64.5,40],[64.5,51],[39,44.5],[46.5,49.5],[46.5,25.5],[36.5,25.5],[34,1.6],[41.5,4.5]])ob('pi',x,y,.18,3.2,2.4);
    for(const x of[40,43,46])for(const y of[45.5,49])ob('cl',x,y,.2,1,1);
    for(const [x,y]of[[31,37],[33,39]])ob('cl',x,y,.2,1,1);
    ob('fm',24.5,29.4,0,1.4,.5);ob('fm',48,32.9,0,1.4,.5);
    for(const [x,y]of[[15,24],[25,22],[35,21],[14,35]])ob('ln',x,y+.5,0,.7,1,1.25)}});

// ---------- Palermo: the Cassaro crosses via Maqueda at the Quattro Canti; Teatro Massimo to the north, the Cala to the north-east ----------
snapWalls(CITIES.rm);
furnish(CITIES.pa,{seed:505,props:{views:[[24,31,-1.57],[19,13,-1.57],[14,39,-1.57],[24,42,-1.57],[10,22.5,0],[31,30,-.3]],w:52,h:48,
  lanes:[{y:23.5,dir:1},{y:24.5,dir:-1}],laneMid:24,laneSafe:[22.45,25.55],
  qc:[24,24],teatro:[19,8],pret:[31,30],seaX:52,lum:[29,33,37],apes:[[34,13,0],[13,39,0]],expo:.9,sunI:2.6,hemiI:1.35,fogC:0xe4d2b4,
  build(){const {m,set,rect,street,portico}=pen();
    rect(13,3,24,7,'T');set(18,7,'X');set(19,7,'X');rect(12,8,26,14,'q');            // Teatro Massimo and Piazza Verdi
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
    for(let y=22;y<=25;y++){m[y][0]='n';m[y][MW-1]='f'}                               // Porta Nuova and Porta Felice
    rect(3,26,6,29,'Z');                                                              // Palazzo dei Normanni, by Porta Nuova
    rect(26,6,35,8,'q');rect(27,1,33,5,'Z');                                          // Piazza Castelnuovo and the Politeama
    rect(27,35,35,38,'q');rect(28,36,30,37,'Z');rect(32,36,34,37,'Z');               // Piazza Bellini: San Cataldo and the Martorana
    rect(43,26,48,31,'q');set(45,28,'Z');set(45,29,'Z');                               // Piazza Marina and the great ficus
    return skin(m,4242,'a','b','c','d')},
  start:{x:14.5,y:39.5,a:-Math.PI/2},menu:{x:24,y:29,a:-Math.PI/2},exit:{x:19,y:8.2,label:'Teatro Massimo'},
  signs:[[19,8,['TEATRO','MASSIMO']],[22,16,['VIA','MAQUEDA']],[15,21,['CORSO','V. EMANUELE']],[26,20,['QUATTRO','CANTI']],[36,30,['PIAZZA','PRETORIA']],[15,35,['MERCATO','BALLARÒ']],[30,12,['VUCCIRIA','']],[6,9,['IL CAPO','']],[45,32,['LA KALSA','']],[42,10,['LA CALA','']],[37,27,['VIA','ROMA']]],
  graf:[[10,16,['ADDIOPIZZO','']],[28,21,['ARANCINA','È FEMMINA']],[3,33,['PIZZO?','NO GRAZIE']],[21,29,['ROSANERO','PER SEMPRE']],[47,30,['SANTA ROSALIA','PENSACI TU']],[34,44,['TALÌA','CHI SUCCIRI']],[6,44,['CAMURRIA','']]],
  tex0:CITIES.pa.tex0||CITIES.pa.tex,
  tex(){const T=this.tex0();T.WT.M=[paFacade('#d8b880','portone')];return T},
  extraTex(ct){},
  ht:{T:4.2,X:4.2,F:1,n:4,f:4,M:4.6},wh:{a:3,b:3,c:3,d:3,T:4.2,X:4.2,F:1,n:4,f:4,M:4.6,W:.4},full:'TXFnfM',
  moto:[[1.5,22.4,20.5,22.4],[50.5,25.6,28,25.6],[24.5,26.6,24.5,44.5],[13.5,9.5,25.5,9.5],[50.5,22.4,28,22.4],[1.5,25.6,20.5,25.6],[2.5,45.4,44.5,45.4]],
  lights:[],
  mini(mg,s){mg.fillStyle='#e8e2d6';for(let y=25;y<=35;y++)for(let x=26;x<=36;x++)if(paFont(x,y))mg.fillRect(x*s,y*s,s,s);mg.fillStyle='#e2cfa6';mg.fillRect(13*s,3*s,12*s,5*s);mg.fillRect(7*s,18*s,5*s,3*s);miniDoor(mg,s,C);miniCars(mg,s);mg.fillStyle='#f0a060';for(const d of PADOG)mg.fillRect(d.x*s-1,d.y*s-1,3,3)}},
  coll:[[2,2],[41,4],[50,45],[2,45],[46,38],[3,11],[34,18]],
  foes:[['mf',11],['pc',10],['mt',7]],pick:[['h',6],['r',5],['e',3],['a',18]],lamps:26,
  obs(ob){for(const [x,y]of[[13,9],[25,9],[13,13.6],[25,13.6],[27.4,26.4],[35.6,26.4],[27.4,34.6],[35.6,34.6]])ob('pa',x,y,.18,3.4,2.6);
    for(const [x,y]of[[15.5,11.5],[22,11.5]])ob('ki',x,y,.55,2.2,1.4);
    for(const [x,y,r]of[[32,14,0],[35.4,16,1.57],[32,18.4,0],[10.4,35,0],[18,35.4,1.57],[11,39.4,0],[17.6,39,1.57],[8.4,12.6,0]])ob('st',x,y,.5,1.3,1.4,0),obs[obs.length-1].rot=r;
    for(const [x,y]of[[25.8,13.6],[14.2,14]])ob('tv',x,y,.35,.8,1);
    for(const [x,y]of[[5,15],[9,3],[29,12],[29,19],[14,28],[18,37],[33,45]])ob('ln',x,y+.5,0,.7,1,1.25);
    for(const [x,y]of[[2.5,27.5],[20,30.5],[46.5,43],[13,17.5],[30.5,45.5]])ob('mz',x,y,.22,.6,.9);
    for(const [ox,oy]of[[-1.7,-2.7],[-1.35,-3],[-2,-2.4],[1.7,-2.7],[1.45,-2.9],[1.9,-2.45],[-1.7,2.7],[-1.9,2.45],[-1.45,2.9],[1.7,2.7],[1.9,2.45],[1.45,2.9]])ob('_qc',24+ox*.9,24+oy*.9,.26,1,1);
    for(const [x,y]of CITIES.pa.apes)ob('_ap',x,y,.5,1,1)}});

// ---------- Venezia: the reverse S of the Canal Grande, Rialto and Accademia, the rii, Piazza San Marco and the Bacino ----------
const veFlood=(x,y)=>{const c=cell(x,y);return(c==='q'&&x>=21&&x<=37&&y>=21&&y<=32)||(c==='.'&&y>=32&&y<=33&&x>=21)};
furnish(CITIES.ve,{seed:606,props:{views:[[24,24,0],[18.8,17.5,-1.0],[9.5,30,1.57],[38,33,.15],[28,11.5,3.14],[11.5,6,1.57]],w:52,h:46,bpos:[34,24],
  build(){const {m,set,rect,street,portico}=pen(),W='W';
    const canal=[[17,-2],[25,8],[24.5,13],[18,16],[9,20],[4,24],[4,31],[7,36.5],[16,37],[27,37],[34,38]];
    street(canal,3,W);
    for(let y=30;y<MH;y++)for(let x=18;x<MW;x++)if(y>=34||(x>=48&&y>=33))set(x,y,W);                  // Bacino di San Marco
    // calli and campi north of the canal: San Polo and the Rialto markets
    street([[2,2],[14,2]],1);rect(5,8,13,13,'q');street([[2,2],[2,17],[9,13]],1);street([[9,2],[9,8]],1);street([[13,11],[20,11]],1);street([[13,2],[19,9],[20,11]],1);street([[2,8],[5,9]],1);street([[13,12],[14,16],[9,17],[2,17]],1);
    street([[14,2],[14,7],[19,9]],1);rect(17,9,21,11,'q');                                            // the Erbaria
    // east of the canal: Cannaregio's foot, Santa Maria Formosa, Castello
    street([[30,3],[30,11],[29,20]],1);street([[30,4],[49,4]],1);street([[30,11],[38,11]],1);rect(38,14,45,19,'q');street([[37,11],[39,14]],1);street([[49,4],[49,32]],1);
    street([[44,4],[43,14]],1);street([[45,16],[49,16]],1);street([[34,19],[40,18]],1);street([[45,19],[46,27],[48,32]],2);street([[29,5],[27,9],[27,13]],1);
    street([[27,13],[31,15],[34,21]],1);                                                             // the Marzaria, from Rialto to the clock tower
    street([[27,11],[30,11]],1);
    // San Marco side
    street([[22,19],[29,20],[31,15]],1);rect(17,26,23,31,'q');street([[11,23],[17,28]],1);street([[22,25],[24,24]],2);   // Campo Santo Stefano, Larga XXII Marzo
    rect(8,27,13,32,'q');street([[11,23],[11,27]],1);street([[13,23],[22,19]],1);street([[9,34],[9,32]],1);street([[13,30],[17,30]],1);
    street([[8,23],[13,23]],1);street([[16,20],[17,26]],1);street([[20,31],[20,33]],1);street([[13,32],[29,33]],1);
    rect(22,22,33,26,'q');                                                                           // Piazza San Marco
    rect(31,27,33,32,'q');set(31,27,'K');set(31,28,'K');                                              // the Piazzetta and the Campanile
    rect(34,21,37,27,'T');set(34,23,'X');set(34,24,'X');rect(34,20,39,20,'q');set(33,21,'O');set(33,20,'O');   // the Basilica, the Leoncini, the clock tower
    rect(34,28,39,31,'D');                                                                            // Palazzo Ducale
    rect(22,32,49,33,'.');street([[38,20],[40,19]],1);
    rect(40,19,40,31,W);set(40,32,'B');set(40,33,'B');                                                // Rio di Palazzo and the Ponte della Paglia
    // the rii that cut the sestieri, each with its little bridges
    rect(11,1,11,13,W);set(11,2,'B');set(11,9,'B');set(11,12,'B');                                    // Rio di San Polo
    rect(15,19,15,33,W);for(const y of[23,30,32,33])set(15,y,'B');street([[15,30],[17,30]],1);        // Rio di San Moisè
    rect(36,1,36,13,W);set(36,4,'B');set(36,11,'B');rect(36,12,37,13,W);                              // Rio di Santa Maria Formosa
    rect(43,21,51,22,W);set(45,21,'B');set(45,22,'B');set(46,21,'B');set(46,22,'B');set(49,21,'B');set(49,22,'B');   // Rio dei Greci
    // the two big bridges over the Canal Grande
    rect(22,11,28,11,'B');set(21,11,'q');set(29,11,'.');
    rect(9,34,9,40,'B');set(9,33,'.');
    // Dorsoduro: the Accademia, the Zattere and the Salute
    street([[9,40],[9,43],[27,43]],2);street([[3,40],[3,45]],1);street([[3,41],[9,41]],1);rect(22,40,26,42,'q');street([[16,40],[16,45]],1);street([[3,45],[30,45]],1);rect(23,41,25,43,'Z');rect(22,40,26,40,'q');rect(22,41,22,44);rect(26,41,26,44);   // the Salute
    return skin(m,7171,'a','b','c','d')},
  start:{x:2.5,y:3,a:Math.PI/2},menu:{x:23.5,y:24.5,a:0},exit:{x:34,y:24,label:'Basilica di San Marco'},
  signs:[[6,7,['CAMPO','SAN POLO']],[17,8,['ERBARIA','']],[20,13,['RIALTO','']],[31,13,['MARZARIA','S. ZULIAN']],[25,21,['PROCURATIE','VECIE']],[41,13,['CAMPO S. MARIA','FORMOSA']],[20,25,['CAMPO','S. STEFANO']],[10,26,['CAMPO','S. SAMUELE']],[19,21,['CALLE LARGA','XXII MARZO']],[45,31,['RIVA DEI','SCHIAVONI']],[24,39,['CAMPO DE','LA SALUTE']],[13,44,['DORSODURO','']]],
  graf:[[20,12,['NO GRANDI NAVI','']],[8,6,['VENEXIA NO XE','DISNEYLAND']],[44,6,['TOURIST','GO HOME']],[18,24,['SPRITZ','O MORTE']],[47,12,['OSTREGA','']],[29,2,['W SAN MARCO','']],[12,42,['ACQUA ALTA?','BOH']]],
  lights:[],
  npcs:[[5.5,9,13,9],[38.5,15,45,15],[22.5,23,31,23],[22.5,25.5,31,25.5],[17.5,27,23,27],[22.5,32.6,38,32.6]],
  flood:veFlood,
  tourG:[[24,24],[40,16],[19,27],[44,32]],
  sights:[[25,11.5],[9.5,10],[9.5,37],[27,24],[32,30],[44,32.6],[34,20],[41,16],[19,28],[10,29],[24,41],[40,33]],
  gond:[[[17,-4],[25,8],[24.5,13],[18,16],[9,20],[4,24],[4,31],[7,36.5],[16,37],[27,37],[40,41]],[[11.3,1.2],[11.3,13]],[[15.3,19],[15.3,33]],[[40.3,19.5],[40.3,31]],[[24,39],[46,36],[56,37]]],
  poles:[[19.5,3],[25.8,6],[22.6,9],[19,17.5],[10,21.8],[6,28],[12,36],[20,38.8],[30,39],[24,34.4],[31,34.4],[38,34.4],[46,34.4]],
  mini(mg,s){mg.fillStyle='#d8b070';for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(map[y][x]==='B')mg.fillRect(x*s,y*s,s,s);
    mg.fillStyle='#f0e6d0';mg.fillRect(34*s,21*s,4*s,7*s);mg.fillStyle='#e8a090';mg.fillRect(34*s,28*s,6*s,4*s);mg.fillStyle='#b85a3a';mg.fillRect(31*s,27*s,s,2*s);miniDoor(mg,s,C);
    mg.fillStyle='#ffd8b0';for(const t of VTOUR)mg.fillRect(t.x*s-1,t.y*s-1,2,2);mg.fillStyle='#111';for(const g of VGOND)mg.fillRect(g.x*s-2,g.y*s-1,4,2)}},
  coll:[[13,2],[2,16],[49,4],[3,45],[30,45],[45,16],[49,31]],
  foes:[['mv',11],['am',11],['c',7],['u',6]],pick:[['h',5],['r',5],['e',4],['a',19]],lamps:24,
  obs(ob){for(const [x,y]of[[9,10.5],[41.5,16.5],[20,28.5],[10.5,29.5]])ob('vp',x,y,.42,.9,1);
    for(const [x,y,r]of[[6,12,0],[12,9,1.57],[39,18,0],[22,30,1.57],[44,14.6,0],[18,10,0]])ob('vk',x,y,.5,1.3,1.4),obs[obs.length-1].rot=r;
    for(const [x,y]of[[18,9.6],[20,9.6]])ob('vf',x,y,.5,1.2,1.4);
    for(const [x,y]of[[8,8.4],[44,18.6],[13,27.4]])ob('vt',x,y,.4,.9,1);
    ob('vg',24,29,.32,1.8,.6);
    for(const [x,y]of[[31,33],[34,33]])ob('_cl',x,y,.3,4,.6);
    for(const [x,y]of[[35.5,20],[37.5,20]])ob('vl',x,y,.28,.5,.8)}});
VBR.length=0;VBR.push({k:'rialto',x0:21.6,x1:29.4,y0:10.5,y1:12.5,ax:'x',H:.75},{k:'accademia',x0:8.5,x1:10.5,y0:33.6,y1:41.4,ax:'y',H:.55});
for(const [x,y,w,h,ax]of[[11,2,1,1,'x'],[11,9,1,1,'x'],[11,12,1,1,'x'],[15,23,1,1,'x'],[15,30,1,1,'x'],[15,32,1,2,'x'],[36,4,1,1,'x'],[36,11,1,1,'x'],[40,32,1,2,'x'],[45,21,2,2,'y'],[49,21,1,2,'y']])
  VBR.push(ax==='x'?{k:'ponte',x0:x-.6,x1:x+w+.6,y0:y,y1:y+h,ax,H:.34,cx:x+w/2,cy:y+h/2,rot:0}:{k:'ponte',x0:x,x1:x+w,y0:y-.6,y1:y+h+.6,ax,H:.34,cx:x+w/2,cy:y+h/2,rot:1});

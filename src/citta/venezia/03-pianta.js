import {stato} from '../../stato.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {VBR} from './01-dati.js';
import {obs, cell} from '../../motore/04-stato-audio-input.js';
import {pen, skin, isolati, furnish, miniDoor} from '../piante/01-comune.js';

// ---------- Venezia: the reverse S of the Canal Grande, Rialto and Accademia, the rii, Piazza San Marco and the Bacino ----------
const veFlood=(x,y)=>{const c=cell(x,y);return(c==='q'&&x>=21&&x<=37&&y>=21&&y<=32)||(c==='.'&&y>=32&&y<=33&&x>=21)};

// run once, in the order listed in main.js
export function avvia(){
furnish(CITIES.ve,{seed:606,props:{views:[[24,24,0],[18.8,17.5,-1.0],[9.5,30,1.57],[38,33,.15],[28,11.5,3.14],[11.5,6,1.57]],w:52,h:46,bpos:[34,24],backs:'TKO',
  build(){const {m,set,rect,street,portico}=pen(),W='W';
    const canal=[[17,-2],[25,8],[24.5,13],[18,16],[9,20],[4,24],[4,31],[7,36.5],[16,37],[27,37],[34,38]];
    street(canal,3,W);
    for(let y=30;y<stato.MH;y++)for(let x=18;x<stato.MW;x++)if(y>=34||(x>=48&&y>=33))set(x,y,W);                  // Bacino di San Marco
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
    rect(34,21,37,27,'T');set(34,23,'X');set(34,24,'X');rect(34,20,39,20,'q');set(33,20,'O');   // the Basilica, the Leoncini, the clock tower
    rect(33,21,37,21,'q');                                                                           // Piazzetta dei Leoncini: the open side of the Basilica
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
    return isolati(skin(m,7171,'a','b','c','d'),'abcd')},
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
  mini(mg,s){mg.fillStyle='#d8b070';for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if(stato.map[y][x]==='B')mg.fillRect(x*s,y*s,s,s);
    mg.fillStyle='#f0e6d0';mg.fillRect(34*s,21*s,4*s,7*s);mg.fillStyle='#e8a090';mg.fillRect(34*s,28*s,6*s,4*s);mg.fillStyle='#b85a3a';mg.fillRect(31*s,27*s,s,2*s);miniDoor(mg,s,stato.C);
    mg.fillStyle='#ffd8b0';for(const t of stato.VTOUR)mg.fillRect(t.x*s-1,t.y*s-1,2,2);mg.fillStyle='#111';for(const g of stato.VGOND)mg.fillRect(g.x*s-2,g.y*s-1,4,2)}},
  coll:[[13,2],[2,16],[49,4],[3,45],[30,45],[45,16],[49,31]],
  foes:[['mv',11],['am',11],['c',7],['u',6]],pick:[['h',4],['r',4],['sp',2],['e',4],['a',19]],lamps:24,
  obs(ob){for(const [x,y]of[[9,10.5],[41.5,16.5],[20,28.5],[10.5,29.5]])ob('vp',x,y,.42,.9,1);
    for(const [x,y,r]of[[6,12,0],[12,9,1.57],[39,18,0],[22,30,1.57],[44,14.6,0],[18,10,0]])ob('vk',x,y,.5,1.3,1.4),obs[obs.length-1].rot=r;
    for(const [x,y]of[[18,9.6],[20,9.6]])ob('vf',x,y,.5,1.2,1.4);
    for(const [x,y]of[[8,8.4],[44,18.6],[13,27.4]])ob('vt',x,y,.4,.9,1);
    ob('vg',24,29,.32,1.8,.6);
    for(const [x,y]of[[31,33],[34,33]])ob('_cl',x,y,.3,4,.6);
    for(const [x,y]of[[35.5,20],[37.5,20]])ob('vl',x,y,.28,.5,.8)}});
VBR.length=0;
VBR.push({k:'rialto',x0:21.6,x1:29.4,y0:10.5,y1:12.5,ax:'x',H:.75},{k:'accademia',x0:8.5,x1:10.5,y0:33.6,y1:41.4,ax:'y',H:.55});
for(const [x,y,w,h,ax]of[[11,2,1,1,'x'],[11,9,1,1,'x'],[11,12,1,1,'x'],[15,23,1,1,'x'],[15,30,1,1,'x'],[15,32,1,2,'x'],[36,4,1,1,'x'],[36,11,1,1,'x'],[40,32,1,2,'x'],[45,21,2,2,'y'],[49,21,1,2,'y']])
  VBR.push(ax==='x'?{k:'ponte',x0:x-.6,x1:x+w+.6,y0:y,y1:y+h,ax,H:.34,cx:x+w/2,cy:y+h/2,rot:0}:{k:'ponte',x0:x,x1:x+w,y0:y-.6,y1:y+h+.6,ax,H:.34,cx:x+w/2,cy:y+h/2,rot:1});
}

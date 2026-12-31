import {$} from '../motore/00-base.js';
import {canvasOf} from '../motore/01-opzioni.js';
import {SP} from '../motore/02-grafica-2d.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';

// ================= the card of every city: goal, enemies, lives and shots =================
// Each entry of nemici, vite and colpi is [icon, label]. The full-health dish of a city (fullDish) is added to its lives.
// The order is the one of the leaderboard's city list.
export const SCHEDE=[
  {id:'bo',nome:'Bologna',obiettivo:'Trova le <em>7 bici rubate</em>, poi entra in San Petronio.',
    nemici:[['m','Monopattino ribelle'],['d','Drone Ragù Express'],['c','Piccione-drone'],['su','Studenti ubriachi (bottiglie)'],['fz','Fattoni della Montagnola (siringhe)']],occhio:'Il tram.',
    vite:[['h','Mortadella']],colpi:[['t','Tortellini']]},
  {id:'na',nome:'Napoli',obiettivo:'Trova i <em>7 cornetti rossi</em>, poi entra a Castel dell\'Ovo.',
    nemici:[['s','Scooter, tre a bordo'],['w','Parcheggiatore abusivo'],['u','Gabbiano-drone'],['r','Drone dei botti']],occhio:'I lapilli del Vesuvio.',
    vite:[['ba','Babà e sfogliatella']],colpi:[['pz','Pizzette']]},
  {id:'mi',nome:'Milano',obiettivo:'Ritrova le <em>7 borse rubate</em>, poi entra in Duomo.',
    nemici:[['z','Maranza col borsello'],['i','Imprenditore sborone'],['c','Piccione del Duomo']],occhio:'Il traffico. Le modelle non si toccano.',
    vite:[['pt','Panettone'],['rs','Risotto']],colpi:[['ct','Cotolette']]},
  {id:'rm',nome:'Roma',obiettivo:'Trova i <em>7 biglietti dell\'autobus</em>, poi entra nel Colosseo.',
    nemici:[['cg','Cinghiale da cassonetto'],['ga','Gabbiano reale'],['ce','Centurione (foto 10 €)']],occhio:'Tassinari e buche.',
    vite:[['kc','Carbonara'],['ka','Amatriciana'],['kp','Cacio e pepe']],colpi:[['gu','Guanciale']]},
  {id:'pa',nome:'Palermo',obiettivo:'Adotta i <em>7 cani randagi</em>, poi portali al Teatro Massimo.',
    nemici:[['mf','Mafioso con la lupara'],['pc','Picciotto del pizzo'],['mt','Motorino sul marciapiede']],occhio:'Il traffico caotico.',
    vite:[['cno','Cannolo'],['gra','Granita']],colpi:[['ar','Arancine']]},
  {id:'ve',nome:'Venezia',obiettivo:'Trova i <em>7 stivali di gomma</em>, poi entra in San Marco.',
    nemici:[['mv','Venditore di "vetro di Murano"'],['am','Ambulante di gondole luminose'],['c','Piccione'],['u','Gabbiano']],occhio:'Acqua alta. Se i turisti ti chiudono, spara: scappano.',
    vite:[['spz','Spritz']],colpi:[['ci','Cicchetti']]},
  {id:'ca',nome:'Cagliari',obiettivo:'Ritrova le <em>7 bottiglie di sabbia rubata</em>, poi entra nel Bastione.',
    nemici:[['pe','Pecora (carica a testa bassa)'],['pn','Pecora nera'],['ls','Turista ladro di sabbia']],occhio:'Il maestrale. Il pastore è innocuo, anche se urla.',
    vite:[['fil','Filu ’e ferru']],colpi:[['mur','La murra: gridi un numero']]},
  {id:'fi',nome:'Firenze',obiettivo:'Stacca i <em>7 lucchetti dell\'amore</em>, poi entra in Duomo.',
    nemici:[['cal','Calciante del calcio storico'],['mac','Macellaio della fiorentina'],['pel','Pellettiere di San Lorenzo'],['ame','Studentessa in Erasmus']],occhio:'Le telecamere della ZTL.',
    vite:[['lam','Lampredotto'],['bis','Fiorentina (tutta la vita)']],colpi:[['cbx','Cantucci']]},
  {id:'to',nome:'Torino',obiettivo:'Ritrova i <em>7 scarabei</em> del Museo Egizio, poi entra nella Mole.',occhio:'i toret, che spruzzano.',
    vite:[['bic','Bicerin'],['agn','Agnolotti del plin'],['vit','Vitello tonnato'],['bag','Bagna cauda (tutta la vita)']],
    colpi:[['gdt','Gianduiotti e grissini'],['ver','Vermouth esplosivo']]},
  {id:'ba',nome:'Bari',obiettivo:'Trova i <em>7 posti fissi</em>, poi entra in San Nicola.',occhio:'le orecchiette stese, non calpestarle.',
    vite:[['bol','Focaccia, panzerotto, sgagliozze'],['bol','Riso, patate e cozze (tutta la vita)']],
    colpi:[['bur','Burrata: acceca di panna'],['ore','Orecchiette a raffica'],['rcc','Ricci di mare']]},
  {id:'ge',nome:'Genova',obiettivo:'Trova i <em>7 mazzi di banconote</em>, poi entra nella Lanterna.',occhio:'i cinghiali del Bisagno e la macaia.',
    vite:[['fcc','Focaccia, farinata, pansoti'],['trf','Trofie al pesto (tutta la vita)']],
    colpi:[['pst','Pesto: schizza di verde'],['trf','Trofie a raffica'],['pst2','Pestello boomerang'],['cap','Cappuccino: ferma i focacciai']]},
  {id:'cb',nome:'Campobasso',obiettivo:'Trova le <em>7 prove che il Molise esiste</em>, poi sali al Castello Monforte.',occhio:'la transumanza, che non dà la precedenza. E si cammina in salita.',
    vite:[['ccv','Caciocavallo, cavatelli, soppressata'],['pal','Pallotte cacio e ova (tutta la vita)']],colpi:[['cvt','Cavatelli']]},
  {id:'bz',nome:'Bolzano',obiettivo:'Trova <em>7 speck</em>, poi sali a Castel Roncolo.',occhio:'gli sciatori in discesa libera e le lastre di ghiaccio.',
    vite:[['spt','Spätzle, strudel, vin brulé'],['pad','Padellata di spätzle (tutta la vita)']],colpi:[['cnd','Canederli']]},
  {id:'tr',nome:'Trieste',obiettivo:'Riprendi <em>7 cappelli</em>, poi sali al castello di San Giusto.',occhio:'la bora: ti spinge e devia i colpi. Riparati o aggrappati a una bitta.',
    vite:[['psn','Presnitz, jota, capo in B'],['por','Porzina col kren (tutta la vita)']],colpi:[['chi','Chicchi di caffè']]},
  {id:'pg',nome:'Perugia',obiettivo:'Trova <em>7 pacchi di sale</em>, poi entra nella Rocca da Porta Marzia.',occhio:'la sassaiola: guarda le ombre, o mettiti sotto un arco.',
    vite:[['sbt','Torta al testo, porchetta, cioccolata'],['tgl','Tagliatelle al tartufo (tutta la vita)']],colpi:[['bac','Baci di cioccolato']]},
  {id:'ur',nome:'Urbino',obiettivo:'Ritrova i <em>7 pennelli di Raffaello</em>, poi entra a Palazzo Ducale.',occhio:'i fili degli aquiloni, da saltare. E le salite.',
    vite:[['crs','Crescia, vincisgrassi, vino di visciole'],['pas','Passatelli in brodo (tutta la vita)']],colpi:[['cas','Casciotta d’Urbino']]},
  {id:'tp',nome:'Tropea',obiettivo:'Trova <em>7 trecce di cipolla rossa</em>, poi sali a Santa Maria dell\'Isola.',occhio:'u camiuzzu, il cammello di fuoco: levati di mezzo.',
    vite:[['tfi','Fileja, granita'],['tnd','Pane, ’nduja e cipolla (tutta la vita)']],colpi:[['cip','Cipolle rosse']]},
  {id:'mt',nome:'Matera',obiettivo:'Trova <em>7 cucù</em>, poi entra a Santa Maria de Idris.',occhio:'il ciak: quando si gira, fermo e senza sparare.',
    vite:[['pnm','Pane di Matera'],['crp','Crapiata (tutta la vita)']],colpi:[['pcr','Peperoni cruschi']]},
  {id:'ao',nome:'Aosta',obiettivo:'Trova <em>7 galletti</em> di legno, poi entra in Cattedrale.',occhio:'i San Bernardo affettuosi: saltali o scansati, non si sparano.',
    vite:[['ypo','Polenta concia'],['yzu','Zuppa alla valpellinentze (tutta la vita)']],colpi:[['ytg','Tegole di Aosta']]},
  {id:'aq',nome:'L’Aquila',obiettivo:'Trova <em>7 bustine di zafferano</em>, poi raggiungi Collemaggio.',occhio:'il freddo: se ti geli rallenti, scaldati alle braci.',
    vite:[['aqt','Torroncino'],['r','Spaghetti alla chitarra (tutta la vita)']],colpi:[['aqs','Arrosticini']]}];

export const nomeCitta=id=>SCHEDE.find(c=>c.id===id)?.nome??'Italia';

const voce=([icona,testo])=>`<span class="it" data-k="${icona}">${testo}</span>`;
const sezione=(titolo,dentro)=>`<span class="sec"><b>${titolo}</b>${dentro}</span>`;

function scheda(c){
  const {txt,legend,fullDish}=CITIES[c.id];
  return `<div class="city" data-city="${c.id}" hidden><h2 class="cn" id="cn-${c.id}">${c.nome}</h2><small>${txt.tag}</small>`+
    sezione('Obiettivo',c.obiettivo)+
    sezione('Nemici',(c.nemici??legend).map(voce).join('')+`<span class="note">Occhio anche a: ${c.occhio}</span>`)+
    sezione('Vite (salute)',c.vite.concat(fullDish?[fullDish]:[]).map(voce).join(''))+
    sezione('Colpi',c.colpi.map(voce).join(''))+'</div>'}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`.city{display:flex;flex-direction:column;gap:8px;width:100%;max-width:520px;margin:0 auto;padding:16px 14px;text-align:center;border:3px solid var(--ochre);border-radius:14px;background:var(--red)}
.city[hidden]{display:none}
.city .cn{font:400 30px/1 Bungee,Impact,sans-serif;margin:0;padding:0 44px}
.city small{font-weight:800;font-size:14px;color:#ffe3b0}
.city .sec{display:block;background:#0000003d;border-radius:10px;padding:8px 10px;text-align:left;font-size:13px;font-weight:600;line-height:1.35}
.city .sec>b{display:block;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#ffd23a;margin-bottom:4px}
.city .it{display:flex;align-items:center;gap:8px;min-height:34px}
.city .it canvas{width:30px;height:30px;flex:none}
.city .note{display:block;font-weight:400;margin-top:4px}`;
document.head.appendChild(css);
$('cities').innerHTML=SCHEDE.map(scheda).join('');
for(const riga of document.querySelectorAll('.city .it')){const sp=SP[riga.dataset.k];if(sp)riga.prepend(canvasOf(64,64,g=>g.drawImage(sp.can[0],0,0)))}
}

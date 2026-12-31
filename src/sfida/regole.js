import {stato} from '../stato.js';
import {P, foes, covered, snd, noise, boom, updHud} from '../motore/04-stato-audio-input.js';
import {SCN} from '../motore/06-render-base.js';
import {FREEC} from '../motore/13-casualita.js';
import {frase, talk} from '../motore/03-voci.js';
import {honk, carModel} from '../citta/milano/02-3d.js';
import {GUIDATORI} from '../citta/roma/sfida.js';
import {CORI} from '../citta/napoli/sfida.js';
import {FALSI} from '../citta/torino/sfida.js';
import {ABBIOCCO} from '../citta/bologna/sfida.js';
import {eurochocolate, passoEuro, dopoEuro} from '../citta/perugia/sfida.js';
import {strada, strettoia, tifoso, bucato, allagamento} from './arredi.js';
import {velo} from './velo.js';
import {quota} from '../motore/28-rilievo.js';
import {CORI_UR} from '../citta/urbino/sfida.js';
import {fiera} from '../citta/aosta/06-fiera.js';

// ================= the challenges, one for each city: its own trouble, on top of the normal game =================
// inizia(caso) dresses the city once it is built; caso() is the same for everybody on the same day.
// passo(dt) runs every frame before the game moves, dopo(dt) after it.

const mescola=(a,caso)=>{for(let i=a.length-1;i>0;i--){const j=caso()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const lontane=(minimo)=>FREEC[stato.C.id].filter(([x,y])=>Math.hypot(x+.5-stato.C.start.x,y+.5-stato.C.start.y)>minimo);
// the longest straight street from a cell, going east or south
function rettilineo(x,y,massimo){
  const corsa=(dx,dy)=>{let k=0;while(k<massimo&&strada(x+dx*(k+1),y+dy*(k+1)))k++;return k};
  const est=corsa(1,0),sud=corsa(0,1);
  return est>=sud?{dx:1,dy:0,lungo:est}:{dx:0,dy:1,lungo:sud}}
// up and down its stretch
function avanti(q,passo){
  q.s+=q.verso*passo;
  if(q.s>q.lungo||q.s<0){q.s=Math.max(0,Math.min(q.lungo,q.s));q.verso*=-1}}

// ---------- Napoli: the scudetto. Processions of fans run through the streets: they sweep you along and soak up your shots ----------
const TIFOSO=.4;   // how close you can get to a fan
let cortei=[],festa,qui;   // qui: where you stood before this step
function scudetto(caso){
  cortei=[];festa={coro:2,botto:1};
  for(const [x,y]of mescola(lontane(4).slice(),caso)){
    if(cortei.length>=13)break;
    if(!strada(x,y)||cortei.some(c=>Math.hypot(c.x0-x,c.y0-y)<5))continue;
    const {dx,dy,lungo}=rettilineo(x,y,9);
    if(lungo<3)continue;
    cortei.push({x0:x+.5,y0:y+.5,dx,dy,lungo,s:caso()*lungo,verso:1,tifosi:Array.from({length:5},(_,i)=>({m:tifoso(i),avanti:(i%3)*.42-.42,lato:(i%2?.24:-.24),fase:caso()*6}))})}
  velo('#2a8ae0',.07)}
// where a fan of a procession walks, `s` along its stretch
const posto=(c,f,s)=>{const a=s+f.avanti;return[c.x0+c.dx*a-c.dy*f.lato,c.y0+c.dy*a+c.dx*f.lato]};
// the fans are solid: true when (x,y) is inside one and nearer to it than (da,db) was
const dentro=(x,y,da,db,c,s)=>c.tifosi.some(f=>{const [fx,fy]=posto(c,f,s),d=Math.hypot(x-fx,y-fy);return d<TIFOSO&&d<Math.hypot(da-fx,db-fy)-1e-6});
function corteo(dt){
  const t=performance.now()/1000;let addosso=null;
  for(const c of cortei){
    const prima=c.s,verso=c.verso;avanti(c,dt*1.7);
    // walking into you: they carry you along, and where you cannot go any farther they turn round
    const [fx,fy]=posto(c,c.tifosi[0],prima),vicino=Math.hypot(fx-P.x,fy-P.y)<3;
    const urta=()=>c.tifosi.some(f=>{const [ax,ay]=posto(c,f,prima),[x,y]=posto(c,f,c.s),d=Math.hypot(P.x-x,P.y-y);return d<TIFOSO&&d<Math.hypot(P.x-ax,P.y-ay)-1e-6});
    if(vicino&&urta()){addosso=c;stato.tryMove(P,c.dx*verso*1.7*dt,c.dy*verso*1.7*dt,.22,false);if(urta()){c.s=prima;c.verso=-verso}}
    for(const f of c.tifosi){
      const [x,y]=posto(c,f,c.s),salto=Math.abs(Math.sin(t*7+f.fase));
      f.m.position.set(x,salto*.09,y);f.m.rotation.y=Math.atan2(-c.dy*c.verso,c.dx*c.verso);f.m.visible=Math.hypot(x-P.x,y-P.y)<24;   // far ones are not worth drawing
      for(const s of stato.shots)if(!s.dead&&s.z<1.1&&Math.hypot(x-s.x,y-s.y)<.27){s.dead=true;stato.parts.push({x:s.x,y:s.y,z:s.z,vx:0,vy:0,vz:1,life:.4,col:0xfff0b040,g:3})}}}
  if(addosso&&stato.msgT<=0)stato.say('Il corteo ti porta via con sé!',1.4);
  qui=[P.x,P.y];
  festa.coro-=dt;if(festa.coro<=0){festa.coro=8+Math.random()*5;if(stato.msgT<=0){const q=frase(CORI);talk(q);stato.say('«'+q+'»',1.6)}}
  festa.botto-=dt;if(festa.botto<=0){festa.botto=.8+Math.random()*2.2;noise(.25,.14,1800,120);
    const x=P.x+Math.cos(P.a)*5+(Math.random()-.5)*6,y=P.y+Math.sin(P.a)*5+(Math.random()-.5)*6;
    for(let i=0;i<22;i++)stato.parts.push({x,y,z:1.7,vx:(Math.random()-.5)*2.4,vy:(Math.random()-.5)*2.4,vz:Math.random()*2,life:.9,col:i%3?0xfff0b040:0xffffffff,g:2.5})}}

// and you cannot walk into them: a step that ends inside a fan is taken back
function fuoriDaiTifosi(){
  if(qui&&cortei.some(c=>dentro(P.x,P.y,...qui,c,c.s)))[P.x,P.y]=qui}

// ---------- Bologna: too full. Now and then you nod off: a yawn warns you, then the eyes close for a moment ----------
let sonno;
function abbiocco(dt){
  const s=sonno;s.t-=dt;
  if(s.t<=0&&!s.dorme){s.dorme=true;s.da=0;const q=frase(ABBIOCCO);talk(q);stato.say(q,2)}
  if(!s.dorme)return;
  s.da+=dt;
  // yawn 1.2 s, eyes closing .5 s, shut .6 s, opening .5 s
  const chiusi=Math.max(0,Math.min(1,(s.da-1.2)/.5,(2.8-s.da)/.5));
  velo('#000',chiusi);P.slow=.65;
  if(s.da>=2.8){s.dorme=false;s.t=14+Math.random()*10;P.slow=1;velo()}}

// ---------- Roma: rush hour. Cars down every long street, on top of the city's own traffic ----------
const AUTO=['taxirm','panda','suv'];
let traffico=[];
function oraDiPunta(caso){
  traffico=[];
  for(const [x,y]of mescola(lontane(5).slice(),caso)){
    if(traffico.length>=24)break;
    if(!strada(x,y)||traffico.some(a=>Math.hypot(a.x0-x-.5,a.y0-y-.5)<5))continue;
    const {dx,dy,lungo}=rettilineo(x,y,14);
    if(lungo<5)continue;
    const m=carModel(AUTO[traffico.length%AUTO.length]);stato.ENTS.add(m);
    traffico.push({x0:x+.5,y0:y+.5,dx,dy,lungo,s:caso()*lungo,verso:1,v:3+caso()*1.5,m})}}
let clacson=0;
function circola(dt){
  clacson-=dt;P.urtoCd=Math.max(0,(P.urtoCd||0)-dt);
  for(const a of traffico){
    avanti(a,dt*a.v);
    const x=a.x0+a.dx*a.s,y=a.y0+a.dy*a.s,hx=a.dx*a.verso,hy=a.dy*a.verso,davanti=(P.x-x)*hx+(P.y-y)*hy,fianco=(P.x-x)*-hy+(P.y-y)*hx;
    a.m.position.set(x,0,y);a.m.rotation.y=Math.atan2(-hy,hx);
    for(const w of a.m.userData.wheels)w.rotation.z-=a.v*dt*4;
    if(Math.abs(fianco)>.7)continue;
    if(davanti>0&&davanti<4.5&&clacson<=0){clacson=3;honk('panda');const q=frase(GUIDATORI);talk(q);stato.say('«'+q+'»',1.8)}
    // knocked aside, not flattened: one knock every couple of seconds at most
    if(Math.abs(davanti)<.6&&P.urtoCd<=0&&!(P.jz>.15)){P.urtoCd=2;const lato=fianco<0?-1:1;
      for(let i=0;i<10;i++)stato.tryMove(P,-hy*lato*.09,hx*lato*.09,.22,false);stato.hurtP(7,x,y,.6);boom(true)}}}

// ---------- Cagliari: gusts from the side. Under the porticoes you are out of them ----------
let raffica;
function maestrale(dt){
  const r=raffica;r.t-=dt;
  if(r.t<=0){r.soffia=!r.soffia;r.t=r.soffia?1.4:1.2+Math.random()*1.8;
    if(r.soffia){r.lato=Math.random()<.5?-1:1;noise(1.4,.24,1400,400)}}
  if(!r.soffia||covered(P.x,P.y))return;
  const vx=-Math.sin(P.a)*r.lato,vy=Math.cos(P.a)*r.lato;
  stato.tryMove(P,vx*1.9*dt,vy*1.9*dt,.22,false);
  if(Math.random()<dt*30)stato.parts.push({x:P.x-vx*2+Math.cos(P.a)*(1+Math.random()*3),y:P.y-vy*2+Math.sin(P.a)*(1+Math.random()*3),z:.1+Math.random()*.8,vx:vx*6,vy:vy*6,vz:.2,life:.8,col:0xfff0f0f0,g:.5})}

// ---------- Firenze: a crowd in the way. Sending somebody running, or bumping into them, costs points ----------
const MULTA={fuga:150,urto:50};
function comitive(caso){
  const celle=mescola(lontane(3).slice(),caso);
  let n=0;
  for(const [x,y]of celle){
    if(n>=45)break;
    const [dx,dy]=caso()<.5?[1,0]:[0,1];let k=0;while(k<4&&strada(x+dx*(k+1),y+dy*(k+1)))k++;
    if(k<1)continue;
    const x0=x+.5,y0=y+.5,x1=x0+dx*k,y1=y0+dy*k,u=caso();
    stato.NPCS.push({x0,y0,x1,y1,u,dir:caso()<.5?1:-1,pause:0,x:x0+(x1-x0)*u,y:y0+(y1-y0)*u,turista:true});n++}}
function multa(punti,testo){
  stato.sfida.penalita+=punti;snd(180,.18,'square',.09,-60);stato.say(`${testo} −${punti} punti`,1.6)}
function buttafuori(dt){
  const mosso=P.bob!==P.bobPrima;P.bobPrima=P.bob;
  for(const n of stato.NPCS){
    if(!n.turista)continue;
    n.urtato=Math.max(0,(n.urtato||0)-dt);
    if(n.run>0){if(!n.scappa){n.scappa=true;multa(MULTA.fuga,frase(['Turista spaventato!','Ha già scritto la recensione!','Era il suo primo giorno di ferie!']))}continue}
    n.scappa=false;
    if(mosso&&n.urtato<=0&&Math.hypot(n.x-P.x,n.y-P.y)<.55){n.urtato=3;multa(MULTA.urto,'Sorry! Scusi!')}}}

// ---------- Urbino: Thursday night. The streets are full of students and you have had a few: the view sways and drifts,
// more still going uphill ----------
let serata;
function giovedi(caso){
  serata={t:0,coro:3};
  let n=0;
  for(const [x,y]of mescola(lontane(3).slice(),caso)){
    if(n>=40)break;
    const [dx,dy]=caso()<.5?[1,0]:[0,1];let k=0;while(k<3&&strada(x+dx*(k+1),y+dy*(k+1)))k++;
    if(k<1)continue;
    const x0=x+.5,y0=y+.5,x1=x0+dx*k,y1=y0+dy*k,u=caso();
    stato.NPCS.push({x0,y0,x1,y1,u,dir:caso()<.5?1:-1,pause:0,x:x0+(x1-x0)*u,y:y0+(y1-y0)*u});n++}
  SCN.fog.near=4;SCN.fog.far=24;velo('#0c0e3a',.52)}
function brindisi(dt){
  const s=serata,t=s.t+=dt;
  P.a+=(Math.sin(t*1.6)*.3+Math.sin(t*.7)*.18)*dt;
  const dx=Math.cos(P.a),dy=Math.sin(P.a),salita=quota(P.x+dx*.6,P.y+dy*.6)>quota(P.x,P.y)+.01?2:1,lato=Math.sin(t*1.1)*.45*salita*dt;
  stato.tryMove(P,-dy*lato,dx*lato,.22,false);
  if((s.coro-=dt)<=0){s.coro=7+Math.random()*6;if(stato.msgT<=0){const q=frase(CORI_UR);talk(q);stato.say('«'+q+'»',1.6)}}}

// ---------- Torino: they stand there, all politeness, until you are close ----------
function cortesi(){
  for(const f of foes){
    if(!f.quieto||f.dead||(Math.hypot(f.x-P.x,f.y-P.y)>3.2&&!(f.hurt>0)))continue;
    f.quieto=false;f.awake=true;f.sp*=1.9;f.cd=.45;snd(700,.14,'sawtooth',.07,500);const q=frase(FALSI);talk(q);stato.say('«'+q+'»',1.6)}}

// ---------- Tropea: too much 'nduja. Stand still and your mouth catches fire ----------
let lingua;
function nduja(dt){
  const l=lingua,mosso=P.bob!==P.bobPrima;P.bobPrima=P.bob;l.detto-=dt;
  l.fermo=mosso?Math.min(0,l.fermo+dt):l.fermo+dt;
  if(l.fermo<.8){l.sete=0;return}
  if(l.detto<=0){l.detto=4;noise(.3,.14,3000,800);stato.say('Brucia! Muoviti!',1.2)}
  if((l.sete+=dt*4)>=1){l.sete-=1;P.hp-=1;updHud();if(P.hp<=0)stato.hurtP(1,P.x,P.y,0)}}

export const REGOLE={
  na:{nome:'Scudetto!',testo:'Cortei di tifosi ovunque: ti trascinano via e ti fermano i colpi.',inizia:scudetto,passo:corteo,dopo:fuoriDaiTifosi},
  bo:{nome:'Abbiocco da tagliatelle',testo:'Sei pieno: ogni tanto ti si chiudono gli occhi.',inizia(){sonno={t:8,dorme:false}},passo:abbiocco},
  mi:{nome:'Nebbia fitta',testo:'Non si alza mai: li vedi quando li hai addosso.',
    inizia(){SCN.fog.near=.3;SCN.fog.far=7;velo('#b8bcc0',.2)}},
  rm:{nome:'Ora di punta',testo:'Auto dappertutto, e guidatori che non le mandano a dire.',inizia:oraDiPunta,passo:circola},
  pa:{nome:'Scirocco',testo:'La salute cala da sola: cerca da mangiare.',
    inizia(){velo('#e8801a',.14)},
    passo(dt){P.sete=(P.sete||0)+dt*.45;if(P.sete>=1){P.sete-=1;P.hp-=1;updHud()}}},
  ve:{nome:'Acqua alta',testo:'Tutta la città è allagata: si cammina piano.',
    inizia(){stato.VALTA={st:'high',t:1e9,lv:1};allagamento()},
    // the city sets the pace every frame: this is read by the next step
    dopo(){P.slow=Math.min(P.slow??1,.62+.04*stato.coll)}},
  ca:{nome:'Maestrale a raffiche',testo:'Il vento ti spinge di lato; sotto i portici no.',
    inizia(){raffica={t:2.5,soffia:false,lato:1}},passo:maestrale},
  fi:{nome:'Turisti in fila',testo:'La folla è in mezzo: se la urti o le spari perdi punti.',inizia:comitive,passo:buttafuori},
  to:{nome:'Falsi e cortesi',testo:'Sembrano tranquilli. Poi ti avvicini.',
    inizia(){for(const f of foes)f.quieto=true},passo:cortesi},
  ba:{nome:'Panni stesi',testo:'Lenzuola da un balcone all’altro: non si vede niente.',
    inizia(caso){const messi=[];
      for(const [x,y]of mescola(lontane(2).slice(),caso)){
        if(messi.length>=55)break;
        if(messi.some(([a,b])=>Math.hypot(a-x,b-y)<2.6))continue;
        for(const [dx,dy]of caso()<.5?[[1,0],[0,1]]:[[0,1],[1,0]]){const celle=strettoia(x,y,dx,dy);if(!celle)continue;for(const c of celle)bucato(c,dx,caso);messi.push([x,y]);break}}}},
  ge:{nome:'Braccino corto',testo:'Pochi colpi e ricariche misere: non sprecarne uno.',
    inizia(){P.ammo=30;updHud()},ricarica:8},
  // the herds themselves are in citta/campobasso/04-transumanza.js, which reads that a challenge is on
  cb:{nome:'Transumanza straordinaria',testo:'Le mandrie passano una dietro l’altra: mai fermi in mezzo alla strada.'},
  // the ice is in citta/bolzano/05-ghiaccio.js and the skiers in 04-sciatori.js, which read that a challenge is on
  bz:{nome:'La gelata',testo:'Tutta la città è una lastra di ghiaccio e gli sciatori arrivano a raffica.'},
  // the gusts are in citta/trieste/04-bora.js, which reads that a challenge is on
  tr:{nome:'Bora scura',testo:'Soffia quasi senza pause, e volano tavolini, bidoni e ombrelli.'},
  pg:{nome:'Eurochocolate',testo:'Stand e folla nelle vie, e cioccolato fuso per terra: saltalo o ti incolli.',inizia:caso=>eurochocolate(caso,mescola,lontane),passo:passoEuro,dopo:dopoEuro},
  ur:{nome:'Giovedì universitario',testo:'È sera, le vie sono piene di fuorisede e tu sei brillo: la mira ondeggia e in salita sbandi.',inizia:giovedi,passo:brindisi},
  tp:{nome:'Troppa ’nduja',testo:'La bocca brucia: se ti fermi perdi vita.',inizia(){lingua={fermo:-4,sete:0,detto:0};velo('#e83008',.07)},passo:nduja}};

// the takes are in citta/matera/04-ciak.js, which reads that a challenge is on
REGOLE.mt={nome:'Il regista perfezionista',testo:'Un ciak dopo l’altro: fermo, zitto, e guai a muoversi.'};

// ---------- Aosta: the Sant'Orso fair. Wooden stalls close some of the streets, never the same ones ----------
REGOLE.ao={nome:'La Fiera di Sant’Orso',testo:'Banchi di legno ovunque: ogni giorno chiudono strade diverse. Cerca un altro giro.',inizia:fiera};

// the cold is in citta/laquila/04-freddo.js, which reads that a challenge is on
REGOLE.aq={nome:'La nevicata',testo:'Nevica: ci si gela il doppio e le braci accese sono poche.'};

// the order the cities come round in: one a day
export const GIRO=['bo','ve','to','na','ge','rm','fi','mi','ba','pa','ca','cb','bz','tr','pg','ur','tp','mt','ao','aq'];

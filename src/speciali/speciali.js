import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {$} from '../motore/00-base.js';
import {P, foes, cell, snd, noise, boom, burp, rumble, addTrauma, isSolid} from '../motore/04-stato-audio-input.js';
import {burst, killFoe} from '../motore/05-logica.js';
import {caricaPiena, livelloCarica, svuotaCarica, scorriCombo, contaNemico} from '../motore/25-combo.js';
import {OGGETTI} from './oggetti.js';
import {GLOWT} from '../citta/venezia/02-3d.js';

// ================= one special weapon for each city, fired once for each full bar =================
// They differ in looks, not in strength: each takes up to QUANTI foes within PORTATA cells.
// The bells of Campobasso are the exception: they drop nobody, but stun everybody for STORDITI seconds.
const QUANTI=8,PORTATA=11,STORDITI=8,BALLO=3.6;
export const SPECIALI={
  bo:{nome:'Ondata di tagliatelle al ragù',tipo:'onda',cosa:'tagliatelle',colore:0xb8340e,colori:[0xff0e28b8,0xff1a5ad8,0xff44c0f2]},
  na:{nome:'Il Vesuvio sta con te',tipo:'pioggia',cosa:'lapillo',colori:[0xff2a7aff,0xff1030c0,0xff60e0ff]},
  mi:{nome:'Smog della Madonnina',tipo:'onda',colore:0x7a7668,colori:[0xff5a6068,0xff808890,0xff3a4248],effetto:'soffoca'},
  rm:{nome:'Pioggia di pecorino',tipo:'pioggia',cosa:'pecorino',colori:[0xffb4e7f6,0xffffffff,0xff60c8f0]},
  pa:{nome:'Arrivano i vigili',tipo:'squadra',cosa:'vigile',colori:[0xffffffff,0xffd86020,0xff2020e0]},
  ve:{nome:'Acqua alta',tipo:'onda',cosa:'spuma',colore:0x2a9ac8,colori:[0xfff0d8b0,0xffffffff,0xffc08a3a],effetto:'affoga'},
  ca:{nome:'Maestrale',tipo:'onda',cosa:'folata',colore:0xd8ecf8,colori:[0xffffffff,0xfff0e0c8,0xff90c8d8],effetto:'vola'},
  fi:{nome:'La bistecca gigante',tipo:'schianto',cosa:'bistecca',colori:[0xff1c2ac0,0xffc0e0f4,0xff2090ff]},
  to:{nome:'Il toro di Piazza San Carlo',tipo:'carica',cosa:'toro',colori:[0xff40a0c8,0xffffffff,0xff40344a]},
  ba:{nome:'Le orecchiette della nonna',tipo:'lancio',cosa:'orecchietta',colori:[0xff88d4f4,0xff248a3a,0xffffffff]},
  ge:{nome:'Ondata di pesto',tipo:'onda',cosa:'basilico',colore:0x4aa81c,colori:[0xff1a9a3a,0xff4ad08a,0xff147a20],effetto:'verde'},
  cb:{nome:'Le campane di Agnone',tipo:'campane',cosa:'campana',colori:[0xff40c0f0,0xff80e8ff,0xffffffff]},
  bz:{nome:'La banda tirolese',tipo:'banda',cosa:'musicista',colori:[0xff20d8ff,0xffffffff,0xff2020d0]},
  tr:{nome:'Il tram di Opicina senza freni',tipo:'carica',cosa:'tram',colori:[0xffd8a830,0xffffffff,0xffc87a2a],campanella:true}};

let attivo=null,bottone,velo,pad=false,chiesto=false;
const stampi={};
const distanza=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const bersagli=()=>foes.filter(f=>!f.dead&&distanza(f,P)<PORTATA).sort((a,b)=>distanza(a,P)-distanza(b,P)).slice(0,QUANTI);

function colpisci(f,colori){
  if(f.dead)return;
  f.hid=false;f.hp=0;burst(f.x,f.y,f.z+f.hs/2,24,colori,3,.6);
  attivo.colpo=true;try{killFoe(f)}finally{attivo.colpo=false}}

// ---------- the pieces on screen: built once for each kind, cloned at every use, removed at the end ----------
function nuovo(cosa){
  return metti((stampi[cosa]||=OGGETTI[cosa]()).clone())}
function metti(m){stato.ENTS.add(m);attivo.pezzi.push(m);return m}
function togli(m){stato.ENTS.remove(m)}
// flat shapes made for one use only: their memory goes with them
const usaEGetta=(geometria,colore,opacity,side=THREE.FrontSide)=>{const m=new THREE.Mesh(geometria,new THREE.MeshBasicMaterial({color:colore,transparent:true,opacity,side,depthWrite:false}));m.userData.usaEGetta=true;return metti(m)};

// ---------- the six ways of hitting; each returns a step(dt) that says true when it is over ----------
const MODI={
  // things fall from the sky: one on each foe, more all around for the show
  pioggia(s,L){
    const cade=(mira,attesa)=>({mira,x:mira.x,y:mira.y,t:-attesa,m:null}),gocce=L.map((f,i)=>cade(f,i*.16));
    for(let i=0;i<34;i++){const a=Math.random()*6.28,r=1+Math.random()*5.5,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r;gocce.push(cade({x,y,finta:true},Math.random()*1.8))}
    return dt=>{let resta=false;
      for(const g of gocce){if(g.fatta)continue;resta=true;g.t+=dt;if(g.t<0)continue;
        const q=Math.min(1,g.t/.7),z=(g.mira.finta?0:g.mira.z+g.mira.hs/2)+5*(1-q*q);
        if(!g.mira.finta&&!g.mira.dead){g.x=g.mira.x;g.y=g.mira.y}
        g.m||=nuovo(s.cosa);g.m.position.set(g.x,z,g.y);g.m.rotation.set(g.t*7,g.t*5,0);g.m.scale.setScalar(1.3);
        if(q<1)continue;g.fatta=true;togli(g.m);burst(g.x,g.y,.1,g.mira.finta?6:16,s.colori,2.2,.5);
        if(!g.mira.finta){colpisci(g.mira,s.colori);addTrauma(.15)}else noise(.12,.08,900,120)}
      return!resta}},

  // thrown from the hand all at once, in a fan, each one curving on to its foe
  lancio(s,L){
    const n=Math.max(14,L.length),tiri=Array.from({length:n},(_,i)=>{const a=P.a+(i/(n-1)-.5)*2.4;
      return{f:L[i]||null,fine:L[i]?null:{x:P.x+Math.cos(a)*5,y:P.y+Math.sin(a)*5},lato:(i/(n-1)-.5)*2.2,m:nuovo(s.cosa)}}),x0=P.x+Math.cos(P.a)*.4,y0=P.y+Math.sin(P.a)*.4;
    let t=0;
    return dt=>{t+=dt;const q=Math.min(1,t/.7),arco=Math.sin(q*Math.PI);
      for(const g of tiri){const m=g.f||g.fine,dx=m.x-x0,dy=m.y-y0,d=Math.hypot(dx,dy)||1,z1=g.f?g.f.z+g.f.hs/2:.1;
        g.m.position.set(x0+dx*q-dy/d*arco*g.lato,.4+(z1-.4)*q+arco*.7,y0+dy*q+dx/d*arco*g.lato);g.m.rotation.set(t*9,t*11,0)}
      if(q<1)return false;
      for(const g of tiri){if(g.f)colpisci(g.f,s.colori);else burst(g.fine.x,g.fine.y,.1,8,s.colori,1.6,.4)}
      return true}},

  // one huge thing falls where you are looking and the shock takes everybody around
  schianto(s,L){
    const c=Math.cos(P.a),q=Math.sin(P.a);let lontano=1.5;while(lontano<5&&!isSolid(cell(P.x+c*(lontano+1),P.y+q*(lontano+1))))lontano+=.5;
    const x=P.x+c*lontano,y=P.y+q*lontano;
    const ombra=usaEGetta(new THREE.CircleGeometry(1,32),0x000000,.4);ombra.rotation.x=-Math.PI/2;ombra.position.set(x,.03,y);
    const m=nuovo(s.cosa);m.rotation.order='YXZ';let t=0,colpito=false;snd(900,1,'sawtooth',.06,-760);
    return dt=>{t+=dt;
      if(t<1){const k=t*t;m.position.set(x,.5+4*(1-k),y);m.rotation.set(0,-P.a,.9+(1-k)*3);m.scale.setScalar(.8);ombra.scale.setScalar(.2+.8*k);return false}
      if(!colpito){colpito=true;m.position.y=.5;m.rotation.z=.9;boom(true);rumble();addTrauma(.9);
        for(let i=0;i<10;i++){const a=i*.63;burst(x+Math.cos(a)*1.3,y+Math.sin(a)*1.3,.1,12,s.colori,3,.7)}
        for(const f of L)colpisci(f,s.colori)}
      const k=Math.max(0,(t-1.6)/.3);m.scale.setScalar(Math.max(.01,.8*(1-k)));ombra.material.opacity=.4*(1-k);return k>=1}},

  // one warden for each foe: they run out of your shoes, blow the whistle and take them away
  squadra(s,L){
    const agenti=L.map((f,i)=>{const a=P.a+(i/L.length-.5)*2,x=P.x+Math.cos(a)*.8,y=P.y+Math.sin(a)*.8,libero=cell(x,y)==='.';
      return{f,x:libero?x:P.x,y:libero?y:P.y,via:null,t:-i*.12,m:null}});
    const fischio=()=>{snd(2300,.12,'square',.05);snd(2300,.28,'square',.05,0,.15)};fischio();
    let t=0;
    return dt=>{t+=dt;let resta=false;
      for(const g of agenti){g.t+=dt;if(g.fatto){if(g.m&&g.t>g.fatto+.5)togli(g.m);else resta=true;continue}resta=true;if(g.t<0)continue;
        g.m||=nuovo(s.cosa);g.via||=strada(g.x,g.y,g.f.x,g.f.y)||[];
        const [tx,ty]=g.via.length?g.via[0]:[g.f.x,g.f.y],dx=tx-g.x,dy=ty-g.y,d=Math.hypot(dx,dy)||1,v=Math.min(d,8*dt);g.x+=dx/d*v;g.y+=dy/d*v;if(d<=v+.01)g.via.shift();
        g.m.position.set(g.x,Math.abs(Math.sin(g.t*14))*.05,g.y);g.m.rotation.y=-Math.atan2(dy,dx);g.m.getObjectsByProperty('name','gamba').forEach((l,i)=>l.rotation.z=Math.sin(g.t*16+i*Math.PI)*.7);
        // arrived, or too long on the way (walls, water, a window): the fine gets there anyway
        if(g.f.dead||Math.hypot(g.f.x-g.x,g.f.y-g.y)<.8||g.t>2.5){if(!g.f.dead){fischio();colpisci(g.f,s.colori)}g.fatto=g.t}}
      return!resta||t>5}},

  // a ring that grows from your feet: water, wind, smog, pesto or tagliatelle
  onda(s,L){
    const muro=usaEGetta(new THREE.CylinderGeometry(1,1,1,48,1,true),s.colore,.6,THREE.DoubleSide),piano=usaEGetta(new THREE.RingGeometry(.55,1,48),s.colore,.45,THREE.DoubleSide);
    piano.rotation.x=-Math.PI/2;
    const tono='#'+s.colore.toString(16).padStart(6,'0');
    velo.style.background=s.effetto==='vola'?`repeating-linear-gradient(172deg,transparent 0 22px,#fff9 23px 25px,transparent 26px 61px),linear-gradient(90deg,transparent,${tono}66,transparent) 0 0/420px 100%`:tono;
    // smog is thick: brown-grey clouds rolling inside the ring
    const nubi=s.effetto==='soffoca'?Array.from({length:40},(_,i)=>{const m=metti(new THREE.Sprite(new THREE.SpriteMaterial({map:GLOWT(),color:i%2?0x8a8270:0x5c5a50,transparent:true,depthWrite:false})));m.scale.setScalar(1+Math.random()*1.4);m.userData.usaEGetta=true;
      return{m,a:Math.random()*6.28,d:.25+Math.random()*.75,z:.25+Math.random()*.8}}):[];
    // what rides the crest of the wave
    const cresta=s.cosa?Array.from({length:30},(_,i)=>({m:nuovo(s.cosa),a:i/30*6.28})):[];
    const x=P.x,y=P.y,attesi=L.map(f=>({f,d:Math.hypot(f.x-x,f.y-y),t:0,preso:false}));let t=0,suono=0;
    noise(2,.3,s.effetto==='vola'?2600:900,90);
    return dt=>{t+=dt;const r=.6+t*4.6,fade=Math.max(0,1-Math.max(0,t-1.9)/.5),alto=(s.effetto==='vola'?1.1:.5)*(.8+.2*Math.sin(t*18));
      velo.style.opacity=fade*(s.effetto==='vola'||s.effetto==='soffoca'?.45:.16);if(s.effetto==='vola')velo.style.backgroundPositionX=`${t*1400}px`;
      muro.position.set(x,alto/2,y);muro.scale.set(r,alto,r);muro.material.opacity=.6*fade;piano.position.set(x,.05,y);piano.scale.set(r,r,1);piano.material.opacity=.45*fade;
      for(let i=0;i<7;i++){const a=Math.random()*6.28;burst(x+Math.cos(a)*r,y+Math.sin(a)*r,alto*Math.random(),1,s.colori,1,.35,3)}
      for(const n of nubi){const nr=r*n.d;n.m.position.set(x+Math.cos(n.a+t*.6)*nr,n.z,y+Math.sin(n.a+t*.6)*nr);n.m.material.opacity=.75*fade}
      cresta.forEach(({m,a},i)=>{m.position.set(x+Math.cos(a)*r,alto*(.8+.35*Math.sin(t*9+i*2)),y+Math.sin(a)*r);m.rotation.set(Math.sin(t*7+i)*.4,Math.PI/2-a,Math.sin(t*5+i*3)*.4);m.scale.setScalar(Math.max(.01,fade))})
      if((suono-=dt)<=0){suono=.3;noise(.3,.14,1500,200)}
      let resta=false;
      for(const a of attesi){const f=a.f;if(f.dead)continue;resta=true;if(!a.preso){if(r<a.d)continue;a.preso=true;f.hid=false;f.awake=false;
          const tinta={verde:0x4aa81c,soffoca:0x3a3a36}[s.effetto];if(tinta)f.m?.traverse(o=>{if(o.isMesh)for(const mt of[].concat(o.material)){mt.color?.setHex(tinta)}})}
        a.t+=dt;f.wind=0;f.cd=9;f.hurt=0;
        if(s.effetto==='vola'){f.z+=dt*4.5;const dx=f.x-x,dy=f.y-y,d=Math.hypot(dx,dy)||1;f.x+=dx/d*dt*3;f.y+=dy/d*dt*3;if(f.m)f.m.rotation.z=a.t*14}
        if(a.t>(s.effetto==='vola'?.55:.3))colpisci(f,s.colori)}
      return t>2.4&&!resta}},

  // three strokes of the great bells: everybody around stands there stunned, and one shot is enough to drop them
  campane(s){
    const sordi=foes.filter(f=>!f.dead&&distanza(f,P)<PORTATA),x=P.x,y=P.y;
    for(const f of sordi){f.hid=false;f.awake=true;f.stordito=STORDITI;f.wind=0;f.chg=0;f.hp=1}
    const campane=[0,1,2].map(i=>{const a=P.a+(i-1)*.75,m=nuovo(s.cosa);return{m,x:x+Math.cos(a)*2.2,y:y+Math.sin(a)*2.2}}),
      cerchi=[0,1,2].map(()=>{const c=usaEGetta(new THREE.RingGeometry(.9,1,48),0xffd860,.7,THREE.DoubleSide);c.rotation.x=-Math.PI/2;return c});
    let t=0,rintocchi=0;
    return dt=>{t+=dt;
      if(rintocchi<3&&t>=rintocchi*.6){rintocchi++;for(const [f,v]of[[196,.2],[392,.1],[587,.06]])snd(f,1.3,'sine',v,-4);addTrauma(.2)}
      const fade=Math.max(0,1-Math.max(0,t-2)/.5);
      campane.forEach((c,i)=>{c.m.position.set(c.x,1.55+Math.sin(t*2+i)*.05,c.y);c.m.rotation.set(Math.sin(t*5.2+i*2.1)*.55,-P.a,0);c.m.scale.setScalar(Math.max(.01,Math.min(1,t*4)*fade))});
      cerchi.forEach((c,i)=>{const e=t-i*.6,r=.3+Math.max(0,e)*7;c.visible=e>0;c.position.set(x,.3+i*.15,y);c.scale.set(r,r,1);c.material.opacity=.7*Math.max(0,1-e/1.6)});
      return t>2.5}},

  // the village band strikes up the oompah: everybody pairs off, dances and slaps each other, until they all drop
  banda(s,L){
    const banda=[-1,0,1].map(i=>{const a=P.a+i*.5;let x=P.x+Math.cos(a)*1.9,y=P.y+Math.sin(a)*1.9;if(isSolid(cell(x,y))){x=P.x+Math.cos(P.a)*.9;y=P.y+Math.sin(P.a)*.9}
      const m=nuovo(s.cosa);m.position.set(x,0,y);return{m,x,y}});
    for(const f of L){f.hid=false;f.awake=true;f.stordito=BALLO+1;f.wind=0;f.chg=0}
    let t=0,battuta=0,sberla=.5;
    return dt=>{t+=dt;
      // oom on the low note, pah on the two high ones
      if(t<BALLO&&t>=battuta*.24){const forte=battuta%2===0;if(forte)snd(battuta%4?98:131,.2,'sawtooth',.16,-6);else for(const f of[392,494])snd(f,.1,'square',.045);battuta++}
      banda.forEach((b,i)=>{b.m.position.y=Math.abs(Math.sin(t*13+i))*.09;b.m.rotation.set(Math.sin(t*6.5+i)*.12,Math.atan2(-(P.y-b.y),P.x-b.x),0,'YXZ');b.m.scale.setScalar(Math.max(.01,Math.min(1,t*5)*Math.min(1,(BALLO+.6-t)*4)))});
      const schiaffo=t>=sberla&&t<BALLO;if(schiaffo){sberla+=.45;noise(.07,.3,2600,500)}
      L.forEach((f,i)=>{if(f.dead)return;
        // towards the partner, as far as arm's length
        const c=L[i^1];if(c&&!c.dead){const dx=c.x-f.x,dy=c.y-f.y,d=Math.hypot(dx,dy);if(d>.6&&d<6)stato.tryMove(f,dx/d*dt*1.6,dy/d*dt*1.6,.2,false)}
        f.z=Math.abs(Math.sin(t*13+i*1.7))*.16;if(f.m)f.m.rotation.z=Math.sin(t*13+i*Math.PI)*.3;
        if(schiaffo&&(i+Math.round(t/.45))%2)burst(f.x,f.y,f.z+f.hs*.85,9,s.colori,1.6,.35)});
      if(t<BALLO)return false;
      for(const f of L){if(f.dead)continue;f.stordito=0;if(f.m)f.m.rotation.z=0;f.z=0;colpisci(f,s.colori)}
      return t>BALLO+.6}},

  // the bull, or the runaway tram, runs off down the streets and takes them one after the other
  carica(s,L){
    const m=nuovo(s.cosa),gambe=m.getObjectsByProperty('name','gamba');let t=0,x=P.x+Math.cos(P.a)*.9,y=P.y+Math.sin(P.a)*.9,dir=P.a,via=[],mira=null,passo=0;
    const davanti=f=>{const d=Math.atan2(f.y-y,f.x-x)-dir;return Math.hypot(f.x-x,f.y-y)+Math.abs(Math.atan2(Math.sin(d),Math.cos(d)))*3};
    if(cell(x,y)!=='.'){x=P.x;y=P.y}
    noise(.8,.3,500,80);snd(90,.7,'sawtooth',.14,-35);
    if(s.campanella)for(let i=0;i<6;i++)snd(1320,.12,'triangle',.12,0,i*.17);   // ding ding: no brakes
    return dt=>{t+=dt;
      if(!mira||mira.dead){mira=L.filter(f=>!f.dead).sort((a,b)=>davanti(a)-davanti(b))[0]||null;via=mira?strada(x,y,mira.x,mira.y):[];
        // behind a wall or out on the water: hit from where it is
        if(mira&&!via){colpisci(mira,s.colori);mira=null;via=[]}}
      if(mira){let fare=9*dt;while(fare>0){const [tx,ty]=via.length?via[0]:[mira.x,mira.y],dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
          if(d<=fare){x=tx;y=ty;fare-=d;if(!via.length)break;via.shift()}else{x+=dx/d*fare;y+=dy/d*fare;fare=0}
          if(d>.01){const giro=Math.atan2(dy,dx)-dir;dir+=Math.atan2(Math.sin(giro),Math.cos(giro))*Math.min(1,dt*12)}}}
      for(const f of L)if(!f.dead&&Math.hypot(f.x-x,f.y-y)<1){colpisci(f,s.colori);addTrauma(.2)}
      m.position.set(x,Math.abs(Math.sin(t*16))*.04,y);m.rotation.y=-dir;m.scale.setScalar(Math.min(1,t*4));gambe.forEach((g,i)=>g.rotation.z=Math.sin(t*18+i*1.7)*.7);
      if((passo-=dt)<=0){passo=.14;noise(.06,.16,700,150);burst(x-Math.cos(dir)*.6,y-Math.sin(dir)*.6,.05,7,s.colori,1.4,.5)}
      return!L.some(f=>!f.dead)||t>5.5}}};

// the streets between two points, as cell centres; null when the far one cannot be reached on foot
function strada(x0,y0,x1,y1){
  const W=stato.MW,da=(y0|0)*W+(x0|0),a=(y1|0)*W+(x1|0),prima=new Int32Array(W*stato.MH).fill(-1),q=[da];prima[da]=da;
  for(let h=0;h<q.length&&prima[a]<0;h++){const c=q[h];for(const n of[c-1,c+1,c-W,c+W]){if(n<0||n>=prima.length||prima[n]>=0||stato.FT[n]===9||stato.FT[n]===4)continue;prima[n]=c;q.push(n)}}
  if(prima[a]<0)return null;
  const via=[];for(let c=a;c!==da;c=prima[c])via.unshift([c%W+.5,(c/W|0)+.5]);return via}

function spara(){
  if(stato.state!=='play'||attivo||!caricaPiena())return;
  const s=SPECIALI[stato.C.id],L=bersagli();
  if(!L.length){stato.say('Nessun nemico a tiro: tienila da parte',1.6);return}
  svuotaCarica();attivo={pezzi:[],colpo:false};attivo.passo=MODI[s.tipo](s,L);
  stato.say(s.nome+'!',2.2);addTrauma(.25);[392,523,659,784].forEach((f,i)=>snd(f,.2,'sawtooth',.07,0,i*.07));if(stato.C.id==='na')burp()}

function ferma(){velo.style.opacity=0;if(!attivo)return;for(const m of attivo.pezzi){togli(m);if(m.userData.usaEGetta){if(!m.isSprite)m.geometry.dispose();m.material.dispose()}}attivo=null}

function mostraBarra(){
  const q=livelloCarica(),pronta=caricaPiena();
  bottone.style.setProperty('--q',q.toFixed(3));bottone.classList.toggle('pronta',pronta);
  bottone.setAttribute('aria-disabled',!pronta);bottone.hidden=stato.state!=='play'}

// run once, in the order listed in main.js
export function avvia(){
const css=document.createElement('style');css.textContent=`#special{--q:0;position:fixed;z-index:6;right:max(18px,env(safe-area-inset-right));bottom:max(224px,calc(env(safe-area-inset-bottom) + 202px));width:76px;height:76px;min-height:0;border-radius:50%;padding:6px;border:0;background:conic-gradient(#ffd23a calc(var(--q)*360deg),#170c12cc 0);box-shadow:0 3px 0 #0008;touch-action:none}
#special span{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;background:#170c12;font:800 11px Rubik,system-ui,sans-serif;color:#f3dcc4;letter-spacing:.02em}
#special.pronta{animation:pronta .7s ease-in-out infinite alternate}#special.pronta span{background:#b8361f;color:#fff;font-size:12px}
@keyframes pronta{to{transform:scale(1.12);box-shadow:0 0 22px #ffd23a}}
#special-velo{position:fixed;inset:0;pointer-events:none;opacity:0;z-index:1}
@media(prefers-reduced-motion:reduce){#special.pronta{animation:none;box-shadow:0 0 22px #ffd23a}}
body:not(.touch) #special{bottom:max(22px,env(safe-area-inset-bottom))}
@media(orientation:landscape) and (max-height:500px){body.touch #special{bottom:max(140px,calc(env(safe-area-inset-bottom) + 122px))}}`;
document.head.appendChild(css);
bottone=document.createElement('button');bottone.id='special';bottone.type='button';bottone.hidden=true;bottone.innerHTML='<span>SPECIALE</span>';bottone.setAttribute('aria-label','Arma speciale (tasto F)');
document.body.appendChild(bottone);
velo=document.createElement('div');velo.id='special-velo';document.body.insertBefore(velo,$('hud'));
const chiedi=()=>chiesto=true;
bottone.addEventListener('touchstart',e=>{chiedi();e.preventDefault();e.stopPropagation()},{passive:false});
bottone.addEventListener('mousedown',e=>{chiedi();e.preventDefault()});
addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat)chiedi()});

stato.onKill=()=>contaNemico(!!attivo?.colpo);
{const ng=stato.newGame;stato.newGame=function(){ferma();chiesto=false;ng()}}
{const up=stato.update;stato.update=function(dt){
  up(dt);if(stato.state!=='play')return;
  const g=navigator.getGamepads?[...navigator.getGamepads()].find(x=>x):null,b=!!(g?.buttons[2]?.pressed||g?.buttons[3]?.pressed);if(b&&!pad)chiesto=true;pad=b;
  if(chiesto){chiesto=false;spara()}
  scorriCombo(dt);
  if(attivo?.passo(dt))ferma()}}
{const f=stato.frame;stato.frame=function(now){mostraBarra();f(now)}}
}

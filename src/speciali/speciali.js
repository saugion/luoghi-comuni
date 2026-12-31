import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {$} from '../motore/00-base.js';
import {P, cell, snd, noise, boom, burp, rumble, addTrauma, isSolid} from '../motore/04-stato-audio-input.js';
import {burst, killFoe} from '../motore/05-logica.js';
import {caricaPiena, livelloCarica, svuotaCarica, scorriCombo, contaNemico} from '../motore/25-combo.js';
import {OGGETTI} from './oggetti.js';
import {GLOWT} from '../citta/venezia/02-3d.js';
import {inquadrati, fondo} from './vista.js';

// ================= one special weapon for each city, fired once for each full bar =================
// They differ in looks, not in strength: every one takes all the foes the player can see when it is fired, and is
// seen travelling to them, down to the end of the street or square.
const BALLO=3.6,TETTO=8;   // TETTO: seconds after which any target still standing is taken anyway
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
  tr:{nome:'Il tram di Opicina senza freni',tipo:'carica',cosa:'tram',colori:[0xffd8a830,0xffffffff,0xffc87a2a],campanella:true},
  pg:{nome:'Il Grifo e il Leone',tipo:'carica',cosa:'grifoleone',colori:[0xff52483a,0xff4a9ab0,0xffffffff]},
  ur:{nome:'Il nasone del Duca',tipo:'starnuto',testa:'duca',cosa:'folata',colore:0xf4f0d8,colori:[0xffffffff,0xffd8f0f8,0xffa8e0c0],effetto:'vola'},
  tp:{nome:'La treccia di Tropea',tipo:'treccia',cosa:'cipolla',colori:[0xff50148a,0xff9060c8,0xffffe0a0]},
  mt:{nome:'L’assalto al Carro della Bruna',tipo:'onda',cosa:'popolano',colore:0xe8c060,colori:[0xff30b8f0,0xffffffff,0xff2030c8,0xffc88a2a],effetto:'assalto'},
  ao:{nome:'Colata di fonduta',tipo:'onda',cosa:'crostino',colore:0xf0c030,colori:[0xff30c8f8,0xff80e8ff,0xff1898e0]},
  aq:{nome:'La Perdonanza',tipo:'onda',cosa:'fiaccola',colore:0xf0c860,colori:[0xff60d8ff,0xffffffff,0xff30a0f0],effetto:'perdono'}};

let attivo=null,bottone,velo,pad=false,chiesto=false;
const stampi={};
const distanza=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
// an angle as seen from where the player looks, between -PI and PI
const scarto=f=>{const d=Math.atan2(f.y-P.y,f.x-P.x)-P.a;return Math.atan2(Math.sin(d),Math.cos(d))};
// the point `d` cells away in the direction `a`, or the last free one before a wall
function fin(a,d){const c=Math.cos(a),s=Math.sin(a);let r=1;while(r+.5<=d&&!isSolid(cell(P.x+c*(r+.5),P.y+s*(r+.5))))r+=.5;return{x:P.x+c*r,y:P.y+s*r,finta:true}}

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

// a ring on the ground with a low wall on its rim: the front of whatever spreads out
function cerchio(colore){
  const muro=usaEGetta(new THREE.CylinderGeometry(1,1,1,64,1,true),colore,.6,THREE.DoubleSide),piano=usaEGetta(new THREE.RingGeometry(.55,1,64,8),colore,.45,THREE.DoubleSide);
  piano.rotation.x=-Math.PI/2;
  return(x,y,r,alto,fade)=>{muro.visible=piano.visible=fade>0;muro.position.set(x,alto/2,y);muro.scale.set(r,alto,r);muro.material.opacity=.6*fade;piano.position.set(x,.05,y);piano.scale.set(r,r,1);piano.material.opacity=.45*fade}}
// opacity of something that has gone as far as it had to, at time `fine`
const spegni=(t,fine)=>Math.max(0,1-Math.max(0,t-fine)/.5);

// ---------- the ways of hitting. Each gets the targets and how far the street goes (`meta`) and returns a step(dt)
// that says true when it is over ----------
const MODI={
  // things fall from the sky in a front that runs down the street: one on each foe, more all around for the show
  pioggia(s,L,meta){
    const cade=(mira,attesa)=>({mira,x:mira.x,y:mira.y,d:distanza(mira,P),t:-attesa,m:null}),gocce=L.map((f,i)=>cade(f,distanza(f,P)/16+(i%5)*.07));
    for(let i=0;i<24;i++){const a=Math.random()*6.28,r=3+Math.random()*3.5;gocce.push(cade({x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r,finta:true},Math.random()*1.4))}
    for(let i=0,n=Math.ceil(meta*1.6);i<n;i++){const p=fin(P.a+(Math.random()-.5)*1.1,1.5+meta*i/n);gocce.push(cade(p,distanza(p,P)/16+Math.random()*.4))}
    return dt=>{let resta=false;
      for(const g of gocce){if(g.fatta)continue;resta=true;g.t+=dt;if(g.t<0)continue;
        const q=Math.min(1,g.t/.7),z=(g.mira.finta?0:g.mira.z+g.mira.hs/2)+5*(1-q*q);
        if(!g.mira.finta&&!g.mira.dead){g.x=g.mira.x;g.y=g.mira.y}
        g.m||=nuovo(s.cosa);g.m.position.set(g.x,z,g.y);g.m.rotation.set(g.t*7,g.t*5,0);g.m.scale.setScalar(1+g.d/30);
        if(q<1)continue;g.fatta=true;togli(g.m);burst(g.x,g.y,.1,g.mira.finta?6:16,s.colori,2.2,.5);
        if(!g.mira.finta){colpisci(g.mira,s.colori);addTrauma(.15)}else noise(.12,.08,900,120)}
      return!resta}},

  // thrown from the hand all at once, in a fan, each one curving on to its foe; the rest fly to the end of the street
  lancio(s,L,meta){
    const n=Math.max(18,L.length+10),x0=P.x+Math.cos(P.a)*.4,y0=P.y+Math.sin(P.a)*.4,
      tiri=Array.from({length:n},(_,i)=>{const f=L[i]||null,k=i-L.length,fine=f?null:fin(P.a+((k%5)/4-.5)*1.2,meta*(k+1)/(n-L.length)),d=distanza(f||fine,P);
        return{f,fine,lato:((i%7)/6-.5)*2.2,durata:.5+d/18,d,m:nuovo(s.cosa),fatto:false}});
    let t=0;
    return dt=>{t+=dt;let resta=false;
      for(const g of tiri){if(g.fatto)continue;resta=true;
        const q=Math.min(1,t/g.durata),arco=Math.sin(q*Math.PI),m=g.f||g.fine,dx=m.x-x0,dy=m.y-y0,d=Math.hypot(dx,dy)||1,z1=g.f?g.f.z+g.f.hs/2:.1;
        g.m.position.set(x0+dx*q-dy/d*arco*g.lato,.4+(z1-.4)*q+arco*Math.min(1.6,.4+g.d*.06),y0+dy*q+dx/d*arco*g.lato);g.m.rotation.set(t*9,t*11,0);g.m.scale.setScalar(1+q*g.d/14);
        if(q<1)continue;g.fatto=true;togli(g.m);if(g.f)colpisci(g.f,s.colori);else burst(g.fine.x,g.fine.y,.1,8,s.colori,1.6,.4)}
      return!resta}},

  // one huge thing falls where you are looking and the shock runs out from it to the end of the street
  schianto(s,L,meta){
    const c=Math.cos(P.a),q=Math.sin(P.a);let lontano=1.5;while(lontano<5&&!isSolid(cell(P.x+c*(lontano+1),P.y+q*(lontano+1))))lontano+=.5;
    const x=P.x+c*lontano,y=P.y+q*lontano;
    const ombra=usaEGetta(new THREE.CircleGeometry(1,32),0x000000,.4);ombra.rotation.x=-Math.PI/2;ombra.position.set(x,.03,y);
    const m=nuovo(s.cosa);m.rotation.order='YXZ';let t=0,colpito=false,onda=null;snd(900,1,'sawtooth',.06,-760);
    const attesi=L.map(f=>({f,d:Math.hypot(f.x-x,f.y-y)})),arrivo=Math.max(meta-lontano,...attesi.map(a=>a.d))+1,v=Math.max(12,arrivo/1.4);
    return dt=>{t+=dt;
      if(t<1){const k=t*t;m.position.set(x,.5+4*(1-k),y);m.rotation.set(0,-P.a,.9+(1-k)*3);m.scale.setScalar(.8);ombra.scale.setScalar(.2+.8*k);return false}
      if(!colpito){colpito=true;m.position.y=.5;m.rotation.z=.9;boom(true);rumble();addTrauma(.9);onda=cerchio(0xd8a070);
        for(let i=0;i<10;i++){const a=i*.63;burst(x+Math.cos(a)*1.3,y+Math.sin(a)*1.3,.1,12,s.colori,3,.7)}}
      const r=(t-1)*v;onda(x,y,Math.max(.1,r),.45*(1+r/18),spegni(t,1+arrivo/v));
      for(let i=-3;i<=3;i++){const a=P.a+i*.13+Math.random()*.1;burst(x+Math.cos(a)*r,y+Math.sin(a)*r,.3*Math.random(),2,s.colori,2,.35,3)}
      for(const a of attesi)if(!a.f.dead&&r>=a.d)colpisci(a.f,s.colori);
      const k=Math.max(0,(t-1.6)/.3);m.scale.setScalar(Math.max(.01,.8*(1-k)));ombra.material.opacity=.4*Math.max(0,1-k);return k>=1&&r>=arrivo&&spegni(t,1+arrivo/v)===0}},

  // one warden for each foe: they run out of your shoes, blow the whistle and take them away
  squadra(s,L){
    const agenti=L.map((f,i)=>{const a=P.a+(i/L.length-.5)*2,x=P.x+Math.cos(a)*.8,y=P.y+Math.sin(a)*.8,libero=cell(x,y)==='.';
      const g={f,x:libero?x:P.x,y:libero?y:P.y,t:-(i%6)*.08,m:null};g.via=strada(g.x,g.y,f.x,f.y)||[];
      // the farther the foe, the faster the warden: nobody waits more than a couple of seconds
      let lungo=0,px=g.x,py=g.y;for(const [qx,qy]of g.via){lungo+=Math.hypot(qx-px,qy-py);px=qx;py=qy}
      g.v=Math.max(8,(lungo||distanza(f,g))/1.8);g.troppo=(lungo||distanza(f,g))/g.v+.6;return g});
    const fischio=()=>{snd(2300,.12,'square',.05);snd(2300,.28,'square',.05,0,.15)};fischio();
    return dt=>{let resta=false;
      for(const g of agenti){g.t+=dt;if(g.fatto){if(g.m&&g.t>g.fatto+.5)togli(g.m);else resta=true;continue}resta=true;if(g.t<0)continue;
        g.m||=nuovo(s.cosa);
        const [tx,ty]=g.via.length?g.via[0]:[g.f.x,g.f.y],dx=tx-g.x,dy=ty-g.y,d=Math.hypot(dx,dy)||1,v=Math.min(d,g.v*dt);g.x+=dx/d*v;g.y+=dy/d*v;if(d<=v+.01)g.via.shift();
        g.m.position.set(g.x,Math.abs(Math.sin(g.t*14))*.05,g.y);g.m.scale.setScalar(1+Math.min(.6,distanza(g,P)/30));g.m.rotation.y=-Math.atan2(dy,dx);g.m.getObjectsByProperty('name','gamba').forEach((l,i)=>l.rotation.z=Math.sin(g.t*16+i*Math.PI)*.7);
        // arrived, or too long on the way (walls, water, a window): the fine gets there anyway
        if(g.f.dead||Math.hypot(g.f.x-g.x,g.f.y-g.y)<.8||g.t>g.troppo){if(!g.f.dead){fischio();colpisci(g.f,s.colori)}g.fatto=g.t}}
      return!resta}},

  // a ring that grows from your feet to the end of the street: water, wind, smog, pesto or tagliatelle
  onda(s,L,meta){
    const anello=cerchio(s.colore),tono='#'+s.colore.toString(16).padStart(6,'0');
    velo.style.background=s.effetto==='vola'?`repeating-linear-gradient(172deg,transparent 0 22px,#fff9 23px 25px,transparent 26px 61px),linear-gradient(90deg,transparent,${tono}66,transparent) 0 0/420px 100%`:tono;
    // smog is thick: brown-grey clouds rolling inside the ring
    const nubi=s.effetto==='soffoca'?Array.from({length:60},(_,i)=>{const m=metti(new THREE.Sprite(new THREE.SpriteMaterial({map:GLOWT(),color:i%2?0x8a8270:0x5c5a50,transparent:true,depthWrite:false}))),taglia=1+Math.random()*1.4;m.userData.usaEGetta=true;
      return{m,taglia,a:i%3?P.a+(Math.random()-.5)*1.4:Math.random()*6.28,d:.25+Math.random()*.75,z:.25+Math.random()*.8}}):[];
    // water, sauce and pesto stay on the street behind the front, then go; rings every few cells follow the slopes
    const assalto=s.effetto==='assalto',lago=['vola','soffoca','perdono'].includes(s.effetto)||assalto?null:usaEGetta(new THREE.RingGeometry(.01,1,64,24),s.colore,.4,THREE.DoubleSide);
    if(lago)lago.rotation.x=-Math.PI/2;
    // what rides the crest of the wave: most of it where the player is looking
    const cresta=s.cosa?Array.from({length:44},(_,i)=>({m:nuovo(s.cosa),a:i<30?P.a+(i/29-.5)*1.4:P.a+.7+(i-29.5)/14*(6.28-1.4)})):[];
    const x=P.x,y=P.y,attesi=L.map(f=>({f,d:Math.hypot(f.x-x,f.y-y),t:0,preso:false})),arrivo=Math.max(meta,...attesi.map(a=>a.d))+1,v=Math.max(6,arrivo/2.2),fine=arrivo/v;
    // the papier-mâché cart of the Bruna stands in the street, shakes and is torn to pieces by the crowd
    let carro=null;if(assalto){const q=fin(P.a,Math.min(3.5,meta));carro={...q,m:nuovo('carro')};carro.m.position.set(q.x,0,q.y);carro.m.rotation.y=Math.PI-P.a}
    let t=0,suono=0;
    noise(2,.3,s.effetto==='vola'?2600:900,90);
    return dt=>{t+=dt;const r=.6+t*v,fade=spegni(t,fine),alto=(s.effetto==='vola'?1.1:.5)*(.8+.2*Math.sin(t*18))*(1+r/22);
      velo.style.opacity=fade*(s.effetto==='vola'||s.effetto==='soffoca'?.45:.16);if(s.effetto==='vola')velo.style.backgroundPositionX=`${t*1400}px`;
      anello(x,y,r,alto,fade);
      if(carro){carro.m.rotation.z=Math.sin(t*38)*.07*Math.min(1,t*2);
        if(t>.8){togli(carro.m);boom(true);addTrauma(.6);for(let i=0;i<5;i++)burst(carro.x,carro.y,.3+i*.3,26,s.colori,3.2,1.2,4);carro=null}}
      if(lago){lago.visible=fade>0;lago.position.set(x,.04,y);lago.scale.set(r,r,1);lago.material.opacity=(s.effetto==='affoga'?.55:.35)*fade}
      if(fade>0)for(let i=0;i<14;i++){const a=i<7?Math.random()*6.28:P.a+(Math.random()-.5)*1.3;burst(x+Math.cos(a)*r,y+Math.sin(a)*r,alto*Math.random(),1,s.colori,1,.35,3)}
      for(const n of nubi){const nr=r*n.d;n.m.position.set(x+Math.cos(n.a+Math.sin(t*2)*.1)*nr,n.z,y+Math.sin(n.a+Math.sin(t*2)*.1)*nr);n.m.scale.setScalar(n.taglia*(1+nr/14));n.m.material.opacity=.75*fade}
      cresta.forEach(({m,a},i)=>{m.position.set(x+Math.cos(a)*r,assalto?Math.abs(Math.sin(t*13+i))*.12:alto*(.8+.35*Math.sin(t*9+i*2)),y+Math.sin(a)*r);m.rotation.set(Math.sin(t*7+i)*.4,Math.PI/2-a,Math.sin(t*5+i*3)*.4);m.scale.setScalar(Math.max(.01,fade*(1+r/12)))})
      if((suono-=dt)<=0){suono=.3;noise(.3,.14,1500,200)}
      let resta=false;
      for(const a of attesi){const f=a.f;if(f.dead)continue;resta=true;if(!a.preso){if(r<a.d)continue;a.preso=true;f.hid=false;f.awake=false;
          const tinta={verde:0x4aa81c,soffoca:0x3a3a36}[s.effetto];if(tinta)f.m?.traverse(o=>{if(o.isMesh)for(const mt of[].concat(o.material)){mt.color?.setHex(tinta)}})}
        a.t+=dt;f.wind=0;f.cd=9;f.hurt=0;
        if(s.effetto==='vola'){f.z+=dt*4.5;const dx=f.x-x,dy=f.y-y,d=Math.hypot(dx,dy)||1;f.x+=dx/d*dt*3;f.y+=dy/d*dt*3;if(f.m)f.m.rotation.z=a.t*14}
        // the pardoned turn round and go home, bowing and mending their ways
        if(s.effetto==='perdono'){const dx=f.x-x,dy=f.y-y,d=Math.hypot(dx,dy)||1;stato.tryMove(f,dx/d*dt*1.4,dy/d*dt*1.4,.2,false);
          if(f.m){f.m.rotation.y=-Math.atan2(dy,dx);f.m.rotation.z=-.3*Math.min(1,a.t*3)}
          burst(f.x,f.y,f.z+f.hs*1.1,1,s.colori,.4,.5,1)}
        if(a.t>({vola:.55,perdono:1.2}[s.effetto]??.3))colpisci(f,s.colori)}
      return fade===0&&!resta}},

  // the Duke of Montefeltro, in profile as in his portrait: he draws breath, turns to the street and sneezes it away
  starnuto(s,L,meta){
    const x=P.x+Math.cos(P.a)*3,y=P.y+Math.sin(P.a)*3,m=nuovo(s.testa),profilo=-P.a+Math.PI/2,avanti=-P.a;
    m.position.set(x,.75,y);let t=0,scoppio=null;snd(220,.8,'sine',.12,420);
    return dt=>{t+=dt;
      const fiato=Math.min(1,t/.8),gira=Math.max(0,Math.min(1,(t-.75)/.25)),via=Math.max(0,(t-1.5)/.4);
      m.rotation.set(0,profilo+(avanti-profilo)*gira,t<.9?fiato*.28:-.3,'YXZ');
      m.scale.setScalar(Math.max(.01,Math.min(1,t*5)*(1+.18*fiato-.3*gira)*(1-via)));m.position.y=.75+1.2*gira;
      if(t>=1&&!scoppio){scoppio=MODI.onda(s,L,meta);noise(.5,.4,3200,300);addTrauma(.7)}
      return scoppio?scoppio(dt)&&via>=1:false}},

  // three strokes of the great bells: the sound runs down the street, those it reaches reel, and down they go
  campane(s,L,meta){
    const x=P.x,y=P.y,attesi=L.map(f=>({f,d:distanza(f,P),t:-1})),arrivo=Math.max(meta,...attesi.map(a=>a.d))+1,v=Math.max(8,arrivo/1.6);
    const campane=[0,1,2].map(i=>{const a=P.a+(i-1)*.75,m=nuovo(s.cosa);return{m,x:x+Math.cos(a)*2.2,y:y+Math.sin(a)*2.2}}),
      cerchi=[0,1,2].map(()=>cerchio(0xffd860));
    let t=0,rintocchi=0;
    return dt=>{t+=dt;
      if(rintocchi<3&&t>=rintocchi*.45){rintocchi++;for(const [f,vol]of[[196,.2],[392,.1],[587,.06]])snd(f,1.3,'sine',vol,-4);addTrauma(.2)}
      const fade=Math.max(0,1-Math.max(0,t-arrivo/v-1)/.5);
      campane.forEach((c,i)=>{c.m.position.set(c.x,1.55+Math.sin(t*2+i)*.05,c.y);c.m.rotation.set(Math.sin(t*5.2+i*2.1)*.55,-P.a,0);c.m.scale.setScalar(Math.max(.01,Math.min(1,t*4)*fade))});
      cerchi.forEach((anello,i)=>{const e=t-i*.45,r=.3+Math.max(0,e)*v;anello(x,y,r,.9+r/30-i*.2,e>0?spegni(e,arrivo/v)*.8:0)});
      let resta=false;
      for(const a of attesi){const f=a.f;if(f.dead)continue;resta=true;if(t*v<a.d)continue;
        if(a.t<0){a.t=0;f.hid=false;f.awake=true;f.stordito=2;f.wind=0;f.chg=0;burst(f.x,f.y,f.z+f.hs,14,s.colori,1.4,.5)}
        a.t+=dt;if(f.m)f.m.rotation.z=Math.sin(a.t*18)*.3;
        if(a.t>.7){f.stordito=0;colpisci(f,s.colori)}}
      return fade===0&&!resta}},

  // the village band strikes up the oompah: the music reaches them, they pair off, dance and slap each other, and drop
  banda(s,L,meta){
    // the players stand along the two sides, so that the middle of the view stays clear for what happens to the foes
    const banda=[[-1,2.5],[1,3],[-1,3.7]].map(([lato,d])=>{const c=Math.cos(P.a),q=Math.sin(P.a);let largo=1.2,x,y;
      do{x=P.x+c*d-q*lato*largo;y=P.y+q*d+c*lato*largo;largo-=.2}while(largo>=0&&isSolid(cell(x,y)));
      if(isSolid(cell(x,y))){const p=fin(P.a,d);x=p.x;y=p.y}
      const m=nuovo(s.cosa);m.position.set(x,0,y);return{m,x,y}});
    const x0=P.x,y0=P.y,attesi=L.map(f=>({f,d:distanza(f,P),preso:false})),arrivo=Math.max(meta,...attesi.map(a=>a.d))+1,v=Math.max(8,arrivo/1.8),musica=cerchio(0xffd860),durata=Math.max(BALLO,arrivo/v+1.6);
    let t=0,battuta=0,sberla=.5;
    return dt=>{t+=dt;
      // oom on the low note, pah on the two high ones
      if(t<durata&&t>=battuta*.24){const forte=battuta%2===0;if(forte)snd(battuta%4?98:131,.2,'sawtooth',.16,-6);else for(const f of[392,494])snd(f,.1,'square',.045);battuta++}
      banda.forEach((b,i)=>{b.m.position.y=Math.abs(Math.sin(t*13+i))*.09;b.m.rotation.set(Math.sin(t*6.5+i)*.12,Math.atan2(-(P.y-b.y),P.x-b.x),0,'YXZ');b.m.scale.setScalar(Math.max(.01,Math.min(1,t*5)*Math.min(1,(durata+.6-t)*4)))});
      const r=.6+t*v,fade=spegni(t,arrivo/v);musica(x0,y0,r,.3+r/40,fade*.7);
      if(fade>0)for(let i=0;i<8;i++){const a=P.a+(Math.random()-.5)*1.3;burst(x0+Math.cos(a)*r,y0+Math.sin(a)*r,.3+Math.random()*.7,1,s.colori,.8,.5,1)}
      const schiaffo=t>=sberla&&t<durata;if(schiaffo){sberla+=.45;noise(.07,.3,2600,500)}
      attesi.forEach((a,i)=>{const f=a.f;if(f.dead)return;
        if(!a.preso){if(r<a.d)return;a.preso=true;f.hid=false;f.awake=true;f.stordito=durata+1;f.wind=0;f.chg=0}
        // towards the partner, as far as arm's length
        const c=L[i^1];if(c&&!c.dead){const dx=c.x-f.x,dy=c.y-f.y,d=Math.hypot(dx,dy);if(d>.6&&d<6)stato.tryMove(f,dx/d*dt*1.6,dy/d*dt*1.6,.2,false)}
        f.z=Math.abs(Math.sin(t*13+i*1.7))*.16;if(f.m)f.m.rotation.z=Math.sin(t*13+i*Math.PI)*.3;
        if(schiaffo&&(i+Math.round(t/.45))%2)burst(f.x,f.y,f.z+f.hs*.85,9,s.colori,1.6,.35)});
      if(t<durata)return false;
      for(const f of L){if(f.dead)continue;f.stordito=0;if(f.m)f.m.rotation.z=0;f.z=0;colpisci(f,s.colori)}
      return t>durata+.6}},

  // a giant braid unrolls along the streets to each foe and to the far end; where it arrives the onions burst, and
  // they give up in tears
  treccia(s,L,meta){
    const code=[...L.map(f=>({f,d:distanza(f,P)})),{f:null,d:meta,meta:fin(P.a,meta)}].map(c=>{const a=c.f||c.meta,via=strada(P.x,P.y,a.x,a.y)||[[a.x,a.y]];
      // one onion every third of a cell along the way
      const punti=[];let x=P.x,y=P.y;for(const [qx,qy]of via){const d=Math.hypot(qx-x,qy-y),n=Math.max(1,Math.round(d/.34));for(let i=1;i<=n;i++)punti.push([x+(qx-x)*i/n,y+(qy-y)*i/n]);x=qx;y=qy}
      return{...c,punti,fatti:0,m:[],pianto:0,arrivata:false}});
    const v=Math.max(22,Math.max(...code.map(c=>c.punti.length))/1.6),visti=new Set();let t=0,suono=0;noise(1.2,.25,900,100);
    return dt=>{t+=dt;const testa=t*v,fade=Math.max(0,1-Math.max(0,t-code.reduce((m,c)=>Math.max(m,c.punti.length),0)/v-.9)/.4);let resta=false;
      if((suono-=dt)<=0&&fade===1){suono=.16;snd(220+Math.random()*200,.09,'triangle',.07,-90)}
      for(const c of code){
        while(c.fatti<Math.min(c.punti.length,testa)){const [x,y]=c.punti[c.fatti],i=c.fatti++,k=(x*3|0)+','+(y*3|0);if(visti.has(k))continue;visti.add(k);   // the shared stretch is drawn once
          const m=nuovo(s.cosa);if(Math.hypot(x-P.x,y-P.y)<1.1)continue;   // none in the player's face
          m.position.set(x+(i%2?.09:-.09),.12,y+(i%2?-.09:.09));m.userData.i=i;c.m.push(m)}
        for(const m of c.m)m.scale.setScalar(Math.max(.01,fade*.6*(1+.25*Math.sin(t*12-m.userData.i*.7))));
        if(c.fatti<c.punti.length){resta=true;continue}
        if(!c.arrivata){c.arrivata=true;const [x,y]=c.punti.at(-1);burst(x,y,.3,20,s.colori,2.4,.6);noise(.18,.14,2200,300);if(c.f&&!c.f.dead){c.f.awake=false;c.f.hid=false}}
        const f=c.f;if(!f||f.dead)continue;resta=true;c.pianto+=dt;f.wind=0;f.cd=9;f.hurt=0;
        // tears
        burst(f.x,f.y,f.z+f.hs*.8,2,[0xffffd890,0xfffff0d0],1.1,.35,3);if(f.m)f.m.rotation.z=Math.sin(c.pianto*20)*.18;
        if(c.pianto>.55)colpisci(f,s.colori)}
      return fade===0&&!resta}},

  // the bulls, or the runaway trams, run off down the streets and take them one after the other, to the far end
  carica(s,L,meta){
    const quanti=Math.min(3,Math.ceil(L.length/4)),fianco=[...L].sort((a,b)=>scarto(a)-scarto(b)),testa=fin(P.a,meta);
    // one for each side of the view; the middle one carries on to the end of the street
    const corse=Array.from({length:quanti},(_,i)=>corsa(s,fianco.slice(Math.round(i*L.length/quanti),Math.round((i+1)*L.length/quanti)).sort((a,b)=>distanza(a,P)-distanza(b,P)),i===(quanti>>1)?testa:null));
    noise(.8,.3,500,80);snd(90,.7,'sawtooth',.14,-35);
    if(s.campanella)for(let i=0;i<6;i++)snd(1320,.12,'triangle',.12,0,i*.17);   // ding ding: no brakes
    let t=0,passo=0;
    return dt=>{t+=dt;const polvere=(passo-=dt)<=0;if(polvere){passo=.14;noise(.06,.16,700,150)}
      let resta=false;for(const c of corse)if(!c(dt,t,L,polvere))resta=true;
      return!resta}}};

// one run of the bull or the tram: its own targets, nearest first, then `meta` if given
function corsa(s,mie,meta){
  const m=nuovo(s.cosa),gambe=m.getObjectsByProperty('name','gamba');let x=P.x+Math.cos(P.a)*.9,y=P.y+Math.sin(P.a)*.9,dir=P.a,via=[],mira=null,finito=false;
  if(cell(x,y)!=='.'){x=P.x;y=P.y}
  let lungo=0,px=x,py=y;for(const f of mie){lungo+=Math.hypot(f.x-px,f.y-py);px=f.x;py=f.y}
  if(meta)lungo+=Math.hypot(meta.x-px,meta.y-py);
  const svelto=Math.max(9,lungo/3.5);
  return(dt,t,tutti,polvere)=>{if(finito)return true;
    if(!mira||mira.dead||mira===meta&&!via.length&&Math.hypot(mira.x-x,mira.y-y)<.3){
      if(mira===meta&&mira)meta=null;
      mira=mie.find(f=>!f.dead)||meta;via=mira?strada(x,y,mira.x,mira.y):[];
      // behind a wall or out on the water: hit from where it is
      if(mira&&!via){if(mira===meta)meta=null;else colpisci(mira,s.colori);mira=null;via=[];return false}
      if(!mira){finito=true;togli(m);return true}}
    let fare=svelto*dt;while(fare>0){const [tx,ty]=via.length?via[0]:[mira.x,mira.y],dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy);
      if(d<=fare){x=tx;y=ty;fare-=d;if(!via.length)break;via.shift()}else{x+=dx/d*fare;y+=dy/d*fare;fare=0}
      if(d>.01){const giro=Math.atan2(dy,dx)-dir;dir+=Math.atan2(Math.sin(giro),Math.cos(giro))*Math.min(1,dt*12)}}
    for(const f of tutti)if(!f.dead&&Math.hypot(f.x-x,f.y-y)<1){colpisci(f,s.colori);addTrauma(.2)}
    m.position.set(x,Math.abs(Math.sin(t*16))*.04,y);m.rotation.y=-dir;m.scale.setScalar(Math.min(1,t*4)*(1+Math.min(.5,Math.hypot(x-P.x,y-P.y)/40)));gambe.forEach((g,i)=>g.rotation.z=Math.sin(t*18+i*1.7)*.7);
    if(polvere)burst(x-Math.cos(dir)*.6,y-Math.sin(dir)*.6,.05,7,s.colori,1.4,.5);
    return false}}

// the streets between two points, as cell centres; null when the far one cannot be reached on foot
export function strada(x0,y0,x1,y1){
  const W=stato.MW,da=(y0|0)*W+(x0|0),a=(y1|0)*W+(x1|0),prima=new Int32Array(W*stato.MH).fill(-1),q=[da];prima[da]=da;
  for(let h=0;h<q.length&&prima[a]<0;h++){const c=q[h];for(const n of[c-1,c+1,c-W,c+W]){if(n<0||n>=prima.length||prima[n]>=0||stato.FT[n]===9||stato.FT[n]===4)continue;prima[n]=c;q.push(n)}}
  if(prima[a]<0)return null;
  const via=[];for(let c=a;c!==da;c=prima[c])via.unshift([c%W+.5,(c/W|0)+.5]);return via}

function spara(){
  if(stato.state!=='play'||attivo||!caricaPiena())return;
  const s=SPECIALI[stato.C.id],L=inquadrati();
  if(!L.length){stato.say('Nessun nemico in vista: tienila da parte',1.6);return}
  svuotaCarica();attivo={pezzi:[],colpo:false,bersagli:L,colori:s.colori,t:0};attivo.passo=MODI[s.tipo](s,L,fondo());
  stato.say(s.nome+'!',2.2);addTrauma(.25);[392,523,659,784].forEach((f,i)=>snd(f,.2,'sawtooth',.07,0,i*.07));if(stato.C.id==='na')burp()}

function avanza(dt){
  attivo.t+=dt;const finito=attivo.passo(dt);
  if(!finito&&attivo.t<TETTO)return;
  for(const f of attivo.bersagli)colpisci(f,attivo.colori);
  ferma()}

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
  if(attivo)avanza(dt)}}
{const f=stato.frame;stato.frame=function(now){mostraBarra();f(now)}}
}

import {SOGLIA} from './34-scatto.js';
import {lancia, sullAnello} from './33-parabole.js';
import {secondi} from './21-cartolina.js';
import {stato} from '../stato.js';
import {$, W, F} from './00-base.js';
import {OPT, rnd} from './01-opzioni.js';
import {BEH, ground} from '../citta/bologna-napoli/01-dati.js';
import {pick} from '../citta/milano/01-dati.js';
import {vlWake, talk, frase} from './03-voci.js';
import {WAKE} from './03b-carica-mappa.js';
import {P, foes, items, obs, total, need, tram, VES, isSolid, cell, covered, opaque, VDX, VDY, snd, noise, boom, burp, rumble, bell, K, stickEl, knobEl, updHud, addTrauma, hitStop, pause, buildFlow, flowStep} from './04-stato-audio-input.js';
import {LV} from './16-difficolta.js';
import {BASSI} from './12-collisioni.js';
import {honk} from '../citta/milano/02-3d.js';
import {vespaHorn} from '../citta/palermo/02-3d.js';

// ================= game logic =================
export function los(ax,ay,bx,by){const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d/.2);for(let i=1;i<n;i++){if(opaque(cell(ax+(bx-ax)*i/n,ay+(by-ay)*i/n)))return false}return true}

export function blocked(x,y,r,fly,oldx,oldy){for(const [ox,oy]of[[-r,-r],[r,-r],[-r,r],[r,r]]){const c=cell(x+ox,y+oy);if(isSolid(c)||(fly&&c==='p'))return true}
  if(!fly)for(const o of obs){if(!o.r||stato.scavalco&&BASSI.has(o.k))continue;const dn=Math.hypot(o.x-x,o.y-y);if(dn<o.r+r&&dn<Math.hypot(o.x-oldx,o.y-oldy))return true}return false}

function tryMove(o,dx,dy,r,fly){let moved=false;if(!blocked(o.x+dx,o.y,r,fly,o.x,o.y)){o.x+=dx;moved=true}if(!blocked(o.x,o.y+dy,r,fly,o.x,o.y)){o.y+=dy;moved=true}return moved}

export function cam(){const dx=Math.cos(P.a),dy=Math.sin(P.a),L=(W/2)/F;return{dx,dy,px:-dy*L,py:dx*L}}

export function burst(x,y,z,n,cols,sp=2,life=.6,g=6){for(let i=0;i<n;i++){const a=rnd()*6.28,v=sp*(.3+rnd());stato.parts.push({x,y,z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:rnd()*sp*1.2,life:life*(.5+rnd()),col:cols[(rnd()*cols.length)|0],g})}}

export const COLS={s:[0xff2a30d8,0xffd06a3a,0xff111111,0xff88b0e8],w:[0xff20d0f0,0xff3a2a2a,0xff78a8e0],u:[0xfff0f4f4,0xffc6beb8,0xff20c0f0],r:[0xff2020d0,0xff3ad2ff,0xff1e1a1a,0xffa0f6ff],pz:[0xff2a96d8,0xff1a20c8,0xfff0faff,0xff3a9a2a],bt:[0xff40d0ff,0xff1818c8,0xffc0f8ff],lp:[0xff1a7aff,0xff1020a0,0xffa0f0ff,0xff101a3a],m:[0xff2020ff,0xff3ad6e8,0xff787878,0xff78a813],d:[0xff1a8aff,0xff40b0e8,0xffeeeeee,0xff2a2a2a],c:[0xffeeeeee,0xffa8a09a,0xff908a7d,0xff8aa03f],t:[0xff3aa8e8,0xff7ad6ff,0xff6a76e8],b:[0xff1a8aff,0xff3ad6ff,0xff20202a]};

function shoot(){if(P.ammo<=0){if(P.cd<=0){snd(120,.08,'triangle',.1);P.cd=.35;stato.say(stato.C.txt.noAmmo,1.4)}return}
  P.ammo--;P.cd=.19;P.flash=.08;P.kick=1;addTrauma(.07);snd(380,.1,'square',.09,-250);snd(700,.06,'triangle',.06,300);noise(.06,.08,3000,800);
  const c=cam();let best=null,bs=1e9;
  for(const f of foes){if(f.dead||f.hid)continue;const sx=f.x-P.x,sy=f.y-P.y,d=Math.hypot(sx,sy);if(d>16)continue;let da=Math.atan2(sy,sx)-P.a;da=Math.atan2(Math.sin(da),Math.cos(da));
    if(Math.abs(da)<Math.max(.07,.32/d)+.05&&los(P.x,P.y,f.x,f.y)){const sc=Math.abs(da)*3+d*.05;if(sc<bs){bs=sc;best=f}}}
  const sp=13,z0=.42+(P.jz||0);let vx=c.dx*sp,vy=c.dy*sp,vz=Math.tan(P.pitch||0)*sp;   // with no target the shot goes where you look
  if(best){const tz=best.z+best.hs*.5,dx=best.x-P.x,dy=best.y-P.y,d=Math.hypot(dx,dy);vx=dx/d*sp;vy=dy/d*sp;vz=(tz-z0)/d*sp;best.awake=true}
  // the view follows a shot that goes up (drones, birds, windows): the eye is at .5
  const tz=best?best.z+best.hs*.5:0;P.aim=tz>.8?Math.max(0,Math.min(.6,Math.atan2(tz-.5-(P.jz||0),Math.hypot(best.x-P.x,best.y-P.y)))):0;P.aimT=.7;
  stato.shots.push({x:P.x+c.dx*.25,y:P.y+c.dy*.25,z:z0,vx,vy,vz,life:1.6,f:0});
  for(const f of foes)if(!f.dead&&!f.awake&&Math.hypot(f.x-P.x,f.y-P.y)<7)f.awake=true;
  updHud()}

// why is set when the city did it (tram, traffic, Vesuvius): those do not count for the combo
export function killFoe(f,why){if(!why)stato.onKill?.();f.dead=true;if(rnd()<(P.ammo<30?1:Math.max(stato.C.drop||0,.35))){const it={k:'a',x:f.x,y:f.y};items.push(it);if(stato.ENTS)stato.mkItem3(it)}f.vz=0;f.wind=0;stato.kills++;burst(f.x,f.y,f.z+f.hs/2,60,COLS[f.k],3.6,1.1);burst(f.x,f.y,f.z+f.hs/2,26,[0xff40c0ff,0xff2090ff,0xffffffff],5.5,.45);boom(BEH[f.k]==='d');snd(160,.4,'sawtooth',.08,-120);hitStop(.06);addTrauma(.3);
  const km=stato.C.kill[f.k];if(!why&&km&&rnd()<.45)why=frase(km);if(why)stato.say(why,2);if(stato.kills===total)stato.say(stato.C.txt.all,3);updHud()}

function update(dt){
  const c=cam();let fwd=0,str=0,turn=0;
  if(K.KeyW||K.ArrowUp)fwd+=1;if(K.KeyS||K.ArrowDown)fwd-=1;if(K.KeyA)str-=1;if(K.KeyD)str+=1;if(K.ArrowLeft||K.KeyQ)turn-=1;if(K.ArrowRight||K.KeyE)turn+=1;
  if(stato.stick){let sx=stato.stick.dx,sy=stato.stick.dy;const m=Math.hypot(sx,sy),dz=.14;if(m<dz){sx=sy=0}else{const k=(m-dz)/(1-dz)/m;sx*=k;sy*=k}fwd-=sy;if(performance.now()-stato.stick.t0>SOGLIA)turn+=Math.sign(sx)*Math.abs(sx)**1.6*1.1}
  const gp=navigator.getGamepads?[...navigator.getGamepads()].find(g=>g):null;
  if(gp){const dzv=(x,y)=>{const m=Math.hypot(x,y);if(m<.18)return[0,0];const k=Math.min(1,(m-.18)/.82)/m;return[x*k,y*k]};const [lx,ly]=dzv(gp.axes[0]||0,gp.axes[1]||0),[rx]=dzv(gp.axes[2]||0,gp.axes[3]||0);
    fwd-=ly;str+=lx;turn+=Math.sign(rx)*Math.abs(rx)**1.5*1.3;const b=i=>gp.buttons[i]&&gp.buttons[i].pressed;stato.gpFire=b(7)||b(0)||b(5);if(b(9)&&!stato.gpPause){stato.gpPause=true;pause(true)}else if(!b(9))stato.gpPause=false}
  P.a+=turn*2.6*dt+stato.mouseDX*.0035;stato.mouseDX=0;
  // up and down by hand (finger or mouse); the view stays there until you walk again
  P.lookT=(P.lookT||0)-dt;if(stato.mouseDY){P.look=P.pitch=Math.max(-.6,Math.min(.6,(P.pitch||0)+stato.mouseDY*.005));P.lookT=.4;stato.mouseDY=0}
  else if(P.look&&P.lookT<=0&&Math.hypot(fwd,str)>.15)P.look=Math.abs(P.look)<.005?0:P.look*Math.exp(-dt*5);
  // up quickly, back to level gently once the shooting up is over
  P.aimT=(P.aimT||0)-dt;if(P.lookT<=0){const g=P.aimT>0&&P.aim?P.aim:P.look||0;P.pitch=(P.pitch||0)+(g-(P.pitch||0))*(1-Math.exp(-dt*(g>(P.pitch||0)?9:4)))}
  const sp=3.4*dt*(P.slow||1);let mx=(c.dx*fwd-c.dy*str)*sp,my=(c.dy*fwd+c.dx*str)*sp;const ml=Math.hypot(mx,my);if(ml>sp){mx*=sp/ml;my*=sp/ml}
  stato.tryMove(P,mx,my,.22,false);if(ml>0){const ob=P.bob;P.bob+=dt*10;if(((ob/Math.PI)|0)!==((P.bob/Math.PI)|0)){const t=stato.FT[(P.y|0)*stato.MW+(P.x|0)];if(t===1||t===2)snd(1400,.03,'square',.018);else{noise(.05,.05,700,200);snd(140,.04,'triangle',.05)}}}
  if(ml>0){const fx=P.x+Math.sign(mx)*.4,fy=P.y+Math.sign(my)*.4;if(cell(fx,P.y)==='X'||cell(P.x,fy)==='X'){if(stato.doorOpen)return finish(true);if(stato.msgT<=0)stato.say(`Porta chiusa: trova ancora ${need-stato.coll} ${stato.C.col.many}`,1.8)}}
  const pc=covered(P.x,P.y);$('cover').classList.toggle('on',pc);
  P.cd-=dt;P.flash-=dt;P.tramCd-=dt;if((stato.fireHeld||stato.fireTap||stato.gpFire||K.Space||K.ControlLeft)&&P.cd<=0){stato.shoot();stato.fireTap=false}P.kick=Math.max(0,(P.kick||0)-dt*5.5);
  for(const it of items){if(!it.got&&Math.hypot(it.x-P.x,it.y-P.y)<.6){if(stato.C.pickUp&&stato.C.pickUp(it))continue;if(it.k==='q'){it.got=true;stato.coll++;addTrauma(.12);[660,880,1100,1320].forEach((f,i)=>snd(f,.14,'triangle',.12,0,i*.07));burst(it.x,it.y,.4,40,[0xffffe060,0xffffffff,0xff60e0ff],3,.8);if(stato.coll>=need&&!stato.doorOpen){stato.doorOpen=true;stato.say(stato.C.txt.opened,3.5);bell()}else stato.say(stato.C.col.got(need-stato.coll)+(rnd()<.6?' · «'+frase(stato.C.col.lines)+'»':''),2.2);updHud();continue}if(it.k!=='a'){if(P.hp>=100)continue;P.hp=Math.min(100,P.hp+(it.k==='sp'||stato.C.id==='fi'&&it.k==='r'?100:LV.vita||30));stato.say(it.k==='sp'?stato.C.txt.full:(stato.C.txt.hpPickK?stato.C.txt.hpPickK[it.k]||stato.C.txt.hpPick:it.k==='r'?stato.C.txt.hpPick2:stato.C.txt.hpPick).replace('+30','+'+(LV.vita||30)),1.4)}else{P.ammo+=stato.C.ammoN||25;stato.say(stato.C.txt.ammoPick,1.4)}it.got=true;snd(880,.1,'triangle',.12,400);snd(1320,.12,'triangle',.08,0,.08);addTrauma(.05);updHud()}}
  buildFlow();let fight=0;
  // a blow reaches as far as the figure lets its owner come
  const reach=(f,base)=>Math.max(base,(f.raggio||0)+.15);
  for(const f of foes){
    if(f.dead){if(f.z>0){f.vz-=9*dt;f.z=Math.max(0,f.z+f.vz*dt)}continue}
    f.hurt-=dt;f.cd-=dt;f.ph+=dt*8;
    if(f.stordito>0){f.stordito-=dt;continue}const dx=P.x-f.x,dy=P.y-f.y,d=Math.hypot(dx,dy);
    f.seeT-=dt;if(f.seeT<=0){f.seeT=.12;f.see=d<13&&los(f.x,f.y,P.x,P.y)}   // perception at about 8 Hz
    const see=f.see;if(see&&!f.awake&&(ground(f.k)||!pc||d<5)&&(!f.hid||d<6.5)){f.awake=true;f.cd=Math.max(f.cd,.8);WAKE[f.k]();vlWake(f.k)}
    if(!f.awake||f.quieto)continue;if(see&&d<10)fight=1;
    const fly=!ground(f.k),B=BEH[f.k];let mode='path';
    if(B==='d'){f.z=1.6+Math.sin(f.ph*.4)*.08;
      if(see){mode=d>5.5?'path':d<2.8?'away':'hold'}
      if(f.wind>0){f.wind-=dt;if(pc){f.wind=0;f.cd=.6}else if(f.wind<=0){stato.bolts.push(lancia(f.x,f.y,f.z,P.x,P.y,{by:f.k}));f.cd=(OPT.easy?3:2)+rnd()*1.2;snd(220,.25,'sawtooth',.06,-120)}}
      else if(!pc&&see&&f.cd<=0&&d<12){f.wind=.5;snd(500,.45,'square',.035,900)}}   // telegraph: eye glows and a rising beep before each shot
    else if(B==='c'){const dive=!pc&&d<2.6;if(dive&&!f.diving)snd(1700,.25,'sawtooth',.05,-1100);f.diving=dive;f.z+=((dive?.35:1.3)-f.z)*Math.min(1,dt*3);if(pc&&d<2.4)mode='hold';
      if(!pc&&d<reach(f,.8)&&f.z<.9&&f.cd<=0){stato.hurtP(f.dmg,f.x,f.y,.25);f.cd=OPT.easy?1.5:.9;snd(1500,.08,'square',.06,-900)}}
    else if(B==='i'){if(see){mode=d>6?'path':d<3?'away':'hold'}
      if(f.wind>0){f.wind-=dt;if(f.wind<=0){const v=6,bz=.75;stato.bolts.push({x:f.x,y:f.y,z:bz,vx:dx/d*v,vy:dy/d*v,vz:(.45-bz)/d*v,sx:f.x,sy:f.y,g:1,by:f.k});f.cd=(OPT.easy?3.2:2.2)+rnd()*1.2;snd(900,.12,'triangle',.06,-300);if(rnd()<.6){const q=frase(stato.C.brag);talk(q,'i');if(stato.msgT<=0)stato.say('«'+q+'»',2.2)}}}
      else if(see&&f.cd<=0&&d<10){f.wind=.45;snd(1400,.08,'sine',.05);snd(1700,.08,'sine',.05,0,.1)}}
    else if(B==='k'){if(f.hid){f.hid=false;burst(f.x,f.y,.5,30,[0xff2a2a2a,0xff3a6a4a,0xffd0d8e0,0xff2a5a8a],3,.7);noise(.3,.25,900,120);snd(160,.15,'square',.08,-60);stato.grunt(1.3);addTrauma(.12);if(stato.msgT<=0)stato.say('Un cinghiale esce dal cassonetto!',1.8)}
      mode=(f.stun>0||f.chg>0||f.wind>0||(see&&d<2.6))?'hold':'path';
      if(f.stun>0)f.stun-=dt;
      else if(f.chg>0){f.chg-=dt;const v=(OPT.easy?5.4:6.6)*dt;if(!stato.tryMove(f,f.cx*v,f.cy*v,.25,false)){f.chg=0;f.stun=1.1;f.cd=1.5;noise(.25,.22,500,80);snd(90,.2,'sine',.15,-30);burst(f.x+f.cx*.3,f.y+f.cy*.3,.3,10,[0xff8a9aa8,0xff5a6a7a],1.5,.4);if(d<6)addTrauma(.12)}
        else if(d<reach(f,.75)&&f.cd<=0&&!(P.jz>.1)){f.chg=0;f.cd=1.8;stato.hurtP(f.dmg,f.x,f.y,.55);for(let i=0;i<8;i++)stato.tryMove(P,f.cx*.1,f.cy*.1,.22,false);snd(120,.2,'square',.1,-60);stato.say(frase(stato.C.boarHit||['Travolto da un cinghiale!']),1.8)}}
      else if(f.wind>0){f.wind-=dt;if(f.wind<=0){f.chg=1.3;f.cx=dx/d;f.cy=dy/d;stato.grunt(1.2)}}
      else if(see&&f.cd<=0&&d<8&&d>1){f.wind=OPT.easy?.8:.6;stato.grunt(.7);noise(.5,.06,300,100)}
      else if(d<reach(f,.8)&&f.cd<=0){stato.hurtP(f.dmg*.5,f.x,f.y,.3);f.cd=1.3}}
    else if(B==='v'){mode='hold';const R=f.path;if(R){const ex=R[2]-R[0],ey=R[3]-R[1],L=Math.hypot(ex,ey),ux=ex/L,uy=ey/L,dr=f.mdir;if(f.hk>0)f.hk-=dt;
        if(f.pz>0){f.pz-=dt;f.mv=0}else{const ax=((P.x-f.x)*ux+(P.y-f.y)*uy)*dr,lat=Math.abs(-(P.x-f.x)*uy+(P.y-f.y)*ux),rage=ax>0&&ax<6&&lat<.8,tv=(rage?5.4:3.1)*(OPT.easy?.8:1);
          f.mv+=(tv-f.mv)*Math.min(1,dt*1.6);f.mu+=dr*f.mv*dt/L;if(rage&&f.hk<=0&&ax<4.5){f.hk=3;vespaHorn();const q=frase(stato.C.mline);talk(q,'mt');if(stato.msgT<=0)stato.say('«'+q+'»',1.6)}
          if(f.mu>=1||f.mu<=0){f.mu=Math.max(0,Math.min(1,f.mu));f.mdir=-dr;f.pz=.7;noise(.35,.1,2400,600);snd(180,.3,'sawtooth',.04,120)}}
        f.x=R[0]+ex*f.mu;f.y=R[1]+ey*f.mu;
        if(d<.62&&f.cd<=0&&f.mv>1){f.cd=1.3;stato.hurtP(f.dmg,f.x,f.y,.5);const sg=Math.sign(-(P.x-f.x)*uy+(P.y-f.y)*ux)||1;for(let i=0;i<8;i++)stato.tryMove(P,-uy*sg*.08,ux*sg*.08,.22,false);vespaHorn();noise(.25,.2,1500,200);stato.say(frase(stato.C.motoHit),1.9)}}}
    else if(B==='w'){if(f.flee>0){f.flee-=dt;mode='away'}else if(d<reach(f,.8)&&f.cd<=0){const n=Math.min(P.ammo,8);P.ammo-=n;stato.hurtP(f.dmg,f.x,f.y,.2);f.cd=2.5;f.flee=1.6;snd(1800,.08,'sine',.09);snd(1500,.14,'sine',.08,0,.1);stato.say(stato.C.steal(n),1.8)}}
    else if(d<reach(f,.8)&&f.cd<=0){stato.hurtP(f.dmg,f.x,f.y,.3);f.cd=OPT.easy?1.5:.9;if(f.k==='s'){snd(420,.1,'square',.07);snd(525,.1,'square',.06)}else snd(140,.15,'square',.1,-60)}
    if(d>.6&&mode!=='hold'){let tx,ty;if(mode==='away'){tx=f.x-dx;ty=f.y-dy}else if(see&&d<3&&!(fly&&pc)){tx=P.x;ty=P.y}else{const st=flowStep(f,fly);if(st){tx=st[0];ty=st[1]}else{tx=P.x;ty=P.y}}
      const mx2=tx-f.x,my2=ty-f.y,ml2=Math.hypot(mx2,my2)||1,s2=f.sp*(OPT.easy?.82:1)*dt/ml2;if(!stato.tryMove(f,mx2*s2,my2*s2,.25,fly)){const a=f.ph;stato.tryMove(f,Math.cos(a)*f.sp*dt,Math.sin(a)*f.sp*dt,.25,fly)}}
    for(const g of foes){if(g===f||g.dead)continue;const ex=f.x-g.x,ey=f.y-g.y,e=Math.hypot(ex,ey);if(e<((f.raggio||.55)+(g.raggio||.55))*.45&&e>0)stato.tryMove(f,ex/e*.02,ey/e*.02,.25,fly)}
  }
  for(const s of stato.shots){for(let i=0;i<3&&!s.dead;i++){s.x+=s.vx*dt/3;s.y+=s.vy*dt/3;s.z+=s.vz*dt/3;
      const ch=cell(s.x,s.y);if((isSolid(ch)&&!(ch==='W'&&s.z>(stato.C.wz||.45)))||(ch==='p'&&s.z>(stato.C.vaultH?.(s.x|0,s.y|0)??stato.C.portici??1))||s.z<0){s.dead=true;burst(s.x-s.vx*.01,s.y-s.vy*.01,Math.max(.05,s.z),8,COLS[stato.C.shot],1.5,.4);snd(300,.05,'triangle',.04);break}
      for(const f of foes){if(f.dead||f.hid)continue;if(Math.hypot(f.x-s.x,f.y-s.y)<.4&&Math.abs(s.z-(f.z+f.hs/2))<f.hs*.6+.12){s.dead=true;f.hp-=s.dmg||1;f.hurt=.15;f.awake=true;burst(s.x,s.y,s.z,8,COLS[stato.C.shot],1.8,.4);stato.tryMove(f,s.vx*.012,s.vy*.012,.25,!ground(f.k));
          if(f.hp<=0)killFoe(f);else snd(700,.06,'square',.07);break}}}
    s.f+=dt*14;s.life-=dt;if(s.life<0)s.dead=true}
  stato.shots=stato.shots.filter(s=>!s.dead);
  for(const b of stato.bolts){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.peso)b.vz-=b.peso*dt;b.z+=b.vz*dt;const ch=cell(b.x,b.y);
    if((isSolid(ch)&&!(ch==='W'&&b.z>(stato.C.wz||.45)))||(ch==='p'&&b.z<1.05&&!b.g)||b.z<0){b.dead=true;burst(b.x,b.y,ch==='p'?1:Math.max(0,b.z),12,COLS[stato.C.bolt],1.8,.5);noise(.25,.18,ch==='p'?900:1400,100);if(ch==='p')snd(180,.12,'square',.05);continue}
    // a lob only catches you if you are still where it is falling (the ring) when it comes down
    if(Math.hypot(b.x-P.x,b.y-P.y)<.4&&(b.peso?b.z<1&&sullAnello(b,P.x,P.y):Math.abs(b.z-.5)<.5)){b.dead=true;burst(b.x,b.y,b.z,14,COLS[stato.C.bolt],1.8,.5);boom(false);stato.hurtP(8,b.sx,b.sy,.45)}}
  stato.bolts=stato.bolts.filter(b=>!b.dead);
  // the Red Line tram
  if(stato.C.hazard==='tram'||stato.C.tramRow){const TR=stato.C.tramRow||stato.C.tr,nearTrack=Math.abs(P.y-(TR+.5))<5;
  if(!tram.on){tram.t-=dt;if(tram.t<2.6&&!tram.bell){tram.bell=true;if(nearTrack){bell();stato.say('Din din! Arriva il tram',2)}}
    if(tram.t<=0){tram.on=true;tram.dir=rnd()<.5?1:-1;tram.x=tram.dir>0?-2:stato.MW+2;tram.bell=false}}
  else{tram.x+=tram.dir*7.5*dt;if((tram.dir>0&&tram.x>stato.MW+6)||(tram.dir<0&&tram.x<-6)){tram.on=false;tram.t=9+rnd()*6}
    for(let i=0;i<4;i++){const sx=tram.x-tram.dir*i*1.05;
      if(Math.abs(P.x-sx)<.8&&Math.abs(P.y-(TR+.5))<.75&&P.tramCd<=0){P.tramCd=1.5;if(stato.C.tramSoft){P.y=TR+1.45;snd(1320,.2,'sine',.08);stato.say('Il tram ti ha spostato con garbo: a Milano ci siamo abituati',2.4)}else{P.y=P.y<TR+.5?TR-.45:TR+1.45;boom(true);hitStop(.12);stato.hurtP(30,sx,TR+.5,.9);stato.say('Investito dal tram! Guarda prima di attraversare',2.2)}}
      if(!stato.C.tramSoft)for(const f of foes)if(!f.dead&&f.z<1&&Math.abs(f.x-sx)<.8&&Math.abs(f.y-(TR+.5))<.7)killFoe(f,'Il tram ha fatto giustizia')}}}
  if(stato.C.hazard==='traffico'){
    for(const c of stato.CARS){let ahead=1e9;for(const o of stato.CARS)if(o!==c&&o.lane===c.lane){const gp=(o.x-c.x)*c.dir;if(gp>0&&gp<ahead)ahead=gp}
      let tv=ahead<1.7?0:ahead<3?c.vmax*.4:c.vmax;if((stato.C.taxiRage&&c.type==='taxirm'||stato.C.rageAll)&&ahead>2.2&&Math.abs(P.y-c.y)<.6&&(P.x-c.x)*c.dir>0&&(P.x-c.x)*c.dir<7)tv=c.vmax*1.6;c.v+=(tv-c.v)*Math.min(1,dt*(tv<c.v?4:1.2));c.x+=c.dir*c.v*dt;
      if((c.dir>0&&c.x>stato.MW+3)||(c.dir<0&&c.x<-3)){let far=c.dir>0?1e9:-1e9;for(const o of stato.CARS)if(o!==c&&o.lane===c.lane)far=c.dir>0?Math.min(far,o.x):Math.max(far,o.x);c.x=c.dir>0?Math.min(-3,far-2.2):Math.max(stato.MW+3,far+2.2);c.vmax=2.6+Math.random()*3.2;c.type=pick(stato.C.carTypes||['taxi','suv','panda','lambo','taxi','panda','suv']);c.honk=0}
      const onLane=Math.abs(P.y-c.y)<.55,ax=(P.x-c.x)*c.dir;
      if(onLane&&ax>0&&ax<4.5&&c.v>1.5&&c.honk<=0){c.honk=2.5;honk(c.type);if(stato.C.honkTxt){const q=frase(stato.C.honkTxt);talk(q,'tx');if(stato.msgT<=0)stato.say(q,1.6)}else if(stato.msgT<=0)stato.say('BEEP BEEP! Occhio al traffico',1.4)}c.honk-=dt;
      if(onLane&&Math.abs(P.x-c.x)<.75&&P.tramCd<=0&&c.v>.8){P.tramCd=1.2;P.y=P.y<(stato.C.laneMid||24)?(stato.C.laneSafe||[22.55])[0]:(stato.C.laneSafe||[0,26.45])[1];boom(true);hitStop(.1);stato.hurtP(22,c.x,c.y,.85);stato.say(stato.C.hit[c.type],2.4)}
      for(const f of foes)if(!f.dead&&!f.hid&&f.z<1&&Math.abs(f.y-c.y)<.5&&Math.abs(f.x-c.x)<.7&&c.v>1)killFoe(f,stato.C.trafficKill||'Il traffico di Milano ha fatto giustizia')}
    if(Math.random()<dt*.45&&Math.abs(P.y-(stato.C.laneMid||24))<7)honk(pick(['taxi','suv','panda']),.35)}
  if(stato.NPCS.length){stato.npcSay-=dt;for(const n of stato.NPCS){if(n.pause>0)n.pause-=dt;else{const L=Math.hypot(n.x1-n.x0,n.y1-n.y0);n.u+=n.dir*dt*.75/L;if(n.u>=1||n.u<=0){n.u=Math.max(0,Math.min(1,n.u));n.dir*=-1;n.pause=1.6}}
    n.x=n.x0+(n.x1-n.x0)*n.u;n.y=n.y0+(n.y1-n.y0)*n.u;if(stato.C.chic&&stato.npcSay<=0&&stato.msgT<=0&&Math.hypot(n.x-P.x,n.y-P.y)<1.1){stato.npcSay=7;const q=frase(stato.C.chic);talk(q,'mo');stato.say(q,1.8)}}}
  // Vesuvius burps: a rumble, then glowing lapilli rain around you. Covered cells are safe.
  if(stato.C.hazard==='vesuvio'){VES.t-=dt;VES.glow=Math.max(0,VES.glow-dt*.45);
    if(!VES.warned&&VES.t<2.6){VES.warned=true;stato.say('Il Vesuvio brontola... riparati!',2.2);rumble();addTrauma(.15)}
    if(VES.t<=0){VES.warned=false;VES.t=14+rnd()*8;VES.glow=1;burp();addTrauma(.55);stato.say('BUUURP! Il Vesuvio ha ruttato',2.2);
      const n=11+(rnd()*5|0);for(let i=0;i<n;i++){const a=rnd()*6.28,r=i<3?rnd()*1.4:1+rnd()*6.5,x=P.x+Math.cos(a)*r,y=P.y+Math.sin(a)*r,ch=cell(x,y);if(isSolid(ch)&&ch!=='W')continue;const T=1.5+rnd()*.5,sd=9+rnd()*4;VES.rocks.push({tx:x,ty:y,x0:x+VDX*sd,y0:y+VDY*sd,x:x+VDX*sd,y:y+VDY*sd,z:4,u:0,T,delay:.3+rnd()*1.6})}}
    for(const r of VES.rocks){if(r.delay>0){r.delay-=dt;continue}r.u+=dt/r.T;const u=Math.min(1,r.u);r.x=r.x0+(r.tx-r.x0)*u;r.y=r.y0+(r.ty-r.y0)*u;r.z=4*(1-u)+3*u*(1-u);
      if(Math.random()<.7)stato.parts.push({x:r.x,y:r.y,z:r.z,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,vz:.3,life:.3+Math.random()*.3,col:Math.random()<.5?0xff1a7aff:0xff3a4a6a,g:.4});
      const ch=cell(r.tx,r.ty);if(u<1)continue;r.x=r.tx;r.y=r.ty;
      if(ch==='p'){r.dead=true;burst(r.x,r.y,1,10,COLS.lp,1.6,.5);noise(.2,.08,800,100);continue}
      {r.dead=true;const wet=ch==='W',dd=Math.hypot(r.x-P.x,r.y-P.y),vol=Math.max(.12,1-dd/10);burst(r.x,r.y,.05,wet?8:18,wet?[0xfff0d0b0,0xffffffff,0xffa07a3a]:COLS.lp,2.4,.8);noise(.4,.3*vol,wet?900:1800,60);snd(80,.3,'sine',.2*vol,-30);addTrauma(.18*vol);
        if(dd<.8&&!covered(P.x,P.y)){stato.hurtP(15,r.x,r.y,.6);stato.say('Colpito da un lapillo!',1.4)}
        for(const f of foes)if(!f.dead&&f.z<2&&Math.hypot(f.x-r.x,f.y-r.y)<.75)killFoe(f,'Il Vesuvio ha fatto giustizia')}}
    VES.rocks=VES.rocks.filter(r=>!r.dead)}
  if(stato.C.onUpdate)stato.C.onUpdate(dt);
  for(const p of stato.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vz-=p.g*dt;if(p.z<0){p.z=0;p.vz*=-.3;p.vx*=.6;p.vy*=.6}p.life-=dt}
  stato.parts=stato.parts.filter(p=>p.life>0);
  stato.intensityT=fight;if(P.hp<30){stato.lowBeat-=dt;if(stato.lowBeat<=0){stato.lowBeat=.9;snd(60,.12,'sine',.25);snd(55,.12,'sine',.2,0,.18)}}
  if((stato.C.hazard==='tram'||stato.C.tramRow)&&tram.on&&Math.abs(P.y-((stato.C.tramRow||stato.TR)+.5))<4&&Math.random()<dt*8)noise(.2,.04*Math.max(0,1-Math.abs(P.x-tram.x)/12),300,80);
  updCompass();
  if(P.hp<=0)finish(false);
  if(stato.msgT>0){stato.msgT-=dt;if(stato.msgT<=0)$('msg').style.opacity=0}
}

function finish(win){if(stato.state==='end')return;stato.state='end';$('lowhp').classList.remove('on');stato.fireHeld=false;stato.stick=null;stickEl.style.display=knobEl.style.display='none';try{document.exitPointerLock()}catch(_){}
  const s=secondi(),tm=`${s/60|0}:${String(s%60).padStart(2,'0')}`;
  $('endT').textContent=win?stato.C.txt.winT:'Abbattuto';
  $('endS').textContent=win?stato.C.txt.win(tm,stato.kills,total):stato.C.txt.lose(tm,stato.kills,total);
  $('end').classList.remove('hide');stato.onFinish(win);snd(win?660:160,.6,'triangle',.15,win?400:-100)}

function updCompass(){let tx,ty,label;if(stato.doorOpen){tx=stato.C.exit.x;ty=stato.C.exit.y;label=stato.C.exit.label}else{let best=null,bd=1e9;for(const f of items)if(f.k==='q'&&!f.got){const d=Math.hypot(f.x-P.x,f.y-P.y);if(d<bd){bd=d;best=f}}if(!best){$('compass').style.display='none';return}tx=best.x;ty=best.y;label=stato.C.col.one}
  $('compass').style.display='flex';let a=Math.atan2(ty-P.y,tx-P.x)-P.a;$('arrow').style.transform=`rotate(${a-Math.PI/2}rad)`;
  const t=`${label} ${Math.round(Math.hypot(tx-P.x,ty-P.y)*4)} m`;if($('ctext').textContent!==t)$('ctext').textContent=t}

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.tryMove=tryMove;
stato.shoot=shoot;
stato.update=update;
}

import {stato} from '../stato.js';
import {cv, $} from './00-base.js';
import {OPT, rnd} from './01-opzioni.js';
import {ST, CITIES, ground} from '../citta/bologna-napoli/01-dati.js';
import {pick} from '../citta/milano/01-dati.js';
import {RND, WORLDC} from './06-render-base.js';
import {LV} from './16-difficolta.js';

export let P, foes, items, obs, total, need, t0, tram, VES, VDX, VDY, AC, SFX, DUCK, stickEl, knobEl, stopUntil;
let showMap, VA, MASTER, MUS, NOISE, mNext, mStep, intensity, look, fireEl, mm, mg, lastFlash, LM;
export const isSolid=c=>!(c==='.'||c==='p'||c==='q'||c==='='||c==='B');

export function cell(x,y){return(x<0||y<0||x>=stato.MW||y>=stato.MH)?'#':stato.map[y|0][x|0]}

export const covered=(x,y)=>cell(x,y)==='p';

export const opaque=c=>isSolid(c)&&c!=='W';

// the middle of the nearest cell with nothing overhead, going round the walls
function openSky(x,y){const W=stato.MW,q=[y*W+x],seen=new Set(q);
  for(const c of q){const t=stato.FT[c],cx=c%W,cy=c/W|0;if(t===0||t===2)return[cx+.5,cy+.5];
    for(const [dx,dy]of N4){const n=c+dy*W+dx;if(cx+dx>=0&&cy+dy>=0&&cx+dx<W&&cy+dy<stato.MH&&!seen.has(n)&&stato.FT[n]!==9){seen.add(n);q.push(n)}}}
  return[x+.5,y+.5]}

function newGame(){
  stato.map=stato.C.build();stato.FT=new Uint8Array(stato.MW*stato.MH);for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){const c=stato.map[y][x];stato.FT[y*stato.MW+x]=c==='.'?0:c==='p'?1:c==='q'?2:c==='='?3:c==='W'?4:c==='B'?0:9}
  P={x:stato.C.start.x,y:stato.C.start.y,a:stato.C.start.a,hp:100,ammo:OPT.easy?90:60,cd:0,flash:0,bob:0,tramCd:0};
  stato.seed=12345;foes=stato.C.foes.map(([k,x,y])=>({k,x:x+.5,y:y+.5,...ST[k],cd:1+rnd()*2,hurt:0,awake:false,dead:false,ph:rnd()*6,vz:0,see:false,seeT:rnd()*.1,wind:0,diving:false,flee:0}));
  // a bird or a drone under a roof could never fly out, nor be shot: it starts under the nearest open sky instead
  for(const f of foes)if(!ground(f.k)&&covered(f.x,f.y))[f.x,f.y]=openSky(f.x|0,f.y|0);
  items=stato.C.pick.map(([k,x,y])=>({k,x:x+.5,y:y+.5}));for(const [x,y] of stato.C.col.pts)items.push({k:'q',x:x+.5,y:y+.5});
  stato.NPCS=(stato.C.npcs||[]).map(([x0,y0,x1,y1],i)=>({x0,y0,x1,y1,u:(i*.37)%1,dir:1,pause:0,x:x0,y:y0}));stato.CARS=[];if(stato.C.lanes)stato.C.lanes.forEach((L,li)=>{for(let k=0;k<4;k++)stato.CARS.push({lane:li,y:L.y,dir:L.dir,x:L.dir>0?2+k*(stato.MW-3)/4:stato.MW-3-k*(stato.MW-3)/4,v:3,vmax:2.6+Math.random()*3.2,type:pick(stato.C.carTypes||['taxi','suv','panda','lambo','taxi','panda']),on:true,honk:0})});
  obs=[];const ob=(k,x,y,r,hs,ws,z=0)=>obs.push({k,x,y,r,hs,ws,z});stato.C.obs(ob);
  stato.shots=[];stato.bolts=[];stato.parts=[];stato.kills=0;total=foes.length;stato.total=()=>total;need=stato.C.col.pts.length;stato.coll=0;stato.doorOpen=false;
  tram={x:-10,dir:1,on:false,t:6,bell:false};VES={t:11,warned:false,rocks:[],glow:0};if(stato.C.onNew)stato.C.onNew();t0=performance.now();FLOW.cell=-1;bakeLight();buildFlow();if(RND){if(WORLDC!==stato.C.id)stato.buildWorld();stato.buildEnts()}stato.trauma=0;updHud();for(const k in prevHud)delete prevHud[k];
}

export function initAudio(){try{if(!AC){AC=new(window.AudioContext||window.webkitAudioContext)();MASTER=AC.createGain();MASTER.connect(AC.destination);
  const comp=AC.createDynamicsCompressor();comp.threshold.value=-10;comp.connect(MASTER);
  SFX=AC.createGain();SFX.connect(comp);DUCK=AC.createGain();DUCK.connect(comp);MUS=AC.createGain();MUS.connect(DUCK);
  NOISE=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=NOISE.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  AC.resume();applyAudio()}catch(e){}}

export function applyAudio(){if(!AC)return;const t=AC.currentTime;MASTER.gain.setTargetAtTime(OPT.audio?.9:0,t,.02);MUS.gain.setTargetAtTime(OPT.music?.45:0,t,.05)}

function tone(bus,f,d,type='square',v=.15,slide=0,at=0){if(!AC)return;const t=at||AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+slide),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(bus);o.start(t);o.stop(t+d+.02)}

// SFX get a small random pitch and level offset so repeats don't sound like a machine gun
export function snd(f,d,type='square',v=.15,slide=0,delay=0){if(!AC)return;const r=1+(Math.random()-.5)*.08;tone(SFX,f*r,d,type,v*(.9+Math.random()*.2),slide*r,AC.currentTime+delay)}

export function noise(d,v,freq=1200,to=200,bus,at){if(!AC)return;const t=at||AC.currentTime,src=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();src.buffer=NOISE;fl.type='lowpass';fl.frequency.setValueAtTime(freq,t);fl.frequency.exponentialRampToValueAtTime(Math.max(40,to),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);src.connect(fl);fl.connect(g);g.connect(bus||SFX);src.start(t,Math.random()*.5);src.stop(t+d+.02)}

export function boom(big){noise(big?.7:.35,big?.5:.3,big?2400:1600,60);snd(big?70:110,big?.5:.25,'sine',.25,-40);duck(big?.6:.3)}

export function duck(len=.4){if(!AC)return;const t=AC.currentTime;DUCK.gain.cancelScheduledValues(t);DUCK.gain.setTargetAtTime(.3,t,.02);DUCK.gain.setTargetAtTime(1,t+len,.25)}

export function burp(){duck(1.8);noise(1.5,.32,520,50);if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter(),lfo=AC.createOscillator(),lg=AC.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(74,t);o.frequency.linearRampToValueAtTime(50,t+.45);o.frequency.linearRampToValueAtTime(66,t+.8);o.frequency.linearRampToValueAtTime(36,t+1.45);
  fl.type='lowpass';fl.frequency.value=420;lfo.frequency.value=14;lg.gain.setValueAtTime(.22,t);lg.gain.linearRampToValueAtTime(0,t+1.5);lfo.connect(lg);lg.connect(g.gain);
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.45,t+.07);g.gain.setValueAtTime(.45,t+1.05);g.gain.exponentialRampToValueAtTime(.001,t+1.5);
  o.connect(fl);fl.connect(g);g.connect(SFX);o.start(t);o.stop(t+1.55);lfo.start(t);lfo.stop(t+1.55)}

export function rumble(){noise(2.4,.2,240,50);snd(42,2.2,'sine',.18,-8)}

export function bell(){duck(1.2);for(let i=0;i<2;i++){snd(1320,.35,'sine',.12,0,i*.25);snd(1980,.25,'sine',.05,0,i*.25)}}

// adaptive music: bass and arpeggio always, drums and a lead layer fade in during fights
const mtof=m=>440*2**((m-69)/12);

function musicTick(){if(!AC||stato.state!=='play'||!OPT.music||!OPT.audio)return;intensity+=(stato.intensityT-intensity)*.06;const e8=60/stato.C.mus.bpm/2,BASS=stato.C.mus.bass,ARP=stato.C.mus.arp;if(mNext<AC.currentTime)mNext=AC.currentTime+.05;
  while(mNext<AC.currentTime+.15){const t=mNext,i=mStep%8,bar=(mStep>>3)%8;
    if(i===0||i===3||i===6)tone(MUS,mtof(BASS[bar]-12),.32,'triangle',.32,0,t);
    tone(MUS,mtof(ARP[bar][i%4]+(i>3?12:0)),.16,'square',.035+.02*intensity,0,t);
    if(intensity>.25){noise(.04,.06*intensity,9000,6000,MUS,t);if(i===4)noise(.14,.18*intensity,2500,500,MUS,t);if(i===0)tone(MUS,90,.18,'sine',.35*intensity,-50,t)}
    if(intensity>.6&&(i===0||i===5))tone(MUS,mtof(ARP[bar][(i+mStep)%4]+24),.22,'sawtooth',.03*intensity,0,t);
    mNext+=e8;mStep++}}

// ================= input =================
export const K={};

function tend(e){for(const t of e.changedTouches){if(stato.stick&&t.identifier===stato.stick.id){stato.stick=null;stickEl.style.display=knobEl.style.display='none'}if(look&&t.identifier===look.id)look=null}}

function say(t,d=2){$('msg').textContent=t;$('msg').style.opacity=1;stato.msgT=d}

export function updHud(){popBox('hp',Math.max(0,Math.ceil(P.hp)));popBox('ammo',P.ammo);popBox('foes',stato.coll+'/'+need);$('lowhp').classList.toggle('on',P.hp>0&&P.hp<30);$('hp').textContent=Math.max(0,Math.ceil(P.hp));$('hpfill').style.width=Math.max(0,P.hp)+'%';$('ammo').textContent=P.ammo;$('foes').textContent=stato.coll+'/'+need;
  $('obj').textContent=stato.doorOpen?stato.C.txt.open:stato.C.txt.obj(Math.max(0,need-stato.coll)).replace(/ancora 1 (nemici|biglietti|cani randagi|stivali|bici rubate|cornetti|borse rubate|bottiglie)/,(a,w)=>'ancora 1 '+({nemici:'nemico',biglietti:'biglietto','cani randagi':'cane randagio',stivali:'stivale','bici rubate':'bici rubata',cornetti:'cornetto','borse rubate':'borsa rubata',bottiglie:'bottiglia'})[w])}

export function drawMini(){mm.style.display=showMap?'block':'none';if(!showMap)return;const s=Math.min(96/stato.MW,84/stato.MH);mg.clearRect(0,0,96,84);
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++){const t=stato.FT[y*stato.MW+x];if(t===9)continue;mg.fillStyle=['#5a5260','#c98a3a','#b0928a','#8a2a2a','#2a5a8a'][t];mg.fillRect(x*s,y*s,s,s)}
  stato.C.mini(mg,s);
  if(tram.on){mg.fillStyle='#ff3030';mg.fillRect(Math.min(tram.x,tram.x-tram.dir*3.15)*s|0,(stato.C.tramRow||stato.TR)*s,13,s)}
  mg.fillStyle='#ff5040';for(const f of foes)if(!f.dead)mg.fillRect(f.x*s-1,f.y*s-1,2,2);if(!stato.doorOpen&&(performance.now()/300|0)%2){mg.fillStyle='#ffe040';for(const it of items)if(it.k==='q'&&!it.got)mg.fillRect(it.x*s-2,it.y*s-2,4,4)}
  mg.save();mg.translate(P.x*s,P.y*s);mg.rotate(P.a);mg.fillStyle='#fff';mg.beginPath();mg.moveTo(5,0);mg.lineTo(-3,-3);mg.lineTo(-3,3);mg.fill();mg.restore()}

export function addTrauma(a){if(OPT.shake)stato.trauma=Math.min(1,stato.trauma+a)}

export function hitStop(d){stopUntil=Math.max(stopUntil,performance.now()+d*1000)}

function hurtP(n,sx,sy,tier){if(stato.state!=='play')return;n*=LV.dmg;P.hp-=n;P.lastHit=performance.now();addTrauma(tier);const now=performance.now();
  if(now-lastFlash>340){lastFlash=now;$('flash').style.opacity=OPT.noflash?.15:.4;setTimeout(()=>$('flash').style.opacity=0,90)}
  if(sx!==undefined){let a=Math.atan2(sy-P.y,sx-P.x)-P.a+Math.PI/2;const el=$('dmg');el.style.transform=`translate(-50%,-50%) rotate(${a}rad)`;el.style.transition='none';el.style.opacity=1;void el.offsetWidth;el.style.transition='';stato.dmgT=.6}
  updHud()}

function hurtFlash(){}

const prevHud={};

function popBox(id,v){if(prevHud[id]!==undefined&&prevHud[id]!==v){const b=$(id).closest('.box');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}prevHud[id]=v}

export function pause(on){if(on){if(stato.state!=='play')return;stato.state='pause';stato.fireHeld=false;stato.stick=null;stickEl.style.display=knobEl.style.display='none';try{document.exitPointerLock()}catch(_){}$('pause').classList.remove('hide')}
  else{if(stato.state!=='pause')return;stato.state='play';$('pause').classList.add('hide');stato.last=performance.now()}}

// ---------- flow fields: enemies follow the streets instead of walking into walls ----------
export const N4=[[1,0],[-1,0],[0,1],[0,-1]];

const N8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];

const FLOW={g:null,a:null,cell:-1};

export function buildFlow(){const pc=(P.y|0)*stato.MW+(P.x|0);if(pc===FLOW.cell)return;FLOW.cell=pc;
  for(const air of[0,1]){const dist=new Int16Array(stato.MW*stato.MH).fill(-1),q=[pc];dist[pc]=0;
    for(let h=0;h<q.length;h++){const c=q[h],cx=c%stato.MW,cy=(c/stato.MW)|0;for(const [dx,dy]of N4){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=stato.MW||ny>=stato.MH)continue;const n=ny*stato.MW+nx;if(dist[n]>=0)continue;const t=stato.FT[n];if(t===9||t===4||(air&&t===1))continue;dist[n]=dist[c]+1;q.push(n)}}
    if(air)FLOW.a=dist;else FLOW.g=dist}}

export function flowStep(f,air){const fd=air?FLOW.a:FLOW.g,cx=f.x|0,cy=f.y|0,here=fd[cy*stato.MW+cx];let best=null,bv=here<0?1e9:here;
  for(const [dx,dy]of N8){const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=stato.MW||ny>=stato.MH)continue;const v=fd[ny*stato.MW+nx];if(v<0||v>=bv)continue;if(dx&&dy&&(fd[cy*stato.MW+nx]<0||fd[ny*stato.MW+cx]<0))continue;bv=v;best=[nx+.5,ny+.5]}
  return best}

// ---------- baked light: warm pools under street lamps, portico vaults and the church floodlight ----------
const LR=4;

function bakeLight(){LM=new Float32Array(stato.MW*LR*stato.MH*LR);
  if(stato.DAY){const tE=Math.tan(stato.C.sunE||.62),lungo=stato.C.sunE?7:4.5;for(let j=0;j<stato.MH*LR;j++)for(let i=0;i<stato.MW*LR;i++){const wx=(i+.5)/LR,wy=(j+.5)/LR,c0=cell(wx,wy);let v;
      if(c0==='p')v=stato.C.covSun(wx,wy);else{v=1;for(let t=.2;t<lungo;t+=.2){const ch=cell(wx+stato.SUX*t,wy+stato.SUY*t);if(isSolid(ch)&&(stato.WH[ch]||2)>t*tE){v=.05;break}}}
      LM[j*stato.MW*LR+i]=v}
    for(let k=0;k<2;k++){const L2=LM.slice();for(let j=1;j<stato.MH*LR-1;j++)for(let i=1;i<stato.MW*LR-1;i++){const o=j*stato.MW*LR+i;LM[o]=(L2[o]*2+L2[o-1]+L2[o+1]+L2[o-stato.MW*LR]+L2[o+stato.MW*LR])/6}}
    return}const src=[];for(const o of obs)if(o.k==='L')src.push([o.x,o.y,3.4,1.1]);
  for(let y=0;y<stato.MH;y++)for(let x=0;x<stato.MW;x++)if(stato.map[y][x]==='p')src.push([x+.5,y+.5,1.3,.6]);for(const l of stato.C.lights)src.push(l);
  for(let j=0;j<stato.MH*LR;j++)for(let i=0;i<stato.MW*LR;i++){const wx=(i+.5)/LR,wy=(j+.5)/LR;let v=0;for(const [sx,sy,r,k]of src){const dx=wx-sx,dy=wy-sy;if(Math.abs(dx)>r||Math.abs(dy)>r)continue;const d=Math.hypot(dx,dy);if(d<r){const q=1-d/r;v+=q*q*k}}LM[j*stato.MW*LR+i]=Math.min(1.3,v)}}

export const lmAt=(x,y)=>{const i=(x*LR)|0,j=(y*LR)|0;return(i<0||j<0||i>=stato.MW*LR||j>=stato.MH*LR)?stato.LMO:LM[j*stato.MW*LR+i]};

// functions that other modules replace later: published before anything runs
export function prepara(){
stato.newGame=newGame;
stato.say=say;
stato.hurtP=hurtP;
}

// run once, in the order listed in main.js
export function avvia(){
// ================= game state =================
stato.coll=0;
// on a narrow screen the compass sits under the objective, however many lines that takes
new ResizeObserver(()=>document.documentElement.style.setProperty('--sotto-obiettivo',$('obj').offsetTop+$('obj').offsetHeight+6+'px')).observe($('obj'));
stato.state='menu';
t0=0;
stato.doorOpen=false;
showMap=true;
VA=1.13;
VDX=Math.cos(VA);
VDY=Math.sin(VA);
// where the Vesuvius sits on the Naples sky panorama

// ---------- collectibles: the exit opens only after finding them all; health only from pickups ----------
CITIES.bo.col={mdl:'bici',sc:.46,lab:'Bici',emo:'🚲',one:'Bici rubata',many:'bici rubate',
  pts:[[4,7],[20,8],[27,12],[1,13],[30,15],[28,21],[9,24]],
  got:n=>n?`Bici rubata recuperata! Ne mancano ${n}`:'',lines:['Ah, la mia bici! Grazie!','Era legata con il lucchetto, eh','Rubata in Via Zamboni, ovvio','Ora manca solo il sellino']};
CITIES.na.col={mdl:'cornetto',sc:.55,lab:'Cornetti',emo:'🌶️',one:'Cornetto portafortuna',many:'cornetti portafortuna',
  pts:[[6,3],[17,9],[30,4],[29,14],[26,18],[1,22],[5,19]],
  got:n=>n?`Cornetto portafortuna! Ne mancano ${n}`:'',lines:['Tié! Contro il malocchio','Non è vero, ma ci credo','Rosso, cavo e fatto a mano','Mo sì che va tutto bene']};
CITIES.mi.col={mdl:'borsa',sc:.5,lab:'Borse',emo:'👜',one:'Borsa rubata',many:'borse rubate',
  pts:[[30,4],[3,9],[11,5],[22,11],[30,20],[4,26],[15,19]],
  got:n=>n?`Borsa rubata recuperata! Ne mancano ${n}`:'',lines:['Borsa da 3000 euro, figa','Edizione limitata, eh','La sciura la ringrazia','Dentro c\'è solo uno scontrino del Peck']};
Object.assign(CITIES.bo.txt,{obj:n=>`Trova ancora ${n} bici rubate per aprire San Petronio`,opened:'Tutte le bici recuperate! San Petronio si è aperta',all:'Tutti i nemici eliminati!'});
Object.assign(CITIES.na.txt,{obj:n=>`Trova ancora ${n} cornetti portafortuna per aprire Castel dell'Ovo`,opened:"Tutti i cornetti trovati! Castel dell'Ovo è aperto",all:'Tutti i nemici eliminati!',hpPick2:'Sfogliatella! +30 salute'});
Object.assign(CITIES.mi.txt,{obj:n=>`Trova ancora ${n} borse rubate per aprire il Duomo`,opened:'Tutte le borse recuperate! Il Duomo è aperto',all:'Tutti i nemici eliminati!'});
CITIES.bo.txt.blurb+=' Ritrova le 7 bici rubate per aprire San Petronio.';
CITIES.na.txt.blurb+=" Trova i 7 cornetti portafortuna per aprire Castel dell'Ovo.";
CITIES.mi.txt.blurb+=' Recupera le 7 borse rubate per aprire il Duomo.';
// Naples: sfogliatelle join the babà as health; a couple more health pickups everywhere now that health no longer regenerates
CITIES.na.pick=CITIES.na.pick.map(([k,x,y])=>[(k==='h'&&((x===12&&y===8)||(x===28&&y===21)||(x===3&&y===4)))?'r':k,x,y]).concat([['r',17,16],['h',3,11]]);
CITIES.bo.pick=CITIES.bo.pick.concat([['h',13,13],['h',25,6]]);
// ================= audio: master <- sfx, master <- duck <- music =================
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden){AC.suspend();if(stato.state==='play')pause(true)}else AC.resume()});
mNext=0;
mStep=0;
intensity=0;
stato.intensityT=0;
setInterval(musicTick,25);
stato.mouseDX=0;
stato.mouseDY=0;
stato.stick=null;
look=null;
stato.fireHeld=false;
addEventListener('keydown',e=>{K[e.code]=true;if(e.code==='KeyM')showMap=!showMap;if((e.code==='Escape'||e.code==='KeyP')&&(stato.state==='play'||stato.state==='pause'))pause(stato.state==='play');if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()});
addEventListener('keyup',e=>K[e.code]=false);
cv.addEventListener('mousedown',e=>{if(stato.state!=='play'||document.body.classList.contains('touch'))return;if(document.pointerLockElement!==cv){try{const p=cv.requestPointerLock();p&&p.catch&&p.catch(()=>{})}catch(_){}}stato.fireHeld=true;stato.fireTap=true});
addEventListener('mouseup',()=>{if(!document.body.classList.contains('touch'))stato.fireHeld=false});
addEventListener('mousemove',e=>{if(document.pointerLockElement===cv){stato.mouseDX+=e.movementX;stato.mouseDY-=e.movementY}});
stickEl=$('stick');
knobEl=$('knob');
fireEl=$('fire');
addEventListener('touchstart',e=>{document.body.classList.add('touch');if(stato.state!=='play')return;
  // a finger lost without touchend (app switch, system gesture) must not keep its job
  const down=id=>[...e.touches].some(t=>t.identifier===id);if(look&&!down(look.id))look=null;if(stato.stick&&!down(stato.stick.id)){stato.stick=null;stickEl.style.display=knobEl.style.display='none'}
  // only the lower left corner is the joystick: a finger anywhere else turns the view without moving
  for(const t of e.changedTouches){if(t.target===fireEl)continue;
  if(t.clientX<innerWidth/2&&t.clientY>innerHeight/2&&!stato.stick){stato.stick={id:t.identifier,t0:performance.now(),x0:t.clientX,y0:t.clientY,dx:0,dy:0};stickEl.style.display=knobEl.style.display='block';stickEl.style.left=knobEl.style.left=t.clientX+'px';stickEl.style.top=knobEl.style.top=t.clientY+'px'}
  else if(!look)look={id:t.identifier,x:t.clientX,y:t.clientY}}e.preventDefault()},{passive:false});
addEventListener('touchmove',e=>{for(const t of e.changedTouches){if(stato.stick&&t.identifier===stato.stick.id){let dx=t.clientX-stato.stick.x0,dy=t.clientY-stato.stick.y0;const m=Math.hypot(dx,dy),R=55;if(m>R){dx*=R/m;dy*=R/m}stato.stick.dx=dx/R;stato.stick.dy=dy/R;knobEl.style.left=stato.stick.x0+dx+'px';knobEl.style.top=stato.stick.y0+dy+'px'}
  else if(look&&t.identifier===look.id){const dx=t.clientX-look.x,dy=look.y-t.clientY;stato.mouseDX+=dx*2.2;look.x=t.clientX;look.y=t.clientY;
    if(Math.abs(dy)>Math.abs(dx)*.5)stato.mouseDY+=dy/* a wobbly sideways swipe does not tilt */}}if(stato.state==='play')e.preventDefault()},{passive:false});
addEventListener('touchend',tend);
addEventListener('touchcancel',tend);
fireEl.addEventListener('touchstart',e=>{stato.fireHeld=true;stato.fireTap=true;e.preventDefault();e.stopPropagation()},{passive:false});
fireEl.addEventListener('touchend',e=>{stato.fireHeld=false;e.preventDefault()});
fireEl.addEventListener('touchcancel',()=>stato.fireHeld=false);
// ================= HUD =================
stato.msgT=0;
mm=$('mm');
mg=mm.getContext('2d');
// ================= game feel: trauma shake, hit-stop, recoil, directional damage =================
stato.trauma=0;
stato.shakeT=0;
stopUntil=0;
lastFlash=0;
stato.dmgT=0;
stato.lowBeat=0;
}

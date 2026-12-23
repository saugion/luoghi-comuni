// ================= loop =================
let last=performance.now();
let gpFire=false,gpPause=false,fireTap=false;
function frame(now){const rdt=Math.min(.05,(now-last)/1000);last=now;
  if(state==='play'){const dt=now<stopUntil?0:rdt;update(dt);render3d(now);drawMini();$('cross').classList.toggle('lock',foes.some(f=>!f.dead&&f.hurt>0))}else if(state==='menu'&&P){P.a+=rdt*.12;render3d(now)}
  else if(state==='pause'){const gp=navigator.getGamepads?[...navigator.getGamepads()].find(g=>g):null;if(gp&&gp.buttons[9]&&gp.buttons[9].pressed){if(!gpPause){gpPause=true;pause(false)}}else gpPause=false}
  trauma=Math.max(0,trauma-1.5*rdt);shakeT+=rdt*30;const sh=trauma*trauma;cv.style.transform=sh>0?`scale(1.04) translate(${(14*sh*(.6*Math.sin(shakeT*1.7)+.4*Math.sin(shakeT*3.1))).toFixed(1)}px,${(9*sh*(.6*Math.sin(shakeT*2.3)+.4*Math.sin(shakeT*4.3))).toFixed(1)}px) rotate(${(.025*sh*Math.sin(shakeT*1.1)).toFixed(4)}rad)`:'';
  if(dmgT>0){dmgT-=rdt;if(dmgT<=0)$('dmg').style.opacity=0}
  requestAnimationFrame(frame)}
function start(id){initAudio();if(id&&id!==C.id)loadCity(id);newGame();state='play';fireTap=false;$('start').classList.add('hide');$('end').classList.add('hide');$('pause').classList.add('hide');say(C.txt.go,2)}
function preview(id){if(C.id!==id){loadCity(id);newGame()}else if(!P)newGame();Object.assign(P,C.menu)}
function toMenu(){state='menu';for(const i of['pause','end'])$(i).classList.add('hide');$('start').classList.remove('hide');$('lowhp').classList.remove('on');fireHeld=false;stick=null;stickEl.style.display=knobEl.style.display='none';try{document.exitPointerLock()}catch(_){}newGame();Object.assign(P,C.menu)}
function buildCards(){const bo=CITIES.bo,leg=l=>`<span class="legend">${l.map(([k,t])=>`<span data-k="${k}">${t}</span>`).join('')}</span>`;
  $('cities').innerHTML=`<button class="city" data-city="bo"><span class="cn">Bologna 3D</span><small>${bo.txt.tag}</small><p>${bo.txt.blurb}</p>${leg(bo.legend)}</button>`+
  `<button class="city" data-city="na"><span class="cn">Napoli 3D</span><small>${CITIES.na.txt.tag}</small><p>${CITIES.na.txt.blurb}</p>${leg(CITIES.na.legend)}</button>`+
  `<button class="city" data-city="mi"><span class="cn">Milano 3D</span><small>${CITIES.mi.txt.tag}</small><p>${CITIES.mi.txt.blurb}</p>${leg(CITIES.mi.legend)}</button>`+
  `<button class="city" data-city="rm"><span class="cn">Roma 3D</span><small>${CITIES.rm.txt.tag}</small><p>${CITIES.rm.txt.blurb}</p>${leg(CITIES.rm.legend)}</button>`+
  `<button class="city" data-city="pa"><span class="cn">Palermo 3D</span><small>${CITIES.pa.txt.tag}</small><p>${CITIES.pa.txt.blurb}</p>${leg(CITIES.pa.legend)}</button>`+
  `<button class="city" data-city="ve"><span class="cn">Venezia 3D</span><small>${CITIES.ve.txt.tag}</small><p>${CITIES.ve.txt.blurb}</p>${leg(CITIES.ve.legend)}</button>`;
  document.querySelectorAll('.city .legend span').forEach(s=>s.prepend(canvasOf(64,64,g=>g.drawImage(SP[s.dataset.k].can[0],0,0))));
  document.querySelectorAll('.city').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.href)location.href=b.dataset.href;else start(b.dataset.city)}))}
$('again').addEventListener('click',()=>start());$('restart').addEventListener('click',()=>{$('pause').classList.add('hide');start()});$('menu1').addEventListener('click',toMenu);$('menu2').addEventListener('click',toMenu);$('resume').addEventListener('click',()=>pause(false));$('pauseBtn').addEventListener('click',()=>pause(true));$('pauseBtn').addEventListener('touchstart',e=>{e.stopPropagation()},{passive:true});renderOpts();

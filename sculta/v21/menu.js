// ---- start page: goal, enemies and lives as separate blocks ----
buildCards=function(){
  const st=document.createElement('style');st.textContent=`.city{justify-content:flex-start;align-items:stretch}
.city .sec{display:block;background:#0000003d;border-radius:10px;padding:8px 10px;text-align:left;font-family:Rubik,system-ui,sans-serif;font-size:13px;font-weight:600;line-height:1.35}
.city .sec>b{display:block;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#ffd23a;margin-bottom:4px}
.city .it{display:flex;align-items:center;gap:8px;min-height:36px}
.city .it canvas{width:34px;height:34px;flex:none}
.city .note{display:block;font-weight:400;margin-top:4px}
@media(max-width:560px){.city .it{min-height:30px}.city .it canvas{width:28px;height:28px}}`;document.head.appendChild(st);
  const L=[
    ['bo','Bologna','Trova le <em>7 bici rubate</em>, poi entra in San Petronio.',[['m','Monopattino ribelle'],['d','Drone Ragù Express'],['c','Piccione-drone']],'Il tram.',[['h','Mortadella']],['t','Tortellini']],
    ['na','Napoli','Trova i <em>7 cornetti rossi</em>, poi entra a Castel dell\'Ovo.',[['s','Scooter, tre a bordo'],['w','Parcheggiatore abusivo'],['u','Gabbiano-drone'],['r','Drone dei botti']],'I lapilli del Vesuvio.',[['ba','Babà e sfogliatella']],['pz','Pizzette']],
    ['mi','Milano','Ritrova le <em>7 borse rubate</em>, poi entra in Duomo.',[['z','Maranza col borsello'],['i','Imprenditore sborone'],['c','Piccione del Duomo']],'Il traffico. Le modelle non si toccano.',[['pt','Panettone'],['rs','Risotto']],['ct','Cotolette']],
    ['rm','Roma','Trova i <em>7 biglietti dell\'autobus</em>, poi entra nel Colosseo.',[['cg','Cinghiale da cassonetto'],['ga','Gabbiano reale'],['ce','Centurione (foto 10 €)']],'Tassinari e buche.',[['kc','Carbonara'],['ka','Amatriciana'],['kp','Cacio e pepe']],['gu','Guanciale']],
    ['pa','Palermo','Adotta i <em>7 cani randagi</em>, poi portali al Teatro Massimo.',[['mf','Mafioso con la lupara'],['pc','Picciotto del pizzo'],['mt','Motorino sul marciapiede']],'Il traffico caotico.',[['cno','Cannolo'],['gra','Granita']],['ar','Arancine']],
    ['ve','Venezia','Trova i <em>7 stivali di gomma</em>, poi entra in San Marco.',[['mv','Venditore di "vetro di Murano"'],['am','Ambulante di gondole luminose'],['c','Piccione'],['u','Gabbiano']],'Acqua alta. Ai turisti non si spara.',[['spz','Spritz']],['ci','Cicchetti']]];
  const it=([k,t])=>`<span class="it" data-k="${k}">${t}</span>`,sec=(h,x)=>`<span class="sec"><b>${h}</b>${x}</span>`;
  $('cities').innerHTML=L.map(([id,n,goal,foes,haz,hp,am])=>`<button class="city" data-city="${id}"><span class="cn">${n} 3D</span><small>${CITIES[id].txt.tag}</small>${sec('Obiettivo',goal)}${sec('Nemici',foes.map(it).join('')+`<span class="note">Occhio anche a: ${haz}</span>`)}${sec('Vite (salute)',hp.map(it).join(''))}${sec('Colpi',it(am))}</button>`).join('');
  document.querySelectorAll('.city .it').forEach(s=>{const sp=SP[s.dataset.k];if(sp)s.prepend(canvasOf(64,64,g=>g.drawImage(sp.can[0],0,0)))});
  document.querySelectorAll('.city').forEach(b=>b.addEventListener('click',()=>start(b.dataset.city)))};

import * as THREE from '../../three/three.module.min.js';
import {stato} from '../stato.js';
import {$} from './00-base.js';
import {canvasOf} from './01-opzioni.js';
import {SP} from './02-grafica-2d.js';
import {CITIES} from '../citta/bologna-napoli/01-dati.js';
import {geo, MODELS} from './06-render-base.js';
import {std, stdE, mesh, sphG, cylG, rbox2, bakeDeep} from './07-nemici-3d.js';
import {gullWingT} from './11-grafica.js';

// ---- herring gull: long bent wings with black tips, big hooked yellow bill (a pigeon cannot look like this) ----
function gabbiano(drone){const g=new THREE.Group(),DS={side:THREE.DoubleSide};
  // unlit flat colours for wings and face: under the Roman sun a lit surface washes out to white
  const flatC=(c,o)=>new THREE.MeshBasicMaterial({color:c,...o});
  const white=std(0xc9c9c2,.95,0,{emissive:0x262624}),grey=flatC(0xffffff,{...DS,map:gullWingT()}),black=flatC(0x050507,DS),wht=flatC(0xd8d8d2,DS),
    yellow=flatC(0xf2a900),red=flatC(0xd01008),pink=flatC(0xd97a7a),eye=flatC(0xf4d830),brow=flatC(0x1c222c);
  const ball=(r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=mesh(sphG(r,22,16),m,x,y,z);o.scale.set(sx,sy,sz);g.add(o);return o};
  ball(.15,white,-.02,0,0,1.75,.9,.85);ball(.13,white,.1,-.01,0,1.05,1.05,.95);          // body and full chest
  ball(.08,white,.19,.09,0,.95,1.35,.9);ball(.092,white,.24,.19,0,1.12,.95,.95);          // neck and big flat head
  const bk=mesh(geo('gbk',()=>new THREE.CylinderGeometry(.022,.052,.19,10)),yellow,.385,.155,0);bk.rotation.z=-Math.PI/2-.3;g.add(bk);
  ball(.027,yellow,.475,.117,0,1,1.4,.95);ball(.027,red,.43,.108,0,1.4,.9,1.25);           // hooked tip and red spot
  for(const s of[-1,1]){ball(.026,eye,.305,.215,s*.064);ball(.014,black,.325,.216,s*.074);
    const br=mesh(geo('gbr',()=>new THREE.BoxGeometry(.085,.022,.028)),brow,.315,.252,s*.058);br.rotation.z=-.3;br.rotation.y=s*.35;g.add(br)}
  const flat=(key,pts,m,s,y=0)=>{const gm=geo(key+s,()=>{const sh=new THREE.Shape();pts.forEach(([x,z],i)=>sh[i?'lineTo':'moveTo'](key[0]==='g'&&key[1]==='w'?x*1.25:x,z*s));const e=new THREE.ShapeGeometry(sh);e.rotateX(Math.PI/2);return e});return mesh(gm,m,0,y,0)};
  const wings=[];for(const s of[-1,1]){const w=new THREE.Group();w.position.set(0,.06,s*.1);
    const tilt=new THREE.Group();tilt.rotation.z=.85;w.add(tilt);                            // leading edge up, so the wing shows from the front
    tilt.add(flat('gwi',[[.1,0],[.17,.3],[-.07,.32],[-.17,0]],grey,s),flat('gwie',[[-.11,0],[-.02,.31],[-.09,.33],[-.19,0]],wht,s,.004));
    const o=new THREE.Group();o.position.set(0,0,s*.3);o.rotation.x=s*.55;tilt.add(o);     // outer half droops: the gull's "M"
    o.add(flat('gwo',[[.17,0],[.04,.3],[-.05,.29],[-.08,0]],grey,s),flat('gwt',[[.085,.19],[.005,.45],[-.04,.42],[-.07,.17]],black,s,.005),flat('gws',[[.015,.37],[.005,.41],[-.028,.39],[-.02,.355]],wht,s,.01));
    g.add(w);wings.push(w)}
  const tail=flat('gtl',[[-.22,-.05],[-.45,-.11],[-.48,0],[-.45,.11],[-.22,.05]],wht,1,.02);g.add(tail);
  for(const s of[-1,1]){const lg=mesh(cylG(.01,.008,.13,8),pink,0,-.17,s*.055);g.add(lg);const ft=flat('gft',[[-.01,0],[.09,-.04],[.07,0],[.09,.04]],flatC(0xd97a7a,DS),1,-.235);ft.position.z=s*.055;g.add(ft)}
  const keep=[...wings];g.userData={wings};
  if(drone){g.add(rbox2(.1,.04,.08,.012,std(0x15161a,.4,.5),-.06,.16,0),mesh(cylG(.008,.008,.14,6),std(0x9aa0a8,.3,.8),-.06,.24,0),mesh(sphG(.012,6,5),stdE(0x20ff40,0x20ff40,3),-.01,.18,0));
    const r=new THREE.Group();r.position.set(-.06,.32,0);r.add(rbox2(.36,.006,.03,.002,std(0x2a2a2e,.4),0,0,0));g.add(r);keep.push(r);g.userData.rot=[r]}
  return bakeDeep(g,keep)}

// run once, in the order listed in main.js
export function avvia(){
MODELS.u=()=>{const m=gabbiano(true);m.scale.setScalar(.85);return m};
// Napoli and Venezia: with the drone kit
MODELS.ga=()=>gabbiano(false);
// Roma: a plain, huge herring gull
// legend icon: same silhouette
SP.ga={...SP.ga,can:[canvasOf(64,64,g=>{const P=(c,pts)=>{g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x,y));g.fill()};
  for(const s of[-1,1]){const X=x=>32+s*x;P('#8d9bb0',[[X(6),34],[X(18),16],[X(31),30],[X(20),28],[X(8),42]]);P('#101014',[[X(24),22],[X(31),30],[X(32),40],[X(23),27]])}
  g.fillStyle='#fbfbf6';g.beginPath();g.ellipse(32,40,9,13,0,0,7);g.fill();g.beginPath();g.arc(32,25,9,0,7);g.fill();
  P('#ffc400',[[27,27],[37,27],[34,39],[31,39]]);g.fillStyle='#e01810';g.fillRect(31,34,3,3);g.fillStyle='#101014';g.fillRect(27,22,3,3);g.fillRect(35,22,3,3);
  P('#f09a9a',[[27,52],[22,61],[31,59]]);P('#f09a9a',[[37,52],[42,61],[33,59]])})]};
// ---- start page: goal, enemies and lives as separate blocks ----
stato.buildCards=function(){
  const st=document.createElement('style');st.textContent=`.city{justify-content:flex-start;align-items:stretch}
.city .sec{display:block;background:#0000003d;border-radius:10px;padding:8px 10px;text-align:left;font-family:Rubik,system-ui,sans-serif;font-size:13px;font-weight:600;line-height:1.35}
.city .sec>b{display:block;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#ffd23a;margin-bottom:4px}
.city .it{display:flex;align-items:center;gap:8px;min-height:36px}
.city .it canvas{width:34px;height:34px;flex:none}
.city .note{display:block;font-weight:400;margin-top:4px}
@media(max-width:560px){.city .it{min-height:30px}.city .it canvas{width:28px;height:28px}}`;document.head.appendChild(st);
  const L=[
    ['bo','Bologna','Trova le <em>7 bici rubate</em>, poi entra in San Petronio.',[['m','Monopattino ribelle'],['d','Drone Ragù Express'],['c','Piccione-drone'],['su','Studenti ubriachi (bottiglie)'],['fz','Fattoni della Montagnola (siringhe)']],'Il tram.',[['h','Mortadella']],['t','Tortellini']],
    ['na','Napoli','Trova i <em>7 cornetti rossi</em>, poi entra a Castel dell\'Ovo.',[['s','Scooter, tre a bordo'],['w','Parcheggiatore abusivo'],['u','Gabbiano-drone'],['r','Drone dei botti']],'I lapilli del Vesuvio.',[['ba','Babà e sfogliatella']],['pz','Pizzette']],
    ['mi','Milano','Ritrova le <em>7 borse rubate</em>, poi entra in Duomo.',[['z','Maranza col borsello'],['i','Imprenditore sborone'],['c','Piccione del Duomo']],'Il traffico. Le modelle non si toccano.',[['pt','Panettone'],['rs','Risotto']],['ct','Cotolette']],
    ['rm','Roma','Trova i <em>7 biglietti dell\'autobus</em>, poi entra nel Colosseo.',[['cg','Cinghiale da cassonetto'],['ga','Gabbiano reale'],['ce','Centurione (foto 10 €)']],'Tassinari e buche.',[['kc','Carbonara'],['ka','Amatriciana'],['kp','Cacio e pepe']],['gu','Guanciale']],
    ['pa','Palermo','Adotta i <em>7 cani randagi</em>, poi portali al Teatro Massimo.',[['mf','Mafioso con la lupara'],['pc','Picciotto del pizzo'],['mt','Motorino sul marciapiede']],'Il traffico caotico.',[['cno','Cannolo'],['gra','Granita']],['ar','Arancine']],
    ['ve','Venezia','Trova i <em>7 stivali di gomma</em>, poi entra in San Marco.',[['mv','Venditore di "vetro di Murano"'],['am','Ambulante di gondole luminose'],['c','Piccione'],['u','Gabbiano']],'Acqua alta. Se i turisti ti chiudono, spara: scappano.',[['spz','Spritz']],['ci','Cicchetti']],
    ['ca','Cagliari','Ritrova le <em>7 bottiglie di sabbia rubata</em>, poi entra nel Bastione.',[['pe','Pecora (carica a testa bassa)'],['pn','Pecora nera'],['ls','Turista ladro di sabbia']],'Il maestrale. Il pastore è innocuo, anche se urla.',[['fil','Filu ’e ferru']],['mur','La murra: gridi un numero']],
    ['fi','Firenze','Stacca i <em>7 lucchetti dell\'amore</em>, poi entra in Duomo.',[['cal','Calciante del calcio storico'],['mac','Macellaio della fiorentina'],['pel','Pellettiere di San Lorenzo'],['ame','Studentessa in Erasmus']],'Le telecamere della ZTL.',[['lam','Lampredotto'],['bis','Fiorentina (tutta la vita)']],['cbx','Cantucci']]];
  const it=([k,t])=>`<span class="it" data-k="${k}">${t}</span>`,sec=(h,x)=>`<span class="sec"><b>${h}</b>${x}</span>`;
  $('cities').innerHTML=L.map(([id,n,goal,foes,haz,hp,am])=>`<button class="city" data-city="${id}"><span class="cn">${n} 3D</span><small>${CITIES[id].txt.tag}</small>${sec('Obiettivo',goal)}${sec('Nemici',foes.map(it).join('')+`<span class="note">Occhio anche a: ${haz}</span>`)}${sec('Vite (salute)',hp.concat(CITIES[id].fullDish?[CITIES[id].fullDish]:[]).map(it).join(''))}${sec('Colpi',it(am))}</button>`).join('');
  document.querySelectorAll('.city .it').forEach(s=>{const sp=SP[s.dataset.k];if(sp)s.prepend(canvasOf(64,64,g=>g.drawImage(sp.can[0],0,0)))});
  document.querySelectorAll('.city').forEach(b=>b.addEventListener('click',()=>stato.start(b.dataset.city)))};
}

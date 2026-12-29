import {foes} from '../../motore/04-stato-audio-input.js';
import {CITIES} from '../bologna-napoli/01-dati.js';
import {GH} from './02-studenti-montagnola.js';

// How Bologna's people move: a springy walk, a squash and recoil when hit, and a tumble instead of vanishing.
// The models turn towards +x, so rotation.z leans them backwards (positive) or forwards (negative).

const PERSONE=new Set(['su','sl','fz']),COLPO=.28,CADUTA=.75;

function muovi(f,t){const m=f.m,u=m.userData;if(!u.arms)return;
  const passo=Math.hypot(f.x-(u.px??f.x),f.y-(u.py??f.y));u.px=f.x;u.py=f.y;
  u.andatura=(u.andatura??0)+((passo>.002?1:0)-(u.andatura??0))*.12;
  if(f.hurt>0&&!(u.colpito>t-.1))u.colpito=t;
  const fase=t*8.5+f.ph,a=u.andatura,c=Math.max(0,1-(t-(u.colpito??-9))/COLPO),molla=Math.sin(c*Math.PI);
  // the walk: up on each step, leaning into it, legs and arms swinging wide
  u.legs[0].rotation.z=Math.sin(fase)*.75*a;u.legs[1].rotation.z=-u.legs[0].rotation.z;
  u.arms[0].rotation.z=-Math.sin(fase)*.55*a+Math.sin(t*2.1+f.ph)*.08;
  m.position.y+=Math.abs(Math.cos(fase))*.05*a;m.rotation.z=-.1*a;m.rotation.x+=Math.sin(fase)*.07*a;
  // standing still they breathe
  const fiato=Math.sin(t*3+f.ph)*.012*(1-a);
  // the hit: squashed, thrown back, arms in the air
  m.rotation.z+=.42*molla;
  m.scale.set(1+.16*molla-fiato*.5,1-.2*molla+fiato,1+.16*molla-fiato*.5);
  if(c>0){u.arms[0].rotation.z=1.9*molla;u.arms[1].rotation.z=1.2*molla}}

// knocked off their feet: a hop backwards, flat on the ground, then gone
function cadi(f,t){const m=f.m,u=m.userData,k=(t-u.dd)/CADUTA;if(k>=1){m.visible=false;return}
  m.visible=true;const volo=Math.min(1,k/.55),via=Math.max(0,(k-.8)/.2);
  m.position.set(f.x+Math.cos(m.rotation.y)*-.35*volo,GH(f.x,f.y)+f.z+Math.sin(volo*Math.PI)*.28+.06*volo,f.y-Math.sin(m.rotation.y)*-.35*volo);
  m.rotation.x=0;m.rotation.z=1.5*volo;m.scale.setScalar((u.s0??1)*(1-via));
  if(u.arms){u.arms[0].rotation.z=2.4*volo;u.arms[1].rotation.z=1.4*volo;u.legs[0].rotation.z=.9*volo;u.legs[1].rotation.z=.3*volo}
  if(k>.12)for(const [mat,e,i]of u.mats){mat.emissive.copy(e);mat.emissiveIntensity=i}}

// run once, in the order listed in main.js, after the students and the junkies
export function avvia(){
  const BO=CITIES.bo,prima=BO.onRender;
  BO.onRender=function(t){prima?.apply(this,arguments);
    for(const f of foes){const m=f.m;if(!m||!PERSONE.has(f.k))continue;
      if(f.dead){if(m.userData.dd!==undefined)cadi(f,t)}else if(m.visible){muovi(f,t)}}};
}

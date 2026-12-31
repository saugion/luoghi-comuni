// "Undici mesi de friddu e unu de friscu": you slowly get cold and then you walk slower, until you stand by one of
// the braziers where the arrosticini are cooking. The cold never takes health. In the daily challenge it snows: the
// cold comes twice as fast and only a few braziers are alight.
import {stato} from '../../stato.js';
import {P, snd, noise} from '../../motore/04-stato-audio-input.js';
import {talk, frase} from '../../motore/03-voci.js';
import {velo} from '../../sfida/velo.js';

const DURA=50,SCALDA=4,RAGGIO=1.9,LENTO=.62;
// where the braziers stand on the plan; the challenge keeps only the first four alight
export const BRACI=[[10.5,9.3],[38.4,15.4],[31.5,30.4],[48.5,40.4],[22.5,7.3],[43.4,6.5],[41.4,26.5],[53.4,12.4],[26.5,31.5]];
export const FREDDO=['Brrr… che fricchio!','Me so’ congelato le mano!','Quatrà, che freddo!','Ce vole ’na brace!'];
export const CALDO=['Ah, mo’ sì!','Che callo, che bellezza!'];
export const accese=()=>stato.sfida?BRACI.slice(0,4):BRACI;
let C=null,barra;

function mostra(q,caldo){
  if(!barra){barra=document.createElement('div');barra.id='freddo';barra.setAttribute('role','meter');barra.setAttribute('aria-label','Caldo');barra.setAttribute('aria-valuemin','0');barra.setAttribute('aria-valuemax','100');
    barra.style.cssText='position:fixed;left:max(10px,env(safe-area-inset-left));top:calc(var(--sotto-obiettivo,116px) + 30px);z-index:3;pointer-events:none;width:118px;padding:4px 7px 6px;border-radius:8px;background:#170c12cc;color:#f4f0e8;font:700 11px Rubik,system-ui,sans-serif';
    barra.innerHTML='<span></span><div style="height:7px;margin-top:3px;border-radius:4px;background:#ffffff33;overflow:hidden"><div style="height:100%"></div></div>';document.body.appendChild(barra)}
  barra.hidden=false;const [testo,pista]=barra.children,piena=pista.firstChild,v=Math.round(q*100);
  testo.textContent=caldo?'🔥 Ti scaldi':q<=0?'❄️ Congelato: vai alla brace':'❄️ Caldo';
  piena.style.width=`${v}%`;piena.style.background=q>.35?'#ff9a2a':'#5ac8ff';barra.setAttribute('aria-valuenow',v)}

export function avviaFreddo(){C={q:1,detto:false,vicino:false,neve:0}}

export function muoviFreddo(dt){
  if(!C)return;
  const vicino=accese().some(([x,y])=>Math.hypot(x-P.x,y-P.y)<RAGGIO),prima=C.q;
  C.q=Math.max(0,Math.min(1,C.q+dt/(vicino?SCALDA:-(stato.sfida?DURA/2:DURA))));
  if(vicino&&!C.vicino&&prima<.7){const q=frase(CALDO);talk(q);stato.say('«'+q+'»',1.4);noise(.4,.12,900,300)}
  C.vicino=vicino;
  if(C.q<=0&&!C.detto){C.detto=true;const q=frase(FREDDO);talk(q);stato.say('«'+q+'» Cerca una brace',2.2);snd(300,.3,'sine',.08,-120)}
  if(C.q>.5)C.detto=false;
  P.slow=C.q<=0?LENTO:1;
  // the frost creeping over the picture as you get cold; the snow of the challenge keeps the air white
  if(stato.sfida){velo('#e8f2ff',.12+(1-C.q)*.14);
    for(C.neve+=dt*70;C.neve>=1;C.neve--){const a=Math.random()*6.28,r=.3+Math.random()*5;stato.parts.push({x:P.x+Math.cos(a)*r,y:P.y+Math.sin(a)*r,z:1.9+Math.random()*.6,vx:.25,vy:.1,vz:-.9,life:2.2,col:0xffffffff,g:.1})}}
  else velo('#9ad4ff',Math.max(0,.4-C.q)*.55);
  mostra(C.q,vicino)}

// the thermometer leaves the screen whenever the game is not running
export function chiudiFreddo(){if(barra&&!barra.hidden){barra.hidden=true;velo()}}

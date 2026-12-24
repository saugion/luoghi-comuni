import {veBH} from './01-dati.js';

// ================= the gondolier lies low under every bridge =================
export function veDuck(g,u){const c=Math.cos(g.h),s=Math.sin(g.h);
  // from a little behind the stern, where he stands, to well ahead of him, so he is down before the arch arrives
  let under=false;for(let a=-2.4;a<=.5&&!under;a+=.29)under=veBH(g.x+c*a,g.y+s*a)>0;
  g.duck=(g.duck||0)+((under?1:0)-(g.duck||0))*(under?.2:.08);const k=g.duck,m=u.man;
  m.rotation.z=-1.45*k;m.scale.y=.56*(1-.3*k);if(u.row)u.row.visible=k<.5}

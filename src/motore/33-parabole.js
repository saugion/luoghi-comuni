// ================= shots from above =================
// Who fires from higher than you (drones, windows) does not aim at your chest: the shot is lobbed onto the spot
// where you stand. A ring on the ground shows where it falls: step forwards or back and it misses.
const CIMA=1.2;   // how much the arc rises above the straight line

export function lancia(x,y,z,tx,ty,altro){
  const T=Math.max(1.1,Math.hypot(tx-x,ty-y)/4.5),peso=8*CIMA/(T*T);   // never less than about a second in the air
  return{x,y,z,vx:(tx-x)/T,vy:(ty-y)/T,vz:peso*T/2-z/T,peso,sx:x,sy:y,...altro}}

// where a lobbed shot touches the ground, from where it is now
export function caduta(b){const t=(b.vz+Math.sqrt(b.vz*b.vz+2*b.peso*Math.max(0,b.z)))/b.peso;return[b.x+b.vx*t,b.y+b.vy*t]}

export function sullAnello(b,x,y){const [cx,cy]=caduta(b);return Math.hypot(cx-x,cy-y)<.5}

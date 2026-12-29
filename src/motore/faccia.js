// The angry LED face of the rental scooter, drawn on a square canvas: used by the game and by the sticker pictures.
export function disegnaFaccia(g,w,h){g.fillStyle='#050505';g.fillRect(0,0,w,h);g.fillStyle='#ff2a10';g.shadowColor='#ff3010';g.shadowBlur=8;
  g.beginPath();g.moveTo(14,40);g.lineTo(54,54);g.lineTo(50,66);g.lineTo(18,58);g.fill();g.beginPath();g.moveTo(114,40);g.lineTo(74,54);g.lineTo(78,66);g.lineTo(110,58);g.fill();
  g.beginPath();g.moveTo(24,92);for(let i=0;i<=8;i++)g.lineTo(24+i*10,i%2?84:100);g.lineTo(104,106);g.lineTo(24,106);g.fill()}

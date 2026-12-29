// Sending a sticker to a friend: a picture of it, plus the gift link for the rare ones.
export const SITO='https://luoghi-comuni.vercel.app/';
const COLORI={rara:'#4aa8e8',leggendaria:'#e8b020'};

// inside the Claude app the page has no address of its own
export const sito=()=>window.claude||!location.protocol.startsWith('http')?SITO:location.origin+location.pathname;

const carica=src=>new Promise((si,no)=>{const i=new Image();i.onload=()=>si(i);i.onerror=no;i.src=src});

function righe(g,testo,largo){
  const out=[''];
  for(const p of testo.split(' ')){const prova=(out.at(-1)+' '+p).trim();if(g.measureText(prova).width>largo&&out.at(-1))out.push(p);else out[out.length-1]=prova}
  return out}

// drawn ahead of the tap: the share sheet must open straight from it
export async function disegna(f){
  const [foto]=await Promise.all([carica(`./figurine/${f.img}.webp`),
    Promise.race([Promise.all([document.fonts.load('400 80px Bungee'),document.fonts.load('italic 500 40px Rubik')]),new Promise(r=>setTimeout(r,1500))]).catch(()=>{})]);
  const c=document.createElement('canvas');c.width=900;c.height=1200;const g=c.getContext('2d');
  g.fillStyle=COLORI[f.tipo];g.fillRect(0,0,900,1200);g.fillStyle='#fbeedd';g.fillRect(36,36,828,1128);
  g.textBaseline='alphabetic';g.font='400 34px Bungee,Impact,sans-serif';g.fillStyle='#8a5a2e';
  g.textAlign='left';g.fillText('N. '+f.numero,80,112);g.textAlign='right';g.fillText(f.tipo.toUpperCase(),820,112);
  const k=Math.min(700/foto.width,660/foto.height),w=foto.width*k,h=foto.height*k;
  g.drawImage(foto,450-w/2,150+(660-h)/2,w,h);
  g.textAlign='center';g.fillStyle='#b8361f';g.font='400 60px Bungee,Impact,sans-serif';g.fillText(f.nome.toUpperCase(),450,890,780);
  g.fillStyle='#8a5a2e';g.font='800 28px Rubik,Arial,sans-serif';g.fillText(f.luogo.toUpperCase(),450,940);
  g.fillStyle='#2a1020';g.font='italic 500 40px Rubik,Arial,sans-serif';
  righe(g,f.battuta,760).forEach((r,i)=>g.fillText(r,450,1010+i*52));
  g.fillStyle='#8a5a2e';g.font='800 26px Rubik,Arial,sans-serif';g.fillText('LUOGHI COMUNI',450,1135);
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));
  return new File([blob],`figurina-${f.img}.jpg`,{type:'image/jpeg'})}

export const messaggio=f=>f.tipo==='rara'
  ?`Ti regalo la figurina «${f.nome}» di Luoghi Comuni: aprila qui ${sito()}?figurina=${f.img}`
  :`Ho la figurina leggendaria «${f.nome}» di Luoghi Comuni. Tu ce l’hai? ${sito()}`;

// returns what to tell the player
export async function manda(f,file){
  const testo=messaggio(f);
  if(navigator.share)try{await navigator.share(file&&navigator.canShare?.({files:[file]})?{files:[file],text:testo}:{text:testo});return''}
    catch(e){if(e?.name==='AbortError')return''}
  try{await navigator.clipboard.writeText(testo);return'Messaggio copiato: incollalo al tuo amico.'}
  catch(_){return testo}}

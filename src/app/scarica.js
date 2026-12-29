// "Download every city": saves the whole game in sw.js's cache, to play on a train or a plane.
// offline.json (strumenti/offline.mjs) lists the files with their fingerprint and weight; who has downloaded once
// gets the changed ones again, quietly, at the next start with a connection.
import {tasto, scrivi, riquadro} from './riquadro.js';

const CACHE='luoghi-comuni';          // the same name as in sw.js
const CASSA='lc-scaricati';           // {file: fingerprint} of what has been saved
const IN_PARALLELO=4;
const salvati=()=>{try{return JSON.parse(localStorage.getItem(CASSA))}catch(_){return null}};
const segna=v=>{try{localStorage.setItem(CASSA,JSON.stringify(v))}catch(_){}};

let elenco,bottone;

// the fonts live on Google's servers: the stylesheet of the page and the files it names
async function caratteri(cache){
  const link=document.querySelector('link[rel=stylesheet][href*="fonts.googleapis"]');if(!link)return;
  const r=await fetch(link.href,{mode:'cors'});if(!r.ok)throw new Error(r.status);
  const css=await r.clone().text();await cache.put(link.href,r);
  // one variable font serves several weights: the same address comes up more than once
  await cache.addAll([...new Set([...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))])}

async function daScaricare(cache){
  const fatti=salvati()??{},mancano=[];
  for(const [file,[impronta,peso]] of Object.entries(elenco))
    if(fatti[file]!==impronta||!await cache.match(file,{ignoreVary:true}))mancano.push({file,impronta,peso});
  return mancano}

async function scarica(mancano,cache,avanzato){
  const fatti=salvati()??{},coda=mancano.slice();
  await caratteri(cache);
  const lavora=async()=>{for(let f;(f=coda.shift());){
    const r=await fetch(f.file,{cache:'no-cache'});if(r.status!==200)throw new Error(`${f.file}: ${r.status}`);
    await cache.put(f.file,r);fatti[f.file]=f.impronta;segna(fatti);avanzato?.(f.peso)}};
  await Promise.all(Array.from({length:IN_PARALLELO},lavora))}

const mega=peso=>Math.max(1,Math.round(peso/1e6));
function pronto(){scrivi(bottone,'✓ Scaricate','si gioca offline');bottone.disabled=true}
function daFare(mancano){scrivi(bottone,'⬇ Scarica città',`${mega(mancano.reduce((s,f)=>s+f.peso,0))} MB, per l’offline`);bottone.disabled=false}

async function premuto(){
  bottone.disabled=true;
  const cache=await caches.open(CACHE),mancano=await daScaricare(cache),totale=mancano.reduce((s,f)=>s+f.peso,0);
  let fatto=0;
  const mostra=()=>scrivi(bottone,`Scarico… ${totale?Math.floor(fatto/totale*100):100}%`,'tieni aperto il gioco');
  mostra();
  navigator.storage?.persist?.();
  try{await scarica(mancano,cache,peso=>{fatto+=peso;mostra()});pronto()}
  catch(e){console.warn(e);scrivi(bottone,'Riprova a scaricare','controlla rete e spazio libero');bottone.disabled=false}}

export async function avvia(){
  if(!('caches' in self)||!('serviceWorker' in navigator)||!location.protocol.startsWith('http'))return;
  try{const r=await fetch('./offline.json');if(!r.ok)return;elenco=await r.json();
    const cache=await caches.open(CACHE),mancano=await daScaricare(cache);
    bottone=tasto('',premuto);riquadro().insertBefore(bottone,document.getElementById('condividiBtn'));
    if(!mancano.length)return pronto();
    daFare(mancano);
    // already downloaded once: the files the site has changed come by themselves
    if(salvati()&&Object.keys(salvati()).length>=Object.keys(elenco).length&&navigator.onLine)
      scarica(mancano,cache).then(pronto,console.warn);
  }catch(e){console.warn(e)}}

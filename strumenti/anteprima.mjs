// Writes anteprima-<cities>.jpg, the picture shown where the game's link is shared: the drawing in
// sculta/anteprima/sfondo.jpg plus the number of cities. The number is in the file name too, because
// chat apps keep the old picture for an address they have already seen. Run it with `sh strumenti/anteprima.sh`.
import puppeteer from 'puppeteer-core';
import {readFileSync,readdirSync,rmSync} from 'node:fs';
import path from 'node:path';

const R=path.resolve(process.argv[2]),CHROME=process.env.CHROME??'/usr/bin/google-chrome';
const {PERCORSO}=await import(path.join(R,'src/arcade/percorso.js'));
const sfondo=readFileSync(path.join(R,'sculta/anteprima/sfondo.jpg')).toString('base64');

const b=await puppeteer.launch({executablePath:CHROME,args:['--no-sandbox']});
const p=await b.newPage();await p.setViewport({width:1200,height:630});
await p.setContent(`<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@800&display=block" rel="stylesheet">
<style>body{margin:0;width:1200px;height:630px;background:url(data:image/jpeg;base64,${sfondo})}
p{position:absolute;left:0;right:0;top:557px;margin:0;text-align:center;font:800 26px/34px Rubik;color:#fff;text-shadow:0 2px 4px #000}</style>
<p>${PERCORSO.length} città da salvare • si gioca gratis nel browser</p>`,{waitUntil:'networkidle0'});
if(!await p.evaluate(()=>document.fonts.ready.then(()=>document.fonts.check('800 26px Rubik'))))throw new Error('il carattere Rubik non si è caricato');
for(const f of readdirSync(R))if(/^anteprima(-\d+)?\.jpg$/.test(f))rmSync(path.join(R,f));
await p.screenshot({path:path.join(R,`anteprima-${PERCORSO.length}.jpg`),type:'jpeg',quality:88});
await b.close();
console.log(`anteprima-${PERCORSO.length}.jpg`);

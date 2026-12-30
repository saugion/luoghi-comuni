// Runs one check (see ../controlli.sh): builds the game with a test handle, serves it and opens one page per city.
import {appendFileSync,createReadStream,existsSync,mkdirSync,readdirSync,symlinkSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createServer} from 'node:http';
import path from 'node:path';
import {chromium} from 'playwright-core';

const [R,nome,...resto]=process.argv.slice(2),T=process.cwd(),OUT=process.env.OUT,SITO=path.join(T,'site');
const controllo=await import(`./${nome}.mjs`);
const {PERCORSO}=await import('../../src/arcade/percorso.js');

// the handle the checks use; it exists only in this temporary copy
appendFileSync('src/main.js',`
import * as A from './motore/04-stato-audio-input.js';
import {stato as S} from './stato.js';
import * as R3 from './motore/06-render-base.js';
import * as T3 from '../three/three.module.min.js';
import {hits} from './motore/12-collisioni.js';
import {blocked} from './motore/05-logica.js';
window.DBG={A,S,R:R3,T:T3,hits,blocked};
`);
mkdirSync(SITO);mkdirSync(OUT,{recursive:true});
for(const f of readdirSync(R))if(/^(models|three|figurine|icone|manifest\.webmanifest|offline\.json|anteprima-.*\.jpg)$/.test(f))symlinkSync(path.join(R,f),path.join(SITO,f));
execFileSync('node',['strumenti/build.mjs',path.join(SITO,'index.html')],{stdio:'ignore'});

const TIPI={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png'};
const server=createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),f=path.join(SITO,path.normalize(u==='/'?'/index.html':u));
  if(!existsSync(f)){r.writeHead(404);return r.end()}
  r.writeHead(200,{'content-type':TIPI[path.extname(f)]??'application/octet-stream'});createReadStream(f).pipe(r)});
await new Promise(ok=>server.listen(0,ok));

const browser=await chromium.launch({executablePath:process.env.CHROME??'/usr/bin/google-chrome',
  args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const citta=controllo.argomenti?resto.slice(0,1):resto.length?resto:PERCORSO.map(c=>c.id);
let guasti=0;
for(const id of citta){
  const page=await browser.newPage({viewport:{width:390,height:760},hasTouch:true,isMobile:true,...controllo.schermo});
  const errori=[];page.on('pageerror',e=>errori.push(e.message.slice(0,200)));
  try{
    await page.goto(`http://localhost:${server.address().port}/`);
    await page.waitForFunction(()=>window.DBG?.S.start,null,{timeout:120000});await page.waitForTimeout(1500);
    await page.evaluate(id=>window.DBG.S.start(id),id);
    await page.waitForFunction(id=>window.DBG.S.state==='play'&&window.DBG.S.C.id===id,id,{timeout:120000});await page.waitForTimeout(3000);
    // the other checks look at the city: freeze it and take away what was thrown at the camera meanwhile
    if(!controllo.gioca)await page.evaluate(()=>{const {S}=window.DBG;S.state='pause';S.bolts.length=0;S.shots.length=0});
    console.log(id,await controllo.esegui({page,id,out:OUT,argomenti:resto.slice(1),errori}));
  }catch(e){guasti++;console.log(id,'FAILED',e.message.slice(0,300))}
  if(errori.length){guasti++;console.log(id,'page errors:',errori.slice(0,3))}
  await page.close();
}
await browser.close();server.close();
process.exitCode=guasti?1:0;

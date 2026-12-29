// Writes offline.json: every file "Scarica tutte le città" saves, with a fingerprint and its weight on the network.
import {readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {brotliCompressSync,constants} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const file=['index.html',...['models','figurine','three','icone'].flatMap(d=>readdirSync(path.join(R,d)).sort().map(f=>d+'/'+f))];
const veloce={params:{[constants.BROTLI_PARAM_QUALITY]:5}};
const elenco=Object.fromEntries(file.map(f=>{const dati=readFileSync(path.join(R,f));
  // the page is saved under the address it is opened at
  return[f==='index.html'?'./':f,[createHash('sha1').update(dati).digest('hex').slice(0,12),brotliCompressSync(dati,veloce).length]]}));
writeFileSync(path.join(R,'offline.json'),JSON.stringify(elenco)+'\n');
console.log('offline.json',file.length,'file');

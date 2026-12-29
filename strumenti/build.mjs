// npm run build: bundles src/ with Vite and writes index.html, a single page like before.
import {build} from 'vite';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';

const R=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const res=await build({root:R,configFile:false,logLevel:'warn',publicDir:false,
  build:{write:false,minify:false,modulePreload:false,target:'es2022',
    lib:{entry:'src/main.js',formats:['es']},
    rollupOptions:{external:id=>/(^|\/)three\/[^/]+\.js$/.test(id),
      output:{minify:true,paths:id=>'./three/'+path.basename(id),codeSplitting:false}}}});
const js=[res].flat()[0].output[0].code;
const read=f=>readFileSync(path.join(R,'src/pagina',f),'utf8');
if(js.includes('</script'))throw new Error('il codice contiene </script');
const out=process.argv[2]??path.join(R,'index.html');
// the page's meta tags take the number of cities from the list, and the preview picture has to match it
const {PERCORSO}=await import('../src/arcade/percorso.js');
const inizio=read('inizio.html').replaceAll('{{CITTA}}',PERCORSO.length);
if(!existsSync(path.join(path.dirname(out),`anteprima-${PERCORSO.length}.jpg`)))throw new Error('manca l\'immagine di anteprima: sh strumenti/anteprima.sh');
writeFileSync(out,inizio+'\n'+js+read('fine.html'));
console.log(out,js.length);

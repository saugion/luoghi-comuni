// npm run build: bundles src/ with Vite and writes index.html, a single page like before.
import {build} from 'vite';
import {readFileSync,writeFileSync} from 'node:fs';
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
writeFileSync(out,read('inizio.html')+'\n'+js+read('fine.html'));
console.log(out,js.length);

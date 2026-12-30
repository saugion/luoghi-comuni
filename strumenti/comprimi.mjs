// Prepares what the game downloads. Run after adding or regenerating a model or a voice: sh strumenti/comprimi.sh
// - a plain model in models/ is moved to modelli-originali/ and replaced by its compressed form
// - modelli-originali/voci.json (all the voices) is split into models/voci-<city>.json
import {readFileSync,writeFileSync,readdirSync,mkdirSync,existsSync} from 'node:fs';
import path from 'node:path';
import {MeshoptEncoder as E} from 'meshoptimizer';

const R=path.resolve(process.argv[2]),M=path.join(R,'models'),O=path.join(R,'modelli-originali');
mkdirSync(O,{recursive:true});
await E.ready;

function pack(j){
  const bin=Buffer.from(j.buffers[0].uri.split(',')[1],'base64');
  const read=i=>{const a=j.accessors[i],v=j.bufferViews[a.bufferView],o=(v.byteOffset||0)+(a.byteOffset||0),c=a.type==='SCALAR'?1:3,T={5126:Float32Array,5123:Uint16Array,5125:Uint32Array}[a.componentType];
    if(v.byteStride)throw new Error('byteStride');return new T(Uint8Array.from(bin.subarray(o,o+a.count*c*T.BYTES_PER_ELEMENT)).buffer)};
  const prims=j.meshes.flatMap(m=>m.primitives),P=[],N=[],I=[],box=[],seen=new Set();
  for(const p of prims){
    if(Object.keys(p.attributes).sort().join()!=='NORMAL,POSITION'||p.indices===undefined||p.targets)throw new Error('only positions, normals and indices are supported');
    for(const i of[p.attributes.POSITION,p.attributes.NORMAL,p.indices]){if(seen.has(i))throw new Error('shared accessor');seen.add(i)}
    const pos=read(p.attributes.POSITION),nor=read(p.attributes.NORMAL),idx=Uint32Array.from(read(p.indices));
    const [remap,n]=E.reorderMesh(idx,true,true);   // neighbouring triangles and vertices end up next to each other
    if(n>65535)throw new Error('more than 65535 vertices in one piece');
    const np=new Float32Array(n*3),nn=new Float32Array(n*3);
    remap.forEach((to,from)=>{if(to===0xffffffff)return;np.set(pos.subarray(from*3,from*3+3),to*3);nn.set(nor.subarray(from*3,from*3+3),to*3)});
    const lo=[1/0,1/0,1/0],hi=[-1/0,-1/0,-1/0];np.forEach((f,i)=>{lo[i%3]=Math.min(lo[i%3],f);hi[i%3]=Math.max(hi[i%3],f)});
    const e=Math.max(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])||1;box.push([...lo,e]);
    const pb=Buffer.alloc(n*6),nb=Buffer.alloc(n*2),ib=Buffer.alloc(idx.length*2),last=[0,0,0],was=[0,0];
    for(let v=0;v<n;v++){
      for(let k=0;k<3;k++){const q=Math.round((np[v*3+k]-lo[k])/e*16383),d=q-last[k];last[k]=q;const z=(d<<1)^(d>>31);pb[k*n*2+v]=z&255;pb[k*n*2+n+v]=z>>8}
      let [x,y,z]=nn.subarray(v*3,v*3+3);const s=Math.abs(x)+Math.abs(y)+Math.abs(z)||1;x/=s;y/=s;z/=s;
      [z<0?(1-Math.abs(y))*(x>=0?1:-1):x, z<0?(1-Math.abs(x))*(y>=0?1:-1):y].forEach((f,k)=>{const q=Math.round(f*127);nb[v*2+k]=(q-was[k])&255;was[k]=q})}
    let top=0;idx.forEach((v,i)=>{const d=top-v;if(!d)top++;ib[i]=d&255;ib[idx.length+i]=d>>8});
    Object.assign(j.accessors[p.attributes.POSITION],{count:n});Object.assign(j.accessors[p.attributes.NORMAL],{count:n});j.accessors[p.indices].componentType=5123;
    P.push(pb);N.push(nb);I.push(ib)}
  for(const a of j.accessors){delete a.bufferView;delete a.byteOffset;delete a.min;delete a.max}
  delete j.bufferViews;delete j.buffers;
  j.lc={box,data:Buffer.concat([...P,...N,...I]).toString('base64')};
  return j}

let done=0;
for(const f of readdirSync(M).filter(f=>f.endsWith('.json'))){
  const raw=readFileSync(path.join(M,f),'utf8'),j=JSON.parse(raw);
  if(!j.asset||!j.buffers)continue;
  const out=JSON.stringify(pack(j));writeFileSync(path.join(O,f),raw);writeFileSync(path.join(M,f),out);done++}
console.log('models compressed:',done);

// voices: a line belongs to the city whose source folder contains it
const CITY={bo:['bologna','bologna-napoli'],na:['napoli','bologna-napoli'],mi:['milano'],rm:['roma'],pa:['palermo'],ve:['venezia'],ca:['cagliari'],fi:['firenze'],to:['torino'],ba:['bari'],ge:['genova'],cb:['campobasso'],bz:['bolzano'],tr:['trieste']};
const all=path.join(O,'voci.json'),old=path.join(M,'voci.json');
if(existsSync(old)){writeFileSync(all,readFileSync(old));(await import('node:fs')).unlinkSync(old)}
const clips=JSON.parse(readFileSync(all,'utf8')),used=new Set();
for(const [id,dirs] of Object.entries(CITY)){
  const src=dirs.map(d=>{const D=path.join(R,'src/citta',d);return readdirSync(D).map(f=>readFileSync(path.join(D,f),'utf8')).join('\n')}).join('\n').replace(/\\'/g,"'").replace(/[«»]/g,'');
  const mine=Object.entries(clips).filter(([k])=>["'",'"','`'].some(q=>src.includes(q+k+q)));
  mine.forEach(([k])=>used.add(k));
  writeFileSync(path.join(M,`voci-${id}.json`),JSON.stringify(Object.fromEntries(mine)));console.log('voices',id,mine.length)}
const lost=Object.keys(clips).filter(k=>!used.has(k));
if(lost.length)throw new Error('lines that belong to no city: '+lost.join(' | '));

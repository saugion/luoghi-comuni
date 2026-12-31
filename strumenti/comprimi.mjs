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
  const testo=b=>Buffer.from(b).toString('base64');
  const vertici=(arr,n)=>testo(E.encodeVertexBufferLevel(new Uint8Array(arr.buffer),n,4*arr.BYTES_PER_ELEMENT,3,1));
  const prims=j.meshes.flatMap(m=>m.primitives),box=[],data=[],seen=new Set();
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
    const pq=new Uint16Array(n*4),nq=new Int8Array(n*4);   // 14-bit positions, normals folded onto two bytes
    for(let v=0;v<n;v++){
      for(let k=0;k<3;k++)pq[v*4+k]=Math.round((np[v*3+k]-lo[k])/e*16383);
      let [x,y,z]=nn.subarray(v*3,v*3+3);const s=Math.abs(x)+Math.abs(y)+Math.abs(z)||1;x/=s;y/=s;z/=s;
      nq[v*4]=Math.round((z<0?(1-Math.abs(y))*(x>=0?1:-1):x)*127);nq[v*4+1]=Math.round((z<0?(1-Math.abs(x))*(y>=0?1:-1):y)*127)}
    Object.assign(j.accessors[p.attributes.POSITION],{count:n});Object.assign(j.accessors[p.attributes.NORMAL],{count:n});j.accessors[p.indices].componentType=5123;
    data.push([vertici(pq,n),vertici(nq,n),testo(E.encodeIndexBuffer(new Uint8Array(Uint16Array.from(idx).buffer),idx.length,2))])}
  for(const a of j.accessors){delete a.bufferView;delete a.byteOffset;delete a.min;delete a.max}
  delete j.bufferViews;delete j.buffers;
  j.lc={box,data};
  return j}

let done=0;
for(const f of readdirSync(M).filter(f=>f.endsWith('.json'))){
  const raw=readFileSync(path.join(M,f),'utf8'),j=JSON.parse(raw);
  if(!j.asset||!j.buffers)continue;
  const out=JSON.stringify(pack(j));writeFileSync(path.join(O,f),raw);writeFileSync(path.join(M,f),out);done++}
console.log('models compressed:',done);

// voices: a line belongs to the city whose source folder contains it
const CITY={mt:['matera'],ao:['aosta'],aq:['laquila'],bo:['bologna','bologna-napoli'],na:['napoli','bologna-napoli'],mi:['milano'],rm:['roma'],pa:['palermo'],ve:['venezia'],ca:['cagliari'],fi:['firenze'],to:['torino'],ba:['bari'],ge:['genova'],cb:['campobasso'],bz:['bolzano'],tr:['trieste'],pg:['perugia'],ur:['urbino'],tp:['tropea']};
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

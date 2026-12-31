// Models travel compressed (strumenti/comprimi.mjs): this rebuilds the plain float buffers, so the rest of the game
// sees ordinary glTF. Positions are 14-bit, normals 2 bytes, everything packed with meshoptimizer's codecs.
import {MeshoptDecoder} from 'meshoptimizer/decoder';

export const decoderPronto=MeshoptDecoder.ready;   // await it before spacchetta()

export function spacchetta(j){
  const prims=j.meshes.flatMap(m=>m.primitives),A=j.accessors,views=[],parts=[];let len=0;
  const give=(acc,arr)=>{acc.bufferView=views.length;views.push({buffer:0,byteOffset:len,byteLength:arr.byteLength});parts.push([len,arr]);len+=(arr.byteLength+3)&~3};
  const {pezzi,indici}=(typeof j.lc.data==='string'?leggiVecchio:leggi)(j.lc.data,prims,A);
  prims.forEach((p,i)=>{const acc=A[p.attributes.POSITION],n=acc.count,[x,y,z,e]=j.lc.box[i],lo=[x,y,z],out=new Float32Array(n*3),min=[1/0,1/0,1/0],max=[-1/0,-1/0,-1/0];
    for(let v=0;v<n;v++)for(let k=0;k<3;k++){const f=Math.fround(lo[k]+pezzi[i].pos[v*4+k]*e/16383);out[v*3+k]=f;if(f<min[k])min[k]=f;if(f>max[k])max[k]=f}
    acc.min=min;acc.max=max;give(acc,out)});
  prims.forEach((p,i)=>{const acc=A[p.attributes.NORMAL],n=acc.count,q=pezzi[i].nor,out=new Float32Array(n*3);
    for(let v=0;v<n;v++){let x=q[v*4]/127,y=q[v*4+1]/127;const z=1-Math.abs(x)-Math.abs(y);
      if(z<0){const t=x;x=(1-Math.abs(y))*(t>=0?1:-1);y=(1-Math.abs(t))*(y>=0?1:-1)}const l=Math.hypot(x,y,z)||1;out[v*3]=x/l;out[v*3+1]=y/l;out[v*3+2]=z/l}
    give(acc,out)});
  prims.forEach((p,i)=>give(A[p.indices],indici[i]));
  const bin=new Uint8Array(len);for(const [o,a] of parts)bin.set(new Uint8Array(a.buffer),o);
  j.bufferViews=views;j.buffers=[{byteLength:len}];delete j.lc;return bin}

const byte=s=>{const t=atob(s),B=new Uint8Array(t.length);for(let i=0;i<t.length;i++)B[i]=t.charCodeAt(i);return B};

// one [positions, normals, indices] triple per piece
function leggi(data,prims,A){
  const pezzi=[],indici=[];
  prims.forEach((p,i)=>{const n=A[p.attributes.POSITION].count,c=A[p.indices].count,[pos,nor,idx]=data[i].map(byte);
    const P=new Uint16Array(n*4),N=new Int8Array(n*4),I=new Uint16Array(c);
    MeshoptDecoder.decodeVertexBuffer(new Uint8Array(P.buffer),n,8,pos);
    MeshoptDecoder.decodeVertexBuffer(new Uint8Array(N.buffer),n,4,nor);
    MeshoptDecoder.decodeIndexBuffer(new Uint8Array(I.buffer),c,2,idx);
    pezzi.push({pos:P,nor:N});indici.push(I)});
  return{pezzi,indici}}

// The format published until December 2026: a model still in a browser's cache or in the offline copy has it.
function leggiVecchio(data,prims,A){
  const B=byte(data),pezzi=prims.map(()=>({})),indici=[];let at=0;
  prims.forEach((p,i)=>{const n=A[p.attributes.POSITION].count,P=pezzi[i].pos=new Uint16Array(n*4);
    for(let k=0;k<3;k++){let q=0;for(let v=0;v<n;v++){const u=B[at+v]|B[at+n+v]<<8;q+=(u>>>1)^-(u&1);P[v*4+k]=q}at+=n*2}});
  prims.forEach((p,i)=>{const n=A[p.attributes.NORMAL].count,N=pezzi[i].nor=new Int8Array(n*4);let a=0,b=0;
    for(let v=0;v<n;v++){a=(a+B[at++])&255;b=(b+B[at++])&255;N[v*4]=a;N[v*4+1]=b}});
  prims.forEach(p=>{const n=A[p.indices].count,out=new Uint16Array(n);let top=0;
    for(let i=0;i<n;i++){const d=B[at+i]|B[at+n+i]<<8;out[i]=top-d;if(!d)top++}at+=n*2;indici.push(out)});
  return{pezzi,indici}}

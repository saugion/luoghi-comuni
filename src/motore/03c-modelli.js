// Models travel compressed (strumenti/comprimi.mjs): this rebuilds the plain float buffers, so the rest of the game
// sees ordinary glTF. Positions are 14-bit deltas, normals 2 bytes, indices "how far below the newest vertex".
export function spacchetta(j){
  const s=atob(j.lc.data),B=new Uint8Array(s.length);for(let i=0;i<s.length;i++)B[i]=s.charCodeAt(i);
  const prims=j.meshes.flatMap(m=>m.primitives),A=j.accessors,views=[],parts=[];let len=0,at=0;
  const give=(acc,arr)=>{acc.bufferView=views.length;views.push({buffer:0,byteOffset:len,byteLength:arr.byteLength});parts.push([len,arr]);len+=(arr.byteLength+3)&~3};
  prims.forEach((p,i)=>{const acc=A[p.attributes.POSITION],n=acc.count,[x,y,z,e]=j.lc.box[i],lo=[x,y,z],out=new Float32Array(n*3),min=[0,0,0],max=[0,0,0];
    for(let k=0;k<3;k++){let q=0,a=1/0,b=-1/0;for(let v=0;v<n;v++){const u=B[at+v]|B[at+n+v]<<8;q+=(u>>>1)^-(u&1);const f=Math.fround(lo[k]+q*e/16383);out[v*3+k]=f;if(f<a)a=f;if(f>b)b=f}at+=n*2;min[k]=a;max[k]=b}
    acc.min=min;acc.max=max;give(acc,out)});
  prims.forEach(p=>{const acc=A[p.attributes.NORMAL],n=acc.count,out=new Float32Array(n*3);let a=0,b=0;
    for(let v=0;v<n;v++){a=(a+B[at++])&255;b=(b+B[at++])&255;let x=(a<<24>>24)/127,y=(b<<24>>24)/127;const z=1-Math.abs(x)-Math.abs(y);
      if(z<0){const t=x;x=(1-Math.abs(y))*(t>=0?1:-1);y=(1-Math.abs(t))*(y>=0?1:-1)}const l=Math.hypot(x,y,z)||1;out[v*3]=x/l;out[v*3+1]=y/l;out[v*3+2]=z/l}
    give(acc,out)});
  prims.forEach(p=>{const acc=A[p.indices],n=acc.count,out=new Uint16Array(n);let top=0;
    for(let i=0;i<n;i++){const d=B[at+i]|B[at+n+i]<<8;out[i]=top-d;if(!d)top++}at+=n*2;give(acc,out)});
  const bin=new Uint8Array(len);for(const [o,a] of parts)bin.set(new Uint8Array(a.buffer),o);
  j.bufferViews=views;j.buffers=[{byteLength:len}];delete j.lc;return bin}

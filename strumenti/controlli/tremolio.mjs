// Renders each street view twice, from a quarter of a centimetre apart (in cells): surfaces fighting for the same
// depth flip in patches. Saves the two frames of the worst views, to be compared by eye.
import {writeFileSync} from 'node:fs';

export async function esegui({page,id,out}){
  const viste=await page.evaluate(N=>{const {A,S}=window.DBG;S.state='pause';for(const f of A.foes)f.x+=500;for(const c of S.CARS||[])c.x+=500;
  const gl=[...document.querySelectorAll('canvas')].sort((a,b)=>b.clientWidth*b.clientHeight-a.clientWidth*a.clientHeight)[0];
  const W=195,H=380,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});
  const free=(x,y)=>{const t=(S.map[y]||[])[x];return t!==undefined&&'.qp='.includes(t)},all=[];
  for(let y=1;y<S.MH-1;y++)for(let x=1;x<S.MW-1;x++)if(free(x,y)&&!window.DBG.hits(x+.5,y+.5,.24))all.push([x,y]);   // not inside a stall or a statue
  const pts=[all[0]];while(pts.length<N){let best,bd=-1;for(const [x,y]of all){let d=1e9;for(const [a,b]of pts)d=Math.min(d,(a-x)**2+(b-y)**2);if(d>bd){bd=d;best=[x,y]}}pts.push(best)}
  const shot=(x,y,a)=>{Object.assign(A.P,{x,y,a,look:.12,pitch:.12,hp:100});S.render3d(20000);g.drawImage(gl,0,0,W,H);return g.getImageData(0,0,W,H).data};
  const out=[];
  for(const [px,py]of pts)for(let k=0;k<4;k++){const a=k*Math.PI/2+.06,x=px+.5,y=py+.5;shot(x,y,a);shot(x,y,a);shot(x,y,a);const A0=shot(x,y,a),bx=x+Math.cos(a)*.0025,by=y+Math.sin(a)*.0025;shot(bx,by,a);shot(bx,by,a);shot(bx,by,a);const A1=shot(bx,by,a);
    const gain=[0,1,2].map(k=>{const q=[];for(let i=k;i<W*H*4;i+=4*37)if(A0[i]>20&&A0[i]<235)q.push(A1[i]/A0[i]);q.sort((m,n)=>m-n);return q[q.length>>1]||1});for(let i=0;i<W*H*4;i++)if(i%4<3)A0[i]=A0[i]*gain[i%4];
    const d=new Uint8Array(W*H);for(let i=0;i<W*H;i++){const j=i*4;d[i]=Math.abs(A0[j]-A1[j])+Math.abs(A0[j+1]-A1[j+1])+Math.abs(A0[j+2]-A1[j+2])>75?1:0}
    // only patches count: edges that merely shift are thin lines
    let n=0,sx=0,sy=0;const R=3;for(let v=R;v<H*.62;v++)for(let u=R;u<W-R;u++){let q=0;for(let b=-R;b<=R;b++)for(let a2=-R;a2<=R;a2++)q+=d[(v+b)*W+u+a2];if(q>=20){n++;sx+=u;sy+=v}}
    if(n>12){const png=(D)=>{const id=g.createImageData(W,H);id.data.set(D);g.putImageData(id,0,0);return c.toDataURL()};out.push({n,i0:png(A0),i1:png(A1),x:+x.toFixed(2),y:+y.toFixed(2),a:+a.toFixed(2),u:sx/n|0,v:sy/n|0})}}
  return out.sort((a,b)=>b.n-a.n)},40);
  viste.slice(0,6).forEach((v,i)=>{for(const k of[0,1])writeFileSync(`${out}/tremolio-${id}-${i}-${k}.png`,Buffer.from(v['i'+k].split(',')[1],'base64'))});
  return `${viste.length} views with patches`+(viste.length?'; worst (x,y,a): '+viste.slice(0,6).map(v=>`${v.x},${v.y},${v.a}`).join('  '):'')}

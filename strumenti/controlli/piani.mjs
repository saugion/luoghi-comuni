// Upright surfaces of different colour lying in the same plane and overlapping, seen from a street: they flicker
// when you move.
import {writeFileSync} from 'node:fs';

export async function esegui({page,id,out}){
  const trovati=await page.evaluate(()=>{const {S,R}=window.DBG;S.state='pause';const W=R.WORLD;W.updateMatrixWorld(true);
  const planes=new Map(),V=()=>W.position.clone();
  W.traverse(o=>{if(!o.isMesh||!o.visible)return;const m=Array.isArray(o.material)?o.material[0]:o.material;if(!m||!m.visible||m.polygonOffset||!m.depthWrite)return;
    const g=o.geometry,P=g.attributes.position,C=g.attributes.color,I=g.index,n=I?I.count:P.count,mats=[];
    if(o.isInstancedMesh)for(let i=0;i<o.count;i++){const x=o.matrixWorld.clone();o.getMatrixAt(i,x);mats.push(o.matrixWorld.clone().multiply(x))}else mats.push(o.matrixWorld);
    if(mats.length*n>3e6)return;
    for(const mx of mats)for(let t=0;t+2<n;t+=3){const id=[0,1,2].map(k=>I?I.getX(t+k):t+k),v=id.map(i=>V().fromBufferAttribute(P,i).applyMatrix4(mx));
      const nr=v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0]));if(nr.length()<1e-4)continue;nr.normalize();
      const ax=Math.abs(nr.x)>.999?'x':Math.abs(nr.z)>.999?'z':null;if(!ax)continue;const other=ax==='x'?'z':'x';
      const key=ax+(nr[ax]>0?'+':'-')+Math.round(v[0][ax]*500);
      const col=(C?[C.getX(id[0]),C.getY(id[0]),C.getZ(id[0])]:m.color?[m.color.r,m.color.g,m.color.b]:[1,1,1]).map(c=>Math.round(c*12)).join()+(m.map?'t'+m.map.id:'');
      const a0=Math.min(...v.map(q=>q[other])),a1=Math.max(...v.map(q=>q[other])),y0=Math.min(...v.map(q=>q.y)),y1=Math.max(...v.map(q=>q.y));
      if(!planes.has(key))planes.set(key,[]);planes.get(key).push({a0,a1,y0,y1,col,at:v[0][ax],ax,s:nr[ax]>0?1:-1})}});
  const out=[],seen=new Set(),free=(x,z)=>{const t=(S.map[Math.floor(z)]||[])[Math.floor(x)];return t!==undefined&&'.qp='.includes(t)};
  for(const L of planes.values()){L.sort((a,b)=>a.a0-b.a0);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length&&L[j].a0<L[i].a1;j++){const p=L[i],q=L[j];if(p.col===q.col)continue;
    const w0=Math.max(p.a0,q.a0),w=Math.min(p.a1,q.a1)-w0,h0=Math.max(p.y0,q.y0),h=Math.min(p.y1,q.y1)-h0;if(w<.012||h<.04||w*h<.004)continue;
    // only where someone in the street looks at it: a street cell somewhere in front
    const mid=w0+w/2;if(!free(p.ax==='x'?p.at+p.s*.06:mid,p.ax==='x'?mid:p.at+p.s*.06))continue;
    const x=p.ax==='x'?p.at:mid,z=p.ax==='x'?mid:p.at,k=[p.ax,p.s,x.toFixed(1),z.toFixed(1),h0.toFixed(1)].join();if(seen.has(k))continue;seen.add(k);
    out.push({x:+x.toFixed(2),z:+z.toFixed(2),y:+h0.toFixed(2),w:+w.toFixed(3),h:+h.toFixed(2),ax:p.ax,s:p.s,area:+(w*h).toFixed(3),c:[p.col,q.col]})}}
  return out.sort((a,b)=>b.area-a.area)});
  writeFileSync(`${out}/piani-${id}.json`,JSON.stringify(trovati));
  return `${trovati.length} overlapping faces`+(trovati.length?'; largest (x,z,height): '+trovati.slice(0,5).map(o=>`${o.x},${o.z},${o.y}`).join('  '):'')}

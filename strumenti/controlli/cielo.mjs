// From every cell the player can reach, looks in four directions for sky below the horizon (a missing wall or
// ground) and for faces seen from behind (a house or a model you can see into). Slow: several minutes a city.
import {writeFileSync} from 'node:fs';

export const schermo={viewport:{width:240,height:240},isMobile:false,hasTouch:false};

export async function esegui({page,id,out}){
  const celle=await page.evaluate(()=>{const {A,S,R,hits,blocked}=window.DBG;S.state='pause';R.RND.shadowMap.enabled=false;
    // the cells really walked to, in steps of an eighth of a cell
    const Q=8,W=S.MW*Q,H=S.MH*Q,visti=new Set(),celle=new Map();
    const libero=(x,y)=>!hits(x,y,.16)&&!blocked(x,y,.16,false,x+9,y+9);
    const coda=[[Math.floor(A.P.x*Q),Math.floor(A.P.y*Q)]];visti.add(coda[0][1]*W+coda[0][0]);
    for(let n=0;n<coda.length;n++){const [i,j]=coda[n];celle.set((j/Q|0)*S.MW+(i/Q|0),[i/Q|0,j/Q|0]);
      for(const [a,b]of[[i+1,j],[i-1,j],[i,j+1],[i,j-1]]){if(a<0||b<0||a>=W||b>=H||visti.has(b*W+a)||!libero((a+.5)/Q,(b+.5)/Q))continue;visti.add(b*W+a);coda.push([a,b])}}
    window.CELLE=[...celle.values()];return window.CELLE.length});
  const viste=[];
  for(let da=0;da<celle;da+=10)viste.push(...await page.evaluate(da=>{const {A,S,R,T}=window.DBG,N=96,out=[];
    const rt=window.RT||=new T.WebGLRenderTarget(N,N),cam=window.CAM||=new T.PerspectiveCamera(90,1,.03,90);
    const davanti=new Uint8Array(N*N*4),dietro=new Uint8Array(N*N*4),fondo=new T.Color(1,0,1);
    const disegna=buf=>{R.RND.setRenderTarget(rt);R.RND.clear();R.RND.render(R.SCN,cam);R.RND.readRenderTargetPixels(rt,0,0,N,N,buf)};
    for(const [x,y]of window.CELLE.slice(da,da+10)){
      Object.assign(A.P,{x:x+.5,y:y+.5,a:0,look:0,pitch:0,hp:100});for(const f of A.foes)f.x=-99;for(const c of S.CARS||[])c.x=-99;S.render3d(20000);
      const gioco=R.CAM,giro=gioco.rotation.y;cam.position.copy(gioco.position);
      const nascosti=R.SCN.children.filter(o=>(o===R.SKYM||o.isPoints)&&o.visible),prima=R.SCN.background;
      for(const o of nascosti)o.visible=false;R.SCN.background=fondo;
      for(let k=0;k<4;k++){const a=k*Math.PI/2;cam.rotation.set(0,giro-a,0,'YXZ');cam.updateMatrixWorld(true);disegna(davanti);
        // the same view with every face drawn from both sides: what changes was seen from behind
        const lati=new Set();R.SCN.traverse(o=>{for(const m of[].concat(o.material||[]))if(m.side===T.FrontSide){lati.add(m);m.side=T.DoubleSide}});
        disegna(dietro);for(const m of lati)m.side=T.FrontSide;
        let cielo=0,retro=0;
        for(let j=0;j<N;j++)for(let i=0;i<N;i++){const p=(j*N+i)*4;
          if(j<N/2-1&&davanti[p]>200&&davanti[p+1]<60&&davanti[p+2]>200)cielo++;
          if(Math.abs(davanti[p]-dietro[p])+Math.abs(davanti[p+1]-dietro[p+1])+Math.abs(davanti[p+2]-dietro[p+2])>60)retro++}
        if(cielo>25||retro>60)out.push({x:x+.5,y:y+.5,a:+a.toFixed(2),cielo,retro})}
      for(const o of nascosti)o.visible=true;R.SCN.background=prima;R.RND.setRenderTarget(null)}
    return out},da));
  writeFileSync(`${out}/cielo-${id}.json`,JSON.stringify(viste));
  const buchi=luoghi(viste.filter(v=>v.cielo>25),'cielo'),dentro=luoghi(viste.filter(v=>v.retro>600),'retro');
  const elenco=l=>l.slice(0,5).map(v=>`${v.x},${v.y},${v.a}`).join('  ');
  return `${celle} cells; sky below the horizon in ${buchi.length} places ${elenco(buchi)}; seen into in ${dentro.length} places ${elenco(dentro)}`}

// neighbouring cells looking the same way are one place: keeps the worst view of each
function luoghi(viste,campo){
  const restano=viste.slice().sort((p,q)=>q[campo]-p[campo]),out=[];
  while(restano.length){const gruppo=[restano.shift()];out.push(gruppo[0]);
    for(let i=0;i<gruppo.length;i++)for(let j=restano.length-1;j>=0;j--){const p=gruppo[i],q=restano[j];
      if(p.a===q.a&&Math.abs(p.x-q.x)<=2&&Math.abs(p.y-q.y)<=2)gruppo.push(...restano.splice(j,1))}}
  return out}

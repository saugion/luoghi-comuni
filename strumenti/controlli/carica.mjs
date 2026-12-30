// Every city must load and play for a while with no page errors (the harness reports them), and everything to
// collect, and a way to the exit door, must be reachable on foot from the start.
export const gioca=true;

export async function esegui({page}){
  const chiusi=await page.evaluate(()=>{const {A,S}=window.DBG,P=A.P,W=S.MW,H=S.MH,visti=new Set(),da=[];P.hp=1e6;
    const vai=(x,y)=>{if(x<0||y<0||x>=W||y>=H||visti.has(y*W+x)||A.isSolid(S.map[y][x]))return;visti.add(y*W+x);da.push([x,y])};
    vai(P.x|0,P.y|0);while(da.length){const [x,y]=da.pop();vai(x+1,y);vai(x-1,y);vai(x,y+1);vai(x,y-1)}
    const male=A.items.filter(i=>i.k==='q'&&!visti.has((i.y|0)*W+(i.x|0))).map(i=>`item at ${i.x|0},${i.y|0}`);
    if(![...visti].some(k=>[1,-1,W,-W].some(d=>S.map[((k+d)/W)|0]?.[(k+d)%W]==='X')))male.push('the exit door');
    return male});
  if(chiusi.length)throw new Error('cannot be reached on foot: '+chiusi.join(', '));
  await page.waitForTimeout(8000);
  return 'loaded'}

// Phone-size pictures of one city from given viewpoints, without the HUD: the way to show before and after.
//   sh strumenti/controlli.sh foto <city> x,y,a[,look] ...      (x,y in cells, a and look in radians)
export const argomenti=true;
export const schermo={deviceScaleFactor:2};

export async function esegui({page,id,out,argomenti}){
  await page.evaluate(()=>{const tela=[...document.querySelectorAll('canvas')].sort((a,b)=>b.clientWidth*b.clientHeight-a.clientWidth*a.clientHeight)[0];
    const s=document.createElement('style');s.textContent='body *{visibility:hidden!important} [data-scena]{visibility:visible!important}';
    document.head.append(s);tela.dataset.scena='1'});
  let n=0;
  for(const vista of argomenti){const [x,y,a,look=0]=vista.split(',').map(Number);
    await page.evaluate(([x,y,a,look])=>{const {A,S}=window.DBG;S.state='pause';Object.assign(A.P,{x,y,a,look,pitch:look,hp:100});
      for(const f of A.foes)f.x+=80;for(const c of S.CARS||[])c.x+=300;
      for(let k=0;k<25;k++)S.render3d(20000)},[x,y,a,look]);   // shadows refresh every few frames
    await page.screenshot({path:`${out}/foto-${id}-${n++}.png`})}
  return `${n} pictures in ${out}`}

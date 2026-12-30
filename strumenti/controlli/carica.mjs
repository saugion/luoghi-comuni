// Every city must load and play for a while with no page errors (the harness reports them).
export const gioca=true;

export async function esegui({page}){
  await page.evaluate(()=>{window.DBG.A.P.hp=1e6});await page.waitForTimeout(8000);
  return 'loaded'}

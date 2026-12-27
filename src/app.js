// The installable app: registers sw.js. Inside the Claude app, or from a file, there is nothing to register.
export function avvia(){
  if(!('serviceWorker' in navigator)||!location.protocol.startsWith('http'))return;
  navigator.serviceWorker.register('./sw.js').catch(()=>{});
}

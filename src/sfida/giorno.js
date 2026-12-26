// The day of the challenge is the Italian one, wherever the phone is; the database counts it the same way.
export function oggi(){
  const giorno=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const [a,m,g]=giorno.split('-').map(Number);
  return{giorno,numero:Date.UTC(a,m-1,g)/864e5,data:`${g}/${m}`}}

// random numbers that are the same for everybody who starts from the same text (mulberry32)
export function seme(testo){
  let a=2166136261;for(const c of testo)a=Math.imul(a^c.charCodeAt(0),16777619);
  return()=>{a=a+0x6d2b79f5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

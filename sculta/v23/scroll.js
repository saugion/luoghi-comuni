let MHOLD=0;const mhold=()=>{MHOLD=performance.now()+900};
// ---- the menu scrolls by itself: some app viewers never hand the swipe to the page, so it is moved here
{const css=document.createElement('style');css.textContent='.screen,.screen *{touch-action:none}.screen{overscroll-behavior:contain}';document.head.appendChild(css);
  for(const s of document.querySelectorAll('.screen')){let id=null,y0=0,top=0,y=0,t=0,v=0,drag=false,raf=0;
    const stop=()=>{cancelAnimationFrame(raf);raf=0},find=l=>[...l].find(q=>q.identifier===id);
    s.addEventListener('touchstart',e=>{mhold();const f=e.changedTouches[0],wasMoving=!!raf;stop();if(e.touches.length>1||f.target.type==='range'){id=null;return}id=f.identifier;y0=y=f.clientY;top=s.scrollTop;t=e.timeStamp;v=0;drag=wasMoving},{passive:true});
    s.addEventListener('touchmove',e=>{mhold();const f=find(e.changedTouches);if(!f)return;if(!drag&&Math.abs(f.clientY-y0)<8)return;drag=true;if(e.cancelable)e.preventDefault();
      const dt=Math.max(1,e.timeStamp-t);v=v*.3+(y-f.clientY)/dt*.7;y=f.clientY;t=e.timeStamp;s.scrollTop=top+y0-y},{passive:false});
    const end=e=>{mhold();const f=find(e.changedTouches);if(!f)return;id=null;if(!drag)return;if(e.type==='touchend'&&e.cancelable)e.preventDefault();   // a swipe is not a tap on a card
      if(e.timeStamp-t>90)return;let last=performance.now(),pos=s.scrollTop;const glide=now=>{const dt=Math.min(40,Math.max(0,now-last));last=now;mhold();pos+=v*dt;v*=Math.pow(.996,dt);s.scrollTop=pos;raf=Math.abs(v)>.03&&pos>0&&pos<s.scrollHeight-s.clientHeight?requestAnimationFrame(glide):0};raf=requestAnimationFrame(glide)};
    s.addEventListener('touchend',end,{passive:false});s.addEventListener('touchcancel',end)}}

'use strict';
window.CatGamble=(()=>{
 function quote(pending,mode){
  if(!Number.isSafeInteger(pending)||pending<=0||!['all','half'].includes(mode))throw Error('Gamble unavailable');
  const risk=mode==='half'?Math.floor(pending/2):pending;
  if(risk<1)throw Error('Not enough winnings for half gamble');
  const safe=pending-risk;
  return {risk,safe,win:safe+2*risk,loss:safe};
 }
 function resolve(pending,mode,pick,draw){
  const q=quote(pending,mode);
  if(!['red','green'].includes(pick)||!Number.isFinite(draw)||draw<0||draw>=1)throw Error('Invalid gamble');
  const outcome=draw<.5?'red':'green',won=pick===outcome;
  return {...q,pick,outcome,won,result:won?q.win:q.loss};
 }
 return {quote,resolve};
})();

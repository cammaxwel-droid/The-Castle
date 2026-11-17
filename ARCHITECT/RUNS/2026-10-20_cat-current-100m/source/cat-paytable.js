(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.CatPaytable=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  // Cents paid per extra connected cat at a $1 bet; the bet scales these exactly.
  const MERGE_CENTS_PER_EXTRA_CAT=Object.freeze([0,6,14,28,56]);
  function mergeCents(rank,groupSize,bet){
    if(!Number.isInteger(rank)||rank<1||rank>4||
       !Number.isInteger(groupSize)||groupSize<2||groupSize>9||
       !Number.isInteger(bet)||bet<1)throw Error('Invalid merge award');
    return MERGE_CENTS_PER_EXTRA_CAT[rank]*(groupSize-1)*bet;
  }
  return {MERGE_CENTS_PER_EXTRA_CAT,mergeCents};
});

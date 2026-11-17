(function(root,factory){
  const config=factory();
  if(typeof module==='object'&&module.exports)module.exports=config;
  else root.CatReviewConfig=config;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  // Cam-approved v03 prizes with 17 October third-merge routing correction.
  // Overall return is UNVERIFIED; no RTP study or payout compensation.
  const table=rows=>Object.freeze(rows.map(([tier,label,weight,centsPerBet])=>Object.freeze({tier,label,weight,centsPerBet})));
  return Object.freeze({
    id:'cat-top50-visual-review-v03',
    label:'PRE-RELEASE VISUAL REVIEW — overall return unverified',
    bets:Object.freeze([1,2,5,10]),
    probabilityTotal:10000,
    wildProbability:.01,
    openingRankWeights:Object.freeze([2650,2650,2650,2050]),
    refillRankWeights:Object.freeze([1700,1700,1700,1700,3200]),
    mini:Object.freeze({label:'MINI',multiple:2,centsPerBet:200,capCents:2000}),
    minor:Object.freeze({label:'MINOR',multiple:25,centsPerBet:2500}),
    scratch:Object.freeze({choices:3,prizeTable:table([
      ['zero','No extra prize',3500,0],['two','2x bet',2500,200],['mini','MINI',1000,200],['five','5x bet',1800,500],['ten','10x bet',1000,1000],['minor','MINOR',200,2500]
    ])}),
    tower:Object.freeze({levels:3,minConnectedCells:6,prizeTable:table([
      ['zero','No extra prize',4000,0],['one','1x bet',2000,100],['two','2x bet',500,200],['mini','MINI',2000,200],['three','3x bet',800,300],['eight','8x bet',600,800],['minor','MINOR',100,2500]
    ])}),
    catwalk:Object.freeze({targetRanks:Object.freeze([1,2,3,4]),centsPerMatchPerBet:50}),
    preserved:Object.freeze({majorMultiple:250,grandMultiple:25000,ordinaryCentsPerExtraCat:Object.freeze([6,14,28,56])}),
    // Keep six independent bonus words. Word 0 allocates fallback features;
    // it never chooses a Scratch/Tower prize or the Catwalk target.
    bonusWords:Object.freeze({count:6,routing:0,scratch:Object.freeze([1,4,5]),catwalk:2,tower:Object.freeze([3,4,5])})
  });
});

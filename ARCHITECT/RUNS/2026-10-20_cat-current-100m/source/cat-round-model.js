(function(root,factory){
  const cjs=typeof module==='object'&&module.exports;
  const api=factory(cjs?require('./cat-review-config.js'):root.CatReviewConfig,cjs?require('./cat-model.js'):root.CatModel,cjs?require('./cat-paytable.js'):root.CatPaytable,cjs?require('./cat-bonus-model.js'):root.CatBonus);
  if(cjs)module.exports=api;else root.CatRound=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(config,Cat,Pay,Bonus){
  'use strict';
  if(!config||!Cat||!Pay||!Bonus)throw Error('CatRound requires configuration, model, paytable and bonuses');
  const validUint=value=>Number.isInteger(value)&&value>=0&&value<=0xffffffff;
  function planRound(catSeed,bonusWords,bet,{onGeneratedCell}={}){
    if(!validUint(catSeed)||!config.bets.includes(bet)||!Array.isArray(bonusWords)||bonusWords.length!==config.bonusWords.count||bonusWords.some(word=>!validUint(word)))throw Error('Invalid paid-round seed, six bonus words, or bet');
    const plan=Cat.spin(catSeed,{wildProbability:config.wildProbability,pipePresent:false,onGeneratedCell},true);
    const jackpot=Cat.jackpotForOpening(plan.initial);
    const jackpotAward=jackpot?Object.freeze({...jackpot,cents:jackpot.multiple*bet*100}):null;
    const base=jackpot?0:plan.events.reduce((sum,event)=>sum+Pay.mergeCents(event.from,event.group.length,bet),0);
    const map=config.bonusWords,bonusRoute=Bonus.qualify(plan,jackpotAward,bonusWords[map.routing]);
    let bonus=null;
    if(bonusRoute?.kind==='catScratch')bonus=Bonus.catScratch(map.scratch.map(index=>bonusWords[index]),bet);
    else if(bonusRoute?.kind==='catwalk')bonus=Bonus.catwalk(bonusWords[map.catwalk],bet,plan.final);
    else if(bonusRoute?.kind==='catTower')bonus=Bonus.catTower(map.tower.map(index=>bonusWords[index]),bet);
    const choiceRequired=!!bonus?.choices;
    const award=base+(jackpotAward?.cents||0)+(choiceRequired?0:bonus?.cents||0);
    if(!Number.isSafeInteger(award)||award<0)throw Error('Invalid committed paid-round payment');
    return Object.freeze({catSeed,bonusWords:Object.freeze(bonusWords.slice()),bet,plan,jackpotAward,base,bonusRoute,bonus,choiceRequired,award});
  }
  function settle(round,choiceIndex=0){
    // A pure accounting read: the UI owns the one-time choice/credit guard.
    // Revealing or skipping animations cannot consume RNG or alter commitments.
    let selectedPrize=null,bonus=round.bonus;
    if(round.choiceRequired){
      if(!Number.isInteger(choiceIndex)||choiceIndex<0||choiceIndex>=bonus.choices.length)throw Error('Invalid committed choice index');
      selectedPrize=bonus.choices[choiceIndex];
      bonus=Object.freeze({...bonus,...selectedPrize,selectedIndex:choiceIndex});
    }
    const bonusCents=bonus?.cents||0;
    const components={merges:round.base,scratch:0,catwalk:0,tower:0,major:0,openingGrand:0};
    if(round.jackpotAward)components[round.jackpotAward.kind==='grand'?'openingGrand':'major']=round.jackpotAward.cents;
    if(bonus?.kind==='catScratch')components.scratch=bonusCents;
    else if(bonus?.kind==='catwalk')components.catwalk=bonusCents;
    else if(bonus?.kind==='catTower')components.tower=bonusCents;
    const award=Object.values(components).reduce((sum,cents)=>sum+cents,0);
    if(!Number.isSafeInteger(award)||award<0)throw Error('Invalid settled paid-round payment');
    const jackpotKind=selectedPrize?.jackpotKind||round.jackpotAward?.kind||null;
    return Object.freeze({award,totalCents:award,baseCents:round.base,bonusCents,bonus,selectedPrize,choiceIndex:round.choiceRequired?choiceIndex:null,mini:!!selectedPrize?.mini,minor:!!selectedPrize?.minor,jackpotKind,components:Object.freeze(components)});
  }
  return {planRound,settle};
});

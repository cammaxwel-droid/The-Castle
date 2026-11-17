(function(root,factory){
  const api=factory(typeof module==='object'&&module.exports?require('./cat-review-config.js'):root.CatReviewConfig);
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.CatBonus=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(config){
  'use strict';
  if(!config)throw Error('CatReviewConfig must load before CatBonus');
  // Historical shape study, retained for its recorded audit data. Bonus
  // qualification below uses exact occupied-cell masks, without symmetry.
  const shapes=Object.freeze([
    '0,0;0,1;1,1',
    '0,0;0,1',
    '0,0;0,1;1,1;1,2',
    '0,0;0,1;1,1;0,2',
    '0,0;0,1;0,2;1,2',
    '0,0;0,1;1,1;0,2;1,2',
    '0,0;1,0;0,1;1,1',
    '0,0;0,1;0,2',
    '0,0;0,1;1,1;2,1;1,2',
    '0,0;0,1;1,1;1,2;2,2',
    '0,0;0,1;1,1;2,1;0,2',
    '0,0;1,0;0,1;0,2;1,2',
    '0,0;0,1;1,1;2,1;2,2',
    '0,0;0,1;1,1;2,1;0,2;1,2',
    '0,0;0,1;1,1;2,1;1,2;2,2'
  ]);
  const CAT_SCRATCH_IDS=new Set('R4-M1F3 R4-M1BB R4-M1BD R4-M0FD R4-M17D'.split(' '));
  const CATWALK_IDS=new Set('R4-M07F R4-M19F R4-M13F R4-M0BF R4-M0F7 R4-M0DF R4-M1B7 R4-M1D7 R4-M17A R4-M1F4 R4-M1F8 R4-M1D9 R4-M0FA R4-M1DA R4-M1F2 R4-M1BA R4-M179 R4-M17C R4-M137 R4-M05F R4-M1BC R4-M0F9 R4-M13B R4-M1B9 R4-M0FC'.split(' '));
  const neighbors=Array.from({length:9},(_,i)=>[i%3?i-1:-1,i%3<2?i+1:-1,i>=3?i-3:-1,i<6?i+3:-1].filter(index=>index>=0));

  function canonical(group){
    if(!Array.isArray(group)||group.length<2||group.some(i=>!Number.isInteger(i)||i<0||i>8))throw Error('Invalid connected group');
    const points=group.map(i=>[i%3,Math.floor(i/3)]);
    let best=null;
    for(let swap=0;swap<2;swap++)for(const sx of [-1,1])for(const sy of [-1,1]){
      const cells=points.map(([x,y])=>swap?[y*sx,x*sy]:[x*sx,y*sy]);
      const minX=Math.min(...cells.map(c=>c[0])),minY=Math.min(...cells.map(c=>c[1]));
      const key=cells.map(([x,y])=>[x-minX,y-minY]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]).map(c=>c.join(',')).join(';');
      if(best===null||key<best)best=key;
    }
    return best;
  }
  function validGroup(group){
    // Match the current resolver: two or more orthogonally connected cells,
    // including the held centre. Rank/wild eligibility belongs to CatModel.
    if(!Array.isArray(group)||group.length<2||!group.includes(4)||group.some(i=>!Number.isInteger(i)||i<0||i>8)||new Set(group).size!==group.length)return false;
    const cells=new Set(group),seen=new Set([4]),queue=[4];
    for(let i=0;i<queue.length;i++)for(const next of neighbors[queue[i]])if(cells.has(next)&&!seen.has(next)){seen.add(next);queue.push(next);}
    return seen.size===group.length;
  }
  function qualify(plan,jackpot,routingDraw){
    if(jackpot)return null; // An opening-board jackpot remains the headline event.
    const last=plan?.events?.at(-1);
    if(!last||last.from!==4||last.to!==5||!validGroup(last.group))return null;
    const group=Object.freeze(last.group.slice());
    // CatModel's connected-group resolver ends the held chain at rank 5.
    if(last.step===1&&plan.events.length===1&&group.length>=config.tower.minConnectedCells)return Object.freeze({kind:'catTower',group});
    if(last.step!==3)return null;
    const mask=last.group.reduce((bits,i)=>bits|(1<<i),0);
    const id=`R4-M${mask.toString(16).toUpperCase().padStart(3,'0')}`;
    if(CAT_SCRATCH_IDS.has(id))return Object.freeze({kind:'catScratch',id,group,allocation:'fixed'});
    if(CATWALK_IDS.has(id))return Object.freeze({kind:'catwalk',id,group,allocation:'fixed'});
    if(!validUint(routingDraw))throw Error('Fallback feature routing requires an independent uint32 draw');
    // Exactly 2^31 values choose each feature. The routing word is independent
    // of all prize/target words and is committed once by CatRound.planRound.
    return Object.freeze({kind:routingDraw<0x80000000?'catScratch':'catwalk',id,group,allocation:'fallback',routingDraw});
  }
  function validUint(value){return Number.isInteger(value)&&value>=0&&value<=0xffffffff;}
  function validate(draw,bet){if(!validUint(draw)||!config.bets.includes(bet))throw Error('Invalid bonus uint32 draw or bet');}
  function miniCents(bet){
    if(!Number.isFinite(bet)||bet<=0||!Number.isSafeInteger(bet*100))throw Error('Invalid Mini bet amount');
    return Math.min(config.mini.centsPerBet*bet,config.mini.capCents);
  }
  function prizeForDraw(draw,bet,kind){
    validate(draw,bet);
    const table=kind==='catScratch'?config.scratch.prizeTable:kind==='catTower'?config.tower.prizeTable:null;
    if(!table)throw Error('Unknown choice feature');
    let cumulative=0;
    // Compare the original uniform uint32 draw directly with the approved
    // table. Cosmetic randomness and timing cannot change the selected tier.
    const prize=table.find(item=>draw*config.probabilityTotal<(cumulative+=item.weight)*4294967296);
    if(!prize)throw Error('Prize weights did not cover draw');
    const mini=prize.tier==='mini',minor=prize.tier==='minor';
    const cents=mini?miniCents(bet):prize.centsPerBet*bet;
    return Object.freeze({draw,tier:prize.tier,label:prize.label,mini,minor,jackpotKind:mini?'mini':minor?'minor':null,centsPerBet:prize.centsPerBet,cents});
  }
  function choiceBonus(kind,draws,bet){
    if(!Array.isArray(draws)||draws.length!==3)throw Error('Three independent committed uint32 draws required');
    const choices=Object.freeze(draws.map((draw,index)=>Object.freeze({index,...prizeForDraw(draw,bet,kind)})));
    return Object.freeze({kind,draws:Object.freeze(draws.slice()),choices,...(kind==='catTower'?{levels:choices}:{patches:choices})});
  }
  function catScratch(draws,bet){return choiceBonus('catScratch',draws,bet);}
  function catTower(draws,bet){return choiceBonus('catTower',draws,bet);}
  function catwalk(draw,bet,board){
    validate(draw,bet);
    if(!Array.isArray(board)||board.length!==9||board.some(rank=>!Number.isInteger(rank)||rank<0||rank>5))throw Error('Invalid resolved Catwalk board');
    const targetRank=config.catwalk.targetRanks[Math.floor(draw/4294967296*config.catwalk.targetRanks.length)];
    const matchCells=board.flatMap((rank,index)=>rank===targetRank||rank===0?[index]:[]);
    const rows=Array.from({length:3},(_,row)=>Object.freeze({row,matchCells:Object.freeze(matchCells.filter(index=>Math.floor(index/3)===row))}));
    const centsPerBet=matchCells.length*config.catwalk.centsPerMatchPerBet;
    return Object.freeze({kind:'catwalk',draw,targetRank,matchCells:Object.freeze(matchCells),matchCount:matchCells.length,rows:Object.freeze(rows),board:Object.freeze(board.slice()),minor:false,centsPerBet,cents:centsPerBet*bet});
  }
  return {shapes,canonical,qualify,catScratch,catwalk,catTower,prizeForDraw,miniCents,CAT_SCRATCH_IDS,CATWALK_IDS};
});

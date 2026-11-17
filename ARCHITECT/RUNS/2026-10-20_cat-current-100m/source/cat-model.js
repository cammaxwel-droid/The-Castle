(function(root,factory){
const api=factory(typeof module==='object'&&module.exports?require('./cat-review-config.js'):root.CatReviewConfig);
if(typeof module==='object'&&module.exports)module.exports=api;else root.CatModel=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(config){
'use strict';
if(!config)throw Error('CatReviewConfig must load before CatModel');
function rankPicker(weights){let total=0;const thresholds=weights.slice(0,-1).map(weight=>(total+=weight)/config.probabilityTotal);return draw=>{for(let i=0;i<thresholds.length;i++)if(draw<thresholds[i])return i+1;return weights.length;};}
const pickOpening=rankPicker(config.openingRankWeights),pickRefill=rankPicker(config.refillRankWeights);
function generatedCell(random,wildProbability,phase,onGeneratedCell){const w=random(),r=random(),rank=w<wildProbability?0:(phase==='opening'?pickOpening(r):pickRefill(r));if(onGeneratedCell)onGeneratedCell(phase,rank,w,r);return rank;}
const NEIGH=Array.from({length:9},(_,i)=>[i%3?i-1:-1,i%3<2?i+1:-1,i>=3?i-3:-1,i<6?i+3:-1].filter(n=>n>=0));
const PAIRS=[];for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)if(!NEIGH[i].includes(j))PAIRS.push([i,j]);
function rng(seed){let x=seed>>>0;return()=>{x=(x+0x6D2B79F5)>>>0;let t=Math.imul(x^(x>>>15),1|x);t^=t+Math.imul(t^(t>>>7),61|t);return((t^(t>>>14))>>>0)/4294967296;};}
function jackpotForOpening(board){if(!Array.isArray(board)||board.length!==9)return null;const rank=board[0];if(rank<1||rank>4||!board.every(value=>value===rank))return null;return rank===4?{kind:'grand',label:'GRAND JACKPOT',rank,multiple:25000}:{kind:'major',label:'MAJOR JACKPOT',rank,multiple:250};}
function component(board,start,rank,pipe){const seen=new Set([start]),todo=[start];while(todo.length){const i=todo.pop(),ns=NEIGH[i].slice();if(pipe){if(i===pipe[0])ns.push(pipe[1]);if(i===pipe[1])ns.push(pipe[0]);}for(const n of ns)if(!seen.has(n)&&(board[n]===rank||board[n]===0)){seen.add(n);todo.push(n);}}return [...seen].sort((a,b)=>a-b);}
function candidates(board,pipe,anchor=null){const found=[];for(let rank=1;rank<=4;rank++){if(anchor!==null&&board[anchor]!==rank&&board[anchor]!==0)continue;const seen=new Set();const bridge=pipe&&board[pipe[0]]===rank&&board[pipe[1]]===rank?pipe:null;
 for(let i=0;i<9;i++){if(seen.has(i)||(board[i]!==rank&&board[i]!==0))continue;const group=component(board,i,rank,bridge);group.forEach(j=>seen.add(j));if(group.length<2||group.filter(j=>board[j]===rank).length<2||(anchor!==null&&!group.includes(anchor)))continue;
 const viaPipe=!!(bridge&&group.includes(bridge[0])&&group.includes(bridge[1])&&!component(board,bridge[0],rank,null).includes(bridge[1]));found.push({rank,group,viaPipe,wilds:group.filter(j=>board[j]===0).length});}}
 return found;}
function refill(board,chosen,anchor,random,wildProbability,onGeneratedCell){const b=board.slice();chosen.group.forEach(i=>b[i]=null);b[anchor]=chosen.rank+1;
 for(let col=0;col<3;col++){const row=Math.floor(anchor/3),ranges=col===anchor%3?[[0,row-1],[row+1,2]]:[[0,2]];for(const [lo,hi]of ranges){if(lo>hi)continue;const kept=[];for(let y=lo;y<=hi;y++){const i=y*3+col;if(b[i]!==null)kept.push(b[i]);b[i]=null;}const first=hi-kept.length+1;kept.forEach((rank,k)=>b[(first+k)*3+col]=rank);for(let y=lo;y<first;y++)b[y*3+col]=generatedCell(random,wildProbability,'refill',onGeneratedCell);}}return b;}
function spin(seed,{wildProbability=config.wildProbability,pipePresent=false,specialTiles=[],onGeneratedCell}={},trace=false){if(specialTiles.length)throw Error('Special tiles are not part of this review build');const random=rng(seed),board=Array.from({length:9},()=>generatedCell(random,wildProbability,'opening',onGeneratedCell));let current=board,pipe=pipePresent?PAIRS[Math.floor(random()*PAIRS.length)].slice():null;const initialPipe=pipe?.slice()||null;let anchor=4,available=candidates(current,pipe,anchor),pipeStep=0,wildUsed=false,pipeUsed=false,rank5=false;const events=[];
 for(let step=1;step<=3&&available.length;step++){const chosen=available[Math.floor(random()*available.length)];if(anchor===null){const options=chosen.viaPipe?pipe:chosen.group;anchor=options[Math.floor(random()*options.length)];}const before=current;if(chosen.viaPipe){pipeUsed=true;pipeStep=step;pipe=null;}wildUsed||=chosen.wilds>0;current=refill(current,chosen,anchor,random,wildProbability,onGeneratedCell);rank5=chosen.rank+1===5;events.push({step,from:chosen.rank,to:chosen.rank+1,group:chosen.group,anchor,viaPipe:chosen.viaPipe,wilds:chosen.wilds,...(trace?{before,after:current.slice()}: {})});if(rank5)break;available=candidates(current,pipe,anchor);}
 const last=events.at(-1),ratKing=!!(rank5&&pipeStep&&last.step>pipeStep),toxic=!!(rank5&&last.step===3),feature=ratKing?'ratKing':toxic?'toxicSpill':null;
 return {seed,merges:events.length,wildUsed,pipeUsed,rank5,ratKing,toxicCondition:toxic,feature,...(trace?{initial:board,initialPipe,events,final:current}:{})};}

return {spin,rng,candidates,refill,jackpotForOpening,pickOpening,pickRefill,generatedCell};
});

(() => {
'use strict';
function clamp(v,min,max){return Math.max(min,Math.min(max,v));}
function uniquePathCells(level){
 const cells=new Set();
 for(const path of level.design?.solutionPaths||[])for(const p of path)cells.add(p.x+','+p.y);
 return cells;
}
function difficultyTarget(levelId){
 const targets={11:28,12:37,13:47,14:58,15:68};
 return targets[levelId]??47;
}
function scoreLevel(level){
 const design=level.design||{},settings=level.settings||{};
 const paths=design.solutionPaths||[];
 const routeCells=uniquePathCells(level),routeCellCount=routeCells.size;
 const routeEdges=paths.reduce((sum,path)=>sum+Math.max(0,path.length-1),0);
 const turns=Number(design.turns)||0;
 const branchLengths=(design.falseBranches||[]).map(b=>Number(b.length)||0);
 const branchCount=branchLengths.length;
 const branchAverage=branchCount?branchLengths.reduce((a,b)=>a+b,0)/branchCount:0;
 const rotatable=Number(level.report?.rotatable)||Number(level.rotatableCount)||0;
 const scrambled=Number(level.report?.scrambled)||Number(level.scrambledCount)||0;
 const scrambleRatio=rotatable?clamp(scrambled/rotatable,0,1):0;
 const endpointShapes=design.endpointShapes||{source:'single',targets:[]};
 const endpointComplexity=(endpointShapes.source==='cross'?2:endpointShapes.source==='tee'?1:0)
  +(endpointShapes.targets||[]).reduce((sum,shape)=>sum+(shape==='cross'?2:shape==='tee'?1:0),0);
 const walls=Number(design.wallCount)||0,empty=Number(design.emptyCount)||0;
 const boardArea=Math.max(1,(level.cols||1)*(level.rows||1));
 const routeScore=clamp(routeCellCount/Math.max(5,boardArea*.48),0,1)*25;
 const turnScore=clamp(turns/Math.max(2,routeCellCount*.55),0,1)*20;
 const branchScore=branchCount?clamp(branchAverage/6,0,1)*10+clamp(branchCount/4,0,1)*5:0;
 const scrambleScore=scrambleRatio*20;
 const endpointScore=clamp(endpointComplexity/6,0,1)*10;
 const fieldScore=clamp((walls+empty)/Math.max(4,boardArea*.22),0,1)*10;
 const score=Math.round(routeScore+turnScore+branchScore+scrambleScore+endpointScore+fieldScore);
 const target=difficultyTarget(level.id);
 const fitScore=Math.round(clamp(100-Math.abs(score-target)*1.5,0,100));
 const label=score<30?'Спокойный':score<45?'Обычный':score<60?'Сложный':'Экспертный';
 return {score,target,fitScore,label,metrics:{routeCells:routeCellCount,routeEdges,turns,branchCount,branchAverage:Number(branchAverage.toFixed(1)),scramblePercent:Math.round(scrambleRatio*100),endpointComplexity,walls,empty}};
}
function routeSet(level){
 const cells=uniquePathCells(level);
 for(const branch of level.design?.falseBranches||[])for(const p of branch.path||[])cells.add(p.x+','+p.y);
 return cells;
}
function similarity(a,b){
 const A=routeSet(a),B=routeSet(b);let intersection=0;
 for(const key of A)if(B.has(key))intersection++;
 const union=A.size+B.size-intersection;
 return union?intersection/union:1;
}
function signature(level){
 return JSON.stringify({source:level.design?.source,targets:level.design?.targets,paths:level.design?.solutionPaths,branches:level.design?.falseBranches});
}
function generateBatch(settings,seedOverride,count=4,options={}){
 const core=window.NL_GENERATOR_CORE;
 if(!core)throw new Error('Не найден базовый генератор NEON LINK.');
 const s=core.normalizeSettings(settings),seed=seedOverride===undefined?s.seed:seedOverride;
 if(!Number.isInteger(count)||count<1||count>6)throw new Error('Количество вариантов должно быть от 1 до 6.');
 const oversample=clamp(Number(options.oversample)||3,2,5);
 const sampleCount=Math.min(30,Math.max(12,count*oversample));
 const candidates=[],errors=[];
 for(let i=0;i<sampleCount;i++){
  const candidateSeed=core.hashSeed(String(seed)+'|smart-candidate|'+i);
  try{
   const level=core.generate(s,candidateSeed);
   const quality=scoreLevel(level);
   level.quality=quality;
   candidates.push(level);
  }catch(error){errors.push(error.message);}
 }
 if(candidates.length<count){
  const reason=errors[0]||'Не удалось получить достаточно кандидатов.';
  throw new Error('Умный отбор смог построить только '+candidates.length+' из '+count+' нужных вариантов. '+reason);
 }
 const target=difficultyTarget(s.levelId),remaining=candidates.slice(),selected=[],seen=new Set();
 while(selected.length<count){
  let bestIndex=-1,bestValue=-Infinity;
  for(let i=0;i<remaining.length;i++){
   const candidate=remaining[i],sig=signature(candidate);
   if(seen.has(sig))continue;
   const maxSimilarity=selected.length?Math.max(...selected.map(item=>similarity(candidate,item))):0;
   const diversityBonus=selected.length?12*(1-maxSimilarity):0;
   const fit=candidate.quality.fitScore;
   const value=fit+diversityBonus;
   if(value>bestValue){bestValue=value;bestIndex=i;}
  }
  if(bestIndex<0)break;
  const chosen=remaining.splice(bestIndex,1)[0];
  seen.add(signature(chosen));selected.push(chosen);
 }
 if(selected.length<count)throw new Error('Генератор нашёл слишком мало различных вариантов. Измените seed или параметры поля.');
 return {seed:String(seed),settings:s,variants:selected,selection:{sampled:sampleCount,valid:candidates.length,failed:errors.length,targetDifficulty:target,method:'difficulty-fit + layout-diversity'}};
}
window.NL_GENERATOR_SMART={difficultyTarget,scoreLevel,similarity,generateBatch};
})();
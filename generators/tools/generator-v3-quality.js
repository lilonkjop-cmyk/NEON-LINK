(() => {
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const round=v=>Math.round(v*10)/10;
const signatureCache=new WeakMap();
function signature(level){
 if(level&&typeof level==='object'&&signatureCache.has(level))return signatureCache.get(level);
 const tiles=(level.tiles||[]).filter(t=>!['empty','obstacle'].includes(t.t));
 const tokens=tiles.map(t=>[t.x,t.y,t.t,t.t==='portal'?'portal':(t.over?.type||t.overlay?.type||''),t.t==='portal'?String(t.portalId||''):''].join(':')).sort();
 const mechanics=[...new Set((level.report?.mechanics||[]).slice().sort())];
 const result={key:level.cols+'x'+level.rows+'|'+tokens.join(';')+'|'+mechanics.join(','),tokens:new Set(tokens),mechanics};
 if(level&&typeof level==='object')signatureCache.set(level,result);
 return result;
}
function similaritySignatures(A,B){
 let intersection=0;for(const t of A.tokens)if(B.tokens.has(t))intersection++;
 const union=A.tokens.size+B.tokens.size-intersection;
 const jaccard=union?intersection/union:1;
 const mechUnion=new Set([...A.mechanics,...B.mechanics]).size;
 const mechSame=mechUnion===0||A.mechanics.filter(x=>B.mechanics.includes(x)).length===mechUnion;
 return round(jaccard*.85+(mechSame?.15:0));
}
function similarity(a,b){return similaritySignatures(signature(a),signature(b));}
function evaluate(level,profile){
 const m=level.report?.metrics||{},difficulty=m.estimatedDifficulty??50,load=m.interactionLoad??50,readability=m.readability??50;
 const target=profile?.difficulty?.preferred??difficulty;
 const low=profile?.difficulty?.min??Math.max(0,target-10),high=profile?.difficulty?.max??Math.min(100,target+10);
 const distance=Math.abs(difficulty-target);
 const difficultyFit=clamp(100-distance*2.2,0,100);
 const bandFit=difficulty<low?clamp(100-(low-difficulty)*3,0,100):difficulty>high?clamp(100-(difficulty-high)*3,0,100):100;
 const loadFit=clamp(100-Math.max(0,load-42)*1.65,0,100);
 const readabilityFit=clamp(readability,0,100);
 const rotations=m.rotationsRequired??0,rotatable=m.rotatableTiles??0;
 const rotationRatio=rotatable?rotations/rotatable:0;
 const actionFit=clamp(100-Math.max(0,rotations-12)*2.1-Math.max(0,rotationRatio-.72)*35,0,100);
 const warnings=[];
 if(difficulty<low)warnings.push('below-target-difficulty');
 if(difficulty>high)warnings.push('above-target-difficulty');
 if(load>62)warnings.push('high-interaction-load');
 if(readability<62)warnings.push('dense-board');
 if(rotations>22)warnings.push('many-required-rotations');
 if(rotationRatio>.8)warnings.push('high-rotation-ratio');
 const score=round(difficultyFit*.30+bandFit*.20+loadFit*.22+readabilityFit*.13+actionFit*.15);
 return {score,difficultyFit:round(difficultyFit),campaignBandFit:round(bandFit),interactionFit:round(loadFit),
  readabilityFit:round(readabilityFit),actionFit:round(actionFit),warnings,metrics:{difficulty,interactionLoad:load,readability,rotationsRequired:rotations,rotatableTiles:rotatable,rotationRatio:round(rotationRatio)}};
}
function rankBatch(levels,profile){
 const entries=levels.map((level,index)=>({level,index,quality:evaluate(level,profile),sig:signature(level)}));
 const pairSimilarities=[];
 for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++){
  const sim=similarity(entries[i].level,entries[j].level);
  pairSimilarities.push({a:i,b:j,similarity:sim});
 }
 const ordered=[],remaining=entries.slice();
 while(remaining.length){
  let best=-1,bestScore=-Infinity;
  for(let i=0;i<remaining.length;i++){
   const e=remaining[i];
   const novelty=ordered.length?100-Math.max(...ordered.map(x=>similarity(e.level,x.level)))*100:100;
   const combined=e.quality.score*.82+novelty*.18;
   if(combined>bestScore){bestScore=combined;best=i;}
  }
  const picked=remaining.splice(best,1)[0];
  picked.quality.novelty=round(ordered.length?100-Math.max(...ordered.map(x=>similarity(picked.level,x.level)))*100:100);
  picked.quality.batchScore=round(bestScore);
  picked.level.report=picked.level.report||{};
  picked.level.report.quality=picked.quality;
  ordered.push(picked);
 }
 const duplicates=pairSimilarities.filter(p=>p.similarity>=.82);
 const diversity=pairSimilarities.length?round(100-pairSimilarities.reduce((s,p)=>s+p.similarity*100,0)/pairSimilarities.length):100;
 return {variants:ordered.map(x=>x.level),analysis:{candidateCount:levels.length,diversityScore:diversity,
  nearDuplicatePairs:duplicates,similarityPairs:pairSimilarities,selection:'quality + greedy structural novelty',
  notes:['Оценки эвристические и предназначены для сравнения кандидатов внутри кампании.','Высокое сходство отмечается предупреждением, но не удаляет кандидатов автоматически.']}};
}
function compare(a,b){return {similarity:similarity(a,b),a:evaluate(a,null),b:evaluate(b,null)};}
window.NL_GENERATOR_V3_QUALITY={signature,similarity,similaritySignatures,evaluate,rankBatch,compare};
})();
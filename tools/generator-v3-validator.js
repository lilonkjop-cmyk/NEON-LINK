(() => {
'use strict';
const clone=v=>JSON.parse(JSON.stringify(v));
function solvedState(level){
 const out=clone(level);
 out.tiles=out.tiles.map(t=>({...t,rot:Number.isInteger(t.sol)?t.sol:t.rot}));
 return out;
}
function switchSolvedState(level){
 const out=clone(level);
 // The switch puzzle's intended state is the open-gate state. The authored start must be closed.
 out.tiles=out.tiles.map(t=>t.t==='gate'?{...t,open:true}:{...t});
 return out;
}
function count(level,type){return (level.tiles||[]).filter(t=>t.t===type).length;}
function validate(level,settings={}){
 const errors=[],warnings=[];
 const fail=(code,message,meta={})=>errors.push({code,message,...meta});
 const tiles=level.tiles||[],n=level.cols*level.rows;
 if(!Number.isInteger(level.cols)||!Number.isInteger(level.rows)||level.cols<1||level.rows<1)fail('board-size','Размер поля некорректен.');
 const seen=new Set();
 for(const t of tiles){
  const k=t.x+','+t.y;
  if(seen.has(k))fail('duplicate-cell','На одной клетке несколько плиток.',{x:t.x,y:t.y});
  seen.add(k);
  if(!Number.isInteger(t.x)||!Number.isInteger(t.y)||t.x<0||t.y<0||t.x>=level.cols||t.y>=level.rows)fail('out-of-board','Плитка за пределами поля.',{x:t.x,y:t.y});
 }
 if(tiles.length!==n)fail('board-coverage','Массив должен содержать запись для каждой клетки.',{expected:n,actual:tiles.length});
 for(let y=0;y<level.rows;y++)for(let x=0;x<level.cols;x++)if(!seen.has(x+','+y))fail('missing-cell','В массиве отсутствует клетка.',{x,y});
 const sources=count(level,'source'),targets=count(level,'target');
 if(sources!==1)fail('source-count','Должен быть ровно один источник.',{actual:sources});
 if(settings.targetCount!==undefined&&targets!==settings.targetCount)fail('target-count','Количество получателей не совпадает с настройкой.',{expected:settings.targetCount,actual:targets});
 if(settings.wallCount!==undefined&&count(level,'obstacle')!==settings.wallCount)fail('wall-count','Количество стен не совпадает с настройкой.',{expected:settings.wallCount,actual:count(level,'obstacle')});
 if(settings.emptyCount!==undefined&&count(level,'empty')!==settings.emptyCount)fail('empty-count','Итоговое количество пустых клеток не совпадает с настройкой.',{expected:settings.emptyCount,actual:count(level,'empty')});
 if(settings.portalPairCount!==undefined){
  const portals=tiles.filter(t=>t.t==='portal'),groups=new Map();
  for(const t of portals){const id=String(t.portalId??'');if(!groups.has(id))groups.set(id,[]);groups.get(id).push(t);}
  if(groups.size!==settings.portalPairCount||[...groups.values()].some(g=>g.length!==2))fail('portal-pair-count','Количество пар порталов не совпадает с настройкой.',{expected:settings.portalPairCount,actual:groups.size});
 }
 if(window.NL_GENERATOR_V3_MECHANICS){
  const mechanics=window.NL_GENERATOR_V3_MECHANICS.validate(level,{allowedMechanics:settings.allowedMechanics});
  errors.push(...mechanics.errors);warnings.push(...mechanics.warnings);
 }
 if(!window.NL_CORE_SIM)fail('simulator-missing','Не загружен симулятор NL_CORE_SIM.');
 else if(sources===1&&targets>0){
  const solution=window.NL_CORE_SIM.simulate(solvedState(level));
  if(!solution.won)fail('solution-failed','Симулятор не подтвердил решение.',{simErrors:solution.errors,rejectedTargets:solution.rejectedTargets});
  const start=window.NL_CORE_SIM.simulate(level);
  if(start.won)fail('start-already-solved','Стартовая раскладка уже решена.');
  if(settings.requireUnsolvedStart!==false&&start.won)fail('invalid-start','Начальная конфигурация должна быть нерешённой.');
 }
 return {valid:errors.length===0,errors,warnings,stats:{sources,targets,walls:count(level,'obstacle'),empties:count(level,'empty'),portals:count(level,'portal'),cells:tiles.length}};
}
window.NL_GENERATOR_V3_VALIDATOR={validate,solvedState,switchSolvedState};
})();
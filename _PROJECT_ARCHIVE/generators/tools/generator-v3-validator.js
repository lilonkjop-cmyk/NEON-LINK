(() => {
'use strict';
const clone=v=>JSON.parse(JSON.stringify(v));
function solvedState(level){
 const out=clone(level);
 // The intended Switch state is the state that opens its linked Gate group.
 out.tiles=out.tiles.map(t=>({...t,rot:Number.isInteger(t.sol)?t.sol:t.rot,...(t.t==='gate'?{open:true}:{})}));
 return out;
}
function count(level,type){return (level.tiles||[]).filter(t=>t.t===type).length;}
function validate(level,settings={}){
 const errors=[],warnings=[],fail=(code,message,meta={})=>errors.push({code,message,...meta});
 const tiles=level.tiles||[],validSize=Number.isInteger(level.cols)&&Number.isInteger(level.rows)&&level.cols>0&&level.rows>0;
 if(!validSize)fail('board-size','Размер поля некорректен.');
 const seen=new Set();
 for(const t of tiles){
  const k=t.x+','+t.y;
  if(seen.has(k))fail('duplicate-cell','На одной клетке несколько плиток.',{x:t.x,y:t.y});
  seen.add(k);
  if(!Number.isInteger(t.x)||!Number.isInteger(t.y)||t.x<0||t.y<0||t.x>=level.cols||t.y>=level.rows)fail('out-of-board','Плитка за пределами поля.',{x:t.x,y:t.y});
 }
 if(validSize){
  const expected=level.cols*level.rows;
  if(tiles.length!==expected)fail('board-coverage','Массив должен содержать запись для каждой клетки.',{expected,actual:tiles.length});
  for(let y=0;y<level.rows;y++)for(let x=0;x<level.cols;x++)if(!seen.has(x+','+y))fail('missing-cell','В массиве отсутствует клетка.',{x,y});
 }
 const sources=count(level,'source'),targets=count(level,'target');
 if(sources!==1)fail('source-count','Должен быть ровно один источник.',{actual:sources});
 if(settings.targetCount!==undefined&&targets!==settings.targetCount)fail('target-count','Количество получателей не совпадает с настройкой.',{expected:settings.targetCount,actual:targets});
 if(settings.wallCount!==undefined&&count(level,'obstacle')!==settings.wallCount)fail('wall-count','Количество стен не совпадает с настройкой.',{expected:settings.wallCount,actual:count(level,'obstacle')});
 const actualEmpty=count(level,'empty');
 if(settings.emptyMode==='exact'&&actualEmpty!==settings.emptyCount)fail('empty-count','Итоговое количество пустых клеток не совпадает с точной настройкой.',{expected:settings.emptyCount,actual:actualEmpty});
 if(settings.emptyMode==='range'&&(actualEmpty<settings.emptyMin||actualEmpty>settings.emptyMax))fail('empty-range','Количество пустых клеток вне заданного диапазона.',{min:settings.emptyMin,max:settings.emptyMax,actual:actualEmpty});
 if(settings.emptyMode==='auto'&&level.design&&level.design.v3EmptyPolicy&&(actualEmpty<level.design.v3EmptyPolicy.min||actualEmpty>level.design.v3EmptyPolicy.max))fail('empty-auto-range','Количество пустых клеток вне автоматически рассчитанного диапазона.',{min:level.design.v3EmptyPolicy.min,max:level.design.v3EmptyPolicy.max,actual:actualEmpty});
 if(settings.portalPairCount!==undefined){
  const portals=tiles.filter(t=>t.t==='portal'),groups=new Map();
  for(const t of portals){const id=String(t.portalId??'');if(!groups.has(id))groups.set(id,[]);groups.get(id).push(t);}
  if(groups.size!==settings.portalPairCount||[...groups.values()].some(g=>g.length!==2))fail('portal-pair-count','Количество пар порталов не совпадает с настройкой.',{expected:settings.portalPairCount,actual:groups.size});
 }
 const groups=new Map();
 for(const t of tiles)if(t.t==='switch'||t.t==='gate'){
  const id=String(t.linkId??'');
  if(!groups.has(id))groups.set(id,{switches:[],gates:[]});
  groups.get(id)[t.t==='switch'?'switches':'gates'].push(t);
 }
 for(const [linkId,g] of groups){
  if(!linkId)continue;
  if(!g.switches.length)fail('gate-without-switch','У Gate-группы нет Switch.',{linkId});
  if(!g.gates.length)fail('switch-without-gate','У Switch-группы нет Gate.',{linkId});
  if(g.gates.some(t=>t.open!==false))fail('gate-start-state','Все Gate должны начинать закрытыми.',{linkId});
  if(g.switches.some(t=>t.state!==false))fail('switch-start-state','Switch должен начинать в неправильном положении.',{linkId});
 }
 if(window.NL_GENERATOR_V3_MECHANICS){
  const mechanics=window.NL_GENERATOR_V3_MECHANICS.validate(level,{allowedMechanics:settings.allowedMechanics,allowUnclearedVirus:settings.allowUnclearedVirus});
  errors.push(...mechanics.errors);warnings.push(...mechanics.warnings);
 }
 if(!window.NL_CORE_SIM)fail('simulator-missing','Не загружен симулятор NL_CORE_SIM.');
 else if(sources===1&&targets>0){
  const solution=window.NL_CORE_SIM.simulate(solvedState(level));
  if(!solution.won)fail('solution-failed','Симулятор не подтвердил решение.',{simErrors:solution.errors,rejectedTargets:solution.rejectedTargets});
  if(settings.requireVirusBypass){const bypassTarget=level.design&&level.design.virusBypassTarget;const targetTiles=bypassTarget?[tiles.find(t=>t.t==='target'&&t.x===bypassTarget.x&&t.y===bypassTarget.y)].filter(Boolean):tiles.filter(t=>t.t==='target');for(const targetTile of targetTiles){const x=targetTile.x,y=targetTile.y,key=x+','+y;const rejected=solution.rejectedTargets.some(t=>t.x===x&&t.y===y&&t.infected);if(!solution.reached.has(key)||!rejected)fail('virus-bypass-missing','Virus-only уровень должен иметь заражённый и чистый путь к одному получателю.',{x,y,reached:solution.reached.has(key),rejected});}}
  const start=window.NL_CORE_SIM.simulate(level);
  if(start.won)fail('start-already-solved','Стартовая раскладка уже решена.');
  // A failed intended solution is already reported by solution-failed above; do not duplicate it.
 }
 return {valid:errors.length===0,errors,warnings,stats:{sources,targets,walls:count(level,'obstacle'),empties:count(level,'empty'),portals:count(level,'portal'),cells:tiles.length}};
}
window.NL_GENERATOR_V3_VALIDATOR={validate,solvedState};
})();
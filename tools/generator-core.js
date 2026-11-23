(() => {
'use strict';
const DIR={N:0,E:1,S:2,W:3},DX=[0,1,0,-1],DY=[-1,0,1,0];
const TYPES=['straight','corner','tee','cross','stub'];
const ENDPOINT_BASE={single:[DIR.N],tee:[DIR.N,DIR.E,DIR.W],cross:[DIR.N,DIR.E,DIR.S,DIR.W]};
const ENDPOINT_PROFILES={
 11:{source:'single',targets:['single','single']},
 12:{source:'tee',targets:['single','single']},
 13:{source:'single',targets:['tee','single']},
 14:{source:'cross',targets:['single','tee']},
 15:{source:'tee',targets:['cross','tee']}
};
const clone=v=>JSON.parse(JSON.stringify(v));
function hashSeed(value){let h=2166136261;const s=String(value);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function mulberry32(seed){return function(){let t=seed+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};}
function shuffle(a,rng){const out=a.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
function index(x,y,cols){return y*cols+x;}
function xy(i,cols){return {x:i%cols,y:Math.floor(i/cols)};}
function sideOf(p,cols,rows){const a=[];if(p.y===0)a.push('top');if(p.x===cols-1)a.push('right');if(p.y===rows-1)a.push('bottom');if(p.x===0)a.push('left');return a;}
function boundaryCells(cols,rows,side){const out=[];for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const p={x,y};if(side==='random'||sideOf(p,cols,rows).includes(side))if(sideOf(p,cols,rows).length)out.push(index(x,y,cols));}return out;}
function pickTerminal(cols,rows,side,position,used,rng){
 const all=boundaryCells(cols,rows,side||'random').slice().sort((a,b)=>{const A=xy(a,cols),B=xy(b,cols);const av=side==='top'||side==='bottom'?A.x:A.y,bv=side==='top'||side==='bottom'?B.x:B.y;return av-bv;});
 if(Number.isInteger(position)&&position>=0&&side&&side!=='random'){
  const chosen=all[position];
  if(chosen===undefined)throw new Error('Позиция точки подключения выходит за границы выбранной стороны.');
  if(used.has(chosen))throw new Error('Две точки подключения не могут занимать одну клетку.');
  return chosen;
 }
 const cells=all.filter(i=>!used.has(i));
 if(!cells.length)throw new Error('Не удалось разместить все точки подключения на разных клетках границы.');
 return cells[Math.floor(rng()*cells.length)];
}
function buildTree(cols,rows,rng){
 const n=cols*rows,adj=Array.from({length:n},()=>[]),seen=new Uint8Array(n),start=Math.floor(rng()*n),stack=[start];seen[start]=1;
 while(stack.length){
  const cur=stack[stack.length-1],p=xy(cur,cols),neighbors=[];
  for(let d=0;d<4;d++){const x=p.x+DX[d],y=p.y+DY[d];if(x>=0&&y>=0&&x<cols&&y<rows){const ni=index(x,y,cols);if(!seen[ni])neighbors.push(ni);}}
  if(!neighbors.length){stack.pop();continue;}
  const next=shuffle(neighbors,rng)[0];seen[next]=1;adj[cur].push(next);adj[next].push(cur);stack.push(next);
 }
 return adj;
}
function pruneTree(adj,terminals){
 const active=new Uint8Array(adj.length);active.fill(1);
 const degree=adj.map(a=>a.length),queue=[];
 for(let i=0;i<adj.length;i++)if(!terminals.has(i)&&degree[i]<=1)queue.push(i);
 for(let h=0;h<queue.length;h++){
  const v=queue[h];if(!active[v]||terminals.has(v)||degree[v]>1)continue;
  active[v]=0;
  for(const n of adj[v])if(active[n]){degree[n]--;if(!terminals.has(n)&&degree[n]===1)queue.push(n);}
 }
 const nodes=[];for(let i=0;i<active.length;i++)if(active[i])nodes.push(i);
 return {active,nodes,degree};
}
function distanceToActive(adj,start,active){
 const parent=new Int32Array(adj.length);parent.fill(-2);parent[start]=-1;const q=[start];
 for(let h=0;h<q.length;h++){
  const v=q[h];if(active[v]){const path=[];let at=v;while(at!==-1){path.push(at);at=parent[at];}return path.reverse();}
  for(const n of adj[v])if(parent[n]===-2){parent[n]=v;q.push(n);}
 }
 return null;
}
function branchPaths(adj,active,source,targets,decoys){
 const paths=[];
 for(const leaf of decoys){
  let prev=-1,cur=leaf,path=[leaf];
  while(true){
   const next=adj[cur].find(n=>n!==prev&&active[n]);
   if(next===undefined)break;
   prev=cur;cur=next;path.push(cur);
   if(adj[cur].filter(n=>active[n]).length>=3)break;
  }
  paths.push({leaf,path:path.reverse()});
 }
 return paths;
}
function directionsBetween(a,b,cols){const A=xy(a,cols),B=xy(b,cols);if(B.x===A.x+1)return DIR.E;if(B.x===A.x-1)return DIR.W;if(B.y===A.y+1)return DIR.S;return DIR.N;}
function rotationFor(type,dirs){
 const base={straight:[DIR.E,DIR.W],corner:[DIR.N,DIR.E],tee:[DIR.N,DIR.E,DIR.W],stub:[DIR.N]};
 for(let r=0;r<4;r++){const ops=base[type].map(d=>(d+r)%4);if(dirs.every(d=>ops.includes(d))&&ops.length===dirs.length)return r;}
 throw new Error('Не удалось подобрать ориентацию плитки '+type+'.');
}
function wrongRotation(type,sol,rng){
 const base={straight:[DIR.E,DIR.W],corner:[DIR.N,DIR.E],tee:[DIR.N,DIR.E,DIR.W]};
 const canonical=r=>base[type].map(d=>(d+r)%4).sort((a,b)=>a-b).join(',');
 const choices=[];for(let r=0;r<4;r++)if(canonical(r)!==canonical(sol))choices.push(r);
 if(!choices.length)return sol;
 return choices[Math.floor(rng()*choices.length)];
}
function resolveEndpointShapes(s){
 const profile=ENDPOINT_PROFILES[s.levelId]||ENDPOINT_PROFILES[11];
 return {source:s.sourceShape==='auto'?profile.source:s.sourceShape,
  targets:s.targetShapes.map((shape,i)=>shape==='auto'?(profile.targets[i]||'single'):shape)};
}
function endpointRotation(shape,mainDirection,rng){
 if(shape==='cross')return 0;
 const base=ENDPOINT_BASE[shape],choices=[];
 for(let r=0;r<4;r++)if(base.some(d=>(d+r)%4===mainDirection))choices.push(r);
 if(!choices.length)throw new Error('Не удалось направить форму конечного устройства к основному маршруту.');
 return choices[Math.floor(rng()*choices.length)];
}
function normalizeSettings(input){
 const inputSettings=input||{};
 const levelId=Number.isInteger(inputSettings.levelId)?inputSettings.levelId:11;
 const s={levelId,cols:6,rows:5,targetCount:2,sourceSide:'random',sourcePosition:null,targetSides:['right','bottom'],targetPositions:[null,null],sourceShape:'auto',targetShapes:['auto','auto'],emptyCount:2,wallCount:levelId>=12?2:0,teeCount:1,crossCount:0,falseBranchCount:0,falseBranchLength:3,scramblePercent:55,seed:1,...inputSettings};
 if(inputSettings.targetShapes===undefined)s.targetShapes=Array(s.targetCount).fill('auto');
 for(const k of ['cols','rows','targetCount','emptyCount','wallCount','teeCount','crossCount','falseBranchCount','falseBranchLength'])if(!Number.isInteger(s[k])||s[k]<0)throw new Error('Параметр '+k+' должен быть целым неотрицательным числом.');
 if(s.cols<4||s.rows<3||s.cols>10||s.rows>8)throw new Error('Размер поля для первого генератора: от 4×3 до 10×8.');
 if(!Number.isInteger(s.levelId)||s.levelId<11||s.levelId>15)throw new Error('Первый этап генератора поддерживает уровни 11–15.');
 if(s.targetCount!==1&&s.targetCount!==2)throw new Error('Генератор поддерживает одного или двух получателей.');
 if(s.levelId<12&&s.wallCount>0)throw new Error('Стены открываются с уровня 12. Для уровня 11 установите количество стен в 0.');
 if(s.levelId<14&&s.crossCount>0)throw new Error('Крестовины открываются с уровня 14. Для уровней 11–13 установите количество крестовин в 0.');
 if(!Array.isArray(s.targetPositions)||s.targetPositions.length!==s.targetCount)throw new Error('Количество позиций должно совпадать с количеством получателей.');
 if(s.falseBranchLength<3&&s.falseBranchCount>0)throw new Error('Длина ложной ветки должна быть не менее 3 плиток.');
 if(!Number.isFinite(Number(s.scramblePercent))||s.scramblePercent<1||s.scramblePercent>100)throw new Error('Разобранность старта должна быть от 1 до 100%.');
 if(s.teeCount!==s.falseBranchCount+s.targetCount-1)throw new Error('Для выбранного числа получателей число внутренних тройников должно равняться числу ложных веток + количество получателей − 1. Формы Wi-Fi и получателей задаются отдельно. Измените одно из этих значений.');
 if(!Array.isArray(s.targetSides)||s.targetSides.length!==s.targetCount)throw new Error('Количество сторон должно совпадать с количеством получателей.');
 if(!Array.isArray(s.targetShapes)||s.targetShapes.length!==s.targetCount)throw new Error('Количество форм подключения должно совпадать с количеством получателей.');
 const validShapes=['auto','single','tee','cross'];
 if(!validShapes.includes(s.sourceShape)||s.targetShapes.some(shape=>!validShapes.includes(shape)))throw new Error('Форма подключения должна быть: по уровню, одна сторона, тройник или крестовина.');
 if(s.emptyCount+s.wallCount>=s.cols*s.rows-8)throw new Error('Слишком много пустых клеток и стен для выбранного поля.');
 return s;
}
function makeOne(settings,seed){
 const s=normalizeSettings(settings),rng=mulberry32(seed>>>0),cols=s.cols,rows=s.rows,n=cols*rows;
 const used=new Set(),source=pickTerminal(cols,rows,s.sourceSide,s.sourcePosition,used,rng);used.add(source);
 const targets=[];
 for(let i=0;i<s.targetCount;i++){const t=pickTerminal(cols,rows,s.targetSides[i]||'random',s.targetPositions[i],used,rng);used.add(t);targets.push(t);}
 let chosen=null;
 for(let treeAttempt=0;treeAttempt<120;treeAttempt++){
  const adj=buildTree(cols,rows,rng),terminals=new Set([source,...targets]);
  let pruned=pruneTree(adj,terminals),decoys=[];
  let valid=true;
  for(let b=0;b<s.falseBranchCount;b++){
   const candidates=[];
   for(let i=0;i<n;i++){
    if(terminals.has(i)||adj[i].length!==1)continue;
    const path=distanceToActive(adj,i,pruned.active);
    if(path&&path.length-1>=s.falseBranchLength)candidates.push({leaf:i,path});
   }
   if(!candidates.length){valid=false;break;}
   const candidate=shuffle(candidates,rng)[0];decoys.push(candidate.leaf);terminals.add(candidate.leaf);pruned=pruneTree(adj,terminals);
  }
  if(!valid)continue;
  const deg=pruned.nodes.map(i=>pruned.degree[i]);
  if([source,...targets].some(i=>pruned.degree[i]!==1))continue;
  if(decoys.some(i=>pruned.degree[i]!==1))continue;
  if(deg.some(d=>d>3||d<1))continue;
  if(deg.filter(d=>d===3).length!==s.teeCount)continue;
  const branches=branchPaths(adj,pruned.active,source,targets,decoys);
  if(branches.length!==s.falseBranchCount||branches.some(b=>b.path.length-1<s.falseBranchLength))continue;
  chosen={adj,pruned,decoys,branches,terminals};break;
 }
 if(!chosen)throw new Error('Не удалось построить сеть с такими сторонами, размерами и количеством веток. Попробуйте другой seed или увеличьте поле.');
 const {adj,pruned,decoys,branches}=chosen,active=pruned.active;
 const tiles=Array.from({length:n},(_,i)=>({...xy(i,cols),t:'empty'}));
 const put=(i,tile)=>{const p=xy(i,cols);tiles[i]={x:p.x,y:p.y,...tile};};
 const endpointShapes=resolveEndpointShapes(s);
 const sourceNeighbor=adj[source].find(j=>active[j]);
 if(sourceNeighbor===undefined)throw new Error('У источника отсутствует основной маршрут.');
 const sourceDirection=directionsBetween(source,sourceNeighbor,cols);
 const sourceRotation=endpointRotation(endpointShapes.source,sourceDirection,rng);
 put(source,{t:'source',endpointShape:endpointShapes.source,rot:sourceRotation,sol:sourceRotation});
 const targetDirections=targets.map(t=>{
  const neighbor=adj[t].find(j=>active[j]);
  if(neighbor===undefined)throw new Error('У получателя отсутствует основной маршрут.');
  return directionsBetween(t,neighbor,cols);
 });
 for(let i=0;i<targets.length;i++){
  const shape=endpointShapes.targets[i],rotation=endpointRotation(shape,targetDirections[i],rng);
  put(targets[i],{t:'target',endpointShape:shape,rot:rotation,sol:rotation});
 }
 const network=pruned.nodes.filter(i=>i!==source&&!targets.includes(i));
 for(const i of network){
  const neighbors=adj[i].filter(j=>active[j]),p=xy(i,cols),dirs=neighbors.map(j=>directionsBetween(i,j,cols));
  let type=dirs.length===3?'tee':dirs.length===2?(dirs[0]%2===dirs[1]%2?'straight':'corner'):'stub';
  const sol=rotationFor(type,dirs);
  put(i,{t:type,rot:sol,sol});
 }
 // Crosses replace straight solution tiles and receive a separate perpendicular wire pair.
 const crossCandidates=shuffle(network.filter(i=>tiles[i].t==='straight'),rng),crossHelpers=new Set();
 let crosses=0;
 for(const i of crossCandidates){
  if(crosses>=s.crossCount)break;
  const p=xy(i,cols),horizontal=tiles[i].sol%2===0,perp=horizontal?[DIR.N,DIR.S]:[DIR.W,DIR.E];
  const helpers=perp.map(d=>index(p.x+DX[d],p.y+DY[d],cols));
  if(helpers.some((h,j)=>p.x+DX[perp[j]]<0||p.y+DY[perp[j]]<0||p.x+DX[perp[j]]>=cols||p.y+DY[perp[j]]>=rows||active[h]||crossHelpers.has(h)))continue;
  put(i,{t:'cross',rot:0,sol:0});
  for(let j=0;j<2;j++){const h=helpers[j],toward=(perp[j]+2)%4;put(h,{t:'stub',rot:toward,sol:toward});crossHelpers.add(h);}
  crosses++;
 }
 if(crosses!==s.crossCount)throw new Error('Не хватает прямых участков и свободных соседних клеток для заданного количества крестовин.');
 // Choose exact empty and wall cells outside the solution and crossing motif.
 const reserved=new Set(pruned.nodes);for(const h of crossHelpers)reserved.add(h);
 const free=shuffle(Array.from({length:n},(_,i)=>i).filter(i=>!reserved.has(i)),rng);
 if(free.length<s.emptyCount+s.wallCount)throw new Error('Для заданного количества пустых клеток и стен не осталось свободных клеток.');
 const emptySet=new Set(free.slice(0,s.emptyCount)),wallSet=new Set(free.slice(s.emptyCount,s.emptyCount+s.wallCount));
 for(const i of emptySet)put(i,{t:'empty'});
 for(const i of wallSet)put(i,{t:'obstacle'});
 // Fill all remaining unused cells with harmless north-facing stubs. This avoids hidden/unplanned empty cells.
 for(let i=0;i<n;i++)if(!reserved.has(i)&&!emptySet.has(i)&&!wallSet.has(i)){const rot=Math.floor(rng()*4);put(i,{t:'stub',rot,sol:rot});}
 const pathTo=(goal)=>{
  const parent=new Int32Array(n);parent.fill(-2);parent[source]=-1;const q=[source];
  for(let h=0;h<q.length;h++){const v=q[h];if(v===goal){const path=[];let a=v;while(a!==-1){path.push(xy(a,cols));a=parent[a];}return path.reverse();}
   for(const nb of adj[v])if(active[nb]&&parent[nb]===-2){parent[nb]=v;q.push(nb);}
  }return [];
 };
 const solutionPaths=targets.map(pathTo);
 const mainNodes=new Set(pruned.nodes),rotatable=pruned.nodes.filter(i=>['straight','corner','tee'].includes(tiles[i].t));
 const scrambleCount=Math.max(1,Math.round(rotatable.length*s.scramblePercent/100));
 for(const i of shuffle(rotatable,rng).slice(0,Math.min(scrambleCount,rotatable.length)))tiles[i].rot=wrongRotation(tiles[i].t,tiles[i].sol,rng);
 const level={id:s.levelId||0,cols,rows,seed:seed>>>0,tiles,design:{
  source:xy(source,cols),targets:targets.map(t=>xy(t,cols)),solutionPaths,
  falseBranches:branches.map(b=>({path:b.path.map(i=>xy(i,cols)),length:b.path.length-1})),
  turns:solutionPaths.reduce((sum,path)=>sum+path.slice(2).reduce((n,p,j)=>{const a=path[j],b=path[j+1];return n+((p.x-b.x)!==(b.x-a.x)|| (p.y-b.y)!==(b.y-a.y)?1:0);},0),0),
  teeCount:s.teeCount,crossCount:crosses,emptyCount:emptySet.size,wallCount:wallSet.size,
  endpointShapes:{source:endpointShapes.source,targets:endpointShapes.targets.slice()},
  sourceSide:sideOf(xy(source,cols),cols,rows),targetSides:targets.map(t=>sideOf(xy(t,cols),cols,rows))
 }};
 return {level,settings:s,rotatableCount:rotatable.length,scrambledCount:Math.min(scrambleCount,rotatable.length)};
}
function validate(level,settings,meta){
 const s=normalizeSettings(settings),solved={...level,tiles:level.tiles.map(t=>({...t,rot:Number.isInteger(t.sol)?t.sol:t.rot}))};
 const sim=window.NL_CORE_SIM.simulate(solved),start=window.NL_CORE_SIM.simulate(level);
 const count=t=>level.tiles.filter(x=>x.t===t).length;
 const empty=count('empty'),walls=count('obstacle'),tees=count('tee'),crosses=count('cross');
 const branches=level.design.falseBranches||[],path=level.design.solutionPaths||[];
 const turns=level.design.turns||0;
 const errors=[];
 if(!sim.won)errors.push('Решение не доставляет сигнал всем получателям.');
 if(start.won)errors.push('Стартовая раскладка уже решена.');
 if(empty!==s.emptyCount)errors.push('Количество пустых клеток не совпадает с настройкой.');
 if(walls!==s.wallCount)errors.push('Количество стен не совпадает с настройкой.');
 if(tees!==s.teeCount)errors.push('Количество тройников не совпадает с настройкой.');
 if(crosses!==s.crossCount)errors.push('Количество крестовин не совпадает с настройкой.');
 if(level.tiles.filter(t=>t.t==='target').length!==s.targetCount)errors.push('Количество получателей не совпадает с настройкой.');
 const endpointShapes=resolveEndpointShapes(s);
 if(level.design.endpointShapes?.source!==endpointShapes.source||JSON.stringify(level.design.endpointShapes?.targets)!==JSON.stringify(endpointShapes.targets))errors.push('Формы подключения источника или получателей не совпадают с настройками.');
 if(turns<1)errors.push('Решающий путь слишком прямой.');
 if(branches.length!==s.falseBranchCount||branches.some(b=>b.length<s.falseBranchLength))errors.push('Ложные ветки не соответствуют настройке или короче минимальной длины.');
 if(level.tiles.some(t=>!TYPES.includes(t.t)&&!['source','target','empty','obstacle'].includes(t.t)))errors.push('Обнаружен неизвестный тип клетки.');
 return {ok:errors.length===0,errors,solved:sim.won,startSolved:start.won,empty,walls,tees,crosses,targets:count('target'),turns,branchLengths:branches.map(b=>b.length),scrambled:meta?.scrambledCount||0,rotatable:meta?.rotatableCount||0};
}
function generate(settings,seedOverride){
 const s=normalizeSettings(settings),seed=seedOverride===undefined?s.seed:seedOverride;
 const root=hashSeed(String(seed)+'|NEON_LINK_SIMPLE_GENERATOR_v1');
 let lastError=null;
 for(let attempt=0;attempt<100;attempt++){
  const candidateSeed=(root+Math.imul(attempt+1,0x9E3779B9))>>>0;
  try{
   const candidate=makeOne(s,candidateSeed),report=validate(candidate.level,s,candidate);
   if(report.ok){candidate.level.report=report;return candidate.level;}
   lastError=new Error(report.errors.join(' '));
  }catch(e){lastError=e;}
 }
 throw new Error('Не удалось получить валидный уровень за 100 попыток. '+(lastError?lastError.message:''));
}
function generateBatch(settings,seedOverride,count=4){
 const s=normalizeSettings(settings),seed=seedOverride===undefined?s.seed:seedOverride;
 if(!Number.isInteger(count)||count<1||count>6)throw new Error('Количество вариантов должно быть от 1 до 6.');
 const variants=[];
 for(let i=0;i<count;i++){
  const variantSeed=hashSeed(String(seed)+'|variant|'+i);
  variants.push(generate(s,variantSeed));
 }
 return {seed:String(seed),settings:s,variants};
}
window.NL_GENERATOR_CORE={normalizeSettings,generate,generateBatch,validate,hashSeed};
})();
(() => {
'use strict';

const PROFILES = {
  11: {
    levelId:11, label:'Первый графовый уровень', goal:'Освоиться с двумя получателями и одной короткой ложной веткой.',
    targetMin:20, targetMax:38,
    settings:{cols:5,rows:4,targetCount:2,sourceSide:'random',targetSides:['right','bottom'],emptyCount:2,wallCount:0,falseBranchCount:1,falseBranchLength:3,cycleCount:0,falseCrossingCount:0,scramblePercent:30}
  },
  12: {
    levelId:12, label:'Первый цикл', goal:'Научиться отличать тупиковую ложную ветку от единственного решения.',
    targetMin:32, targetMax:46,
    settings:{cols:5,rows:4,targetCount:2,sourceSide:'random',targetSides:['right','bottom'],emptyCount:2,wallCount:1,falseBranchCount:1,falseBranchLength:3,cycleCount:0,falseCrossingCount:0,scramblePercent:38}
  },
  13: {
    levelId:13, label:'Переплетение дорог', goal:'Добавить визуальное пересечение без электрического соединения.',
    targetMin:42, targetMax:58,
    settings:{cols:6,rows:5,targetCount:2,sourceSide:'random',targetSides:['right','bottom'],emptyCount:3,wallCount:1,falseBranchCount:1,falseBranchLength:3,cycleCount:0,falseCrossingCount:0,scramblePercent:43}
  },
  14: {
    levelId:14, label:'Несколько решений на поле', goal:'Увеличить длину и количество тупиковых ложных веток.',
    targetMin:55, targetMax:66,
    settings:{cols:7,rows:6,targetCount:2,sourceSide:'random',targetSides:['right','bottom'],emptyCount:4,wallCount:1,falseBranchCount:2,falseBranchLength:3,cycleCount:0,falseCrossingCount:0,scramblePercent:48}
  },
  15: {
    levelId:15, label:'Финал пятёрки', goal:'Усложнить схему вторым независимым пересечением и большим полем.',
    targetMin:68, targetMax:80,
    settings:{cols:8,rows:6,targetCount:2,sourceSide:'random',targetSides:['right','bottom'],emptyCount:5,wallCount:2,falseBranchCount:2,falseBranchLength:3,cycleCount:0,falseCrossingCount:0,scramblePercent:52}
  },
  16:{levelId:16,label:'Первый портал',goal:'Освоить одну пару порталов как замену обхода стены.',targetMin:30,targetMax:45,settings:{cols:7,rows:5,targetCount:2,sourceSide:'random',emptyCount:2,wallCount:1,falseBranchCount:0,falseBranchLength:3,cycleCount:0,falseCrossingCount:0,portalsEnabled:true,portalPairCount:1,falsePortalEnabled:false,scramblePercent:38}},
  17:{levelId:17,label:'Ложный выход',goal:'Одна пара порталов и ложная ветка.',targetMin:40,targetMax:55,settings:{cols:8,rows:6,targetCount:2,sourceSide:'random',emptyCount:3,wallCount:1,falseBranchCount:1,falseBranchLength:3,cycleCount:0,falseCrossingCount:0,portalsEnabled:true,portalPairCount:1,falsePortalEnabled:true,scramblePercent:44}},
  18:{levelId:18,label:'Портальная практика',goal:'Одна обязательная пара и дополнительная ложная ветка.',targetMin:50,targetMax:65,settings:{cols:8,rows:6,targetCount:2,sourceSide:'random',emptyCount:3,wallCount:1,falseBranchCount:1,falseBranchLength:3,cycleCount:0,falseCrossingCount:0,portalsEnabled:true,portalPairCount:1,falsePortalEnabled:true,scramblePercent:49}},
  19:{levelId:19,label:'Два цвета',goal:'Две пары порталов и два получателя.',targetMin:52,targetMax:64,settings:{cols:9,rows:7,targetCount:2,sourceSide:'random',emptyCount:4,wallCount:1,falseBranchCount:2,falseBranchLength:3,cycleCount:0,falseCrossingCount:0,portalsEnabled:true,portalPairCount:2,falsePortalEnabled:true,scramblePercent:54}},
  20:{levelId:20,label:'Портальный мини-босс',goal:'Две пары порталов, получатели и крестовины.',targetMin:62,targetMax:78,settings:{cols:10,rows:7,targetCount:2,sourceSide:'random',emptyCount:4,wallCount:2,falseBranchCount:2,falseBranchLength:3,cycleCount:0,falseCrossingCount:0,portalsEnabled:true,portalPairCount:2,falsePortalEnabled:true,scramblePercent:60}}
};

const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const round=v=>Math.round(v*10)/10;
const coord=p=>p.x+','+p.y;

function getProfile(levelId){
  const p=PROFILES[Number(levelId)];
  if(!p)throw new Error('Профиль V2 доступен только для уровней 11–20.');
  return JSON.parse(JSON.stringify(p));
}

function routeTopology(level, solved){
  const tiles=level.tiles||[],source=tiles.find(t=>t.t==='source'),targets=tiles.filter(t=>t.t==='target');
  const empty={targetDistances:[],sharedEdges:0,independentRoutes:0,branchDepth:0,targetSpacing:0,cycleCount:0,pathCounts:[],requiredTiles:0,nonEssentialTiles:0,targetsIndependent:false,tree:false};
  if(!source||!targets.length)return empty;
  const tileMap=new Map(tiles.map(t=>[t.x+','+t.y,t]));
  const key=(x,y,otherX,otherY)=>{
    const tile=tileMap.get(x+','+y);
    if(tile?.t==='cross'){
      const axis=(x===otherX)?'V':'H';
      return x+','+y+':'+axis;
    }
    return x+','+y;
  },graph=new Map();
  const add=(a,b)=>{if(!graph.has(a))graph.set(a,new Set());if(!graph.has(b))graph.set(b,new Set());graph.get(a).add(b);graph.get(b).add(a);};
  for(const e of solved.edges||[])add(key(e.ax,e.ay,e.bx,e.by),key(e.bx,e.by,e.ax,e.ay));
  for(const tr of solved.traces||[])if(tr.x===source.x&&tr.y===source.y&&Number.isInteger(tr.to)&&tr.to>=0){const dx=[0,1,0,-1][tr.to],dy=[-1,0,1,0][tr.to];add(key(source.x,source.y,source.x+dx,source.y+dy),key(source.x+dx,source.y+dy,source.x,source.y));}
  const start=key(source.x,source.y),goals=targets.map(t=>key(t.x,t.y));
  const component=new Set([start]),q=[start];for(let h=0;h<q.length;h++)for(const n of graph.get(q[h])||[])if(!component.has(n)){component.add(n);q.push(n);}
  let edgeTwice=0;for(const v of component)edgeTwice+=(graph.get(v)||new Set()).size;
  const cycleCount=Math.max(0,Math.round(edgeTwice/2)-component.size+1),tree=cycleCount===0;
  function countPaths(goal,blocked=null){
    const memo=new Map(),visiting=new Set();
    function walk(v){if(v===goal)return 1;if(blocked&&blocked.has(v))return 0;if(visiting.has(v))return 3;if(memo.has(v))return memo.get(v);visiting.add(v);let total=0;for(const n of graph.get(v)||[])if(component.has(n)&&n!==blocked?.parent)total=Math.min(3,total+walk(n));visiting.delete(v);memo.set(v,total);return total;}
    // Count simple paths exactly up to 3; avoid revisiting vertices on each path.
    let count=0;function dfs(v,seen){if(count>=3)return;if(v===goal){count++;return;}for(const n of graph.get(v)||[])if(component.has(n)&&!seen.has(n)){seen.add(n);dfs(n,seen);seen.delete(n);}}
    dfs(start,new Set([start]));return count;
  }
  function shortest(goal){const parent=new Map([[start,null]]),queue=[start];for(let h=0;h<queue.length&&!parent.has(goal);h++)for(const n of graph.get(queue[h])||[])if(!parent.has(n)){parent.set(n,queue[h]);queue.push(n);}if(!parent.has(goal))return[];const p=[];for(let v=goal;v!==null;v=parent.get(v))p.push(v);return p.reverse();}
  const paths=goals.map(shortest),pathCounts=goals.map(countPaths),distances=paths.map(p=>Math.max(0,p.length-1));
  const routeNodes=new Set(paths.flat()),positions=targets.map(t=>({x:t.x,y:t.y}));
  let spacing=0;for(let i=0;i<positions.length;i++)for(let j=i+1;j<positions.length;j++)spacing=Math.max(spacing,Math.abs(positions[i].x-positions[j].x)+Math.abs(positions[i].y-positions[j].y));
  let shared=0;if(paths.length>1){const first=new Set(paths[0].slice(1).map((v,i)=>[v,paths[0][i]].sort().join('|')));for(const e of first)if(paths.slice(1).every(p=>new Set(p.slice(1).map((v,i)=>[v,p[i]].sort().join('|'))).has(e)))shared++;}
  const common=paths.length>1?paths[0].filter(v=>paths.slice(1).every(p=>p.includes(v))):[];
  const branchDepth=Math.max(0,common.length-1);
  const targetsIndependent=targets.length===2&&paths.every(p=>p.length>0)&&!paths[0].includes(goals[1])&&!paths[1].includes(goals[0])&&common.length>=2&&common.length<Math.min(paths[0].length,paths[1].length);
  let nonEssential=0;for(const v of routeNodes){if(v===start)continue;const blocked=new Set([v]);const seen=new Set([start]),queue=[start];for(let h=0;h<queue.length;h++)for(const n of graph.get(queue[h])||[])if(!blocked.has(n)&&!seen.has(n)){seen.add(n);queue.push(n);}if(goals.some(g=>!seen.has(g)))continue;nonEssential++;}
  return {targetDistances:distances,sharedEdges:shared,independentRoutes:targets.length===2&&targetsIndependent?2:1,branchDepth,targetSpacing:spacing,cycleCount,pathCounts,requiredTiles:routeNodes.size-nonEssential,nonEssentialTiles:nonEssential,targetsIndependent,tree};
}
function clockwiseTurns(tile){
  if(!Number.isInteger(tile.rot)||!Number.isInteger(tile.sol))return 0;
  const period=tile.t==='straight'?2:tile.t==='cross'?1:4;
  return ((tile.sol-tile.rot)%period+period)%period;
}
function analyze(level){
  if(!level||!Array.isArray(level.tiles))throw new Error('Для оценки нужен корректный уровень с массивом tiles.');
  const sim=window.NL_CORE_SIM;
  if(!sim||typeof sim.simulate!=='function')throw new Error('Не подключён инструментальный симулятор.');
  const solvedLevel={...level,tiles:level.tiles.map(t=>({...t,rot:Number.isInteger(t.sol)?t.sol:t.rot}))};
  const solved=sim.simulate(solvedLevel);
  const start=sim.simulate(level);
  const d=level.design||{};
  const targets=level.tiles.filter(t=>t.t==='target').length;
  const rotatable=level.tiles.filter(t=>['straight','corner','tee'].includes(t.t));
  const scrambled=rotatable.filter(t=>Number.isInteger(t.sol)&&Number.isInteger(t.rot)&&t.rot!==t.sol).length;
  const routeCoords=new Set((solved.traces||[]).map(t=>coord(t)));
  const branchPaths=Array.isArray(d.falseBranches)?d.falseBranches:[];
  const branchLengthTotal=branchPaths.reduce((n,b)=>n+(Number(b.length)||0),0);
  const branchLeaves=new Set(branchPaths.filter(b=>Array.isArray(b.path)&&b.path.length).map(b=>coord(b.path[0])));
  const crossingCells=new Set((d.falseCrossings||[]).flatMap(x=>(x.cells||[]).map(coord)));
  const decorativeStubs=level.tiles.filter(t=>t.t==='stub'&&!branchLeaves.has(coord(t))&&!crossingCells.has(coord(t))).length;
  const routeLength=Number(solved.maxDistance)||0;
  const topology=routeTopology(level,solved);
  const turns=rotatable.reduce((n,t)=>n+clockwiseTurns(t),0);
  const tilesNeedingTurns=rotatable.filter(t=>clockwiseTurns(t)>0).length;
  const cycles=topology.cycleCount;
  const crossingCheck=sim.validateCrossings?sim.validateCrossings(level,solved):{valid:!(level.tiles||[]).some(t=>t.t==='cross'),crossings:[],errors:[]};
  const realCrossings=crossingCheck.crossings.filter(x=>x.activeAxes.length===2).length;
  const invalidCrossings=crossingCheck.errors.length;
  const crossings=realCrossings;
  const tees=Number(d.teeCount??level.tiles.filter(t=>t.t==='tee').length)||0;
  const crosses=Number(d.crossCount??level.tiles.filter(t=>t.t==='cross').length)||0;
  const walls=level.tiles.filter(t=>t.t==='obstacle').length;
  const area=(Number(level.cols)||0)*(Number(level.rows)||0);

  const components={
    route:clamp(routeLength/Math.max(1,(Number(level.cols)||1)+(Number(level.rows)||1))*12,0,15),
    rotations:clamp(scrambled/Math.max(1,rotatable.length)*20,0,20),
    cycles:clamp(cycles*4,0,15),
    falseBranches:clamp(branchPaths.length*2+branchLengthTotal*.8,0,12),
    crossings:clamp(crossings*5,0,12),
    junctions:clamp(tees*1.1+crosses*.6,0,10),
    obstacles:clamp(walls*1.5,0,4),
    recipients:targets>1?4:0,
    targetSeparation:clamp((topology.targetSpacing-2)*.2,0,1.5),
    routeIndependence:topology.independentRoutes>1?1:0,
    portals:clamp((d.portalPairCount||0)*1.2+(d.falsePortalEnabled?1.2:0),0,4),
    sharedRoute:clamp(topology.sharedEdges*.1,0,1),
    requiredTurns:clamp(turns*.1,0,3),
    board:clamp((area-20)*.25,0,4)
  };
  const rawScore=Object.values(components).reduce((a,b)=>a+b,0);
  const score=Math.round(clamp(rawScore,0,100));
  const profile=PROFILES[Number(level.id)]||null;
  const warnings=[];
  if(!solved.won)warnings.push('Решение не подтверждено симулятором.');
  if(invalidCrossings)warnings.push('Крестовина без двух работающих осей: '+invalidCrossings+'.');
  if(cycles!==0)warnings.push('В активной сети обнаружены циклы: '+cycles+'.');
  if(topology.pathCounts.some(n=>n!==1))warnings.push('Для каждого получателя должен существовать ровно один простой путь от Wi-Fi.');
  if(targets>1&&!topology.targetsIndependent)warnings.push('Получатели не образуют две независимые ветки.');
  if(topology.nonEssentialTiles>0)warnings.push('Есть необязательные плитки на решающих маршрутах: '+topology.nonEssentialTiles+'.');
  if(start.won)warnings.push('Стартовая раскладка уже решена.');
  if(decorativeStubs>0)warnings.push('Есть неиспользуемые одиночные проводные фрагменты: '+decorativeStubs+'.');
  if(cycles>=3)warnings.push('Много циклов: проверь, не появились ли слишком лёгкие обходы.');
  if(routeLength<4)warnings.push('Основной маршрут может оказаться слишком коротким.');
  if(scrambled<2)warnings.push('На поле мало реально перемешанных плиток.');
  let fit='нет профиля';
  if(profile){
    if(score<profile.targetMin)fit='ниже цели';
    else if(score>profile.targetMax)fit='выше цели';
    else fit='в целевом диапазоне';
  }
  return {
    score,fit,profileRange:profile?{min:profile.targetMin,max:profile.targetMax}:null,
    solved:!!solved.won,startSolved:!!start.won,validTopology:solved.won&&invalidCrossings===0&&topology.tree&&topology.pathCounts.every(n=>n===1)&&(targets<=1||topology.targetsIndependent)&&topology.nonEssentialTiles===0,
    metrics:{routeLength:round(routeLength),routeTiles:routeCoords.size,rotatableTiles:rotatable.length,scrambledTiles:scrambled,requiredQuarterTurns:turns,tilesNeedingTurns,targetDistances:topology.targetDistances,sharedRouteEdges:topology.sharedEdges,independentRoutes:topology.independentRoutes,cycleCount:topology.cycleCount,pathCounts:topology.pathCounts,targetsIndependent:topology.targetsIndependent,requiredTiles:topology.requiredTiles,nonEssentialTiles:topology.nonEssentialTiles,branchDepth:topology.branchDepth,targetSpacing:topology.targetSpacing,cycles,falseBranches:branchPaths.length,falseBranchLengthTotal:branchLengthTotal,falseCrossings:Number((d.falseCrossings||[]).length),realCrossings,invalidCrossings,portalPairs:Number(d.portalPairCount)||0,falsePortalEnabled:!!d.falsePortalEnabled,tees,crosses,recipients:targets,walls,decorativeStubs,boardArea:area},
    components:Object.fromEntries(Object.entries(components).map(([k,v])=>[k,round(v)])),
    warnings
  };
}

function rankVariants(variants,levelId){
  const p=getProfile(levelId),mid=(p.targetMin+p.targetMax)/2;
  return variants.map((level,index)=>({level,index,analysis:analyze(level)}))
    .sort((a,b)=>Math.abs(a.analysis.score-mid)-Math.abs(b.analysis.score-mid));
}

window.NL_GENERATOR_V2_SCORING={getProfile,analyze,rankVariants,profileIds:Object.keys(PROFILES).map(Number)};
})();
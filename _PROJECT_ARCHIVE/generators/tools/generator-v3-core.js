(() => {
'use strict';
const clone=v=>JSON.parse(JSON.stringify(v));
const coord=(x,y)=>x+','+y;
const overlay=t=>{const o=t.over||t.overlay;return typeof o==='string'?o:o&&o.type;};
function signalRoute(level,simResult){
 const map=new Map((level.tiles||[]).map(t=>[coord(t.x,t.y),t]));
 const edges=(simResult.edges||[]).slice(),adj=new Map();
 // Simulator edges begin at the first wire and omit the source-to-first-wire segment.
 // Reconstruct that initial segment from the source trace so mechanic placement sees the full route.
 const source=(level.tiles||[]).find(t=>t.t==='source');
 if(source)for(const tr of simResult.traces||[])if(tr.x===source.x&&tr.y===source.y&&tr.to>=0){
  const dx=[0,1,0,-1][tr.to],dy=[-1,0,1,0][tr.to];
  edges.push({ax:source.x,ay:source.y,bx:source.x+dx,by:source.y+dy});
 }
 for(const e of edges){
  const a=coord(e.ax,e.ay),b=coord(e.bx,e.by);
  if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);
  adj.get(a).push(b);adj.get(b).push(a);
 }
 if(!source)return [];
 const start=coord(source.x,source.y),queue=[[start]],seen=new Set([start]),paths=[];
 while(queue.length){
  const path=queue.shift(),at=path[path.length-1],tile=map.get(at);
  if(tile&&tile.t==='target'){paths.push(path);continue;}
  for(const next of adj.get(at)||[])if(!seen.has(next)){seen.add(next);queue.push(path.concat(next));}
 }
 return paths;
}
function rotateSolved(level){const out=clone(level);out.tiles=out.tiles.map(t=>({...t,rot:Number.isInteger(t.sol)?t.sol:t.rot}));return out;}
function validateSettings(settings){
 const s={levelId:1,cols:6,rows:4,targetCount:1,sourceSide:'random',targetSides:null,emptyMode:'auto',emptyCount:null,emptyMin:null,emptyMax:null,wallCount:0,falseBranchCount:0,falseBranchLength:3,scramblePercent:55,seed:'NEON-V3',...settings};
 for(const k of ['levelId','cols','rows','targetCount','wallCount','falseBranchCount','falseBranchLength'])if(!Number.isInteger(s[k])||s[k]<0)throw Error(k+' должен быть целым неотрицательным числом.');
 if(!['auto','range','exact'].includes(s.emptyMode))throw Error('emptyMode должен быть auto, range или exact.');
 if(s.emptyMode==='exact'&&(!Number.isInteger(s.emptyCount)||s.emptyCount<0))throw Error('В режиме exact укажи целое неотрицательное emptyCount.');
 if(s.emptyMode==='range'&&(!Number.isInteger(s.emptyMin)||!Number.isInteger(s.emptyMax)||s.emptyMin<0||s.emptyMax<s.emptyMin))throw Error('В режиме range укажи корректные emptyMin и emptyMax.');
 if(s.levelId<1)throw Error('Номер уровня должен быть положительным.');
 if(s.cols<4||s.cols>10||s.rows<3||s.rows>8)throw Error('Размер поля должен быть от 4×3 до 10×8.');
 if(![1,2].includes(s.targetCount))throw Error('Поддерживается один или два получателя.');
 if(s.targetSides!==null&&(!Array.isArray(s.targetSides)||s.targetSides.length!==s.targetCount||s.targetSides.some(x=>!['top','right','bottom','left'].includes(x))))throw Error('targetSides должен содержать сторону для каждого получателя: top, right, bottom или left.');
 if(!Number.isFinite(s.scramblePercent)||s.scramblePercent<1||s.scramblePercent>100)throw Error('scramblePercent должен быть от 1 до 100.');
 const profile=s.levelId<=50?window.NL_GENERATOR_V3_CAMPAIGN.getProfile(s.levelId):window.NL_GENERATOR_V3_CAMPAIGN.getEndlessProfile(s.levelId);
 const allowed=profile.availableMechanics;
 if(s.mechanics&&s.mechanics.some(m=>!allowed.includes(m)))throw Error('В настройках запрошена механика, которая ещё не открыта на этом уровне.');
 return {...s,profile,allowedMechanics:allowed};
}


function seededLayoutVariant(seed){
 let h=2166136261;for(const ch of String(seed??'')){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}
 return 1+((h>>>0)%3);
}
function transformChoiceLayout(level,variant){
 const cols=level.cols,rows=level.rows;
 const point=p=>variant===1?{x:cols-1-p.x,y:p.y}:variant===2?{x:p.x,y:rows-1-p.y}:{x:cols-1-p.x,y:rows-1-p.y};
 const maps=[[0,1,2,3],[0,3,2,1],[2,1,0,3],[2,3,0,1]];
 const direction=d=>Number.isInteger(d)?maps[variant][d]:d;
 level.tiles=level.tiles.map(t=>{const p=point(t),o={...t,x:p.x,y:p.y};if(Number.isInteger(t.rot))o.rot=direction(t.rot);if(Number.isInteger(t.sol))o.sol=direction(t.sol);return o;});
 const walk=v=>{if(Array.isArray(v)){v.forEach(walk);return;}if(!v||typeof v!=='object')return;if(Number.isInteger(v.x)&&Number.isInteger(v.y)){const p=point(v);v.x=p.x;v.y=p.y;}for(const [k,x] of Object.entries(v))if(k!=='x'&&k!=='y')walk(x);};
 walk(level.design);walk(level.report);level.design.layoutVariant=variant;level.report.layoutVariant=variant;return level;
}
function buildKeyHackerChoice(level,options={}){
 const out=clone(level),cols=out.cols,rows=out.rows,id=Number(out.id||out.levelId||1),secondPair=!!options.secondPair;
 if(cols<8||rows<5)throw Error('Поле слишком мало для конструкции Key/Hacker Choice.');
 const tiles=Array.from({length:cols*rows},(_,i)=>({x:i%cols,y:Math.floor(i/cols),t:'empty'})),map=new Map(tiles.map(t=>[coord(t.x,t.y),t]));
 const put=(x,y,o)=>Object.assign(map.get(coord(x,y)),o),base={straight:[1,3],corner:[0,1],tee:[0,1,3],stub:[0]};
 const rotateFor=(type,dirs)=>{for(let rot=0;rot<4;rot++){const openings=base[type].map(d=>(d+rot)%4);if(openings.length===dirs.length&&dirs.every(d=>openings.includes(d)))return rot;}throw Error('Не удалось ориентировать '+type+'.');};
 const edges=new Map(),add=(a,b)=>{const k=coord(a.x,a.y);if(!edges.has(k))edges.set(k,[]);edges.get(k).push(b);},connect=(a,b)=>{add(a,b);add(b,a);},p=(x,y)=>({x,y:rows-1-y});const direction=(from,to)=>to.x>from.x?1:to.x<from.x?3:to.y>from.y?2:0;
 const source=p(0,3),teeA=p(1,3),teeB=p(3,2),key1=p(3,1),teeKey=p(4,1),choice=p(6,2),hacker1=p(7,2);
 const hacker2=secondPair?(cols>=9?p(8,2):p(7,4)):null;
 const targetMain=secondPair?(cols>=9?p(8,3):p(7,5)):(cols>=9?p(cols-1,2):p(7,3));
 const targetSide=rows>=6?p(1,5):p(1,4),lockedCell=p(1,4);
 const main=[source,teeA,p(2,3),p(2,2),teeB,key1,teeKey,p(5,1),p(5,0),p(6,0),p(7,0),p(7,1),p(6,1),choice,hacker1];
 if(secondPair){if(cols>=9)main.push(hacker2,targetMain);else main.push(p(7,3),hacker2,targetMain);}else main.push(targetMain);
 for(let i=1;i<main.length;i++)connect(main[i-1],main[i]);
 connect(teeA,rows>=6?lockedCell:targetSide);if(rows>=6)connect(lockedCell,targetSide);
 const decoy=[teeB,p(3,3),p(4,3),p(5,3),p(6,3),choice];for(let i=1;i<decoy.length;i++)connect(decoy[i-1],decoy[i]);
 const branchA=[teeKey,p(4,0),p(3,0),p(2,0)];for(let i=1;i<branchA.length;i++)connect(branchA[i-1],branchA[i]);
 const falseBranchCount=Number.isInteger(options.falseBranchCount)?options.falseBranchCount:2;
 const branchB=[p(6,3),p(6,4),p(5,4),p(4,4)];if(falseBranchCount>=2)for(let i=1;i<branchB.length;i++)connect(branchB[i-1],branchB[i]);
 for(const [k,neighbors] of edges){const [x,y]=k.split(',').map(Number),tile=map.get(k),dirs=neighbors.map(n=>n.x>x?1:n.x<x?3:n.y>y?2:0),type=dirs.length===3?'tee':dirs.length===2?(dirs[0]%2===dirs[1]%2?'straight':'corner'):'stub';tile.t=type;tile.sol=rotateFor(type,dirs);tile.rot=tile.sol;}
 put(source.x,source.y,{t:'source',endpointShape:'single',sol:direction(source,teeA),rot:direction(source,teeA)});
 const sideApproach=rows>=6?lockedCell:teeA,mainApproach=main[main.length-2],sidePort=direction(targetSide,sideApproach),mainPort=direction(targetMain,mainApproach);
 put(targetSide.x,targetSide.y,{t:'target',endpointShape:'single',sol:sidePort,rot:sidePort});
 put(targetMain.x,targetMain.y,{t:'target',endpointShape:'single',sol:mainPort,rot:mainPort});
 Object.assign(map.get(coord(key1.x,key1.y)),window.NL_GENERATOR_V3_MECHANICS.applyOverlay(map.get(coord(key1.x,key1.y)),'key',{keyId:1}));
 Object.assign(map.get(coord(hacker1.x,hacker1.y)),window.NL_GENERATOR_V3_MECHANICS.applyOverlay(map.get(coord(hacker1.x,hacker1.y)),'hacker',{keyId:1}));
 if(secondPair){Object.assign(map.get(coord(teeB.x,teeB.y)),window.NL_GENERATOR_V3_MECHANICS.applyOverlay(map.get(coord(teeB.x,teeB.y)),'key',{keyId:2}));Object.assign(map.get(coord(hacker2.x,hacker2.y)),window.NL_GENERATOR_V3_MECHANICS.applyOverlay(map.get(coord(hacker2.x,hacker2.y)),'hacker',{keyId:2}));}
 if(options.virus){const virusPoint=p(2,3),antivirusPoint=p(2,2),virusTile=map.get(coord(virusPoint.x,virusPoint.y)),antivirusTile=map.get(coord(antivirusPoint.x,antivirusPoint.y));Object.assign(virusTile,window.NL_GENERATOR_V3_MECHANICS.applyOverlay(virusTile,'virus'));Object.assign(antivirusTile,window.NL_GENERATOR_V3_MECHANICS.applyOverlay(antivirusTile,'antivirus'));}
 const e=map.get(coord(choice.x,choice.y));e.t='corner';const keyApproach=main[main.indexOf(choice)-1],decoyApproach=decoy[decoy.length-2],hackerApproach=hacker1;e.sol=rotateFor('corner',[direction(choice,keyApproach),direction(choice,hackerApproach)]);e.rot=rotateFor('corner',[direction(choice,decoyApproach),direction(choice,hackerApproach)]);
 const portalCount=options.portalPairCount||0,portalPairs=[];
 if(portalCount>1)throw Error('В топологии Key/Hacker Choice поддерживается одна пара порталов; две пары конфликтуют с обманкой и тупиковыми ветками.');
 if(portalCount>=1){const pa=p(4,0),pb=p(2,0),clear=p(3,0),stub=p(1,0);Object.assign(map.get(coord(pa.x,pa.y)),{t:'portal',portalId:'v3-choice-false',rot:2,sol:2});Object.assign(map.get(coord(pb.x,pb.y)),{t:'portal',portalId:'v3-choice-false',rot:3,sol:3});map.get(coord(clear.x,clear.y)).t='empty';Object.assign(map.get(coord(stub.x,stub.y)),{t:'stub',sol:1,rot:1});portalPairs.push({id:'v3-choice-false',a:pa,b:pb,role:'key-zone-false-branch'});}

 if(options.locked){const lockedPoint=p(5,0),t=map.get(coord(lockedPoint.x,lockedPoint.y));if(!t||!['straight','corner','tee'].includes(t.t))throw Error('Не найдена обычная проводная плитка для Locked.');t.locked=true;t.rot=t.sol;}
 let hash=[...String(out.seed||out.id||'')].reduce((h,ch)=>(Math.imul(h,31)+ch.charCodeAt(0))>>>0,0);
 const free=tiles.filter(t=>t.t==='empty');for(let i=free.length-1;i>0;i--){hash=(Math.imul(hash,1664525)+1013904223)>>>0;const j=hash%(i+1);[free[i],free[j]]=[free[j],free[i]];}
 for(let i=0;i<Math.min(options.wallCount||0,free.length);i++)free[i].t='obstacle';
 const rotatable=tiles.filter(t=>['straight','corner','tee'].includes(t.t)&&!t.locked&&coord(t.x,t.y)!==coord(choice.x,choice.y)),scramble=Math.max(1,Math.round(rotatable.length*(options.scramblePercent||55)/100));
 for(let i=0;i<rotatable.length;i++){hash=(Math.imul(hash,1664525)+1013904223)>>>0;if(i<scramble)rotatable[i].rot=(rotatable[i].sol+1+(hash%2))%4;}
 if(options.switchGate){
  const gatePoint=falseBranchCount>=2?p(6,4):portalCount>=1?p(5,0):p(3,0),gate=map.get(coord(gatePoint.x,gatePoint.y));if(!gate||!['straight','corner','tee'].includes(gate.t))throw Error('Не найден участок ложной ветки для Gate.');Object.assign(gate,{wire:gate.t,t:'gate',linkId:'v3-choice-gate',open:false});
  const sw=tiles.find(t=>t.t==='empty'&&Math.abs(t.x-6)+Math.abs(t.y-4)>1);if(!sw)throw Error('Не найдена клетка для Switch.');Object.assign(sw,{t:'switch',linkId:'v3-choice-gate',state:false});
 }
 out.tiles=tiles;
 const keyZoneBranch=portalCount>=2?[p(4,1),p(4,0),p(2,0),p(1,0)]:[p(4,1),p(4,0),p(3,0),p(2,0)];
 out.design={source,targets:[targetMain,targetSide],falseBranches:[
  {path:keyZoneBranch,length:3,keyZone:true},
  ...(falseBranchCount>=2?[{path:[p(6,3),p(6,4),p(5,4),p(4,4)],length:3,keyZone:false}]:[])
 ],portals:portalPairs,portalPairCount:portalPairs.length,cycles:[],cycleCount:0,physicalAlternativeCycles:1,activeCycleCount:0,geometry:'v3-key-hacker-choice-alternative-cycle'};
 const solved=rotateSolved(out);if(options.switchGate)solved.tiles=solved.tiles.map(t=>t.t==='gate'?{...t,open:true}:t);
 const good=window.NL_CORE_SIM.simulate(solved);if(!good.won)throw Error('Решённая конструкция не прошла симуляцию: '+JSON.stringify({errors:good.errors,reached:[...good.reached],dead:good.dead}));
 const wrong=clone(solved);wrong.tiles=wrong.tiles.map(t=>t.x===choice.x&&t.y===choice.y?{...t,rot:e.rot}:t);const bad=window.NL_CORE_SIM.simulate(wrong);
 const blockedHit=bad.hits.find(h=>h.x===hacker1.x&&h.y===hacker1.y);
 if(!blockedHit)throw Error('Обманка не доводит сигнал до первого Hacker.');
 if(bad.reached.has(coord(targetMain.x,targetMain.y)))throw Error('Неправильный поворот E открыл Router за Hacker.');
 if(secondPair&&(!(good.passedHackers||[]).some(h=>h.keyId===2)||!(good.collectedKeys&2)))throw Error('Вторая пара Key/Hacker не подтверждена симулятором.');
 if(secondPair&&((blockedHit.keys&1)!==0||(blockedHit.keys&2)===0))throw Error('Обманка не несёт ключ неправильного цвета к первому Hacker.');
 const keyHackerDistance=main.indexOf(hacker1)-main.indexOf(key1),manhattan=Math.abs(key1.x-hacker1.x)+Math.abs(key1.y-hacker1.y),minDistance=options.minDistance||(id<=25?5:id<=30?6:id<=40?7:8);
 const keyRouteLength=main.indexOf(hacker1)-main.indexOf(teeB),decoyLength=decoy.length,decoyAdvantage=keyRouteLength-decoyLength;
 if(keyHackerDistance<minDistance||keyHackerDistance<manhattan+4||decoyAdvantage<4)throw Error('Дистанционные проверки первой пары Key/Hacker не пройдены.');
 const eSolutions=[];for(let rot=0;rot<4;rot++){const test=clone(solved);test.tiles=test.tiles.map(t=>t.x===choice.x&&t.y===choice.y?{...t,rot}:t);if(window.NL_CORE_SIM.simulate(test).won)eSolutions.push(rot);}if(eSolutions.length>2)throw Error('У конструкции больше двух рабочих положений E.');
 const secondDistance=secondPair?main.indexOf(hacker2)-main.indexOf(teeB):0,secondManhattan=secondPair?Math.abs(teeB.x-hacker2.x)+Math.abs(teeB.y-hacker2.y):0;if(secondPair&&secondDistance<minDistance)throw Error('Дистанционные проверки второй пары Key/Hacker не пройдены.');
 const secondCheck=secondPair?{keyId:2,key:{x:teeB.x,y:teeB.y},hacker:{x:hacker2.x,y:hacker2.y},keyHackerDistance:secondDistance,manhattanDistance:secondManhattan,minimumDistance:minDistance,wrongColorOnDecoy:true,decoyCarriesKeyId:2}:null;
 out.report=out.report||{};out.report.mechanicPlacements={key:[{x:key1.x,y:key1.y}],hacker:[{x:hacker1.x,y:hacker1.y}],choiceE:[{x:choice.x,y:choice.y}]};
 if(secondPair){out.report.mechanicPlacements.keyId2=[{x:teeB.x,y:teeB.y}];out.report.mechanicPlacements.hackerId2=[{x:hacker2.x,y:hacker2.y}];}
 out.report.keyHackerChecks=[{keyId:1,minDistance,keyHackerDistance,manhattanDistance:manhattan,decoyLength,keyRouteLength,decoyAdvantage:keyRouteLength-decoyLength,wrongRotationHitsHacker:true,wrongRotationRouterBlocked:true,workingSolutions:eSolutions.length,falseBranchLength:3,activeCycle:false}];
 if(secondCheck)out.report.keyHackerChecks.push(secondCheck);
 const metricLevel=clone(out);metricLevel.tiles=metricLevel.tiles.map(t=>t.t==='gate'?{...t,open:true}:t);
 const metrics=candidateMetrics(metricLevel,{wallCount:options.wallCount||0,targetCount:2,cols,rows});metrics.mechanicDifficultyBonus=secondPair?19:13;metrics.mechanicDifficultyBonusBreakdown={decoy:8,keyZoneFalseBranches:5,secondKeyDifferentColor:secondPair?6:0};metrics.estimatedDifficulty=Math.min(100,metrics.estimatedDifficulty+metrics.mechanicDifficultyBonus);out.report.metrics=metrics;out.design.quality={difficulty:metrics.estimatedDifficulty,interactionLoad:metrics.interactionLoad,readability:metrics.readability,kind:'heuristic-not-human-judgement'};
 const layoutVariant=Number.isInteger(options.choiceLayoutVariant)?options.choiceLayoutVariant:seededLayoutVariant(out.seed||out.id||id);transformChoiceLayout(out,layoutVariant);
 const transformedSolved=rotateSolved(out);if(options.switchGate)transformedSolved.tiles=transformedSolved.tiles.map(t=>t.t==='gate'?{...t,open:true}:t);
 if(!window.NL_CORE_SIM.simulate(transformedSolved).won)throw Error('После изменения расположения роутеров решение не прошло симуляцию.');
 return out;
}

function candidateMechanicPlacement(level,mechanicOptions={}){
 const base=clone(level),sim=window.NL_CORE_SIM.simulate(rotateSolved(base));
 if(!sim.won)throw Error('Нельзя размещать механики: базовое решение не подтверждено симулятором.');
 const paths=signalRoute(base,sim);
 const allRoute=new Set(paths.flat());
 const byCoord=new Map(base.tiles.map(t=>[coord(t.x,t.y),t]));
 const occupied=new Set();
 const choose=(path,exclude=[])=>{
  const banned=new Set(exclude);
  return path.slice(1,-1).map(k=>byCoord.get(k)).filter(t=>t&&['straight','corner','tee'].includes(t.t)&&!t.locked&&!overlay(t)&&!occupied.has(coord(t.x,t.y))&&!banned.has(coord(t.x,t.y)));
 };
 const placed={};
 const opts=mechanicOptions;
 function putOverlay(type,routeIndex,position){
  const path=paths[routeIndex]||paths[0];if(!path)throw Error('Не найден маршрут для механики '+type+'.');
  const candidates=choose(path);
  if(!candidates.length)throw Error('Недостаточно свободных плиток на маршруте для '+type+'.');
  const tile=candidates[Math.max(0,Math.min(candidates.length-1,position??Math.floor(candidates.length/2)))];
  const updated=window.NL_GENERATOR_V3_MECHANICS.applyOverlay(tile,type,type==='key'||type==='hacker'?{keyId:opts.keyId||1}:{});
  Object.assign(tile,updated);occupied.add(coord(tile.x,tile.y));
  (placed[type]||(placed[type]=[])).push({x:tile.x,y:tile.y});
  return tile;
 }
 if(opts.choice&&(opts.key||opts.hacker)){
  const built=buildKeyHackerChoice(base,{keyId:opts.keyId||1,portalPairCount:opts.portalPairCount||0,wallCount:opts.wallCount||0,scramblePercent:opts.scramblePercent||55,locked:opts.locked,minDistance:opts.minDistance,secondPair:opts.secondPair,choiceLayoutVariant:opts.choiceLayoutVariant,virus:opts.virus,antivirus:opts.antivirus,switchGate:opts.switchGate,falseBranchCount:opts.falseBranchCount});
  const solved=rotateSolved(built);if(opts.switchGate)solved.tiles=solved.tiles.map(t=>t.t==='gate'?{...t,open:true}:t);
  return {level:built,solved,placements:built.report.mechanicPlacements,simulation:window.NL_CORE_SIM.simulate(solved)};
 }
 if(opts.key||opts.hacker){
  // Keep the Key/Hacker pair on one target-specific branch, not on the mandatory shared trunk.
  // This lets the other target branch receive signal without first collecting the key.
  const p=paths[0];
  if(!p||paths.length<2)throw Error('Для Key/Hacker требуется минимум два маршрута к получателям.');
  let divergence=0;
  while(divergence<p.length&&paths.every(route=>route[divergence]===p[divergence]))divergence++;
  if(divergence>=p.length-2)throw Error('У выбранного маршрута нет отдельной ветви для Key/Hacker.');
  const seedText=String(base.seed||base.id||'');
  let seedHash=0;for(let i=0;i<seedText.length;i++)seedHash=(seedHash*31+seedText.charCodeAt(i))>>>0;
  const branchCandidates=p.map((k,index)=>({index,tile:byCoord.get(k)})).filter(v=>
   v.index>=Math.max(divergence,3)&&v.index<=p.length-3&&v.tile&&
   ['straight','corner','tee'].includes(v.tile.t)&&!v.tile.locked&&!overlay(v.tile)
  );
  const keyCandidates=branchCandidates.filter(v=>branchCandidates.some(h=>h.index>=v.index+2));
  if(!keyCandidates.length)throw Error('На отдельной ветви нет места для разнесённой пары Key/Hacker.');
  const key=keyCandidates[seedHash%keyCandidates.length].tile;
  Object.assign(key,window.NL_GENERATOR_V3_MECHANICS.applyOverlay(key,'key',{keyId:opts.keyId||1}));
  occupied.add(coord(key.x,key.y));placed.key=[{x:key.x,y:key.y}];
  if(opts.hacker){
   const keyIndex=p.indexOf(coord(key.x,key.y));
   const later=branchCandidates.filter(v=>v.index>=keyIndex+2&&!occupied.has(coord(v.tile.x,v.tile.y)));
   if(!later.length)throw Error('После Key нет достаточно удалённой плитки для Hacker.');
   const h=later[Math.floor((later.length-1)*0.55)].tile;
   Object.assign(h,window.NL_GENERATOR_V3_MECHANICS.applyOverlay(h,'hacker',{keyId:opts.keyId||1}));
   occupied.add(coord(h.x,h.y));placed.hacker=[{x:h.x,y:h.y}];
  }
 }
 if(opts.virus&&opts.antivirus&&base.design&&base.design.virusChoiceRoutes){
  const v=byCoord.get(coord(base.design.virusChoiceRoutes.virus.x,base.design.virusChoiceRoutes.virus.y)),a=byCoord.get(coord(base.design.virusChoiceRoutes.antivirus.x,base.design.virusChoiceRoutes.antivirus.y));
  if(!v||!a||!['straight','corner','tee'].includes(v.t)||!['straight','corner','tee'].includes(a.t))throw Error('V3 virus choice: не найдены плитки для Virus/Antivirus.');
  Object.assign(v,window.NL_GENERATOR_V3_MECHANICS.applyOverlay(v,'virus'));occupied.add(coord(v.x,v.y));placed.virus=[{x:v.x,y:v.y}];
  Object.assign(a,window.NL_GENERATOR_V3_MECHANICS.applyOverlay(a,'antivirus'));occupied.add(coord(a.x,a.y));placed.antivirus=[{x:a.x,y:a.y}];
 }
 if((opts.virus||opts.antivirus)&&!(opts.virus&&opts.antivirus&&base.design&&base.design.virusChoiceRoutes)){
  const p=paths[0],virusCandidates=choose(p);
  if(opts.virus){
   let v=null;
   if(!opts.antivirus&&base.design&&base.design.virusBypassRoutes&&base.design.virusBypassRoutes.infected){
    const route=base.design.virusBypassRoutes.infected.map(point=>byCoord.get(coord(point.x,point.y))).filter(Boolean);
    v=route.find(t=>['straight','corner','tee'].includes(t.t)&&!overlay(t)&&!occupied.has(coord(t.x,t.y)));
   }
   // Virus-only campaign beats use a dead-end branch so the clean solved route remains possible.
   // Virus + Antivirus stays on a target route, where Antivirus can clear the signal state.
   if(!opts.antivirus&&!v){
    const branches=base.design&&base.design.falseBranches||[];
    for(const branch of branches){
     const route=(branch.path||[]).map(point=>byCoord.get(coord(point.x,point.y))).filter(Boolean);
     const candidates=route.slice(1,-1).filter(t=>['straight','corner','tee'].includes(t.t)&&!overlay(t)&&!occupied.has(coord(t.x,t.y)));
     if(candidates.length){v=candidates[0];break;}
    }
   }
   if(!v)v=virusCandidates[0];
   if(!v)throw Error('Недостаточно места для Virus.');
   Object.assign(v,window.NL_GENERATOR_V3_MECHANICS.applyOverlay(v,'virus'));occupied.add(coord(v.x,v.y));placed.virus=[{x:v.x,y:v.y}];
  }
  if(opts.antivirus){
   const candidates=choose(p);
   const a=candidates[candidates.length-1];if(!a)throw Error('Недостаточно места для Antivirus.');
   if(opts.virus&&p.indexOf(coord(a.x,a.y))<=p.indexOf(coord(placed.virus[0].x,placed.virus[0].y)))throw Error('Antivirus должен находиться после Virus на том же маршруте.');
   Object.assign(a,window.NL_GENERATOR_V3_MECHANICS.applyOverlay(a,'antivirus'));occupied.add(coord(a.x,a.y));placed.antivirus=[{x:a.x,y:a.y}];
  }
 }
 if(opts.locked){
  const candidates=paths.flatMap(p=>choose(p));
  const t=candidates.find(t=>!occupied.has(coord(t.x,t.y)));
  if(!t)throw Error('Не найдено свободной плитки для Locked.');
  Object.assign(t,window.NL_GENERATOR_V3_MECHANICS.setLocked(t,true));t.rot=t.sol;occupied.add(coord(t.x,t.y));placed.locked=[{x:t.x,y:t.y}];
 }
 if(opts.switchGate){
  const p=paths[0],gateCandidates=choose(p);
  const g=gateCandidates[gateCandidates.length-1];
  if(!g)throw Error('Не найден участок для Gate.');
  const linkId='v3-gate-1',wire=g.t,rot=g.rot,sol=g.sol;
  Object.assign(g,{t:'gate',wire,rot,sol,linkId,open:false});
  const free=(base.tiles||[]).filter(t=>t.t==='empty'&&!allRoute.has(coord(t.x,t.y)));
  const sw=free.find(t=>Math.abs(t.x-g.x)+Math.abs(t.y-g.y)>1);
  if(!sw)throw Error('Не найдена отдельная клетка для Switch, удалённая от Gate.');
  Object.assign(sw,{t:'switch',linkId,state:false});
  placed.gate=[{x:g.x,y:g.y,linkId,initialOpen:false,solutionOpen:true}];
  placed.switch=[{x:sw.x,y:sw.y,linkId,initialState:false}];
 }
 const solved=rotateSolved(base);
 if(opts.switchGate)solved.tiles=solved.tiles.map(t=>t.t==='gate'?{...t,open:true}:t);
 const result=window.NL_CORE_SIM.simulate(solved);
 if(!result.won)throw Error('После размещения механик решение не прошло симуляцию.');
 return {level:base,solved,placements:placed,simulation:result};
}

function sideSet(tile,cols,rows){
 const out=[];if(tile.y===0)out.push('top');if(tile.x===cols-1)out.push('right');if(tile.y===rows-1)out.push('bottom');if(tile.x===0)out.push('left');return out;
}
function matchesTargetSides(level,wanted){
 if(!wanted)return true;
 const targets=level.tiles.filter(t=>t.t==='target');
 if(targets.length!==wanted.length)return false;
 const candidates=targets.map(t=>sideSet(t,level.cols,level.rows));
 const used=new Set();
 function assign(i){if(i===wanted.length)return true;for(let j=0;j<targets.length;j++){if(used.has(j)||!candidates[j].includes(wanted[i]))continue;used.add(j);if(assign(i+1))return true;used.delete(j);}return false;}
 return assign(0);
}
function emptyBounds(settings){
 const cells=settings.cols*settings.rows;
 // Feasibility is derived from the requested puzzle structure, not a fixed reserve.
 // Keep one source, every target, at least one rotatable route tile, and the minimum
 // number of new cells required by each requested false branch.
 const minimumNetwork=1+settings.targetCount+1+(settings.falseBranchCount*settings.falseBranchLength);
 const capacity=Math.max(0,cells-settings.wallCount-minimumNetwork);
 if(settings.emptyMode==='exact'){
  if(settings.emptyCount>capacity)throw Error('Запрошено слишком много пустых клеток для размера поля и числа стен.');
  return {min:settings.emptyCount,max:settings.emptyCount,mode:'exact'};
 }
 if(settings.emptyMode==='range'){
  if(settings.emptyMax>capacity)throw Error('Диапазон пустых клеток превышает доступную вместимость поля.');
  return {min:settings.emptyMin,max:settings.emptyMax,mode:'range'};
 }
 // Auto keeps a modest amount of open space relative to board size.
 const min=Math.min(capacity,Math.max(1,Math.round(cells*0.08)));
 const max=Math.min(capacity,Math.max(min,Math.round(cells*0.16)));
 return {min,max,mode:'auto'};
}
function candidateMetrics(level,settings){
 const tiles=level.tiles||[],sim=window.NL_CORE_SIM.simulate(rotateSolved(level));
 const pathDepths=signalRoute(level,sim).map(p=>Math.max(0,p.length-1));
 const rotatable=tiles.filter(t=>['straight','corner','tee'].includes(t.t));
 const rotations=rotatable.filter(t=>Number.isInteger(t.sol)&&t.rot!==t.sol).length;
 const corners=tiles.filter(t=>t.t==='corner').length,tees=tiles.filter(t=>t.t==='tee').length;
 const branchLengths=(level.design?.falseBranches||[]).map(b=>b.length||0);
 const cells=level.cols*level.rows,empties=tiles.filter(t=>t.t==='empty').length,walls=tiles.filter(t=>t.t==='obstacle').length;
 const density=(tiles.length-empties-walls)/Math.max(1,cells);
 const longestPath=pathDepths.length?Math.max(...pathDepths):0;
 const averagePath=pathDepths.length?pathDepths.reduce((a,b)=>a+b,0)/pathDepths.length:0;
 // Two separate heuristics: puzzle challenge and physical interaction burden.
 const difficulty= Math.round(Math.max(0,Math.min(100,
  8+rotations*1.35+tees*2.2+corners*.45+branchLengths.reduce((a,b)=>a+b,0)*.32+
  longestPath*.55+(settings.wallCount||0)*.8+(settings.targetCount-1)*3
 )));
 const interactionLoad=Math.round(Math.max(0,Math.min(100,
  rotations*2.15+Math.max(0,rotatable.length-rotations)*.12+
  (settings.cols*settings.rows>35?8:0)+(settings.targetCount-1)*5
 )));
 const readability=Math.round(Math.max(0,Math.min(100,100-density*38-
  Math.max(0,tees-4)*2-Math.max(0,branchLengths.length-2)*2)));
 return {rotationsRequired:rotations,rotatableTiles:rotatable.length,corners,tees,
  branchLengths,signalPathLengths:pathDepths,averageSignalPath:Number(averagePath.toFixed(1)),
  longestSignalPath:longestPath,emptyCells:empties,walls,density:Number(density.toFixed(3)),
  estimatedDifficulty:difficulty,interactionLoad,readability};
}
function makeBaseCandidate(settings,seed){
 if(!window.NL_GENERATOR_V3_TOPOLOGY)throw Error('Не загружен независимый V3 topology engine (generator-v3-topology.js).');
 const bounds=emptyBounds(settings);
 const topologySettings={...settings,emptyBounds:bounds};
 const batch=window.NL_GENERATOR_V3_TOPOLOGY.generate(topologySettings,seed,1);
 if(!batch||!Array.isArray(batch.variants)||!batch.variants[0])throw Error('V3 topology вернула неожиданный формат: ожидался массив variants.');
 const level=batch.variants[0];
 const actualEmpty=level.tiles.filter(t=>t.t==='empty').length;
 const actualWalls=level.tiles.filter(t=>t.t==='obstacle').length;
 if(actualEmpty<bounds.min||actualEmpty>bounds.max)throw Error('Пустые клетки вне выбранного режима: допустимо '+bounds.min+'–'+bounds.max+', получено '+actualEmpty+'.');
 if(actualWalls!==settings.wallCount)throw Error('Количество стен не совпало: запрошено '+settings.wallCount+', получено '+actualWalls+'.');
 if(!matchesTargetSides(level,settings.targetSides))throw Error('Получатели не соответствуют targetSides.');
 if(!window.NL_GENERATOR_V3_VALIDATOR)throw Error('Не загружен обязательный V3 validator.');
 const validation=window.NL_GENERATOR_V3_VALIDATOR.validate(level,{
  targetCount:settings.targetCount,wallCount:settings.wallCount,portalPairCount:settings.portalsEnabled?settings.portalPairCount:undefined,
  emptyMode:settings.emptyMode,emptyCount:settings.emptyCount,
  emptyMin:settings.emptyMin,emptyMax:settings.emptyMax,
  allowedMechanics:settings.allowedMechanics,requireUnsolvedStart:true,allowUnclearedVirus:settings.allowUnclearedVirus
 });
 if(!validation.valid)throw Error('V3 validator отклонил кандидата: '+validation.errors.map(e=>e.code+': '+e.message).join('; '));
 level.validation=validation;
 level.design=level.design||{};
 level.design.v3EmptyPolicy={mode:bounds.mode,min:bounds.min,max:bounds.max,actual:actualEmpty};
 level.report=level.report||{};
 level.report.emptyMode=bounds.mode;level.report.emptyCount=actualEmpty;
 const metrics=candidateMetrics(level,settings);
 level.report.metrics=metrics;
 level.design.quality={difficulty:metrics.estimatedDifficulty,interactionLoad:metrics.interactionLoad,readability:metrics.readability,kind:'heuristic-not-human-judgement'};
 return level;
}
function generateCampaignLevel(levelId,seed,count=6,overrides={}){
 const profile=levelId<=50?window.NL_GENERATOR_V3_CAMPAIGN.getProfile(levelId):window.NL_GENERATOR_V3_CAMPAIGN.getEndlessProfile(levelId);
 const settings={...profile.recommendedBoard,levelId,emptyMode:'auto',mechanics:profile.recommendedMechanics.slice(),...overrides};
 return generateBatch(settings,seed??('NEON-CAMPAIGN-'+levelId),count);
}
function candidateStructureSignature(level){
 const tokens=(level.tiles||[]).filter(t=>t.t!=='empty').map(t=>{
  const ov=t.over||t.overlay,ovType=typeof ov==='string'?ov:ov&&ov.type||'';
  return [t.x,t.y,t.t,ovType,t.t==='portal'?'portal':'',t.keyId||''].join(':');
 }).sort();
 return tokens;
}
function structuralSimilarity(a,b){
 const A=new Set(candidateStructureSignature(a)),B=new Set(candidateStructureSignature(b));
 let common=0;for(const token of A)if(B.has(token))common++;
 const union=A.size+B.size-common;
 return union?common/union:1;
}
function generateBatch(input,seed,count=4){
 const settings=validateSettings(input);
 if(!window.NL_GENERATOR_V3_TOPOLOGY)throw Error('Для базовой топологии требуется подключить generator-v3-topology.js.');
 if(!Number.isInteger(count)||count<4||count>6)throw Error('V3 возвращает от 4 до 6 вариантов.');
 const requested=new Set(settings.mechanics||[]);
 const wantsSwitchGate=requested.has('switches')||requested.has('gates');
 if(wantsSwitchGate){requested.add('switches');requested.add('gates');}
 if(requested.has('hackers')||requested.has('keys')){requested.add('keys');requested.add('hackers');}
 if(requested.has('antivirus'))requested.add('virus');
 if(requested.has('portals')){settings.portalsEnabled=true;settings.portalPairCount=settings.portalPairCount||1;if(!Number.isInteger(settings.portalPairCount)||settings.portalPairCount<1||settings.portalPairCount>2)throw Error('portalPairCount должен быть 1 или 2.');}
 const root=String(seed??settings.seed),variants=[],errors=[];
 for(let i=0;i<count;i++){
  let candidate=null,lastError=null;
  for(let attempt=0;attempt<36&&!candidate;attempt++){
   const variantSeed=root+'|V3|'+i+'|'+attempt;
   try{
   candidate=makeBaseCandidate(settings.virusBypass?{...settings,virusBypassVariant:i+attempt}:settings,variantSeed);
   if(requested.size){
    const placed=candidateMechanicPlacement(candidate,{
     key:requested.has('keys'),hacker:requested.has('hackers'),choice:!!settings.choice,choiceLayoutVariant:settings.choiceLayoutVariant,locked:requested.has('locked'),
     virus:requested.has('virus'),antivirus:requested.has('antivirus'),switchGate:wantsSwitchGate,falseBranchCount:settings.falseBranchCount,
     keyId:1,portalPairCount:settings.portalPairCount||0,wallCount:settings.wallCount||0,scramblePercent:settings.scramblePercent||55,secondPair:!!settings.secondKeyPair,virus:requested.has('virus'),antivirus:requested.has('antivirus'),switchGate:wantsSwitchGate
    });
    candidate=placed.level;
    const validation=window.NL_GENERATOR_V3_VALIDATOR.validate(candidate,{
     targetCount:settings.targetCount,wallCount:settings.wallCount,
     portalPairCount:settings.portalsEnabled?settings.portalPairCount:undefined,
     emptyMode:settings.emptyMode,emptyCount:settings.emptyCount,
     emptyMin:settings.emptyMin,emptyMax:settings.emptyMax,
     allowedMechanics:settings.allowedMechanics,requireUnsolvedStart:true,allowUnclearedVirus:settings.allowUnclearedVirus,requireVirusBypass:settings.requireVirusBypass
    });
    if(!validation.valid)throw Error('Механики не прошли проверку: '+validation.errors.map(e=>e.code+': '+e.message).join('; '));
    candidate.validation=validation;
    candidate.report.mechanicPlacements=placed.placements;
    candidate.report.mechanics=[...requested];
   }
   const duplicateThreshold=settings.virusBypass?0.98:(settings.choice?0.95:0.82);
   const duplicateOf=variants.findIndex(existing=>structuralSimilarity(existing,candidate)>=duplicateThreshold);
   if(duplicateOf>=0)throw Error('Кандидат структурно слишком похож на вариант '+(duplicateOf+1)+' (сходство '+Math.round(structuralSimilarity(variants[duplicateOf],candidate)*100)+'%). Повторная генерация.');
  }catch(e){lastError=e;candidate=null;}
  }
  if(!candidate)errors.push('Вариант '+(i+1)+': '+(lastError?.message||'не удалось построить подходящую топологию'));
  else variants.push(candidate);
 }
 if(variants.length!==count)throw Error('V3 создал '+variants.length+' из '+count+' требуемых вариантов. '+errors.join(' '));
 return {seed:root,settings,variants,selection:{method:'Seeded V3 topology + mechanic placement + structural duplicate rejection',diversityThreshold:settings.virusBypass?0.98:(settings.choice?0.95:0.82),maxCandidateAttempts:36,emptyPolicy:emptyBounds(settings),targetSidesStrict:!!settings.targetSides}};

}
function generateCampaign(levelIds=Array.from({length:50},(_,i)=>i+1),seed='NEON-CAMPAIGN',count=6,overridesByLevel={}){
 if(!Array.isArray(levelIds)||!levelIds.length||levelIds.some(id=>!Number.isInteger(id)||id<1))throw Error('levelIds должен быть непустым массивом положительных номеров уровней.');
 if(new Set(levelIds).size!==levelIds.length)throw Error('В levelIds обнаружены повторяющиеся номера уровней.');
 if(!Number.isInteger(count)||count<4||count>6)throw Error('Для каждого уровня нужно от 4 до 6 кандидатов.');
 const levels=[],failures=[];
 for(const id of levelIds){
  try{
   const batch=generateCampaignLevel(id,String(seed)+'|LEVEL|'+id,count,overridesByLevel[id]||{});
   levels.push({levelId:id,profile:batch.settings.profile,seed:batch.seed,candidates:batch.variants,quality:batch.quality});
  }catch(e){failures.push({levelId:id,error:e.message});}
 }
 if(failures.length)throw Error('Кампания не собрана полностью: '+levels.length+'/'+levelIds.length+' уровней. '+failures.map(x=>'Уровень '+x.levelId+': '+x.error).join(' || '));
 const progression=[];
 for(let i=1;i<levels.length;i++){
  const previous=levels[i-1],current=levels[i];
  if(current.levelId!==previous.levelId+1)continue;
  const previousDifficulty=previous.candidates[0].report.metrics.estimatedDifficulty;
  const currentDifficulty=current.candidates[0].report.metrics.estimatedDifficulty;
  const delta=currentDifficulty-previousDifficulty;
  progression.push({fromLevel:previous.levelId,toLevel:current.levelId,previousDifficulty,currentDifficulty,delta,
   status:delta < -6?'difficulty-drop':delta > 14?'large-difficulty-jump':'steady',
   warning:delta < -6?'Выбранный кандидат заметно легче предыдущего уровня.':delta > 14?'Скачок сложности может быть слишком резким.':null});
 }
 const progressionWarnings=progression.filter(x=>x.warning);
 return {seed:String(seed),levelCount:levels.length,candidateCountPerLevel:count,levels,
  progressionAudit:{progression,warnings:progressionWarnings,note:'Сравниваются оценки сложности лучших кандидатов соседних уровней. Падение более 6 пунктов и скачок более 14 отмечаются для ручного пересмотра; генерация не блокируется.'},
  status:'all-levels-generated-and-validated'};
}
window.NL_GENERATOR_V3_CORE={validateSettings,candidateMechanicPlacement,signalRoute,rotateSolved,generateBatch,generateCampaignLevel,generateCampaign,matchesTargetSides,buildKeyHackerChoice};

})();
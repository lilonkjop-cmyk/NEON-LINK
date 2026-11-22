(() => {
'use strict';
const DX=NL_SIM.DX,DY=NL_SIM.DY,BASE={straight:[1,3],corner:[0,1],tee:[0,1,3],cross:[0,1,2,3],stub:[0]},cache=new Map();
const DESIGNS={
 11:{cols:5,rows:4,path:[[0,2],[1,2],[2,2],[2,1],[3,1],[4,1]],teeBranches:[{at:2,path:[[3,2],[4,2],[4,3]]}],obstacles:[[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[1,1],[0,3],[1,3]]},
 12:{cols:6,rows:4,path:[[0,2],[1,2],[2,2],[2,1],[3,1],[4,1],[4,2],[5,2]],teeBranches:[{at:2,path:[[2,3],[1,3],[0,3]]},{at:4,path:[[3,0],[4,0],[5,0]]}],obstacles:[[0,0],[1,0],[2,0],[0,1],[1,1],[5,1],[3,3],[4,3]]},
 13:{cols:6,rows:5,path:[[0,4],[1,4],[2,4],[2,3],[3,3],[4,3],[4,2],[4,1],[3,1],[2,1]],teeBranches:[{at:2,path:[[3,4],[4,4],[5,4]]},{at:5,path:[[5,3],[5,2],[5,1]]}],obstacles:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[1,1],[0,2],[1,2],[2,2]]},
 14:{cols:6,rows:5,path:[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1],[4,2],[3,2],[2,2],[2,3],[1,3],[0,3]],teeBranches:[{at:2,path:[[3,0],[4,0],[5,0]]},{at:8,path:[[1,2],[0,2],[0,1]]}],obstacles:[[1,1],[5,1],[5,2],[3,3],[4,3],[5,3],[0,4],[1,4],[2,4]]},
 15:{cols:6,rows:4,path:[[0,3],[1,3],[2,3],[2,2],[1,2],[1,1],[2,1],[3,1],[4,1],[4,0],[5,0]],teeBranches:[{at:2,path:[[3,3],[4,3],[5,3]]},{at:6,path:[[2,0],[1,0],[0,0]]}],obstacles:[[0,2],[3,2],[5,1],[0,1],[5,2]]},
 16:{cols:6,rows:4,path:[[0,2],[1,2],[2,2],[3,2],[4,2],[5,2]],crossAt:[2],obstacles:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[1,1],[3,1],[4,1],[5,1],[0,3],[1,3],[3,3],[4,3]]},
 17:{cols:6,rows:6,path:[[0,4],[1,4],[2,4],[3,4],[4,4],[4,3],[4,2],[3,2],[2,2],[1,2]],crossAt:[2],teeBranches:[{at:4,path:[[4,5],[5,5],[5,4]]}],obstacles:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[0,2],[0,3],[1,3],[2,3],[3,3],[5,3],[5,2],[0,5]]},
 18:{cols:7,rows:6,path:[[0,5],[1,5],[2,5],[3,5],[4,5],[4,4],[4,3],[3,3],[2,3],[1,3],[1,2],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1]],crossAt:[2,12],teeBranches:[{at:6,path:[[5,3],[6,3],[6,4]]}],obstacles:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[0,1],[0,2],[2,2],[3,2],[4,2],[5,2],[6,2],[0,3],[0,4],[1,4],[2,4],[3,4],[5,4],[6,5]]},
 19:{cols:7,rows:7,path:[[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[5,5],[5,4],[4,4],[3,4],[2,4],[2,3],[2,2],[2,1],[3,1],[4,1],[5,1],[6,1]],crossAt:[2,8],teeBranches:[{at:4,path:[[4,5],[3,5],[2,5]]}],obstacles:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[0,1],[1,1],[0,2],[1,2],[3,2],[4,2],[5,2],[6,2],[0,3],[1,3],[3,3],[4,3],[5,3],[6,3]]},
 20:{cols:6,rows:4,path:[[0,2],[1,2],[2,2],[3,2],[4,2],[4,1],[5,1]],crossAt:[1],teeBranches:[{at:2,path:[[2,1],[1,1],[1,0]]}],overlays:[{x:3,y:2,over:'key',keyId:1},{x:4,y:2,over:'hacker',keyId:1}],obstacles:[[0,0],[0,1],[1,3],[2,3],[3,3],[4,3],[5,3],[2,0],[3,0],[4,0],[5,0]]},
 21:{cols:6,rows:4,path:[[5,3],[4,3],[3,3],[3,2],[2,2],[1,2],[0,2],[0,1],[1,1]],crossAt:[1],teeBranches:[{at:2,path:[[2,3],[1,3],[0,3]]}],overlays:[{x:3,y:2,over:'key',keyId:1},{x:2,y:2,over:'hacker',keyId:1}],obstacles:[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[2,1],[3,1],[4,1],[5,1]]},
 22:{cols:6,rows:4,path:[[0,0],[1,0],[2,0],[3,0],[3,1],[4,1],[5,1],[5,2],[4,2],[4,3]],crossAt:[1],teeBranches:[{at:2,path:[[2,1],[1,1],[1,2]]}],overlays:[{x:3,y:0,over:'key',keyId:1},{x:4,y:1,over:'hacker',keyId:1}],obstacles:[[0,1],[0,2],[0,3],[1,3],[2,2],[2,3],[3,2],[3,3],[4,0],[5,0]]},
 23:{cols:7,rows:4,path:[[6,0],[5,0],[4,0],[4,1],[3,1],[2,1],[2,2],[1,2],[0,2],[0,3],[1,3]],crossAt:[1],teeBranches:[{at:4,path:[[3,0],[2,0],[1,0]]}],overlays:[{x:4,y:1,over:'key',keyId:1},{x:2,y:2,over:'hacker',keyId:1}],obstacles:[[0,1],[1,1],[2,3],[3,2],[3,3],[4,2],[4,3],[5,1],[5,2],[5,3],[6,1],[6,2],[6,3]]}
};
function profile(id){const p=NL_CONFIG.generator.profiles[id],d=DESIGNS[id];if(!p||!d)throw new Error('No profile for level '+id);return Object.assign({id,world:Math.floor((id-1)/10)},p,{cols:d.cols,rows:d.rows});}
function seedFor(id,attempt){return (NL_RNG.hashSeed(String(id)+NL_CONFIG.generator.seedSalt)+attempt)>>>0;}
function direction(a,b){const dx=b.x-a.x,dy=b.y-a.y;return dx===1?1:dx===-1?3:dy===1?2:0;}
function opposite(d){return (d+2)%4;}
function openings(type,rot){return BASE[type].map(d=>(d+rot)%4);}
function findSolution(type,required){for(let r=0;r<4;r++){const ops=openings(type,r);if(required.every(d=>ops.includes(d)))return r;}throw new Error('No solution for '+type+' / '+required.join(','));}
function shuffle(a,rng){for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1)),v=a[i];a[i]=a[j];a[j]=v;}return a;}
function wrongRotation(type,sol,rng){const wanted=openings(type,sol).slice().sort().join(','),opts=[];for(let r=0;r<4;r++)if(openings(type,r).slice().sort().join(',')!==wanted)opts.push(r);return opts[Math.floor(rng()*opts.length)];}
function makeCandidate(id,attempt){
 const d=DESIGNS[id],p=profile(id),rng=NL_RNG.mulberry32(seedFor(id,attempt));
 const tiles=Array.from({length:d.cols*d.rows},(_,i)=>({x:i%d.cols,y:Math.floor(i/d.cols),t:'empty'}));
 const put=(x,y,data)=>{tiles[y*d.cols+x]=Object.assign({x,y},data);};
 const at=(i)=>({x:d.path[i][0],y:d.path[i][1]});
 const source=at(0),target=at(d.path.length-1);
 put(source.x,source.y,{t:'source'});put(target.x,target.y,{t:'target'});
 const teeMap=new Map((d.teeBranches||[]).map(v=>{const origin=at(v.at),first={x:v.path[0][0],y:v.path[0][1]};return [v.at,direction(origin,first)];}));
 const route=[];
 for(let i=1;i<d.path.length-1;i++){
  const prev=at(i-1),cur=at(i),next=at(i+1),incoming=opposite(direction(prev,cur)),outgoing=direction(cur,next);
  const teeBranch=teeMap.get(i),isCross=(d.crossAt||[]).includes(i),type=isCross?'cross':(teeBranch===undefined?(incoming%2===outgoing%2?'straight':'corner'):'tee');
  const required=[incoming,outgoing];if(teeBranch!==undefined)required.push(teeBranch);
  if(isCross&&opposite(incoming)!==outgoing)throw new Error('Cross must be on a straight route at level '+id);
  const sol=type==='cross'?0:findSolution(type,required);
  const tile={x:cur.x,y:cur.y,t:type,rot:sol,sol};
  put(cur.x,cur.y,tile);route.push(tiles[cur.y*d.cols+cur.x]);
 }
 for(const branch of d.branches||[]){
  const origin=at(branch.from),x=origin.x+DX[branch.dir],y=origin.y+DY[branch.dir];
  if(x<0||y<0||x>=d.cols||y>=d.rows)throw new Error('Branch outside board on '+id);
  put(x,y,{t:'stub',rot:opposite(branch.dir),sol:opposite(branch.dir)});
 }
 for(const side of d.sideTiles||[])put(side.x,side.y,{t:side.t,rot:side.rot||0,sol:Number.isInteger(side.sol)?side.sol:side.rot||0,over:side.over,keyId:side.keyId||1});
 for(const [x,y] of d.obstacles)put(x,y,{t:'obstacle'});
 const order=shuffle(route.filter(tile=>tile.t!=='cross'),rng);
 for(let i=0;i<Math.min(order.length,p.minScrambled);i++)order[i].rot=wrongRotation(order[i].t,order[i].sol,rng);
 const dirs=[];for(let i=1;i<d.path.length;i++)dirs.push(direction({x:d.path[i-1][0],y:d.path[i-1][1]},{x:d.path[i][0],y:d.path[i][1]}));
 const turns=dirs.reduce((n,v,i)=>n+(i>0&&v!==dirs[i-1]?1:0),0);
 for(const branch of d.teeBranches||[]){
  const coords=[at(branch.at),...branch.path.map(v=>({x:v[0],y:v[1]}))];
  for(let j=1;j<coords.length;j++){
   const cur=coords[j],prev=coords[j-1],last=j===coords.length-1;
   if(last){const dir=opposite(direction(prev,cur));put(cur.x,cur.y,{t:'stub',rot:dir,sol:dir});}
   else{const next=coords[j+1],incoming=opposite(direction(prev,cur)),outgoing=direction(cur,next),type=incoming%2===outgoing%2?'straight':'corner',sol=findSolution(type,[incoming,outgoing]);put(cur.x,cur.y,{t:type,rot:sol,sol});}
  }
 }
 for(const overlay of d.overlays||[]){
  const tile=tiles[overlay.y*d.cols+overlay.x];
  if(!tile||!['straight','corner','tee','stub'].includes(tile.t))throw new Error('Overlay must sit on a wire tile at '+overlay.x+','+overlay.y+' on level '+id);
  tile.over=overlay.over;tile.keyId=overlay.keyId||1;
 }
 const branchCount=(d.branches||[]).length+(d.teeBranches||[]).length;
 return {id,cols:d.cols,rows:d.rows,world:Math.floor((id-1)/10),seed:seedFor(id,attempt),tiles,
  design:{path:d.path.map(v=>v.slice()),routeShape:dirs.join(''),turns,sourceSide:dirs[0],targetSide:opposite(dirs[dirs.length-1]),branchCount}};
}
function cloneLevel(level){return {...level,design:level.design?{...level.design,path:level.design.path.map(p=>p.slice())}:undefined,tiles:level.tiles.map(tile=>({...tile}))};}
function validate(level){
 const p=profile(level.id),solved={...level,tiles:level.tiles.map(t=>({...t,rot:Number.isInteger(t.sol)?t.sol:t.rot}))};
 const start=NL_SIM.simulate(level),done=NL_SIM.simulate(solved);
 const rotatable=level.tiles.filter(t=>['straight','corner','tee'].includes(t.t));
 const scrambled=rotatable.filter(t=>NL_SIM.openings(t).slice().sort().join(',')!==NL_SIM.openings({...t,rot:t.sol}).slice().sort().join(',')).length;
 const obstacles=level.tiles.filter(t=>t.t==='obstacle').length,tees=level.tiles.filter(t=>t.t==='tee').length,crosses=level.tiles.filter(t=>t.t==='cross').length;
 const occupied=level.tiles.filter(t=>t.t!=='empty').length,empty=level.tiles.length-occupied,fillRatio=occupied/level.tiles.length;
 const design=DESIGNS[level.id],branchLengths=(design.teeBranches||[]).map(b=>b.path.length);
 const hackers=level.tiles.filter(t=>t.over==='hacker').length,keys=level.tiles.filter(t=>t.over==='key').length;
 const solvedWithoutKey={...solved,tiles:solved.tiles.map(t=>t.over==='key'?{...t,over:null}:t)};
 const noKeyWon=NL_SIM.simulate(solvedWithoutKey).won;
 const requiredHackers=p.minHackers||0,requiredKeys=p.minKeys||0;
 const solvedSim=NL_SIM.simulate(solved);
 const mainIndex=new Map(design.path.map(([x,y],i)=>[x+','+y,i]));
 const keyTile=level.tiles.find(t=>t.over==='key'),hackerTiles=level.tiles.filter(t=>t.over==='hacker');
 const keyIndex=keyTile?mainIndex.get(keyTile.x+','+keyTile.y):-1;
 const hackerIndices=hackerTiles.map(t=>mainIndex.get(t.x+','+t.y));
 const keyBeforeHacker=requiredKeys===0||(keyIndex!==undefined&&keyIndex>=0&&hackerIndices.length>=requiredHackers&&hackerIndices.every(i=>i!==undefined&&keyIndex<i));
 const hackerMainOk=requiredHackers===0||(hackerTiles.length>=requiredHackers&&hackerIndices.every(i=>i!==undefined));
 const mechanicOk=hackers>=requiredHackers&&keys>=requiredKeys&&keyBeforeHacker&&hackerMainOk&&
  (requiredKeys===0?solvedSim.passedHackers.length===0:(!noKeyWon&&solvedSim.passedHackers.length>=requiredHackers));
 const protectedCells=new Set(design.path.map(([x,y])=>x+','+y));
 for(const branch of design.teeBranches||[])for(const [x,y] of branch.path)protectedCells.add(x+','+y);
 for(const side of design.sideTiles||[])protectedCells.add(side.x+','+side.y);
 const obstacleCollisions=(design.obstacles||[]).filter(([x,y])=>protectedCells.has(x+','+y)).length;
 const maxEmpty=Math.floor(level.tiles.length*0.15);
 return {ok:done.won&&!start.won&&scrambled>=p.minScrambled&&obstacles>=p.minObstacles&&tees>=p.minTees&&crosses>=(p.minCross||0)&&obstacleCollisions===0&&empty<=maxEmpty&&branchLengths.every(n=>n>=3)&&mechanicOk,
  solvedWon:done.won,startWon:start.won,scrambled,minScrambled:p.minScrambled,obstacles,tees,crosses,hackers,keys,noKeyWon,keyBeforeHacker,hackerMainOk,mechanicOk,occupied,empty,fillRatio,branchLengths,obstacleCollisions,maxEmpty};
}
function signature(level){
 const d=level.design||{},types=[...new Set(level.tiles.map(t=>t.t).filter(t=>t!=='empty'))].sort().join(',');
 const taps=level.tiles.filter(t=>['straight','corner','tee'].includes(t.t)&&NL_SIM.openings(t).slice().sort().join(',')!==NL_SIM.openings({...t,rot:t.sol}).slice().sort().join(',')).length;
 return [level.cols+'x'+level.rows,d.sourceSide,d.targetSide,d.turns,types,d.routeShape,taps].join('|');
}
function validateDiversity(levels){
 const rows=levels.slice().sort((a,b)=>a.id-b.id),signatures=rows.map(signature),shapes=rows.map(l=>l.design.routeShape),sizes=rows.map(l=>l.cols+'x'+l.rows);
 const duplicateNeighbors=[];for(let i=1;i<rows.length;i++)if(signatures[i]===signatures[i-1]||shapes[i]===shapes[i-1])duplicateNeighbors.push([rows[i-1].id,rows[i].id]);
 const windows=[];for(let i=0;i+4<rows.length;i++){const formCount=new Set(shapes.slice(i,i+5)).size,sizeCount=new Set(sizes.slice(i,i+5)).size;if(formCount<4||sizeCount<2)windows.push({levels:[rows[i].id,rows[i+4].id],forms:formCount,sizes:sizeCount});}
 const taps=rows.map(l=>({level:l.id,taps:l.tiles.filter(t=>['straight','corner','tee'].includes(t.t)&&NL_SIM.openings(t).slice().sort().join(',')!==NL_SIM.openings({...t,rot:t.sol}).slice().sort().join(',')).length}));
 return {ok:duplicateNeighbors.length===0&&windows.length===0,duplicateNeighbors,windows,tapRange:{min:Math.min(...taps.map(v=>v.taps)),max:Math.max(...taps.map(v=>v.taps))},signatures:rows.map(l=>({level:l.id,signature:signature(l)}))};
}
function generate(id){if(cache.has(id))return cloneLevel(cache.get(id));profile(id);for(let attempt=0;attempt<NL_CONFIG.generator.maxAttempts;attempt++){const level=makeCandidate(id,attempt);if(level&&validate(level).ok){cache.set(id,level);return cloneLevel(level);}}throw new Error('Unable to generate valid level '+id+' after '+NL_CONFIG.generator.maxAttempts+' attempts');}
function generateBatch(start=11,end=15){const levels=[];for(let id=start;id<=end;id++)levels.push(generate(id));return {levels,diversity:validateDiversity(levels)};}
function clearCache(){cache.clear();}
window.NL_GENERATOR={profile,seedFor,generate,generateBatch,validate,signature,validateDiversity,clearCache};
})();
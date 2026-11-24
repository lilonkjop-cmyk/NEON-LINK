(() => {
'use strict';
const DIR={N:0,E:1,S:2,W:3},DX=[0,1,0,-1],DY=[-1,0,1,0];
const clone=v=>JSON.parse(JSON.stringify(v));
const hashSeed=value=>{let h=2166136261;const s=String(value);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
function rngFor(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function shuffle(a,r){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
const idx=(x,y,c)=>y*c+x,xy=(i,c)=>({x:i%c,y:Math.floor(i/c)});
function neighbors(i,c,r){const p=xy(i,c),a=[];for(let d=0;d<4;d++){const x=p.x+DX[d],y=p.y+DY[d];if(x>=0&&y>=0&&x<c&&y<r)a.push({i:idx(x,y,c),d});}return a;}
function boundary(c,r,side){const a=[];for(let y=0;y<r;y++)for(let x=0;x<c;x++){if((side==='random')|| (side==='top'&&y===0)||(side==='bottom'&&y===r-1)||(side==='left'&&x===0)||(side==='right'&&x===c-1)){if(x===0||y===0||x===c-1||y===r-1)a.push(idx(x,y,c));}}return a;}
function chooseBoundary(c,r,side,used,rng){const a=boundary(c,r,side||'random').filter(i=>!used.has(i));if(!a.length)throw Error('Не удалось разместить точки подключения на разных клетках границы.');return a[Math.floor(rng()*a.length)];}
function sidesOf(i,c,r){const p=xy(i,c),a=[];if(p.y===0)a.push('top');if(p.x===c-1)a.push('right');if(p.y===r-1)a.push('bottom');if(p.x===0)a.push('left');return a;}
function oppositeSide(a,b){return (a==='top'&&b==='bottom')||(a==='bottom'&&b==='top')||(a==='left'&&b==='right')||(a==='right'&&b==='left');}
function chooseTargets(c,r,source,count,layout,rng){
 const candidates=boundary(c,r,'random').filter(i=>i!==source);
 if(count===1)return {targets:[shuffle(candidates,rng)[0]],layout:'single'};
 const pairs=[];
 for(let a=0;a<candidates.length;a++)for(let b=a+1;b<candidates.length;b++){
  const A=candidates[a],B=candidates[b],sa=sidesOf(A,c,r),sb=sidesOf(B,c,r);
  const dx=Math.abs(A%c-B%c),dy=Math.abs(Math.floor(A/c)-Math.floor(B/c)),spacing=dx+dy;
  const shared=sa.some(x=>sb.includes(x));
  const opposite=sa.some(x=>sb.some(y=>oppositeSide(x,y)));
  const adjacent=sa.some(x=>sb.some(y=>!oppositeSide(x,y)&&x!==y));
  const type=shared?'same-side':opposite?'opposite':adjacent?'adjacent':'mixed';
  pairs.push({targets:[A,B],type,spacing});
 }
 const available=['adjacent','opposite','spread'].filter(type=>pairs.some(p=>type==='spread'?p.spacing>=Math.max(3,Math.floor((c+r)/3)):p.type===type));
 let selected=layout&&layout!=='varied'&&layout!=='random'?layout:null;
 if(!selected||!available.includes(selected))selected=available.length?available[Math.floor(rng()*available.length)]:'adjacent';
 let pool=pairs.filter(p=>selected==='spread'?p.type!=='same-side'&&p.spacing>=Math.max(3,Math.floor((c+r)/3)):selected==='any'?p.type!=='same-side':p.type===selected);
 if(!pool.length)pool=pairs.filter(p=>p.type!=='same-side');
 if(!pool.length)throw Error('Не удалось разместить получателей на разных сторонах поля.');
 // Prefer a broad range of distances without forcing every pair to be far apart.
 const best=pool.filter(p=>p.type!=='same-side'&&p.spacing>=Math.max(2,Math.floor((c+r)/5)));
 if(best.length&&rng()<.65)pool=best;
 const pick=pool[Math.floor(rng()*pool.length)];
 return {targets:pick.targets,layout:pick.type,spacing:pick.spacing};
}
function tree(c,r,rng){const n=c*r,adj=Array.from({length:n},()=>[]),seen=new Uint8Array(n),stack=[Math.floor(rng()*n)];seen[stack[0]]=1;while(stack.length){const v=stack[stack.length-1],opts=neighbors(v,c,r).filter(o=>!seen[o.i]);if(!opts.length){stack.pop();continue;}const next=opts[Math.floor(rng()*opts.length)].i;seen[next]=1;adj[v].push(next);adj[next].push(v);stack.push(next);}return adj;}
function prune(adj,terminals){const active=new Uint8Array(adj.length);active.fill(1);const deg=adj.map(a=>a.length),q=[];for(let i=0;i<adj.length;i++)if(!terminals.has(i)&&deg[i]<=1)q.push(i);for(let h=0;h<q.length;h++){const v=q[h];if(!active[v]||terminals.has(v)||deg[v]>1)continue;active[v]=0;for(const n of adj[v])if(active[n]){deg[n]--;if(!terminals.has(n)&&deg[n]===1)q.push(n);}}return{active,nodes:adj.map((_,i)=>i).filter(i=>active[i]),degree:deg};}
function hasIndependentTargetBranches(adj,source,targets){
 if(targets.length!==2)return true;
 function pathTo(goal,blocked=new Set()){
  const parent=new Int32Array(adj.length);parent.fill(-2);parent[source]=-1;
  const q=[source];
  for(let h=0;h<q.length;h++){
   const v=q[h];if(v===goal){const path=[];for(let x=v;x!==-1;x=parent[x])path.push(x);return path.reverse();}
   for(const n of adj[v])if(!blocked.has(n)&&parent[n]===-2){parent[n]=v;q.push(n);}
  }
  return null;
 }
 const a=pathTo(targets[0]),b=pathTo(targets[1]);if(!a||!b)return false;
 let common=0;while(common<a.length&&common<b.length&&a[common]===b[common])common++;
 if(common<2||common>=a.length||common>=b.length)return false;
 const branch=a[common-1],nextA=a[common],nextB=b[common];
 if(adj[branch].length<3||nextA===nextB)return false;
 // Once the routes split, neither branch may reconnect to the other recipient's route.
 const blocked=new Set(a.slice(0,common));
 const reaches=(start,goal)=>{
  const seen=new Set([start]),q=[start];
  for(let h=0;h<q.length;h++){const v=q[h];if(v===goal)return true;for(const n of adj[v])if(!blocked.has(n)&&!seen.has(n)){seen.add(n);q.push(n);}}
  return false;
 };
 return !reaches(nextA,targets[1])&&!reaches(nextB,targets[0]);
}
function pathToActive(adj,start,active){const parent=new Int32Array(adj.length);parent.fill(-2);parent[start]=-1;const q=[start];for(let h=0;h<q.length;h++){const v=q[h];if(active[v]){const p=[];for(let a=v;a!==-1;a=parent[a])p.push(a);return p.reverse();}for(const n of adj[v])if(parent[n]===-2){parent[n]=v;q.push(n);}}return null;}
function direction(a,b,c){const A=xy(a,c),B=xy(b,c);if(B.x===A.x+1)return DIR.E;if(B.x===A.x-1)return DIR.W;if(B.y===A.y+1)return DIR.S;return DIR.N;}
function rotateFor(type,dirs){const base={straight:[1,3],corner:[0,1],tee:[0,1,3],cross:[0,1,2,3]};for(let rot=0;rot<4;rot++){const a=base[type].map(d=>(d+rot)%4);if(a.length===dirs.length&&dirs.every(d=>a.includes(d)))return rot;}throw Error('Не удалось вычислить ориентацию проводной плитки.');}
function wrongRotation(type,sol,rng){const base={straight:[1,3],corner:[0,1],tee:[0,1,3],cross:[0,1,2,3]};const key=r=>base[type].map(d=>(d+r)%4).sort().join(',');const a=[0,1,2,3].filter(r=>key(r)!==key(sol));return a.length?a[Math.floor(rng()*a.length)]:sol;}
function buildCrossingRoutes(cols,rows,source,targetA,targetB,seed='CROSS-ROUTES'){
 const rng=rngFor(hashSeed(seed)),n=cols*rows;
 const valid=i=>i>=0&&i<n;
 const pathRandom=(start,goal,blocked=new Set(),allowCross=null)=>{
  const visited=new Set([start]),path=[start];
  function walk(v){
   if(v===goal)return path.slice();
   let opts=shuffle(neighbors(v,cols,rng).map(o=>o.i),rng).filter(i=>!visited.has(i)&&(!blocked.has(i)||allowCross?.has(i)));
   for(const next of opts){visited.add(next);path.push(next);const got=walk(next);if(got)return got;path.pop();visited.delete(next);}
   return null;
  }
  return walk(start);
 };
 if(![source,targetA,targetB].every(valid)||new Set([source,targetA,targetB]).size!==3)return null;
 const first=pathRandom(source,targetA);
 if(!first||first.length<5)return null;
 const dir=(a,b)=>direction(a,b,cols);
 const teeOptions=first.slice(1,-2).filter((v,i)=>neighbors(v,cols,rows).length>=3);
 for(const tee of shuffle(teeOptions,rng)){
  const at=first.indexOf(tee),prefix=new Set(first.slice(0,at)),routeA=new Set(first.slice(at+1));
  const crossable=new Map();
  for(let i=at+1;i<first.length-1;i++){
   const v=first[i],a=dir(first[i-1],v),b=dir(v,first[i+1]);
   if((a+2)%4===b)crossable.set(v,a%2===0?'V':'H');
  }
  const seen=new Set([tee]),pathB=[tee];let crossing=null;
  function walk(v,from){
   if(v===targetB)return true;
   let opts=shuffle(neighbors(v,cols,rows).filter(o=>!seen.has(o.i)).map(o=>o.i),rng);
   if(v===tee)opts=opts.filter(i=>!routeA.has(i)&&!prefix.has(i));
   if(crossing===v){
    const forced=(from+2)%4,xx=v%cols+DX[forced],yy=Math.floor(v/cols)+DY[forced],next=valid(yy*cols+xx)?yy*cols+xx:-1;
    opts=next>=0&&!seen.has(next)?[next]:[];
   }
   for(const next of opts){
    const entering=dir(next,v);
    if(prefix.has(next)||next===source||next===targetA)continue;
    if(routeA.has(next)){
     const axis=crossable.get(next);
     if(!axis)continue;
     const bAxis=entering%2===0?'V':'H';
     if(axis===bAxis)continue;
     const exit=(entering+2)%4,nx=next%cols+DX[exit],ny=Math.floor(next/cols)+DY[exit],out=ny*cols+nx;
     if(!valid(out)||routeA.has(out)||prefix.has(out)||seen.has(out))continue;
     seen.add(next);pathB.push(next);crossing=next;
     seen.add(out);pathB.push(out);
     if(walk(out,exit))return true;
     pathB.pop();seen.delete(out);pathB.pop();seen.delete(next);crossing=null;
     continue;
    }
    seen.add(next);pathB.push(next);
    if(walk(next,entering))return true;
    pathB.pop();seen.delete(next);
   }
   return false;
  }
  if(walk(tee,-1)&&crossing!==null){
   const firstAxis= crossable.get(crossing);
   const crossAt=pathB.indexOf(crossing);
   const before=pathB[crossAt-1],after=pathB[crossAt+1];
   const secondAxis=dir(before,crossing)%2===0?'V':'H';
   if(firstAxis!==secondAxis)return {pathA:first.slice(0,at+1).concat(first.slice(at+1)),pathB:pathB.slice(),tee,crossing,axes:[firstAxis,secondAxis]};
  }
 }
 return null;
}
function normalize(input){const s={levelId:16,cols:7,rows:5,targetCount:2,sourceSide:'random',targetLayout:'varied',emptyCount:2,wallCount:1,falseBranchCount:2,falseBranchLength:3,cycleCount:0,falseCrossingCount:2,portalsEnabled:false,portalPairCount:1,falsePortalEnabled:false,scramblePercent:60,seed:'NEON-V2',...input};for(const k of ['cols','rows','targetCount','emptyCount','wallCount','falseBranchCount','falseBranchLength','cycleCount','falseCrossingCount'])if(!Number.isInteger(s[k])||s[k]<0)throw Error(k+' должен быть целым неотрицательным числом.');if(s.cols<4||s.rows<3||s.cols>10||s.rows>8)throw Error('Размер поля должен быть от 4×3 до 10×8.');if(![1,2].includes(s.targetCount))throw Error('Поддерживается один или два получателя.');if(s.falseBranchCount>8||s.falseCrossingCount>8)throw Error('Слишком много дополнительных веток или пересечений.');if(!Number.isInteger(s.portalPairCount)||s.portalPairCount<1||s.portalPairCount>2)throw Error('Число портальных пар должно быть 1 или 2.');if(s.portalsEnabled!==true&&s.portalPairCount!==1)throw Error('Портальные пары можно настраивать только при включённых порталах.');if(s.cycleCount!==0)throw Error('Для V2 сейчас запрещены любые циклы в сети, получающей сигнал. cycleCount должен быть 0.');if(s.falseBranchCount&&s.falseBranchLength<2)throw Error('Ложная ветка должна быть не короче двух плиток.');if(s.emptyCount+s.wallCount>=s.cols*s.rows-6)throw Error('Слишком много пустот и стен.');if(!Number.isFinite(s.scramblePercent)||s.scramblePercent<1||s.scramblePercent>100)throw Error('Перемешивание должно быть от 1 до 100%.');return s;}
function make(settings,seed){const s=normalize(settings),r=rngFor(seed),c=s.cols,h=s.rows,n=c*h,used=new Set(),source=chooseBoundary(c,h,s.sourceSide,used,r);used.add(source);const targetPick=chooseTargets(c,h,source,s.targetCount,s.targetLayout,r),targets=targetPick.targets;for(const t of targets)used.add(t);
let chosen=null;
for(let attempt=0;attempt<120;attempt++){const adj=tree(c,h,r),term=new Set([source,...targets]),decoys=[],decoyPaths=[];let p=prune(adj,term),ok=true;
for(let b=0;b<s.falseBranchCount;b++){
 const candidates=[];
 for(let i=0;i<n;i++){
  if(term.has(i)||adj[i].length!==1)continue;
  const path=pathToActive(adj,i,p.active);
  if(!path||path.length-1<s.falseBranchLength)continue;
  const attach=path[path.length-1],branchCells=path.slice(0,-1);
  const prior=decoyPaths.reduce((n,entry)=>n+entry.path.slice(0,-1).filter(cell=>branchCells.includes(cell)).length,0);
  const attachDistances=decoyPaths.map(entry=>{const q=xy(entry.path[entry.path.length-1],c),a=xy(attach,c);return Math.abs(q.x-a.x)+Math.abs(q.y-a.y);});
  const nearest=attachDistances.length?Math.min(...attachDistances):6;
  // Prefer substantial branches with distinct attachment points; retain randomness among similarly good candidates.
  const lengthBonus=Math.min(path.length-1,s.falseBranchLength+3)*1.15;
  const separationBonus=Math.min(nearest,6)*.75;
  const overlapPenalty=prior*2.5;
  const attachDirs=adj[attach].map(next=>direction(attach,next,c)).sort((a,b)=>a-b);
  const preservesStraightCrossing=attachDirs.length===2&&((attachDirs[0]===DIR.N&&attachDirs[1]===DIR.S)||(attachDirs[0]===DIR.E&&attachDirs[1]===DIR.W));
  // Keep some straight-through cells available for the separate overpass mechanic.
  const crossingPenalty=preservesStraightCrossing?5:0;
  const score=lengthBonus+separationBonus-overlapPenalty-crossingPenalty;
  candidates.push({leaf:i,path,score});
 }
 if(!candidates.length){ok=false;break;}
 candidates.sort((a,b)=>b.score-a.score);
 const shortlist=candidates.slice(0,Math.max(1,Math.ceil(candidates.length*.3)));
 const pick=shortlist[Math.floor(r()*shortlist.length)];
 decoys.push(pick.leaf);decoyPaths.push({leaf:pick.leaf,path:pick.path});
 term.add(pick.leaf);p=prune(adj,term);
}
if(!ok||[source,...targets].some(i=>p.degree[i]!==1)||decoys.some(i=>p.degree[i]!==1)||p.nodes.some(i=>p.degree[i]>3))continue;chosen={adj,p,decoys,decoyPaths,term};break;}
if(!chosen)throw Error('Не удалось построить основу. Увеличь поле или уменьши число ложных веток.');
const {adj,p,decoys,decoyPaths,term}=chosen,active=p.active;
if(!hasIndependentTargetBranches(adj,source,targets))throw Error('Получатели должны расходиться на одной развилке и идти по независимым веткам.');
const tiles=Array.from({length:n},(_,i)=>({...xy(i,c),t:'empty'})),put=(i,o)=>{const q=xy(i,c);tiles[i]={...q,...o};};
const sourceNb=adj[source].find(i=>active[i]);const sd=direction(source,sourceNb,c);put(source,{t:'source',endpointShape:'single',rot:sd,sol:sd});
for(const t of targets){const nb=adj[t].find(i=>active[i]),d=direction(t,nb,c);put(t,{t:'target',endpointShape:'single',rot:d,sol:d});}
for(const i of p.nodes){if(i===source||targets.includes(i))continue;const ns=adj[i].filter(j=>active[j]),dirs=ns.map(j=>direction(i,j,c));const type=dirs.length===4?'cross':dirs.length===3?'tee':dirs.length===2?(dirs[0]%2===dirs[1]%2?'straight':'corner'):'stub';const sol=type==='stub'?dirs[0]:rotateFor(type,dirs);put(i,{t:type,rot:sol,sol});}
// Crossings are emitted only by a dedicated dual-channel topology builder. Until a valid geometric crossing is found, omit it rather than drawing a fake overpass.
 const reserved=new Set(p.nodes),falseCrossings=[];
 const portalPairs=[];
 if(s.portalsEnabled){
  const portalUsedNodes=new Set(),portalUsedCells=new Set();
  for(let pairIndex=0;pairIndex<s.portalPairCount;pairIndex++){
   const candidates=[];
   const falseExitJunctions=new Set(decoyPaths.map(entry=>entry.path[entry.path.length-1]));
  for(let a=0;a<n;a++){
    if(!active[a]||term.has(a)||portalUsedNodes.has(a)||tiles[a].t==='cross')continue;
    for(const b of adj[a]){
     if(b<=a||!active[b]||term.has(b)||portalUsedNodes.has(b)||tiles[b].t==='cross')continue;
     if(s.falsePortalEnabled&&pairIndex===0&&!falseExitJunctions.has(a)&&!falseExitJunctions.has(b))continue;
     const freeA=neighbors(a,c,h).filter(o=>!reserved.has(o.i)&&!portalUsedCells.has(o.i));
     const freeB=neighbors(b,c,h).filter(o=>!reserved.has(o.i)&&!portalUsedCells.has(o.i));
     for(const ca of freeA)for(const cb of freeB){
      if(ca.i===cb.i)continue;
      const A=xy(ca.i,c),B=xy(cb.i,c);
      const distance=Math.abs(A.x-B.x)+Math.abs(A.y-B.y);
      if(distance<=1)continue;
      // Portal cells must not face one another, even in unusual adjacent layouts.
      const da=direction(ca.i,a,c),db=direction(cb.i,b,c);
      if(A.x+DX[da]===B.x&&A.y+DY[da]===B.y&&B.x+DX[db]===A.x&&B.y+DY[db]===A.y)continue;
      candidates.push({a,b,cellA:ca.i,cellB:cb.i});
     }
    }
   }
   if(!candidates.length)throw Error('Не удалось безопасно разместить удалённую пару порталов на активном дереве.');
   const pick=shuffle(candidates,r)[0],{a,b,cellA,cellB}=pick;
   // Replace the selected physical tree edge with the virtual portal edge.
   adj[a]=adj[a].filter(v=>v!==b);adj[b]=adj[b].filter(v=>v!==a);
   const dirsA=adj[a].filter(v=>active[v]&&v!==b).map(v=>direction(a,v,c)).concat(direction(a,cellA,c));
   const dirsB=adj[b].filter(v=>active[v]&&v!==a).map(v=>direction(b,v,c)).concat(direction(b,cellB,c));
   const typeFor=ds=>ds.length===4?'cross':ds.length===3?'tee':ds.length===2?(ds[0]%2===ds[1]%2?'straight':'corner'):'stub';
   const typeA=typeFor(dirsA),typeB=typeFor(dirsB);
   if(!['straight','corner','tee'].includes(typeA)||!['straight','corner','tee'].includes(typeB))throw Error('Портал выбрал неподдерживаемую форму соседней плитки.');
   put(a,{t:typeA,rot:rotateFor(typeA,dirsA),sol:rotateFor(typeA,dirsA)});
   put(b,{t:typeB,rot:rotateFor(typeB,dirsB),sol:rotateFor(typeB,dirsB)});
   const id='portal-'+(pairIndex+1),rotA=direction(cellA,a,c),rotB=direction(cellB,b,c);
   put(cellA,{t:'portal',portalId:id,rot:rotA,sol:rotA});
   put(cellB,{t:'portal',portalId:id,rot:rotB,sol:rotB});
   reserved.add(cellA);reserved.add(cellB);portalUsedCells.add(cellA);portalUsedCells.add(cellB);
   portalUsedNodes.add(a);portalUsedNodes.add(b);
   portalPairs.push({id,a:xy(a,c),b:xy(b,c),ends:[xy(cellA,c),xy(cellB,c)],distance:Math.abs(xy(cellA,c).x-xy(cellB,c).x)+Math.abs(xy(cellA,c).y-xy(cellB,c).y)});
  }
 }
 const free=shuffle(Array.from({length:n},(_,i)=>i).filter(i=>!reserved.has(i)),r);if(free.length<s.emptyCount+s.wallCount)throw Error('Не осталось места для заданного числа пустот и стен.');const empty=free.slice(0,s.emptyCount),walls=free.slice(s.emptyCount,s.emptyCount+s.wallCount);for(const i of empty)put(i,{t:'empty'});for(const i of walls)put(i,{t:'obstacle'});// Unused cells remain empty: do not add meaningless isolated wire fragments.
const rotatable=p.nodes.filter(i=>!term.has(i)&&['straight','corner','tee'].includes(tiles[i].t));const scramble=Math.max(1,Math.round(rotatable.length*s.scramblePercent/100));const scrambledTiles=shuffle(rotatable,r).slice(0,Math.min(scramble,rotatable.length));for(const i of scrambledTiles)tiles[i].rot=wrongRotation(tiles[i].t,tiles[i].sol,r);
const branches=decoyPaths.map(({path})=>({path:path.map(i=>xy(i,c)),length:path.length-1}));
const level={id:s.levelId,cols:c,rows:h,seed,tiles,design:{source:xy(source,c),targets:targets.map(i=>xy(i,c)),targetLayout:targetPick.layout,targetSpacing:targetPick.spacing??null,falseBranches:branches,falseCrossings:[],realCrossings:[],portals:portalPairs,portalPairCount:portalPairs.length,falsePortalEnabled:s.falsePortalEnabled,cycles:[],cycleCount:0,teeCount:tiles.filter(t=>t.t==='tee').length,crossCount:tiles.filter(t=>t.t==='cross').length,emptyCount:empty.length,unusedEmptyCount:tiles.filter(t=>t.t==='empty').length-empty.length,wallCount:walls.length,geometry:'tree-no-cycles'}};
const solved={...level,tiles:tiles.map(t=>({...t,rot:t.sol??t.rot}))};const result=window.NL_CORE_SIM.simulate(solved);if(!result.won)throw Error('Симулятор не подтвердил решение.');const start=window.NL_CORE_SIM.simulate(level);if(start.won)throw Error('Стартовая раскладка уже решена.');level.report={solved:true,startSolved:false,targets:targets.length,cycles:0,falseCrossings:0,tees:level.design.teeCount,crosses:level.design.crossCount,realCrossings:0,branchLengths:branches.map(b=>b.length),scrambled:scrambledTiles.length,rotatable:rotatable.length,unusedEmpty:level.design.unusedEmptyCount};return level;}
function generateBatch(settings,seed,count=4){const s=normalize(settings);if(!Number.isInteger(count)||count<1||count>6)throw Error('Количество вариантов: от 1 до 6.');const root=hashSeed(String(seed??s.seed)+'|NEON_LINK_GRAPH_V2');const variants=[],errors=[];for(let i=0;i<count;i++){let level=null,last=null;for(let attempt=0;attempt<200&&!level;attempt++){try{const variantSeed=hashSeed(root+'|variant:'+i+'|attempt:'+attempt);level=make(s,variantSeed);}catch(e){last=e;}}if(!level)errors.push('Вариант '+(i+1)+': '+(last?.message||'ошибка генерации'));else variants.push(level);}if(variants.length!==count)throw Error('V2 смог построить '+variants.length+' из '+count+' вариантов. '+errors.join(' '));return{seed:String(seed??s.seed),settings:s,variants,selection:{method:'tree topology + dead-end decoys',requestedCycles:0,actualCycles:variants.map(v=>v.design.cycleCount)}};}
window.NL_GENERATOR_V2={normalizeSettings:normalize,generateBatch,buildCrossingRoutes};
})();
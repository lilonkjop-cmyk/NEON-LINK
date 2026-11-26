(() => {
'use strict';
const DIR={N:0,E:1,S:2,W:3},DX=[0,1,0,-1],DY=[-1,0,1,0];
const idx=(x,y,c)=>y*c+x,xy=(i,c)=>({x:i%c,y:Math.floor(i/c)});
function hashSeed(v){let h=2166136261;for(const ch of String(v)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function rngFor(seed){let a=hashSeed(seed);return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function shuffle(a,r){const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function neighbors(i,c,h){const p=xy(i,c),out=[];for(let d=0;d<4;d++){const x=p.x+DX[d],y=p.y+DY[d];if(x>=0&&y>=0&&x<c&&y<h)out.push({i:idx(x,y,c),d});}return out;}
function boundary(c,h,side='random'){const out=[];for(let y=0;y<h;y++)for(let x=0;x<c;x++)if((x===0||y===0||x===c-1||y===h-1)&&(side==='random'||(side==='top'&&y===0)||(side==='right'&&x===c-1)||(side==='bottom'&&y===h-1)||(side==='left'&&x===0)))out.push(idx(x,y,c));return out;}
function sides(i,c,h){const p=xy(i,c),a=[];if(p.y===0)a.push('top');if(p.x===c-1)a.push('right');if(p.y===h-1)a.push('bottom');if(p.x===0)a.push('left');return a;}
function direction(a,b,c){const A=xy(a,c),B=xy(b,c);if(B.x>A.x)return DIR.E;if(B.x<A.x)return DIR.W;if(B.y>A.y)return DIR.S;return DIR.N;}
function rotateFor(type,dirs){const base={straight:[1,3],corner:[0,1],tee:[0,1,3]};for(let r=0;r<4;r++){const ds=base[type].map(d=>(d+r)%4);if(ds.length===dirs.length&&dirs.every(d=>ds.includes(d)))return r;}throw Error('Не удалось вычислить ориентацию '+type+'.');}
function wrongRotation(type,sol,r){const base={straight:[1,3],corner:[0,1],tee:[0,1,3],stub:[0]};const key=n=>base[type].map(d=>(d+n)%4).sort().join(',');const options=[0,1,2,3].filter(n=>key(n)!==key(sol));return options[Math.floor(r()*options.length)];}
function makeTree(c,h,r){const n=c*h,adj=Array.from({length:n},()=>[]),seen=new Uint8Array(n),stack=[Math.floor(r()*n)];seen[stack[0]]=1;while(stack.length){const v=stack[stack.length-1],opts=neighbors(v,c,h).filter(o=>!seen[o.i]);if(!opts.length){stack.pop();continue;}const w=opts[Math.floor(r()*opts.length)].i;seen[w]=1;adj[v].push(w);adj[w].push(v);stack.push(w);}return adj;}
function prune(adj,terminals){const active=new Uint8Array(adj.length);active.fill(1);const degree=adj.map(a=>a.length),q=[];for(let i=0;i<adj.length;i++)if(!terminals.has(i)&&degree[i]<=1)q.push(i);for(let k=0;k<q.length;k++){const v=q[k];if(!active[v]||terminals.has(v)||degree[v]>1)continue;active[v]=0;for(const n of adj[v])if(active[n]){degree[n]--;if(!terminals.has(n)&&degree[n]===1)q.push(n);}}return{active,degree,nodes:adj.map((_,i)=>i).filter(i=>active[i])};}
function pathToActive(adj,start,active){const parent=new Int32Array(adj.length);parent.fill(-2);parent[start]=-1;const q=[start];for(let k=0;k<q.length;k++){const v=q[k];if(active[v]){const p=[];for(let a=v;a!==-1;a=parent[a])p.push(a);return p.reverse();}for(const n of adj[v])if(parent[n]===-2){parent[n]=v;q.push(n);}}return null;}
function targetPicks(c,h,source,count,r,requested){const candidates=shuffle(boundary(c,h).filter(i=>i!==source),r);const out=[];for(const t of candidates){if(requested&&!sides(t,c,h).includes(requested[out.length]||requested[requested.length-1]))continue;if(out.every(a=>a!==t&&!sides(a,c,h).some(s=>sides(t,c,h).includes(s))))out.push(t);if(out.length===count)return out;}return null;}

function makeVirusBypass(settings,seed){
 const c=settings.cols,h=settings.rows,r=rngFor(seed),tiles=Array.from({length:c*h},(_,i)=>({...xy(i,c),t:'empty'}));
 const key=(x,y)=>x+','+y,coord=key,map=new Map(tiles.map(t=>[key(t.x,t.y),t])),adj=new Map();
 const link=(a,b)=>{const ka=key(a.x,a.y),kb=key(b.x,b.y);if(!adj.has(ka))adj.set(ka,[]);if(!adj.has(kb))adj.set(kb,[]);if(!adj.get(ka).some(q=>q.x===b.x&&q.y===b.y))adj.get(ka).push(b);if(!adj.get(kb).some(q=>q.x===a.x&&q.y===a.y))adj.get(kb).push(a);};
 const p=(x,y)=>({x,y}),source=p(0,2),trunk=p(1,2),split=p(2,2),join=p(7,2),target=p(8,2);
 const pattern=(settings.portalPairCount||0)>=2?1:(Number.isInteger(settings.virusBypassVariant)?settings.virusBypassVariant%4:hashSeed(seed)%4),upperY=pattern&1?1:0,lowerY=pattern&2?3:4;
 const upper=[source,trunk,split];
 if(upperY===0)upper.push(p(2,1),p(2,0));else upper.push(p(2,1));
 for(let x=3;x<=7;x++)upper.push(p(x,upperY));
 if(upperY===0)upper.push(p(7,1));
 upper.push(join,target);
 const lower=[source,trunk,split];
 if(lowerY===4)lower.push(p(2,3),p(2,4));else lower.push(p(2,3));
 for(let x=3;x<=7;x++)lower.push(p(x,lowerY));
 if(lowerY===4)lower.push(p(7,3));
 lower.push(join,target);
 for(let i=1;i<upper.length;i++)link(upper[i-1],upper[i]);
 for(let i=1;i<lower.length;i++)link(lower[i-1],lower[i]);
 const dx=[0,1,0,-1],dy=[-1,0,1,0];
 const branchAt=p(4,lowerY),target2=p(4,5),falseBranches=[];
 if(settings.targetCount===2){
  if(lowerY===3){link(branchAt,p(4,4));link(p(4,4),target2);}
  else link(branchAt,target2);
  const falseAt=p(6,upperY),falseEnd=p(6,upperY===0?1:0);link(falseAt,falseEnd);
  falseBranches.push({path:[falseAt,falseEnd],length:1});
 }else{
  if(lowerY===3){link(branchAt,p(4,4));link(p(4,4),p(4,5));}
  else link(branchAt,p(4,5));
  falseBranches.push({path:[branchAt,...(lowerY===3?[p(4,4),p(4,5)]:[p(4,5)])],length:lowerY===3?2:1});
 }
 const portalPairs=[],portalByCell=new Map(),usedPortalCells=new Set(),usedPortalNodes=new Set();
 const routeForPair=i=>i%2===0?upper:lower;
 for(let pairIndex=0;pairIndex<(settings.portalPairCount||0);pairIndex++){
  const route=routeForPair(pairIndex),candidates=[];
  for(let ri=1;ri<route.length-2;ri++){
   const a=route[ri],b=route[ri+1],ka=coord(a.x,a.y),kb=coord(b.x,b.y);
   if(usedPortalNodes.has(ka)||usedPortalNodes.has(kb)||!adj.has(ka)||!adj.has(kb)||!adj.get(ka).some(q=>q.x===b.x&&q.y===b.y))continue;
   const freeFor=endpoint=>{
    const out=[];
    for(let d=0;d<4;d++){
     const q=p(endpoint.x+dx[d],endpoint.y+dy[d]),k=coord(q.x,q.y);
     if(q.x<0||q.y<0||q.x>=c||q.y>=h||adj.has(k)||usedPortalCells.has(k))continue;
     let activeNeighbors=0;for(let nd=0;nd<4;nd++){const nk=coord(q.x+dx[nd],q.y+dy[nd]);if(adj.has(nk))activeNeighbors++;}
     if(activeNeighbors===0)continue;
     if(activeNeighbors===1&&[coord(endpoint.x,endpoint.y)].includes([...Array(4)].map((_,nd)=>coord(q.x+dx[nd],q.y+dy[nd])).find(nk=>adj.has(nk))))out.push(q);
    }
    return out;
   };
   for(const ca of freeFor(a))for(const cb of freeFor(b)){
    if(Math.abs(ca.x-cb.x)+Math.abs(ca.y-cb.y)<=1)continue;
    candidates.push({a,b,ca,cb,ri});
   }
  }
  if(!candidates.length)throw Error('V3 bypass: не хватает безопасных клеток для портальной пары '+(pairIndex+1)+'.');
  candidates.sort((x,y)=>y.ri-x.ri);const pickIndex=Number.isInteger(settings.virusBypassVariant)?(settings.virusBypassVariant+pairIndex*7)%candidates.length:hashSeed(seed+'|portal|'+pairIndex)%candidates.length;
  const pick=candidates[pickIndex],ka=coord(pick.a.x,pick.a.y),kb=coord(pick.b.x,pick.b.y);
  adj.set(ka,adj.get(ka).filter(q=>!(q.x===pick.b.x&&q.y===pick.b.y)));
  adj.set(kb,adj.get(kb).filter(q=>!(q.x===pick.a.x&&q.y===pick.a.y)));
  link(pick.a,pick.ca);link(pick.b,pick.cb);usedPortalNodes.add(ka);usedPortalNodes.add(kb);
  const id='v3-virus-portal-'+(pairIndex+1);
  portalByCell.set(coord(pick.ca.x,pick.ca.y),{id,wire:pick.a});
  portalByCell.set(coord(pick.cb.x,pick.cb.y),{id,wire:pick.b});
  usedPortalCells.add(coord(pick.ca.x,pick.ca.y));usedPortalCells.add(coord(pick.cb.x,pick.cb.y));
  portalPairs.push({id,a:{...pick.ca},b:{...pick.cb},role:'virus-bypass-route'});
 }
 const DIRS={N:0,E:1,S:2,W:3};
 const dir=(a,b)=>b.x>a.x?1:b.x<a.x?3:b.y>a.y?2:0;
 const bases={straight:[1,3],corner:[0,1],tee:[0,1,3],stub:[0]};
 const orient=(type,dirs)=>{for(let rot=0;rot<4;rot++){const ds=bases[type].map(d=>(d+rot)%4);if(ds.length===dirs.length&&dirs.every(d=>ds.includes(d)))return rot;}throw Error('V3 bypass: не удалось вычислить ориентацию '+type);};
 const put=(pt,obj)=>Object.assign(map.get(coord(pt.x,pt.y)),obj);
 const active=[...adj.keys()];
 for(const key of active){
  const [x,y]=key.split(',').map(Number),pt=p(x,y),ns=adj.get(key),dirs=ns.map(n=>dir(pt,n));
  let type=dirs.length===3?'tee':dirs.length===2?(dirs[0]%2===dirs[1]%2?'straight':'corner'):'stub';
  if(portalByCell.has(key)){const portal=portalByCell.get(key),d=dir(pt,portal.wire);put(pt,{t:'portal',portalId:portal.id,sol:d,rot:d});continue;}
  if(key===coord(0,2)){put(pt,{t:'source',endpointShape:'single',sol:dir(pt,ns[0]),rot:dir(pt,ns[0])});continue;}
  if(key===coord(8,2)||(settings.targetCount===2&&key===coord(target2.x,target2.y))){put(pt,{t:'target',endpointShape:'single',sol:dir(pt,ns[0]),rot:dir(pt,ns[0])});continue;}
  const sol=orient(type,dirs);put(pt,{t:type,sol,rot:sol});
 }
 const emptyCells=tiles.filter(t=>t.t==='empty');
 const bounds=settings.emptyBounds||{min:0,max:999};
 if(emptyCells.length-1<bounds.min||emptyCells.length-1>bounds.max)throw Error('V3 bypass: пустые клетки вне диапазона '+bounds.min+'–'+bounds.max+'.');
 for(let wi=0;wi<(settings.wallCount||0);wi++){const wallIndex=settings.virusBypass?((settings.virusBypassVariant||0)*7+wi*11)%emptyCells.length:wi;emptyCells[wallIndex].t='obstacle';}
 const rotatable=tiles.filter(t=>['straight','corner','tee'].includes(t.t));
 const count=Math.max(1,Math.round(rotatable.length*settings.scramblePercent/100));
 const shuffled=shuffle(rotatable,r);
 for(const t of shuffled.slice(0,count))t.rot=wrongRotation(t.t,t.sol,r);
 const infected=upper.slice(3,-1).map(q=>coord(q.x,q.y));
 const clean=lower.slice(3,-1).map(q=>coord(q.x,q.y));
 const targetList=settings.targetCount===2?[target,target2]:[target];
 const level={id:settings.levelId,cols:c,rows:h,seed,tiles,design:{source,targets:targetList,falseBranches,virusBypassTarget:{...target},virusChoiceRoutes:settings.virusChoice?{virus:{x:1,y:2},antivirus:{x:4,y:lowerY}}:null,portals:portalPairs,portalPairCount:portalPairs.length,virusBypassRoutes:{infected:infected.map(k=>{const [x,y]=k.split(',').map(Number);return{x,y};}),clean:clean.map(k=>{const [x,y]=k.split(',').map(Number);return{x,y};})},cycles:[{kind:'virus-bypass'}],cycleCount:1,teeCount:tiles.filter(t=>t.t==='tee').length,emptyCount:tiles.filter(t=>t.t==='empty').length,wallCount:tiles.filter(t=>t.t==='obstacle').length,geometry:'v3-virus-bypass-cycle'},report:{solved:true,startSolved:false,targets:targetList.length,cycles:1,branchLengths:falseBranches.map(b=>b.length),scrambled:count,rotatable:rotatable.length,emptyCount:tiles.filter(t=>t.t==='empty').length,wallCount:tiles.filter(t=>t.t==='obstacle').length}};
 const solved={...level,tiles:tiles.map(t=>({...t,rot:t.sol??t.rot}))},sim=window.NL_CORE_SIM.simulate(solved);
 if(!sim.won)throw Error('V3 bypass: базовая циклическая сеть не проходит симуляцию.');
 return level;
}

function make(settings,seed){
 if(settings.virusBypass===true)return makeVirusBypass(settings,seed);
 const r=rngFor(seed),c=settings.cols,h=settings.rows,n=c*h,sourceOptions=shuffle(boundary(c,h,settings.sourceSide||'random'),r);
 for(const source of sourceOptions){
  const targets=targetPicks(c,h,source,settings.targetCount,r,settings.targetSides);
  if(!targets)continue;
  const terminals=new Set([source,...targets]);let chosen=null;
  for(let attempt=0;attempt<90&&!chosen;attempt++){
   const adj=makeTree(c,h,r),decoys=[],paths=[];let p=prune(adj,terminals),ok=true;
   for(let b=0;b<settings.falseBranchCount;b++){
    const candidates=[];
    for(let i=0;i<n;i++){if(terminals.has(i)||adj[i].length!==1)continue;const path=pathToActive(adj,i,p.active);if(!path||path.length-1<settings.falseBranchLength||path.length-1>settings.falseBranchLength+2)continue;
     const attach=path[path.length-1],branch=path.slice(0,-1),overlap=paths.reduce((sum,e)=>sum+e.path.slice(0,-1).filter(x=>branch.includes(x)).length,0);
     const score=Math.min(path.length-1,settings.falseBranchLength+3)-overlap*2;
     candidates.push({leaf:i,path,score,attach});
    }
    if(!candidates.length){ok=false;break;}
    candidates.sort((a,b)=>b.score-a.score);const shortlist=candidates.slice(0,Math.max(1,Math.ceil(candidates.length*.35))),pick=shortlist[Math.floor(r()*shortlist.length)];
    decoys.push(pick.leaf);paths.push({leaf:pick.leaf,path:pick.path});terminals.add(pick.leaf);p=prune(adj,terminals);
   }
   if(!ok||[source,...targets,...decoys].some(i=>p.degree[i]!==1)||p.nodes.some(i=>p.degree[i]>3))continue;
   if(p.nodes.some(i=>p.degree[i]===0))continue;
   chosen={adj,p,decoys,paths};
  }
  if(!chosen)continue;
  const {adj,p,decoys,paths}=chosen,tiles=Array.from({length:n},(_,i)=>({...xy(i,c),t:'empty'})),put=(i,o)=>tiles[i]={...xy(i,c),...o};
  const sourceNb=adj[source].find(i=>p.active[i]),sd=direction(source,sourceNb,c);put(source,{t:'source',endpointShape:'single',rot:sd,sol:sd});
  for(const t of targets){const nb=adj[t].find(i=>p.active[i]),d=direction(t,nb,c);put(t,{t:'target',endpointShape:'single',rot:d,sol:d});}
  for(const i of p.nodes){if(terminals.has(i))continue;const ds=adj[i].filter(j=>p.active[j]).map(j=>direction(i,j,c));const type=ds.length===3?'tee':ds.length===2?(ds[0]%2===ds[1]%2?'straight':'corner'):'stub';if(type==='stub')continue;const sol=rotateFor(type,ds);put(i,{t:type,rot:sol,sol});}
  const decoyBufferCells=new Set();
  for(const d of decoys){
   const nb=adj[d].find(i=>p.active[i]),dir=direction(d,nb,c),pos=xy(d,c);
   const isClearOutward=extra=>{
    const x=pos.x+DX[extra],y=pos.y+DY[extra];
    if(x<0||y<0||x>=c||y>=h)return true;
    const cell=idx(x,y,c);
    return !p.active[cell]&&!terminals.has(cell);
   };
   const opposite=(dir+2)%4,perpendicular=[(dir+1)%4,(dir+3)%4];
   const choices=[{type:'stub',dirs:[dir]}];
   const clearSides=perpendicular.filter(isClearOutward);
   if(clearSides.length){
    const extra=clearSides[Math.floor(r()*clearSides.length)];
    choices.push({type:'corner',dirs:[dir,extra]});
   }
   if(clearSides.length===2)choices.push({type:'tee',dirs:[dir,...perpendicular]});
   if(isClearOutward(opposite))choices.push({type:'straight',dirs:[dir,opposite]});
   const choice=choices[Math.floor(r()*choices.length)];
   const sol=choice.type==='stub'?dir:rotateFor(choice.type,choice.dirs);
   put(d,{t:choice.type,rot:sol,sol,decoyEnd:true});
   for(const extra of choice.dirs.filter(x=>x!==dir)){
    const x=pos.x+DX[extra],y=pos.y+DY[extra];
    if(x>=0&&y>=0&&x<c&&y<h)decoyBufferCells.add(idx(x,y,c));
   }
  }
  const reserved=new Set([...p.nodes,...decoyBufferCells]),portalPairs=[];
 if(settings.portalsEnabled||settings.portalPairCount>0){
  const pairCount=settings.portalPairCount||1,usedNodes=new Set(),usedCells=new Set();
  for(let pairIndex=0;pairIndex<pairCount;pairIndex++){
   const candidates=[];
   for(let a=0;a<n;a++){
    if(!p.active[a]||terminals.has(a)||usedNodes.has(a)||!['straight','corner','tee'].includes(tiles[a].t))continue;
    for(const b of adj[a]){
     if(b<=a||!p.active[b]||terminals.has(b)||usedNodes.has(b)||!['straight','corner','tee'].includes(tiles[b].t))continue;
     const freeA=neighbors(a,c,h).filter(o=>!reserved.has(o.i)&&!usedCells.has(o.i));
     const freeB=neighbors(b,c,h).filter(o=>!reserved.has(o.i)&&!usedCells.has(o.i));
     for(const ca of freeA)for(const cb of freeB){
      if(ca.i===cb.i)continue;
      const A=xy(ca.i,c),B=xy(cb.i,c),distance=Math.abs(A.x-B.x)+Math.abs(A.y-B.y);
      if(distance<=1)continue;
      const da=direction(ca.i,a,c),db=direction(cb.i,b,c);
      if(A.x+DX[da]===B.x&&A.y+DY[da]===B.y&&B.x+DX[db]===A.x&&B.y+DY[db]===A.y)continue;
      candidates.push({a,b,cellA:ca.i,cellB:cb.i,distance});
     }
    }
   }
   if(!candidates.length)throw Error('Не удалось разместить портальную пару '+(pairIndex+1)+': не хватает безопасных свободных клеток рядом с активным маршрутом.');
   const pick=shuffle(candidates,r)[0],{a,b,cellA,cellB,distance}=pick;
   adj[a]=adj[a].filter(v=>v!==b);adj[b]=adj[b].filter(v=>v!==a);
   const dirsA=adj[a].filter(v=>p.active[v]).map(v=>direction(a,v,c)).concat(direction(a,cellA,c));
   const dirsB=adj[b].filter(v=>p.active[v]).map(v=>direction(b,v,c)).concat(direction(b,cellB,c));
   const typeFor=ds=>ds.length===3?'tee':ds.length===2?(ds[0]%2===ds[1]%2?'straight':'corner'):'stub';
   const typeA=typeFor(dirsA),typeB=typeFor(dirsB);
   if(!['straight','corner','tee'].includes(typeA)||!['straight','corner','tee'].includes(typeB))throw Error('Портал выбрал неподдерживаемую форму соседней плитки.');
   const solA=rotateFor(typeA,dirsA),solB=rotateFor(typeB,dirsB);
   put(a,{t:typeA,rot:solA,sol:solA});put(b,{t:typeB,rot:solB,sol:solB});
   const id='v3-portal-'+(pairIndex+1),rotA=direction(cellA,a,c),rotB=direction(cellB,b,c);
   put(cellA,{t:'portal',portalId:id,rot:rotA,sol:rotA});
   put(cellB,{t:'portal',portalId:id,rot:rotB,sol:rotB});
   reserved.add(cellA);reserved.add(cellB);usedCells.add(cellA);usedCells.add(cellB);usedNodes.add(a);usedNodes.add(b);
   portalPairs.push({id,a:xy(a,c),b:xy(b,c),ends:[xy(cellA,c),xy(cellB,c)],distance});
  }
 }
 const free=shuffle(Array.from({length:n},(_,i)=>i).filter(i=>!reserved.has(i)),r);
  if(free.length<settings.wallCount)continue;
  const walls=free.slice(0,settings.wallCount);for(const i of walls)put(i,{t:'obstacle'});
  const empty=tiles.filter(t=>t.t==='empty').length,bounds=settings.emptyBounds;
  if(empty<bounds.min||empty>bounds.max)continue;
  const rotatable=p.nodes.filter(i=>!terminals.has(i)&&['straight','corner','tee'].includes(tiles[i].t)).concat(decoys);
  if(!rotatable.length)continue;
  const scramble=Math.max(1,Math.round(rotatable.length*settings.scramblePercent/100));
  const scrambled=shuffle(rotatable,r).slice(0,Math.min(scramble,rotatable.length));
  for(const i of scrambled)tiles[i].rot=wrongRotation(tiles[i].t,tiles[i].sol,r);
  const branches=paths.map(({path})=>({path:path.map(i=>xy(i,c)),length:path.length-1}));
  const level={id:settings.levelId,cols:c,rows:h,seed,tiles,design:{source:xy(source,c),targets:targets.map(i=>xy(i,c)),falseBranches:branches,portals:portalPairs,portalPairCount:portalPairs.length,cycles:[],cycleCount:0,teeCount:tiles.filter(t=>t.t==='tee').length,emptyCount:empty,wallCount:walls.length,geometry:portalPairs.length?'v3-independent-tree-with-virtual-portals':'v3-independent-tree'},report:{solved:true,startSolved:false,targets:targets.length,cycles:0,branchLengths:branches.map(b=>b.length),scrambled:scrambled.length,rotatable:rotatable.length,emptyCount:empty,portalPairs:portalPairs.length}};
  const solved={...level,tiles:tiles.map(t=>({...t,rot:t.sol??t.rot}))};
  const sim=window.NL_CORE_SIM.simulate(solved),start=window.NL_CORE_SIM.simulate(level);
  if(!sim.won||start.won)continue;
  return level;
 }
 throw Error('V3 topology не нашла допустимую сеть с заданными ограничениями; попробуйте увеличить поле или изменить число веток/пустот.');
}
function generate(settings,seed,count=1){const variants=[],errors=[];for(let i=0;i<count;i++){let candidate=null,last=null;for(let a=0;a<8&&!candidate;a++){try{candidate=make({...settings,virusBypassVariant:Number.isInteger(settings.virusBypassVariant)?settings.virusBypassVariant:i+a},String(seed)+'|v3top|'+i+'|'+a);}catch(e){last=e;}}if(candidate)variants.push(candidate);else errors.push(last?.message||'Не удалось построить топологию.');}if(variants.length!==count)throw Error('V3 topology создала '+variants.length+' из '+count+' кандидатов. '+errors.join(' '));return{variants};}
window.NL_GENERATOR_V3_TOPOLOGY={generate,make};
})();
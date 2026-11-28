(() => {
'use strict';
const DIR={N:0,E:1,S:2,W:3},DX=[0,1,0,-1],DY=[-1,0,1,0];
const BASE={straight:[1,3],corner:[0,1],tee:[0,1,3],cross:[0,1,2,3],stub:[0],portal:[0]};
const ENDPOINT_BASE={single:[0],tee:[0,1,3],cross:[0,1,2,3]};
function wireType(tile){return (tile.t==='gate'||tile.t==='switch')?(tile.wire||'straight'):tile.t;}
function openings(tile){
 if(!tile)return [];
 if(tile.t==='source'||tile.t==='target'){
  const base=ENDPOINT_BASE[tile.endpointShape];
  if(!base)return [0,1,2,3];
  const rot=((Number.isInteger(tile.rot)?tile.rot:0)%4+4)%4;
  return base.map(d=>(d+rot)%4);
 }
 if(tile.t==='empty'||tile.t==='obstacle'||(tile.t==='gate'&&tile.open===false))return [];
 const base=BASE[wireType(tile)];if(!base)return [];
 const rot=((Number.isInteger(tile.rot)?tile.rot:0)%4+4)%4;
 return base.map(d=>(d+rot)%4);
}
function validatePortals(level){
 const tiles=level.tiles||[],groups=new Map(),errors=[],seen=new Set();
 for(const tile of tiles){
  const key=coordKey(tile.x,tile.y);
  if(seen.has(key))errors.push({type:'duplicate-coordinate',x:tile.x,y:tile.y});
  seen.add(key);
  if(tile.t!=='portal')continue;
  if(tile.portalId===undefined||tile.portalId===null||String(tile.portalId).trim()===''){
   errors.push({type:'portal-id-missing',x:tile.x,y:tile.y});continue;
  }
  const id=String(tile.portalId);
  if(!groups.has(id))groups.set(id,[]);
  groups.get(id).push(tile);
  if(openings(tile).length!==1)errors.push({type:'portal-opening-count',portalId:id,x:tile.x,y:tile.y,count:openings(tile).length});
  const overlay=tile.over||tile.overlay;
  const overlayType=typeof overlay==='string'?overlay:overlay?.type;
  if(overlayType)errors.push({type:'portal-overlay-forbidden',portalId:id,x:tile.x,y:tile.y,overlay:overlayType});
  if(tile.t==='portal'&&(tile.wire!==undefined||tile.endpointShape!==undefined))errors.push({type:'portal-not-standalone',portalId:id,x:tile.x,y:tile.y});
 }
 for(const [id,pair] of groups){
  if(pair.length!==2){
   errors.push({type:'portal-pair-count',portalId:id,count:pair.length,tiles:pair.map(t=>({x:t.x,y:t.y}))});
   continue;
  }
  const [a,b]=pair,dist=Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
  if(dist===1)errors.push({type:'portal-pair-adjacent',portalId:id});
  const ao=openings(a)[0],bo=openings(b)[0];
  if(dist===1&&ao!==undefined&&bo!==undefined&&
     a.x+DX[ao]===b.x&&a.y+DY[ao]===b.y&&
     b.x+DX[bo]===a.x&&b.y+DY[bo]===a.y){
   errors.push({type:'portal-pair-facing',portalId:id});
  }
 }
 return errors;
}
function coordKey(x,y){return x+','+y;}
function bit(tile){const id=Number.isInteger(tile.keyId)&&tile.keyId>0?tile.keyId:1;return (1<<(id-1))>>>0;}
function simulate(level){
 const tiles=level.tiles||[],map=new Map(),coord=(x,y)=>x+','+y;
 for(const tile of tiles)map.set(coord(tile.x,tile.y),tile);
 const source=tiles.find(t=>t.t==='source');
 const targets=tiles.filter(t=>t.t==='target');
 const errors=validatePortals(level);
 const portalGroups=new Map();
 for(const tile of tiles){
  if(tile.t!=='portal'||tile.portalId===undefined||tile.portalId===null||String(tile.portalId).trim()==='')continue;
  const id=String(tile.portalId);
  if(!portalGroups.has(id))portalGroups.set(id,[]);
  portalGroups.get(id).push(tile);
 }
 const portalPairs=new Map();
 for(const pair of portalGroups.values()){
  if(pair.length===2){
   portalPairs.set(coord(pair[0].x,pair[0].y),pair[1]);
   portalPairs.set(coord(pair[1].x,pair[1].y),pair[0]);
  }
 }
 const queue=[],visited=new Set(),edges=[],traces=[],reached=new Set(),rejectedTargets=[],dead=[],hits=[],passedHackers=[],portalTransitions=[],portalActivated=new Set();
 let maxDistance=0,collectedKeys=0;
 const result=()=>({
  won:!!source&&targets.length>0&&targets.every(t=>reached.has(coord(t.x,t.y)))&&errors.length===0,
  edges,traces,reached,rejectedTargets,dead,hits,passedHackers,portalTransitions,portalActivated,errors,visited,maxDistance,collectedKeys
 });
 if(!source){errors.push({type:'source-missing'});return result();}
 for(const d of openings(source)){
  const nx=source.x+DX[d],ny=source.y+DY[d],next=map.get(coord(nx,ny));
  if(next&&openings(next).includes((d+2)%4)){
   queue.push({x:nx,y:ny,from:(d+2)%4,keys:0,infected:false,antivirusPrimed:false,prev:source,distance:.5});
   traces.push({x:source.x,y:source.y,from:-1,to:d,distance:0,length:.5,keys:0,infected:false});
  }else if(next)dead.push({x:source.x,y:source.y,d,reason:'open-end'});
 }
 while(queue.length){
  const q=queue.shift(),tile=map.get(coord(q.x,q.y));if(!tile)continue;
  const stateKey=[q.x,q.y,q.from,q.keys,q.infected?1:0,q.antivirusPrimed?1:0].join(',');
  if(visited.has(stateKey))continue;
  visited.add(stateKey);
  const ops=openings(tile);
  if(!ops.includes(q.from)){dead.push({x:q.x,y:q.y,d:q.from,reason:'no-opening'});continue;}
  if(tile.t==='empty'||tile.t==='obstacle'||(tile.t==='gate'&&tile.open===false)){
   dead.push({x:q.x,y:q.y,d:q.from,reason:tile.t==='gate'?'closed-gate':'blocked'});continue;
  }
  let keys=q.keys>>>0,infected=!!q.infected,antivirusPrimed=!!q.antivirusPrimed;
  const overlay=tile.over||tile.overlay||null;
  if(overlay==='hacker'||overlay?.type==='hacker'){
   const required=Number.isInteger(tile.keyId)?tile.keyId:(Number.isInteger(overlay.keyId)?overlay.keyId:1);
   if(!(keys&bit({keyId:required}))){hits.push({x:q.x,y:q.y,keyId:required,keys,infected});dead.push({x:q.x,y:q.y,d:q.from,reason:'hacker',keys,infected});continue;}
   passedHackers.push({x:q.x,y:q.y,keyId:required,keys,infected});
  }
  if(overlay==='key'||overlay?.type==='key'){keys=(keys|bit({keyId:Number.isInteger(tile.keyId)?tile.keyId:(Number.isInteger(overlay.keyId)?overlay.keyId:1)}))>>>0;collectedKeys|=keys;}
  if(overlay==='antivirus'||overlay?.type==='antivirus'){antivirusPrimed=true;infected=true;}
  if(overlay==='virus'||overlay?.type==='virus'){infected=antivirusPrimed?false:true;}
  if(tile.t==='target'){
   if(infected)rejectedTargets.push({x:tile.x,y:tile.y,keys,infected:true});else reached.add(coord(tile.x,tile.y));
   traces.push({x:tile.x,y:tile.y,from:q.from,to:-1,distance:q.distance,length:.5,keys,infected});
   maxDistance=Math.max(maxDistance,q.distance+.5);edges.push({ax:q.prev.x,ay:q.prev.y,bx:q.x,by:q.y,keys,infected});
   const shape=tile.endpointShape;
   if(shape==='tee'||shape==='cross'){
    const exits=ops.filter(d=>d!==q.from);
    for(const d of exits){
     const nx=q.x+DX[d],ny=q.y+DY[d],next=map.get(coord(nx,ny));
     traces.push({x:tile.x,y:tile.y,from:-1,to:d,distance:q.distance+.5,length:.5,keys,infected});
     maxDistance=Math.max(maxDistance,q.distance+1);
     if(next&&openings(next).includes((d+2)%4)){
      edges.push({ax:q.x,ay:q.y,bx:nx,by:ny,keys,infected});
      queue.push({x:nx,y:ny,from:(d+2)%4,keys,infected,antivirusPrimed,prev:tile,distance:q.distance+1});
     }else dead.push({x:q.x,y:q.y,d,reason:'open-end',keys,infected});
    }
   }
   continue;
  }
  if(tile.t==='stub'){
   traces.push({x:tile.x,y:tile.y,from:q.from,to:-1,distance:q.distance,length:.5,keys,infected});
   maxDistance=Math.max(maxDistance,q.distance+.5);
   dead.push({x:q.x,y:q.y,d:q.from,reason:'stub',keys,infected});
   edges.push({ax:q.prev.x,ay:q.prev.y,bx:q.x,by:q.y,keys,infected});
   continue;
  }
  if(tile.t==='portal'){
   const mate=portalPairs.get(coord(tile.x,tile.y));
   if(!mate){
    dead.push({x:q.x,y:q.y,d:q.from,reason:'invalid-portal-pair',portalId:tile.portalId,keys,infected});
    continue;
   }
   portalActivated.add(coord(tile.x,tile.y));
   portalActivated.add(coord(mate.x,mate.y));
   const mateOps=openings(mate);
   if(mateOps.length!==1){
    dead.push({x:mate.x,y:mate.y,d:-1,reason:'invalid-portal-opening',portalId:tile.portalId,keys,infected});
    continue;
   }
   const exitDir=mateOps[0],nx=mate.x+DX[exitDir],ny=mate.y+DY[exitDir],next=map.get(coord(nx,ny));
   const nextDistance=q.distance+1;
   traces.push({x:tile.x,y:tile.y,from:q.from,to:-1,distance:q.distance,length:.5,keys,infected,portalId:tile.portalId});
   traces.push({x:mate.x,y:mate.y,from:-1,to:exitDir,distance:q.distance+.5,length:.5,keys,infected,portalId:tile.portalId});
   portalTransitions.push({from:{x:tile.x,y:tile.y},to:{x:mate.x,y:mate.y},exit:{x:nx,y:ny},portalId:tile.portalId,keys,infected});
   // The portal hop is a real edge in the logical network graph.
   edges.push({ax:tile.x,ay:tile.y,bx:mate.x,by:mate.y,keys,infected,portal:true,portalId:tile.portalId});
   maxDistance=Math.max(maxDistance,nextDistance);
   edges.push({ax:q.prev.x,ay:q.prev.y,bx:q.x,by:q.y,keys,infected});
   if(next&&openings(next).includes((exitDir+2)%4)){
    edges.push({ax:mate.x,ay:mate.y,bx:nx,by:ny,keys,infected});
    queue.push({x:nx,y:ny,from:(exitDir+2)%4,keys,infected,antivirusPrimed,prev:mate,distance:nextDistance});
   }else{
    dead.push({x:mate.x,y:mate.y,d:exitDir,reason:'portal-exit-open-end',keys,infected});
   }
   continue;
  }
  // Crosses are two independent straight channels; tee branches copy state.
  const exits=ops.filter(d=>d!==q.from);
  for(const d of exits){
   const nx=q.x+DX[d],ny=q.y+DY[d],next=map.get(coord(nx,ny)),length=tile.t==='corner'?Math.PI/4:1;
   traces.push({x:tile.x,y:tile.y,from:q.from,to:d,distance:q.distance,length,keys,infected});
   const nextDistance=q.distance+length;
   maxDistance=Math.max(maxDistance,nextDistance);
   if(next&&openings(next).includes((d+2)%4)){
    edges.push({ax:q.x,ay:q.y,bx:nx,by:ny,keys,infected});
    queue.push({x:nx,y:ny,from:(d+2)%4,keys,infected,antivirusPrimed,prev:tile,distance:nextDistance});
   }else dead.push({x:q.x,y:q.y,d,reason:'open-end',keys,infected});
  }
 }
 return result();
}
function toggleGates(level,linkId){
 const tiles=(level.tiles||[]).map(t=>({...t}));
 const linked=tiles.filter(t=>t.t==='gate'&&t.linkId===linkId);
 if(!linked.length)return {...level,tiles};
 const nextOpen=linked.some(t=>t.open===false);
 for(const gate of linked){
  if(gate.moveTo){
   const home={x:Number(gate.homeX??gate.x),y:Number(gate.homeY??gate.y)};
   const dest={x:gate.moveTo.x,y:gate.moveTo.y};
   if(nextOpen){
    gate.homeX=home.x;gate.homeY=home.y;
    const homeWire={x:home.x,y:home.y,t:gate.homeTileType||'corner',rot:gate.homeRot??gate.rot,sol:gate.homeSol??gate.sol};
    const index=tiles.indexOf(gate);tiles[index]=homeWire;
    const occupied=tiles.findIndex(t=>t.x===dest.x&&t.y===dest.y);
    if(occupied>=0)tiles.splice(occupied,1);
    const moved={...gate,x:dest.x,y:dest.y,wire:gate.moveWire||gate.wire,rot:gate.moveRot??gate.rot,sol:gate.moveSol??gate.sol,open:true};
    tiles.push(moved);
   }else{
    const index=tiles.indexOf(gate);
    const occupied=tiles.findIndex(t=>t.x===home.x&&t.y===home.y);
    if(occupied>=0)tiles.splice(occupied,1);
    const moved={...gate,x:home.x,y:home.y,wire:gate.homeWire||'corner',rot:gate.homeRot??gate.rot,sol:gate.homeSol??gate.sol,open:false};
    delete moved.homeX;delete moved.homeY;
    tiles[index]=moved;
    if(!tiles.some(t=>t.x===dest.x&&t.y===dest.y))tiles.push({x:dest.x,y:dest.y,t:'empty',slot:true});
   }
  }else gate.open=nextOpen;
 }
 return {...level,tiles};
}
function toggleSwitch(level,x,y){
 const sw=(level.tiles||[]).find(t=>t.x===x&&t.y===y&&t.t==='switch');
 if(!sw||sw.linkId===undefined)return {...level,tiles:(level.tiles||[]).map(t=>({...t}))};
 return toggleGates(level,sw.linkId);
}
window.NL_SIM={DIR,DX,DY,openings,validatePortals,simulate,toggleGates,toggleSwitch};
})();
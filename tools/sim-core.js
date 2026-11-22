(() => {
'use strict';
const DIR={N:0,E:1,S:2,W:3},DX=[0,1,0,-1],DY=[-1,0,1,0];
const BASE={straight:[1,3],corner:[0,1],tee:[0,1,3],cross:[0,1,2,3],stub:[0]};
function wireType(tile){return tile.t==='gate'?(tile.wire||'straight'):tile.t;}
function openings(tile){
 if(!tile)return [];
 if(tile.t==='source'||tile.t==='target')return [0,1,2,3];
 if(tile.t==='empty'||tile.t==='obstacle'||(tile.t==='gate'&&tile.open===false))return [];
 const base=BASE[wireType(tile)];if(!base)return [];
 const rot=((Number.isInteger(tile.rot)?tile.rot:0)%4+4)%4;
 return base.map(d=>(d+rot)%4);
}
function bit(tile){const id=Number.isInteger(tile.keyId)&&tile.keyId>0?tile.keyId:1;return (1<<(id-1))>>>0;}
function simulate(level){
 const map=new Map(),coord=(x,y)=>x+','+y;
 for(const tile of level.tiles||[])map.set(coord(tile.x,tile.y),tile);
 const source=(level.tiles||[]).find(t=>t.t==='source');
 const targets=(level.tiles||[]).filter(t=>t.t==='target');
 const queue=[],visited=new Set(),edges=[],traces=[],reached=new Set(),rejectedTargets=[],dead=[],hits=[],passedHackers=[];
 let maxDistance=0;
 if(!source)return {won:false,edges,traces,reached,rejectedTargets,dead,hits,passedHackers,visited,maxDistance,collectedKeys:0};
 for(const d of openings(source)){
  const nx=source.x+DX[d],ny=source.y+DY[d],next=map.get(coord(nx,ny));
  if(next&&openings(next).includes((d+2)%4)){
   queue.push({x:nx,y:ny,from:(d+2)%4,keys:0,infected:false,prev:source,distance:.5});
   traces.push({x:source.x,y:source.y,from:-1,to:d,distance:0,length:.5,keys:0,infected:false});
  }else dead.push({x:source.x,y:source.y,d,reason:'open-end'});
 }
 let collectedKeys=0;
 while(queue.length){
  const q=queue.shift(),tile=map.get(coord(q.x,q.y));if(!tile)continue;
  const stateKey=[q.x,q.y,q.from,q.keys,q.infected?1:0].join(',');
  if(visited.has(stateKey))continue;
  visited.add(stateKey);
  const ops=openings(tile);
  if(!ops.includes(q.from)){dead.push({x:q.x,y:q.y,d:q.from,reason:'no-opening'});continue;}
  if(tile.t==='empty'||tile.t==='obstacle'||(tile.t==='gate'&&tile.open===false)){
   dead.push({x:q.x,y:q.y,d:q.from,reason:tile.t==='gate'?'closed-gate':'blocked'});continue;
  }
  let keys=q.keys>>>0,infected=!!q.infected;
  const overlay=tile.over||tile.overlay||null;
  if(overlay==='hacker'||overlay?.type==='hacker'){
   const required=Number.isInteger(tile.keyId)?tile.keyId:(Number.isInteger(overlay.keyId)?overlay.keyId:1);
   if(!(keys&bit({keyId:required}))){hits.push({x:q.x,y:q.y,keyId:required,keys,infected});dead.push({x:q.x,y:q.y,d:q.from,reason:'hacker',keys,infected});continue;}
   passedHackers.push({x:q.x,y:q.y,keyId:required,keys,infected});
  }
  if(overlay==='key'||overlay?.type==='key'){keys=(keys|bit({keyId:Number.isInteger(tile.keyId)?tile.keyId:(Number.isInteger(overlay.keyId)?overlay.keyId:1)}))>>>0;collectedKeys|=keys;}
  if(overlay==='virus'||overlay?.type==='virus')infected=true;
  if(overlay==='antivirus'||overlay?.type==='antivirus')infected=false;
  if(tile.t==='target'){
   if(infected)rejectedTargets.push({x:tile.x,y:tile.y,keys,infected:true});
   else reached.add(coord(tile.x,tile.y));
   traces.push({x:tile.x,y:tile.y,from:q.from,to:-1,distance:q.distance,length:.5,keys,infected});
   maxDistance=Math.max(maxDistance,q.distance+.5);
   edges.push({ax:q.prev.x,ay:q.prev.y,bx:q.x,by:q.y,keys,infected});
   continue;
  }
  if(tile.t==='stub'){
   traces.push({x:tile.x,y:tile.y,from:q.from,to:-1,distance:q.distance,length:.5,keys,infected});
   maxDistance=Math.max(maxDistance,q.distance+.5);
   dead.push({x:q.x,y:q.y,d:q.from,reason:'stub',keys,infected});
   edges.push({ax:q.prev.x,ay:q.prev.y,bx:q.x,by:q.y,keys,infected});
   continue;
  }
  // Crosses are two independent straight channels; tee branches copy state.
  const exits=tile.t==='cross'?[(q.from+2)%4]:ops.filter(d=>d!==q.from);
  for(const d of exits){
   const nx=q.x+DX[d],ny=q.y+DY[d],next=map.get(coord(nx,ny)),length=tile.t==='corner'?Math.PI/4:(tile.t==='source'||tile.t==='target'?0.5:1);
   traces.push({x:tile.x,y:tile.y,from:q.from,to:d,distance:q.distance,length,keys,infected});
   const nextDistance=q.distance+length;
   maxDistance=Math.max(maxDistance,nextDistance);
   if(next&&openings(next).includes((d+2)%4)){
    edges.push({ax:q.x,ay:q.y,bx:nx,by:ny,keys,infected});
    queue.push({x:nx,y:ny,from:(d+2)%4,keys,infected,prev:tile,distance:nextDistance});
   }else dead.push({x:q.x,y:q.y,d,reason:'open-end',keys,infected});
  }
  if(tile.t==='gate'&&tile.open!==false){} // open gate behaves as its wire type.
 }
 return {won:targets.length>0&&targets.every(t=>reached.has(coord(t.x,t.y))),edges,traces,reached,rejectedTargets,dead,hits,passedHackers,visited,maxDistance,collectedKeys};
}
function toggleGates(level,linkId){
 const tiles=(level.tiles||[]).map(t=>({...t}));
 const linked=tiles.filter(t=>t.t==='gate'&&t.linkId===linkId);
 if(!linked.length)return {...level,tiles};
 const nextOpen=linked.some(t=>t.open===false);
 for(const t of linked)t.open=nextOpen;
 return {...level,tiles};
}
function toggleSwitch(level,x,y){
 const sw=(level.tiles||[]).find(t=>t.x===x&&t.y===y&&t.t==='switch');
 if(!sw||sw.linkId===undefined)return {...level,tiles:(level.tiles||[]).map(t=>({...t}))};
 return toggleGates(level,sw.linkId);
}
window.NL_CORE_SIM={DIR,DX,DY,openings,simulate,toggleGates,toggleSwitch};
})();
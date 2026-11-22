(() => {
'use strict';
const DIR={N:0,E:1,S:2,W:3}, DX=[0,1,0,-1], DY=[-1,0,1,0];
const BASE={straight:[1,3],corner:[0,1],tee:[0,1,3],stub:[0]};
function openings(tile){
 if(tile.t==='source'||tile.t==='target')return [0,1,2,3];
 if(tile.t==='empty'||tile.t==='obstacle')return [];
 const base=BASE[tile.t];if(!base)return [];
 const r=(tile.rot||0)%4;return base.map(d=>(d+r)%4);
}
function segmentLength(tile){
 if(tile.t==='corner')return Math.PI/2;
 if(tile.t==='source'||tile.t==='target')return .5;
 return 2;
}
function simulate(level){
 const map=new Map(),key=(x,y)=>x+','+y;
 for(const t of level.tiles)map.set(key(t.x,t.y),t);
 const source=level.tiles.find(t=>t.t==='source'),targets=level.tiles.filter(t=>t.t==='target');
 const queue=[],visited=new Set(),edges=[],traces=[],reached=new Set(),dead=[];
 let maxDistance=0;
 if(!source)return {won:false,edges,traces,reached,dead,visited,maxDistance};
 const sourceOpen=openings(source);
 for(const d of sourceOpen){
  const nx=source.x+DX[d],ny=source.y+DY[d],n=map.get(key(nx,ny));
  if(n&&openings(n).includes((d+2)%4)){
   traces.push({x:source.x,y:source.y,from:-1,to:d,distance:0,length:.5});
   queue.push({x:nx,y:ny,from:(d+2)%4,prev:source,distance:.5});
  }else dead.push({x:source.x,y:source.y,d});
 }
 while(queue.length){
  const q=queue.shift(),k=q.x+','+q.y+','+q.from;
  if(visited.has(k))continue;
  visited.add(k);
  const tile=map.get(key(q.x,q.y));if(!tile)continue;
  const ops=openings(tile);
  if(!ops.includes(q.from)){dead.push({x:q.x,y:q.y,d:q.from});continue;}
  if(tile.t==='target'){
   reached.add(key(tile.x,tile.y));
   traces.push({x:tile.x,y:tile.y,from:q.from,to:-1,distance:q.distance,length:.5});
   maxDistance=Math.max(maxDistance,q.distance+.5);
   edges.push({ax:q.prev.x,ay:q.prev.y,bx:q.x,by:q.y});
   continue;
  }
  if(tile.t==='stub'){
   traces.push({x:tile.x,y:tile.y,from:q.from,to:-1,distance:q.distance,length:.5});
   maxDistance=Math.max(maxDistance,q.distance+.5);
   dead.push({x:q.x,y:q.y,d:q.from});
   continue;
  }
  const exits=ops.filter(d=>d!==q.from);
  for(const d of exits){
   const nx=q.x+DX[d],ny=q.y+DY[d],n=map.get(key(nx,ny));
   const len=segmentLength(tile);
   traces.push({x:q.x,y:q.y,from:q.from,to:d,distance:q.distance,length:len});
   if(n&&openings(n).includes((d+2)%4)){
    edges.push({ax:q.x,ay:q.y,bx:nx,by:ny});
    const nextDistance=q.distance+len;
    maxDistance=Math.max(maxDistance,nextDistance);
    queue.push({x:nx,y:ny,from:(d+2)%4,prev:tile,distance:nextDistance});
   }else{
    maxDistance=Math.max(maxDistance,q.distance+len);
    dead.push({x:q.x,y:q.y,d});
   }
  }
 }
 return {won:targets.length>0&&targets.every(t=>reached.has(key(t.x,t.y))),edges,traces,reached,dead,visited,maxDistance};
}
window.NL_SIM={DIR,DX,DY,openings,simulate};
})();
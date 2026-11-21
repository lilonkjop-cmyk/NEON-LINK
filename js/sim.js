(() => {
'use strict';
const DIR={N:0,E:1,S:2,W:3}, DX=[0,1,0,-1], DY=[-1,0,1,0];
const BASE={straight:[1,3],corner:[0,1]};
function openings(tile){
 if(tile.t==='source'||tile.t==='target')return [0,1,2,3];
 if(tile.t==='empty'||tile.t==='obstacle')return [];
 if(tile.t!=='straight'&&tile.t!=='corner')return [];
 const base=BASE[tile.t],r=(tile.rot||0)%4;return base.map(d=>(d+r)%4);
}
function simulate(level){
 const map=new Map(),key=(x,y)=>x+','+y;
 for(const t of level.tiles)map.set(key(t.x,t.y),t);
 const source=level.tiles.find(t=>t.t==='source'),targets=level.tiles.filter(t=>t.t==='target');
 const queue=[],visited=new Set(),edges=[],reached=new Set(),dead=[];
 if(!source)return {won:false,edges,reached,dead};
 const sourceOpen=openings(source);
 for(const d of sourceOpen){const nx=source.x+DX[d],ny=source.y+DY[d],n=map.get(key(nx,ny));if(n)queue.push({x:nx,y:ny,from:(d+2)%4,prev:source});else dead.push({x:source.x,y:source.y,d});}
 while(queue.length){
  const q=queue.shift(),k=q.x+','+q.y+','+q.from;if(visited.has(k))continue;visited.add(k);
  const tile=map.get(key(q.x,q.y));if(!tile)continue;
  const ops=openings(tile);if(!ops.includes(q.from)){dead.push({x:q.x,y:q.y,d:q.from});continue;}
  if(tile.t==='target'){reached.add(key(tile.x,tile.y));edges.push({ax:q.prev.x,ay:q.prev.y,bx:q.x,by:q.y});continue;}
  const exits=ops.filter(d=>d!==q.from);
  for(const d of exits){
   const nx=q.x+DX[d],ny=q.y+DY[d],n=map.get(key(nx,ny));
   if(n&&openings(n).includes((d+2)%4)){edges.push({ax:q.x,ay:q.y,bx:nx,by:ny});queue.push({x:nx,y:ny,from:(d+2)%4,prev:tile});}
   else dead.push({x:q.x,y:q.y,d});
  }
 }
 return {won:targets.length>0&&targets.every(t=>reached.has(key(t.x,t.y))),edges,reached,dead,visited};
}
window.NL_SIM={DIR,DX,DY,openings,simulate};
})();
(() => {
'use strict';
const DIR={N:0,E:1,S:2,W:3}, DX=[0,1,0,-1], DY=[-1,0,1,0];
const BASE={straight:[1,3],corner:[0,1],tee:[0,1,3],cross:[0,1,2,3],stub:[0]};
const ENDPOINT_BASE={single:[0],tee:[0,1,3],cross:[0,1,2,3]};
function openings(tile){
 if(tile.t==='source'||tile.t==='target'){
  const base=ENDPOINT_BASE[tile.endpointShape];
  if(!base)return [0,1,2,3];
  const r=((Number.isInteger(tile.rot)?tile.rot:0)%4+4)%4;
  return base.map(d=>(d+r)%4);
 }
 if(tile.t==='empty'||tile.t==='obstacle')return [];
 const base=BASE[tile.t];if(!base)return [];
 const r=((Number.isInteger(tile.rot)?tile.rot:0)%4+4)%4;return base.map(d=>(d+r)%4);
}
function segmentLength(tile){
 if(tile.t==='corner')return Math.PI/4;
 if(tile.t==='cross')return 1;
 if(tile.t==='source'||tile.t==='target'||tile.t==='stub')return .5;
 return 1;
}
function keyBit(tile){
 const id=Number.isInteger(tile.keyId)&&tile.keyId>0?tile.keyId:1;
 return (1<<(id-1))>>>0;
}
function simulate(level){
 const map=new Map(),key=(x,y)=>x+','+y;
 for(const t of level.tiles)map.set(key(t.x,t.y),t);
 const source=level.tiles.find(t=>t.t==='source'),targets=level.tiles.filter(t=>t.t==='target');
 const keyCount=level.tiles.filter(t=>t.over==='key').length;
 if(!source)return {won:false,edges:[],traces:[],reached:new Set(),dead:[],hits:[],passedHackers:[],visited:new Set(),maxDistance:0,collectedKeys:0};
 let globalKeys=0,result=null;
 // Repeat only when a newly reached key is discovered. This lets a key on one
 // tee branch unlock a hacker on another branch during the same signal run.
 for(let pass=0;pass<=keyCount;pass++){
  const queue=[],visited=new Set(),edges=[],traces=[],reached=new Set(),dead=[],hits=[],passedHackers=[];
  let maxDistance=0,foundKeys=globalKeys;
  for(const d of openings(source)){
   const nx=source.x+DX[d],ny=source.y+DY[d],n=map.get(key(nx,ny));
   if(n&&openings(n).includes((d+2)%4)){
    traces.push({x:source.x,y:source.y,from:-1,to:d,distance:0,length:.5});
    queue.push({x:nx,y:ny,from:(d+2)%4,prev:source,distance:.5});
   }else dead.push({x:source.x,y:source.y,d});
  }
  while(queue.length){
   const q=queue.shift(),tile=map.get(key(q.x,q.y));if(!tile)continue;
   const k=q.x+','+q.y+','+q.from;
   if(visited.has(k))continue;
   visited.add(k);
   const ops=openings(tile);
   if(!ops.includes(q.from)){dead.push({x:q.x,y:q.y,d:q.from});continue;}
   if(tile.t==='obstacle'||tile.t==='empty'||(tile.t==='gate'&&tile.open===false)){
    dead.push({x:q.x,y:q.y,d:q.from});continue;
   }
   // A key is collected when the signal reaches its connected wire tile.
   // It becomes globally available on the next simulation pass, regardless
   // of which tee branch supplied it.
   if(tile.over==='key')foundKeys=(foundKeys|keyBit(tile))>>>0;
   if(tile.over==='virus'){dead.push({x:q.x,y:q.y,d:q.from,reason:'virus'});continue;}
   if(tile.over==='hacker'&&!(globalKeys&keyBit(tile))){
    hits.push({x:q.x,y:q.y,keyId:Number.isInteger(tile.keyId)&&tile.keyId>0?tile.keyId:1});
    dead.push({x:q.x,y:q.y,d:q.from,reason:'hacker'});continue;
   }
   if(tile.over==='hacker')passedHackers.push({x:q.x,y:q.y,keyId:Number.isInteger(tile.keyId)&&tile.keyId>0?tile.keyId:1});
   if(tile.t==='target'){
    reached.add(key(tile.x,tile.y));
    traces.push({x:tile.x,y:tile.y,from:q.from,to:-1,distance:q.distance,length:.5});
    maxDistance=Math.max(maxDistance,q.distance+.5);
    edges.push({ax:q.prev.x,ay:q.prev.y,bx:q.x,by:q.y});
    const shape=tile.endpointShape;
    if(shape==='tee'||shape==='cross'){
     const exits=shape==='cross'?[(q.from+2)%4]:ops.filter(d=>d!==q.from);
     for(const d of exits){
      const nx=q.x+DX[d],ny=q.y+DY[d],n=map.get(key(nx,ny));
      traces.push({x:tile.x,y:tile.y,from:-1,to:d,distance:q.distance+.5,length:.5});
      maxDistance=Math.max(maxDistance,q.distance+1);
      if(n&&openings(n).includes((d+2)%4)){
       edges.push({ax:q.x,ay:q.y,bx:nx,by:ny});
       queue.push({x:nx,y:ny,from:(d+2)%4,prev:tile,distance:q.distance+1});
      }else dead.push({x:q.x,y:q.y,d});
     }
    }
    continue;
   }
   if(tile.t==='stub'){
    traces.push({x:tile.x,y:tile.y,from:q.from,to:-1,distance:q.distance,length:.5});
    maxDistance=Math.max(maxDistance,q.distance+.5);
    dead.push({x:q.x,y:q.y,d:q.from});
    continue;
   }
   // A cross is two independent straight channels: vertical and horizontal.
   const exits=tile.t==='cross'?[(q.from+2)%4]:ops.filter(d=>d!==q.from);
   for(const d of exits){
    const nx=q.x+DX[d],ny=q.y+DY[d],n=map.get(key(nx,ny)),len=segmentLength(tile);
    traces.push({x:tile.x,y:tile.y,from:q.from,to:d,distance:q.distance,length:len});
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
  result={won:targets.length>0&&targets.every(t=>reached.has(key(t.x,t.y))),edges,traces,reached,dead,hits,passedHackers,visited,maxDistance,collectedKeys:foundKeys};
  if(foundKeys===globalKeys)break;
  globalKeys=foundKeys;
 }
 return result;
}
window.NL_SIM={DIR,DX,DY,openings,simulate};
})();
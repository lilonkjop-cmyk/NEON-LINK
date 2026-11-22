(() => {
'use strict';
function makeLevel(id,cols,rows,path,wrongCount){
 const tiles=[];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)tiles.push({x,y,t:'empty'});
 function put(x,y,tile){const i=tiles.findIndex(t=>t.x===x&&t.y===y);tiles[i]=Object.assign({x,y},tile);}
 put(path[0][0],path[0][1],{t:'source'});
 put(path[path.length-1][0],path[path.length-1][1],{t:'target'});
 for(let i=1;i<path.length-1;i++){
  const p=path[i],a=path[i-1],b=path[i+1];
  const incoming=(direction(a,p)+2)%4,outgoing=direction(p,b);
  const type=incoming%2===outgoing%2?'straight':'corner';
  const base=type==='straight'?[1,3]:[0,1];
  let sol=0;
  for(let r=0;r<4;r++){const test=base.map(d=>(d+r)%4).sort().join(',');if(test===[incoming,outgoing].sort().join(',')){sol=r;break;}}
  let start=sol;
  if(i>=path.length-1-wrongCount)start=(sol+1)%4;
  else if(id===1)start=(sol+1)%4;
  put(p[0],p[1],{t:type,rot:start,sol});
 }
 return {id,cols,rows,world:Math.floor((id-1)/10),tiles};
}
function makeTeeLevel8(){
 const cols=5,rows=3,tiles=[];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)tiles.push({x,y,t:'empty'});
 function put(x,y,tile){const i=tiles.findIndex(t=>t.x===x&&t.y===y);tiles[i]=Object.assign({x,y},tile);}
 put(0,1,{t:'source'});
 put(4,1,{t:'target'});
 put(1,1,{t:'straight',rot:0,sol:0});
 put(2,1,{t:'tee',rot:1,sol:0});
 put(3,1,{t:'straight',rot:0,sol:0});
 return {id:8,cols,rows,world:0,tiles};
}
function makeStubLevel9(){
 const cols=5,rows=3,tiles=[];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)tiles.push({x,y,t:'empty'});
 function put(x,y,tile){const i=tiles.findIndex(t=>t.x===x&&t.y===y);tiles[i]=Object.assign({x,y},tile);}
 put(0,1,{t:'source'});
 put(4,1,{t:'target'});
 put(1,1,{t:'straight',rot:0,sol:0});
 put(2,1,{t:'tee',rot:1,sol:0});
 put(3,1,{t:'straight',rot:0,sol:0});
 put(2,2,{t:'stub',rot:0,sol:0});
 return {id:9,cols,rows,world:0,tiles};
}
function makeFinalLevel10(){
 const cols=5,rows=4,tiles=[];
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)tiles.push({x,y,t:'empty'});
 function put(x,y,tile){const i=tiles.findIndex(t=>t.x===x&&t.y===y);tiles[i]=Object.assign({x,y},tile);}
 const path=[[0,0],[1,0],[2,0],[2,1],[2,2],[3,2],[4,2],[4,1]];
 put(0,0,{t:'source'});
 put(4,1,{t:'target'});
 for(let i=1;i<path.length-1;i++){
  const p=path[i],a=path[i-1],b=path[i+1];
  const incoming=(direction(a,p)+2)%4,outgoing=direction(p,b);
  let type=incoming%2===outgoing%2?'straight':'corner';
  if(i===5)type='tee';
  const base=type==='straight'?[1,3]:(type==='corner'?[0,1]:[0,1,3]);
  let sol=0;
  for(let r=0;r<4;r++){
   const test=base.map(d=>(d+r)%4);
   if(test.includes(incoming)&&test.includes(outgoing)){sol=r;break;}
  }
  const solution=type==='tee'?0:sol;
  put(p[0],p[1],{t:type,rot:(solution+3)%4,sol:solution});
 }
 // The tee's third branch points north; the stub is a fixed terminal above it.
 put(3,1,{t:'stub',rot:2,sol:2});
 return {id:10,cols,rows,world:0,tiles};
}
function direction(a,b){const dx=b[0]-a[0],dy=b[1]-a[1];if(dx===1)return 1;if(dx===-1)return 3;if(dy===1)return 2;return 0;}
const levels=[
 makeLevel(1,5,1,[[0,0],[1,0],[2,0],[3,0],[4,0]],3),
 makeLevel(2,5,1,[[0,0],[1,0],[2,0],[3,0],[4,0]],2),
 makeLevel(3,5,2,[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]],3),
 makeLevel(4,4,3,[[0,0],[1,0],[2,0],[2,1],[2,2],[3,2]],3),
 makeLevel(5,4,3,[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]],3),
 makeLevel(6,5,3,[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1],[4,2]],4),
 makeLevel(7,5,3,[[0,0],[1,0],[2,0],[2,1],[3,1],[3,2],[4,2]],4),
 makeTeeLevel8(),
 makeStubLevel9(),
 makeFinalLevel10()
];
window.NL_LEVELS={manual:levels,get(id){return levels.find(l=>l.id===id)||levels[levels.length-1];}};
})();
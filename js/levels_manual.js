(() => {
'use strict';
const {DX,DY}=NL_SIM;
function makeLevel(id,cols,rows,path,wrongCount){
 const tiles=[],pathSet=new Set(path.map(p=>p[0]+','+p[1]));
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++)tiles.push({x,y,t:'empty'});
 function put(x,y,tile){const i=tiles.findIndex(t=>t.x===x&&t.y===y);tiles[i]=Object.assign({x,y},tile);}
 put(path[0][0],path[0][1],{t:'source'});
 put(path[path.length-1][0],path[path.length-1][1],{t:'target'});
 for(let i=1;i<path.length-1;i++){
  const p=path[i],a=path[i-1],b=path[i+1];
  const d1=direction(a,p),d2=direction(p,b),type=d1%2===d2%2?'straight':'corner';
  const base=type==='straight'?[1,3]:[0,1];
  let sol=0;
  for(let r=0;r<4;r++){const test=base.map(d=>(d+r)%4).sort().join(',');if(test===[d1,d2].sort().join(',')){sol=r;break;}}
  let start=sol;
  if(i>path.length-1-wrongCount)start=(sol+1)%4;
  else if(id===1)start=(sol+1)%4;
  put(p[0],p[1],{t:type,rot:start,sol});
 }
 return {id,cols,rows,world:Math.floor((id-1)/10),tiles};
}
function direction(a,b){const dx=b[0]-a[0],dy=b[1]-a[1];if(dx===1)return 1;if(dx===-1)return 3;if(dy===1)return 2;return 0;}
const levels=[
 makeLevel(1,5,1,[[0,0],[1,0],[2,0],[3,0],[4,0]],3),
 makeLevel(2,5,1,[[0,0],[1,0],[2,0],[3,0],[4,0]],2),
 makeLevel(3,5,2,[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]],3),
 makeLevel(4,4,3,[[0,0],[1,0],[2,0],[2,1],[2,2],[3,2]],3),
 makeLevel(5,4,3,[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]],3),
 makeLevel(6,5,3,[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1],[4,2]],4),
 makeLevel(7,5,3,[[0,0],[1,0],[2,0],[2,1],[3,1],[3,2],[4,2]],4)
];
window.NL_LEVELS={manual:levels,get(id){return levels.find(l=>l.id===id)||levels[levels.length-1];}};
})();
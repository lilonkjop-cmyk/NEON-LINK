(() => {
'use strict';
const DX=NL_SIM.DX,DY=NL_SIM.DY,BASE={straight:[1,3],corner:[0,1]},cache=new Map();
function profile(id){const p=NL_CONFIG.generator.profiles[id];if(!p)throw new Error('No profile for level '+id);return Object.assign({id,world:Math.floor((id-1)/10)},p);}
function seedFor(id,attempt){return (NL_RNG.hashSeed(String(id)+NL_CONFIG.generator.seedSalt)+attempt)>>>0;}
function shuffle(rng){const a=[0,1,2,3];for(let i=3;i>0;i--){const j=Math.floor(rng()*(i+1)),v=a[i];a[i]=a[j];a[j]=v;}return a;}
function buildPath(p,rng){
 const path=[{x:0,y:Math.floor(rng()*p.rows)}],used=new Set([path[0].x+','+path[0].y]),max=Math.min(p.cols*p.rows,p.maxPath);
 function walk(){const at=path[path.length-1];if(at.x===p.cols-1)return path.length>=p.minPath&&path.length<=p.maxPath;if(path.length>=max)return false;
  for(const d of shuffle(rng)){const n={x:at.x+DX[d],y:at.y+DY[d]},k=n.x+','+n.y;if(n.x<0||n.y<0||n.x>=p.cols||n.y>=p.rows||used.has(k))continue;if(n.x===p.cols-1&&(path.length+1<p.minPath||path.length+1>p.maxPath))continue;path.push(n);used.add(k);if(walk())return true;path.pop();used.delete(k);}
  return false;
 }
 return walk()?path.map(v=>({x:v.x,y:v.y})):null;
}
function direction(a,b){const dx=b.x-a.x,dy=b.y-a.y;return dx===1?1:dx===-1?3:dy===1?2:0;}
function typeFor(a,b,c){const incoming=(direction(a,b)+2)%4,outgoing=direction(b,c);return incoming%2===outgoing%2?'straight':'corner';}
function solution(type,a,b,c){const incoming=(direction(a,b)+2)%4,outgoing=direction(b,c);for(let r=0;r<4;r++){const ops=BASE[type].map(d=>(d+r)%4);if(ops.includes(incoming)&&ops.includes(outgoing))return r;}throw new Error('Missing solution orientation');}
function wrongRotation(type,sol,rng){const correct=BASE[type].map(d=>(d+sol)%4).sort().join(','),opts=[];for(let r=0;r<4;r++)if(BASE[type].map(d=>(d+r)%4).sort().join(',')!==correct)opts.push(r);return opts[Math.floor(rng()*opts.length)];}
function makeCandidate(id,attempt){
 const p=profile(id),rng=NL_RNG.mulberry32(seedFor(id,attempt)),path=buildPath(p,rng);if(!path)return null;
 const tiles=Array.from({length:p.cols*p.rows},(_,i)=>({x:i%p.cols,y:Math.floor(i/p.cols),t:'empty'})),put=(x,y,data)=>{tiles[y*p.cols+x]=Object.assign({x,y},data);};
 put(path[0].x,path[0].y,{t:'source'});const end=path[path.length-1];put(end.x,end.y,{t:'target'});
 const route=[];
 for(let i=1;i<path.length-1;i++){const at=path[i],t=typeFor(path[i-1],at,path[i+1]),sol=solution(t,path[i-1],at,path[i+1]);put(at.x,at.y,{t,rot:sol,sol});route.push(tiles[at.y*p.cols+at.x]);}
 const order=route.slice();for(let i=order.length-1;i>0;i--){const j=Math.floor(rng()*(i+1)),v=order[i];order[i]=order[j];order[j]=v;}
 for(let i=0;i<Math.min(route.length,p.minScrambled);i++)order[i].rot=wrongRotation(order[i].t,order[i].sol,rng);
 return {id,cols:p.cols,rows:p.rows,world:p.world,seed:seedFor(id,attempt),tiles};
}
function validate(level){
 const p=profile(level.id),solved={...level,tiles:level.tiles.map(t=>({...t,rot:Number.isInteger(t.sol)?t.sol:t.rot}))},startWon=NL_SIM.simulate(level).won,solvedWon=NL_SIM.simulate(solved).won;
 const scrambled=level.tiles.filter(t=>t.t==='straight'||t.t==='corner').filter(t=>NL_SIM.openings(t).slice().sort().join(',')!==NL_SIM.openings({...t,rot:t.sol}).slice().sort().join(',')).length;
 return {ok:solvedWon&&!startWon&&scrambled>=p.minScrambled,solvedWon,startWon,scrambled,minScrambled:p.minScrambled};
}
function cloneLevel(level){return {...level,tiles:level.tiles.map(tile=>({...tile}))};}
function generate(id){if(cache.has(id))return cloneLevel(cache.get(id));profile(id);for(let attempt=0;attempt<NL_CONFIG.generator.maxAttempts;attempt++){const level=makeCandidate(id,attempt);if(level&&validate(level).ok){cache.set(id,level);return cloneLevel(level);}}throw new Error('Unable to generate valid level '+id+' after '+NL_CONFIG.generator.maxAttempts+' attempts');}
function clearCache(){cache.clear();}
window.NL_GENERATOR={profile,seedFor,generate,validate,clearCache};
})();
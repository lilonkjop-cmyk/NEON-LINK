(() => {
'use strict';
const canvas=document.getElementById('screen'),saved=NL_STORAGE.load(),query=new URLSearchParams(location.search);
let tutorial21Seen=saved.tutorial21Seen===true;
const state={level:null,sim:null,phase:'play',phaseAt:0,sound:saved.sound,won:false,debug:query.get('debug')==='1',fps:0,seed:null,tutorial:null};
let raf=0,fpsFrames=0,fpsStamp=0;
function loadLevel(id){
 state.level=NL_LEVELS.get(id);
 if(!state.level)throw new Error('Missing fixed campaign level '+id+' in js/levels.js.');
 state.tutorial=id===21&&!tutorial21Seen?{active:true,step:0}:null;
 state.seed=state.level.seed||0;
 state.phase='play';state.phaseAt=performance.now();state.levelPulseStartedAt=performance.now();state.won=false;refresh();
}
function refresh(){
 // Reconcile linked gates against the current signal graph until the board is stable.
 // This also closes a moved gate immediately when its switch loses all incoming power.
 const signalSwitches=state.level.tiles.filter(t=>t.t==='switch'&&t.linkId!==undefined);
 const maxPasses=Math.max(2,signalSwitches.length+2);
 for(let pass=0;pass<maxPasses;pass++){
  state.sim=NL_SIM.simulate(state.level);
  let changed=false;
  const links=new Map();
  for(const sw of signalSwitches){
   const key=sw.x+','+sw.y+',';
   const powered=!!(state.sim.visited&&Array.from(state.sim.visited).some(v=>v.startsWith(key)));
   links.set(sw.linkId,(links.get(sw.linkId)||false)||powered);
  }
  for(const [linkId,powered] of links){
   const gate=state.level.tiles.find(t=>t.t==='gate'&&t.linkId===linkId);
   const sw=signalSwitches.find(t=>t.linkId===linkId);
   if(gate&&sw&&(gate.open===true)!==powered){
    state.level=NL_SIM.setSwitchSignal(state.level,sw.x,sw.y,powered);
    changed=true;
   }
  }
  if(!changed)break;
 }
 state.sim=NL_SIM.simulate(state.level);
 if(state.sim.won&&state.phase==='play'){state.won=true;state.phase='win';state.phaseAt=performance.now();}
}
function rotate(t){if(t.locked)return;t.rot=(t.rot+1)%4;const l=NL_RENDER.layout();NL_RENDER.ring((l?.x||0)+(t.x+.5)*(l?.tile||50),(l?.y||0)+(t.y+.5)*(l?.tile||50),performance.now());refresh();}
function restart(){loadLevel(state.level.id);}
function toggleSwitch(t){state.level=NL_SIM.toggleSwitch(state.level,t.x,t.y);const l=NL_RENDER.layout();NL_RENDER.ring((l?.x||0)+(t.x+.5)*(l?.tile||50),(l?.y||0)+(t.y+.5)*(l?.tile||50),performance.now());refresh();}
function sound(){state.sound=!state.sound;NL_AUDIO.setMuted(!state.sound);NL_STORAGE.save({level:state.level.id,sound:state.sound,tutorial21Seen});}
function tutorialNext(){if(!state.tutorial?.active)return;if(state.tutorial.step<2){state.tutorial.step++;return;}state.tutorial.active=false;tutorial21Seen=true;NL_STORAGE.save({level:state.level.id,sound:state.sound,tutorial21Seen});refresh();}
function update(now){if(state.phase==='win'&&now-state.phaseAt>=NL_CONFIG.WIN_TRAVEL_MS){state.phase='next';state.phaseAt=now;}else if(state.phase==='next'&&now-state.phaseAt>=NL_CONFIG.NEXT_LEVEL_MS){const next=state.level.id+1;if(next>NL_CONFIG.CONTENT_MAX_LEVEL){state.phase='complete';state.phaseAt=now;}else{NL_STORAGE.save({level:next,sound:state.sound,tutorial21Seen});loadLevel(next);}}}
function frame(now){
 if(document.hidden){raf=0;return;}
 if(!fpsStamp)fpsStamp=now;fpsFrames++;
 if(now-fpsStamp>=500){state.fps=Math.round(fpsFrames*1000/(now-fpsStamp));fpsFrames=0;fpsStamp=now;}
 update(now);NL_RENDER.render(state,now);raf=requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}else if(!raf){fpsStamp=performance.now();fpsFrames=0;raf=requestAnimationFrame(frame);}});
NL_RENDER.init(canvas);NL_INPUT.bind(canvas,()=>state,{restart,sound,rotate,toggleSwitch,tutorialNext});
const requested=Number(query.get('level')),startLevel=Number.isInteger(requested)&&requested>=1&&requested<=NL_CONFIG.CONTENT_MAX_LEVEL?requested:Math.min(saved.level,NL_CONFIG.CONTENT_MAX_LEVEL);
loadLevel(startLevel);NL_AUDIO.setMuted(!state.sound);fpsStamp=performance.now();raf=requestAnimationFrame(frame);
})();
(() => {
'use strict';
const canvas=document.getElementById('screen'),saved=NL_STORAGE.load(),query=new URLSearchParams(location.search);
const state={level:null,sim:null,phase:'play',phaseAt:0,sound:saved.sound,won:false,debug:query.get('debug')==='1',fps:0,seed:null};
let raf=0,fpsFrames=0,fpsStamp=0;
function loadLevel(id){
 state.level=NL_LEVELS.get(id);
 if(!state.level)throw new Error('Missing fixed campaign level '+id+' in js/levels.js.');
 state.seed=state.level.seed||0;
 // Campaign-specific tutorials must be initialized whenever a level is entered,
 // including direct level selection and automatic progression.
 state.guide=id===16?{kind:'steps',steps:[14,14,10,11,16,3,3,3],index:0,text:'PORTALS send signals across the board. Follow the arrows: one receives, the other sends. Portals can be facing the wrong way — rotate them.'}
  :id===21?{kind:'timed',started:performance.now(),duration:10000,text:'KEY unlocks the matching lock. HACKER blocks the signal — get the key first. You can still rotate the wire under the hacker. Connect BOTH routers.'}
  :id===31?{kind:'steps',steps:[3,11,21,21,21,30,30,38,38,38,46,46,46,47],index:0,text:'VIRUS lets the signal through, but infects routers. Watch the infection spread, then find a path around the virus.'}
  :id===32?{kind:'timed',started:performance.now(),duration:10000,text:'ANTIVIRUS protects the network. Route the signal through it to keep the connection going.'}
  :id===36?{kind:'timed',started:performance.now(),duration:10000,text:'Connect the signal to the LEVER to open the GATE.'}
  :null;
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
function sound(){state.sound=!state.sound;NL_AUDIO.setMuted(!state.sound);NL_STORAGE.save({level:state.level.id,sound:state.sound});}
function update(now){if(state.guide&&state.guide.kind==='timed'&&now-state.guide.started>=state.guide.duration)state.guide=null;if(state.phase==='win'&&now-state.phaseAt>=NL_CONFIG.WIN_TRAVEL_MS){state.phase='next';state.phaseAt=now;}else if(state.phase==='next'&&now-state.phaseAt>=NL_CONFIG.NEXT_LEVEL_MS){const next=state.level.id+1;if(next>NL_CONFIG.CONTENT_MAX_LEVEL){state.phase='complete';state.phaseAt=now;}else{NL_STORAGE.save({level:next,sound:state.sound});loadLevel(next);}}}
function frame(now){
 if(document.hidden){raf=0;return;}
 if(!fpsStamp)fpsStamp=now;fpsFrames++;
 if(now-fpsStamp>=500){state.fps=Math.round(fpsFrames*1000/(now-fpsStamp));fpsFrames=0;fpsStamp=now;}
 update(now);NL_RENDER.render(state,now);raf=requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}else if(!raf){fpsStamp=performance.now();fpsFrames=0;raf=requestAnimationFrame(frame);}});
NL_RENDER.init(canvas);NL_INPUT.bind(canvas,()=>state,{restart,sound,rotate,toggleSwitch});
const requested=Number(query.get('level')),startLevel=Number.isInteger(requested)&&requested>=1&&requested<=NL_CONFIG.CONTENT_MAX_LEVEL?requested:Math.min(saved.level,NL_CONFIG.CONTENT_MAX_LEVEL);
loadLevel(startLevel);NL_AUDIO.setMuted(!state.sound);fpsStamp=performance.now();raf=requestAnimationFrame(frame);
})();
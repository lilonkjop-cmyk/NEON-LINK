(() => {
'use strict';
const canvas=document.getElementById('screen'),saved=NL_STORAGE.load();
const state={level:null,sim:null,phase:'play',phaseAt:0,sound:saved.sound,won:false};
let last=0,raf=0;
function loadLevel(id){state.level=NL_LEVELS.get(id);state.phase='play';state.phaseAt=performance.now();state.levelPulseStartedAt=performance.now();state.won=false;refresh();}
function refresh(){state.sim=NL_SIM.simulate(state.level);if(state.sim.won&&state.phase==='play'){state.won=true;state.phase='win';state.phaseAt=performance.now();}}
function rotate(t){t.rot=(t.rot+1)%4;NL_FX.ring((NL_RENDER.layout()?.x||0)+(t.x+.5)*(NL_RENDER.layout()?.tile||50),(NL_RENDER.layout()?.y||0)+(t.y+.5)*(NL_RENDER.layout()?.tile||50),performance.now());refresh();}
function restart(){loadLevel(state.level.id);}
function sound(){state.sound=!state.sound;NL_AUDIO.setMuted(!state.sound);NL_STORAGE.save({level:state.level.id,sound:state.sound});}
function update(now){if(state.phase==='win'&&now-state.phaseAt>=NL_CONFIG.WIN_TRAVEL_MS){state.phase='stars';state.phaseAt=now;}else if(state.phase==='stars'&&now-state.phaseAt>=NL_CONFIG.STAR_GAP_MS*2+220){state.phase='next';state.phaseAt=now;}else if(state.phase==='next'&&now-state.phaseAt>=NL_CONFIG.NEXT_LEVEL_MS){const next=state.level.id+1;if(next>7){state.phase='complete';state.phaseAt=now;}else{NL_STORAGE.save({level:next,sound:state.sound});loadLevel(next);}}}
function frame(now){if(document.hidden){raf=0;return;}last=now;update(now);NL_RENDER.render(state,now);raf=requestAnimationFrame(frame);}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}else if(!raf){last=performance.now();raf=requestAnimationFrame(frame);}});
NL_RENDER.init(canvas);NL_INPUT.bind(canvas,()=>state,{restart,sound,rotate});
const requestedLevel=Number(new URLSearchParams(location.search).get('level'));const startLevel=Number.isInteger(requestedLevel)&&requestedLevel>=1&&requestedLevel<=7?requestedLevel:Math.min(saved.level,7);loadLevel(startLevel);NL_AUDIO.setMuted(!state.sound);last=performance.now();raf=requestAnimationFrame(frame);
})();
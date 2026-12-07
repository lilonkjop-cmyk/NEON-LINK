(async () => {
'use strict';
await NL_STORAGE.init();
const canvas=document.getElementById('screen'),bootScreen=document.getElementById('boot-screen'),bootStartedAt=performance.now(),saved=NL_STORAGE.load(),query=new URLSearchParams(location.search);
const state={level:null,sim:null,phase:'play',phaseAt:0,sound:saved.sound,music:saved.music!==false,settingsOpen:false,levelSelectOpen:false,campaignComplete:saved.campaignComplete===true,lang:saved.lang==='ru'?'ru':'en',won:false,debug:query.get('debug')==='1',fps:0,seed:null};
let raf=0,fpsFrames=0,fpsStamp=0;
let cgGameplayActive=false;
function syncCrazyGameplay(){
 const game=window.CrazyGames&&window.CrazyGames.SDK&&window.CrazyGames.SDK.game;
 if(!game)return;
 const shouldBeActive=state.phase==='play'&&!state.settingsOpen;
 if(shouldBeActive===cgGameplayActive)return;
 try{
  if(shouldBeActive&&typeof game.gameplayStart==='function')game.gameplayStart();
  else if(!shouldBeActive&&typeof game.gameplayStop==='function')game.gameplayStop();
  cgGameplayActive=shouldBeActive;
 }catch(e){console.warn('NEON LINK: CrazyGames gameplay event failed.',e);}
}
function updateBootLanguage(established=false){if(!bootScreen)return;const ru=state.lang==='ru',caption=bootScreen.querySelector('.boot-caption'),subcaption=bootScreen.querySelector('.boot-subcaption');if(caption)caption.textContent=ru?(established?'СОЕДИНЕНИЕ УСТАНОВЛЕНО':'УСТАНАВЛИВАЕМ СОЕДИНЕНИЕ'):(established?'CONNECTION ESTABLISHED':'ESTABLISHING CONNECTION');if(subcaption)subcaption.textContent=ru?'ИНИЦИАЛИЗАЦИЯ СЕТИ':'INITIALIZING NETWORK';}
updateBootLanguage();
function finishBoot(){if(!bootScreen||bootScreen.classList.contains('is-ready'))return;updateBootLanguage(true);bootScreen.classList.add('is-ready');setTimeout(()=>bootScreen.remove(),650);}
function guideText(id,lang){
 const ru={16:'ПОРТАЛЫ передают сигнал через поле. Следуй стрелкам: один принимает, другой отправляет. Порталы могут быть повёрнуты неправильно — вращай их.',21:'КЛЮЧ открывает соответствующий замок. ХАКЕР блокирует сигнал — сначала найди ключ. Провод под хакером можно вращать. Соедини ОБА роутера.',31:'ВИРУС пропускает сигнал, но заражает роутеры. Следи за распространением заражения и найди путь в обход вируса.',32:'АНТИВИРУС защищает сеть. Проведи сигнал через него, чтобы соединение продолжалось.',36:'Подключи сигнал к РЫЧАГУ, чтобы открыть ВОРОТА.'};
 const en={16:'PORTALS send signals across the board. Follow the arrows: one receives, the other sends. Portals can be facing the wrong way — rotate them.',21:'KEY unlocks the matching lock. HACKER blocks the signal — get the key first. You can still rotate the wire under the hacker. Connect BOTH routers.',31:'VIRUS lets the signal through, but infects routers. Watch the infection spread, then find a path around the virus.',32:'ANTIVIRUS protects the network. Route the signal through it to keep the connection going.',36:'Connect the signal to the LEVER to open the GATE.'};
 return (lang==='ru'?ru:en)[id]||'';
}
function setLanguage(lang){state.lang=lang==='ru'?'ru':'en';updateBootLanguage();if(state.guide)state.guide.text=guideText(state.level.id,state.lang);NL_STORAGE.save({level:state.level.id,sound:state.sound,music:state.music,lang:state.lang});}
function loadLevel(id,quick){
 state.introMs=quick?450:(NL_CONFIG.INTRO_MS||1500);
 state.level=NL_LEVELS.get(id);
 if(!state.level)throw new Error('Missing fixed campaign level '+id+' in js/levels.js.');
 state.seed=state.level.seed||0;
 // Campaign-specific tutorials must be initialized whenever a level is entered,
 // including direct level selection and automatic progression.
 state.guide=id===16?{kind:'steps',steps:[14,14,10,11,16,3,3,3],index:0,text:'PORTALS send signals across the board. Follow the arrows: one receives, the other sends. Portals can be facing the wrong way — rotate them.'}
  :id===21?{kind:'timed',started:performance.now()+state.introMs,duration:10000,text:'KEY unlocks the matching lock. HACKER blocks the signal — get the key first. You can still rotate the wire under the hacker. Connect BOTH routers.'}
  :id===31?{kind:'steps',steps:[3,11,21,21,21,30,30,38,38,38,46,46,46,47],index:0,text:'VIRUS lets the signal through, but infects routers. Watch the infection spread, then find a path around the virus.'}
  :id===32?{kind:'timed',started:performance.now()+state.introMs,duration:10000,text:'ANTIVIRUS protects the network. Route the signal through it to keep the connection going.'}
  :id===36?{kind:'timed',started:performance.now()+state.introMs,duration:10000,text:'Connect the signal to the LEVER to open the GATE.'}
  :null;
 if(state.guide)state.guide.text=guideText(id,state.lang);
 state.phase='intro';state.phaseAt=Infinity;state.levelPulseStartedAt=Infinity;state.introPending=true;state.loadStart=performance.now();state.won=false;refresh();
}
function visitedCoordinates(sim){
 const out=new Set();
 if(!sim||!sim.visited)return out;
 for(const entry of sim.visited){
  const first=entry.indexOf(',');
  if(first<0)continue;
  const second=entry.indexOf(',',first+1);
  if(second<0)continue;
  out.add(entry.slice(0,second));
 }
 return out;
}
function buildRenderCache(level,sim){
 const tilesByCoord=new Map(),activeCoords=visitedCoordinates(sim);
 // Board geometry is stable between refreshes; do not rebuild its signature every animation frame.
 const boardShape=level.tiles.map(tile=>[tile.x,tile.y,tile.t,tile.slot?1:0].join(',')).join(';');
 const switchActive=new Set(),passedHackers=new Set(),neutralizedViruses=new Set(),rejectedTargets=new Set(),portalIds=[];
 for(const tile of level.tiles){
  const key=tile.x+','+tile.y;
  tilesByCoord.set(key,tile);
  const overlay=tile.over||tile.overlay,overlayType=typeof overlay==='string'?overlay:overlay&&overlay.type;
  if(tile.t==='portal'){
   const id=String(tile.portalId||'portal-1');
   if(!portalIds.includes(id))portalIds.push(id);
  }
 }
 for(const trace of (sim&&sim.traces)||[]){
  const key=trace.x+','+trace.y;
  if(trace.to===-1)switchActive.add(key);
  if(!trace.infected)neutralizedViruses.add(key);
 }
 for(const item of (sim&&sim.passedHackers)||[])passedHackers.add(item.x+','+item.y);
 for(const item of (sim&&sim.rejectedTargets)||[])rejectedTargets.add(item.x+','+item.y);
 const portalColors=new Map(),palette=['#69f0a8','#43cfff','#b56cff','#ff9b45','#ff5c83'];
 portalIds.forEach((id,index)=>portalColors.set(id,palette[index%palette.length]));
 return {tilesByCoord,activeCoords,switchActive,passedHackers,neutralizedViruses,rejectedTargets,portalColors,boardShape};
}
function refresh(){
 // Reconcile linked gates against the current signal graph until the board is stable.
 // Keep the simulator's full visited state intact; derive lightweight render lookups separately.
 const signalSwitches=state.level.tiles.filter(t=>t.t==='switch'&&t.linkId!==undefined);
 const switchesByLink=new Map();
 for(const sw of signalSwitches){if(!switchesByLink.has(sw.linkId))switchesByLink.set(sw.linkId,sw);}
 const gatesByLink=new Map();
 for(const tile of state.level.tiles){if(tile.t==='gate'&&tile.linkId!==undefined)gatesByLink.set(tile.linkId,tile);}
 const maxPasses=Math.max(2,signalSwitches.length+2);
 for(let pass=0;pass<maxPasses;pass++){
  state.sim=NL_SIM.simulate(state.level);
  const activeCoords=visitedCoordinates(state.sim);
  let changed=false;
  const links=new Map();
  for(const sw of signalSwitches){
   const key=sw.x+','+sw.y;
   const powered=activeCoords.has(key);
   links.set(sw.linkId,(links.get(sw.linkId)||false)||powered);
  }
  for(const [linkId,powered] of links){
   const gate=gatesByLink.get(linkId),sw=switchesByLink.get(linkId);
   if(gate&&sw&&(gate.open===true)!==powered){
    state.level=NL_SIM.setSwitchSignal(state.level,sw.x,sw.y,powered);
    changed=true;
   }
  }
  if(!changed)break;
  // Gate movement may replace tile objects and coordinates; rebuild the lookup for the next pass.
  gatesByLink.clear();
  for(const tile of state.level.tiles){if(tile.t==='gate'&&tile.linkId!==undefined)gatesByLink.set(tile.linkId,tile);}
 }
 state.sim=NL_SIM.simulate(state.level);
 state.renderCache=buildRenderCache(state.level,state.sim);
 if(state.sim.won&&state.phase==='play'){state.won=true;NL_AUDIO.play('win');state.phase='win';state.phaseAt=performance.now();state.winDuration=Math.max(NL_CONFIG.WIN_MIN_TRAVEL_MS,Math.min(NL_CONFIG.WIN_MAX_TRAVEL_MS,(state.sim.maxDistance||1)/NL_CONFIG.WIN_TRAVEL_SPEED*1000));}
}
function rotate(t){if(t.locked)return;NL_AUDIO.play('rotate');t.rot=(t.rot+1)%4;const l=NL_RENDER.layout();NL_RENDER.ring((l?.x||0)+(t.x+.5)*(l?.tile||50),(l?.y||0)+(t.y+.5)*(l?.tile||50),performance.now());refresh();}
function restart(){loadLevel(state.level.id,true);}
function toggleSwitch(t){NL_AUDIO.play('switch');state.level=NL_SIM.toggleSwitch(state.level,t.x,t.y);const l=NL_RENDER.layout();NL_RENDER.ring((l?.x||0)+(t.x+.5)*(l?.tile||50),(l?.y||0)+(t.y+.5)*(l?.tile||50),performance.now());refresh();}
function toggleSound(){state.sound=!state.sound;NL_AUDIO.setMuted(!state.sound);NL_STORAGE.save({level:state.level.id,sound:state.sound,music:state.music,lang:state.lang});}
function toggleMusic(){state.music=!state.music;NL_AUDIO.setMusic(state.music);NL_STORAGE.save({level:state.level.id,sound:state.sound,music:state.music,lang:state.lang});}
function openLevelSelect(){if(!state.campaignComplete)return;state.levelSelectOpen=true;state.settingsOpen=false;}
function closeLevelSelect(){state.levelSelectOpen=false;}
function selectLevel(id){if(!state.campaignComplete||!Number.isInteger(id)||id<1||id>NL_CONFIG.CONTENT_MAX_LEVEL)return;state.levelSelectOpen=false;loadLevel(id);NL_STORAGE.save({level:id,sound:state.sound,music:state.music,lang:state.lang,campaignComplete:true});}
function update(now){if(state.phase==='intro'&&now-state.phaseAt>=state.introMs){state.phase='play';state.phaseAt=now;state.levelPulseStartedAt=now;}if(state.guide&&state.guide.kind==='timed'&&now-state.guide.started>=state.guide.duration)state.guide=null;if(state.phase==='win'&&now-state.phaseAt>=(state.winDuration||NL_CONFIG.WIN_MIN_TRAVEL_MS)){state.phase='next';state.phaseAt=now;}else if(state.phase==='next'&&now-state.phaseAt>=NL_CONFIG.NEXT_LEVEL_MS){const next=state.level.id+1;if(next>NL_CONFIG.CONTENT_MAX_LEVEL){state.phase='complete';state.campaignComplete=true;NL_STORAGE.save({level:NL_CONFIG.CONTENT_MAX_LEVEL,sound:state.sound,music:state.music,lang:state.lang,campaignComplete:true});NL_AUDIO.play('complete');state.phaseAt=now;}else{NL_AUDIO.play('next');NL_STORAGE.save({level:next,sound:state.sound,music:state.music,lang:state.lang});loadLevel(next);}}}
function frame(now){
 if(document.hidden){raf=0;return;}
 if(!fpsStamp)fpsStamp=now;fpsFrames++;
 if(now-fpsStamp>=500){state.fps=Math.round(fpsFrames*1000/(now-fpsStamp));fpsFrames=0;fpsStamp=now;}
 if(state.introPending&&(NL_RENDER.ready(state)||now-state.loadStart>2500)&&now-bootStartedAt>=650){
  NL_RENDER.prewarm(state);
  finishBoot();
  NL_AUDIO.play('intro');
  const t0=performance.now();state.introPending=false;state.phaseAt=t0;state.levelPulseStartedAt=t0+state.introMs;
  if(state.guide&&state.guide.kind==='timed')state.guide.started=t0+state.introMs;
 }
 try{update(now);syncCrazyGameplay();NL_RENDER.render(state,now);}catch(err){console.error('NEON LINK frame error:',err);}finally{raf=requestAnimationFrame(frame);}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;}else if(!raf){fpsStamp=performance.now();fpsFrames=0;raf=requestAnimationFrame(frame);}});
NL_RENDER.init(canvas);
const cgGame=window.CrazyGames&&window.CrazyGames.SDK&&window.CrazyGames.SDK.game;
if(cgGame){
 const applyCGSettings=settings=>NL_AUDIO.setPlatformMuted(!!(settings&&settings.muteAudio));
 try{applyCGSettings(cgGame.settings||{});if(typeof cgGame.addSettingsChangeListener==='function')cgGame.addSettingsChangeListener(applyCGSettings);}catch(e){console.warn('NEON LINK: CrazyGames audio settings unavailable.',e);}
}
NL_INPUT.bind(canvas,()=>state,{restart,language:setLanguage,toggleSound,toggleMusic,settings(){state.settingsOpen=true;state.levelSelectOpen=false;},settingsClose(){state.settingsOpen=false;},levelSelect:openLevelSelect,levelSelectClose:closeLevelSelect,selectLevel,rotate,toggleSwitch});
const requested=Number(query.get('level')),startLevel=Number.isInteger(requested)&&requested>=1&&requested<=NL_CONFIG.CONTENT_MAX_LEVEL?requested:Math.min(saved.level,NL_CONFIG.CONTENT_MAX_LEVEL);
loadLevel(startLevel);NL_AUDIO.setMuted(!state.sound);NL_AUDIO.setMusic(state.music);fpsStamp=performance.now();raf=requestAnimationFrame(frame);
})();
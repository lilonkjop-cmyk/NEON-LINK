(() => {
'use strict';
// NEON LINK audio: everything is synthesized with Web Audio, no files to load.
let ctx=null,master=null,sfx=null,mus=null,arpBus=null,noiseBuf=null;
let muted=true,platformMuted=false,musicOn=true,unlocked=false,timer=0,step=0,nextT=0;
const BPM=96,SP=60/BPM/4;                       // one 16th step
const ROOT=[33,29,36,31];                        // A1 F1 C2 G1
const CHORD=[[57,60,64],[53,57,60],[60,64,67],[55,59,62]]; // Am F C G
const ARP=[0,1,2,1,2,1,0,1];
const BASS_STEPS=[0,3,6,8,11,14];
const MUSIC_VOL=0.2;
const last={};
const mtof=m=>440*Math.pow(2,(m-69)/12);

function ensure(){
 if(ctx)return true;
 const AC=window.AudioContext||window.webkitAudioContext;
 if(!AC)return false;
 ctx=new AC();
 const comp=ctx.createDynamicsCompressor();
 master=ctx.createGain();sfx=ctx.createGain();mus=ctx.createGain();arpBus=ctx.createGain();
 master.gain.value=0.9;sfx.gain.value=(muted||platformMuted)?0:0.8;mus.gain.value=musicOn?MUSIC_VOL:0;arpBus.gain.value=1;
 sfx.connect(master);mus.connect(master);master.connect(comp);comp.connect(ctx.destination);
 // neon echo for the arpeggio (dotted eighth)
 const dl=ctx.createDelay(1),fb=ctx.createGain(),wet=ctx.createGain();
 dl.delayTime.value=SP*6;fb.gain.value=0.35;wet.gain.value=0.4;
 arpBus.connect(mus);arpBus.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(mus);
 noiseBuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
 const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 return true;
}

function tone(f,t,d,o){
 o=o||{};
 const osc=ctx.createOscillator(),g=ctx.createGain(),v=o.vol==null?0.2:o.vol,a=o.a||0.005;
 osc.type=o.type||'sine';
 osc.frequency.setValueAtTime(f,t);
 if(o.to)osc.frequency.exponentialRampToValueAtTime(o.to,t+d);
 if(o.det)osc.detune.value=o.det;
 g.gain.setValueAtTime(0.0001,t);
 g.gain.linearRampToValueAtTime(v,t+a);
 if(o.rel)g.gain.setValueAtTime(v,t+d-o.rel);
 g.gain.exponentialRampToValueAtTime(0.0001,t+d);
 if(o.lp){const fl=ctx.createBiquadFilter();fl.type='lowpass';fl.frequency.value=o.lp;osc.connect(fl);fl.connect(g);}
 else osc.connect(g);
 g.connect(o.bus||sfx);
 osc.start(t);osc.stop(t+d+0.05);
}

function noise(t,d,vol,type,f,to,bus){
 const src=ctx.createBufferSource(),fl=ctx.createBiquadFilter(),g=ctx.createGain();
 src.buffer=noiseBuf;
 fl.type=type;fl.frequency.setValueAtTime(f,t);
 if(to)fl.frequency.exponentialRampToValueAtTime(to,t+d);
 g.gain.setValueAtTime(0.0001,t);
 g.gain.linearRampToValueAtTime(vol,t+Math.min(0.03,d/3));
 g.gain.exponentialRampToValueAtTime(0.0001,t+d);
 src.connect(fl);fl.connect(g);g.connect(bus||sfx);
 src.start(t,Math.random()*0.5);src.stop(t+d+0.05);
}

const SFX={
 click(t){tone(900,t,0.03,{type:'square',vol:0.06,lp:3000});},
 rotate(t){const r=1+(Math.random()-0.5)*0.06;tone(620*r,t,0.07,{type:'triangle',to:900*r,vol:0.18});tone(1240*r,t,0.04,{vol:0.06});},
 switch(t){tone(220,t,0.14,{type:'sawtooth',to:440,vol:0.12,lp:1800});tone(880,t+0.05,0.12,{type:'square',vol:0.07,lp:3000});},
 intro(t){
  noise(t,0.7,0.12,'bandpass',300,3000);
  tone(220,t,0.7,{to:880,vol:0.12,a:0.2});
  [81,84,88].forEach((n,i)=>tone(mtof(n),t+0.55+i*0.15,0.2,{type:'triangle',vol:0.08}));
 },
 win(t){
  duck(1.6);
  [69,72,76,81,84].forEach((n,i)=>{tone(mtof(n),t+i*0.09,0.35,{type:'triangle',vol:0.14});tone(mtof(n+12),t+i*0.09,0.25,{vol:0.05});});
  [81,84,88].forEach(n=>tone(mtof(n),t+0.5,1.1,{vol:0.08,a:0.02}));
 },
 next(t){noise(t,0.35,0.08,'bandpass',800,4000);},
 complete(t){
  duck(4);
  [57,60,64,69,72,76,81,84,88,93].forEach((n,i)=>tone(mtof(n),t+i*0.12,0.5,{type:'triangle',vol:0.12}));
  [69,72,76,81].forEach(n=>tone(mtof(n),t+1.3,2.2,{vol:0.09,a:0.05}));
 },
 virus(t){tone(140,t,0.35,{type:'sawtooth',to:70,vol:0.14,lp:700});tone(147,t,0.35,{type:'square',to:74,vol:0.07,lp:600,det:30});noise(t,0.2,0.06,'highpass',3000);},
 antivirus(t){tone(mtof(88),t,0.4,{vol:0.12});tone(mtof(93),t+0.08,0.45,{vol:0.1});},
 portal(t){tone(400,t,0.12,{to:1200,vol:0.1});tone(1200,t+0.12,0.14,{to:500,vol:0.1});},
 key(t){tone(mtof(88),t,0.2,{type:'triangle',vol:0.12});tone(mtof(95),t+0.07,0.3,{type:'triangle',vol:0.12});},
 gate(t){tone(90,t,0.3,{to:45,vol:0.25});noise(t,0.25,0.08,'lowpass',500,200);},
 error(t){tone(180,t,0.12,{type:'square',to:120,vol:0.1,lp:900});}
};

function duck(sec){
 if(!mus)return;
 const t=ctx.currentTime;
 mus.gain.cancelScheduledValues(t);
 mus.gain.setValueAtTime(mus.gain.value,t);
 mus.gain.linearRampToValueAtTime(MUSIC_VOL*0.35,t+0.1);
 mus.gain.linearRampToValueAtTime(MUSIC_VOL,t+sec);
}

function playStep(s,t){
 const bar=(s>>4)&3,k=s&15,ch=CHORD[bar];
 if(k===0||k===8)tone(110,t,0.2,{to:45,vol:0.3,bus:mus});
 if(k%4===2)noise(t,0.04,0.035,'highpass',7000,0,mus);
 if(BASS_STEPS.indexOf(k)>=0)tone(mtof(ROOT[bar]),t,SP*1.6,{type:'sawtooth',vol:0.16,lp:420,bus:mus});
 if(k%2===0)tone(mtof(ch[ARP[(k>>1)%8]]+12),t,SP*2,{type:'triangle',vol:0.08,lp:2400,bus:arpBus});
 if(k===0)ch.forEach((n,i)=>tone(mtof(n),t,SP*16,{type:'sawtooth',vol:0.035,a:0.8,rel:1.2,lp:900,det:(i-1)*7,bus:mus}));
}

function schedule(){
 while(nextT<ctx.currentTime+0.35){playStep(step,nextT);nextT+=SP;step=(step+1)%64;}
}
function startMusic(){if(timer||!ctx)return;step=0;nextT=ctx.currentTime+0.08;timer=setInterval(schedule,100);schedule();}
function stopMusic(){if(timer){clearInterval(timer);timer=0;}}

function sync(){
 if(!ctx)return;
 master.gain.value=0.9;
 sfx.gain.value=(muted||platformMuted)?0:0.8;
 mus.gain.value=musicOn?MUSIC_VOL:0;
 if(musicOn&&unlocked&&ctx.state==='running')startMusic();else stopMusic();
}

function unlock(){
 if(!ensure())return;
 const go=()=>{unlocked=true;sync();};
 if(ctx.state==='running')go();else ctx.resume().then(go).catch(()=>{});
}
['pointerdown','touchend','keydown'].forEach(e=>window.addEventListener(e,unlock,{passive:true}));

document.addEventListener('visibilitychange',()=>{
 if(!ctx)return;
 if(document.hidden){stopMusic();ctx.suspend();}
 else if(unlocked)ctx.resume().then(sync).catch(()=>{});
});

window.NL_AUDIO={
 play(name){
  if(!ctx||!unlocked||ctx.state!=='running')return;
  const fn=SFX[name];if(!fn)return;
  const now=performance.now();
  if(last[name]&&now-last[name]<35)return;
  last[name]=now;
  fn(ctx.currentTime+0.005);
 },
 setMuted(v){muted=!!v;sync();},
 setPlatformMuted(v){platformMuted=!!v;sync();},
 isMuted(){return muted||platformMuted;},
 setMusic(v){musicOn=!!v;sync();},
 isMusic(){return musicOn;}
};
})();

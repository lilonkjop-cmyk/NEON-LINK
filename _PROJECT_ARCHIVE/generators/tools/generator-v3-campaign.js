(() => {
'use strict';
const GROUPS=[
 {from:1,to:10,id:'base',name:'Базовые соединения',unlock:[]},
 {from:11,to:15,id:'geometry',name:'Разветвления и стены',unlock:['junctions','walls']},
 {from:16,to:20,id:'portals',name:'Порталы',unlock:['portals']},
 {from:21,to:25,id:'keys',name:'Ключи и хакеры',unlock:['keys','hackers']},
 {from:26,to:30,id:'locked',name:'Заблокированные плитки',unlock:['locked']},
 {from:31,to:35,id:'infection',name:'Вирусы и антивирусы',unlock:['virus','antivirus']},
 {from:36,to:40,id:'switches',name:'Переключатели и ворота',unlock:['switches','gates']},
 {from:41,to:50,id:'finale',name:'Финальные комбинации',unlock:[]}
];
const INTRO={11:['junctions','walls'],16:['portals'],21:['keys','hackers'],26:['locked'],31:['virus'],32:['antivirus'],36:['switches','gates']};
const DIFFICULTY=[
 [1,10,8,25],[11,15,22,42],[16,20,28,50],[21,25,32,55],
 [26,30,38,62],[31,35,42,68],[36,40,48,74],[41,50,58,84]
];
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function groupFor(id){return GROUPS.find(g=>id>=g.from&&id<=g.to)||null;}
function unlockedAt(id){
 const out=new Set();
 for(const g of GROUPS)if(g.from<=id)for(const m of g.unlock)out.add(m);
 return [...out];
}
function recommendedMechanics(id){
 if(id<=10)return [];
 if(id===11)return [];
 if(id===16)return ['portals'];
 if(id===21)return ['keys'];
 if(id===22||id===23)return ['keys'];
 if(id===24||id===25)return ['keys','portals'];
 if(id===26)return ['locked'];
 if(id===27)return ['keys','locked'];
 if(id===28)return ['keys','locked'];
 if(id===29)return ['keys','locked'];
 if(id===30)return ['keys','locked','portals'];
 if(id===31)return ['virus'];
 if(id===32||id===33)return ['virus','antivirus'];
 if(id===34)return ['virus','antivirus','portals'];
 if(id===35)return ['virus','portals'];
 if(id===36)return ['switches','gates'];
 if(id===37)return ['keys','hackers','portals'];
 if(id===38)return ['switches','gates','portals'];
 if(id===39||id===40)return ['switches','gates','virus','antivirus','portals'];
 if(id<=15)return [];
 if(id<=20)return ['portals'];
 const finale=[
  ['portals','locked'],['virus','antivirus'],['locked','switches'],
  ['portals','switches'],['virus','antivirus','portals'],['locked','portals'],
  ['switches','portals'],['virus','antivirus','locked'],['locked','switches'],
  ['portals','virus','antivirus']
 ];
 return finale[(id-41)%finale.length];
}
function recommendedBoard(id){
 if(id<=10)return {cols:6,rows:4,targetCount:1,wallCount:0,falseBranchCount:id>=6?1:0,falseBranchLength:3,scramblePercent:Math.min(65,35+id*2)};
 if(id<=12)return {cols:6,rows:4,targetCount:1,wallCount:id===11?0:1,falseBranchCount:1,falseBranchLength:2,scramblePercent:42+(id-11)*4};
 if(id<=15)return {cols:6,rows:5,targetCount:2,wallCount:id===13?1:2,falseBranchCount:1,falseBranchLength:2+(id-13),scramblePercent:48+(id-13)*4};
 if(id<=20)return {cols:7,rows:5,targetCount:2,wallCount:1,falseBranchCount:id>=18?1:0,falseBranchLength:3,scramblePercent:48+(id-16)*3};
 if(id<=30)return {cols:8,rows:5,targetCount:2,wallCount:1,falseBranchCount:1,falseBranchLength:3,scramblePercent:52+(id-21)*2};
 if(id<=40)return {cols:8,rows:6,targetCount:2,wallCount:2,falseBranchCount:1,falseBranchLength:3,scramblePercent:55+(id-31)*2};
 return {cols:id>=47?9:8,rows:6,targetCount:2,wallCount:id>=46?3:2,falseBranchCount:id>=44?2:1,falseBranchLength:3,scramblePercent:62+Math.min(12,id-41)*2};
}
function getEndlessProfile(id){
 if(!Number.isInteger(id)||id<51)throw Error('Бесконечная кампания начинается с уровня 51.');
 const stage=Math.floor((id-51)/10),step=(id-51)%10;
 const difficultyMin=Math.min(82,62+stage*3+Math.floor(step/2));
 const available=unlockedAt(50);
 const board={cols:Math.min(10,8+Math.floor(stage/3)),rows:Math.min(8,6+Math.floor(stage/4)),targetCount:2,
  wallCount:Math.min(8,2+Math.floor(stage/2)),falseBranchCount:Math.min(4,1+Math.floor(stage/3)),
  falseBranchLength:3+Math.min(3,Math.floor(stage/4)),scramblePercent:Math.min(82,62+stage+step)};
 const sets=[['portals','keys'],['keys','virus'],['locked','switches'],['portals','virus','switches'],['keys','locked','virus'],['portals','keys','locked','switches']];
 return {levelId:id,group:'endless',groupName:'Бесконечная сеть',groupIndex:step+1,introduction:false,introduces:[],
  unlockedMechanics:available,availableMechanics:available,finale:false,
  difficulty:{min:difficultyMin,max:Math.min(95,difficultyMin+10),preferred:Math.min(92,difficultyMin+5)},
  cadence:'endless-procedural',recommendedMechanics:sets[(id-51)%sets.length],
  recommendedBoard:board,generation:{candidateCount:6,allowCycles:false,requireCleanTargets:true,emptyMode:'auto'}};
}
function getProfile(id){
 if(!Number.isInteger(id)||id<1||id>50)throw Error('Номер кампании должен быть от 1 до 50.');
 const group=groupFor(id),index=(id-1)%5,band=DIFFICULTY.find(x=>id>=x[0]&&id<=x[1]);
 const intro=INTRO[id]||[];
 const isFinale=id>=41;
 const span=band[3]-band[2],progress=(id-band[0])/(band[1]-band[0]||1);
 const targetMin=Math.round(band[2]+span*progress);
 const targetMax=clamp(targetMin+9,band[2]+5,band[3]+5);
 return {
  levelId:id,group:group.id,groupName:group.name,groupIndex:index+1,
  introduction:intro.length>0,introduces:intro.slice(),
  unlockedMechanics:unlockedAt(id),
  availableMechanics:unlockedAt(id),
  finale:isFinale,
  difficulty:{min:targetMin,max:targetMax,preferred:Math.round((targetMin+targetMax)/2)},
  cadence:intro.length?'gentle-introduction':isFinale?'boss-combination': 'full-puzzle',
  recommendedMechanics:recommendedMechanics(id),recommendedBoard:recommendedBoard(id),
  recommendedSecondKeyPair:id===28,
  generation:{candidateCount:6,allowCycles:false,requireCleanTargets:true,emptyMode:'auto'}
 };
}
window.NL_GENERATOR_V3_CAMPAIGN={groups:GROUPS,profileIds:Array.from({length:50},(_,i)=>i+1),getProfile,getEndlessProfile,unlockedAt,recommendedMechanics,recommendedBoard};
})();
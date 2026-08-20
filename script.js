(()=>{
'use strict';

const STORAGE_KEY='yuriBirthdayV3Save';
const PREF_KEY='yuriBirthdayPrefs';
const SPEEDS=[{label:'ช้า',ms:34},{label:'ปกติ',ms:19},{label:'เร็ว',ms:8},{label:'ทันที',ms:0}];
const PREFS=Object.assign({speed:1,auto:false,volume:.6},(()=>{try{return JSON.parse(localStorage.getItem(PREF_KEY))||{}}catch{return{}}})());
function savePrefs(){try{localStorage.setItem(PREF_KEY,JSON.stringify(PREFS))}catch{}}
const LOG=[];
const params=new URLSearchParams(location.search);
const CONFIG={
  birthdayName:(params.get('name')||'Birthday P').slice(0,40),
  senderName:(params.get('from')||'เพื่อนที่ตั้งใจทำเว็บนี้ให้').slice(0,50),
  birthdayDate:params.get('date')||'',
};

const ASSETS={
  opening:'assets/cg-opening.webp', sakura:'assets/cg-sakura.webp', moon:'assets/cg-moon.webp', heart:'assets/cg-heart.webp',
  gift:'assets/cg-gift.webp', cake:'assets/cg-cake.webp', letter:'assets/cg-letter.webp', ending:'assets/cg-ending.webp'
};
const CGS=[
  {id:'opening',title:'01 · Special Delivery',src:ASSETS.opening},
  {id:'sakura',title:'02 · Sakura Route',src:ASSETS.sakura},
  {id:'moon',title:'03 · Moonlight Route',src:ASSETS.moon},
  {id:'heart',title:'04 · Heartbeat Route',src:ASSETS.heart},
  {id:'gift',title:'05 · Mystery Gift',src:ASSETS.gift},
  {id:'cake',title:'06 · Birthday Mission',src:ASSETS.cake},
  {id:'letter',title:'07 · Secret Letter',src:ASSETS.letter},
  {id:'ending',title:'08 · True Ending',src:ASSETS.ending},
  {id:'secret',title:'09 · Secret CG',src:'assets/final.webp'}
];
const ROUTE_FLAVOR={
  sakura:{
    tag:'Sakura 🌸',
    endTitle:'SAKURA ENDING · วันธรรมดาที่ดี',
    letter:'นายเลือก Sakura Route ตั้งแต่ต้นเรื่อง — เส้นทางของคนที่ไม่ได้อยากได้อะไรหวือหวา แค่อยากให้วันธรรมดามันดีพอที่จะอยู่กับมันได้ทุกวัน ขอให้ปีนี้มีเช้าที่ตื่นมาแล้วไม่รีบ มีบ่ายที่นั่งเฉย ๆ ได้โดยไม่รู้สึกผิด และมีเย็นที่กลับบ้านแล้วรู้สึกว่าวันนี้ก็พอแล้วจริง ๆ',
    ending:'“ปีที่ดีไม่จำเป็นต้องเป็นปีที่มีอะไรใหญ่ ๆ เกิดขึ้นหรอกนะ — บางทีมันคือปีที่นายไม่ต้องฝืนยิ้มบ่อยเท่าเดิมก็พอแล้ว”',
    after:'ยูนะ: Sakura Route จบแบบเงียบ ๆ แต่เป็นเส้นที่คนเล่นมักกลับมาเล่นซ้ำมากที่สุดนะ รู้ไหม'
  },
  moon:{
    tag:'Moonlight 🌙',
    endTitle:'MOONLIGHT ENDING · คนที่ยังอยู่ตรงนั้น',
    letter:'นายเลือก Moonlight Route — เส้นของคนที่ไม่ค่อยเล่าอะไรให้ใครฟัง แต่ก็ยังอยากมีใครสักคนนั่งอยู่ข้าง ๆ ตอนดึก ๆ ขอให้ปีนี้นายมีคนแบบนั้นจริง ๆ คนที่ไม่ถามซ้ำเวลานายยังไม่พร้อมตอบ และไม่หายไปตอนที่นายเงียบนานกว่าปกติ',
    ending:'“ไม่ต้องเก่งตลอดเวลาก็ได้นะ คืนไหนที่ไม่ไหวก็พักได้ พระจันทร์ยังมีคืนที่มันไม่เต็มดวงเลย”',
    after:'อากิ: Moonlight Route เป็นเส้นที่พูดน้อยที่สุด... แต่บรรทัดที่เหลือมักอยู่นานที่สุดเหมือนกัน'
  },
  heart:{
    tag:'Heartbeat 💗',
    endTitle:'HEARTBEAT ENDING · ยอมรับความรู้สึกดี ๆ',
    letter:'นายเลือก Heartbeat Route — เส้นที่กล้าที่สุดในสามเส้น เพราะการยอมรับว่าอยากได้ความสัมพันธ์ดี ๆ มันต้องใช้ความกล้ากว่าที่คิด ขอให้ปีนี้นายไม่ต้องเป็นฝ่ายวิ่งเข้าหาอยู่คนเดียว และเจอคนที่เลือกนายกลับด้วยความเต็มใจ ไม่ใช่เพราะความเคยชิน',
    ending:'“ความรู้สึกดี ๆ ที่เข้ามา ไม่ต้องรีบหาเหตุผลมาปฏิเสธมันทุกครั้งก็ได้นะ บางทีนายก็แค่สมควรได้รับมันจริง ๆ”',
    after:'ยูนะ: Heartbeat Route จบร้อนแรงที่สุด แต่เชื่อเถอะว่าคนเขียนตั้งใจให้บรรทัดสุดท้ายจริงจังที่สุดในสามเส้น'
  }
};
const ACHIEVEMENTS={
  first_step:{icon:'🌸',title:'First Step',desc:'เริ่ม Birthday Story เป็นครั้งแรก'},
  route_chosen:{icon:'🧭',title:'Choose Your Route',desc:'เลือก Route ของคืนนี้'},
  gift_open:{icon:'🎁',title:'Mystery Gift',desc:'เปิดกล่องของขวัญปริศนา'},
  wish:{icon:'✨',title:'Wish Granted',desc:'เลือกพรประจำปี'},
  candle_master:{icon:'🎂',title:'Candle Master',desc:'ดับเทียนครบทุกดวง'},
  high_bond:{icon:'💗',title:'High Bond',desc:'ทำ Bond ถึง 8 ขึ้นไป'},
  secret_heart:{icon:'♡',title:'Easter Egg Hunter',desc:'เจอหัวใจลับที่ซ่อนอยู่'},
  ending:{icon:'🎬',title:'True Ending',desc:'ดู Ending จนจบหนึ่ง Route'},
  all_routes:{icon:'👑',title:'Route Collector',desc:'จบครบ Sakura, Moonlight และ Heartbeat'},
  secret_end:{icon:'🔐',title:'Secret Ending',desc:'ปลดล็อกฉากจบลับ'}
};

const els={
  loading:$('#loading'),loadingFill:$('#loadingFill'),loadingCopy:$('#loadingCopy'),app:$('#app'),stage:$('#stage'),stageBg:$('#stageBg'),
  titleScreen:$('#titleScreen'),dialogueBox:$('#dialogueBox'),choicePanel:$('#choicePanel'),eventCard:$('#eventCard'),
  portraitLeft:$('#portraitLeft'),portraitRight:$('#portraitRight'),yunaMood:$('#yunaMood'),akiMood:$('#akiMood'),
  chapterPill:$('#chapterPill'),routePill:$('#routePill'),speaker:$('#speaker'),emotion:$('#emotion'),dialogueText:$('#dialogueText'),
  dialogueProgress:$('#dialogueProgress'),nextBtn:$('#nextBtn'),choiceKicker:$('#choiceKicker'),choiceTitle:$('#choiceTitle'),choiceDescription:$('#choiceDescription'),choiceList:$('#choiceList'),
  eventBadge:$('#eventBadge'),eventTitle:$('#eventTitle'),eventText:$('#eventText'),eventContent:$('#eventContent'),eventActions:$('#eventActions'),secretHeart:$('#secretHeart'),
  bondValue:$('#bondValue'),bondFill:$('#bondFill'),storyFill:$('#storyFill'),statusText:$('#statusText'),saveText:$('#saveText'),
  bgm:$('#bgm'),musicBtn:$('#musicBtn'),galleryModal:$('#galleryModal'),cgGrid:$('#cgGrid'),achievementModal:$('#achievementModal'),achievementList:$('#achievementList'),achievementSummary:$('#achievementSummary'),
  menuModal:$('#menuModal'),sceneModal:$('#sceneModal'),sceneGrid:$('#sceneGrid'),tapHint:$('#tapHint'),logModal:$('#logModal'),logList:$('#logList'),achievementPop:$('#achievementPop'),achievementPopIcon:$('#achievementPopIcon'),achievementPopTitle:$('#achievementPopTitle'),toast:$('#toast')
};

function $(q,root=document){return root.querySelector(q)}
function $$(q,root=document){return [...root.querySelectorAll(q)]}
function freshState(meta){return {version:3,current:'title',history:[],bond:2,route:null,gift:null,wish:null,secretHeartFound:false,flags:{},visited:['title'],meta:meta||{achievements:[],unlockedCG:['opening'],clearedRoutes:[],endingSeen:false}}}
function loadState(){try{const s=JSON.parse(localStorage.getItem(STORAGE_KEY));if(s&&s.version===3){s.meta ||= {achievements:[],unlockedCG:['opening'],clearedRoutes:[],endingSeen:false};s.flags ||= {};s.visited ||= ['title'];return s}}catch{}return freshState()}
let state=loadState();
let typeTimer=null,autoTimer=null,fullText='',typing=false,currentNode=null,micSession=null,deferredInstall=null;
let audioCtx=null;

const STORY={
  pro1:{type:'dialogue',chapter:'PROLOGUE · 01',bg:'opening',speaker:'ยูนะ',mood:'tease',text:()=>`มาถึงพอดีเลยนะ ${CONFIG.birthdayName}... ฉากนี้เราเก็บไว้ให้นายคนเดียวเลยนะ`,next:'pro2',progress:8},
  pro2:{type:'dialogue',chapter:'PROLOGUE · 02',bg:'opening',speaker:'อากิ',mood:'soft',text:'สุขสันต์วันเกิดนะ 🌸 วันนี้ไม่ต้องรีบ ไม่ต้องเก่งทุกอย่างก็ได้ แค่สนุกกับเรื่องนี้ไปทีละฉากก็พอ',next:'pro3',progress:12},
  pro3:{type:'dialogue',chapter:'PROLOGUE · 03',bg:'opening',speaker:'ยูนะ',mood:'smile',text:()=>`กติกาง่ายมาก—เลือก Route ที่ชอบ เก็บความทรงจำระหว่างทาง แล้วก่อนเทียนดวงสุดท้ายดับ... ขอให้เราได้เห็น ${CONFIG.birthdayName} ยิ้มสักครั้ง`,next:'pro4',progress:16},
  pro4:{type:'dialogue',chapter:'PROLOGUE · 04',bg:'opening',speaker:'อากิ',mood:'shy',text:'แล้วไม่ต้องกลัวว่าจะเลือกผิดนะ แต่ละเส้นทางมีคำอวยพรคนละแบบ แต่ปลายทางเดียวกันคือ—ขอให้ปีนี้ใจดีกับนายมากขึ้น',next:'routeSelect',progress:20},
  routeSelect:{type:'choice',chapter:'CHAPTER 01',kicker:'ROUTE SELECT',bg:'opening',title:'คืนนี้อยากเดิน Route แบบไหน?',description:'แต่ละ Route มีบทสนทนา CG และ Ending Tone ต่างกัน เลือกจากความรู้สึกได้เลย',progress:24,choices:[
    {label:'🌸 Sakura Route',desc:'อ่อนโยน สบายใจ และทำให้วันธรรมดาน่ารักขึ้น',delta:1,route:'sakura',next:'sakura1'},
    {label:'🌙 Moonlight Route',desc:'เงียบ ๆ แต่พิเศษ เหมือนคนที่เข้าใจโดยไม่ต้องพูดเยอะ',delta:1,route:'moon',next:'moon1'},
    {label:'💗 Heartbeat Route',desc:'หวานตรงไปตรงมา และยอมรับความรู้สึกดี ๆ แบบเต็มที่',delta:1,route:'heart',next:'heart1'}
  ]},
  sakura1:{type:'dialogue',chapter:'SAKURA ROUTE · 01',bg:'sakura',speaker:'อากิ',mood:'soft',text:'ซากุระสวยเพราะมันไม่ได้อยู่ตลอด... งั้น Route นี้ขอพานายไปช้าลงหน่อยนะ',next:'sakura1b',progress:29},
  sakura1b:{type:'dialogue',chapter:'SAKURA ROUTE · 02',bg:'sakura',speaker:'ยูนะ',mood:'smile',text:'ไม่ต้องมีวันที่พิเศษทุกวันก็ได้ แค่มีวันธรรมดาที่ได้กินของอร่อย ฟังเพลงที่ชอบ แล้วคิดว่า “วันนี้โอเคจัง”... แค่นั้นก็ดีพอแล้ว',next:'sakura2',progress:32},
  sakura2:{type:'choice',chapter:'SAKURA ROUTE · 03',kicker:'BOND CHOICE',bg:'sakura',title:'ถ้าพรุ่งนี้ว่างทั้งวัน นายจะเลือกแบบไหน?',description:'เลือกแบบที่เป็นตัวนายที่สุดได้เลย',progress:35,choices:[
    {label:'☕ อยู่ร้านเงียบ ๆ ฟังเพลงยาว ๆ',desc:'ไม่ต้องทำอะไรให้คุ้ม แค่ได้พักจริง ๆ ก็พอ',delta:2,next:'gift'},
    {label:'🌸 ออกไปเดินเล่นแล้วถ่ายรูปเรื่อย ๆ',desc:'ปล่อยให้วันธรรมดากลายเป็นความทรงจำดี ๆ',delta:1,next:'gift'}
  ]},
  moon1:{type:'dialogue',chapter:'MOONLIGHT ROUTE · 01',bg:'moon',speaker:'ยูนะ',mood:'soft',text:'Moonlight Route... เหมาะกับนายกว่าที่คิดนะ คืนเงียบ ๆ ไม่ได้แปลว่าเหงาเสมอไป ถ้ามีใครสักคนอยู่ข้างกันแบบไม่ต้องฝืนคุย',next:'moon1b',progress:29},
  moon1b:{type:'dialogue',chapter:'MOONLIGHT ROUTE · 02',bg:'moon',speaker:'อากิ',mood:'soft',text:'ขอให้ปีนี้นายมีพื้นที่ที่เงียบได้เต็มที่ และมีคนที่เข้าใจว่า “ยังไม่พร้อมเล่า” ก็เป็นคำตอบเหมือนกัน',next:'moon2',progress:32},
  moon2:{type:'choice',chapter:'MOONLIGHT ROUTE · 03',kicker:'BOND CHOICE',bg:'moon',title:'ในคืนที่เหนื่อย นายอยากได้อะไรที่สุด?',description:'ไม่มีคำตอบถูกผิด เลือกสิ่งที่ทำให้ใจเบาลงที่สุด',progress:35,choices:[
    {label:'🌙 คนที่อยู่ข้าง ๆ โดยไม่บังคับให้เล่า',desc:'ความเงียบที่ไม่ทำให้อึดอัด',delta:2,next:'gift'},
    {label:'🎧 เพลงดี ๆ กับเวลาที่เป็นของตัวเอง',desc:'พักใจให้เต็มก่อนค่อยกลับไปสู้ต่อ',delta:1,next:'gift'}
  ]},
  heart1:{type:'dialogue',chapter:'HEARTBEAT ROUTE · 01',bg:'heart',speaker:'อากิ',mood:'shy',text:'เลือก Heartbeat จริงด้วย... งั้น Route นี้คงต้องพูดตรงหน่อยนะ',next:'heart1b',progress:29},
  heart1b:{type:'dialogue',chapter:'HEARTBEAT ROUTE · 02',bg:'heart',speaker:'ยูนะ',mood:'tease',text:'ขอให้ปีนี้มีความรู้สึกดี ๆ วิ่งเข้าหานายบ้าง ไม่ใช่ให้นายเป็นฝ่ายพยายามอยู่คนเดียว และถ้ามีใครเลือกนาย... ก็ลองเชื่อเขาดูสักครั้ง',next:'heart2',progress:32},
  heart2:{type:'choice',chapter:'HEARTBEAT ROUTE · 03',kicker:'BOND CHOICE',bg:'heart',title:'ถ้ามีใครสักคนทำให้นายยิ้มได้ทุกวัน...',description:'เลือกคำตอบแรกที่ผุดขึ้นมาในใจก็พอ',progress:35,choices:[
    {label:'💗 ก็รักษาคนนั้นไว้ดี ๆ',desc:'สิ่งดี ๆ ไม่จำเป็นต้องซับซ้อน',delta:2,next:'gift'},
    {label:'😳 ขอทำเป็นไม่รู้ก่อน เดี๋ยวเขิน',desc:'อย่างน้อยก็ยังยิ้มอยู่ใช่ไหมล่ะ',delta:1,next:'gift'}
  ]},
  gift:{type:'event',event:'gift',chapter:'CHAPTER 02',bg:'gift',progress:42},
  giftReveal:{type:'event',event:'giftReveal',chapter:'GIFT UNLOCKED',bg:'gift',progress:48},
  wish:{type:'choice',chapter:'CHAPTER 03',kicker:'WISH SELECT',bg:'sakura',title:'ถ้าเลือกพรให้เกิดขึ้นก่อนหนึ่งอย่าง...',description:'อีกสองพรจะแอบแถมให้ทีหลังอยู่ดี เพราะวันเกิดทั้งทีจะให้เลือกจริงแค่ข้อเดียวได้ยังไง',progress:56,choices:[
    {label:'🍀 Luck',desc:'จังหวะดี ๆ และโอกาสที่มาในเวลาพอดี',delta:1,wish:'luck',next:'wishResult'},
    {label:'✨ Smile',desc:'มีเรื่องให้ยิ้ม และมีมุมให้พักในวันที่เหนื่อย',delta:1,wish:'smile',next:'wishResult'},
    {label:'💗 Love',desc:'ความสัมพันธ์ที่จริงใจ สบายใจ และไม่ต้องฝืนตัวเอง',delta:1,wish:'love',next:'wishResult'}
  ]},
  wishResult:{type:'event',event:'wishResult',chapter:'WISH RECEIVED',bg:'sakura',progress:62},
  cake:{type:'event',event:'cake',chapter:'FINAL MISSION',bg:'cake',progress:72},
  letter:{type:'event',event:'letter',chapter:'SECRET LETTER',bg:'letter',progress:84},
  ending:{type:'event',event:'ending',chapter:'TRUE ENDING',bg:'ending',progress:96},
  after:{type:'event',event:'after',chapter:'AFTER STORY',bg:'opening',progress:100}
};

let loadingDone=false;
function preload(){
  const imgs=[...Object.values(ASSETS),'assets/final.webp','assets/portrait-yuna.webp','assets/portrait-aki.webp'];let done=0;
  const total=imgs.length;
  imgs.forEach(src=>{const im=new Image();const end=()=>{done++;els.loadingFill.style.width=Math.round(done/total*100)+'%';if(done===total)setTimeout(finishLoading,350)};im.onload=end;im.onerror=end;im.src=src});
  setTimeout(()=>{if(!els.app.hidden)return;finishLoading()},4200);
}
function finishLoading(){if(loadingDone)return;loadingDone=true;els.loadingFill.style.width='100%';els.loadingCopy.textContent='พร้อมแล้ว ✨';setTimeout(()=>{els.loading.remove();els.app.hidden=false;renderTitle();},280)}

function save(){
  try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));els.saveText.textContent='AUTO SAVE · SAVED';setTimeout(()=>els.saveText.textContent='AUTO SAVE · ON',700)}
  catch{els.saveText.textContent='AUTO SAVE · OFF (โหมดส่วนตัว)'}
}
function preserveMetaNewGame(){const meta=state.meta;state=freshState(meta);LOG.length=0;save();tryPlayBGM();go('pro1',false);unlockAchievement('first_step')}
function hardReset(){localStorage.removeItem(STORAGE_KEY);state=freshState();save();closeAllModals();renderCurrent();toast('ล้าง Save แล้ว')}

function go(id,pushHistory=true){
  stopMic();clearTimeout(typeTimer);clearTimeout(autoTimer);
  if(pushHistory&&state.current&&state.current!==id)state.history.push(state.current);
  state.current=id; if(!state.visited.includes(id))state.visited.push(id); save(); renderCurrent();
}
function back(){if(!state.history.length)return toast('ยังย้อนกลับไม่ได้');const id=state.history.pop();state.current=id;save();renderCurrent()}
function renderCurrent(){
  const id=state.current||'title';
  if(id==='title'){renderTitle();return}
  const node=STORY[id]; if(!node){state.current='title';save();return renderTitle()}
  currentNode=node; hidePanels(); setBg(node.bg||'opening'); setChapter(node.chapter||'STORY'); updateRoutePill(); updateProgress(node.progress||0); updateBondUI();
  if(node.type==='dialogue')renderDialogue(node);
  if(node.type==='choice')renderChoice(node);
  if(node.type==='event')renderEvent(node.event);
  maybeShowSecretHeart(id);
  updateSceneSelect();
}
function renderTitle(){hidePanels();setBg('opening');setChapter('SPECIAL DELIVERY');els.routePill.hidden=true;els.titleScreen.hidden=false;updateProgress(0);updateBondUI();
  const title=els.titleScreen.querySelector('h1');title.innerHTML=`ของขวัญวันเกิด<br><span>สำหรับ ${escapeHTML(CONFIG.birthdayName)}</span>`;
  const c=$('#continueBtn');c.hidden=!(state.current&&state.current!=='title');
  const countdown=makeCountdown();if(countdown)els.titleScreen.querySelector('p').textContent=countdown+' · มี Route, Bond, Achievement และ Secret Ending รออยู่ 🌸';
  updateSceneSelect();
}
const HEART_SCENES=['sakura1','moon1','heart1','giftReveal','wishResult','cake','letter'];
function maybeShowSecretHeart(id){
  if(state.secretHeartFound||!HEART_SCENES.includes(id))return;
  els.secretHeart.hidden=false;
  els.secretHeart.style.right=(4+Math.random()*9).toFixed(1)+'%';
  els.secretHeart.style.bottom=(16+Math.random()*26).toFixed(1)+'%';
  if(!state.flags.heartHint){state.flags.heartHint=true;setTimeout(()=>toast('บางฉากมีหัวใจสีชมพูแอบซ่อนอยู่นะ 👀'),1400)}
}
function hidePanels(){els.titleScreen.hidden=true;els.dialogueBox.hidden=true;els.choicePanel.hidden=true;els.eventCard.hidden=true;els.portraitLeft.hidden=true;els.portraitRight.hidden=true;els.secretHeart.hidden=true;els.stage.classList.remove('event-focus')}
function setBg(key){els.stageBg.style.backgroundImage=`url('${ASSETS[key]||ASSETS.opening}')`;els.stage.dataset.bg=key}
function setChapter(t){els.chapterPill.textContent=t;els.statusText.textContent=t}
function updateRoutePill(){if(!state.route){els.routePill.hidden=true;return}const names={sakura:'🌸 SAKURA',moon:'🌙 MOONLIGHT',heart:'💗 HEARTBEAT'};els.routePill.textContent=names[state.route];els.routePill.hidden=false}
function updateProgress(n){els.storyFill.style.width=Math.max(0,Math.min(100,n))+'%'}
function updateBondUI(){state.bond=Math.max(0,Math.min(10,state.bond));els.bondValue.textContent=`${state.bond}/10`;els.bondFill.style.width=(state.bond*10)+'%';if(state.bond>=8)unlockAchievement('high_bond',false)}
function addBond(delta,key){if(key&&state.flags[key])return;state.bond=Math.min(10,state.bond+delta);if(key)state.flags[key]=true;updateBondUI();save();burstHearts(Math.max(5,delta*5));toast(`BOND +${delta} 💗`)}

function renderDialogue(node){
  els.dialogueBox.hidden=false;showPortraits(node.speaker,node.mood);els.speaker.textContent=node.speaker;els.emotion.textContent=node.mood||'normal';
  els.dialogueProgress.textContent=node.chapter||'STORY';els.nextBtn.textContent='ต่อ ▶';
  fullText=typeof node.text==='function'?node.text():node.text;
  pushLog(node.speaker,fullText);
  typeText(fullText);
}
function pushLog(speaker,text){if(LOG.length&&LOG[LOG.length-1].text===text)return;LOG.push({speaker,text});if(LOG.length>80)LOG.shift()}
function renderLog(){els.logList.innerHTML='';if(!LOG.length){els.logList.innerHTML='<p class="log-empty">ยังไม่มีบทสนทนาในรอบนี้</p>';return}
  [...LOG].reverse().forEach(l=>{const d=document.createElement('div');d.className='log-item';d.innerHTML='<b></b><p></p>';d.querySelector('b').textContent=l.speaker;d.querySelector('p').textContent=l.text;els.logList.appendChild(d)})}
function typeText(text){
  clearTimeout(typeTimer);clearTimeout(autoTimer);
  const ms=SPEEDS[PREFS.speed]?.ms ?? 19;
  if(!ms){els.dialogueText.textContent=text;typing=false;queueAuto(text);return}
  typing=true;els.dialogueText.textContent='';let i=0;
  const tick=()=>{els.dialogueText.textContent+=text.slice(i,i+1);i++;if(i<text.length)typeTimer=setTimeout(tick,ms);else{typing=false;queueAuto(text)}};
  tick();
}
function queueAuto(text){
  clearTimeout(autoTimer);
  if(!PREFS.auto)return;
  autoTimer=setTimeout(()=>{if(PREFS.auto&&currentNode?.type==='dialogue')advance()},1200+Math.min(3200,text.length*38));
}
function finishTyping(){clearTimeout(typeTimer);els.dialogueText.textContent=fullText;typing=false;queueAuto(fullText)}
function advance(){
  if(state.current==='title')return;
  const node=STORY[state.current];if(!node)return;
  if(node.type==='dialogue'){if(typing)return finishTyping();go(node.next)}
}
function showPortraits(speaker,mood){els.portraitLeft.hidden=false;els.portraitRight.hidden=false;const isY=speaker==='ยูนะ';els.portraitLeft.className='portrait portrait-left '+(isY?'active ':'dim ')+`mood-${mood||'soft'}`;els.portraitRight.className='portrait portrait-right '+(!isY?'active ':'dim ')+`mood-${mood||'soft'}`;const emoji={soft:'♡',smile:'✦',shy:'♡',tease:'♪'}[mood]||'♡';if(isY)els.yunaMood.textContent=emoji;else els.akiMood.textContent=emoji}

function renderChoice(node){
  els.choicePanel.hidden=false;els.choiceKicker.textContent=node.kicker||'SELECT';els.choiceTitle.textContent=node.title;els.choiceDescription.textContent=node.description||'';els.choiceList.innerHTML='';
  node.choices.forEach((c,i)=>{const b=document.createElement('button');b.className='choice-btn';b.innerHTML=`<span class="delta">${c.delta?'♡':''}</span><b>${c.label}</b><small>${c.desc||''}</small>`;b.onclick=()=>choose(c,i);els.choiceList.appendChild(b)})
}
function choose(c,index){sfx('choose');if(c.route){state.route=c.route;unlockCG(c.route);unlockAchievement('route_chosen');addBond(c.delta||0,'routeChoice');state.flags.routeChoiceIndex=index} else if(c.wish){state.wish=c.wish;unlockAchievement('wish');addBond(c.delta||0,'wishChoice');state.flags.wishChoiceIndex=index}else addBond(c.delta||0,'bondChoice');save();go(c.next)}

function renderEvent(kind){els.eventCard.hidden=false;els.stage.classList.add('event-focus');els.eventContent.innerHTML='';els.eventActions.innerHTML='';
  if(kind==='gift')renderGift(); if(kind==='giftReveal')renderGiftReveal(); if(kind==='wishResult')renderWishResult(); if(kind==='cake')renderCake(); if(kind==='letter')renderLetter(); if(kind==='ending')renderEnding(); if(kind==='after')renderAfter();
}
function eventHeader(badge,title,text){els.eventBadge.textContent=badge;els.eventTitle.textContent=title;els.eventText.textContent=text||''}
function actionButton(label,fn,secondary=false){const b=document.createElement('button');b.className='event-btn'+(secondary?' secondary':'');b.textContent=label;b.onclick=fn;els.eventActions.appendChild(b);return b}
function renderGift(){eventHeader('CHAPTER 02 · MYSTERY GIFT','เลือกกล่องของขวัญหนึ่งใบ','ไม่มีคำตอบผิด แต่ของข้างในแต่ละกล่องมีข้อความคนละแบบ');els.eventContent.innerHTML=`<div class="cg-preview" style="background-image:url('${ASSETS.gift}')"></div><div class="gift-grid"><button class="gift-choice" data-gift="pink">🎁<small>PINK BOX</small></button><button class="gift-choice" data-gift="violet">🎀<small>VIOLET BOX</small></button><button class="gift-choice" data-gift="gold">✨<small>GOLD BOX</small></button></div>`;$$('.gift-choice',els.eventContent).forEach(b=>b.onclick=()=>{state.gift=b.dataset.gift;addBond(1,'giftOpen');unlockAchievement('gift_open');unlockCG('gift');sfx('unlock');go('giftReveal')})}
function renderGiftReveal(){const msgs={pink:'“ขอให้มีเรื่องน่ารัก ๆ เข้ามาในวันที่ไม่ได้คาดหวัง”',violet:'“ขอให้สิ่งที่นายตั้งใจ ค่อย ๆ กลายเป็นเรื่องจริงทีละอย่าง”',gold:'“ขอให้โชคดีแบบไม่ต้องลุ้น และมีคนดี ๆ อยู่ข้าง ๆ แบบไม่ต้องขอ”'};eventHeader('GIFT UNLOCKED ✨','Birthday Pass · Unlimited',msgs[state.gift]||msgs.pink);els.eventContent.innerHTML=`<div class="ticket"><small>YURI BIRTHDAY PASS · V3.2</small><b>UNLIMITED HAPPY DAYS</b><small>VALID: วันนี้ → วันเกิดปีหน้า<br>INCLUDES: โชคดี × ∞ · รอยยิ้ม × ∞ · คนดี ๆ × ∞</small></div>`;actionButton('เลือกพรประจำปี ✦',()=>go('wish'));}
function renderWishResult(){const data={luck:['🍀 Luck × 2','ขอให้มีจังหวะดี ๆ เข้ามาหาแบบไม่ทันตั้งตัว และทุกครั้งที่ต้องเลือกทาง ขอให้หัวใจพาไปเจอทางที่เหมาะกับนายที่สุด'],smile:['✨ Smile × ∞','ขอให้มีเรื่องเล็ก ๆ ให้ยิ้มได้ทุกวัน แม้วันที่เหนื่อย ขอให้มีมุมหนึ่งที่รู้สึกปลอดภัยและสบายใจเสมอ'],love:['💗 Love, the gentle kind','ขอให้รายล้อมด้วยคนที่จริงใจ ความสัมพันธ์ที่ไม่ทำให้ต้องลดความเป็นตัวเอง และความรักในทุกรูปแบบที่ทำให้หัวใจเบาขึ้น']};const [t,txt]=data[state.wish]||data.smile;eventHeader('WISH RECEIVED',t,'อีกสองพรแอบใส่มาให้แล้ว เพราะวันเกิดทั้งทีจะให้เลือกจริง ๆ แค่ข้อเดียวได้ยังไง');els.eventContent.innerHTML=`<div class="wish-result"><b>คำอวยพร</b><p>${txt}</p></div>`;actionButton('ไปหาเค้ก 🎂',()=>go('cake'))}
function renderCake(){eventHeader('FINAL MISSION','ดับเทียน 4 ดวง 🎂','แตะเทียนทีละดวง หรือกดใช้ไมค์แล้วเป่าใส่มือถือ/คอมก็ได้');unlockCG('cake');const wrap=document.createElement('div');wrap.className='cake-area';wrap.innerHTML=`<div class="cake"><div class="candles">${[0,1,2,3].map(i=>`<button class="candle" data-i="${i}" aria-label="เทียนดวงที่ ${i+1}"><i></i><b></b></button>`).join('')}</div><div class="cake-top"></div><div class="cake-layer1"></div><div class="cake-layer2"></div></div><div class="mic-row"><button class="event-btn secondary" id="micBtn" type="button">🎙️ ใช้ไมค์เป่าเทียน</button></div><div class="mic-status" id="micStatus">Fallback: แตะเทียนได้เสมอ</div>`;els.eventContent.appendChild(wrap);let out=0;$$('.candle',wrap).forEach(c=>c.onclick=()=>extinguish(c));function extinguish(c){if(c.classList.contains('out'))return;c.classList.add('out');out++;sfx('candle');if(out===4){stopMic();addBond(1,'cakeClear');unlockAchievement('candle_master');setTimeout(()=>go('letter'),700)}}$('#micBtn',wrap).onclick=()=>startMicBlow(()=>{const c=$('.candle:not(.out)',wrap);if(c)extinguish(c)},$('#micStatus',wrap))}
async function startMicBlow(onBlow,status){if(!navigator.mediaDevices?.getUserMedia){status.textContent='เบราว์เซอร์นี้ไม่รองรับไมค์ — แตะเทียนแทนได้';return}stopMic();try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();const source=audioCtx.createMediaStreamSource(stream),an=audioCtx.createAnalyser();an.fftSize=1024;source.connect(an);const data=new Uint8Array(an.fftSize);let last=0;const loop=()=>{an.getByteTimeDomainData(data);let sum=0;for(const v of data){const x=(v-128)/128;sum+=x*x}const rms=Math.sqrt(sum/data.length);status.textContent=`กำลังฟัง... ระดับลม ${Math.round(rms*100)}%`;if(rms>.14&&Date.now()-last>650){last=Date.now();onBlow()}micSession.raf=requestAnimationFrame(loop)};micSession={stream,raf:requestAnimationFrame(loop)};status.textContent='ไมค์พร้อม — ลองเป่าได้เลย 💨'}catch{status.textContent='ไม่ได้รับสิทธิ์ไมค์ — แตะเทียนแทนได้'}}
function stopMic(){if(!micSession)return;cancelAnimationFrame(micSession.raf);micSession.stream.getTracks().forEach(t=>t.stop());micSession=null}
function renderLetter(){eventHeader('SECRET LETTER UNLOCKED 💌','จดหมายที่ซ่อนอยู่หลังแสงเทียน','เปิดช้า ๆ เพราะนี่คือข้อความที่ตั้งใจเก็บไว้ท้ายเรื่อง');unlockCG('letter');const flavor=ROUTE_FLAVOR[state.route];
  els.eventContent.innerHTML=`<div class="letter"><p><b>ถึง ${escapeHTML(CONFIG.birthdayName)},</b></p><p>สุขสันต์วันเกิดนะ 🌸 ขอให้ปีนี้มีเรื่องดี ๆ เข้ามามากกว่าที่คาดหวัง ได้ทำสิ่งที่ชอบ ได้หัวเราะกับเรื่องเล็ก ๆ และได้พักในเวลาที่เหนื่อย</p>${flavor?`<p class="route-line">${escapeHTML(flavor.letter)}</p>`:''}<p>ถ้ามีบางวันไม่เป็นอย่างที่หวัง ก็ขอให้จำไว้ว่าหนึ่งวันที่ไม่ดี ไม่ได้แปลว่าทั้งปีจะไม่ดี ขอให้ตอนใหม่ ๆ ของชีวิตสนุกขึ้นเรื่อย ๆ และถ้าชีวิตเป็นอนิเมะเรื่องหนึ่ง ก็ขอให้ปีนี้เป็นซีซันที่อยากกดดูตอนต่อไปทันที ✨</p><div class="signature">— ${escapeHTML(CONFIG.senderName)} 💗</div></div>`;actionButton('เปิด True Ending ✦',()=>go('ending'))}
function renderEnding(){const secret=state.secretHeartFound&&state.bond>=8;const flavor=ROUTE_FLAVOR[state.route];
  eventHeader(secret?'🔐 SECRET ENDING':(flavor?flavor.endTitle:'TRUE ENDING'),secret?`Secret Ending · ${CONFIG.birthdayName}`:`Happy Birthday, ${CONFIG.birthdayName} 💗`,secret?'หัวใจลับ + Bond สูงพอ ทำให้ฉากจบพิเศษถูกปลดล็อกแล้ว':'Route นี้จบแล้ว แต่ Collection ยังมีสิ่งให้กลับไปเก็บอีก');unlockCG('ending');if(secret)unlockCG('secret');completeRoute(secret);const routeName=flavor?flavor.tag:'Birthday';const special=secret?'“จริง ๆ แล้วของขวัญที่ดีที่สุดไม่ใช่ Route ไหนเลย แต่คือการที่นายได้เลือกสิ่งที่ทำให้ตัวเองมีความสุข โดยไม่ต้องขออนุญาตใคร”':'';els.eventContent.innerHTML=`<div class="cg-preview" style="background-image:url('${secret?'assets/final.webp':ASSETS.ending}');background-position:center 38%"></div><div class="ending-score"><span class="score-pill">ROUTE · ${routeName}</span><span class="score-pill">BOND · ${state.bond}/10</span><span class="score-pill">CG · ${state.meta.unlockedCG.length}/${CGS.length}</span></div>${flavor?`<div class="wish-result route-ending"><b>${escapeHTML(flavor.tag)} · บรรทัดสุดท้ายของเส้นนี้</b><p>${escapeHTML(flavor.ending)}</p></div>`:''}${special?`<div class="wish-result"><b>Secret Message</b><p>${special}</p></div>`:''}`;actionButton('ดู After Story ♡',()=>go('after'));actionButton('Share Ending Card ↗',shareEndingCard,true);burstHearts(secret?45:28)}
function completeRoute(secret){if(state.route&&!state.meta.clearedRoutes.includes(state.route))state.meta.clearedRoutes.push(state.route);state.meta.endingSeen=true;unlockAchievement('ending');if(state.meta.clearedRoutes.length===3)unlockAchievement('all_routes');if(secret)unlockAchievement('secret_end');save()}
function renderAfter(){const flavor=ROUTE_FLAVOR[state.route];const left=['sakura','moon','heart'].filter(r=>!state.meta.clearedRoutes.includes(r));
  eventHeader('AFTER STORY','“เดี๋ยวนะ... เรื่องจบแล้วเหรอ?”',flavor?flavor.after:'ยูนะ: ยังหรอก วันเกิดมีปีละครั้งก็จริง แต่คำอวยพรใช้ได้ทั้งปีนะ 🌸');
  els.eventContent.innerHTML=`${left.length?`<div class="wish-result route-ending"><b>ยังเหลืออีก ${left.length} Route</b><p>${left.map(r=>ROUTE_FLAVOR[r].tag).join(' · ')} — แต่ละเส้นมีจดหมายและบรรทัดสุดท้ายคนละแบบ</p></div>`:'<div class="wish-result route-ending"><b>เก็บครบทั้ง 3 Route แล้ว 👑</b><p>ทุกเส้นทางในเรื่องนี้ลงเอยที่ประโยคเดียวกัน — ขอให้ปีนี้เป็นปีที่ดีของนายจริง ๆ</p></div>'}<div class="wish-result"><p><b>อากิ:</b> ถ้าอยากกลับมาเก็บ Route อื่นก็เปิด Scene Select ได้เลย แต่ไม่ว่าจะเล่นกี่รอบ คำอวยพรหลักก็ยังเหมือนเดิม—ขอให้ปีนี้เป็นปีที่ดีของนายจริง ๆ</p></div>`;actionButton('⌘ Scene Select',()=>openSceneSelect());actionButton('↻ เล่น Route ใหม่',()=>startNewRoute(),true);actionButton('▦ เปิด CG Gallery',()=>openGallery(),true)}

function unlockCG(id){if(!state.meta.unlockedCG.includes(id)){state.meta.unlockedCG.push(id);save();toast(`CG UNLOCKED · ${id.toUpperCase()}`)}}
function unlockAchievement(id,popup=true){if(!ACHIEVEMENTS[id]||state.meta.achievements.includes(id))return;state.meta.achievements.push(id);save();if(popup){const a=ACHIEVEMENTS[id];els.achievementPopIcon.textContent=a.icon;els.achievementPopTitle.textContent=a.title;els.achievementPop.classList.add('show');sfx('unlock');setTimeout(()=>els.achievementPop.classList.remove('show'),2600)}renderAchievements()}
function renderAchievements(){const ids=Object.keys(ACHIEVEMENTS);els.achievementSummary.textContent=`ปลดล็อกแล้ว ${state.meta.achievements.length} / ${ids.length} · Route Clear ${state.meta.clearedRoutes.length} / 3`;els.achievementList.innerHTML='';ids.forEach(id=>{const a=ACHIEVEMENTS[id],ok=state.meta.achievements.includes(id);const d=document.createElement('div');d.className='achievement-item'+(ok?'':' locked');d.innerHTML=`<div class="ico">${ok?a.icon:'?'}</div><div><b>${ok?a.title:'???'}</b><small>${ok?a.desc:'ยังไม่ทราบเงื่อนไข'}</small></div><div class="state">${ok?'UNLOCKED':'LOCKED'}</div>`;els.achievementList.appendChild(d)})}
function openGallery(){renderGallery();els.galleryModal.showModal()}
function renderGallery(){els.cgGrid.innerHTML='';CGS.forEach(c=>{const ok=state.meta.unlockedCG.includes(c.id);const b=document.createElement('button');b.className='cg-card'+(ok?'':' locked');b.innerHTML=`<img src="${c.src}" alt="${c.title}" loading="lazy" decoding="async"><span>${c.title}</span>`;if(ok)b.onclick=()=>showCG(c);els.cgGrid.appendChild(b)})}
function showCG(c){const d=document.createElement('dialog');d.className='modal';d.innerHTML=`<div class="modal-card wide" style="padding:12px"><div class="modal-head" style="padding:8px 8px 12px"><div><small>CG VIEW</small><h2 style="font-size:1.25rem">${c.title}</h2></div><button class="close-btn">×</button></div><img src="${c.src}" alt="${c.title}" style="display:block;width:100%;max-height:72vh;object-fit:contain;border-radius:18px;background:#140d20"></div>`;document.body.appendChild(d);$('.close-btn',d).onclick=()=>d.close();d.addEventListener('close',()=>d.remove());d.showModal()}
function updateSceneSelect(){const scenes=[['pro1','Prologue'],['routeSelect','Route Select'],['gift','Mystery Gift'],['wish','Wish Select'],['cake','Birthday Mission'],['letter','Secret Letter'],['ending','Ending']];els.sceneGrid.innerHTML='';scenes.forEach(([id,label])=>{const b=document.createElement('button');b.className='scene-btn';const ok=state.visited.includes(id)||state.meta.endingSeen;b.textContent=(ok?'▶ ':'🔒 ')+label;b.disabled=!ok;b.onclick=()=>{els.sceneModal.close();go(id)};els.sceneGrid.appendChild(b)})}
function openSceneSelect(){updateSceneSelect();els.sceneModal.showModal()}
function startNewRoute(){const meta=state.meta;state=freshState(meta);state.current='routeSelect';state.visited=['title','pro1','pro2','pro3','pro4','routeSelect'];save();closeAllModals();renderCurrent()}

function burstHearts(n=24){const fx=$('#tapFx');const em=['💗','💞','🌸','✨','♡'];for(let i=0;i<n;i++){const s=document.createElement('span');s.className='tap-spark';s.textContent=em[Math.floor(Math.random()*em.length)];s.style.left=(10+Math.random()*80)+'vw';s.style.top=(55+Math.random()*35)+'vh';s.style.animationDelay=(Math.random()*.35)+'s';fx.appendChild(s);setTimeout(()=>s.remove(),1200)}}
function createPetals(){const field=$('#petalField');for(let i=0;i<28;i++){const s=document.createElement('span');s.className='petal';s.textContent=i%3?'🌸':'✿';s.style.setProperty('--x',Math.random()*100+'vw');s.style.setProperty('--size',(10+Math.random()*14)+'px');s.style.setProperty('--op',(0.28+Math.random()*.48).toFixed(2));s.style.setProperty('--dur',(7+Math.random()*9)+'s');s.style.setProperty('--delay',(-Math.random()*14)+'s');s.style.setProperty('--sway',(-90+Math.random()*180)+'px');field.appendChild(s)}}
function sfx(kind){audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();const map={choose:[660,.12],unlock:[880,.32],candle:[520,.18],click:[600,.08]};const [f,d]=map[kind]||map.click;const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=kind==='unlock'?'triangle':'sine';o.frequency.setValueAtTime(f,audioCtx.currentTime);if(kind==='unlock')o.frequency.exponentialRampToValueAtTime(f*1.5,audioCtx.currentTime+d);g.gain.setValueAtTime(.035,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+d);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+d+.02)}
function toast(t){els.toast.textContent=t;els.toast.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>els.toast.classList.remove('show'),1500)}
function escapeHTML(s){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function makeCountdown(){if(!CONFIG.birthdayDate)return'';const target=new Date(CONFIG.birthdayDate+'T00:00:00');if(Number.isNaN(target.getTime()))return'';const diff=target-new Date();if(Math.abs(diff)<86400000)return`🎉 IT'S YOUR DAY, ${CONFIG.birthdayName}!`;if(diff>0)return`เหลือ ${Math.ceil(diff/86400000)} วันถึงวันเกิด`;return`Birthday Story สำหรับ ${CONFIG.birthdayName}`}

function tryPlayBGM(){els.bgm.volume=PREFS.volume;if(!els.bgm.paused)return;els.bgm.play().then(()=>{els.musicBtn.textContent='♪'}).catch(()=>{})}
async function toggleMusic(){try{els.bgm.volume=PREFS.volume;if(els.bgm.paused){await els.bgm.play();els.musicBtn.textContent='♪';toast('เปิด BGM แล้ว ♫')}else{els.bgm.pause();els.musicBtn.textContent='♫';toast('ปิด BGM แล้ว')}}catch{toast('แตะอีกครั้งเพื่อเปิดเพลง')}}
async function shareEndingCard(){try{const blob=await makeShareCard();const file=new File([blob],'birthday-ending.png',{type:'image/png'});const text=`Happy Birthday ${CONFIG.birthdayName} 🌸 · Yuri Birthday Visual Novel`;if(navigator.canShare?.({files:[file]})){await navigator.share({title:'Happy Birthday',text,files:[file]})}else if(navigator.share){await navigator.share({title:'Happy Birthday',text,url:location.href})}else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='birthday-ending.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('บันทึก Ending Card แล้ว')}}catch(e){if(e?.name!=='AbortError')toast('แชร์ไม่สำเร็จ ลองใหม่อีกครั้ง')}}
function makeShareCard(){return new Promise((resolve,reject)=>{
  const secret=state.secretHeartFound&&state.bond>=8;
  const c=document.createElement('canvas');c.width=c.height=1080;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,1080,1080);g.addColorStop(0,'#2d1742');g.addColorStop(.55,'#d7599a');g.addColorStop(1,'#7c6be8');
  x.fillStyle=g;x.fillRect(0,0,1080,1080);
  const im=new Image();
  im.onload=()=>{
    x.save();roundRect(x,90,120,900,506,42);x.clip();drawCover(x,im,90,120,900,506);x.restore();
    x.fillStyle='#fff';x.textAlign='center';
    x.font='700 38px "Noto Sans Thai",sans-serif';x.fillText('HAPPY BIRTHDAY',540,720);
    fitText(x,CONFIG.birthdayName,540,795,900,62,'800');
    x.font='500 30px "Noto Sans Thai",sans-serif';
    x.fillText(`${({sakura:'SAKURA',moon:'MOONLIGHT',heart:'HEARTBEAT'}[state.route]||'BIRTHDAY')} ROUTE · BOND ${state.bond}/10${secret?' · SECRET':''}`,540,855);
    x.font='500 28px "Noto Sans Thai",sans-serif';x.fillText('Yuri Birthday Visual Novel · V3.2',540,930);
    c.toBlob(b=>b?resolve(b):reject(new Error('blob')),'image/png',.92);
  };
  im.onerror=reject;im.src=secret?'assets/final.webp':ASSETS.ending;
})}
function drawCover(ctx,img,dx,dy,dw,dh){
  const ir=img.width/img.height,dr=dw/dh;let sw=img.width,sh=img.height,sx=0,sy=0;
  if(ir>dr){sw=img.height*dr;sx=(img.width-sw)/2}else{sh=img.width/dr;sy=(img.height-sh)*0.28}
  ctx.drawImage(img,sx,sy,sw,sh,dx,dy,dw,dh);
}
function fitText(ctx,text,cx,cy,maxWidth,size,weight){
  let s=size;
  do{ctx.font=`${weight} ${s}px "Noto Sans Thai",sans-serif`;s-=2}while(ctx.measureText(text).width>maxWidth&&s>22);
  ctx.fillText(text,cx,cy);
}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,w,h,r);else{ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}}

function closeAllModals(){$$('dialog[open]').forEach(d=>d.close())}
function setupEvents(){
  $('#newGameBtn').onclick=preserveMetaNewGame;$('#continueBtn').onclick=()=>{tryPlayBGM();renderCurrent()};$('#homeBtn').onclick=()=>renderTitle();els.nextBtn.onclick=advance;
  els.musicBtn.onclick=toggleMusic;$('#galleryBtn').onclick=openGallery;$('#achievementBtn').onclick=()=>{renderAchievements();els.achievementModal.showModal()};$('#menuBtn').onclick=()=>els.menuModal.showModal();$('#fullscreenBtn').onclick=()=>document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();
  $$('[data-close]').forEach(b=>b.onclick=()=>$('#'+b.dataset.close).close());$('#resumeBtn').onclick=()=>els.menuModal.close();$('#sceneSelectBtn').onclick=()=>{els.menuModal.close();openSceneSelect()};$('#shareBtn').onclick=shareEndingCard;
  $('#logBtn').onclick=()=>{els.menuModal.close();renderLog();els.logModal.showModal()};
  const autoBtn=$('#autoBtn'),speedBtn=$('#speedBtn'),vol=$('#volumeRange');
  const syncPrefUI=()=>{autoBtn.textContent=`⏯ Auto Play · ${PREFS.auto?'ON':'OFF'}`;speedBtn.textContent=`⚡ ความเร็วข้อความ · ${SPEEDS[PREFS.speed].label}`};
  autoBtn.onclick=()=>{PREFS.auto=!PREFS.auto;savePrefs();syncPrefUI();toast(PREFS.auto?'Auto Play เปิดแล้ว ⏯':'Auto Play ปิดแล้ว');if(PREFS.auto&&currentNode?.type==='dialogue'&&!typing)queueAuto(fullText);else clearTimeout(autoTimer)};
  speedBtn.onclick=()=>{PREFS.speed=(PREFS.speed+1)%SPEEDS.length;savePrefs();syncPrefUI();toast(`ความเร็วข้อความ: ${SPEEDS[PREFS.speed].label}`);if(currentNode?.type==='dialogue')typeText(fullText)};
  vol.value=Math.round(PREFS.volume*100);vol.oninput=()=>{PREFS.volume=vol.value/100;els.bgm.volume=PREFS.volume;savePrefs()};
  els.bgm.volume=PREFS.volume;syncPrefUI();$('#resetBtn').onclick=()=>{if(confirm('ล้าง Save, Achievement และ Gallery ทั้งหมดใช่ไหม?'))hardReset()};
  els.secretHeart.onclick=()=>{state.secretHeartFound=true;els.secretHeart.hidden=true;addBond(1,'secretHeart');unlockAchievement('secret_heart');burstHearts(30);save()};
  els.dialogueBox.addEventListener('click',e=>{if(e.target.closest('#nextBtn'))return;advance()});
  els.stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,.dialogue-box,.choice-panel,.event-card,.portrait'))return;
    if(currentNode?.type==='dialogue')setTimeout(advance,0);const sp=document.createElement('span');sp.className='tap-spark';sp.textContent=Math.random()>.45?'✨':'🌸';sp.style.left=(e.clientX-8)+'px';sp.style.top=(e.clientY-8)+'px';$('#tapFx').appendChild(sp);setTimeout(()=>sp.remove(),900)});
  let sx=0,sy=0;els.stage.addEventListener('touchstart',e=>{sx=e.changedTouches[0].clientX;sy=e.changedTouches[0].clientY},{passive:true});els.stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)){if(dx<0)advance();else back()}},{passive:true});
  addEventListener('keydown',e=>{
    if(e.target.closest('input,textarea,select'))return;
    const onButton=!!(e.target.tagName==='BUTTON'||e.target.closest?.('button'));
    const k=e.key.toLowerCase();
    if(e.key==='Enter'||e.key===' '){if(onButton)return;e.preventDefault();advance();return}
    if(e.key==='ArrowRight'){e.preventDefault();advance();return}
    if(e.key==='ArrowLeft'){back();return}
    if(e.key==='Escape'){closeAllModals();return}
    if(k==='m')toggleMusic();
    else if(k==='g')openGallery();
    else if(k==='a'){renderAchievements();els.achievementModal.showModal()}
    else if(k==='l'){renderLog();els.logModal.showModal()}
    else if(k==='f')$('#fullscreenBtn').click();
  });
  if(matchMedia('(pointer:fine)').matches){let pfx=0,pfy=0,pfq=false;els.stage.addEventListener('mousemove',e=>{const r=els.stage.getBoundingClientRect();pfx=(e.clientX-r.left)/r.width-.5;pfy=(e.clientY-r.top)/r.height-.5;if(pfq)return;pfq=true;requestAnimationFrame(()=>{pfq=false;els.stageBg.style.transform=`scale(1.05) translate(${pfx*-9}px,${pfy*-7}px)`})});els.stage.addEventListener('mouseleave',()=>els.stageBg.style.transform='scale(1.035)')}
  addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;const b=$('#installBtn');b.hidden=false;b.onclick=async()=>{deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;b.hidden=true}});
}

function initPWA(){if('serviceWorker'in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('./sw.js').catch(()=>{})}
createPetals();setupEvents();renderAchievements();initPWA();preload();
})();

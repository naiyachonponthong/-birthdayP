(()=>{
'use strict';

const STORAGE_KEY='yuriBirthdayV3Save';
const APP_VERSION='V4.0';
const REAL_GIFT_REVISION='v37';
const PREF_KEY='yuriBirthdayPrefs';
const SPEEDS=[{label:'ช้า',ms:34},{label:'ปกติ',ms:19},{label:'เร็ว',ms:8},{label:'ทันที',ms:0}];
const PREFS=Object.assign({speed:1,auto:false,volume:.6},(()=>{try{return JSON.parse(localStorage.getItem(PREF_KEY))||{}}catch{return{}}})());
function savePrefs(){try{localStorage.setItem(PREF_KEY,JSON.stringify(PREFS))}catch{}}
const LOG=[];
const params=new URLSearchParams(location.search);
const CONFIG={
  birthdayName:(params.get('name')||'P').slice(0,40),
  senderName:(params.get('from')||'เพื่อนที่ตั้งใจทำเว็บนี้ให้').slice(0,50),
  birthdayDate:params.get('date')||'',
  giftMessage:(params.get('message')||'เว็บนี้ตั้งใจทำให้เป็นของขวัญอีกชิ้นหนึ่งนะ หวังว่าตอนที่เล่นมาถึงตรงนี้จะได้ยิ้มบ้าง ขอให้ปีนี้มีเรื่องดี ๆ เข้ามาเยอะ ๆ ได้ทำสิ่งที่ชอบ ได้พักตอนเหนื่อย และขอให้ของขวัญที่เตรียมไว้ถูกใจนะ').slice(0,600),
};

const ASSETS={
  opening:'assets/cg-opening.webp', sakura:'assets/cg-sakura.webp', moon:'assets/cg-moon.webp', heart:'assets/cg-heart.webp',
  gift:'assets/cg-gift.webp', cake:'assets/cg-cake.webp', letter:'assets/cg-letter.webp', ending:'assets/cg-ending.webp', realOrder:'assets/real-gift-order.png'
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
    endTitle:'SAKURA ENDING · วันธรรมดาที่อ่อนโยน',
    letter:'นายเลือก Sakura Route ตั้งแต่ต้นเรื่อง — เส้นนี้เหมือนอนิเมะสโลว์ไลฟ์ที่ไม่มีฉากหวือหวา แต่ดูจบแล้วใจเบา ขอให้ปีนี้มีเช้าที่แสงแดดนุ่มพอดี มีบ่ายที่ได้พักแบบไม่รู้สึกผิด และมีเย็นที่นายยิ้มกับตัวเองได้เพราะเรื่องเล็ก ๆ ธรรมดา',
    ending:'“ปีที่ดีอาจไม่ใช่ปีที่มีพลุเต็มฟ้า... แต่อาจเป็นปีที่นายได้ใช้ชีวิตในจังหวะที่อ่อนโยนกับหัวใจตัวเองมากขึ้นก็ได้”',
    after:'ยูนะ: Sakura Route เหมือนตอนพิเศษฤดูใบไม้ผลิเลยใช่ไหมล่ะ ดูจบแล้วเหมือนมีลมอุ่น ๆ พัดอยู่ในใจ',
    preview:'ตอนต่อไป — “ลมเปลี่ยนทิศ แต่ทางเดินเส้นเดิมยังอุ่นเหมือนเคย” ...อย่าลืมดูต่อนะ'
  },
  moon:{
    tag:'Moonlight 🌙',
    endTitle:'MOONLIGHT ENDING · ใต้แสงจันทร์เดิม',
    letter:'นายเลือก Moonlight Route — เส้นของคนที่เหมาะกับฉากเงียบใต้แสงจันทร์ และเข้าใจความรู้สึกที่ไม่ต้องพูดออกมาทั้งหมด ขอให้ปีนี้นายมีใครสักคนที่นั่งอยู่ข้าง ๆ ได้แม้ในคืนที่คำพูดหายไป และยังมองเห็นใจนายเหมือนเดิม',
    ending:'“ไม่ต้องสว่างไสวตลอดเวลาก็ได้... พระจันทร์เองยังมีคืนที่พร่องแสง แต่ก็ยังสวยในแบบของมันเสมอ”',
    after:'อากิ: Moonlight Route เป็นเส้นที่เงียบที่สุด... แต่บางทีฉากที่พูดน้อยที่สุดก็มักติดอยู่ในใจนานที่สุด',
    preview:'ตอนต่อไป — “ถึงคืนนี้เมฆจะบังพระจันทร์ พรุ่งนี้มันก็ยังขึ้นตรงเดิม” ...แล้วเจอกันใหม่นะ'
  },
  heart:{
    tag:'Heartbeat 💗',
    endTitle:'HEARTBEAT ENDING · เสียงหัวใจที่ชัดขึ้น',
    letter:'นายเลือก Heartbeat Route — เส้นของคนที่ยอมรับเสียงหัวใจตัวเองได้เก่งขึ้นอีกนิด ขอให้ปีนี้มีใครสักคนที่ทำให้หัวใจเต้นแรงแบบในฉากสารภาพรัก แต่ในขณะเดียวกันก็ทำให้นายสบายใจพอจะเป็นตัวเองได้เต็มที่',
    ending:'“ถ้ามีความรู้สึกดี ๆ เดินเข้ามาหา ก็ไม่ต้องรีบหันหน้าหนีทุกครั้งก็ได้นะ... บางทีครั้งนี้มันอาจเป็นเรื่องดีที่ตั้งใจมาหานายจริง ๆ”',
    after:'ยูนะ: Heartbeat Route นี่แหละฟีลตอนจบที่เพลง ending ดังขึ้นพร้อมหัวใจเต้นแรงแบบสุด ๆ',
    preview:'ตอนต่อไป — “เสียงหัวใจที่ดังที่สุด คือตอนที่ยอมรับว่ามันดังจริง ๆ” ...ห้ามพลาดนะ'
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
  secret_end:{icon:'🔐',title:'Secret Ending',desc:'ปลดล็อกฉากจบลับ'},
  real_gift:{icon:'🎁',title:'Real Gift',desc:'เปิดฉากของขวัญจริงสำหรับ P'}
};

const els={
  loading:$('#loading'),loadingFill:$('#loadingFill'),loadingCopy:$('#loadingCopy'),app:$('#app'),stage:$('#stage'),stageBg:$('#stageBg'),
  titleScreen:$('#titleScreen'),realGiftTeaser:$('#realGiftTeaser'),dialogueBox:$('#dialogueBox'),choicePanel:$('#choicePanel'),eventCard:$('#eventCard'),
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
function freshState(meta){return {version:3,current:'title',history:[],bond:2,route:null,gift:null,wish:null,secretHeartFound:false,flags:{realGiftRevision:REAL_GIFT_REVISION,realGiftUnlocked:false,realGiftOpened:false,realGiftGate:false},visited:['title'],meta:meta||{achievements:[],unlockedCG:['opening'],clearedRoutes:[],endingSeen:false}}}
function loadState(){try{const s=JSON.parse(localStorage.getItem(STORAGE_KEY));if(s&&s.version===3){s.meta ||= {achievements:[],unlockedCG:['opening'],clearedRoutes:[],endingSeen:false};s.flags ||= {};s.visited ||= ['title'];if(s.flags.realGiftRevision!==REAL_GIFT_REVISION){s.flags.realGiftRevision=REAL_GIFT_REVISION;s.flags.realGiftUnlocked=false;s.flags.realGiftOpened=false;s.flags.realGiftGate=false;if(s.current==='realGift'||s.current==='credits')s.current='title'}return s}}catch{}return freshState()}
let state=loadState();
let typeTimer=null,autoTimer=null,fullText='',typing=false,currentNode=null,micSession=null,deferredInstall=null;
let audioCtx=null;
let musicMuted=false;
let endingTheme={active:false,timer:null,nodes:[],master:null};

const STORY={
  pro1:{type:'eyecatch',ep:'EPISODE 00',title:'SPECIAL DELIVERY',sub:'กล่องที่ไม่มีชื่อผู้ส่ง',jp:'特別配達',cta:'เปิดกล่อง ▶',bg:'opening',chapter:'PROLOGUE',next:'pro2',progress:4},
  pro2:{type:'dialogue',narr:true,chapter:'PROLOGUE · 01',bg:'opening',speaker:'บรรยาย',text:()=>`ค่ำวันธรรมดา — หน้าประตูห้องของ ${CONFIG.birthdayName} มีกล่องใบหนึ่งวางอยู่\nไม่มีชื่อผู้ส่ง ไม่มีที่อยู่ มีแค่ริบบิ้นสีชมพู กับการ์ดใบเล็กที่เขียนไว้ว่า —\n“ห้ามเปิดคนเดียวนะ”`,next:'pro3',progress:6},
  pro3:{type:'dialogue',narr:true,impact:'ป๊อก!',chapter:'PROLOGUE · 02',bg:'opening',speaker:'บรรยาย',text:'...แล้วกล่องนั้นก็ขยับ',next:'pro4',progress:8},
  pro4:{type:'dialogue',chapter:'PROLOGUE · 03',bg:'opening',speaker:'ยูนะ',mood:'tease',text:()=>`ฟุฟุ~ ในที่สุดก็มีคนเปิดจนได้! รอในกล่องมาสามวันเต็ม แทบจะกลายเป็นของขวัญหมดอายุอยู่แล้วนะเนี่ย ${CONFIG.birthdayName}`,next:'pro5',progress:10},
  pro5:{type:'dialogue',chapter:'PROLOGUE · 04',bg:'opening',speaker:'อากิ',mood:'shy',text:()=>`ยู–ยูนะ! โผล่ออกมาแบบนั้นเขาตกใจสิ...\nขอโทษนะ ${CONFIG.birthdayName} เราไม่ใช่พัสดุส่งผิดบ้าน... เราคือ “ตอนพิเศษวันเกิด” ที่มีคนตั้งใจสั่งทำมาให้นายโดยเฉพาะ`,next:'pro6',progress:12},
  pro6:{type:'dialogue',chapter:'PROLOGUE · 05',bg:'opening',speaker:'ยูนะ',mood:'smile',text:'วันเกิดคนอื่นได้เค้กหนึ่งก้อน แต่ของนายได้ทั้งอนิเมะหนึ่งตอน — มีเพลงเปิด มีฉากใจเต้น มีเครดิตตอนจบ แถมมีตอนจบลับที่ซ่อนไว้ให้ตามหาอีกต่างหาก!',next:'pro7',progress:14},
  pro7:{type:'dialogue',chapter:'PROLOGUE · 06',bg:'opening',speaker:'อากิ',mood:'soft',text:'ตั้งแต่วินาทีนี้ นายไม่ใช่คนดูแล้วนะ... นายคือตัวเอกของตอนนี้\nทุกอย่างที่นายเลือก จะเปลี่ยนบทของเรื่องจริง ๆ',next:'pro8',progress:16},
  pro8:{type:'dialogue',narr:true,chapter:'PROLOGUE · 07',bg:'opening',speaker:'บรรยาย',text:'〈เพลงเปิดดังขึ้น〉\nกลีบซากุระปลิวตัดผ่านหน้าจอ แสงไฟสาดขึ้นจากด้านหลังตัวละครทั้งสอง\nแล้วชื่อเรื่องก็ค่อย ๆ ลอยขึ้นกลางเฟรม...',next:'pro9',progress:18},
  pro9:{type:'eyecatch',ep:'EPISODE 01',title:'ROUTE SELECT',sub:'เลือกเส้นทางที่หัวใจเต้นแรงที่สุด',jp:'分岐する物語',cta:'เข้าสู่ตอนที่ 1 ▶',bg:'opening',chapter:'EPISODE 01',next:'routeSelect',progress:20},
  routeSelect:{type:'choice',chapter:'EPISODE 01 · BRANCH',kicker:'ROUTE SELECT',bg:'opening',title:'คืนนี้อยากเดิน Route แบบไหน?',description:'แต่ละ Route คือคนละตอนพิเศษ — บทพูด CG จดหมาย และ Ending จะต่างกันทั้งหมด เลือกตามฟีลหัวใจได้เลย',progress:22,choices:[
    {label:'🌸 Sakura Route',desc:'ตอนอบอุ่นแบบสโลว์ไลฟ์ ดูจบแล้วใจเบา',delta:1,route:'sakura',next:'sakura0'},
    {label:'🌙 Moonlight Route',desc:'ตอนเงียบใต้แสงจันทร์ ที่ไม่ต้องพูดก็เข้าใจ',delta:1,route:'moon',next:'moon0'},
    {label:'💗 Heartbeat Route',desc:'ตอนใจเต้นแรง พร้อมฉากสารภาพแบบเต็มจอ',delta:1,route:'heart',next:'heart0'}
  ]},

  sakura0:{type:'eyecatch',ep:'EPISODE 02',title:'SAKURA ROUTE',sub:'วันธรรมดาที่แสงแดดใจดีเป็นพิเศษ',jp:'桜の章',cta:'เริ่มตอนนี้ ▶',bg:'sakura',chapter:'SAKURA ROUTE',next:'sakura1',progress:25},
  sakura1:{type:'dialogue',chapter:'SAKURA ROUTE · 01',bg:'sakura',speaker:'อากิ',mood:'soft',text:'ดูสิ... กลีบซากุระปลิวพอดีกับจังหวะที่นายเลือกเลยนะ\nเหมือนฉากเปิดตอนที่ตัวเอกเดินขึ้นเนินไปโรงเรียนแล้วกล้องแพนตามช้า ๆ',next:'sakura2',progress:28},
  sakura2:{type:'dialogue',chapter:'SAKURA ROUTE · 02',bg:'sakura',speaker:'ยูนะ',mood:'tease',text:'อ๋อ ลืมบอกไป — เมื่อคืนอากิซ้อมพูดคำอวยพรหน้ากระจกอยู่ตั้งสี่สิบนาที\nพูดจบทีก็กุมหน้าตัวเองที ฟุฟุ~ น่ารักจะตาย',next:'sakura3',progress:30},
  sakura3:{type:'dialogue',chapter:'SAKURA ROUTE · 03',bg:'sakura',speaker:'อากิ',mood:'shy',impact:'วืด—!',text:'เ–เดี๋ยวสิยูนะ! ใครซ้อมกัน!\n...ก็แค่... อยากพูดให้ถูกจังหวะน่ะ วันเกิดมีปีละครั้งเอง จะพูดพลาดไม่ได้',next:'sakura4',progress:32},
  sakura4:{type:'choice',chapter:'SAKURA ROUTE · 04',kicker:'BOND CHOICE',bg:'sakura',title:'ถ้าพรุ่งนี้เป็นตอนพักใจของเรื่องนี้ นายอยากให้ฉากไหนเกิดขึ้น?',description:'เลือกฉากที่อยากอยู่ในนั้นนานที่สุด',progress:34,bondKey:'r1',choices:[
    {label:'☕ อยู่ร้านเงียบ ๆ ฟังเพลงยาว ๆ',desc:'ไม่ต้องทำอะไรให้คุ้ม แค่ได้พักจริง ๆ ก็พอ',delta:2,bondKey:'r1',next:'sakura5'},
    {label:'🌸 ออกไปเดินเล่นแล้วถ่ายรูปเรื่อย ๆ',desc:'ปล่อยให้วันธรรมดากลายเป็นความทรงจำดี ๆ',delta:1,bondKey:'r1',next:'sakura5'}
  ]},
  sakura5:{type:'dialogue',narr:true,chapter:'SAKURA ROUTE · 05',bg:'sakura',speaker:'บรรยาย',text:'ลมพัดผ่าน กลีบซากุระลอยขึ้นเป็นสายพร้อมกันทั้งเฟรม\nแสงแดดหักผ่านกิ่งไม้กลายเป็นวงกลมเล็ก ๆ บนพื้น\nและเป็นครั้งแรกของวันนั้นที่ไม่มีใครรีบไปไหนเลย',next:'sakura6',progress:36},
  sakura6:{type:'dialogue',chapter:'SAKURA ROUTE · 06',bg:'sakura',speaker:'ยูนะ',mood:'smile',text:'รู้ไหม ในอนิเมะ ตอนที่คนดูจำได้นานที่สุดมักไม่ใช่ตอนไคลแมกซ์หรอกนะ\nแต่เป็นตอนที่ตัวละครนั่งกินขนมกันเฉย ๆ แล้วหัวเราะเรื่องไร้สาระ\n...ปีนี้ขอให้นายมีตอนแบบนั้นเยอะ ๆ นะ',next:'sakura7',progress:38},
  sakura7:{type:'choice',chapter:'SAKURA ROUTE · 07',kicker:'BOND CHOICE',bg:'sakura',title:'ถ้าจะเก็บวันธรรมดาไว้หนึ่งวันแบบไม่ให้จางเลย นายจะเก็บยังไง?',description:'ไม่มีคำตอบผิด แต่คำตอบของนายจะเปลี่ยนบรรทัดสุดท้ายของเรื่อง',progress:40,choices:[
    {label:'📷 เก็บเป็นรูปไว้ดูตอนใจล้า',desc:'วันที่ดีควรมีหลักฐานไว้เตือนตัวเอง',delta:2,bondKey:'r2',next:'gift'},
    {label:'🍡 จำแค่รสของวันนั้นก็พอ',desc:'บางความทรงจำอยู่ได้ดีกว่าถ้าไม่ถูกบันทึก',delta:1,bondKey:'r2',next:'gift'}
  ]},

  moon0:{type:'eyecatch',ep:'EPISODE 02',title:'MOONLIGHT ROUTE',sub:'คืนที่คำพูดหายไป แต่ยังมีคนอยู่ข้าง ๆ',jp:'月夜の章',cta:'เริ่มตอนนี้ ▶',bg:'moon',chapter:'MOONLIGHT ROUTE',next:'moon1',progress:25},
  moon1:{type:'dialogue',chapter:'MOONLIGHT ROUTE · 01',bg:'moon',speaker:'ยูนะ',mood:'soft',text:'ดาดฟ้าหลังเลิกเรียน ลมเย็นนิดหน่อย ไฟเมืองอยู่ไกลลิบ ๆ\n...ฉากแบบนี้แหละที่อนิเมะชอบใช้ตอนตัวละครจะพูดเรื่องที่พูดตอนกลางวันไม่ได้',next:'moon2',progress:28},
  moon2:{type:'dialogue',chapter:'MOONLIGHT ROUTE · 02',bg:'moon',speaker:'อากิ',mood:'soft',text:'...',next:'moon3',progress:30},
  moon3:{type:'dialogue',chapter:'MOONLIGHT ROUTE · 03',bg:'moon',speaker:'อากิ',mood:'shy',text:'ขอโทษที เมื่อกี้ไม่ได้เงียบเพราะไม่รู้จะพูดอะไรนะ\n...แค่กำลังคิดว่า ถ้าเป็นตอนที่นายเหนื่อยมาก ๆ ฉันควรพูดอะไรถึงจะไม่ทำให้นายต้องฝืนยิ้ม',next:'moon4',progress:32},
  moon4:{type:'choice',chapter:'MOONLIGHT ROUTE · 04',kicker:'BOND CHOICE',bg:'moon',title:'ในคืนที่หัวใจล้าเหมือนฉากก่อนเพลง ending นายอยากได้อะไรที่สุด?',description:'เลือกสิ่งที่อยากให้โผล่มาในฉากนี้มากที่สุด',progress:34,choices:[
    {label:'🌙 คนที่อยู่ข้าง ๆ โดยไม่บังคับให้เล่า',desc:'ความเงียบที่ไม่ทำให้อึดอัด',delta:2,bondKey:'r1',next:'moon5'},
    {label:'🎧 เพลงดี ๆ กับเวลาที่เป็นของตัวเอง',desc:'พักใจให้เต็มก่อนค่อยกลับไปสู้ต่อ',delta:1,bondKey:'r1',next:'moon5'}
  ]},
  moon5:{type:'dialogue',narr:true,chapter:'MOONLIGHT ROUTE · 05',bg:'moon',speaker:'บรรยาย',text:'เมฆบางเคลื่อนผ่านหน้าพระจันทร์\nแสงหรี่ลงชั่วครู่ แล้วก็สว่างกลับมาเหมือนเดิม\nเป็นภาพที่กล้องค้างไว้นานกว่าปกติ — เหมือนเรื่องกำลังบอกอะไรบางอย่างโดยไม่ใช้บทพูด',next:'moon6',progress:36},
  moon6:{type:'dialogue',chapter:'MOONLIGHT ROUTE · 06',bg:'moon',speaker:'ยูนะ',mood:'soft',text:'เห็นไหมล่ะ พระจันทร์ยังมีคืนที่โดนเมฆบังเลย แต่ไม่มีใครหาว่ามันทำหน้าที่ได้แย่สักหน่อย\n...นายก็เหมือนกันนะ วันที่แสงหรี่ลง มันก็ยังเป็นนายคนเดิม',next:'moon7',progress:38},
  moon7:{type:'choice',chapter:'MOONLIGHT ROUTE · 07',kicker:'BOND CHOICE',bg:'moon',title:'ถ้าคืนหนึ่งนายเหนื่อยจนไม่อยากอธิบายอะไรเลย นายจะทำยังไง?',description:'คำตอบของนายจะกลายเป็นบรรทัดสุดท้ายของเส้นนี้',progress:40,choices:[
    {label:'💬 ส่งข้อความหาคนที่ไว้ใจสักคน',desc:'ไม่ต้องเล่าทั้งหมดก็ได้ แค่บอกว่าวันนี้เหนื่อย',delta:2,bondKey:'r2',next:'gift'},
    {label:'🌌 นั่งมองฟ้าเงียบ ๆ ให้ครบหนึ่งคืน',desc:'บางทีใจก็แค่อยากได้เวลา ไม่ได้อยากได้คำแนะนำ',delta:1,bondKey:'r2',next:'gift'}
  ]},

  heart0:{type:'eyecatch',ep:'EPISODE 02',title:'HEARTBEAT ROUTE',sub:'เตือนไว้ก่อน — ตอนนี้มีฉากใจเต้นแรง',jp:'鼓動の章',cta:'เริ่มตอนนี้ ▶',bg:'heart',chapter:'HEARTBEAT ROUTE',next:'heart1',progress:25},
  heart1:{type:'dialogue',chapter:'HEARTBEAT ROUTE · 01',bg:'heart',speaker:'อากิ',mood:'shy',impact:'ตึกตัก',text:'เ–เอ๊ะ?! เลือก Heartbeat จริงเหรอ...\nรู้ตัวใช่ไหมว่าเส้นนี้มีฉากที่กล้องจะซูมเข้าหน้าตัวละครแบบเต็มจอ แล้วมีเสียงหัวใจเต้นดังขึ้นมาเป็นพื้นหลัง',next:'heart2',progress:28},
  heart2:{type:'dialogue',chapter:'HEARTBEAT ROUTE · 02',bg:'heart',speaker:'ยูนะ',mood:'tease',text:'ก็ดีสิ ฉากใจเต้นแรงคือของหวานของอนิเมะนะ\nอากิ ถอยไปหนึ่งก้าว เดี๋ยวฉันจัดฉากสารภาพให้ดูเป็นตัวอย่าง',next:'heart3',progress:30},
  heart3:{type:'dialogue',chapter:'HEARTBEAT ROUTE · 03',bg:'heart',speaker:'ยูนะ',mood:'smile',text:()=>`〈กล้องซูมเข้า · แสงหลังฉากเปลี่ยนเป็นสีชมพู〉\n“${CONFIG.birthdayName}... ปีนี้ขอให้มีคนที่มองนายแล้วตาเป็นประกาย\nและทำให้นายรู้ว่า ไม่ต้องพยายามอยู่ฝ่ายเดียวตลอดไปก็ได้”`,next:'heart4',progress:32},
  heart4:{type:'choice',chapter:'HEARTBEAT ROUTE · 04',kicker:'BOND CHOICE',bg:'heart',title:'ถ้ามีใครสักคนทำให้เพลงเปิดในใจดังขึ้นทุกวัน...',description:'ตอบคำแรกที่ผุดขึ้นมาเลย ไม่ต้องคิดนาน',progress:34,choices:[
    {label:'💗 ก็รักษาคนนั้นไว้ดี ๆ',desc:'สิ่งดี ๆ ไม่จำเป็นต้องซับซ้อน',delta:2,bondKey:'r1',next:'heart5'},
    {label:'😳 ขอทำเป็นไม่รู้ก่อน เดี๋ยวเขิน',desc:'อย่างน้อยก็ยังยิ้มอยู่ใช่ไหมล่ะ',delta:1,bondKey:'r1',next:'heart5'}
  ]},
  heart5:{type:'dialogue',narr:true,chapter:'HEARTBEAT ROUTE · 05',bg:'heart',speaker:'บรรยาย',text:'ภาพค้างไว้หนึ่งจังหวะ\nเสียงรอบตัวเบาลงจนเหลือแค่เสียงเดียว — จังหวะเต้นของหัวใจตัวเอง\nในอนิเมะ ฉากแบบนี้แปลว่าเรื่องกำลังจะเปลี่ยนไปตลอดกาล',next:'heart6',progress:36},
  heart6:{type:'dialogue',chapter:'HEARTBEAT ROUTE · 06',bg:'heart',speaker:'อากิ',mood:'shy',text:'...ฉันว่าฉากเมื่อกี้ไม่ต้องซ้อมก็ได้นะ\nเพราะสิ่งที่ยูนะพูด เป็นสิ่งที่ฉันอยากพูดมาตั้งแต่ต้นเรื่องอยู่แล้ว',next:'heart7',progress:38},
  heart7:{type:'choice',chapter:'HEARTBEAT ROUTE · 07',kicker:'BOND CHOICE',bg:'heart',title:'ถ้าปีนี้มีความรู้สึกดี ๆ เดินเข้ามาหานาย นายจะรับมือยังไง?',description:'คำตอบนี้จะกลายเป็นบรรทัดปิดของเส้น Heartbeat',progress:40,choices:[
    {label:'🌷 ลองเปิดใจดูสักตั้ง',desc:'ถึงจะกลัว แต่ก็อยากรู้ว่าปลายทางเป็นยังไง',delta:2,bondKey:'r2',next:'gift'},
    {label:'🛡️ ค่อย ๆ ก็ได้ ไม่ต้องรีบ',desc:'ใจตัวเองสำคัญกว่าความเร็วของเรื่อง',delta:1,bondKey:'r2',next:'gift'}
  ]},

  gift:{type:'event',event:'gift',chapter:'EPISODE 03 · MYSTERY GIFT',bg:'gift',progress:44},
  giftReveal:{type:'event',event:'giftReveal',chapter:'GIFT UNLOCKED',bg:'gift',progress:48},
  bridge1:{type:'dialogue',narr:true,chapter:'EPISODE 03 · INTERLUDE',bg:'gift',speaker:'บรรยาย',text:'〈ดนตรีเปลี่ยนเป็นท่อนอบอุ่น〉\nกล่องเปล่าถูกวางลงข้างตัว เศษริบบิ้นยังกองอยู่บนพื้น\nแล้วยูนะก็ยกมือขึ้นเหมือนนึกอะไรออก — “เดี๋ยวนะ! ยังไม่จบแค่นี้!”',next:'wish',progress:52},
  wish:{type:'choice',chapter:'EPISODE 03 · WISH',kicker:'WISH SELECT',bg:'sakura',title:'ถ้าเลือกพรให้เกิดขึ้นก่อนหนึ่งอย่าง...',description:'อีกสองพรจะแอบแถมให้ทีหลังอยู่ดี เพราะวันเกิดทั้งทีจะให้เลือกจริงแค่ข้อเดียวได้ยังไง',progress:56,choices:[
    {label:'🍀 Luck',desc:'จังหวะดี ๆ และโอกาสที่มาในเวลาพอดี',delta:1,wish:'luck',next:'wishResult'},
    {label:'✨ Smile',desc:'มีเรื่องให้ยิ้ม และมีมุมให้พักในวันที่เหนื่อย',delta:1,wish:'smile',next:'wishResult'},
    {label:'💗 Love',desc:'ความสัมพันธ์ที่จริงใจ สบายใจ และไม่ต้องฝืนตัวเอง',delta:1,wish:'love',next:'wishResult'}
  ]},
  wishResult:{type:'event',event:'wishResult',chapter:'WISH RECEIVED',bg:'sakura',progress:60},
  bridge2:{type:'eyecatch',ep:'EPISODE 04',title:'FINAL MISSION',sub:'เทียนสี่ดวง กับคำอธิษฐานที่ห้ามพูดออกมา',jp:'最後の任務',cta:'ไปหาเค้ก 🎂',bg:'cake',chapter:'EPISODE 04',next:'cake',progress:64},
  cake:{type:'event',event:'cake',chapter:'EPISODE 04 · FINAL MISSION',bg:'cake',progress:72},
  letter:{type:'event',event:'letter',chapter:'SECRET LETTER',bg:'letter',progress:84},
  bridge3:{type:'eyecatch',ep:'FINAL EPISODE',title:'TRUE ENDING',sub:'เพลงจบกำลังจะดังขึ้นแล้ว',jp:'最終話',cta:'เปิดตอนจบ ✦',bg:'ending',chapter:'FINAL EPISODE',next:'ending',progress:88},
  ending:{type:'event',event:'ending',chapter:'TRUE ENDING',bg:'ending',progress:94},
  realGift:{type:'event',event:'realGift',chapter:'REAL GIFT',bg:'gift',progress:98},
  credits:{type:'event',event:'credits',chapter:'END CREDITS',bg:'ending',progress:100},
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
  if(id==='realGift'&&!state.flags.realGiftUnlocked){toast('ของขวัญยังล็อกอยู่ ต้องเล่นถึง Ending ก่อนนะ 💗');return}
  if(id==='credits'&&!state.flags.realGiftOpened){toast('เปิดของขวัญก่อน แล้ว Credits จะปลดล็อก ✨');return}
  const endingScenes=['ending','realGift','credits'];
  if(!endingScenes.includes(id)&&endingTheme.active)stopEndingTheme(!musicMuted);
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
  if(node.type==='eyecatch')renderEyecatch(node);
  if(node.type==='choice')renderChoice(node);
  if(node.type==='event')renderEvent(node.event);
  maybeShowSecretHeart(id);
  updateSceneSelect();
}
function renderTitle(){if(endingTheme.active)stopEndingTheme(!musicMuted);hidePanels();setBg('opening');setChapter('SPECIAL DELIVERY');els.routePill.hidden=true;els.titleScreen.hidden=false;updateProgress(0);updateBondUI();
  const title=els.titleScreen.querySelector('h1');title.innerHTML=`ของขวัญวันเกิด<br><span>สำหรับ ${escapeHTML(CONFIG.birthdayName)}</span>`;
  const kicker=els.titleScreen.querySelector('.title-kicker');if(kicker)kicker.textContent=`SPECIAL DELIVERY · FOR ${CONFIG.birthdayName}`;
  if(els.realGiftTeaser){const b=$('b',els.realGiftTeaser),s=$('small',els.realGiftTeaser),e=$('em',els.realGiftTeaser);b.textContent=`มีของขวัญจริงรอ ${CONFIG.birthdayName} อยู่ด้วย`;if(state.flags.realGiftOpened){s.textContent='เปิดแล้ว ✨ แตะเพื่อดูฉากของขวัญอีกครั้ง';e.textContent='OPENED';els.realGiftTeaser.classList.add('unlocked')}else if(state.flags.realGiftUnlocked){s.textContent='ปลดล็อกแล้ว — แตะเพื่อเปิดของขวัญ 🎁';e.textContent='OPEN';els.realGiftTeaser.classList.add('unlocked')}else{s.textContent='ยังเปิดไม่ได้ — เล่นเนื้อเรื่องให้ถึง Ending ก่อนนะ ✨';e.textContent='LOCKED';els.realGiftTeaser.classList.remove('unlocked')}}
  const c=$('#continueBtn');c.hidden=!(state.current&&state.current!=='title');
  const countdown=makeCountdown();if(countdown)els.titleScreen.querySelector('p').textContent=countdown+' · มี Route, Bond, Achievement และ Secret Ending รออยู่ 🌸';
  updateSceneSelect();
}
const HEART_SCENES=['sakura2','sakura6','moon2','moon6','heart2','heart6','giftReveal','wishResult','cake','letter'];
function maybeShowSecretHeart(id){
  if(state.secretHeartFound||!HEART_SCENES.includes(id))return;
  els.secretHeart.hidden=false;
  els.secretHeart.style.right=(4+Math.random()*9).toFixed(1)+'%';
  els.secretHeart.style.bottom=(16+Math.random()*26).toFixed(1)+'%';
  if(!state.flags.heartHint){state.flags.heartHint=true;setTimeout(()=>toast('บางฉากมีหัวใจสีชมพูแอบซ่อนอยู่นะ 👀'),1400)}
}
function hidePanels(){els.titleScreen.hidden=true;els.dialogueBox.hidden=true;els.choicePanel.hidden=true;els.eventCard.hidden=true;els.portraitLeft.hidden=true;els.portraitRight.hidden=true;els.secretHeart.hidden=true;els.stage.classList.remove('event-focus','gift-reveal-mode','credits-mode','eyecatch-mode');els.eventCard.classList.remove('real-gift-card','credits-card','eyecatch-card');els.dialogueBox.classList.remove('narration')}
function setBg(key){els.stageBg.style.backgroundImage=`url('${ASSETS[key]||ASSETS.opening}')`;els.stage.dataset.bg=key}
function setChapter(t){els.chapterPill.textContent=t;els.statusText.textContent=t}
function updateRoutePill(){if(!state.route){els.routePill.hidden=true;return}const names={sakura:'🌸 SAKURA',moon:'🌙 MOONLIGHT',heart:'💗 HEARTBEAT'};els.routePill.textContent=names[state.route];els.routePill.hidden=false}
function updateProgress(n){els.storyFill.style.width=Math.max(0,Math.min(100,n))+'%'}
function updateBondUI(){state.bond=Math.max(0,Math.min(10,state.bond));els.bondValue.textContent=`${state.bond}/10`;els.bondFill.style.width=(state.bond*10)+'%';if(state.bond>=8)unlockAchievement('high_bond',false)}
function addBond(delta,key){if(key&&state.flags[key])return;state.bond=Math.min(10,state.bond+delta);if(key)state.flags[key]=true;updateBondUI();save();burstHearts(Math.max(5,delta*5));toast(`BOND +${delta} 💗`)}

function renderDialogue(node){
  els.dialogueBox.hidden=false;
  const narr=!!node.narr;
  els.dialogueBox.classList.toggle('narration',narr);
  if(narr){els.portraitLeft.hidden=true;els.portraitRight.hidden=true;els.speaker.textContent='บรรยาย';els.emotion.textContent='monologue'}
  else{showPortraits(node.speaker,node.mood);els.speaker.textContent=node.speaker;els.emotion.textContent=node.mood||'normal'}
  els.dialogueProgress.textContent=node.chapter||'STORY';els.nextBtn.textContent='ต่อ ▶';
  fullText=typeof node.text==='function'?node.text():node.text;
  pushLog(narr?'บรรยาย':node.speaker,fullText);
  if(node.impact)showImpact(node.impact);
  typeText(fullText);
}
function showImpact(word){
  const fx=$('#tapFx');const s=document.createElement('span');s.className='impact-word';s.textContent=word;fx.appendChild(s);setTimeout(()=>s.remove(),1500);
}
function renderEyecatch(node){
  els.eventCard.hidden=false;els.stage.classList.add('event-focus','eyecatch-mode');els.eventCard.classList.add('eyecatch-card');
  els.eventContent.innerHTML='';els.eventActions.innerHTML='';
  eventHeader(node.ep||'EPISODE',node.title||'',node.sub||'');
  els.eventContent.innerHTML=`<div class="eyecatch"><span class="eyecatch-jp">${escapeHTML(node.jp||'')}</span><span class="eyecatch-line"></span><span class="eyecatch-tip">แตะตรงไหนก็ได้เพื่อเริ่มตอนนี้</span></div>`;
  actionButton(node.cta||'เริ่มตอนนี้ ▶',()=>go(node.next));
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
  if(node.type==='eyecatch'){go(node.next);return}
  if(node.type==='dialogue'){if(typing)return finishTyping();go(node.next)}
}
function showPortraits(speaker,mood){els.portraitLeft.hidden=false;els.portraitRight.hidden=false;const isY=speaker==='ยูนะ';els.portraitLeft.className='portrait portrait-left '+(isY?'active ':'dim ')+`mood-${mood||'soft'}`;els.portraitRight.className='portrait portrait-right '+(!isY?'active ':'dim ')+`mood-${mood||'soft'}`;const emoji={soft:'♡',smile:'✦',shy:'♡',tease:'♪'}[mood]||'♡';if(isY)els.yunaMood.textContent=emoji;else els.akiMood.textContent=emoji}

function renderChoice(node){
  els.choicePanel.hidden=false;els.choiceKicker.textContent=node.kicker||'SELECT';els.choiceTitle.textContent=node.title;els.choiceDescription.textContent=node.description||'';els.choiceList.innerHTML='';
  node.choices.forEach((c,i)=>{const b=document.createElement('button');b.className='choice-btn';b.innerHTML=`<span class="delta">${c.delta?'♡':''}</span><b>${c.label}</b><small>${c.desc||''}</small>`;b.onclick=()=>choose(c,i);els.choiceList.appendChild(b)})
}
function choose(c,index){sfx('choose');if(c.route){state.route=c.route;unlockCG(c.route);unlockAchievement('route_chosen');addBond(c.delta||0,'routeChoice');state.flags.routeChoiceIndex=index} else if(c.wish){state.wish=c.wish;unlockAchievement('wish');addBond(c.delta||0,'wishChoice');state.flags.wishChoiceIndex=index}else addBond(c.delta||0,c.bondKey||'bondChoice');save();go(c.next)}

function renderEvent(kind){els.eventCard.hidden=false;els.stage.classList.add('event-focus');els.eventContent.innerHTML='';els.eventActions.innerHTML='';
  if(kind==='gift')renderGift(); if(kind==='giftReveal')renderGiftReveal(); if(kind==='wishResult')renderWishResult(); if(kind==='cake')renderCake(); if(kind==='letter')renderLetter(); if(kind==='ending')renderEnding(); if(kind==='realGift')renderRealGift(); if(kind==='credits')renderCredits(); if(kind==='after')renderAfter();
}
function eventHeader(badge,title,text){els.eventBadge.textContent=badge;els.eventTitle.textContent=title;els.eventText.textContent=text||''}
function actionButton(label,fn,secondary=false,variant=''){const b=document.createElement('button');b.className='event-btn'+(secondary?' secondary':'')+(variant?' '+variant:'');b.textContent=label;b.onclick=fn;els.eventActions.appendChild(b);return b}
function renderGift(){eventHeader('CHAPTER 02 · MYSTERY GIFT','เลือกกล่องของขวัญหนึ่งใบ','ไม่มีคำตอบผิด แต่ของข้างในแต่ละกล่องมีข้อความคนละแบบ');els.eventContent.innerHTML=`<div class="cg-preview" style="background-image:url('${ASSETS.gift}')"></div><div class="gift-grid"><button class="gift-choice" data-gift="pink">🎁<small>PINK BOX</small></button><button class="gift-choice" data-gift="violet">🎀<small>VIOLET BOX</small></button><button class="gift-choice" data-gift="gold">✨<small>GOLD BOX</small></button></div>`;$$('.gift-choice',els.eventContent).forEach(b=>b.onclick=()=>{state.gift=b.dataset.gift;addBond(1,'giftOpen');unlockAchievement('gift_open');unlockCG('gift');sfx('unlock');go('giftReveal')})}
function renderGiftReveal(){const msgs={pink:'“ขอให้มีเรื่องน่ารัก ๆ เข้ามาในวันที่ไม่ได้คาดหวัง”',violet:'“ขอให้สิ่งที่นายตั้งใจ ค่อย ๆ กลายเป็นเรื่องจริงทีละอย่าง”',gold:'“ขอให้โชคดีแบบไม่ต้องลุ้น และมีคนดี ๆ อยู่ข้าง ๆ แบบไม่ต้องขอ”'};eventHeader('GIFT UNLOCKED ✨','Birthday Pass · Unlimited',msgs[state.gift]||msgs.pink);els.eventContent.innerHTML=`<div class="ticket"><small>YURI BIRTHDAY PASS · ${APP_VERSION}</small><b>UNLIMITED HAPPY DAYS</b><small>VALID: วันนี้ → วันเกิดปีหน้า<br>INCLUDES: โชคดี × ∞ · รอยยิ้ม × ∞ · คนดี ๆ × ∞</small></div><div class="real-gift-locked"><span>🎁</span><div><b>ยังมีของขวัญจริงอีก 1 ชิ้น</b><small>แต่ฉากนี้ยังล็อกอยู่ — เล่นให้ถึงตอนจบก่อนนะ ${escapeHTML(CONFIG.birthdayName)}</small></div><em>LOCKED</em></div>`;actionButton('เลือกพรประจำปี ✦',()=>go('bridge1'));}
function renderWishResult(){const data={luck:['🍀 Luck × 2','ขอให้มีจังหวะดี ๆ เข้ามาหาแบบไม่ทันตั้งตัว และทุกครั้งที่ต้องเลือกทาง ขอให้หัวใจพาไปเจอทางที่เหมาะกับนายที่สุด'],smile:['✨ Smile × ∞','ขอให้มีเรื่องเล็ก ๆ ให้ยิ้มได้ทุกวัน แม้วันที่เหนื่อย ขอให้มีมุมหนึ่งที่รู้สึกปลอดภัยและสบายใจเสมอ'],love:['💗 Love, the gentle kind','ขอให้รายล้อมด้วยคนที่จริงใจ ความสัมพันธ์ที่ไม่ทำให้ต้องลดความเป็นตัวเอง และความรักในทุกรูปแบบที่ทำให้หัวใจเบาขึ้น']};const [t,txt]=data[state.wish]||data.smile;eventHeader('WISH RECEIVED',t,'อีกสองพรแอบใส่มาให้แล้ว เพราะวันเกิดทั้งทีจะให้เลือกจริง ๆ แค่ข้อเดียวได้ยังไง');els.eventContent.innerHTML=`<div class="wish-result"><b>คำอวยพร</b><p>${txt}</p></div>`;actionButton('ไปหาเค้ก 🎂',()=>go('bridge2'))}
function renderCake(){eventHeader('FINAL MISSION','ดับเทียน 4 ดวง 🎂','แตะเทียนทีละดวง หรือกดใช้ไมค์แล้วเป่าใส่มือถือ/คอมก็ได้');unlockCG('cake');const wrap=document.createElement('div');wrap.className='cake-area';wrap.innerHTML=`<div class="cake"><div class="candles">${[0,1,2,3].map(i=>`<button class="candle" data-i="${i}" aria-label="เทียนดวงที่ ${i+1}"><i></i><b></b></button>`).join('')}</div><div class="cake-top"></div><div class="cake-layer1"></div><div class="cake-layer2"></div></div><div class="mic-row"><button class="event-btn secondary" id="micBtn" type="button">🎙️ ใช้ไมค์เป่าเทียน</button></div><div class="mic-status" id="micStatus">Fallback: แตะเทียนได้เสมอ</div>`;els.eventContent.appendChild(wrap);let out=0;$$('.candle',wrap).forEach(c=>c.onclick=()=>extinguish(c));function extinguish(c){if(c.classList.contains('out'))return;c.classList.add('out');out++;sfx('candle');if(out===4){stopMic();addBond(1,'cakeClear');unlockAchievement('candle_master');setTimeout(()=>go('letter'),700)}}$('#micBtn',wrap).onclick=()=>startMicBlow(()=>{const c=$('.candle:not(.out)',wrap);if(c)extinguish(c)},$('#micStatus',wrap))}
async function startMicBlow(onBlow,status){if(!navigator.mediaDevices?.getUserMedia){status.textContent='เบราว์เซอร์นี้ไม่รองรับไมค์ — แตะเทียนแทนได้';return}stopMic();try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();const source=audioCtx.createMediaStreamSource(stream),an=audioCtx.createAnalyser();an.fftSize=1024;source.connect(an);const data=new Uint8Array(an.fftSize);let last=0;const loop=()=>{an.getByteTimeDomainData(data);let sum=0;for(const v of data){const x=(v-128)/128;sum+=x*x}const rms=Math.sqrt(sum/data.length);status.textContent=`กำลังฟัง... ระดับลม ${Math.round(rms*100)}%`;if(rms>.14&&Date.now()-last>650){last=Date.now();onBlow()}micSession.raf=requestAnimationFrame(loop)};micSession={stream,raf:requestAnimationFrame(loop)};status.textContent='ไมค์พร้อม — ลองเป่าได้เลย 💨'}catch{status.textContent='ไม่ได้รับสิทธิ์ไมค์ — แตะเทียนแทนได้'}}
function stopMic(){if(!micSession)return;cancelAnimationFrame(micSession.raf);micSession.stream.getTracks().forEach(t=>t.stop());micSession=null}
function renderLetter(){eventHeader('SECRET LETTER UNLOCKED 💌','จดหมายที่ซ่อนอยู่หลังแสงเทียน','เปิดช้า ๆ เพราะนี่คือข้อความที่ตั้งใจเก็บไว้ท้ายเรื่อง');unlockCG('letter');const flavor=ROUTE_FLAVOR[state.route];
  els.eventContent.innerHTML=`<div class="letter"><p><b>ถึง ${escapeHTML(CONFIG.birthdayName)},</b></p><p>สุขสันต์วันเกิดนะ 🌸 ขอให้ปีนี้มีทั้งวันธรรมดาแสนอบอุ่น ฉากฮาแบบไม่ทันตั้งตัว และตอนพิเศษเล็ก ๆ ที่ทำให้นายรู้สึกว่า “ดีจังที่ได้โตมาถึงวันนี้”</p>${flavor?`<p class="route-line">${escapeHTML(flavor.letter)}</p>`:''}<p>ถ้ามีบางตอนที่หม่นไปบ้าง ก็ขอให้จำไว้ว่านั่นยังไม่ใช่ตอนจบ—แค่อาร์กพักใจเท่านั้นเอง ขอให้ตอนต่อไปของชีวิตเต็มไปด้วยคนดี ๆ แสงแดดอ่อน ๆ และเหตุผลใหม่ ๆ ที่ทำให้อยากกดดูวันพรุ่งนี้ต่อเสมอ ✨</p><div class="signature">— ${escapeHTML(CONFIG.senderName)} 💗</div></div>`;actionButton('เปิด True Ending ✦',()=>{state.flags.realGiftGate=true;save();go('bridge3')})}
function renderEnding(){const secret=state.secretHeartFound&&state.bond>=8;const flavor=ROUTE_FLAVOR[state.route];
  const naturalUnlock=state.flags.realGiftGate===true;
  if(naturalUnlock){state.flags.realGiftUnlocked=true;state.flags.realGiftGate=false;state.flags.realGiftRevision=REAL_GIFT_REVISION;save()}
  startEndingTheme();
  eventHeader(secret?'🔐 SECRET ENDING':(flavor?flavor.endTitle:'TRUE ENDING'),secret?`Secret Ending · ${CONFIG.birthdayName}`:`Happy Birthday, ${CONFIG.birthdayName} 💗`,secret?'หัวใจลับ + Bond สูงพอ ทำให้ฉากจบพิเศษถูกปลดล็อกแล้ว':'Route นี้จบแล้ว... แต่ยังมีของขวัญชิ้นสุดท้ายรออยู่');unlockCG('ending');if(secret)unlockCG('secret');completeRoute(secret);const routeName=flavor?flavor.tag:'Birthday';const special=secret?'“จริง ๆ แล้วของขวัญที่ดีที่สุดไม่ใช่ Route ไหนเลย แต่คือการที่นายได้เลือกสิ่งที่ทำให้ตัวเองมีความสุข โดยไม่ต้องขออนุญาตใคร”':'';els.eventContent.innerHTML=`<div class="cg-preview" style="background-image:url('${secret?'assets/final.webp':ASSETS.ending}');background-position:center 38%"></div><div class="ending-score"><span class="score-pill">ROUTE · ${routeName}</span><span class="score-pill">BOND · ${state.bond}/10</span><span class="score-pill">CG · ${state.meta.unlockedCG.length}/${CGS.length}</span></div>${flavor?`<div class="wish-result route-ending"><b>${escapeHTML(flavor.tag)} · บรรทัดสุดท้ายของเส้นนี้</b><p>${escapeHTML(flavor.ending)}</p></div>`:''}${special?`<div class="wish-result"><b>Secret Message</b><p>${special}</p></div>`:''}${state.flags.realGiftUnlocked?`<button class="ending-next-gift open-gift-hint" id="endingGiftCard" type="button"><span>🎁</span><div><b>ของขวัญจริงปลดล็อกแล้ว!</b><small>แตะตรงนี้ หรือปุ่มสีชมพูด้านล่าง เพื่อเปิดกล่องของขวัญจริง</small></div><em>เปิดเลย ▶</em></button>`:`<div class="ending-next-gift locked"><span>🔒</span><div><b>ของขวัญยังล็อกอยู่</b><small>ต้องเล่นผ่าน Secret Letter → Ending ตามเนื้อเรื่องก่อน จึงจะเปิดได้</small></div></div>`}`;
  if(state.flags.realGiftUnlocked){const card=$('#endingGiftCard',els.eventContent);if(card)card.onclick=()=>go('realGift');actionButton('🎁 เปิดของขวัญจริง — แตะตรงนี้',()=>go('realGift'),false,'hero-cta')}else actionButton('กลับไป Secret Letter 💌',()=>go('letter'));actionButton('Share Ending Card ↗',shareEndingCard,true);burstHearts(secret?45:28)}
function renderRealGift(){
  if(!state.flags.realGiftUnlocked){eventHeader('🔒 GIFT LOCKED','ยังเปิดของขวัญไม่ได้','เล่นเนื้อเรื่องตามลำดับจนถึง Ending ก่อน แล้วกลับมาเปิดอีกครั้งนะ');els.eventContent.innerHTML='<div class="real-gift-locked-block"><span>🎁</span><b>ของขวัญยังล็อกอยู่</b><p>ต้องผ่าน Secret Letter → True Ending ในรอบการเล่นจริงก่อน</p></div>';actionButton('กลับหน้าแรก',()=>{state.current='title';save();renderTitle()});return}
  startEndingTheme();
  els.stage.classList.add('gift-reveal-mode');els.eventCard.classList.add('real-gift-card');
  eventHeader('🎁 SPECIAL DELIVERY',`กล่องสุดท้ายสำหรับ ${CONFIG.birthdayName}`,'ขั้นตอนง่าย ๆ 2 ขั้น — แตะกล่อง (หรือปุ่มด้านล่าง) เพื่อแกะริบบิ้น แล้วแตะอีกครั้งเพื่อเปิดฝา');
  els.eventContent.innerHTML=`<div class="gift-reveal-scene" id="giftRevealScene"><div class="gift-light-rays" aria-hidden="true"></div><button class="gift-reveal-box" id="giftRevealBox" type="button" aria-label="แกะกล่องของขวัญ"><span class="gift-tap-ring" aria-hidden="true"></span><span class="gift-reveal-shadow"></span><span class="gift-reveal-body"><i></i></span><span class="gift-reveal-lid"><i></i><b class="gift-bow">🎀</b></span><span class="gift-reveal-glow"></span></button><div class="gift-tap-arrow" id="giftTapArrow" aria-hidden="true">👆</div><div class="gift-reveal-instruction" id="giftRevealInstruction"><b>ขั้นที่ 1 / 2</b><span>แตะที่กล่อง เพื่อแกะริบบิ้น 🎀</span></div><button class="gift-open-cta" id="giftOpenCta" type="button">🎀 แตะที่นี่เพื่อแกะริบบิ้น</button><figure class="real-order-proof real-order-proof-hero" id="realOrderProof" hidden><div class="real-order-head"><span>🎁</span><div><b>เซอร์ไพรส์! ของขวัญกำลังเดินทางมาแล้ว</b><small>คำสั่งซื้อของขวัญจริงสำหรับ ${escapeHTML(CONFIG.birthdayName)}</small></div></div><button class="real-order-image-button" id="realOrderImageButton" type="button" aria-label="ดูรูปคำสั่งซื้อของขวัญแบบเต็มจอ"><img id="realOrderImage" src="${ASSETS.realOrder}" alt="รายละเอียดคำสั่งซื้อของขวัญสำหรับ ${escapeHTML(CONFIG.birthdayName)}" loading="eager" decoding="async"></button><figcaption>แตะรูปเพื่อดูเต็มจอ · ของจริงกำลังจัดส่งอยู่ ✨</figcaption></figure><div class="final-gift-message" id="finalGiftMessage" hidden><small>FINAL MESSAGE · FROM ${escapeHTML(CONFIG.senderName)}</small><h3>สุขสันต์วันเกิดนะ ${escapeHTML(CONFIG.birthdayName)} 🎂</h3><p>${escapeHTML(CONFIG.giftMessage)}</p><div class="gift-real-hint">🎁 ของขวัญจริงไม่ได้อยู่แค่ในหน้าจอ — มันกำลังเดินทางไปหา ${escapeHTML(CONFIG.birthdayName)} แล้ว</div><div class="final-message-sign">— ${escapeHTML(CONFIG.senderName)} ♡</div></div></div>`;
  const scene=$('#giftRevealScene',els.eventContent),box=$('#giftRevealBox',els.eventContent),instruction=$('#giftRevealInstruction',els.eventContent),proof=$('#realOrderProof',els.eventContent),orderImg=$('#realOrderImage',els.eventContent),orderBtn=$('#realOrderImageButton',els.eventContent),message=$('#finalGiftMessage',els.eventContent),cta=$('#giftOpenCta',els.eventContent),arrow=$('#giftTapArrow',els.eventContent);let step=0;
  if(orderBtn)orderBtn.onclick=()=>showRealOrderImage();
  if(orderImg){orderImg.onerror=()=>{if(orderImg.dataset.retry)return;orderImg.dataset.retry='1';orderImg.src='assets/real-gift-order.png?reload='+Date.now()}}
  const openStep=()=>{if(step===0){step=1;scene.classList.add('untied');instruction.innerHTML='<b>ขั้นที่ 2 / 2</b><span>ริบบิ้นคลายแล้ว — แตะอีกครั้งเพื่อเปิดฝากล่อง ✨</span>';if(cta)cta.textContent='📦 แตะที่นี่เพื่อเปิดฝากล่อง';sfx('choose');return}if(step===1){step=2;scene.classList.add('opened');instruction.innerHTML='<b>OPENED ✨</b><span>ของขวัญเปิดแล้ว — เลื่อนดูด้านล่างได้เลย</span>';if(cta)cta.hidden=true;if(arrow)arrow.hidden=true;state.flags.realGiftOpened=true;save();unlockAchievement('real_gift');sfx('unlock');burstHearts(64);setTimeout(()=>{proof.hidden=false;requestAnimationFrame(()=>proof.classList.add('show'));eventHeader('✨ GIFT OPENED',`Happy Birthday, ${CONFIG.birthdayName}`,`ของขวัญจริงกำลังเดินทางไปหา ${CONFIG.birthdayName} แล้ว 🎁`);setTimeout(()=>proof.scrollIntoView({behavior:'smooth',block:'start'}),120)},430);setTimeout(()=>{message.hidden=false;requestAnimationFrame(()=>message.classList.add('show'));actionButton('ดู Anime End Credits ✦',()=>go('credits'));actionButton('เปิดกล่องอีกครั้ง ↻',()=>renderRealGift(),true)},1050)}};
  box.onclick=openStep;if(cta)cta.onclick=openStep;
}
function showRealOrderImage(){
  const d=document.createElement('dialog');d.className='modal real-order-modal';d.innerHTML=`<div class="modal-card wide real-order-modal-card"><div class="modal-head"><div><small>REAL GIFT · ORDER</small><h2>ของขวัญของ ${escapeHTML(CONFIG.birthdayName)} 🎁</h2></div><button class="close-btn" type="button">×</button></div><div class="real-order-modal-view"><img src="${ASSETS.realOrder}" alt="รายละเอียดคำสั่งซื้อของขวัญ"></div><p>แสดงภาพเต็มโดยไม่ตัด · ของขวัญกำลังจัดส่งอยู่ ✨</p></div>`;document.body.appendChild(d);$('.close-btn',d).onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>d.remove());d.showModal();
}
function renderCredits(){
  startEndingTheme();els.stage.classList.add('credits-mode');els.eventCard.classList.add('credits-card');
  eventHeader('END CREDITS','YURI BIRTHDAY · SPECIAL EPISODE','เพลง Ending กำลังเล่น... ปล่อยเครดิตไหลไปช้า ๆ ได้เลย');
  els.eventContent.innerHTML=`<div class="anime-credits-screen"><div class="credits-sparkles" aria-hidden="true">✦　·　🌸　·　✦　·　♡</div><div class="credits-window"><div class="credits-roll"><p class="credits-small">A SPECIAL BIRTHDAY EPISODE</p><h3>HAPPY BIRTHDAY<br><b>${escapeHTML(CONFIG.birthdayName)}</b></h3><p class="credits-label">STARRING</p><p>${escapeHTML(CONFIG.birthdayName)}</p><p class="credits-label">WITH</p><p>YUNA · AKI</p><p class="credits-label">ROUTE CLEARED</p><p>${escapeHTML(ROUTE_FLAVOR[state.route]?.tag||'Birthday Route')}</p><p class="credits-label">STORY & GIFT</p><p>${escapeHTML(CONFIG.senderName)}</p><p class="credits-label">SPECIAL THANKS</p><p>${escapeHTML(CONFIG.birthdayName)} · for making it to the last scene ♡</p><p class="credits-big">ขอให้ปีนี้เป็นปีที่ดีจริง ๆ</p><p class="credits-small">THE END...?</p><h4>SEE YOU NEXT BIRTHDAY 🌸</h4></div></div></div><div class="next-episode"><small>NEXT EPISODE PREVIEW · ตอนต่อไป</small><p>${escapeHTML(ROUTE_FLAVOR[state.route]?.preview||'ตอนต่อไป — “อีก 365 วัน แล้วเจอกันใหม่ในตอนพิเศษปีหน้า” ...อย่าลืมดูนะ')}</p></div>`;
  setTimeout(()=>burstHearts(30),4800);actionButton('ดู After Story ♡',()=>go('after'));actionButton('กลับหน้าแรก',()=>{state.current='title';save();renderTitle()},true)
}
function completeRoute(secret){if(state.route&&!state.meta.clearedRoutes.includes(state.route))state.meta.clearedRoutes.push(state.route);state.meta.endingSeen=true;unlockAchievement('ending');if(state.meta.clearedRoutes.length===3)unlockAchievement('all_routes');if(secret)unlockAchievement('secret_end');save()}
function renderAfter(){const flavor=ROUTE_FLAVOR[state.route];const left=['sakura','moon','heart'].filter(r=>!state.meta.clearedRoutes.includes(r));
  eventHeader('AFTER STORY','“เดี๋ยวนะ... เรื่องจบแล้วเหรอ?”',flavor?flavor.after:'ยูนะ: ยังหรอก วันเกิดมีปีละครั้งก็จริง แต่คำอวยพรกับของขวัญชิ้นนั้นใช้เก็บความทรงจำได้อีกนานนะ 🌸');
  els.eventContent.innerHTML=`${left.length?`<div class="wish-result route-ending"><b>ยังเหลืออีก ${left.length} Route</b><p>${left.map(r=>ROUTE_FLAVOR[r].tag).join(' · ')} — แต่ละเส้นมีจดหมายและบรรทัดสุดท้ายคนละแบบ</p></div>`:'<div class="wish-result route-ending"><b>เก็บครบทั้ง 3 Route แล้ว 👑</b><p>ทุกเส้นทางในเรื่องนี้ลงเอยที่ประโยคเดียวกัน — ขอให้ปีนี้เป็นปีที่ดีของนายจริง ๆ</p></div>'}<div class="wish-result"><p><b>อากิ:</b> ถ้าอยากกลับมาเก็บ Route อื่นก็เปิด Scene Select ได้เลย แต่ไม่ว่าจะเล่นกี่รอบ คำอวยพรหลักก็ยังเหมือนเดิม—ขอให้ปีนี้เป็นปีที่ดีของนายจริง ๆ</p></div>`;actionButton('⌘ Scene Select',()=>openSceneSelect());actionButton('↻ เล่น Route ใหม่',()=>startNewRoute(),true);actionButton('▦ เปิด CG Gallery',()=>openGallery(),true)}

function unlockCG(id){if(!state.meta.unlockedCG.includes(id)){state.meta.unlockedCG.push(id);save();toast(`CG UNLOCKED · ${id.toUpperCase()}`)}}
function unlockAchievement(id,popup=true){if(!ACHIEVEMENTS[id]||state.meta.achievements.includes(id))return;state.meta.achievements.push(id);save();if(popup){const a=ACHIEVEMENTS[id];els.achievementPopIcon.textContent=a.icon;els.achievementPopTitle.textContent=a.title;els.achievementPop.classList.add('show');sfx('unlock');setTimeout(()=>els.achievementPop.classList.remove('show'),2600)}renderAchievements()}
function renderAchievements(){const ids=Object.keys(ACHIEVEMENTS);els.achievementSummary.textContent=`ปลดล็อกแล้ว ${state.meta.achievements.length} / ${ids.length} · Route Clear ${state.meta.clearedRoutes.length} / 3`;els.achievementList.innerHTML='';ids.forEach(id=>{const a=ACHIEVEMENTS[id],ok=state.meta.achievements.includes(id);const d=document.createElement('div');d.className='achievement-item'+(ok?'':' locked');d.innerHTML=`<div class="ico">${ok?a.icon:'?'}</div><div><b>${ok?a.title:'???'}</b><small>${ok?a.desc:'ยังไม่ทราบเงื่อนไข'}</small></div><div class="state">${ok?'UNLOCKED':'LOCKED'}</div>`;els.achievementList.appendChild(d)})}
function openGallery(){renderGallery();els.galleryModal.showModal()}
function renderGallery(){els.cgGrid.innerHTML='';CGS.forEach(c=>{const ok=state.meta.unlockedCG.includes(c.id);const b=document.createElement('button');b.className='cg-card'+(ok?'':' locked');b.innerHTML=`<img src="${c.src}" alt="${c.title}" loading="lazy" decoding="async"><span>${c.title}</span>`;if(ok)b.onclick=()=>showCG(c);els.cgGrid.appendChild(b)})}
function showCG(c){const d=document.createElement('dialog');d.className='modal';d.innerHTML=`<div class="modal-card wide" style="padding:12px"><div class="modal-head" style="padding:8px 8px 12px"><div><small>CG VIEW</small><h2 style="font-size:1.25rem">${c.title}</h2></div><button class="close-btn">×</button></div><img src="${c.src}" alt="${c.title}" style="display:block;width:100%;max-height:72vh;object-fit:contain;border-radius:18px;background:#140d20"></div>`;document.body.appendChild(d);$('.close-btn',d).onclick=()=>d.close();d.addEventListener('close',()=>d.remove());d.showModal()}
function updateSceneSelect(){const scenes=[['pro1','Prologue'],['routeSelect','Route Select'],['gift','Mystery Gift'],['wish','Wish Select'],['cake','Birthday Mission'],['letter','Secret Letter'],['ending','Ending'],['realGift','🎁 Real Gift'],['credits','🎬 End Credits']];els.sceneGrid.innerHTML='';scenes.forEach(([id,label])=>{const b=document.createElement('button');b.className='scene-btn';let ok;if(id==='realGift')ok=!!state.flags.realGiftUnlocked;else if(id==='credits')ok=!!state.flags.realGiftOpened;else ok=state.visited.includes(id)||state.meta.endingSeen;b.textContent=(ok?'▶ ':'🔒 ')+label;b.disabled=!ok;b.onclick=()=>{els.sceneModal.close();go(id)};els.sceneGrid.appendChild(b)})}
function openSceneSelect(){updateSceneSelect();els.sceneModal.showModal()}
function startNewRoute(){const meta=state.meta;state=freshState(meta);state.current='routeSelect';state.visited=['title','pro1','pro2','pro3','pro4','pro5','pro6','pro7','pro8','pro9','routeSelect'];save();closeAllModals();renderCurrent()}

function burstHearts(n=24){const fx=$('#tapFx');const em=['💗','💞','🌸','✨','♡'];for(let i=0;i<n;i++){const s=document.createElement('span');s.className='tap-spark';s.textContent=em[Math.floor(Math.random()*em.length)];s.style.left=(10+Math.random()*80)+'vw';s.style.top=(55+Math.random()*35)+'vh';s.style.animationDelay=(Math.random()*.35)+'s';fx.appendChild(s);setTimeout(()=>s.remove(),1200)}}
function createPetals(){const field=$('#petalField');for(let i=0;i<28;i++){const s=document.createElement('span');s.className='petal';s.textContent=i%3?'🌸':'✿';s.style.setProperty('--x',Math.random()*100+'vw');s.style.setProperty('--size',(10+Math.random()*14)+'px');s.style.setProperty('--op',(0.28+Math.random()*.48).toFixed(2));s.style.setProperty('--dur',(7+Math.random()*9)+'s');s.style.setProperty('--delay',(-Math.random()*14)+'s');s.style.setProperty('--sway',(-90+Math.random()*180)+'px');field.appendChild(s)}}
function sfx(kind){audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume();const map={choose:[660,.12],unlock:[880,.32],candle:[520,.18],click:[600,.08]};const [f,d]=map[kind]||map.click;const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=kind==='unlock'?'triangle':'sine';o.frequency.setValueAtTime(f,audioCtx.currentTime);if(kind==='unlock')o.frequency.exponentialRampToValueAtTime(f*1.5,audioCtx.currentTime+d);g.gain.setValueAtTime(.035,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+d);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+d+.02)}
function toast(t){els.toast.textContent=t;els.toast.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>els.toast.classList.remove('show'),1500)}
function escapeHTML(s){return String(s).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function makeCountdown(){if(!CONFIG.birthdayDate)return'';const target=new Date(CONFIG.birthdayDate+'T00:00:00');if(Number.isNaN(target.getTime()))return'';const diff=target-new Date();if(Math.abs(diff)<86400000)return`🎉 IT'S YOUR DAY, ${CONFIG.birthdayName}!`;if(diff>0)return`เหลือ ${Math.ceil(diff/86400000)} วันถึงวันเกิด`;return`Birthday Story สำหรับ ${CONFIG.birthdayName}`}

function setMusicIcon(on){els.musicBtn.textContent=on?'♪':'♫'}
function fadeOutBGM(ms=900){clearInterval(fadeOutBGM.t);if(els.bgm.paused)return;const start=els.bgm.volume,steps=18;let i=0;fadeOutBGM.t=setInterval(()=>{i++;els.bgm.volume=Math.max(0,start*(1-i/steps));if(i>=steps){clearInterval(fadeOutBGM.t);els.bgm.pause();els.bgm.volume=PREFS.volume}},Math.max(25,ms/steps))}
function endingThemeNote(freq,start,duration,gain=.22,type='sine'){if(!endingTheme.active||!endingTheme.master)return;const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.setValueAtTime(freq,start);g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(gain,start+.08);g.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(g);g.connect(endingTheme.master);endingTheme.nodes.push(o);o.onended=()=>{endingTheme.nodes=endingTheme.nodes.filter(n=>n!==o)};o.start(start);o.stop(start+duration+.05)}
function scheduleEndingThemeCycle(){if(!endingTheme.active)return;const t=audioCtx.currentTime+.06;const chords=[[261.63,329.63,392],[220,261.63,329.63],[174.61,220,261.63],[196,246.94,293.66]];chords.forEach((ch,i)=>ch.forEach((f,j)=>endingThemeNote(f,t+i*2.7,2.9,.11-j*.012,j===0?'triangle':'sine')));const melody=[659.25,587.33,523.25,493.88,440,493.88,523.25,587.33,659.25,783.99,659.25,587.33,523.25,493.88,440];melody.forEach((f,i)=>endingThemeNote(f,t+.35+i*.68,.56,.065,'sine'));endingTheme.timer=setTimeout(scheduleEndingThemeCycle,10800)}
function startEndingTheme(){if(musicMuted||endingTheme.active)return;audioCtx ||= new (window.AudioContext||window.webkitAudioContext)();if(audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});endingTheme.active=true;endingTheme.master=audioCtx.createGain();endingTheme.master.gain.setValueAtTime(.0001,audioCtx.currentTime);endingTheme.master.gain.exponentialRampToValueAtTime(Math.max(.015,PREFS.volume*.13),audioCtx.currentTime+1.1);endingTheme.master.connect(audioCtx.destination);fadeOutBGM(900);scheduleEndingThemeCycle();setMusicIcon(true)}
function stopEndingTheme(resumeBGM=false){if(!endingTheme.active){if(resumeBGM&&!musicMuted)tryPlayBGM();return}endingTheme.active=false;clearTimeout(endingTheme.timer);endingTheme.timer=null;endingTheme.nodes.forEach(n=>{try{n.stop()}catch{}});endingTheme.nodes=[];if(endingTheme.master){try{endingTheme.master.disconnect()}catch{}endingTheme.master=null}if(resumeBGM&&!musicMuted){els.bgm.volume=PREFS.volume;els.bgm.play().then(()=>setMusicIcon(true)).catch(()=>{})}}
function tryPlayBGM(){if(musicMuted)return;if(endingTheme.active)stopEndingTheme(false);els.bgm.volume=PREFS.volume;if(!els.bgm.paused){setMusicIcon(true);return}els.bgm.play().then(()=>setMusicIcon(true)).catch(()=>{})}
async function toggleMusic(){try{const endingScene=['ending','realGift','credits'].includes(state.current);if(endingTheme.active||(!els.bgm.paused&&!endingScene)){musicMuted=true;if(endingTheme.active)stopEndingTheme(false);els.bgm.pause();setMusicIcon(false);toast('ปิดเพลงแล้ว');return}musicMuted=false;if(endingScene){startEndingTheme();toast('เปิด Ending Theme แล้ว ♪')}else{els.bgm.volume=PREFS.volume;await els.bgm.play();setMusicIcon(true);toast('เปิด BGM แล้ว ♫')}}catch{toast('แตะอีกครั้งเพื่อเปิดเพลง')}}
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
    x.font='500 28px "Noto Sans Thai",sans-serif';x.fillText('Yuri Birthday Visual Novel · V4.0',540,930);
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
  const teaserAction=()=>{if(state.flags.realGiftUnlocked){toast(state.flags.realGiftOpened?'เปิดฉากของขวัญอีกครั้ง 🎁':'ของขวัญปลดล็อกแล้ว 🎁');go('realGift')}else{toast('ยังเปิดไม่ได้นะ ต้องเล่นถึง Ending ก่อน 💗')}};
  if(els.realGiftTeaser)els.realGiftTeaser.onclick=teaserAction;
  els.musicBtn.onclick=toggleMusic;$('#galleryBtn').onclick=openGallery;$('#achievementBtn').onclick=()=>{renderAchievements();els.achievementModal.showModal()};$('#menuBtn').onclick=()=>els.menuModal.showModal();$('#fullscreenBtn').onclick=()=>document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();
  $$('[data-close]').forEach(b=>b.onclick=()=>$('#'+b.dataset.close).close());$('#resumeBtn').onclick=()=>els.menuModal.close();$('#sceneSelectBtn').onclick=()=>{els.menuModal.close();openSceneSelect()};$('#shareBtn').onclick=shareEndingCard;
  $('#logBtn').onclick=()=>{els.menuModal.close();renderLog();els.logModal.showModal()};
  const autoBtn=$('#autoBtn'),speedBtn=$('#speedBtn'),vol=$('#volumeRange');
  const syncPrefUI=()=>{autoBtn.textContent=`⏯ Auto Play · ${PREFS.auto?'ON':'OFF'}`;speedBtn.textContent=`⚡ ความเร็วข้อความ · ${SPEEDS[PREFS.speed].label}`};
  autoBtn.onclick=()=>{PREFS.auto=!PREFS.auto;savePrefs();syncPrefUI();toast(PREFS.auto?'Auto Play เปิดแล้ว ⏯':'Auto Play ปิดแล้ว');if(PREFS.auto&&currentNode?.type==='dialogue'&&!typing)queueAuto(fullText);else clearTimeout(autoTimer)};
  speedBtn.onclick=()=>{PREFS.speed=(PREFS.speed+1)%SPEEDS.length;savePrefs();syncPrefUI();toast(`ความเร็วข้อความ: ${SPEEDS[PREFS.speed].label}`);if(currentNode?.type==='dialogue')typeText(fullText)};
  vol.value=Math.round(PREFS.volume*100);vol.oninput=()=>{PREFS.volume=vol.value/100;els.bgm.volume=PREFS.volume;if(endingTheme.master)endingTheme.master.gain.setTargetAtTime(Math.max(.015,PREFS.volume*.13),audioCtx.currentTime,.08);savePrefs()};
  els.bgm.volume=PREFS.volume;syncPrefUI();$('#resetBtn').onclick=()=>{if(confirm('ล้าง Save, Achievement และ Gallery ทั้งหมดใช่ไหม?'))hardReset()};
  els.secretHeart.onclick=()=>{state.secretHeartFound=true;els.secretHeart.hidden=true;addBond(1,'secretHeart');unlockAchievement('secret_heart');burstHearts(30);save()};
  els.dialogueBox.addEventListener('click',e=>{if(e.target.closest('#nextBtn'))return;advance()});
  els.stage.addEventListener('pointerdown',e=>{if(e.target.closest('button,.dialogue-box,.choice-panel,.event-card,.portrait'))return;
    if(currentNode?.type==='dialogue'||currentNode?.type==='eyecatch')setTimeout(advance,0);const sp=document.createElement('span');sp.className='tap-spark';sp.textContent=Math.random()>.45?'✨':'🌸';sp.style.left=(e.clientX-8)+'px';sp.style.top=(e.clientY-8)+'px';$('#tapFx').appendChild(sp);setTimeout(()=>sp.remove(),900)});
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

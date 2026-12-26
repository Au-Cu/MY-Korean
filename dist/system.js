let systemDone;try{systemDone=JSON.parse(localStorage.getItem('my-system-progress')||'[]');if(!Array.isArray(systemDone))systemDone=[]}catch(e){systemDone=[]}
try{state.mode=localStorage.getItem('my-learning-mode')==='system'?'system':'concert'}catch(e){}state.page=state.mode==='system'?'system':'home';
const builds=[
{title:'我想做……',rule:'动词词干 + 고 싶어요',hint:'根据要表达的动作，替换动词词干；句尾继续表达愿望。',items:[['见面','만나고 싶어요.','mannago sipeoyo','想见面。','만나（见面）+ 고 싶어요（想）'],['唱歌','노래하고 싶어요.','noraehago sipeoyo','想唱歌。','노래하（唱歌）+ 고 싶어요（想）'],['去','가고 싶어요.','gago sipeoyo','想去。','가（去）+ 고 싶어요（想）']]},
{title:'我会 / 打算……',rule:'动词词干 + ㄹ / 을 거예요',hint:'无收音的词干通常加 ㄹ 거예요；有收音的词干通常加 을 거예요。',items:[['去','갈 거예요.','gal geoyeyo','会去 / 打算去。','가 + ㄹ 거예요'],['吃','먹을 거예요.','meogeul geoyeyo','会吃 / 打算吃。','먹 + 을 거예요'],['见面','만날 거예요.','mannal geoyeyo','会见面 / 打算见面。','만나 + ㄹ 거예요']]},
{title:'在……做某事',rule:'地点 + 에서 + 动作',hint:'에 标记目的地；에서 常标记动作发生的地方。',items:[['在家休息','집에서 쉬어요.','jibeseo swieoyo','在家休息。','집（家）+ 에서（动作发生处）+ 쉬어요（休息）'],['在学校学习','학교에서 공부해요.','hakgyoeseo gongbuhaeyo','在学校学习。','학교（学校）+ 에서 + 공부해요（学习）'],['在会场唱歌','공연장에서 노래해요.','gongyeonjangeseo noraehaeyo','在会场唱歌。','공연장（会场）+ 에서 + 노래해요（唱歌）']]},
{title:'因为……所以……',rule:'原因 + 아 / 어서 + 结果',hint:'先说原因，再接结果。这里练习陈述句中的常见用法。',items:[['因为忙，去不了','바빠서 못 가요.','bappaseo mot gayo','因为忙，所以去不了。','바빠서（因为忙）+ 못 가요（去不了）'],['因为开心，笑了','기뻐서 웃어요.','gippeoseo useoyo','因为开心，所以笑了。','기뻐서（因为开心）+ 웃어요（笑）'],['因为想念，打电话','보고 싶어서 전화해요.','bogo sipeoseo jeonhwahaeyo','因为想念，所以打电话。','보고 싶어서（因为想念）+ 전화해요（打电话）']]},
{title:'正在做……',rule:'动词词干 + 고 있어요',hint:'替换动作，-고 있어요 表示这里的动作正在进行。',items:[['唱歌','노래하고 있어요.','noraehago isseoyo','正在唱歌。','노래하（唱歌）+ 고 있어요（正在）'],['等待','기다리고 있어요.','gidarigo isseoyo','正在等待。','기다리（等待）+ 고 있어요'],['学习','공부하고 있어요.','gongbuhago isseoyo','正在学习。','공부하（学习）+ 고 있어요']]},
{title:'可以做……',rule:'动词词干 + ㄹ / 을 수 있어요',hint:'无收音的词干常加 ㄹ 수，有收音的词干常加 을 수。',items:[['去','갈 수 있어요.','gal su isseoyo','可以去。','가 + ㄹ 수 있어요'],['看','볼 수 있어요.','bol su isseoyo','可以看。','보 + ㄹ 수 있어요'],['吃','먹을 수 있어요.','meogeul su isseoyo','可以吃。','먹 + 을 수 있어요']]},
{title:'做……然后做……',rule:'动作 + 고 + 动作',hint:'-고 把两个动作连接起来；是否表示先后需要结合语境。',items:[['唱歌、跳舞','노래하고 춤춰요.','noraehago chumchwoyo','唱歌、跳舞。','노래하（唱歌）+ 고 + 춤춰요（跳舞）'],['吃饭、休息','밥을 먹고 쉬어요.','babeul meokgo swieoyo','吃完饭后休息。','밥을 먹고（吃饭后）+ 쉬어요（休息）'],['见朋友再去','친구를 만나고 가요.','chingureul mannago gayo','见了朋友再去。','친구를 만나고（见朋友后）+ 가요（去）']]},
{title:'因为……，一起……',rule:'原因 + (으)니까 + 提议',hint:'-(으)니까 可以说明理由，后面可以接提议。',items:[['没时间，快走','시간이 없으니까 빨리 가요.','sigani eopseunikka ppalli gayo','因为没时间，快走吧。','시간이 없으니까（因为没时间）+ 빨리 가요（快走吧）'],['最后一天，一起唱','마지막 날이니까 같이 불러요.','majimak narinikka gachi bulleoyo','因为是最后一天，一起唱吧。','마지막 날이니까（因为是最后一天）+ 같이 불러요（一起唱吧）'],['下雨，带伞','비가 오니까 우산을 가져가요.','biga onikka usaneul gajyeogayo','因为下雨，带伞吧。','비가 오니까（因为下雨）+ 우산을 가져가요（带伞吧）']]}
];let buildType=0,buildItem=0;
function systemPage(){if(state.unit!==null)return unitPage(state.unit);return `<section class="system-hero"><div class="eyebrow">A LONGER JOURNEY, TOGETHER</div><h1>从零开始，把韩语连起来。</h1><p>每课学习一点词汇和语法，再通过例句与练习，把它们用在新句子里。从韩文字母学起，逐步练习转述、阅读和书面表达。</p><button class="primary" data-unit="0">从第一课开始　✦</button> <button class="primary" data-go="topik">TOPIK 备考 · 1–6 级</button></section><div class="section-head"><div><h2>你的学习路线</h2><p>已完成 ${systemDone.length} / ${course.length} 节课 · 答对课后题计为完成</p></div><button class="text-button" data-go="builder">去造句练习</button></div><div class="roadmap"><button class="text-button" data-unit="0">入门基础 ↗</button><button class="text-button" data-unit="12">初级拓展 ↗</button><button class="text-button" data-unit="30">中级表达 ↗</button><button class="text-button" data-unit="36">进阶与 TOPIK 专项 ↗</button></div>${[["入门基础",0,12],["初级拓展",12,30],["中级表达",30,36],["进阶与 TOPIK 专项",36,course.length]].map(([title,start,end])=>`<div class="section-head"><div><h2>${title}</h2><p>第 ${start+1}–${end} 课 · 已完成 ${systemDone.filter(n=>n>=start&&n<end).length} / ${end-start}</p></div></div><div class="curriculum-grid">${course.map((c,i)=>i<start||i>=end?'':`<button class="course-card" data-unit="${i}"><span class="course-num">第 ${i+1} 课</span><span class="course-state">${systemDone.includes(i)?'✓ 已完成':'开始学习'}</span><h3>${c.title}</h3><p>${c.sub}</p></button>`).join('')}</div>`).join("")}<div class="note" style="margin-top:24px">TOPIK 专项为原创分项练习，包含阅读理解、数据描述和议论文表达，尚未覆盖完整考试范围。</div>`}
function alphabetPanel(){
  const vowels=[['아','ㅏ · a'],['야','ㅑ · ya'],['어','ㅓ · eo'],['여','ㅕ · yeo'],['오','ㅗ · o'],['요','ㅛ · yo'],['우','ㅜ · u'],['유','ㅠ · yu'],['으','ㅡ · eu'],['이','ㅣ · i']];
  const consonants=[['가','ㄱ'],['나','ㄴ'],['다','ㄷ'],['라','ㄹ'],['마','ㅁ'],['바','ㅂ'],['사','ㅅ'],['아','ㅇ'],['자','ㅈ'],['차','ㅊ'],['카','ㅋ'],['타','ㅌ'],['파','ㅍ'],['하','ㅎ']];
  const compound=[['애','ㅐ · ae'],['에','ㅔ · e'],['와','ㅘ · wa'],['워','ㅝ · wo'],['외','ㅚ · oe'],['위','ㅟ · wi']];
  const tense=[['까','ㄲ + ㅏ'],['따','ㄸ + ㅏ'],['빠','ㅃ + ㅏ'],['싸','ㅆ + ㅏ'],['짜','ㅉ + ㅏ']];
  const finals=[['한','ㅎ + ㅏ + ㄴ','han'],['물','ㅁ + ㅜ + ㄹ','mul'],['밥','ㅂ + ㅏ + ㅂ','bap']];
  const grid=items=>`<div class="alphabet-grid">${items.map(v=>`<button data-speak="${v[0]}" aria-label="播放 ${v[0]}"><strong>${v[0]}</strong><span>${v[1]}</span></button>`).join('')}</div>`;
  return `<div class="panel"><div class="panel-label">HANGUL SOUND CHART</div><h2 style="margin-top:12px">基础元音和辅音</h2><p>点击听音节。元音示例前面的 ㅇ 不发音；辅音示例统一配上 ㅏ。辅音位置不同，读音也会变化。</p>${grid(vowels)}<div style="margin-top:15px">${grid(consonants.map(v=>[v[0],v[1]+' + ㅏ']))}</div><h2 style="font-size:20px;margin:25px 0 10px">更多元音和紧音</h2><p>先听区别，再看字形。现代韩语中 ㅐ 和 ㅔ 往往很接近；紧音要通过听和模仿逐渐熟悉。</p>${grid(compound)}<div style="margin-top:15px">${grid(tense)}</div><h2 style="font-size:20px;margin:25px 0 10px">收音与连音</h2><p>音节下方的辅音叫收音。下面先听三个常见例子；遇到后面的元音时，实际发音可能连起来。</p><div class="alphabet-grid">${finals.map(v=>`<button data-speak="${v[0]}" aria-label="播放 ${v[0]}"><strong>${v[0]}</strong><span>${v[1]} · ${v[2]}</span></button>`).join('')}</div><p>例如 한국어（韩语）常听起来接近「한구거」，같이（一起）常听起来接近「가치」。点击听原词，先熟悉声音即可。</p><div class="alphabet-grid"><button data-speak="한국어" aria-label="播放 한국어"><strong>한국어</strong><span>hangugeo</span></button><button data-speak="같이" aria-label="播放 같이"><strong>같이</strong><span>gachi</span></button></div><p class="small-note">这里是入门示例，韩语还有更多拼读和音变规则；罗马字只能辅助记忆。</p></div>`
}
function unitPage(i){const c=course[i];return `<div class="unit"><button class="text-button" data-course-home>‹ 返回课程目录</button>${heading('LESSON '+(i+1),c.title,c.sub)}<div class="panel"><div class="panel-label">理解规则</div><h2 style="margin-top:12px">先理解，再记忆</h2><p>${c.rule}</p><p>${c.detail}</p></div>${i===0?alphabetPanel():''}<div class="panel"><div class="panel-label">WORDS TO KNOW</div><h2 style="margin-top:12px">本课词汇</h2>${c.vocab.map(v=>`<div class="vocab-row"><div><strong>${v[0]}</strong><span>${v[1]} · ${v[2]}</span></div>${audio(v[0],'播放词汇发音')}</div>`).join('')}</div><div class="panel"><div class="panel-label">EXAMPLES</div><h2 style="margin-top:12px">放进句子里</h2>${autoExamplesExist('course',i)?autoExampleControls():''}${c.examples.map(x=>`<div class="example unit-example"><div><p class="kr">${x[0]}</p><p class="roman">${x[1]}</p><p class="zh">${x[2]}</p><p class="small-note">${x[3]==='real2026'?'报道引述 · Winter · 合成发音 <a href="https://v.daum.net/v/20260808201047522" target="_blank" rel="noopener noreferrer">查看报道</a>':`AI 编写 · ${x[3]} · 合成发音`}</p></div>${audio(x[0],'播放例句发音')}</div>`).join('')}${renderAutoExamples('course',i)}</div>${writingPanel(i)}<div class="panel"><div class="panel-label">CHECK YOUR UNDERSTANDING</div><h2 style="margin-top:12px">试着用一用</h2><p>${c.q}</p><div class="unit-quiz">${c.options.map((_,idx)=>{let n=(idx+i)%c.options.length;return `<button data-unit-answer="${n}">${c.options[n]}</button>`}).join('')}</div><div class="unit-result" aria-live="polite">${systemDone.includes(i)?'✓ 已完成本课，仍可再次练习。':''}</div><div class="quiz-actions"><button class="secondary" data-course-home>返回目录</button>${i<course.length-1?`<button class="primary" data-unit="${i+1}">下一课</button>`:`<button class="primary" data-go="builder">去造句练习</button>`}</div></div><p class="small-note">原有例句使用预录制合成语音；现场练习候选有独立标注。罗马字仅用于入门辅助。</p></div>`}
function builderPage(){let b=builds[buildType],x=b.items[buildItem];return `${heading('SENTENCE WORKSHOP','造句练习','替换词语，观察相同的语法怎样进入新句子。')}<div class="note">这里是可控替换练习，重点是看懂句子的组成。选择不同选项，听发音并对照拆解。</div><div class="panel" style="max-width:900px"><div class="panel-label">选择句型</div><div class="builder-controls" style="margin-top:14px">${builds.map((v,i)=>`<button data-build-type="${i}" class="${i===buildType?'selected':''}">${v.title}</button>`).join('')}</div><h2 style="font-size:21px;margin:30px 0 8px">${b.rule}</h2><p class="progress-copy">${b.hint}</p><div class="builder-controls">${b.items.map((v,i)=>`<button data-build-item="${i}" class="${i===buildItem?'selected':''}">${v[0]}</button>`).join('')}</div><div class="builder-output"><div class="featured"><div><h2>${x[1]}</h2><p class="roman">${x[2]}</p><p>${x[3]}</p></div>${audio(x[1],'播放造句发音')}</div><p style="border-top:1px solid #e7e2ef;padding-top:12px;margin-top:15px">${x[4]}</p><p class="small-note">AI 编写 · 练习句 · 合成发音</p></div></div>`}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.mode){state.mode=b.dataset.mode;try{localStorage.setItem('my-learning-mode',state.mode)}catch(_){}go(state.mode==='system'?'system':'home');return}if(b.dataset.unit!==undefined){state.unit=Number(b.dataset.unit);state.page='system';render();window.scrollTo(0,0);return}if(b.hasAttribute('data-course-home')){state.unit=null;render();window.scrollTo(0,0);return}if(b.dataset.unitAnswer!==undefined){let i=state.unit,c=course[i],correct=Number(b.dataset.unitAnswer)===c.answer;$('.unit-result').textContent=(correct?'答对了！':'再想一想。')+c.feedback;if(correct&&!systemDone.includes(i)){systemDone.push(i);try{localStorage.setItem('my-system-progress',JSON.stringify(systemDone))}catch(_){toast('无法保存课程进度。')}}return}if(b.dataset.buildType!==undefined){buildType=Number(b.dataset.buildType);buildItem=0;render();return}if(b.dataset.buildItem!==undefined){buildItem=Number(b.dataset.buildItem);render()}});
render();




function writingPanel(i){
 if(i<39||i>41)return '';
 const prompt=['去年观众 100 人，今年 150 人。用一句韩语写出起点、终点和变化方向。','主办方增加了演出场次，原因是需求增加。用“随着……”把两个变化连起来。','去年观众 100 人，今年 150 人。先陈述数据，再用“可以认为”提出一个谨慎的解释。'][i-39];
 const samples=[[course[39].examples[1]],[course[40].examples[0]],[course[39].examples[1],course[41].examples[0]]][i-39];
 return `<div class="panel"><div class="panel-label">TOPIK II · 原创写作练习</div><h2>动笔写一句</h2><p>${prompt}</p><textarea lang="ko" rows="4" data-writing="${i}" aria-label="韩语写作" style="box-sizing:border-box;width:100%;font:inherit;padding:12px;border-radius:12px" placeholder="在这里输入韩语"></textarea><p aria-live="polite" class="small-note">输入后自动检查关键表达，不作考试评分。</p><details><summary>展开参考写法与中文</summary>${samples.map(x=>`<p lang="ko">${x[0]}</p><p>${x[2]}</p>`).join('')}</details></div>`
}
function writingFeedback(i,text){
 const s=text.normalize().replace(/\s/g,'');
 const data=[[/백명에서|100명에서/,'从 100 人起（에서）'],[/백오십명으로|150명으로/,'到 150 人（으로）'],[/늘었|증가했|증가하였/,'人数增加']];
 const checks=i===40?[[/수요/,'需求'],[/에따라/,'随着……'],[/공연횟수/,'演出次数'],[/늘었|증가했/,'增加']]:i===41?[...data,[/다고볼수있다/,'谨慎判断（다고 볼 수 있다）']]:data;
 const missing=checks.filter(([re])=>!re.test(s)).map(x=>x[1]);
 return s.length+' 字（不含空格） · '+(missing.length?'尚未匹配到参考表达 '+missing.join('、'):'已找到全部关键表达。请对照参考写法检查语序。');
}
document.addEventListener('input',e=>{
 const field=e.target;
 if(field.dataset?.writing!==undefined)field.nextElementSibling.textContent=writingFeedback(Number(field.dataset.writing),field.value);
});

// TOPIK BANK
const topikBank=[
 {
  "level": 1,
  "kind": "听力",
  "ko": "어디에서 만날까요?",
  "q": "选最自然的答句",
  "choices": [
   "역 앞에서 만나요.",
   "세 시에 가요.",
   "두 명이에요.",
   "아주 좋아요."
  ],
  "why": "어디에서 问地点，역 앞 是车站前面。"
 },
 {
  "level": 1,
  "kind": "听力",
  "ko": "공연은 오후 일곱 시에 시작해요. 여섯 시부터 들어갈 수 있어요.",
  "q": "最早几点能进场？",
  "choices": [
   "오후 여섯 시",
   "오후 일곱 시",
   "오후 다섯 시",
   "오전 여섯 시"
  ],
  "why": "问入场看 들어가다，부터 提示开始时间。"
 },
 {
  "level": 1,
  "kind": "听力",
  "ko": "이 가방은 누구 거예요?",
  "q": "选合适的回答",
  "choices": [
   "제 거예요.",
   "어제 샀어요.",
   "학교에 가요.",
   "비가 와요."
  ],
  "why": "누구 거 问归属，제 거 是我的。"
 },
 {
  "level": 1,
  "kind": "听力",
  "ko": "물 두 병하고 빵 한 개 주세요.",
  "q": "顾客买什么？",
  "choices": [
   "물 두 병과 빵 한 개",
   "물 한 병과 빵 두 개",
   "물 두 병",
   "빵 세 개"
  ],
  "why": "병 数瓶，개 数个。하고 连接两个购买项。"
 },
 {
  "level": 2,
  "kind": "听力",
  "ko": "오늘은 버스가 안 와서 지하철을 탔어요.",
  "q": "今天坐了什么？",
  "choices": [
   "지하철",
   "버스",
   "택시",
   "기차"
  ],
  "why": "안 와서 是原因，实际乘坐的交通工具在 탔어요 前面。"
 },
 {
  "level": 2,
  "kind": "听力",
  "ko": "사진은 찍어도 되지만 동영상은 찍으면 안 됩니다.",
  "q": "允许做什么？",
  "choices": [
   "사진 찍기",
   "동영상 찍기",
   "사진과 동영상 찍기",
   "아무것도 안 됨"
  ],
  "why": "아도 되다 表示允许，으면 안 되다 表示禁止。"
 },
 {
  "level": 2,
  "kind": "听力",
  "ko": "원래 토요일에 만나기로 했는데 일요일로 바꿨어요.",
  "q": "最后定在哪天？",
  "choices": [
   "일요일",
   "토요일",
   "금요일",
   "월요일"
  ],
  "why": "원래 引出原计划，로 바꾸다 指改为。"
 },
 {
  "level": 2,
  "kind": "听力",
  "ko": "지금은 표가 없어요. 내일 아침에 다시 전화해 주세요.",
  "q": "对方希望你下一步做什么？",
  "choices": [
   "내일 아침에 전화한다.",
   "지금 표를 산다.",
   "내일 저녁에 간다.",
   "오늘 다시 만난다."
  ],
  "why": "다시 表示再次，注意 아침 是早上。"
 },
 {
  "level": 3,
  "kind": "听力",
  "ko": "분실물을 찾으시는 분은 공연이 끝난 뒤 안내 데스크로 와 주시기 바랍니다.",
  "q": "这段广播的目的是什么？",
  "choices": [
   "분실물 수령 안내",
   "공연 취소 안내",
   "직원 모집",
   "좌석 변경"
  ],
  "why": "분실물 是失物，끝난 뒤 表示结束之后。"
 },
 {
  "level": 3,
  "kind": "听力",
  "ko": "예약은 했는데 확인 문자가 오지 않았어요. 다시 보내 주실 수 있을까요?",
  "q": "说话人希望对方做什么？",
  "choices": [
   "문자를 다시 보낸다.",
   "예약을 취소한다.",
   "전화번호를 바꾼다.",
   "입장권을 환불한다."
  ],
  "why": "이미 예약했다，问题在没收到短信，다시 보내다 是重发。"
 },
 {
  "level": 3,
  "kind": "听力",
  "ko": "표를 직접 받으려면 신분증이 필요합니다. 휴대폰에 저장한 사진은 사용할 수 없습니다.",
  "q": "应当带什么？",
  "choices": [
   "신분증 원본",
   "신분증 사진",
   "휴대폰 사진",
   "공연 포스터"
  ],
  "why": "照片不被接受，所以需要证件原件。"
 },
 {
  "level": 3,
  "kind": "听力",
  "ko": "기차가 늦게 도착하는 바람에 첫 무대를 보지 못했어요.",
  "q": "错过演出的原因是什么？",
  "choices": [
   "열차 지연",
   "공연 취소",
   "예매 실패",
   "좌석 착오"
  ],
  "why": "는 바람에 引出意外的坏结果。지연 是延误。"
 },
 {
  "level": 4,
  "kind": "听力",
  "ko": "좌석을 늘리면 더 많은 사람이 올 수 있겠죠. 하지만 먼저 비상 통로가 충분한지 확인해야 합니다.",
  "q": "说话人最重视什么？",
  "choices": [
   "관객의 안전",
   "입장료 인하",
   "홍보 확대",
   "공연 시간 단축"
  ],
  "why": "하지만 后面是重点，비상 통로 即紧急通道。"
 },
 {
  "level": 4,
  "kind": "听力",
  "ko": "지금 신청하셔도 자리가 바로 배정되는 건 아닙니다. 취소자가 나와야 연락을 드릴 수 있어요.",
  "q": "申请后会发生什么？",
  "choices": [
   "빈자리가 생기면 연락을 받는다.",
   "즉시 입장한다.",
   "바로 좌석을 고른다.",
   "신청이 자동 취소된다."
  ],
  "why": "아니다 否定立即分配，아야 表示必要条件。"
 },
 {
  "level": 4,
  "kind": "听力",
  "ko": "지난번에는 무대가 잘 보였는데 소리가 아쉬웠어요. 이번에는 반대로 소리는 좋은데 앞이 잘 안 보이네요.",
  "q": "这一次的不足是什么？",
  "choices": [
   "시야가 좋지 않다.",
   "음향이 나쁘다.",
   "가격이 올랐다.",
   "공연이 짧다."
  ],
  "why": "반대로 提示情况反过来了，시야 指视野。"
 },
 {
  "level": 4,
  "kind": "听力",
  "ko": "이 사업은 비용이 많이 든다는 지적도 있습니다. 그러나 장기적으로는 관리비를 줄일 수 있습니다.",
  "q": "说话人强调什么？",
  "choices": [
   "장기적인 절감 효과",
   "초기 비용의 감소",
   "사업 중단의 필요성",
   "관리 인력 부족"
  ],
  "why": "그러나 后面提出长期节省管理费。"
 },
 {
  "level": 5,
  "kind": "听力",
  "ko": "무료 공연이라고 해서 접근성이 저절로 높아지는 것은 아닙니다. 막차가 끊기면 멀리 사는 분들은 돌아갈 방법이 없거든요.",
  "q": "这段话反驳了什么观点？",
  "choices": [
   "무료라면 누구나 쉽게 참여한다.",
   "교통편도 고려해야 한다.",
   "막차 시간이 중요하다.",
   "거리가 참여에 영향을 준다."
  ],
  "why": "다고 해서 … 것은 아니다 否定免费就一定便利的推断。"
 },
 {
  "level": 5,
  "kind": "听力",
  "ko": "매출이 늘어난 건 사실입니다. 다만 공연 횟수도 두 배가 됐으니 회당 매출을 비교해 봐야겠죠.",
  "q": "下一步应分析什么？",
  "choices": [
   "공연 한 번당 매출",
   "연간 총매출만",
   "출연자의 나이",
   "좌석의 색상"
  ],
  "why": "다만 引出限制，회당 是每场。"
 },
 {
  "level": 5,
  "kind": "听力",
  "ko": "자막을 늘리자는 취지에는 공감합니다. 다만 글자가 너무 많으면 관객이 무대에 집중하기 어렵습니다.",
  "q": "说话人持什么立场？",
  "choices": [
   "취지에는 동의하나 분량을 우려한다.",
   "자막을 전면 폐지하자고 한다.",
   "내용을 더 늘리자고 한다.",
   "관객의 집중력과 무관하다고 본다."
  ],
  "why": "공감 表示赞同初衷，다만 表示保留意见。"
 },
 {
  "level": 5,
  "kind": "听力",
  "ko": "설문에 응한 사람 대부분이 단골 관객이었습니다. 이 결과를 처음 온 관객에게도 적용하기는 어렵습니다.",
  "q": "调查有什么局限？",
  "choices": [
   "응답자가 특정 집단에 치우쳤다.",
   "질문이 너무 길었다.",
   "참여자가 모두 처음 왔다.",
   "결과가 공개되지 않았다."
  ],
  "why": "단골 是常客，样本偏向常客，难以推广到新观众。"
 },
 {
  "level": 6,
  "kind": "听力",
  "ko": "대기 시간을 줄였다는 평가가 있죠. 그런데 줄을 서기 전에 온라인에서 기다린 시간은 집계에서 빠졌습니다.",
  "q": "说话人在质疑什么？",
  "choices": [
   "측정 범위의 타당성",
   "온라인 예매의 불법성",
   "직원의 친절도",
   "자료 보관 기간"
  ],
  "why": "집계에서 빠지다 指未计入统计。测量范围影响结论。"
 },
 {
  "level": 6,
  "kind": "听力",
  "ko": "전문가의 해설이 감상을 돕기도 합니다. 문제는 그것이 유일한 해석으로 받아들여질 때 생깁니다.",
  "q": "隐含的主张是什么？",
  "choices": [
   "다양한 해석의 여지를 남겨야 한다.",
   "전문가의 설명을 금지해야 한다.",
   "하나의 해석만 가르쳐야 한다.",
   "작품보다 해설이 중요하다."
  ],
  "why": "유일한 是唯一的，反对独占解释权，仍肯定解说的作用。"
 },
 {
  "level": 6,
  "kind": "听力",
  "ko": "지역 축제를 살리려면 유명 가수만 부르면 된다는 말이 있습니다. 정작 주민이 기획에서 배제된다면 그 열기가 얼마나 가겠습니까?",
  "q": "最后一句的用意是什么？",
  "choices": [
   "지속 가능성에 의문을 제기한다.",
   "행사 기간을 문의한다.",
   "초청 명단을 확인한다.",
   "주민의 참여를 반대한다."
  ],
  "why": "얼마나 가겠습니까 是反问，暗示热度难以持续。"
 },
 {
  "level": 6,
  "kind": "听力",
  "ko": "가격을 낮춘 시기에 방문객이 늘었습니다. 마침 그때 지하철 노선도 개통됐으니 어느 한쪽의 효과로 단정하기는 이릅니다.",
  "q": "可得出什么结论？",
  "choices": [
   "두 요인의 영향을 구분할 필요가 있다.",
   "가격 인하만 효과가 있었다.",
   "교통은 무관하다.",
   "방문객 수가 감소했다."
  ],
  "why": "단정하기는 이르다 指下结论为时尚早，两个变化同时发生。"
 },
 {
  "level": 1,
  "kind": "阅读",
  "ko": "저는 아침에 빵을 먹고 우유를 마셔요.",
  "q": "这段话的主题是？",
  "choices": [
   "아침 식사",
   "운동",
   "공연",
   "교통"
  ],
  "why": "빵 和 우유 都是食物饮品，아침 点出时间。"
 },
 {
  "level": 1,
  "kind": "阅读",
  "ko": "공연장 안에서는 음식을 먹지 마세요.",
  "q": "哪项被禁止？",
  "choices": [
   "음식 먹기",
   "표 사기",
   "줄 서기",
   "노래 듣기"
  ],
  "why": "지 마세요 表示请不要。"
 },
 {
  "level": 1,
  "kind": "阅读",
  "ko": "동생은 학교에 갑니다. 저는 집에서 쉽니다.",
  "q": "谁在家？",
  "choices": [
   "나",
   "동생",
   "선생님",
   "친구"
  ],
  "why": "저는 切换了话题，저 是我的谦称。"
 },
 {
  "level": 1,
  "kind": "阅读",
  "ko": "도서관은 월요일에 쉽니다. 화요일부터 일요일까지 문을 엽니다.",
  "q": "哪天闭馆？",
  "choices": [
   "월요일",
   "화요일",
   "토요일",
   "일요일"
  ],
  "why": "쉽니다 用于场馆表示休息、闭馆。"
 },
 {
  "level": 2,
  "kind": "阅读",
  "ko": "저는 매일 밤 자기 전에 음악을 들어요.",
  "q": "什么时候听音乐？",
  "choices": [
   "잠을 자기 전",
   "일어난 직후",
   "점심시간",
   "아침 식사 후"
  ],
  "why": "动词加 기 전에 表示做之前。"
 },
 {
  "level": 2,
  "kind": "阅读",
  "ko": "학생은 학생증을 보여 주면 표를 반값에 살 수 있습니다.",
  "q": "半价的条件是什么？",
  "choices": [
   "학생증을 보여 준다.",
   "현금으로 낸다.",
   "두 장을 산다.",
   "일찍 온다."
  ],
  "why": "면 提示条件，반값 是半价。"
 },
 {
  "level": 2,
  "kind": "阅读",
  "ko": "비가 많이 왔습니다. 그래서 소풍을 다음 주로 미뤘습니다.",
  "q": "第二句说明什么？",
  "choices": [
   "소풍을 연기했다.",
   "소풍을 취소했다.",
   "오늘 소풍을 갔다.",
   "다음 주에 비가 온다."
  ],
  "why": "미루다 是推迟，和取消不一样。"
 },
 {
  "level": 2,
  "kind": "阅读",
  "ko": "이 버스는 공항까지 갑니다. 서울역에는 서지 않습니다.",
  "q": "哪项正确？",
  "choices": [
   "공항에 갈 수 있다.",
   "서울역에 선다.",
   "공항에 가지 않는다.",
   "기차를 타야 한다."
  ],
  "why": "서지 않다 在交通语境里表示不停靠。"
 },
 {
  "level": 3,
  "kind": "阅读",
  "ko": "가까운 거리는 걸어 다니는 편이다. 건강에도 좋고 교통비도 아낄 수 있기 때문이다.",
  "q": "作者为什么走路？",
  "choices": [
   "건강과 비용 때문에",
   "버스가 없어서",
   "길을 몰라서",
   "비가 와서"
  ],
  "why": "기 때문이다 给出两个理由，아끼다 是节省。"
 },
 {
  "level": 3,
  "kind": "阅读",
  "ko": "공연장 공사로 이번 주 연습 장소가 바뀌었습니다. 시간은 그대로입니다.",
  "q": "哪项有变化？",
  "choices": [
   "장소",
   "시간",
   "참가비",
   "인원"
  ],
  "why": "그대로 表示保持原样。"
 },
 {
  "level": 3,
  "kind": "阅读",
  "ko": "처음에는 가사를 몰랐다. 매일 따라 부르다 보니 어느새 외우게 됐다.",
  "q": "结果是什么？",
  "choices": [
   "가사를 외웠다.",
   "노래를 그만뒀다.",
   "가사를 잊었다.",
   "직접 작곡했다."
  ],
  "why": "다 보니 表示持续做某事后出现结果。"
 },
 {
  "level": 3,
  "kind": "阅读",
  "ko": "모집 인원이 다 차면 기간이 남아 있어도 신청을 받지 않습니다.",
  "q": "什么情况下提前截止？",
  "choices": [
   "정원이 찼을 때",
   "기간이 시작될 때",
   "비용이 오를 때",
   "신청자가 없을 때"
  ],
  "why": "아도 表示即使，人数满了就不再接受申请。"
 },
 {
  "level": 4,
  "kind": "阅读",
  "ko": "도시의 작은 공연장들이 문을 닫고 있다. 신인들이 관객을 만날 기회도 그만큼 줄어들고 있다.",
  "q": "两句是什么关系？",
  "choices": [
   "현상과 그 영향",
   "주장과 반론",
   "질문과 대답",
   "계획과 비용"
  ],
  "why": "그만큼 表明后者随前者变化。"
 },
 {
  "level": 4,
  "kind": "阅读",
  "ko": "도서관은 책을 빌리는 곳에 그치지 않는다. 주민들이 만나 생활 정보를 나누는 공간이기도 하다.",
  "q": "中心思想是什么？",
  "choices": [
   "도서관의 역할은 다양하다.",
   "대출을 중단해야 한다.",
   "도서관은 조용해야 한다.",
   "정보 공유를 금지한다."
  ],
  "why": "에 그치지 않다 意为不限于。"
 },
 {
  "level": 4,
  "kind": "阅读",
  "ko": "비용이 많이 드는 반면 효과는 적다.",
  "q": "选最贴切的概括",
  "choices": [
   "비용에 비해 효과가 작다.",
   "비용과 효과가 모두 크다.",
   "비용이 적게 든다.",
   "효과를 알 수 없다."
  ],
  "why": "반면 将高成本与低效果对照。"
 },
 {
  "level": 4,
  "kind": "阅读",
  "ko": "예약자가 오지 않으면 빈자리가 생긴다. 이를 막기 위해 전날 확인 문자를 보내기로 했다.",
  "q": "이를 指要避免的情况是什么？",
  "choices": [
   "예약 불참으로 자리가 비는 것",
   "문자를 보내는 것",
   "예약이 늘어나는 것",
   "시간을 바꾸는 것"
  ],
  "why": "代词指向上一句描述的空位问题。"
 },
 {
  "level": 5,
  "kind": "阅读",
  "ko": "한 번 쓰고 버리는 응원 도구를 줄이자는 목소리가 높다. 대여와 반납이 쉬워야 이런 제안이 실천으로 이어질 것이다.",
  "q": "作者建议什么？",
  "choices": [
   "재사용하기 편한 환경을 마련한다.",
   "일회용품을 더 만든다.",
   "대여를 중단한다.",
   "반납 절차를 복잡하게 한다."
  ],
  "why": "아야 表示必要条件，希望让借还更便利。"
 },
 {
  "level": 5,
  "kind": "阅读",
  "ko": "공연의 가치를 판매량만으로 판단한다면 아직 알려지지 않은 작품의 가능성을 놓치기 쉽다.",
  "q": "哪项最符合作者观点？",
  "choices": [
   "평가 기준을 다양화해야 한다.",
   "판매량이 유일한 기준이다.",
   "신작은 가치가 없다.",
   "모든 공연은 성공한다."
  ],
  "why": "만으로 限定唯一标准，作者指出其局限。"
 },
 {
  "level": 5,
  "kind": "阅读",
  "ko": "새 노선이 생긴 뒤 이동 시간은 줄었다. 그렇다고 모든 지역의 교통 문제가 해결된 것은 아니다.",
  "q": "后一句起什么作用？",
  "choices": [
   "앞선 사실의 확대 해석을 경계한다.",
   "앞 문장의 사실을 부정한다.",
   "새 노선을 소개한다.",
   "이동 시간을 계산한다."
  ],
  "why": "承认时间缩短，限制结论的适用范围。"
 },
 {
  "level": 5,
  "kind": "阅读",
  "ko": "사람들은 결과를 알고 나면 처음부터 그렇게 될 줄 알았다고 생각하는 경향이 있다.",
  "q": "哪项符合文意？",
  "choices": [
   "결과를 본 뒤 과거의 예측을 과신한다.",
   "결과를 알면 기억이 사라진다.",
   "누구나 미래를 정확히 안다.",
   "예측은 늘 실패한다."
  ],
  "why": "알고 나면 是得知结果以后，경향 表示倾向。"
 },
 {
  "level": 6,
  "kind": "阅读",
  "ko": "관객의 선택을 존중한다는 명목으로 인기순으로만 작품을 배열하면 이미 주목받은 작품이 다시 선택될 가능성이 커진다.",
  "q": "作者揭示的机制是什么？",
  "choices": [
   "기존의 인기가 반복해서 강화된다.",
   "모든 작품의 노출이 균등해진다.",
   "새 작품만 유리해진다.",
   "배열은 선택과 무관하다."
  ],
  "why": "인기순 与 다시 선택 构成循环强化。"
 },
 {
  "level": 6,
  "kind": "阅读",
  "ko": "기록의 공백이 곧 사건의 부재를 뜻하지는 않는다. 무엇이 기록될 수 있었는지부터 살펴야 한다.",
  "q": "作者强调什么？",
  "choices": [
   "기록이 만들어진 조건을 검토해야 한다.",
   "기록이 없으면 사건도 없었다.",
   "모든 기록은 거짓이다.",
   "사건의 순서만 중요하다."
  ],
  "why": "공백 是空白，부재 是不存在。证据缺失不能直接等同于事件没有发生。"
 },
 {
  "level": 6,
  "kind": "阅读",
  "ko": "정책의 성과를 따지려면 시행 이후의 변화뿐 아니라 그 정책이 없었더라면 어떤 변화가 일어났을지도 고려해야 한다.",
  "q": "关键的比较对象是什么？",
  "choices": [
   "정책이 없었을 경우의 변화",
   "정책의 명칭",
   "담당자의 선호",
   "홍보 자료의 양"
  ],
  "why": "없었더라면 引出与过去事实相反的假设。"
 },
 {
  "level": 6,
  "kind": "阅读",
  "ko": "번역에서 생략은 흔히 손실로 간주된다. 그러나 맥락상 자명한 정보를 덜어 내야 오히려 원문의 긴장감이 살아나는 경우도 있다.",
  "q": "作者怎样理解省略？",
  "choices": [
   "경우에 따라 표현 효과를 살릴 수 있다.",
   "항상 의미를 훼손한다.",
   "모든 정보를 없애야 한다.",
   "원문과 무관한 작업이다."
  ],
  "why": "오히려 提示反常识的效果，경우도 있다 限定为部分情况。"
 }
];

// TOPIK UI
let examRun=null;
const examKey='my-topik-progress-v1';
let examMarks={};
try{const m=JSON.parse(localStorage.getItem(examKey));if(m&&typeof m==='object'&&!Array.isArray(m))examMarks=m}catch{}
const examIds=topikBank.map((_,i)=>i);
const examButton=(action,title)=>`<button class="text-button" data-exam="${action}">${title}</button>`;
function examHome(){
 const errors=examIds.filter(i=>examMarks[i]===false);
 return `<section class="system-hero"><div class="eyebrow">TOPIK · 01 — 06</div><h1>选一个目标，听懂再作答。</h1><p>每组 4 道听力、4 道阅读。分组按学习难度编排，题目与合成发音为原创练习。答题后可重听、看解析。</p>
 <button class="primary" data-exam="all">混合练习 · 48 题</button> ${errors.length?examButton('errors','重练错题 · '+errors.length):'暂无错题'}</section>
 <div class="section-head"><h2>分级专项</h2><button data-go="system" class="text-button">返回课程</button></div>
 <div class="curriculum-grid">${['问答与时间','通知与日程','说明与因果','转折与立场','论证与调查','推论与评价'].map((title,j)=>{
 const ids=examIds.filter(i=>topikBank[i].level===j+1);
 return `<div class="panel"><div class="panel-label">TOPIK ${j<2?'I':'II'} · ${j+1} 级目标</div><h3>${title}</h3><p>最近答对 ${ids.filter(i=>examMarks[i]===true).length} / 8</p>${examButton('L'+j,'听力')}${examButton('R'+j,'阅读')}${examButton('M'+j,'混合')}</div>`}).join('')}</div>
 <div class="panel"><h2>写作训练</h2><p>从句子补全到图表描述，再练习把论点、依据和反方意见连成段落。草稿保存在本机浏览器。</p>
 ${writeTasks.map((item,i)=>examButton('W'+i,item[0])).join('')}</div>
 ${pastPapers()}<div class="panel"><h2>考试规格与真题</h2><p>以下为各级最低总分，练习正确率不折算等级。</p>
 ${['纸笔 I · 100 分钟 |听 30 · 读 40|满分 200 · 1/2 级 80、140','纸笔 II · 180 分钟|听 50 · 写 4 · 读 50|满分 300 · 3–6 级 120、150、190、230','机考 I · 70 分钟|听 26 · 读 26|满分 400 · 1/2 级 121、236','机考 II · 125 分钟|听 30 · 写 3 · 读 30|满分 600 · 3–6 级 191、291、361、431'].map(x=>'<p>'+x.split('|').join('<br>')+'</p>').join('')}
 <a href="https://www.niied.go.kr/web/niied/contents/niied_topik" target="_blank" rel="noopener">官方等级标准 ↗</a>　<a href="https://www.topik.go.kr/TWSTDY/TWSTDY0090.do?sGrade=1&amp;sNo=91&amp;sType=h" target="_blank" rel="noopener">第 91 届 TOPIK I 听力真题 ↗</a></div>`
}
const writeTasks=[
 ['51 · 实用短文','补全向老师请假的短信。先说明不能上课，再请求对方发资料。','선생님, 몸이 아파서 오늘 수업에 (㉠). 수업 자료를 이메일로 (㉡)?','㉠ 참석하기 어렵습니다. ㉡ 보내 주실 수 있을까요?','说明困难用 기 어렵습니다，向老师请求帮助用 주실 수 있을까요。'],
 ['52 · 说明文','补全因果链，说明睡眠与注意力的关系。','잠을 충분히 자지 못하면 집중력이 (㉠). 따라서 집중력을 유지하려면 충분히 (㉡).','㉠ 떨어진다. ㉡ 자야 한다.','前空写后果，后空接 려면 写实现目标所需的行动。'],
 ['53 · 图表描述','用 200–300 字描述虚构调查。交代对象、两类变化和原因。','시민 500명의 공연 관람 방식｜2022년 → 2025년｜현장 40% → 65%｜온라인 60% → 35%｜변화 원인: 지역 공연장 증가, 교통 개선','시민 500명을 대상으로 2022년과 2025년의 공연 관람 방식을 조사했다. 조사 결과 현장 관람 비율은 2022년 40%에서 2025년 65%로 25%포인트 상승했다. 반면 온라인 관람 비율은 같은 기간 60%에서 35%로 하락했다. 이에 따라 2025년에는 현장에서 공연을 본 사람의 비율이 온라인으로 본 사람의 비율을 넘어섰다. 이러한 변화는 지역 공연장이 늘어나고 교통 여건이 개선되었기 때문인 것으로 보인다.','先说明调查对象和年份，再对照变化量、排名逆转和原因。40% 升到 65% 是增加 25 个百分点。'],
 ['54 · 议论文','用 600–700 字讨论公共文化设施。分别讨论价值、现实困难和解决办法。','공공 문화 시설은 왜 필요한가? 이용하기 어려운 이유는 무엇인가? 이용 기회를 넓히기 위해 어떤 노력이 필요한가?','공연을 보고 싶어도 표 값이 비싸서 포기하는 사람이 있다. 이런 사람에게 가까운 문화 센터에서 열리는 무료 공연은 새로운 예술을 만날 기회가 된다. 이처럼 공공 문화 시설은 소득에 관계없이 누구나 문화를 누릴 수 있도록 돕는다. 또한 주민들이 함께 연극을 준비하거나 독서 모임을 운영하면서 서로를 알아 가는 공간이 되기도 한다.\n\n그러나 시설이 있다고 해서 모든 주민이 이를 이용할 수 있는 것은 아니다. 예를 들어 시내에 있는 공연장까지 버스로 한 시간이 걸리는 마을에서는 저녁 공연을 보기가 쉽지 않다. 공연이 끝나기 전에 마지막 버스가 떠나기 때문이다. 집에서 가까운 곳에 시설이 있어도 운영 시간이 근무 시간과 겹치면 직장인은 방문하기 어렵다.\n\n이러한 문제를 해결하려면 먼저 시설을 이용하지 않는 주민에게 그 이유를 물어야 한다. 기존 이용자만 조사하면 교통이 불편해 오지 못하는 사람들의 목소리를 듣기 어렵다. 조사 결과를 바탕으로 교통이 불편한 마을에는 공연이 끝나는 시간에 맞춰 버스를 운행하고 직장인이 많은 지역에서는 주말 강좌를 늘릴 수 있다. 다만 모든 시설의 운영 시간을 한꺼번에 늘리면 비용 부담이 커진다. 따라서 일부 시설에서 먼저 시범 운영을 한 뒤 처음 방문한 주민의 수와 재방문율을 함께 살펴보고 확대 여부를 결정하는 것이 바람직하다.','先举例解释设施的价值，接着分析交通与开放时间的限制，最后提出调查、试点和评估方案。']
];
function writeLines(n){
 const t=writeTasks[n][3].replace(/㉠ |㉡ /g,'');
 return t.split(/(?<=[.?])\s+/);
}
function examWriting(n){
 const [name,q,ko,sample,note]=writeTasks[n];
 return `<div class="panel">${examButton('home','← 返回备考')}<h2>${name}</h2><p>纸笔写作原创练习 · ${q}</p><p lang="ko">${ko}</p><textarea data-essay="${n}" aria-label="写作草稿" lang="ko" rows="10" style="box-sizing:border-box;width:100%;padding:14px;font:inherit;border-radius:12px"></textarea><p aria-live="polite"></p><details><summary>参考表达和写作提示</summary><p>参考表达 · ${sample.replace(/[\r\n]/g,"").length} 字</p>${writeLines(n).map(x=>`<p lang="ko">${x} ${audio(x)}</p>`).join("")}<p>${note}</p></details></div>`
}
function essayCount(el,save){
 let msg='';
 try{if(save)localStorage.setItem(examKey+'essay'+el.dataset.essay,el.value);else el.value=localStorage.getItem(examKey+'essay'+el.dataset.essay)||'';msg=' · 本机草稿'}catch{msg=' · 当前无法保存'}
 el.nextElementSibling.textContent=Array.from(el.value.normalize().replace(/[\r\n]/g,'')).length+' 字（含空格，非正式评分）'+msg;
}
function examPage(){
 const r=examRun;
 if(!r)return examHome();
 if(r.essay!=null)return examWriting(r.essay);
 if(r.at===r.ids.length)return `<div class="panel"><h2>本次答对 ${r.score} / ${r.ids.length}</h2><p>用时 ${Math.floor((Date.now()-r.start)/1000)} 秒</p>${r.score<r.ids.length?examButton('errors','重练全部错题'):''}${examButton('home','返回备考')}</div>`;
 const item=topikBank[r.ids[r.at]],answered=r.choice!=null;
 return `<div class="panel">${examButton('home','← 结束练习')}<div class="panel-label">${item.kind} · ${r.at+1} / ${r.ids.length}</div><h2>${item.q}</h2>
 ${item.kind==='听力'?'<button class="primary" data-exam="play">▶ 播放听力</button>':''}
 ${answered||item.kind==='阅读'?'<p lang="ko" class="kr">'+item.ko+'</p>'+audio(item.ko):''}
 <div class="unit-quiz">${r.order.map(j=>`<button data-exam="A${j}" ${answered?'disabled':''}>${answered?(j===0?'✓ ':r.choice===j?'✗ ':''):''}${item.choices[j]}</button>`).join('')}</div>
 ${answered?`<p>${r.choice===0?'答对了':'正确答案 · '+item.choices[0]}</p><p>${item.why}</p><button class="primary" data-exam="next">${r.at+1===r.ids.length?'查看结果':'下一题'}</button>`:''}</div>`
}
function examAction(a){
 if(a==='play'){speak(topikBank[examRun.ids[examRun.at]].ko);return}
 if(a==='home')examRun=null;
 else if(a.startsWith('W'))examRun={essay:+a[1]};
 else if(a==='next'){examRun.at++;examRun.choice=null;examRun.order=shuffle([0,1,2,3])}
 else if(a.startsWith('A')){
  if(examRun.choice!=null)return;
  examRun.choice=+a[1];const right=examRun.choice===0;
  examRun.score+=Number(right);examMarks[examRun.ids[examRun.at]]=right;
  try{localStorage.setItem(examKey,JSON.stringify(examMarks))}catch{}
 }else{
  const ids=examIds.filter(i=>a==='all'||(a==='errors'?examMarks[i]===false:topikBank[i].level===+a[1]+1&&(a[0]==='M'||topikBank[i].kind===(a[0]==='L'?'听力':'阅读'))));
  examRun={ids:shuffle(ids),order:shuffle([0,1,2,3]),at:0,score:0,start:Date.now()};
 }
 render();
 const el=document.querySelector('[data-essay]');if(el)essayCount(el,false);
}
document.addEventListener('click',e=>{if(e.target.closest('[data-go=topik]')){examRun=null;render();return}const b=e.target.closest('[data-exam]');if(b)examAction(b.dataset.exam)});
document.addEventListener('input',e=>{if(e.target.dataset?.essay!=null)essayCount(e.target,true)});

const pastRounds=[91,83,64];
function pastScores(round,grade){
 const keys=grade===1?['听力','阅读']:['听力','写作','阅读'];
 const saved=keys.map((_,i)=>{try{return localStorage.getItem(examKey+'past'+round+grade+i)??''}catch{return ''}});
 const output='<output aria-live="polite">'+gradeMessage(saved,grade)+'</output>';
 return `<div data-paper="${round}" data-grade="${grade}"><h3>TOPIK ${grade===1?'I':'II'}</h3>${keys.map((k,i)=>{
 const t=k==='听力'?'h':'r';
 const link=k==='写作'?'<a href="https://exam.topik.go.kr/nasdata/webnas/raonkeditordata/uploadId/2024/02/20240227_175504804_07236.pdf" target="_blank" rel="noopener">官方写作指南 ↗</a>':`<a target="_blank" rel="noopener" href="https://www.topik.go.kr/TWSTDY/TWSTDY0090.do?sGrade=${grade}&amp;sNo=${round}&amp;sType=${t}">${k} ${grade===2?50:i===0?30:40} 题 ↗</a>`;
 return `<p>${link}　<label>${k}分数 <input style="width:5em;font:inherit" type="number" min="0" max="100" step="1" data-past="${i}" placeholder="空" value="${/^\d{1,3}$/.test(saved[i])?saved[i]:''}"></label></p>`;
 }).join('')}${output}</div>`
}
function gradeMessage(values,g){
 if(values.some(v=>v!==''&&(!/^\d{1,3}$/.test(v)||+v>100)))return '各科请输入 0–100 的整数';
 const total=values.reduce((sum,v)=>sum+Number(v),0);
 if(values.includes(''))return '已录入 '+values.filter(v=>v!=='').length+' 科 · 缺科不估级';
 const cuts=g===1?[80,140]:[120,150,190,230];
 const passed=cuts.filter(x=>total>=x).length;
 const next=cuts[passed];
 return total+' 分 · 纸笔分数线对照 '+(passed?(passed+(g===1?0:2))+' 级':'未达级')+(next?' · 距下一档 '+(next-total)+' 分':'');
}
function pastPapers(){
 return `<div class="panel"><h2>纸笔真题与成绩记录</h2><p>在官网作答，回来录入各科百分制得分。写作入口为通用指南，写作分数请使用已有评分。仅保存在本机浏览器。</p>${pastRounds.map(r=>`<details><summary style="cursor:pointer;padding:14px 0">第 ${r} 届 · 听力与阅读</summary>${pastScores(r,1)}${pastScores(r,2)}</details>`).join('')}</div>`
}
document.addEventListener('input',e=>{
 const el=e.target;if(el.dataset?.past==null)return;
 const box=el.closest('[data-paper]'),g=+box.dataset.grade;
 const values=Array.from(box.querySelectorAll('input'),x=>x.value);
 const output=box.querySelector('output');
 output.textContent=gradeMessage(values,g);
 try{localStorage.setItem(examKey+'past'+box.dataset.paper+g+el.dataset.past,el.value)}catch{output.textContent+=' · 本机保存失败'}
});

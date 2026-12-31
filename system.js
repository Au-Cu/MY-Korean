let systemDone;try{systemDone=JSON.parse(localStorage.getItem('my-system-progress')||'[]');if(!Array.isArray(systemDone))systemDone=[]}catch(e){systemDone=[]}
try{state.mode=localStorage.getItem('my-learning-mode')==='system'?'system':'concert'}catch(e){}state.page=state.mode==='system'?'system':'home';
const builds=[
{title:'我想做……',rule:'动词词干 + 고 싶어요',hint:'表达自己的愿望时，动词去 다 直接接 고 싶어요，不看收音。보다 → 보고 싶어요。提出请求时看最后元音，ㅏ、ㅗ 接 아 주세요，其他接 어 주세요，하다 变 해 주세요。 앉다 → 앉아 주세요（请坐），읽다 → 읽어 주세요（请读），기대하다 → 기대해 주세요（请期待）。问对方愿望时可用 고 싶어요? 描述第三人的愿望常用 고 싶어 해요。',items:[['见面','만나고 싶어요.','mannago sipeoyo','想见面。','만나（见面）+ 고 싶어요（想）'],['唱歌','노래하고 싶어요.','noraehago sipeoyo','想唱歌。','노래하（唱歌）+ 고 싶어요（想）'],['去','가고 싶어요.','gago sipeoyo','想去。','가（去）+ 고 싶어요（想）']]},
{title:'我会 / 打算……',rule:'动词词干 + ㄹ / 을 거예요',hint:'说计划或推测时，无收音把 ㄹ 写到词干末尾，如 가다 → 갈 거예요。已有 ㄹ 就保留，如 살다 → 살 거예요。其他收音加 을，如 먹다 → 먹을 거예요。 듣다（听）遇元音时 ㄷ 变 ㄹ，得到 들을 거예요。注意 거예요 前留空格。같이 가요 是一起去吧，같이 갈 거예요 是打算一起去。',items:[['去','갈 거예요.','gal geoyeyo','会去 / 打算去。','가 + ㄹ 거예요'],['吃','먹을 거예요.','meogeul geoyeyo','会吃 / 打算吃。','먹 + 을 거예요'],['见面','만날 거예요.','mannal geoyeyo','会见面 / 打算见面。','만나 + ㄹ 거예요']]},
{title:'在……做某事',rule:'地点 + 에서 + 动作',hint:'位置不动或说目的地用 에，如 집에 있어요（在家）、집에 가요（回家）。说在哪里做动作常用 에서，如 집에서 쉬어요（在家休息）。 에서 还可表示出发点。집에서 공연장에 가요 是从家去会场。时间点常用 에，如 세 시에，오늘、어제、내일 通常直接用。',items:[['在家休息','집에서 쉬어요.','jibeseo swieoyo','在家休息。','집（家）+ 에서（动作发生处）+ 쉬어요（休息）'],['在学校学习','학교에서 공부해요.','hakgyoeseo gongbuhaeyo','在学校学习。','학교（学校）+ 에서 + 공부해요（学习）'],['在会场唱歌','공연장에서 노래해요.','gongyeonjangeseo noraehaeyo','在会场唱歌。','공연장（会场）+ 에서 + 노래해요（唱歌）']]},
{title:'因为……所以……',rule:'原因 + 아 / 어서 + 结果',hint:'表示原因或紧接着做下一件事。词干末元音为 ㅏ、ㅗ 用 아서，其他用 어서，하다 用 해서。 앉아서（坐下来然后……）、먹어서（因为吃了……）、공부해서（因为学习……）。오다 → 와서，주다 → 줘서。说过去的原因通常在后句标过去，如 바빠서 못 갔어요。要用理由引出请求或提议时优先选 -(으)니까。',items:[['因为忙，去不了','바빠서 못 가요.','bappaseo mot gayo','因为忙，所以去不了。','바빠서（因为忙）+ 못 가요（去不了）'],['因为开心，笑了','기뻐서 웃어요.','gippeoseo useoyo','因为开心，所以笑了。','기뻐서（因为开心）+ 웃어요（笑）'],['因为想念，打电话','보고 싶어서 전화해요.','bogo sipeoseo jeonhwahaeyo','因为想念，所以打电话。','보고 싶어서（因为想念）+ 전화해요（打电话）']]},
{title:'正在做……',rule:'动词词干 + 고 있어요',hint:'说动作正在进行，动词去 다 直接加 고 있어요，有无收音都一样。먹고 있어요 是正在吃，가고 있어요 是正在去的路上。 过去正在做用 고 있었어요。穿戴动词还可表示穿好后的状态，如 옷을 입고 있어요 常指身上穿着衣服。',items:[['唱歌','노래하고 있어요.','noraehago isseoyo','正在唱歌。','노래하（唱歌）+ 고 있어요（正在）'],['等待','기다리고 있어요.','gidarigo isseoyo','正在等待。','기다리（等待）+ 고 있어요'],['学习','공부하고 있어요.','gongbuhago isseoyo','正在学习。','공부하（学习）+ 고 있어요']]},
{title:'可以做……',rule:'动词词干 + ㄹ / 을 수 있어요',hint:'无收音加 ㄹ 수，如 갈 수。ㄹ 收音原样保留，如 살 수。其他收音加 을 수，如 읽을 수。后接 있어요 表示能，없어요 表示不能。 듣다 → 들을 수 있어요，돕다 → 도울 수 있어요。注意 수 单独写。못 가요 和 갈 수 없어요 都可以说去不了。',items:[['去','갈 수 있어요.','gal su isseoyo','可以去。','가 + ㄹ 수 있어요'],['看','볼 수 있어요.','bol su isseoyo','可以看。','보 + ㄹ 수 있어요'],['吃','먹을 수 있어요.','meogeul su isseoyo','可以吃。','먹 + 을 수 있어요']]},
{title:'做……然后做……',rule:'动作 + 고 + 动作',hint:'列举或顺着说两个动作，直接在词干后加 고。먹고 쉬어요 先吃再休息，노래하고 춤춰요 唱歌跳舞。 强调同时进行可用 -(으)면서。强调前一动作给后一动作提供条件，常用 아서 / 어서，如 앉아서 먹어요（坐着吃）。列举过去的动作时常在最后标过去。',items:[['唱歌、跳舞','노래하고 춤춰요.','noraehago chumchwoyo','唱歌、跳舞。','노래하（唱歌）+ 고 + 춤춰요（跳舞）'],['吃饭、休息','밥을 먹고 쉬어요.','babeul meokgo swieoyo','先吃饭，再休息。','밥을 먹고（吃饭后）+ 쉬어요（休息）'],['见朋友再去','친구를 만나고 가요.','chingureul mannago gayo','先见朋友，再去。','친구를 만나고（见朋友后）+ 가요（去）']]},
{title:'因为……，一起……',rule:'原因 + (으)니까 + 提议',hint:'动作或状态说明原因时，无收音加 니까（가니까），普通收音加 으니까（먹으니까），ㄹ 收音先去 ㄹ 再加 니까（멀다 → 머니까）。 名词有收音接 이니까，如 마지막 날이니까。无收音接 니까，如 친구니까。过去可以说 갔으니까。说明理由后请对方行动，如 비가 오니까 우산을 가져가세요。',items:[['没时间，快走','시간이 없으니까 빨리 가요.','sigani eopseunikka ppalli gayo','因为没时间，快走吧。','시간이 없으니까（因为没时间）+ 빨리 가요（快走吧）'],['最后一天，一起唱','마지막 날이니까 같이 불러요.','majimak narinikka gachi bulleoyo','因为是最后一天，一起唱吧。','마지막 날이니까（因为是最后一天）+ 같이 불러요（一起唱吧）'],['下雨，带伞','비가 오니까 우산을 가져가요.','biga onikka usaneul gajyeogayo','因为下雨，带伞吧。','비가 오니까（因为下雨）+ 우산을 가져가요（带伞吧）']]}
];let buildType=0,buildItem=0;
// Keep progress and bookmark IDs independent of display order.
const stages=[['韩文字母',0,1],['韩语音变',42,course.length],['入门基础',1,12],['初级拓展',12,30],['中级表达',30,36],['进阶与 TOPIK 专项',36,42]];
const lessonOrder=stages.flatMap(([,start,end])=>Array.from({length:end-start},(_,n)=>start+n));
const lessonNumber=id=>lessonOrder.indexOf(id)+1;
function systemPage(){if(state.unit!==null)return unitPage(state.unit);return `<div class="section-head"><div><h2>你的学习路线</h2><p>已完成 ${systemDone.length} / ${course.length} 节课 · 答对课后题计为完成</p></div><button class="text-button" data-go="builder">去造句练习</button></div>${typeof resumeButton==="function"?resumeButton():""}<div class="roadmap">${stages.map(([title,start])=>`<button class="text-button" data-unit="${start}">${title} ↗</button>`).join("")}</div>${stages.map(([title,start,end])=>`<div class="section-head"><div><h2>${title}</h2><p>第 ${lessonNumber(start)}${end-start>1?'–'+lessonNumber(end-1):''} 课 · 已完成 ${systemDone.filter(n=>n>=start&&n<end).length} / ${end-start}</p></div>${start===36?'<button class="text-button" data-go="topik">TOPIK 备考 · 1–6 级 ↗</button>':""}</div><div class="curriculum-grid">${course.map((c,i)=>i<start||i>=end?'':`<button class="course-card" data-unit="${i}"><span class="course-num">第 ${lessonNumber(i)} 课</span><span class="course-state">${systemDone.includes(i)?'✓ 已完成':'开始学习'}</span><h3>${c.title}</h3><p>${c.sub}</p></button>`).join('')}</div>`).join("")}<div class="note" style="margin-top:24px">TOPIK 专项为原创分项练习，包含阅读理解、数据描述和议论文表达，尚未覆盖完整考试范围。</div>`}
function alphabetPanel(){
  const vowels=[['아','ㅏ · a'],['야','ㅑ · ya'],['어','ㅓ · eo'],['여','ㅕ · yeo'],['오','ㅗ · o'],['요','ㅛ · yo'],['우','ㅜ · u'],['유','ㅠ · yu'],['으','ㅡ · eu'],['이','ㅣ · i']];
  const consonants=[['가','ㄱ'],['나','ㄴ'],['다','ㄷ'],['라','ㄹ'],['마','ㅁ'],['바','ㅂ'],['사','ㅅ'],['아','ㅇ'],['자','ㅈ'],['차','ㅊ'],['카','ㅋ'],['타','ㅌ'],['파','ㅍ'],['하','ㅎ']];
  const compound=[['애','ㅐ · ae'],['에','ㅔ · e'],['와','ㅘ · wa'],['워','ㅝ · wo'],['외','ㅚ · oe'],['위','ㅟ · wi']];
  const tense=[['까','ㄲ + ㅏ'],['따','ㄸ + ㅏ'],['빠','ㅃ + ㅏ'],['싸','ㅆ + ㅏ'],['짜','ㅉ + ㅏ']];
  const finals=[['한','ㅎ + ㅏ + ㄴ','han'],['물','ㅁ + ㅜ + ㄹ','mul'],['밥','ㅂ + ㅏ + ㅂ','bap']];
  const grid=items=>`<div class="alphabet-grid">${items.map(v=>`<button data-speak="${v[0]}" aria-label="播放 ${v[0]}"><strong>${v[0]}</strong><span>${v[1]}</span></button>`).join('')}</div>`;
  return `<div class="panel"><div class="panel-label">HANGUL SOUND CHART</div><h2 style="margin-top:12px">基础元音和辅音</h2><p>点击听音节。元音示例前面的 ㅇ 不发音；辅音示例统一配上 ㅏ。辅音位置不同，读音也会变化。</p>${grid(vowels)}<div style="margin-top:15px">${grid(consonants.map(v=>[v[0],v[1]+' + ㅏ']))}</div><h2 style="font-size:20px;margin:25px 0 10px">更多元音和紧音</h2><p>先听区别，再看字形。现代韩语中 ㅐ 和 ㅔ 往往很接近；紧音要通过听和模仿逐渐熟悉。</p>${grid(compound)}<div style="margin-top:15px">${grid(tense)}</div><h2 style="font-size:20px;margin:25px 0 10px">收音与连音</h2><p>音节下方的辅音叫收音。下面先听三个常见例子；遇到后面的元音时，实际发音可能连起来。</p><div class="alphabet-grid">${finals.map(v=>`<button data-speak="${v[0]}" aria-label="播放 ${v[0]}"><strong>${v[0]}</strong><span>${v[1]} · ${v[2]}</span></button>`).join('')}</div><p>例如 한국어（韩语）常听起来接近「한구거」，같이（一起）常听起来接近「가치」。点击听原词，先熟悉声音即可。</p><div class="alphabet-grid"><button data-speak="한국어" aria-label="播放 한국어"><strong>한국어</strong><span>hangugeo</span></button><button data-speak="같이" aria-label="播放 같이"><strong>같이</strong><span>gachi</span></button></div><p class="small-note">这里是入门示例，韩语还有更多拼读和音变规则；罗马字只能辅助记忆。</p></div>`
}
// Only replace examples whose specific teaching point the live clip demonstrates.
const coveredExamples={2:[1],4:[0,1],6:[0],7:[0],8:[1],9:[0],10:[0],16:[0],23:[0],24:[0],26:[1],43:[0],47:[0],48:[0],51:[0],52:[0],53:[0]};
function unitPage(i){const c=course[i];return `<div class="unit"><button class="text-button" data-open-lessons aria-haspopup="dialog">☰ 课程目录</button>${heading('LESSON '+lessonNumber(i),c.title,c.intro || c.sub)}<div class="panel">${c.soundUnit?`<div class="phon-nav"><label>音变课 <select data-phon-nav>${course.slice(42).map((u,j)=>`<option value="${j+42}" ${j+42===i?"selected":""}>${j+1} · ${u.title}</option>`).join("")}</select></label></div>`:""}${rulePanel(c.guide,[c.rule,c.detail,c.extra],i)}${endingLab(i)}${c.soundUnit&&typeof drillLab==="function"?drillLab(i):""}</div>${i===0?alphabetPanel():''}<div class="panel"><div class="panel-label">WORDS TO KNOW</div><h2 style="margin-top:12px">${i===0?"音节跟读":c.soundUnit?"写法 → [读音]":"本课词汇"}</h2>${c.soundUnit?"<p>点音符听原词。方括号标读音，写字时仍用左边的拼写。</p>":""}${c.vocab.map(v=>`<div class="vocab-row"><div><strong>${v[0]}</strong>${v[3]?" <b class=phonetic>→ ["+v[3]+"]</b>":""}<span>${v[1]} · ${v[2]}</span></div>${audio(v[0],'播放词汇发音')}</div>`).join('')}</div><div class="panel"><div class="panel-label">EXAMPLES</div><h2 style="margin-top:12px">${i===0?"连起来读":"放进句子里"}</h2>${i!==0&&autoExamplesExist('course',i)?autoExampleControls():''}${((i!==0&&renderAutoExamples('course',i))||'')+c.examples.filter((_,j)=>!i||!autoExamplesExist('course',i)||!coveredExamples[i]?.includes(j)).map(x=>`<div class="example unit-example"><div><p class="kr">${x[0]}</p><p class="roman">${x[1]}</p><p class="zh">${x[2]}</p><p class="small-note">${x[3]==='real2026'?'报道引述 · Winter · 合成发音 <a href="https://v.daum.net/v/20260808201047522" target="_blank" rel="noopener noreferrer">查看报道</a>':`AI 编写 · ${x[3]} · 合成发音`}</p></div>${audio(x[0],'播放例句发音')}</div>`).join('')}</div>${writingPanel(i)}<div class="panel"><div class="panel-label">CHECK YOUR UNDERSTANDING</div><h2 style="margin-top:12px">试着用一用</h2><p>${c.q} ${c.soundUnit?audio(c.vocab[1][0],"重听题目"):""}</p><div class="unit-quiz">${c.options.map((_,idx)=>{let n=(idx+(c.soundUnit?Math.floor(i/2):i))%c.options.length;return `<button data-unit-answer="${n}">${c.options[n]}</button>`}).join('')}</div><div class="unit-result" aria-live="polite">${systemDone.includes(i)?'✓ 已完成本课，仍可再次练习。':''}</div><div class="quiz-actions"><button class="secondary" data-course-home>返回目录</button>${lessonNumber(i)<course.length?`<button class="primary" data-unit="${lessonOrder[lessonNumber(i)]}">下一课</button>`:`<button class="primary" data-go="builder">去造句练习</button>`}</div></div>${i===0?'':'<p class="small-note">点例句中的韩语单词查看词卡。</p>'}</div>`}
function builderPage(){let b=builds[buildType],x=b.items[buildItem];return `${heading('SENTENCE WORKSHOP','造句练习','替换词语，观察相同的语法怎样进入新句子。')}<div class="note">这里是可控替换练习，重点是看懂句子的组成。选择不同选项，听发音并对照拆解。</div><div class="panel" style="max-width:900px"><div class="panel-label">选择句型</div><div class="builder-controls" style="margin-top:14px">${builds.map((v,i)=>`<button data-build-type="${i}" class="${i===buildType?'selected':''}">${v.title}</button>`).join('')}</div><h2 style="font-size:21px;margin:30px 0 8px">${b.rule}</h2>${rulePanel(course[[9,11,5,10,12,14,13,19][buildType]].guide,[b.hint])}<div class="builder-controls">${b.items.map((v,i)=>`<button data-build-item="${i}" class="${i===buildItem?'selected':''}">${v[0]}</button>`).join('')}</div><div class="builder-output"><div class="featured"><div><h2>${x[1]}</h2><p class="roman">${x[2]}</p><p>${x[3]}</p></div>${audio(x[1],'播放造句发音')}</div><p style="border-top:1px solid #e7e2ef;padding-top:12px;margin-top:15px">${x[4]}</p><p class="small-note">AI 编写 · 练习句 · 合成发音</p></div></div>`}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.mode){state.mode=b.dataset.mode;try{localStorage.setItem('my-learning-mode',state.mode)}catch(_){}go(state.mode==='system'?'system':'home');return}if(b.dataset.unit!==undefined){state.unit=Number(b.dataset.unit);state.page='system';render();window.scrollTo(0,0);return}if(b.hasAttribute('data-course-home')){
 const id=state.unit;state.unit=null;render();
 const card=document.querySelector('.course-card[data-unit="'+id+'"]');
 card?.focus({preventScroll:true});card?.scrollIntoView({block:'center',behavior:'instant'});return}if(b.dataset.unitAnswer!==undefined){let i=state.unit,c=course[i],correct=Number(b.dataset.unitAnswer)===c.answer;$('.unit-result').textContent=(correct?'答对了！':'再想一想。')+c.feedback;if(correct&&!systemDone.includes(i)){systemDone.push(i);try{localStorage.setItem('my-system-progress',JSON.stringify(systemDone))}catch(_){toast('无法保存课程进度。')}}return}if(b.dataset.buildType!==undefined){buildType=Number(b.dataset.buildType);buildItem=0;render();return}if(b.dataset.buildItem!==undefined){buildItem=Number(b.dataset.buildItem);render()}});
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
function openLessonDrawer(){
 const dialog=document.createElement('dialog');
 dialog.className='lesson-drawer';dialog.setAttribute('aria-label','课程目录');
 dialog.innerHTML='<header><strong>课程目录</strong><button type="button" aria-label="关闭目录" autofocus>×</button></header><nav>'+
 stages.map(([label,start,end])=>'<h3>'+label+'</h3>'+lessonOrder.filter(id=>id>=start&&id<end).map(id=>
 '<button data-unit="'+id+'" '+(state.unit===id?'aria-current="step"':'')+'><span>'+lessonNumber(id)+'</span>'+course[id].title+(systemDone.includes(id)?'<small aria-label="已完成">✓</small>':'')+'</button>').join('')).join('')+'</nav>';
 document.body.append(dialog);
 dialog.onclose=()=>dialog.remove();
 dialog.onclick=e=>{
  if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().right)return;
  const btn=e.target.closest('button');
  if(btn||e.target===dialog)dialog.close();
  if(btn?.dataset.unit===String(state.unit))e.stopPropagation();
 };
 dialog.showModal();
 const current=dialog.querySelector('[aria-current]');
 if(current)dialog.querySelector('nav').scrollTop=current.offsetTop-dialog.querySelector('nav').clientHeight/2+current.offsetHeight/2;
}
document.addEventListener('click',e=>{if(e.target.closest('[data-open-lessons]'))openLessonDrawer()});

// Append only. Saved e-* IDs below 20 still refer to the original present/past drills.
const focusedEndings={
 9:[
 ['보다 · 想见','보고 싶어요','봐 주세요','보다 去掉 다，보- 直接接 -고 싶어요。봐 주세요 是请对方看。','보고 싶어요.'],
 ['만나다 · 想见面','만나고 싶어요','만나 주세요','만나- + 고 싶어요。说自己的愿望用 -고 싶어요。','만나고 싶어요.'],
 ['기다리다 · 请等一下','기다려 주세요','기다리고 싶어요','기다리- + 어 → 기다려，再加 주세요。','기다려 주세요.'],
 ['기대하다 · 请期待','기대해 주세요','기대하고 싶어요','기대하- + 여 → 기대해，再加 주세요。','기대해 주세요.']],
 10:[
 ['주다 · 因为你来了，와 ___ 고마워요.','줘서','주고','谢谢你来。주- + 어서 → 주어서 → 줘서，前半句交代感谢的原因。','와 줘서 고마워요.'],
 ['바쁘다 · ___ 못 가요.','바빠서','바쁘어서','因为忙去不了。去掉 ㅡ，看前一音节 바 的 ㅏ，选 아서 → 바빠서。','바빠서 못 가요.'],
 ['응원하다 · 因为给我应援','응원해 줘서','응원하 줘서','응원하다 → 응원해，주다 + 어서 → 줘서。谢谢你为我应援。','응원해 줘서 고마워요.'],
 ['매진되다 · 因为售罄','매진돼서','매진되아서','되- 接 어서 → 되어서 → 돼서。票卖完了，只好回去。','표가 매진돼서 돌아갈 수밖에 없었어요.']],
 26:[
 ['듣다 · 请听听看','들어 보세요','듣어 보세요','듣- 遇到 어，ㄷ 变为 ㄹ。들어 + 보세요 表示请试着听。','이 노래를 들어 보세요.'],
 ['먹다 · 尝尝看','먹어 봐요','먹아 봐요','먹 的元音是 ㅓ，接 어。보아요 缩写为 봐요。','이 음식을 먹어 봐요.']]
};
function endingLab(i){
 if(focusedEndings[i])return '<div class="ending-lab targeted"><b>选一选 · '+course[i].title+'</b>'+focusedEndings[i].map(([prompt,right,wrong,why,line],j)=>
 '<div class="end-row"><div class="end-name"><strong>'+prompt.split(' · ')[0]+'</strong><span>'+prompt.split(' · ')[1]+'</span>'+(typeof bookButton==='function'?bookButton('e-'+i+'-'+(20+j)):'')+'</div>'+
 ((i+j)%2?[wrong,right]:[right,wrong]).map(x=>'<button data-ending="'+(x===right?'yes':'no')+'">'+x+'</button>').join('')+
 '<div hidden class="end-result"><span role="status"></span> '+trainingSteps(why.match(/[^。]+。?/g))+'<br>'+line+' '+audio(line)+'</div></div>').join('')+'</div>';

 if(![1,6].includes(i))return '';
 const past=i===6;
 const choices=endingChoices();
 return endingRows(i,past,choices);
}
function endingChoices(){return [
 ['가다','가요','갔어요','가다 去掉 다 → 가-。ㅏ 选 -아요，가 + 아요 → 가아요（仅拆解）→ 가요。过去 가 + 았어요 → 갔어요。','가아요','가았어요'],
 ['먹다','먹어요','먹었어요','먹 中间是 ㅓ，选 어 / 었。收音 ㄱ 保留。','먹아요','먹았어요'],
 ['좋다','좋아요','좋았어요','좋 中间是 ㅗ，选 아 / 았。ㅎ 仍要写出来。','좋어요','좋었어요'],
 ['하다','해요','했어요','하다 类用 하여요 → 해요，하였어요 → 했어요。','하아요','하았어요'],
 ['오다','와요','왔어요','ㅗ + ㅏ 合成 ㅘ。','오어요','오었어요'],
 ['보다','봐요','봤어요','보 的 ㅗ 选 아，보아 缩成 봐。','보어요','보었어요'],
 ['주다','줘요','줬어요','ㅜ + ㅓ 合成 ㅝ。','주아요','주았어요'],
 ['마시다','마셔요','마셨어요','看最后的 시，不看 마。ㅣ + ㅓ 合成 ㅕ。','마시아요','마시았어요'],
 ['쓰다','써요','썼어요','末尾 ㅡ 脱落，前面没有音节，用 어。','쓰어요','쓰었어요'],
 ['바쁘다','바빠요','바빴어요','ㅡ 脱落，看前一个音节 바 的 ㅏ，选 아。','바뻐요','바뻤어요'],
 ['듣다','들어요','들었어요','听的 ㄷ 遇元音变 ㄹ。对比 받다 → 받아요，规则词保留 ㄷ。','듣어요','듣었어요'],
 ['고맙다','고마워요','고마웠어요','这个 ㅂ 变 우，우 + 어 → 워。돕다 → 도와요、곱다 → 고와요 是常见例外。','고맙아요','고맙았어요'],
 ['부르다','불러요','불렀어요','르 不规则，前一音节补 ㄹ，부 的元音是 ㅜ，后接 러。对比 모르다 → 몰라요。','부러요','부렀어요']
 ];
}
function trainingSteps(parts){
 return '<ol class="derive">'+parts.map(x=>'<li>'+x+'</li>').join('')+'</ol>';
}
function endingExplanation(base,now,then,why,past){
 const stem=base.slice(0,-1);
 const rule={
 '가다':'末尾是 ㅏ，两个 ㅏ 合并。'+(past?'保留过去标记的 ㅆ。':''),
 '먹다':'元音是 ㅓ，保留收音 ㄱ。',
 '좋다':'元音是 ㅗ，书写时保留 ㅎ。',
 '하다':'하다 类接 여，하여 缩成 해。',
 '오다':'ㅗ 和 ㅏ 合成 ㅘ。','보다':'ㅗ 和 ㅏ 合成 ㅘ。',
 '주다':'ㅜ 和 ㅓ 合成 ㅝ。','마시다':'末尾是 ㅣ，和 ㅓ 合成 ㅕ。',
 '쓰다':'去掉 ㅡ。前面没有音节，选 어。',
 '바쁘다':'去掉 ㅡ。前面 바 的元音是 ㅏ，选 아。',
 '듣다':'表示“听”的 듣 遇元音时 ㄷ 变 ㄹ，得到 들-。',
 '고맙다':'ㅂ 遇元音变 우，得到 고마우-。ㅜ 和 ㅓ 合成 ㅝ。',
 '부르다':'부 补收音 ㄹ，写成 불。르 变 러，因为 부 的元音是 ㅜ。'
 }[base];
 if(!rule)return why;
 const suffix=base==='하다'?(past?'였어요':'여요'):['가다','좋다','오다','보다','바쁘다'].includes(base)?(past?'았어요':'아요'):(past?'었어요':'어요');
 const parts=[base+' 去掉 다，留下 '+stem+'-。',rule,stem+' + '+suffix+' → '+(past?then:now)];
 if(['듣다','고맙다','부르다'].includes(base))parts.push(why.slice(why.indexOf('。')+1));
 return trainingSteps(parts.filter(Boolean));
}
function endingRows(i,past,choices){
 return `<div class="ending-lab"><b>选一选 · ${past?'过去式':'礼貌现在式'}</b><p>先去掉 다，再找最后的元音。点一个答案看推导、听正确发音。</p>${choices.map(([base,now,then,why,wrong,wrongPast],j)=>{
 const right=past?then:now,opts=[right,past?wrongPast:wrong];if((j*3+1)%5<2)opts.reverse();
 return (j===4?'<details><summary>元音合并与 ㅡ 脱落</summary>':j===10?'</details><details><summary>ㄷ、ㅂ、르 不规则</summary>':'')+`<div class="end-row"><div class="end-name"><strong lang="ko">${base}</strong>${typeof bookButton==="function"?bookButton("e-"+i+"-"+j):""}</div>${opts.map(x=>`<button type="button" data-ending="${x===right?'yes':'no'}">${x}</button>`).join('')}<div hidden class="end-result"><span role="status"></span> ${endingExplanation(base,now,then,why,past)}现在　${now} ${audio(now)}<br>过去　${then} ${audio(then)}</div></div>`
 }).join('')}</details><details><summary>还有哪些常见例外？</summary><p>ㅅ 脱落的例子是 짓다 → 지어요，但 웃다 → 웃어요 保留 ㅅ。部分 ㅎ 形容词会合并，如 그렇다 → 그래요、빨갛다 → 빨개요。좋다 仍写 좋아요，读 [조아요]。되다 去掉 다 后接 어요，得到 되어요。되어 缩成 돼，写 돼요。过去是 됐어요。</p></details></div>`
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-ending]');if(!b)return;
 const out=b.parentElement.querySelector('.end-result');out.hidden=false;
 out.querySelector('span').textContent=b.dataset.ending==='yes'?'答对了。':'再看一下。';
 for(const btn of b.parentElement.querySelectorAll('[data-ending]'))btn.classList.toggle('right-choice',btn.dataset.ending==='yes');
});

document.addEventListener('change',e=>{if(e.target.matches('[data-phon-nav]')){state.unit=Number(e.target.value);render();window.scrollTo(0,0)}});
// WORD CARDS
const wordData={"cards":{"안녕하세요":["annyeonghaseyo","你好 / 大家好"],"여러분":["yeoreobun","大家、各位"],"우리":["uri","我们；我们的"],"마이":["mai","MY，aespa 的粉丝名"],"사랑하다":["saranghada","爱","사랑해요","사랑했어요"],"고맙다":["gomapda","感谢","고마워요","고마웠어요"],"행복하다":["haengbokhada","幸福、开心","행복해요","행복했어요","행복한"],"좋다":["jota","好","좋아요","좋았어요","좋은","좋은데","좋겠고"],"보고 싶다":["bogo sipda","想念","보고 싶어요","보고 싶었어요"],"기분":["gibun","心情"],"같이":["gachi","一起","다같이"],"노래":["norae","歌"],"소리":["sori","声音"],"응원":["eungwon","应援、支持"],"박수":["baksu","掌声"],"준비":["junbi","准备"],"다시":["dasi","再一次"],"오늘":["oneul","今天"],"어제":["eoje","昨天"],"지금":["jigeum","现在"],"무대":["mudae","舞台、表演"],"다음":["daeum","下次、下一个"],"마지막":["majimak","最后"],"시간":["sigan","时间"],"너무":["neomu","非常、太","너무너무"],"정말":["jeongmal","真的"],"많이":["mani","很多、非常"],"항상":["hangsang","一直、总是"],"함께":["hamkke","一起"],"또":["tto","再、又"],"일어나다":["ireonada","起立、站起来","일어나요","일어났어요","일어나세요"],"사진":["sajin","照片"],"찍다":["jjikda","拍摄、拍照","찍어요","찍었어요","찍읍시다","찍느라고"],"가":["ga","ga 音节"],"나":["na","na 音节"],"한":["han","han 音节"],"저":["jeo","我（谦称）","제"],"가다":["gada","去","가요","갔어요","갈","가지","가고","가볼까요"],"먹다":["meokda","吃","먹어요","먹었어요","먹고","먹어","먹을"],"친구":["chingu","朋友"],"학생":["haksaeng","学生"],"가수":["gasu","歌手"],"밥":["bap","饭"],"물":["mul","水"],"공연장":["gongyeonjang","演出场馆"],"집":["jip","家"],"학교":["hakgyo","学校"],"보다":["boda","看；在这里帮助表达尝试","봐요","봤어요","보고","보세요","보려고","볼"],"뭐":["mwo","什么"],"어디":["eodi","哪里"],"언제":["eonje","什么时候"],"안":["an","不"],"못":["mot","不能"],"만나다":["mannada","见面","만나요","만났어요","만날","만나고"],"기대하다":["gidaehada","期待","기대해요","기대했어요","기대해"],"오다":["oda","来；下（雨）","와요","왔어요","와","오세요","오면","오더라도","오니까"],"바쁘다":["bappeuda","忙","바빠요","바빴어요","바빠서","바쁘지만"],"내일":["naeil","明天"],"기다리다":["gidarida","等待","기다려요","기다렸어요","기다려","기다리고","기다리세요","기다릴"],"노래하다":["noraehada","唱歌","노래해요","노래했어요","노래하고","노래하면서"],"춤추다":["chumchuda","跳舞","춤춰요","춤췄어요"],"쉬다":["swida","休息","쉬어요","쉬었어요"],"읽다":["ikda","读","읽어요","읽었어요","읽을","읽고"],"아침":["achim","早上"],"저녁":["jeonyeok","晚上"],"표":["pyo","票"],"한 장":["han jang","一张"],"앉다":["anjda","坐","앉아요","앉았어요","앉으세요"],"잠깐":["jamkkan","一会儿"],"없다":["eopda","没有","없어요","없었어요","없으니까"],"빨리":["ppalli","快、赶快"],"하나":["hana","一","한"],"둘":["dul","二"],"셋":["set","三","세"],"일":["il","一（汉字数词）"],"이":["i","二（汉字数词）"],"삼":["sam","三（汉字数词）"],"있다":["itda","有、存在","있어요","있었어요","있으면","있고","있잖아요"],"작다":["jakda","小","작아요","작았어요","작은"],"선생님":["seonsaengnim","老师"],"할머니":["halmeoni","奶奶、外婆"],"계시다":["gyesida","在、有（尊敬说法）","계세요","계셨어요"],"끝나다":["kkeutnada","结束","끝나요","끝났어요","끝나지"],"아직":["ajik","还、仍然"],"듣다":["deutda","听","들어요","들었어요","들어","들으면서"],"비":["bi","雨"],"멀다":["meolda","远","멀어요","멀었어요","멀지만"],"공부하다":["gongbuhada","学习","공부해요","공부했어요","공부하고"],"더":["deo","更"],"걷다":["geotda","走路","걸어요","걸었어요"],"출발하다":["chulbalhada","出发","출발해요","출발했어요","출발하기"],"도착하다":["dochakada","到达","도착해요","도착했어요","도착한"],"줄":["jul","队伍"],"넓다":["neolda","宽敞","넓어요","넓었어요","넓다고"],"가깝다":["gakkapda","近","가까워요","가까웠어요","가깝다고"],"놓치다":["nochida","错过","놓쳐요","놓쳤어요"],"찾다":["chatda","寻找","찾아요","찾았어요","찾느라고"],"알다":["alda","知道","알아요","알았어요"],"배우다":["baeuda","学习","배워요","배웠어요","배우게"],"가사":["gasa","歌词"],"멜로디":["mellodi","旋律"],"디자인":["dijain","设计"],"취소하다":["chwisohada","取消","취소해요","취소했어요"],"계속되다":["gyesokdoeda","持续","계속돼요","계속됐어요","계속됩니다"],"매진":["maejin","售罄"],"돌아가다":["doragada","回去","돌아가요","돌아갔어요","돌아갈"],"관객":["gwangaek","观众"],"늘다":["neulda","增加","늘어요","늘었어요","늘었다"],"수요":["suyo","需求"],"횟수":["hoessu","次数"],"관심":["gwansim","关注"],"증가하다":["jeunggahada","增长","증가해요","증가했어요"],"싶다":["sipda","想要（接在动词고后）","싶어요","싶었어요","싶어서"],"부르다":["bureuda","唱、呼唤","불러요","불렀어요"],"지르다":["jireuda","喊、发出（声音）","질러요","질렀어요"],"응원하다":["eungwonhada","应援、支持","응원해요","응원했어요","응원해","응원해주셨으면"],"주다":["juda","给、为别人做","줘요","줬어요","줘서","주세요"],"준비되다":["junbidoeda","准备好","준비돼요","준비됐어요"],"텐션":["tensyeon","气氛、兴奋程度"],"것":["geot","事物、事情"],"같다":["gatda","相同、好像","같아요","같았어요"],"빠르다":["ppareuda","快","빨라요","빨랐어요"],"마시다":["masida","喝","마셔요","마셨어요"],"낫다":["natda","更好","나아요","나았어요"],"글":["geul","文章、文字"],"함께하다":["hamkkehada","一同参与","함께해요","함께했어요","함께한"],"일하다":["ilhada","工作","일해요","일했어요"],"장":["jang","张（票等的量词）"],"여기":["yeogi","这里"],"날":["nal","日子"],"크다":["keuda","大、响亮","커요","컸어요","크게"],"팬":["paen","粉丝"],"명":["myeong","名（人数单位）"],"삼만":["samman","三万"],"원":["won","韩元"],"삼월":["samwol","三月"],"가방":["gabang","包"],"않다":["anta","不（接在지后）","않아요","않았어요"],"음식":["eumsik","食物"],"음악":["eumak","音乐"],"춤":["chum","舞蹈"],"추다":["chuda","跳舞","춰요","췄어요"],"전":["jeon","之前"],"후":["hu","之后"],"확인하다":["hwaginhada","确认","확인해요","확인했어요","확인하세요"],"전화하다":["jeonhwahada","打电话","전화해요","전화했어요","전화하세요"],"공연":["gongyeon","演出"],"사다":["sada","买","사요","샀어요","사려고"],"서다":["seoda","站、排队","서요","섰어요"],"하다":["hada","做","해요","했어요","했잖아요"],"역":["yeok","车站"],"자리":["jari","座位、位置"],"첫":["cheot","第一、最初的"],"곡":["gok","歌曲、曲目"],"좋아하다":["joahada","喜欢","좋아해요","좋아했어요","좋아하게"],"되다":["doeda","成为、可以","돼요","됐어요","되겠죠"],"한국어":["hangugeo","韩语"],"아니다":["anida","不是","아니에요","아니었어요","아니라"],"잘하다":["jalhada","擅长","잘해요","잘했어요","잘할"],"잘":["jal","好好地"],"늦다":["neutda","迟、晚","늦어요","늦었어요","늦더라도"],"꼭":["kkok","一定、务必"],"매진되다":["maejindoeda","售罄","매진돼요","매진됐어요","매진돼서"],"작년":["jangnyeon","去年"],"비하다":["bihada","比较","비해요","비했어요","비해"],"수":["su","数量、办法（可表示能力）"],"백":["baek","一百"],"백오십":["baegosip","一百五十"],"늘어나다":["neureonada","增长、增多","늘어나요","늘어났어요","늘어남에"],"따르다":["ttareuda","跟随、依据","따라요","따랐어요","따라"],"지역":["jiyeok","地区"],"가격":["gagyeok","价格"],"다르다":["dareuda","不同","달라요","달랐어요"],"높아지다":["nopajida","变高、提高","높아져요","높아졌어요","높아졌다고"],"참여":["chamyeo","参与"],"중요하다":["jungyohada","重要","중요해요","중요했어요","중요하다고"],"기쁘다":["gippeuda","高兴","기뻐요","기뻤어요","기뻐서"],"웃다":["utda","笑","웃어요","웃었어요"],"우산":["usan","雨伞"],"가져가다":["gajyeogada","带走","가져가요","가져갔어요"],"에스파":["eseupa","aespa（组合名）"],"컨디션":["keondisyeon","身体或精神状态"],"어떻다":["eotteota","怎么样","어때요","어땠어요"],"이렇게":["ireoke","这样、如此"],"반갑다":["bangapda","见到某人很高兴","반가워요","반가웠어요","반갑게"],"맞아주다":["majajuda","迎接","맞아줘요","맞아줬어요","맞아주셔서"],"감사하다":["gamsahada","感谢","감사해요","감사했어요","감사합니다","감사하고"],"저희":["jeohui","我们（谦称）"],"투어":["tueo","巡演"],"재밌다":["jaemitda","有趣","재밌어요","재밌었어요","재밌고","재밌게"],"보내다":["bonaeda","度过、送出","보내요","보냈어요","보내봐요"],"즐겁다":["jeulgeopda","愉快","즐거워요","즐거웠어요","즐거우셨나요"],"무슨":["museun","什么、哪种"],"이제":["ije","现在、接下来"],"파악하다":["paakada","弄清、了解","파악해요","파악했어요","파악하셨나요"],"고생하다":["gosaenghada","辛苦、受苦","고생해요","고생했어요","고생하셨다는"],"말":["mal","话、语言"],"전하다":["jeonhada","传达","전해요","전했어요","전하고"],"번":["beon","次"],"바로":["baro","马上、直接"],"다":["da","全部","다들"],"즐기다":["jeulgida","享受","즐겨요","즐겼어요","즐기려면","즐겨야"],"안전하다":["anjeonhada","安全","안전해요","안전했어요","안전하게"],"요즘":["yojeum","最近"],"날씨":["nalssi","天气"],"조심하다":["josimhada","小心","조심해요","조심했어요","조심하고"],"말다":["malda","不要（禁止）","마세요","말았어요","마시고"],"사실":["sasil","事实、其实"],"힘들다":["himdeulda","辛苦、累","힘들어요","힘들었어요","힘들"],"때":["ttae","时候"],"지치다":["jichida","疲惫","지쳐요","지쳤어요","지칠"],"뿐":["ppun","仅仅、而已","뿐만"],"이다":["ida","是","이에요","이었어요"],"거":["geo","事物（것的口语形式）"],"옷":["ot","衣服"],"입다":["ipda","穿","입어요","입었어요"],"꽃":["kkot","花"],"피다":["pida","开花","피어요","피었어요"],"밭":["bat","田地"],"책":["chaek","书"],"서로":["seoro","互相"],"협력하다":["hyeomnyeokhada","合作","협력해요","협력했어요"],"설날":["seollal","春节"],"축하하다":["chukahada","祝贺","축하해요","축하했어요"],"서울역":["seoullyeok","首尔站"],"콧물":["konmul","鼻涕"],"나다":["nada","出现、产生","나요","났어요"],"의자":["uija","椅子"],"아래":["arae","下面、下方"],"쓰다":["sseuda","写、使用","써요","썼어요"],"값":["gap","价格"],"받다":["batta","收、接","받아요","받았어요","받는"],"놓다":["nota","放、搁","놓아요","놓았어요","놓는"],"싫다":["silta","不喜欢、讨厌","싫어요","싫었어요"],"많다":["manta","多","많아요","많았어요"],"굳히다":["guchida","使变硬、巩固","굳혀요","굳혔어요"],"밟다":["baptta","踩","밟아요","밟았어요"],"밖":["bak","外面"],"앞":["ap","前面"],"밭 아래":["badarae","田地下面"],"옷 안":["odan","衣服里面"],"닭":["dak","鸡"],"굳이":["guji","特意、非要"],"국물":["gungmul","汤汁"],"꽃망울":["kkonmangul","花苞"],"심리":["simni","心理"],"국립":["gungnip","国立"],"협력":["hyeomnyeok","合作"],"신라":["silla","新罗"],"연락":["yeollak","联系"],"축하":["chuka","祝贺"],"입학":["ipak","入学"],"입장":["ipjang","入场"],"갈 수":["gal su","接 있어요 表示“能去”，接 없어요 表示“不能去”"],"발전":["baljeon","发展"],"솜이불":["somnibul","棉被"],"꽃잎":["kkonnip","花瓣"],"냇가":["naekka","溪边"],"깻잎":["kkaennip","紫苏叶"],"희망":["huimang","希望"],"회의":["hoeui","会议"]},"index":{"안녕하세요":"안녕하세요","여러분":"여러분","우리":"우리","마이":"마이","사랑하다":"사랑하다","사랑해요":"사랑하다","사랑했어요":"사랑하다","고맙다":"고맙다","고마워요":"고맙다","고마웠어요":"고맙다","행복하다":"행복하다","행복해요":"행복하다","행복했어요":"행복하다","행복한":"행복하다","좋다":"좋다","좋아요":"좋다","좋았어요":"좋다","좋은":"좋다","좋은데":"좋다","좋겠고":"좋다","보고 싶다":"보고 싶다","기분":"기분","같이":"같이","다같이":"같이","노래":"노래","소리":"소리","응원":"응원","박수":"박수","준비":"준비","다시":"다시","오늘":"오늘","어제":"어제","지금":"지금","무대":"무대","다음":"다음","마지막":"마지막","시간":"시간","너무":"너무","너무너무":"너무","정말":"정말","많이":"많이","항상":"항상","함께":"함께","또":"또","일어나다":"일어나다","일어나요":"일어나다","일어났어요":"일어나다","일어나세요":"일어나다","사진":"사진","찍다":"찍다","찍어요":"찍다","찍었어요":"찍다","찍읍시다":"찍다","찍느라고":"찍다","가":"가","나":"나","한":"하나","저":"저","제":"저","가다":"가다","가요":"가다","갔어요":"가다","갈":"가다","가지":"가다","가고":"가다","가볼까요":"가다","먹다":"먹다","먹어요":"먹다","먹었어요":"먹다","먹고":"먹다","먹어":"먹다","먹을":"먹다","친구":"친구","학생":"학생","가수":"가수","밥":"밥","물":"물","공연장":"공연장","집":"집","학교":"학교","보다":"보다","봐요":"보다","봤어요":"보다","보고":"보다","보세요":"보다","보려고":"보다","볼":"보다","뭐":"뭐","어디":"어디","언제":"언제","안":"안","못":"못","만나다":"만나다","만나요":"만나다","만났어요":"만나다","만날":"만나다","만나고":"만나다","기대하다":"기대하다","기대해요":"기대하다","기대했어요":"기대하다","기대해":"기대하다","오다":"오다","와요":"오다","왔어요":"오다","와":"오다","오세요":"오다","오면":"오다","오더라도":"오다","오니까":"오다","바쁘다":"바쁘다","바빠요":"바쁘다","바빴어요":"바쁘다","바빠서":"바쁘다","바쁘지만":"바쁘다","내일":"내일","기다리다":"기다리다","기다려요":"기다리다","기다렸어요":"기다리다","기다려":"기다리다","기다리고":"기다리다","기다리세요":"기다리다","기다릴":"기다리다","노래하다":"노래하다","노래해요":"노래하다","노래했어요":"노래하다","노래하고":"노래하다","노래하면서":"노래하다","춤추다":"춤추다","춤춰요":"춤추다","춤췄어요":"춤추다","쉬다":"쉬다","쉬어요":"쉬다","쉬었어요":"쉬다","읽다":"읽다","읽어요":"읽다","읽었어요":"읽다","읽을":"읽다","읽고":"읽다","아침":"아침","저녁":"저녁","표":"표","한 장":"한 장","앉다":"앉다","앉아요":"앉다","앉았어요":"앉다","앉으세요":"앉다","잠깐":"잠깐","없다":"없다","없어요":"없다","없었어요":"없다","없으니까":"없다","빨리":"빨리","하나":"하나","둘":"둘","셋":"셋","세":"셋","일":"일","이":"이","삼":"삼","있다":"있다","있어요":"있다","있었어요":"있다","있으면":"있다","있고":"있다","있잖아요":"있다","작다":"작다","작아요":"작다","작았어요":"작다","작은":"작다","선생님":"선생님","할머니":"할머니","계시다":"계시다","계세요":"계시다","계셨어요":"계시다","끝나다":"끝나다","끝나요":"끝나다","끝났어요":"끝나다","끝나지":"끝나다","아직":"아직","듣다":"듣다","들어요":"듣다","들었어요":"듣다","들어":"듣다","들으면서":"듣다","비":"비","멀다":"멀다","멀어요":"멀다","멀었어요":"멀다","멀지만":"멀다","공부하다":"공부하다","공부해요":"공부하다","공부했어요":"공부하다","공부하고":"공부하다","더":"더","걷다":"걷다","걸어요":"걷다","걸었어요":"걷다","출발하다":"출발하다","출발해요":"출발하다","출발했어요":"출발하다","출발하기":"출발하다","도착하다":"도착하다","도착해요":"도착하다","도착했어요":"도착하다","도착한":"도착하다","줄":"줄","넓다":"넓다","넓어요":"넓다","넓었어요":"넓다","넓다고":"넓다","가깝다":"가깝다","가까워요":"가깝다","가까웠어요":"가깝다","가깝다고":"가깝다","놓치다":"놓치다","놓쳐요":"놓치다","놓쳤어요":"놓치다","찾다":"찾다","찾아요":"찾다","찾았어요":"찾다","찾느라고":"찾다","알다":"알다","알아요":"알다","알았어요":"알다","배우다":"배우다","배워요":"배우다","배웠어요":"배우다","배우게":"배우다","가사":"가사","멜로디":"멜로디","디자인":"디자인","취소하다":"취소하다","취소해요":"취소하다","취소했어요":"취소하다","계속되다":"계속되다","계속돼요":"계속되다","계속됐어요":"계속되다","계속됩니다":"계속되다","매진":"매진","돌아가다":"돌아가다","돌아가요":"돌아가다","돌아갔어요":"돌아가다","돌아갈":"돌아가다","관객":"관객","늘다":"늘다","늘어요":"늘다","늘었어요":"늘다","늘었다":"늘다","수요":"수요","횟수":"횟수","관심":"관심","증가하다":"증가하다","증가해요":"증가하다","증가했어요":"증가하다","싶다":"싶다","싶어요":"싶다","싶었어요":"싶다","싶어서":"싶다","부르다":"부르다","불러요":"부르다","불렀어요":"부르다","지르다":"지르다","질러요":"지르다","질렀어요":"지르다","응원하다":"응원하다","응원해요":"응원하다","응원했어요":"응원하다","응원해":"응원하다","응원해주셨으면":"응원하다","주다":"주다","줘요":"주다","줬어요":"주다","줘서":"주다","주세요":"주다","준비되다":"준비되다","준비돼요":"준비되다","준비됐어요":"준비되다","텐션":"텐션","것":"것","같다":"같다","같아요":"같다","같았어요":"같다","빠르다":"빠르다","빨라요":"빠르다","빨랐어요":"빠르다","마시다":"마시다","마셔요":"마시다","마셨어요":"마시다","낫다":"낫다","나아요":"낫다","나았어요":"낫다","글":"글","함께하다":"함께하다","함께해요":"함께하다","함께했어요":"함께하다","함께한":"함께하다","일하다":"일하다","일해요":"일하다","일했어요":"일하다","장":"장","여기":"여기","날":"날","크다":"크다","커요":"크다","컸어요":"크다","크게":"크다","팬":"팬","명":"명","삼만":"삼만","원":"원","삼월":"삼월","가방":"가방","않다":"않다","않아요":"않다","않았어요":"않다","음식":"음식","음악":"음악","춤":"춤","추다":"추다","춰요":"추다","췄어요":"추다","전":"전","후":"후","확인하다":"확인하다","확인해요":"확인하다","확인했어요":"확인하다","확인하세요":"확인하다","전화하다":"전화하다","전화해요":"전화하다","전화했어요":"전화하다","전화하세요":"전화하다","공연":"공연","사다":"사다","사요":"사다","샀어요":"사다","사려고":"사다","서다":"서다","서요":"서다","섰어요":"서다","하다":"하다","해요":"하다","했어요":"하다","했잖아요":"하다","역":"역","자리":"자리","첫":"첫","곡":"곡","좋아하다":"좋아하다","좋아해요":"좋아하다","좋아했어요":"좋아하다","좋아하게":"좋아하다","되다":"되다","돼요":"되다","됐어요":"되다","되겠죠":"되다","한국어":"한국어","아니다":"아니다","아니에요":"아니다","아니었어요":"아니다","아니라":"아니다","잘하다":"잘하다","잘해요":"잘하다","잘했어요":"잘하다","잘할":"잘하다","잘":"잘","늦다":"늦다","늦어요":"늦다","늦었어요":"늦다","늦더라도":"늦다","꼭":"꼭","매진되다":"매진되다","매진돼요":"매진되다","매진됐어요":"매진되다","매진돼서":"매진되다","작년":"작년","비하다":"비하다","비해요":"비하다","비했어요":"비하다","비해":"비하다","수":"수","백":"백","백오십":"백오십","늘어나다":"늘어나다","늘어나요":"늘어나다","늘어났어요":"늘어나다","늘어남에":"늘어나다","따르다":"따르다","따라요":"따르다","따랐어요":"따르다","따라":"따르다","지역":"지역","가격":"가격","다르다":"다르다","달라요":"다르다","달랐어요":"다르다","높아지다":"높아지다","높아져요":"높아지다","높아졌어요":"높아지다","높아졌다고":"높아지다","참여":"참여","중요하다":"중요하다","중요해요":"중요하다","중요했어요":"중요하다","중요하다고":"중요하다","기쁘다":"기쁘다","기뻐요":"기쁘다","기뻤어요":"기쁘다","기뻐서":"기쁘다","웃다":"웃다","웃어요":"웃다","웃었어요":"웃다","우산":"우산","가져가다":"가져가다","가져가요":"가져가다","가져갔어요":"가져가다","에스파":"에스파","컨디션":"컨디션","어떻다":"어떻다","어때요":"어떻다","어땠어요":"어떻다","이렇게":"이렇게","반갑다":"반갑다","반가워요":"반갑다","반가웠어요":"반갑다","반갑게":"반갑다","맞아주다":"맞아주다","맞아줘요":"맞아주다","맞아줬어요":"맞아주다","맞아주셔서":"맞아주다","감사하다":"감사하다","감사해요":"감사하다","감사했어요":"감사하다","감사합니다":"감사하다","감사하고":"감사하다","저희":"저희","투어":"투어","재밌다":"재밌다","재밌어요":"재밌다","재밌었어요":"재밌다","재밌고":"재밌다","재밌게":"재밌다","보내다":"보내다","보내요":"보내다","보냈어요":"보내다","보내봐요":"보내다","즐겁다":"즐겁다","즐거워요":"즐겁다","즐거웠어요":"즐겁다","즐거우셨나요":"즐겁다","무슨":"무슨","이제":"이제","파악하다":"파악하다","파악해요":"파악하다","파악했어요":"파악하다","파악하셨나요":"파악하다","고생하다":"고생하다","고생해요":"고생하다","고생했어요":"고생하다","고생하셨다는":"고생하다","말":"말","전하다":"전하다","전해요":"전하다","전했어요":"전하다","전하고":"전하다","번":"번","바로":"바로","다":"다","다들":"다","즐기다":"즐기다","즐겨요":"즐기다","즐겼어요":"즐기다","즐기려면":"즐기다","즐겨야":"즐기다","안전하다":"안전하다","안전해요":"안전하다","안전했어요":"안전하다","안전하게":"안전하다","요즘":"요즘","날씨":"날씨","조심하다":"조심하다","조심해요":"조심하다","조심했어요":"조심하다","조심하고":"조심하다","말다":"말다","마세요":"말다","말았어요":"말다","마시고":"말다","사실":"사실","힘들다":"힘들다","힘들어요":"힘들다","힘들었어요":"힘들다","힘들":"힘들다","때":"때","지치다":"지치다","지쳐요":"지치다","지쳤어요":"지치다","지칠":"지치다","뿐":"뿐","뿐만":"뿐","이다":"이다","이에요":"이다","이었어요":"이다","거":"거","옷":"옷","입다":"입다","입어요":"입다","입었어요":"입다","꽃":"꽃","피다":"피다","피어요":"피다","피었어요":"피다","밭":"밭","책":"책","서로":"서로","협력하다":"협력하다","협력해요":"협력하다","협력했어요":"협력하다","설날":"설날","축하하다":"축하하다","축하해요":"축하하다","축하했어요":"축하하다","서울역":"서울역","콧물":"콧물","나다":"나다","나요":"나다","났어요":"나다","의자":"의자","아래":"아래","쓰다":"쓰다","써요":"쓰다","썼어요":"쓰다","값":"값","받다":"받다","받아요":"받다","받았어요":"받다","받는":"받다","놓다":"놓다","놓아요":"놓다","놓았어요":"놓다","놓는":"놓다","싫다":"싫다","싫어요":"싫다","싫었어요":"싫다","많다":"많다","많아요":"많다","많았어요":"많다","굳히다":"굳히다","굳혀요":"굳히다","굳혔어요":"굳히다","밟다":"밟다","밟아요":"밟다","밟았어요":"밟다","밖":"밖","앞":"앞","밭 아래":"밭 아래","옷 안":"옷 안","닭":"닭","굳이":"굳이","국물":"국물","꽃망울":"꽃망울","심리":"심리","국립":"국립","협력":"협력","신라":"신라","연락":"연락","축하":"축하","입학":"입학","입장":"입장","갈 수":"갈 수","발전":"발전","솜이불":"솜이불","꽃잎":"꽃잎","냇가":"냇가","깻잎":"깻잎","희망":"희망","회의":"회의","옷이":"옷","밭이":"밭","값이":"값","입니다":"이다","나의":"나","좋습니다":"좋다","반갑습니다":"반갑다","꽃이":"꽃","밭에":"밭","기분이":"기분","어제보다":"어제","텐션이":"텐션","무대도":"무대","다음에":"다음","노래예요":"노래","시간이":"시간","저는":"저","밥을":"밥","오늘은":"오늘","친구가":"친구","친구예요":"친구","마이예요":"마이","노래를":"노래","물을":"물","공연장에":"공연장","집에서":"집","집에":"집","오늘이":"오늘","어디에":"어디","거예요":"거","친구를":"친구","글을":"글","오늘부터":"오늘","아침부터":"아침","저녁까지":"저녁","저도":"저","물만":"물","날이니까":"날","명이":"명","표는":"표","원이에요":"원","삼월이에요":"삼월","표가":"표","가방이에요":"가방","선생님이":"선생님","할머니가":"할머니","음식을":"음식","비가":"비","노래가":"노래","음악을":"음악","춤을":"춤","전에":"전","표를":"표","후에":"후","공연을":"공연","줄을":"줄","공연장이":"공연장","역이":"역","자리를":"자리","곡을":"곡","사진을":"사진","한국어를":"한국어","가사뿐만":"가사","멜로디도":"멜로디","춤도":"춤","공연은":"공연","수밖에":"수","작년에":"작년","관객이":"관객","수가":"수","명에서":"명","명으로":"명","수요가":"수요","횟수도":"횟수","지역에":"지역","가격이":"가격","관심이":"관심","참여가":"참여","옷을":"옷","책을":"책","마이입니다":"마이","설날에":"설날","서울역에서":"서울역","콧물이":"콧물","의자에":"의자","학교에서":"학교","공연장에서":"공연장","우산을":"우산","에스파입니다":"에스파","투어의":"투어","마지막이거든요":"마지막","여러분들":"여러분","저희랑":"저희","저희와":"저희","노래인지":"노래","말을":"말","저희가":"저희","공연이라고":"공연","우리가":"우리","무대를":"무대","날씨가":"날씨","사실은":"사실","때도":"때"},"notes":{"옷이":"옷 + 이 · 主语","밭이":"밭 + 이 · 主语","값이":"값 + 이 · 主语","입니다":"이다 → 이- + -ㅂ니다 → 입니다 → [임니다]","나의":"나 + 의 · 我的","좋습니다":"좋다 → 좋- + -습니다","반갑습니다":"반갑다 → 반갑- + -습니다","기분이":"기분 + 이 · 主语","어제보다":"어제 + 보다 · 比","텐션이":"텐션 + 이 · 主语","무대도":"무대 + 도 · 也","다음에":"다음 + 에 · 时间或地点","노래예요":"노래 + 예요 · 是……","시간이":"시간 + 이 · 主语","저는":"저 + 는 · 话题","밥을":"밥 + 을 · 宾语","오늘은":"오늘 + 은 · 话题","친구가":"친구 + 가 · 主语","친구예요":"친구 + 예요 · 是……","마이예요":"마이 + 예요 · 是……","노래를":"노래 + 를 · 宾语","물을":"물 + 을 · 宾语","공연장에":"공연장 + 에 · 时间或地点","집에서":"집 + 에서 · 在、从","집에":"집 + 에 · 时间或地点","오늘이":"오늘 + 이 · 主语","어디에":"어디 + 에 · 时间或地点","거예요":"거 + 예요 · 是……","친구를":"친구 + 를 · 宾语","글을":"글 + 을 · 宾语","오늘부터":"오늘 + 부터 · 从……起","아침부터":"아침 + 부터 · 从……起","저녁까지":"저녁 + 까지 · 直到","저도":"저 + 도 · 也","물만":"물 + 만 · 只","날이니까":"날 + 이니까 · 因为是……","명이":"명 + 이 · 主语","표는":"표 + 는 · 话题","원이에요":"원 + 이에요 · 是……","삼월이에요":"삼월 + 이에요 · 是……","표가":"표 + 가 · 主语","가방이에요":"가방 + 이에요 · 是……","선생님이":"선생님 + 이 · 主语","할머니가":"할머니 + 가 · 主语","음식을":"음식 + 을 · 宾语","비가":"비 + 가 · 主语","노래가":"노래 + 가 · 主语","음악을":"음악 + 을 · 宾语","춤을":"춤 + 을 · 宾语","전에":"전 + 에 · 时间或地点","표를":"표 + 를 · 宾语","후에":"후 + 에 · 时间或地点","공연을":"공연 + 을 · 宾语","줄을":"줄 + 을 · 宾语","공연장이":"공연장 + 이 · 主语","역이":"역 + 이 · 主语","자리를":"자리 + 를 · 宾语","곡을":"곡 + 을 · 宾语","사진을":"사진 + 을 · 宾语","한국어를":"한국어 + 를 · 宾语","가사뿐만":"가사 + 뿐만 · 不仅","멜로디도":"멜로디 + 도 · 也","춤도":"춤 + 도 · 也","공연은":"공연 + 은 · 话题","수밖에":"수 + 밖에 · 除……之外（后接否定）","작년에":"작년 + 에 · 时间或地点","관객이":"관객 + 이 · 主语","수가":"수 + 가 · 主语","명에서":"명 + 에서 · 在、从","명으로":"명 + 으로 · 向、到","수요가":"수요 + 가 · 主语","횟수도":"횟수 + 도 · 也","지역에":"지역 + 에 · 时间或地点","가격이":"가격 + 이 · 主语","관심이":"관심 + 이 · 主语","참여가":"참여 + 가 · 主语","옷을":"옷 + 을 · 宾语","책을":"책 + 을 · 宾语","마이입니다":"마이 + 입니다 · 是……（正式）","설날에":"설날 + 에 · 时间或地点","서울역에서":"서울역 + 에서 · 在、从","콧물이":"콧물 + 이 · 主语","의자에":"의자 + 에 · 时间或地点","학교에서":"학교 + 에서 · 在、从","공연장에서":"공연장 + 에서 · 在、从","우산을":"우산 + 을 · 宾语","에스파입니다":"에스파 + 입니다 · 是……（正式）","투어의":"투어 + 의 · 的","마지막이거든요":"마지막 + 이거든요 · 是……（补充说明）","여러분들":"여러분 + 들 · 复数","저희랑":"저희 + 랑 · 和","저희와":"저희 + 와 · 和","노래인지":"노래 + 인지 · 是否是、是什么","말을":"말 + 을 · 宾语","저희가":"저희 + 가 · 主语","공연이라고":"공연 + 이라고 · 引用“是……”","우리가":"우리 + 가 · 主语","무대를":"무대 + 를 · 宾语","날씨가":"날씨 + 가 · 主语","사실은":"사실 + 은 · 话题","때도":"때 + 도 · 也"},"surface":{"밖":["박","bak","外面"],"옷":["옫","ot","衣服"],"앞":["압","ap","前面"],"옷이":["오시","osi","衣服（主语）"],"꽃이":["꼬치","kkochi","花（主语）"],"한국어":["한구거","hangugeo","韩语"],"밭에":["바테","bate","到田里（表示目的地）"],"밭 아래":["바다래","badarae","田地下面"],"옷 안":["오단","odan","衣服里面"],"닭":["닥","dak","鸡"],"읽고":["일꼬","ilkko","读，然后……（읽다 + -고）"],"넓다":["널따","neoltta","宽敞"],"밟다":["밥따","baptta","踩"],"읽어요":["일거요","ilgeoyo","读"],"없어요":["업써요","eopsseoyo","没有"],"값이":["갑씨","gapssi","价格（主语）"],"굳이":["구지","guji","特意、非要"],"같이":["가치","gachi","一起"],"밭이":["바치","bachi","田地（主语）"],"굳히다":["구치다","guchida","使坚固"],"국물":["궁물","gungmul","汤汁"],"입니다":["임니다","imnida","是（正式）"],"받는":["반는","banneun","收、接（后接名词，如 받는 사람 收件人）"],"꽃망울":["꼰망울","kkonmangul","花苞"],"심리":["심니","simni","心理"],"국립":["궁닙","gungnip","国立"],"협력":["혐녁","hyeomnyeok","合作"],"신라":["실라","silla","新罗"],"설날":["설랄","seollal","春节"],"연락":["열락","yeollak","联系"],"좋다":["조타","jota","好"],"축하":["추카","chuka","祝贺"],"많다":["만타","manta","多"],"입학":["이팍","ipak","入学"],"좋아요":["조아요","joayo","好"],"많아요":["마나요","manayo","多"],"싫어요":["시러요","sireoyo","不喜欢"],"놓는":["논는","nonneun","放、搁（后接名词，如 놓는 곳 放东西的地方）"],"학교":["학꾜","hakgyo","学校"],"먹다":["먹따","meokda","吃"],"박수":["박쑤","baksu","掌声"],"입장":["입짱","ipjang","入场"],"앉다":["안따","anda","坐"],"갈 수":["갈쑤","gal su","接 있어요 表示“能去”，接 없어요 表示“不能去”"],"발전":["발쩐","baljeon","发展"],"솜이불":["솜니불","somnibul","棉被"],"꽃잎":["꼰닙","kkonnip","花瓣"],"서울역":["서울력","seoullyeok","首尔站"],"냇가":["내까","naekka","溪边"],"콧물":["콘물","konmul","鼻涕"],"깻잎":["깬닙","kkaennip","紫苏叶"],"의자":["의자","uija","椅子"],"희망":["히망","huimang","希望"],"회의":["회의·회이","hoeui","会议"],"나의":["나의·나에","naui","我的"],"감사합니다":["감사함니다","gamsahamnida","谢谢"],"좋습니다":["조씀니다","josseumnida","很好"],"반갑습니다":["반갑씀니다","bangapseumnida","很高兴见到你"]}};
function linkKorean(root){
 if(!root?.querySelectorAll)return;
 for(const p of root.querySelectorAll('.example .kr,.auto-live-example .kr,.builder-output h2,.lesson-card .card-top h2,.vocab-row strong,.end-name strong,.feedback,.panel .kr[lang=ko]')){
  if(p.querySelector('.lookup'))continue;
  const line=p.textContent;
  if(state.page==='system'&&state.unit===0&&!p.matches('.vocab-row strong,.end-name strong'))continue;
  const head=p.matches('.card-top h2,.vocab-row strong,.end-name strong');
  const parts=head?[line]:line.split(/([가-힣]+)/);
  const nodes=parts.map(part=>{
   const key=head&&wordData.cards[part]?part:wordData.index[part];
   const exercise=p.closest('.phon-question');
   if(!wordData.cards[key]&&!(exercise&&drillGloss.has(part)))return document.createTextNode(part);
   const b=document.createElement('button');b.type='button';b.className='lookup';b.lang='ko';b.textContent=part;b.dataset.lemma=key||part;
   b.setAttribute('aria-label',part+' · 查看词卡');return b;
  });
  p.replaceChildren(...nodes);
 }
}
const lexSounds=Object.fromEntries('고맙다:고맙따 행복하다:행보카다 보고_싶다:보고_십따 일어나다:이러나다 찍다:찍따 학생:학쌩 읽다:익따 없다:업따 있다:읻따 작다:작따 끝나다:끈나다 듣다:듣따 걷다:걷따 가깝다:가깝따 놓치다:노치다 찾다:찯따 횟수:회쑤 싶다:십따 것:걷 같다:갇따 낫다:낟따 않다:안타 음악:으막 확인하다:화긴하다 늦다:늗따 작년:장년 백오십:배고십 높아지다:노파지다 웃다:욷따 가져가다:가저가다 어떻다:어떠타 반갑다:반갑따 맞아주다:마자주다 저희:저히 재밌다:재믿따 즐겁다:즐겁따 파악하다:파아카다 입다:입따 꽃:꼳 밭:받 협력하다:혐녀카다 축하하다:추카하다 값:갑 받다:받따 놓다:노타 싫다:실타 못:몯 첫:첟 도착하다:도차카다'.split(' ').map(x=>x.replaceAll('_',' ').split(':')));
function lexType(key,word,head){
 if(head&&['가','나','한'].includes(word))return '音节';
 if(word==='이'&&!head||['무슨','첫'].includes(key)||['한','세'].includes(word))return '冠形词';
 if(key==='이다')return '叙述格助词';
 if(key==='안녕하세요')return '问候语';
 if(key==='보고 싶다')return '动词短语';
 if(key==='갈 수')return '语法片段';
 if(key.includes(' '))return '名词短语';
 if('고맙다 행복하다 좋다 바쁘다 없다 있다 작다 멀다 넓다 가깝다 같다 빠르다 낫다 크다 아니다 늦다 다르다 중요하다 기쁘다 어떻다 반갑다 재밌다 즐겁다 안전하다 힘들다 많다 싫다'.split(' ').includes(key))return '形容词';
 if(key==='싶다')return '辅助形容词';
 if(key==='않다')return '辅助用言';
 if(key.endsWith('다')&&key!=='다')return '动词';
 if('우리 저 저희 여러분 뭐 어디 여기 언제'.split(' ').includes(key)||word==='나의')return '代词';
 if('하나 둘 셋 일 이 삼 삼만 백 백오십'.split(' ').includes(key))return '数词';
 if('같이 다시 너무 정말 많이 항상 함께 또 안 못 빨리 아직 더 잘 꼭 이렇게 바로 다 서로 굳이'.split(' ').includes(key))return '副词';
 if('때 뿐 거 수 것'.split(' ').includes(key))return '依存名词';
 if('명 번 장 원'.split(' ').includes(key))return '量词';
 return '名词';
}
// Hanja labels describe only the Chinese-derived part of the selected sense.
const cardHanja=new Map(`안녕하세요 安寧 안녕하다
안녕하다 安寧
행복하다 幸福
기분 氣分
응원 應援
박수 拍手
준비 準備
지금 只今
무대 舞臺
시간 時間
정말 正 정
항상 恒常
사진 寫眞
친구 親舊
학생 學生
가수 歌手
공연장 公演場
학교 學校
기대하다 期待
내일 來日
표 票
잠깐 暫 잠
일 一
이 二
삼 三
선생님 先生 선생
공부하다 工夫
출발하다 出發
도착하다 到着
가사 歌詞
취소하다 取消
계속되다 繼續
매진 賣盡
관객 觀客
수요 需要
횟수 回數
관심 關心
증가하다 增加
응원하다 應援
준비되다 準備
장 張
명 名
삼만 三萬
삼월 三月
음식 飮食
음악 音樂
전 前
후 後
확인하다 確認
전화하다 電話
공연 公演
역 驛
곡 曲
한국어 韓國語
매진되다 賣盡
작년 昨年
비하다 比
백 百
백오십 百五十
지역 地域
가격 價格
참여 參與
중요하다 重要
우산 雨傘
감사하다 感謝
파악하다 把握
고생하다 苦生
전하다 傳
번 番
안전하다 安全
조심하다 操心
사실 事實
책 冊
협력하다 協力
축하하다 祝賀
서울역 驛 역
의자 椅子
심리 心理
국립 國立
협력 協力
신라 新羅
연락 連絡
축하 祝賀
입학 入學
입장 入場
발전 發展
희망 希望
회의 會議
산 山
강 江
강이 江 강
일_년 一年
앞문 門 문
정리 整理
독립 獨立
의견란 意見欄
생산량 生産量
맏형 兄 형
갈등 葛藤
일상 日常
물약 藥 약
담요 毯 담
식용유 食用油
목요일 木曜日
사례 事例
시계 時計`.split('\n').map(row=>{
 const [lemma,chars,part]=row.split(' ');return [lemma.replaceAll('_',' '),{chars,part}];
}));
const cardEnglish=new Map(Object.entries({
 디자인:'design',멜로디:'melody',팬:'fan',컨디션:'condition',텐션:'tension',투어:'tour'
}));
function originLine(label,value,lang,prefix=''){
 return '<div class="lex-origin"><span class="origin-tag">'+label+'</span>'+prefix+'<b lang="'+lang+'">'+value+'</b></div>';
}
function cardOrigin(key,word,head,line=''){
 if(key==='마이')return originLine('专名','MY','en');
 if(cardEnglish.has(key))return originLine('英源词',cardEnglish.get(key),'en');
 if(key==='이'&&!head)return '';
 const entry=key==='수'&&(word==='수가'||line.includes('관객 수'))?{chars:'數'}:key==='한 장'?{chars:'張',part:'장'}:cardHanja.get(key);
 if(!entry)return '';
 const part=entry.part||key.replace(/(하다|되다)$/,'');
 const prefix=key==='안녕하세요'?'原形 <b lang="ko">안녕하다</b> · ':part!==key?'<b lang="ko">'+part+'</b> · ':'';
 return originLine('汉源词',entry.chars,'ko',prefix?'<span>'+prefix+'</span>':'');
}
function cardView(key,word,line,head){
 const [rr,base,...forms]=wordData.cards[key];
 const pos=lexType(key,word,head);
 const surface=wordData.surface?.[word];
 const pronunciation=surface?.[0]||wordData.surface?.[key]?.[0]||lexSounds[key]||key;
 let meaning=word==='나의'?'我':base;
 if(!head&&word==='이')meaning='这、这个（放在名词前）';
 if(!head&&word==='다'&&line.includes('가 나 다'))meaning='다 音节';
 if(word==='수'&&line.includes('관객 수'))meaning='数量';
 else if(word==='수')meaning='可能、能力 · -(으)ㄹ 수 있다 表示能做某事';
 if(word==='수밖에')meaning='办法 · -(으)ㄹ 수밖에 없다 表示只能……';
 if(word==='보고'&&line.includes('싶'))meaning='看、见 · 보고 싶다 表示想见、想念';
 if(word==='거예요')meaning='接在 -(으)ㄹ 后表示将来或打算';
 if(word==='수가')meaning='数量';
 if(word==='입니다')meaning='是（正式礼貌体）';
 const special={한:'하나 → 한 · 用在量词前',세:'셋 → 세 · 用在量词前',제:'저의 → 제 · 我的',들으면서:'듣다 → 들으면서 · 一边听',가볼까요:'가다 + 보다 + ㄹ까요 · 要不要试着去？',싶었어요:'싶다 + 었어요 · 过去的愿望',불러요:'부르다 → 불러요 · 르 不规则变化',찍읍시다:'찍다 + 읍시다 · 提议一起拍',계세요:'계시다 → 계세요 · 尊敬说法'};
 const context={
 읽고:'읽다（读）+ -고 · 这里先看书，再休息。-고 连接动作，本身不表示过去或重复。',
 먹고:'먹다（吃）+ -고 · 这里先吃饭，再休息。',
 만나고:line.includes('싶')?'만나다 + -고 싶다 · 想见面':'만나다 + -고 · 先见面，再……',
 노래하고:line.includes('있')?'노래하다 + -고 있다 · 正在唱歌':line.includes('싶')?'노래하다 + -고 싶다 · 想唱歌':'노래하다 + -고 · 唱歌和跳舞并列',
 기다리고:'기다리다 + -고 있다 · 正在等待',
 가고:line.includes('싶')?'가다 + -고 싶다 · 想去':'',
 밭에:'밭 + 에 · 这里指去田里，에 标记目的地',
 갈:line.includes('갈 수')?'가다 → 갈 · 갈 수 있어요 能去，갈 수 없어요 不能去':'',
 거예요:'-(으)ㄹ 거예요 · 表示计划或推测'
 };
 const note=head&&key===word?'':context[word]||wordData.notes[word]||special[word]||(key!==word?key+' → '+word:'');
 const verb=key.endsWith('다')&&forms.length>=2;
 const noun='여러분 우리 마이 기분 노래 소리 응원 박수 준비 오늘 어제 지금 무대 다음 마지막 시간 사진 친구 학생 가수 밥 물 공연장 집 학교 내일 아침 저녁 표 선생님 할머니 비 줄 가사 멜로디 매진 관객 수요 횟수 관심 텐션 글 날 팬 원 가방 음식 음악 춤 공연 역 자리 곡 한국어 지역 가격 참여 우산 에스파 컨디션 투어 말 날씨 사실'.split(' ').includes(key);
 const batchim=(key.charCodeAt(key.length-1)-44032)%28;
 const rows=pos==='音节'?[]:verb?[[key==='말다'?'禁止':'礼貌体',forms[0]],['过去式',forms[1]]]:(noun||pos==='名词')?[[ '作话题',key+(batchim?'은':'는')],['作主语',key+(batchim?'이':'가')],['作宾语',key+(batchim?'을':'를')]]:forms.map(v=>['常用形式',v]);
 const sound=v=>recordedSpeech[v]?audio(v,'听 '+v):'';
 return `<form method="dialog"><button aria-label="关闭词卡">×</button></form><div class="lex-orb"><small>${pos}</small><b lang="ko">${key}</b></div><div class="lex-rr"><div><b lang="ko">${surface?word:key} [${pronunciation}]</b><small>${surface?.[1]||rr}</small></div>${sound(surface?word:key)}</div><h2>${meaning}</h2>${cardOrigin(key,word,head,line)}${note?'<p class="lex-note">'+note+'</p>':''}${rows.map(([label,value])=>'<div class="lex-row"><span>'+label+'</span><b lang="ko">'+value+'</b>'+sound(value)+'</div>').join('')}${!head?'<p class="lex-source" lang="ko"></p>':''}`;
}
document.addEventListener('click',event=>{
 const btn=event.target.closest('button.lookup');if(!btn)return;
 const line=btn.parentElement.textContent,key=btn.dataset.lemma;
 const head=btn.parentElement.matches('.card-top h2,.vocab-row strong,.end-name strong');
 const drill=soundTasks.get(btn.closest('.phon-question')?.dataset.drill);
 openLexCard(key,btn.textContent,line,head,drill);
});
function openLexCard(key,word,line,head,drill){
 const dialog=document.createElement('dialog');dialog.className='lex-card';dialog.setAttribute('aria-label',key+' 词卡');
 if(drill&&drillGloss.has(drill.word)){
  const entry=drillGloss.get(drill.word),reading=drill.answer.split('/')[0];
  dialog.innerHTML=`<form method="dialog"><button aria-label="关闭词卡">×</button></form><div class="lex-orb"><small>${entry.pos}</small><b lang="ko">${drill.word}</b></div><div class="lex-rr"><div><b lang="ko">[${drill.answer.replaceAll('/',' / ')}]</b><small>${readingSteps.roman(reading)}</small></div>${audio(drill.word)}</div><h2>${entry.meaning}</h2>${cardOrigin(drill.word,drill.word,true)}<p class="lex-note">${drill.why}</p>`;
 }else dialog.innerHTML=cardView(key,word,line,head);
 const src=dialog.querySelector('.lex-source');if(src)src.textContent=line;
 if(typeof bookButton==='function'){
  const id=lexBookmark(word,head,line);
  (dialog.querySelector('.lex-origin')||dialog.querySelector('h2')).insertAdjacentHTML('afterend',bookButton(id));
 }
 document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove());
 dialog.addEventListener('click',e=>{
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.showModal();
}
linkKorean(document);

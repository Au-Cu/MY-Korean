const words = [
['인사','안녕하세요','annyeonghaseyo','你好 / 大家好','여러분, 안녕하세요!','yeoreobun, annyeonghaseyo','大家好！'],
['人和称呼','여러분','yeoreobun','大家、各位','여러분, 보고 싶었어요.','yeoreobun, bogo sipeosseoyo','大家，我想你们了。'],
['人和称呼','우리','uri','我们；我们的','우리 같이 불러요.','uri gachi bulleoyo','我们一起唱吧。'],
['人和称呼','마이','mai','MY，aespa 的粉丝名','마이, 사랑해요!','mai, saranghaeyo','MY，我爱你们！'],
['情绪表达','사랑하다','saranghada','爱','정말 사랑해요.','jeongmal saranghaeyo','真的很爱你们。'],
['情绪表达','고맙다','gomapda','感谢','항상 고마워요.','hangsang gomawoyo','一直都很感谢你们。'],
['情绪表达','행복하다','haengbokhada','幸福、开心','오늘 너무 행복해요.','oneul neomu haengbokhaeyo','今天非常幸福。'],
['情绪表达','좋다','jota','好、喜欢','오늘 기분이 좋아요.','oneul gibuni joayo','今天心情很好。'],
['情绪表达','보고 싶다','bogo sipda','想念','많이 보고 싶었어요.','mani bogo sipeosseoyo','很想你们。'],
['情绪表达','기분','gibun','心情','지금 기분이 좋아요.','jigeum gibuni joayo','现在心情很好。'],
['现场互动','같이','gachi','一起','우리 같이 불러요.','uri gachi bulleoyo','我们一起唱吧。'],
['现场互动','노래','norae','歌','이 노래 알아요?','i norae arayo','知道这首歌吗？'],
['现场互动','소리','sori','声音','소리 질러요!','sori jilleoyo','尖叫吧！'],
['现场互动','응원','eungwon','应援、支持','응원해 줘서 고마워요.','eungwonhae jwoseo gomawoyo','谢谢你们为我们应援。'],
['现场互动','박수','baksu','掌声','박수 주세요!','baksu juseyo','请给我们掌声！'],
['现场互动','준비','junbi','准备','준비됐어요?','junbi dwaesseoyo','准备好了吗？'],
['现场互动','다시','dasi','再一次','다시 불러요.','dasi bulleoyo','再唱一次吧。'],
['舞台与时间','오늘','oneul','今天','오늘 와 줘서 고마워요.','oneul wa jwoseo gomawoyo','谢谢你们今天来。'],
['舞台与时间','어제','eoje','昨天','어제보다 텐션이 좋은 것 같아요.','eojeboda tensyeoni joeun geot gatayo','感觉今天的热情比昨天更高。','real'],
['舞台与时间','지금','jigeum','现在','지금 행복해요.','jigeum haengbokhaeyo','现在很幸福。'],
['舞台与时间','무대','mudae','舞台、表演','다음 무대도 기대해 주세요.','daeum mudaedo gidaehae juseyo','下一场表演也请期待。'],
['舞台与时间','다음','daeum','下一个、下次','다음에 또 만나요.','daeume tto mannayo','下次再见。'],
['舞台与时间','마지막','majimak','最后','마지막 노래예요.','majimak noraeyeyo','是最后一首歌了。'],
['舞台与时间','시간','sigan','时间','시간이 빨라요.','sigani ppallayo','时间过得真快。'],
['常用小词','너무','neomu','非常、太','너무 좋아요.','neomu joayo','太好了。'],
['常用小词','정말','jeongmal','真的','정말 고마워요.','jeongmal gomawoyo','真的很感谢。'],
['常用小词','많이','mani','很多、非常','많이 보고 싶었어요.','mani bogo sipeosseoyo','非常想念你们。'],
['常用小词','항상','hangsang','一直、总是','항상 고마워요.','hangsang gomawoyo','一直都很感谢你们。'],
['常用小词','함께','hamkke','一起','함께 노래해요.','hamkke noraehaeyo','一起唱歌吧。'],
['常用小词','또','tto','再、又','또 만나요!','tto mannayo','再见！'],
['现场互动','일어나다','ireonada','起立、站起来','일어나세요.','ireonaseyo','请站起来。','recap'],
['现场互动','사진','sajin','照片','사진 찍어요.','sajin jjigeoyo','拍照。'],
['现场互动','찍다','jjikda','拍摄、拍照','사진 찍어요.','sajin jjigeoyo','拍照。']
];
const grammar = [
['礼貌结尾','-아요 / -어요','-ayo / -eoyo','礼貌地说「……」','先去掉 다。词干末元音是 ㅏ 或 ㅗ 用 아요，如 좋아요。其他用 어요，如 먹어요。하다 用 해요。가 + 아요 缩成 가요。','좋아요.','joayo','很好 / 喜欢。'],
['说出心情','-고 싶어요','-go sipeoyo','想要做……','去掉 다 直接加 고 싶어요，无需判断收音。보다 → 보고 싶어요（想见、想念），먹다 → 먹고 싶어요（想吃）。','보고 싶어요.','bogo sipeoyo','想你们。'],
['回忆与过去','-았어요 / -었어요','-asseoyo / -eosseoyo','过去做了……','去掉 다 后，末元音 ㅏ、ㅗ 用 았어요，其他用 었어요，하다 用 했어요。가다 → 갔어요，싶다 → 싶었어요。','보고 싶었어요.','bogo sipeosseoyo','我想你们了。'],
['邀请一起','-아요 / -어요','-ayo / -eoyo','一起……吧','一起做某事可用 같이 加礼貌现在式。ㅏ、ㅗ 用 아요，其他用 어요，하다 用 해요。부르다 是 르 不规则，变成 불러요。','같이 불러요.','gachi bulleoyo','一起唱吧。'],
['礼貌请求','-아 / 어 주세요','-a / eo juseyo','请为我做……','末元音 ㅏ、ㅗ 接 아 주세요，其他接 어 주세요，하다 用 해 주세요。앉아 주세요 请坐，읽어 주세요 请读，기대해 주세요 请期待。','기대해 주세요.','gidaehae juseyo','请期待。'],
['表达感谢','-아 / 어 줘서 고마워요','-a / eo jwoseo gomawoyo','谢谢你为我……','先按末元音选 아（ㅏ、ㅗ）或 어（其他），하다 变 해，再接 줘서 고마워요。오 + 아 缩成 와，주 + 어서 缩成 줘서。','와 줘서 고마워요.','wa jwoseo gomawoyo','谢谢你们来。'],
['提出疑问','-아요? / -어요?','-ayo? / -eoyo?','……吗？','问句沿用礼貌式。去掉 다 后，ㅏ、ㅗ 用 아요，其他用 어요，하다 用 해요。알다 的元音是 ㅏ，所以是 알아요?','이 노래 알아요?','i norae arayo','知道这首歌吗？'],
['比较与感受','-보다 / -것 같아요','-boda / -geot gatayo','比…… / 感觉好像……','比较基准放在 보다 前。说好像怎样，形容词无收音加 ㄴ，普通收音加 은，ㄹ 收音换成 ㄴ，再接 것 같아요。如 좋은 것 같아요。正在做的动作通常用 는 것 같아요。','어제보다 텐션이 좋은 것 같아요.','eojeboda tensyeoni joeun geot gatayo','感觉今天的热情比昨天更高。','real']
];
const names={recordings:'现场原声',topik:'TOPIK 备考',home:'学习首页',words:'演唱会单词',grammar:'必听语法',practice:'听力练习',system:'系统课程',builder:'造句练习'};
const source='https://v.daum.net/v/20260808201047522';
const state={page:'home',category:'全部',search:'',quiz:0,answered:false,questions:[],mode:'concert',unit:null};
let learned;try{learned=JSON.parse(localStorage.getItem('my-korean-progress')||'[]');if(!Array.isArray(learned))learned=[]}catch(e){learned=[]}
const $=s=>document.querySelector(s); const content=$('#content');
function save(){try{localStorage.setItem('my-korean-progress',JSON.stringify(learned))}catch(e){toast('无法保存进度，请检查浏览器的存储设置。')}}
function toast(s){const el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),3200)}
let currentAudio;
function speak(text,slow=false){document.querySelectorAll('audio[data-auto-player]').forEach(player=>player.pause());if(currentAudio){currentAudio.pause();currentAudio=null}if('speechSynthesis'in window)speechSynthesis.cancel();const file=recordedSpeech[text];if(file){const player=new Audio(file);currentAudio=player;player.playbackRate=slow?.75:1;player.onerror=()=>toast('音频播放失败，请检查设备声音或网络。');const result=player.play();if(result&&result.catch)result.catch(()=>toast('音频播放失败，请检查设备声音或网络。'));return}if(!('speechSynthesis'in window)){toast('此设备暂不支持该内容的语音播放。');return}const voice=speechSynthesis.getVoices().find(v=>/^ko[-_]/i.test(v.lang));if(!voice){toast('没有找到韩语语音，请在设备或浏览器中安装韩语语音。');return}const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';u.voice=voice;u.rate=slow?.72:.9;u.onerror=()=>toast('语音播放失败，请检查设备声音设置。');speechSynthesis.speak(u)}
function audio(text,label='播放韩语发音'){return `<button class="sound" data-speak="${text}" aria-label="${label}" title="${label}">♫</button>`}
function sourceLine(real){if(real==='recap')return `<span>官方影像文字记录 · 成员未注明 · 合成发音</span><a href="https://stadium.seoul.go.kr/archives/7373" target="_blank" rel="noopener noreferrer">查看原始记录 ↗</a>`;return real?`<span>报道引述 · Winter · 合成发音</span><a href="${source}" target="_blank" rel="noopener noreferrer">查看报道出处 ↗</a>`:'<span>AI 编写 · 演唱会语境</span><span>合成发音</span>'}
function learnedId(type,i){return `${type}-${i}`}
function markButton(type,i){let id=learnedId(type,i);return `<button class="mark ${learned.includes(id)?'done':''}" data-mark="${id}">${learned.includes(id)?'✓ 已学过':'＋ 标记学过'}</button>`}
function heading(kicker,title,desc){return `<div class="page-title"><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${desc}</p></div>`}
function liveEntry(){
 const n=window.liveClipCount?.();
 return n?`<button class="live-entry" data-go="recordings">▶ 现场原声 · ${n} 段</button>`:'<a class="live-entry" href="https://au-cu.github.io/MY-Korean/" target="_blank" rel="noopener">在线听原声 ↗</a>';
}
function recordingsPage(){
 return `<button class="text-button" data-go="home">‹ 返回速成首页</button>${heading('LIVE','现场原声','先听现场，再用合成朗读核对发音。')}${autoExampleControls()}${renderAutoExamples('recordings')}`;
}
function home(){let total=words.length+grammar.length;let count=learned.filter(x=>/^(w|g)-\d+$/.test(x)).length;return `<section class="hero"><div class="hero-copy"><div class="eyebrow">A LITTLE CLOSER TO THE STAGE ✳</div><h1>下一次现场，<br><em>听懂每一份心意。</em></h1><p>从一句「好想你」开始，<br>把演唱会里的韩语慢慢听懂。</p><div class="live-actions"><button class="primary" data-go="words">开始学习　✦</button>${liveEntry()}</div></div><div class="hero-art" aria-hidden="true"><div class="orbit"></div><div class="orbit two"></div><div class="disc"></div><span class="spark s1">✳</span><span class="spark s2">✦</span><span class="spark s3">✧</span></div></section><div class="section-head"><div><h2>从这里开始</h2><p>为演唱会准备的韩语，一点一点来。</p></div><span class="eyebrow">YOUR LEARNING PATH</span></div><div class="path-grid"><div class="path-card" role="button" tabindex="0" data-go="words"><div class="path-icon lav">▧</div><span class="count">${words.length} 个单词</span><h3>演唱会单词</h3><p>先认识现场最常听到的词</p></div><div class="path-card" role="button" tabindex="0" data-go="grammar"><div class="path-icon pink">✦</div><span class="count">${grammar.length} 个句型</span><h3>必听语法</h3><p>把熟悉的单词连成一句话</p></div><div class="path-card" role="button" tabindex="0" data-go="practice"><div class="path-icon blue">♫</div><span class="count">随时练习</span><h3>听力练习</h3><p>闭上眼睛，试试能听懂多少</p></div></div><div class="section-head"><div><h2>今天也向舞台靠近一点</h2><p>你的专属学习记录</p></div></div><div class="home-grid"><div class="panel"><div class="panel-label">A PHRASE FOR YOU　✦</div><div class="featured"><div><h3>보고 싶었어요.</h3><div class="roman">bogo sipeosseoyo</div><div class="meaning">想你们了。</div></div>${audio('보고 싶었어요.','播放例句发音')}</div><div class="source-line">AI 编写 · 演唱会语境　 /　 合成发音</div></div><div class="panel"><div class="panel-label">YOUR PROGRESS</div><div class="progress-top"><strong>${count} <span>/ ${total}</span></strong><span>已标记学过</span></div><div class="progress-bar"><i style="width:${Math.min(100,count/total*100)}%"></i></div><div class="progress-copy">每学会一个词、一种句型，<br>就离听懂现场更近一步。</div></div></div>`}
function wordsPage(){let cats=['全部','人和称呼','情绪表达','现场互动','舞台与时间','常用小词','인사'];let shown=words.map((w,i)=>({w,i})).filter(({w})=>(state.category==='全部'||w[0]===state.category)&&w.join(' ').toLowerCase().includes(state.search.toLowerCase()));return `${heading('CONCERT VOCABULARY','演唱会单词','先听懂关键词，再把它们放进简单的句子里。')}<div class="note">♫ 是单词朗读。匹配到现场原声时，在下方播放器收听。</div>${autoExampleControls()}<div class="toolbar"><div class="tabs">${cats.map(c=>`<button class="tab ${state.category===c?'selected':''}" data-category="${c}">${c==='인사'?'问候':c}</button>`).join('')}</div><input class="search" type="search" placeholder="搜索韩语、中文或读音" aria-label="搜索单词" value="${state.search.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')}"></div><div class="cards">${shown.length?shown.map(({w,i})=>`<article class="lesson-card"><div class="card-top"><div><span class="tag">${w[0]==='인사'?'问候':w[0]}</span><h2>${w[1]}</h2><div class="roman">${w[2]}</div><div class="translation">${w[3]}</div></div>${audio(w[1],'播放单词发音')}</div>${renderAutoExamples('word',w[1])||`<div class="example"><div><p class="kr">${w[4]}</p><p class="roman">${w[5]}</p><p class="zh">${w[6]}</p></div>${audio(w[4],'播放例句发音')}</div><div class="card-foot">${sourceLine(w[7])}</div>`}<div>${markButton('w',i)}</div></article>`).join(''):'<div class="empty">没有找到相关单词，换个关键词试试。</div>'}</div>`}
function grammarPage(){return `${heading('KOREAN SENTENCE PATTERNS','必听语法','不用先背复杂规则，先从现场常听到的句尾开始。')}<div class="note">先听句尾，再结合前面的关键词理解整句话。有现场片段的例句会优先展示原声。</div>${autoExampleControls()}<div class="cards">${grammar.map((g,i)=>`<article class="lesson-card"><div class="card-top"><div><span class="tag">${g[0]}</span><h2>${g[1]}</h2><div class="roman">${g[2]}</div><div class="translation">${g[3]}</div></div></div>${concertRule(i,g[4])}${renderAutoExamples('grammar',i)||`<div class="example"><div><p class="kr">${g[5]}</p><p class="roman">${g[6]}</p><p class="zh">${g[7]}</p></div>${audio(g[5],'播放语法例句发音')}</div><div class="card-foot">${sourceLine(g[8])}</div>`}<div>${markButton('g',i)}</div></article>`).join('')}</div>`}
/* d3-array 3.2.4, src/shuffle.js (ISC), adapted for offline use.
Copyright 2010-2023 Mike Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.
*/
const shuffle = (() => {
function shuffler(random) {
  return function shuffle(array, i0 = 0, i1 = array.length) {
    let m = i1 - (i0 = +i0);
    while (m) {
      const i = random() * m-- | 0, t = array[m + i0];
      array[m + i0] = array[i + i0];
      array[i + i0] = t;
    }
    return array;
  };
}
  const shuffleInPlace = shuffler(Math.random);
  return a => shuffleInPlace([...a]);
})();
let practiceMode='word';
function practicePool(){
  if(practiceMode!=='live')return words;
  return (Array.isArray(window.autoConcertExamples)?window.autoConcertExamples:[]).filter(x=>
    x && typeof x.text==='string' && typeof x.roman==='string' && typeof x.zh==='string' && x.zh &&
    /^live-audio\/[a-f0-9]{64}\.wav$/.test(x.audio) && /^live-audio\/[a-f0-9]{64}\.mp3$/.test(x.standard_audio));
}
function practiceDetails(item){
  if(practiceMode==='live')return {text:item.text,roman:item.roman,meaning:item.zh};
  const match=practiceMode==='sentence'&&window.preferredClip?.(item[1]);
  if(match)return {text:match.text,roman:match.roman,meaning:match.zh,clip:match};
  const base=practiceMode==='sentence'?4:1;
  return {text:item[base],roman:item[base+1],meaning:item[base+2]};
}
function practiceEscape(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function resetQuiz(){
  const pool=practicePool();
  state.questions=shuffle(pool.map((_,i)=>i)).slice(0,5).map(i=>{
    const used=new Set([practiceDetails(pool[i]).meaning]), choices=[];
    for(const j of shuffle(pool.map((_,n)=>n).filter(n=>n!==i))){
      const value=practiceDetails(pool[j]).meaning;
      if(!used.has(value)){used.add(value);choices.push(j)}
      if(choices.length===3)break;
    }
    return {i,options:shuffle([i,...choices])};
  });
  state.quiz=0;state.answered=false;
}
function practicePage(){
  if(!state.questions.length)resetQuiz();
  const sentence=practiceMode==='sentence',live=practiceMode==='live',pool=practicePool();
  const liveEnabled=typeof window.autoLiveAudioEnabled==='function' && window.autoLiveAudioEnabled();
  const modes=`<div class="builder-controls practice-modes" aria-label="听力练习类型"><button data-practice-mode="word" class="${practiceMode==='word'?'selected':''}" aria-pressed="${practiceMode==='word'}">听单词</button><button data-practice-mode="sentence" class="${sentence?'selected':''}" aria-pressed="${sentence}">听整句</button><button data-practice-mode="live" class="${live?'selected':''}" aria-pressed="${live}">听现场</button></div>`;
  const intro=heading('LISTENING PRACTICE','听力练习',sentence||live?'听一听，选出整句的意思。':'听一听，选出单词的意思。');
  if(live && new Set(pool.map(x=>x.zh)).size<4)return `${intro}${modes}<div class="note">可用现场候选不足，暂时无法生成选择题。</div>`;
  if(state.quiz>=state.questions.length)return `${intro}${modes}<div class="quiz-box"><div class="quiz-prompt"><div class="path-icon lav" style="margin:0 auto">✦</div><h2>这一组练习完成了！</h2><p class="progress-copy">再听一次，熟悉的声音会越来越多。</p><button class="primary" data-reset>再练一组</button></div></div>`;
  const q=state.questions[state.quiz],item=pool[q.i],prompt=practiceDetails(item).text;
  const clip=live?item:practiceDetails(item).clip;
  const player=clip?`<div class="auto-audio-row practice-listening-audio">${liveEnabled?`<label>现场原声<audio data-auto-player data-live-audio controls preload="none" src="${clip.audio}"></audio></label>`:'<span class="small-note">现场音频已关闭</span>'}<label>合成对照<audio data-auto-player controls preload="none" src="${clip.standard_audio}"></audio></label></div>`:`${audio(prompt,'播放题目')} <button class="text-button" data-slow="${prompt}">慢速播放</button>`;
  const note=clip?'点击答题后的韩语单词查看词卡。':'听力使用预录制的韩语合成语音。如果没有声音，请检查设备音量。';
  return `${intro}<div class="note">${note}</div>${modes}${live?autoExampleControls():''}<div class="quiz-box"><div class="quiz-meta"><span>${live?'现场辨句':sentence?'听音辨句':'听音辨词'}</span><span>${state.quiz+1} / ${state.questions.length}</span></div><div class="progress-bar"><i style="width:${state.quiz/state.questions.length*100}%"></i></div><div class="quiz-prompt"><div class="eyebrow">LISTEN & CHOOSE</div><h2>你听到了什么？</h2>${player}</div><div class="quiz-options">${q.options.map(i=>`<button class="option" data-answer="${i}">${practiceEscape(practiceDetails(pool[i]).meaning)}</button>`).join('')}</div><div class="feedback" aria-live="polite"></div><div class="quiz-actions"><button class="text-button" data-reset>重新开始</button><button class="primary" data-next hidden>下一题</button></div></div>`;
}
function render(){content.innerHTML=state.page==='recordings'?recordingsPage():state.page==='topik'?examPage():state.page==='system'?systemPage():state.page==='builder'?builderPage():state.page==='home'?home():state.page==='words'?wordsPage():state.page==='grammar'?grammarPage():practicePage();if(typeof linkKorean==='function')linkKorean(content);window.mountReadings?.(content);document.body.dataset.mode=state.mode;document.querySelector('.mobile-brand').dataset.go=state.mode==='system'?'system':'home';document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===state.mode));document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===state.page));$('#breadcrumb').textContent=names[state.page];document.title=names[state.page]+' · MY 한국어'}
function go(page){state.page=page;state.unit=null;state.category='全部';state.search='';render();window.scrollTo(0,0)}
document.addEventListener('click',e=>{
  const el=e.target.closest('button,[data-go]');if(!el)return;
  if(el.dataset.go||el.dataset.page){go(el.dataset.go||el.dataset.page);return}
  if(el.dataset.practiceMode!==undefined){
    if(['word','sentence','live'].includes(el.dataset.practiceMode) && el.dataset.practiceMode!==practiceMode){practiceMode=el.dataset.practiceMode;resetQuiz();render()}
    return;
  }
  if(el.dataset.speak){speak(el.dataset.speak);return}
  if(el.dataset.slow){speak(el.dataset.slow,true);return}
  if(el.dataset.category){state.category=el.dataset.category;render();return}
  if(el.dataset.mark){const id=el.dataset.mark;learned=learned.includes(id)?learned.filter(x=>x!==id):[...learned,id];save();render();return}
  if(el.hasAttribute('data-reset')){resetQuiz();render();return}
  if(el.hasAttribute('data-next')){state.quiz++;state.answered=false;render();return}
  if(el.dataset.answer!==undefined&&!state.answered){
    state.answered=true;
    const q=state.questions[state.quiz],chosen=Number(el.dataset.answer),detail=practiceDetails(practicePool()[q.i]);
    document.querySelectorAll('.option').forEach(b=>{b.disabled=true;if(Number(b.dataset.answer)===q.i)b.classList.add('correct')});
    if(chosen!==q.i)el.classList.add('wrong');
    $('.feedback').textContent=(chosen===q.i?'答对了！':'再记一次：')+detail.text+'（'+detail.roman+'）· '+detail.meaning;if(typeof linkKorean==='function')linkKorean(content);
    if(practiceMode!=='word'&&window.feedbackReading)window.feedbackReading($('.feedback'),detail,chosen===q.i);
    $('[data-next]').hidden=false;
  }
});
document.addEventListener('input',e=>{if(e.target.matches('.search')){let pos=e.target.selectionStart;state.search=e.target.value;render();let input=$('.search');input.focus();try{input.setSelectionRange(pos,pos)}catch(_){}}});document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[role=button][data-go]')){e.preventDefault();go(e.target.dataset.go)}});




function concertRule(i,detail){
 const cards=[
  ['去掉 다，找最后的元音',...course[1].guide.rows],
  ['词干后直接接 고 싶어요',['想见 · 接 고 싶어요','보 + 고 싶어요 → 보고 싶어요'],['想吃 · 接 고 싶어요','먹 + 고 싶어요 → 먹고 싶어요'],['问对方 · 句尾升调','보고 싶어요?（想见吗？）']],
  ['说已经发生的事',['ㅏ、ㅗ · 接 았어요','가다 去掉 다，留下 가-。\n가 + 았어요 → 가았어요（仅展示拼接）\n两个 ㅏ 合并，保留 ㅆ，写 갔어요。'],['其他规则元音 · 接 었어요','먹 + 었어요 → 먹었어요'],['하다 类 · 用 했어요','하 + 였어요 → 하였어요\n하였어요 缩成 했어요。']],
  ['邀请对方一起做',['ㅏ、ㅗ · 接 아요','가 + 아요 → 가요。같이 가요（一起去吧）'],['其他规则元音 · 接 어요','먹 + 어요 → 먹어요。같이 먹어요（一起吃吧）'],['르 不规则 · 前一音节补 ㄹ，부 的 ㅜ 选 러','부르다 去掉 다，留下 부르-。\n부 加收音 ㄹ，变成 불。\n르 变成 러。불 + 러요 → 불러요。\n같이 불러요（一起唱吧）。']],
  ['请对方做一件事',['ㅏ、ㅗ · 接 아 주세요','앉 + 아 주세요 → 앉아 주세요'],['其他规则元音 · 接 어 주세요','읽 + 어 주세요 → 읽어 주세요'],course[9].guide.rows[3]],
  ['谢谢对方做了某件事',['ㅏ、ㅗ · 接 아','오 + 아 → 와。와 줘서 고마워요'],['其他规则元音 · 接 어','읽 + 어 → 읽어。읽어 줘서 고마워요'],['하다 类 · 用 해','응원하 + 여 → 응원해。응원해 줘서 고마워요']],
  ['礼貌式配合语调提问',['ㅏ、ㅗ · 接 아요','알 + 아요 → 알아요?（知道吗？）'],['其他规则元音 · 接 어요','먹 + 어요 → 먹어요?（吃吗？）'],['하다 类 · 用 해요','준비하 + 여요 → 준비해요?（做准备吗？）']],
  ['先找比较基准，再听判断',['比较基准 · 用 보다','어제 + 보다 → 어제보다（比昨天）'],['形容词、无收音 · 加 ㄴ','예쁘 + ㄴ → 예쁜。예쁜 것 같아요'],['形容词、普通收音 · 加 은','좋 + 은 → 좋은。좋은 것 같아요'],['形容词、ㄹ 收音 · 去 ㄹ 加 ㄴ','멀다 去掉 다，留下 멀-。\n去掉 ㄹ，留下 머-。\n머 + ㄴ → 먼。먼 것 같아요。'],['动作、无收音 · 用 는','노래하 + 는 → 노래하는。노래하는 것 같아요。'],['动作、普通收音 · 用 는','먹 + 는 → 먹는。먹는 것 같아요。'],['动作、ㄹ 收音 · 去 ㄹ 加 는','살다 去掉 다，留下 살-。\n去掉 ㄹ，留下 사-。\n사 + 는 → 사는。사는 것 같아요。']]
 ];
 const [title,...rows]=cards[i];
 const leads={
  0:course[1].guide.leads,
  2:{0:'以 가다（去）为例',2:'以 하다（做）为例'},
  3:{2:'以 부르다（唱）为例'},
  4:{2:course[9].guide.leads[3]},
  7:{3:"以 멀다（远）为例",6:"以 살다（住）为例"}
 }[i];
 return rulePanel({title,rows,leads},[detail]);
}
function rulePanel(guide,details=[],i=-1){
 const {title,rows,note}=guide;
 const lines=details.filter(Boolean).flatMap(t=>t.match(/[^。；]+[。；]?/g)||[]).filter(t=>t.trim());
 const label=i===0?'音节拆解':i>=42?'读音对照':i>=0?'用法对照':'句型拆解';
 const ruleExample=(text,j)=>{
  if(text.includes('\n'))return '<div class="rule-lead">'+(guide.leads?.[j]||'例如')+'</div><ol class="derive">'+text.split('\n').map(x=>'<li>'+mark(x)+'</li>').join('')+'</ol>';
  return text.split(/(?<=。)|，(?=[가-힣]+ (?:\+|→))/).filter(Boolean).map((x,k)=>'<span class="rule-example">'+(k===0&&i!==42?'<span class="example-cue">例如</span>':'')+mark(x)+'</span>').join('');
 };
 const mark=t=>t.replace(/\[[가-힣ㄱ-ㅎː /]+\]/g,x=>'<b class="rule-reading" lang="ko">'+x+'</b>');
 const blocks=(guide.groups||[[0,'']]).map(([first,name],index)=>{
  const last=guide.groups?.[index+1]?.[0]??rows.length;
  return (name?'<h3 class="rule-group-title">'+name+'</h3>':'')+` <dl class="rule-grid ${i===42?'final-sounds':''}">${rows.slice(first,last).map(([when,how],offset)=>{const j=first+offset;return `<div class="rule-pair"><dt>${mark(when)}</dt><dd>${ruleExample(how,j)}${i>=0&&typeof bookButton==='function'?bookButton('r-'+i+'-'+(guide.keys?.[j]??j)):''}</dd></div>`}).join('')}</dl>`;
 }).join('');
 return `<section class="rule-sheet"><div class="panel-label">${label}</div><h2>${title}</h2>
 ${blocks}
 ${i===3?'<button class="text-button past-link" data-unit="6">“曾经是”和“曾经不是”见第 24 课</button>':''}
 ${note?'<aside>'+mark(note)+'</aside>':''}
 ${lines.length?'<details><summary>' + (i===0?'更多拼读示例':'更多例子和用法') + '</summary><ul>'+lines.map(t=>'<li>'+mark(t)+'</li>').join('')+'</ul></details>':''}</section>`
}

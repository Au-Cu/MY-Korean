// One block per sound lesson. Each row stores spelling, accepted readings, distractor and explanation.
const soundPractice = `
#42
:收成 ㄱ 或 ㅂ
국 국 굳 ㄱ 堵住气流就停。
밖 박 밥 ㄲ 在音节末归为 ㄱ。
부엌 부억 부업 ㅋ 收成 ㄱ，不再送气。
밥 밥 박 ㅂ 在双唇闭合时停住。
앞 압 앋 ㅍ 收成 ㅂ。
:七种写法收成 ㄷ
곧 곧 곡 ㄷ 保持舌尖抵住上齿龈。
옷 옫 옵 ㅅ 在停顿前读 ㄷ。
있다 읻따 익따 ㅆ 收成 ㄷ，后面的 ㄷ 紧读。
낮 낟 납 ㅈ 在停顿前收成 ㄷ。
꽃 꼳 꼭 ㅊ 在停顿前收成 ㄷ。
밭 받 박 ㅌ 在停顿前收成 ㄷ。
히읗 히읃 히응 字母名末尾的 ㅎ 收成 ㄷ。
:保留原收音
산 산 상 ㄴ 舌尖抵住上齿龈，气流从鼻腔出来。
달 달 단 ㄹ 保留，气流从舌头两侧通过。
밤 밤 방 ㅁ 闭唇，鼻腔出气。
강 강 간 ㅇ 舌后部抬起，鼻腔出气。
#43
:移到元音前
옷이 오시 오디 ㅅ 直接移到 이 前，不先变 ㄷ。
꽃이 꼬치 꼬지 ㅊ 连到 이，仍然是 ㅊ。
밥을 바블 바플 ㅂ 连到 을 的元音 ㅡ 前。
집에 지베 지페 ㅂ 连到 에 前，不送气。
:不能直接搬过去
강이 강이 가니 收音 ㅇ 保留，不能改成 ㄴ。
좋아요 조아요 조하요 元音词尾前 ㅎ 脱落。
굳이 구지 구디 ㄷ 遇后缀 이，口盖音化为 ㅈ。
밭이 바치 바티 ㅌ 遇助词 이，口盖音化为 ㅊ。
밭_아래 바다래 바타래 아래 是独立词，连读时 ㅌ 先变 ㄷ。
읽어요 일거요 이거요 ㄺ 前留 ㄹ，后移 ㄱ。
많아요 마나요 만하요 ㄶ 去 ㅎ，ㄴ 连到 아。
싫어요 시러요 실허요 ㅀ 去 ㅎ，ㄹ 连到 어。
#44
:同一个 밭，听后面
밭 받 밥 在这里停顿，ㅌ 收成 ㄷ。
밭에 바테 바데 에 是助词，直接连读 ㅌ。
밭이 바치 바티 助词 이 触发口盖音化。
밭_아래 바다래 바타래 一口气读，ㅌ 先归 ㄷ，再移到 아 前。
:助词还是独立词
옷이 오시 오디 助词前保留 ㅅ。
옷_안 오단 오산 안 是独立名词，连读时 ㅅ 先归 ㄷ。
꽃을 꼬츨 꼬들 助词前直接连读 ㅊ。
꽃_아래 꼬다래 꼬차래 아래 是独立名词，连读时 ㅊ 先归 ㄷ。
#45
:通常留前音 · 六种
넋 넉 넏 ㄳ 留 ㄱ，ㅅ 不单独读。
앉다 안따 앋따 ㄵ 留 ㄴ，词尾 ㄷ 紧读。
넓다 널따 넙따 ㄼ 在这里留 ㄹ，ㄷ 紧读。
외곬 외골 외곧 ㄽ 留 ㄹ，ㅅ 不单独读。
핥다 할따 핟따 ㄾ 留 ㄹ，词尾 ㄷ 紧读。
값 갑 갇 ㅄ 留 ㅂ，ㅅ 不单独读。
:通常留后音 · 三种
닭 닥 달 ㄺ 在停顿前留 ㄱ。
삶 삼 살 ㄻ 留 ㅁ。
읊다 읍따 을따 ㄿ 留 ㅍ，收成 ㅂ，ㄷ 紧读。
:ㄼ 和 ㄺ 的例外
밟다 밥따 발따 밟- 遇辅音留 ㅂ，区别于 넓다。
밟고 밥꼬 발꼬 밟- 留 ㅂ，ㄱ 紧读。
넓적하다 넙쩌카다 널쩌카다 这个合成词中 ㄼ 留 ㅂ，ㅈ 紧读，ㄱ 和 ㅎ 合成 ㅋ。
읽다 익따 일따 ㄺ 遇 ㄷ 留 ㄱ，后音变紧。
읽고 일꼬 익꼬 词干 ㄺ 遇 ㄱ 改留 ㄹ，后音变紧。
맑게 말께 막께 词干 ㄺ 遇 ㄱ 留 ㄹ，ㄱ 变 ㄲ。
:ㄶ、ㅀ 后接 ㄱ、ㄷ、ㅈ
많고 만코 만꼬 留 ㄴ，ㅎ 和 ㄱ 合成 ㅋ。
많다 만타 만따 留 ㄴ，ㅎ 和 ㄷ 合成 ㅌ。
많지 만치 만찌 留 ㄴ，ㅎ 和 ㅈ 合成 ㅊ。
싫고 실코 실꼬 留 ㄹ，ㅎ 和 ㄱ 合成 ㅋ。
싫다 실타 실따 留 ㄹ，ㅎ 和 ㄷ 合成 ㅌ。
싫지 실치 실찌 留 ㄹ，ㅎ 和 ㅈ 合成 ㅊ。
:ㄶ、ㅀ 后接 ㄴ、元音或 ㅅ
않는 안는 알른 去 ㅎ，前后的 ㄴ 都保留。
싫네 실레 실네 去 ㅎ 后 ㄹ + ㄴ 发生流音化。
많아요 마나요 만하요 去 ㅎ，ㄴ 移到 아。
싫어요 시러요 실허요 去 ㅎ，ㄹ 移到 어。
많습니다 만씀니다 만슴니다 留 ㄴ，ㅅ 紧读，ㅂ 遇 ㄴ 变 ㅁ。
싫습니다 실씀니다 실슴니다 留 ㄹ，ㅅ 紧读，ㅂ 遇 ㄴ 变 ㅁ。
#46
:前留后移
앉아요 안자요 아나요 ㄵ 留 ㄴ，ㅈ 连到 아。
읽어요 일거요 이거요 ㄺ 留 ㄹ，ㄱ 连到 어。
삶이 살미 사미 ㄻ 留 ㄹ，ㅁ 连到 이。
넓어 널버 너러 ㄼ 留 ㄹ，ㅂ 连到 어。
핥아 할타 하라 ㄾ 留 ㄹ，ㅌ 连到 아。
읊어 을퍼 으버 ㄿ 留 ㄹ，ㅍ 连到 어，保留送气。
:后一个是 ㅅ
넋이 넉씨 너기 ㄳ 留 ㄱ，移出的 ㅅ 紧读。
곬이 골씨 고리 ㄽ 留 ㄹ，移出的 ㅅ 紧读。
값이 갑씨 가비 ㅄ 留 ㅂ，移出的 ㅅ 紧读。
:脱落与口盖音化
많아요 마나요 만하요 ㄶ 去 ㅎ，再连读 ㄴ。
싫어요 시러요 실허요 ㅀ 去 ㅎ，再连读 ㄹ。
핥이다 할치다 할티다 ㄾ 留 ㄹ，ㅌ 遇后缀 이 变 ㅊ。
#47
:看 이 和 히
굳이 구지 구디 后缀 이 使 ㄷ 变 ㅈ。
같이 가치 가티 后缀 이 使 ㅌ 变 ㅊ。
밭이 바치 바티 助词 이 使 ㅌ 变 ㅊ。
굳히다 구치다 구티다 ㄷ + ㅎ → ㅌ，再遇 이 变 ㅊ。
닫히다 다치다 다티다 ㄷ 和 히 结合，先送气再口盖音化。
:对照
어디 어디 어지 原本就写 디，没有跨越词干和后缀的边界。
밭에 바테 바체 后面是 에，直接连音。
#48
:ㄱ、ㄷ、ㅂ 遇 ㄴ 或 ㅁ
국물 궁물 군물 ㄱ 遇 ㅁ 变 ㅇ。
먹는 멍는 먼는 ㄱ 遇 ㄴ 变 ㅇ。
받는 반는 방는 ㄷ 遇 ㄴ 变 ㄴ。
꽃망울 꼰망울 꽁망울 ㅊ 先归 ㄷ，再遇 ㅁ 变 ㄴ。
입니다 임니다 입니다 ㅂ 遇 ㄴ 变 ㅁ。
밥만 밤만 방만 ㅂ 遇 ㅁ 变 ㅁ。
:先处理收音
앞문 암문 안문 ㅍ 归 ㅂ，再遇 ㅁ 变 ㅁ。
읽는 잉는 일는 ㄺ 留 ㄱ，再遇 ㄴ 变 ㅇ。
있는 인는 잉는 ㅆ 归 ㄷ，遇 ㄴ 变 ㄴ。
#49
:先看 ㄹ 前面
심리 심니 심리 ㅁ 后的 ㄹ 读 ㄴ。
정리 정니 정리 ㅇ 后的 ㄹ 读 ㄴ。
국립 궁닙 국닙 ㄹ 先变 ㄴ，ㄱ 随后鼻音化为 ㅇ。
협력 혐녁 협녁 ㄹ 先变 ㄴ，ㅂ 随后鼻音化为 ㅁ。
독립 동닙 독닙 ㄹ → ㄴ，再把 ㄱ 变成 ㅇ。
#50
:两个方向
신라 실라 신나 ㄴ + ㄹ → ㄹ + ㄹ。
연락 열락 연낙 ㄴ 受后面 ㄹ 影响变成 ㄹ。
설날 설랄 설날 ㄹ + ㄴ → ㄹ + ㄹ。
일_년 일련 일년 ㄹ 后的 ㄴ 读 ㄹ。
:保留 ㄴ 的例外
의견란 의견난 의결란 의견 + 란 在词根边界读两个 ㄴ。
생산량 생산냥 생살량 생산 + 량 中 ㄹ 变 ㄴ。
#51
:ㅎ 在前
좋고 조코 조꼬 ㅎ + ㄱ → ㅋ。
좋다 조타 조따 ㅎ + ㄷ → ㅌ。
좋지 조치 조찌 ㅎ + ㅈ → ㅊ。
:ㅎ 在后
축하 추카 추가 ㄱ + ㅎ → ㅋ。
맏형 마텽 마덩 ㄷ + ㅎ → ㅌ。
입학 이팍 이박 ㅂ + ㅎ → ㅍ。
맞히다 마치다 마지다 ㅈ + ㅎ → ㅊ。
:双收音
많다 만타 만따 ㄶ 的 ㄴ 保留，ㅎ + ㄷ → ㅌ。
싫다 실타 실따 ㅀ 的 ㄹ 保留，ㅎ + ㄷ → ㅌ。
#52
:ㅎ 遇元音
좋아요 조아요 조하요 ㅎ 在元音词尾前脱落。
많아요 마나요 만하요 ㅎ 脱落后 ㄴ 连音。
싫어요 시러요 실허요 ㅎ 脱落后 ㄹ 连音。
:ㅎ 遇辅音
놓는 논는 농는 ㅎ 在 ㄴ 前鼻音化为 ㄴ。
좋습니다 조씀니다 조슴니다 ㅎ 使 ㅅ 紧读，ㅂ 遇 ㄴ 变 ㅁ。
좋고 조코 조꼬 ㅎ + ㄱ → ㅋ。
좋다 조타 조따 ㅎ + ㄷ → ㅌ。
좋지 조치 조찌 ㅎ + ㅈ → ㅊ。
#53
:五个松音变紧
학교 학꾜 학교 ㄱ 后 ㄱ → ㄲ。
먹다 먹따 먹다 ㄱ 后 ㄷ → ㄸ。
국밥 국빱 국밥 ㄱ 后 ㅂ → ㅃ。
박수 박쑤 박수 ㄱ 后 ㅅ → ㅆ。
입장 입짱 입장 ㅂ 后 ㅈ → ㅉ。
:换一个收音
옷감 옫깜 옫감 ㅅ 归 ㄷ，后面的 ㄱ 紧读。
앞집 압찝 압집 ㅍ 归 ㅂ，后面的 ㅈ 紧读。
#54
:词干和词尾
안고 안꼬 안고 안다（抱）接 -고，ㄴ 后词尾 ㄱ 紧读。
앉지 안찌 안지 ㄵ 留 ㄴ，词尾 ㅈ 紧读。
감습니다 감씀니다 감슴니다 감다（闭眼）接 -습니다，ㅅ 紧读，ㅂ 鼻音化。
신다 신따 신다 신다（穿鞋）中，ㄴ 后词尾 ㄷ 紧读。
감다 감따 감다 这里指闭眼，词干 ㅁ 后词尾 ㄷ 紧读。
앉다 안따 안다 ㄵ 留 ㄴ，ㄷ 紧读。
젊다 점따 점다 ㄻ 留 ㅁ，ㄷ 紧读。
넓다 널따 널다 ㄼ 留 ㄹ，ㄷ 紧读。
핥다 할따 할다 ㄾ 留 ㄹ，ㄷ 紧读。
:定语形 ㄹ 后
갈_곳 갈꼳 갈곧 ㄹ 后 ㄱ 紧读，ㅅ 在末尾归 ㄷ。
갈_데 갈떼 갈데 ㄹ 后 ㄷ → ㄸ。
할_바 할빠 할바 ㄹ 后 ㅂ → ㅃ。
갈_수 갈쑤 갈수 ㄹ 后 ㅅ → ㅆ。
갈_집 갈찝 갈집 ㄹ 后 ㅈ → ㅉ。
:汉字词
갈등 갈뜽 갈등 汉字词 ㄹ 后的 ㄷ 紧读。
일상 일쌍 일상 “日常”里，ㄹ 后 ㅅ 紧读。
발전 발쩐 발전 汉字词 ㄹ 后的 ㅈ 紧读。
#55
:复合词加 ㄴ
솜이불 솜니불 소미불 솜 + 이불 在 이 前加 ㄴ。
꽃잎 꼰닙 꼬칩 加 ㄴ 后，前面的 ㅊ 归 ㄷ 再变 ㄴ。
물약 물략 무략 물 + 약 在 야 前加 ㄴ，ㄹ + ㄴ 再变 ㄹ + ㄹ。
서울역 서울력 서우력 加 ㄴ 后，ㄹ + ㄴ 变 ㄹ + ㄹ。
한여름 한녀름 하녀름 한 + 여름 在 여 前加 ㄴ。
담요 담뇨 다묘 담 + 요 在 요 前加 ㄴ。
식용유 시굥뉴 시굥유 식용 + 유 在 유 前加 ㄴ，前面 ㄱ 连音。
:不加 ㄴ
목요일 모교일 몽뇨일 这里直接连音，不添 ㄴ。
옷이 오시 온니 普通助词 이 直接连读 ㅅ。
#56
:看间音 ㅅ 后面接什么音
냇가 내까/낻까 내가 ㄱ 紧读，两种读法都可以。
콧물 콘물 코물 ㅅ 遇 ㅁ 读 ㄴ。
뱃놀이 밴노리 배노리 ㅅ 遇 ㄴ 读 ㄴ，ㄹ 连到 이。
깻잎 깬닙 깨십 在 이 前读出两个 ㄴ，末尾 ㅍ 归 ㅂ。
옷이 오시 온니 这里是普通收音 ㅅ 加助词，直接连音。
#57
:의 和 ㅢ
의자 의자 이자 词首 의 保留 ㅢ。
희망 히망 희망 辅音声母 ㅎ 后的 ㅢ 读 ㅣ。
회의 회의/회이 회에 非首音节 의 可读 이，这里不是所属助词。
나의 나의/나에 나이 所属助词 의 也可读 에。
:ㅖ
예 예 에 예 保留 ㅖ。
사례 사례 사레 례 保留 ㅖ。
시계 시계/시게 시개 계 中的 ㅖ 也可读 ㅔ。
#58
:找出音变顺序
감사합니다 감사함니다 감사합니따 ㅂ 遇 ㄴ 变 ㅁ，最后的 다 不变紧。
좋습니다 조씀니다 조슴니다 ㅎ 使 ㅅ 紧读，ㅂ 再变 ㅁ。
반갑습니다 반갑씀니다 반갑슴니다 ㅂ 后 ㅅ 紧读，后一个 ㅂ 再变 ㅁ。
협력해요 혐녀캐요 협녀캐요 ㄹ → ㄴ，ㅂ → ㅁ，ㄱ + ㅎ → ㅋ。
끝났어요 끈나써요 끋나써요 ㅌ 归 ㄷ，遇 ㄴ 变 ㄴ，ㅆ 连到 어。
서울역에서 서울려게서 서울녀게서 添 ㄴ 后流音化，ㄱ 再连到 에。
`;
const soundGroups=new Map(),soundTasks=new Map();
{
 let unit,group;
 for(const line of soundPractice.trim().split(/\r?\n/)){
  if(line.startsWith('#')){unit=Number(line.slice(1));soundGroups.set(unit,[]);continue}
  if(line.startsWith(':')){group={name:line.slice(1),items:[]};soundGroups.get(unit).push(group);continue}
  const [token,answer,wrong,...why]=line.split(' ');
  const id='p-'+unit+'-'+token;
  const item={id,word:token.replaceAll('_',' '),answer,wrong,why:why.join(' ')};
  if(soundTasks.has(id)||!item.why||answer.split('/').includes(wrong))throw Error(id);
  soundTasks.set(id,item);group.items.push(item);
 }
}
function drillLab(i){
 const groups=soundGroups.get(i);
 if(!groups)return '';
 return `<section class="phon-drills"><div class="drill-title"><h2>选出正确读音</h2><span data-drill-count></span></div>
 <p>按自然连读选择。选完听发音、看原因。</p>
 ${groups.map((g,k)=>`<details ${k===0?'open':''}><summary>${g.name} <small>${g.items.length} 题</small></summary>
 ${g.items.map(({id,word,answer,wrong,why})=>{
  const opts=[answer,wrong];if(Math.random()<.5)opts.reverse();
  return `<div class="phon-question" data-drill="${id}"><div class="end-name"><strong lang="ko">${word}</strong>${typeof bookButton==='function'?bookButton(id):''}</div>
  <div class="phon-options">${opts.map(o=>`<button lang="ko" data-reading-choice="${o}">[${o.replaceAll('/',' / ')}]</button>`).join('')}</div>
  <div class="phon-answer" hidden><div><b role="status"></b>${audio(word,'听 '+word+' 的示范读音')}</div><section>${why.includes('，')&&why.split('→').length>2?trainingSteps(why.split('，')):why}</section></div></div>`
 }).join('')}</details>`).join('')}
 <button class="text-button" data-drill-reset>重新练习</button></section>`;
}
document.addEventListener('click',e=>{
 const choice=e.target.closest('[data-reading-choice]'),reset=e.target.closest('[data-drill-reset]');
 if(!choice&&!reset)return;
 const lab=e.target.closest('.phon-drills');
 if(reset){
  for(const q of lab.querySelectorAll('.phon-question')){
   q.querySelector('.phon-answer').hidden=true;
   q.querySelectorAll('[data-reading-choice]').forEach(b=>b.removeAttribute('data-grade'));
   delete q.dataset.done;
   const opts=q.querySelector('.phon-options');if(Math.random()<.5)opts.append(opts.firstElementChild);
  }
  lab.scrollIntoView({block:'start'});
 }else{
  const q=choice.closest('.phon-question'),task=soundTasks.get(q.dataset.drill);
  const ok=choice.dataset.readingChoice===task.answer;
  q.dataset.done=ok?'yes':'no';
  for(const b of q.querySelectorAll('[data-reading-choice]'))b.dataset.grade=b.dataset.readingChoice===task.answer?'yes':b===choice?'no':'';
  q.querySelector('.phon-answer').hidden=false;
  q.querySelector('[role=status]').textContent=(ok?'答对了':'再试试')+' · ['+task.answer.replaceAll('/',' / ')+']';
 }
 lab.querySelector('[data-drill-count]').textContent='答对 '+lab.querySelectorAll('[data-done=yes]').length+' / '+lab.querySelectorAll('.phon-question').length;
});
// Supplement dictionary entries for forms introduced only in pronunciation exercises.
const drillGloss=new Map();
for(const [pos,items] of Object.entries({
 '名词':'국:汤 부엌:厨房 낮:白天 히읗:字母ㅎ的名称 산:山 달:月亮 밤:夜晚 강:江河 넋:魂魄 외곬:单一方向 삶:生活、人生 앞문:前门 정리:整理 독립:独立 의견란:意见栏 생산량:产量 맏형:大哥 국밥:汤饭 옷감:衣料 앞집:前面的房子 갈등:矛盾 일상:日常生活 물약:药水 한여름:盛夏 담요:毯子 식용유:食用油 목요일:星期四 뱃놀이:泛舟 사례:事例 시계:钟表',
 '名词短语':'꽃_아래:花的下方 일_년:一年 갈_곳:要去的地方 갈_데:要去的地方 할_바:应当做的事 갈_집:要去的房子',
 '名词＋助词':'강이:江河（主语） 꽃을:花（宾语） 삶이:生活（主语） 넋이:魂魄（主语） 곬이:门路、方向（主语） 밥만:只吃饭、只有饭',
 '动词':'핥다:舔 읊다:吟诵 핥이다:让……舔 닫히다:被关上 맞히다:答对 신다:穿鞋袜 감다:闭眼',
 '动词变形':'밟고:踩，然后…… 읊어:吟诵 핥아:舔 먹는:吃的 읽는:读的 안고:抱着 앉지:坐（后接句尾） 감습니다:闭上眼睛',
 '形容词':'넓적하다:宽而扁 젊다:年轻',
 '形容词变形':'맑게:清澈地 많고:多，而且…… 많지:多（后接句尾） 싫고:不喜欢，而且…… 싫지:不喜欢（后接句尾） 싫네:不喜欢啊 많습니다:多（正式） 싫습니다:不喜欢（正式） 넓어:宽敞 있는:有的、在的 좋고:好，而且…… 좋지:好（后接句尾）',
 '辅助用言':'않는:不……的',
 '副词':'곧:马上',
 '感叹词':'예:是、好的'
}))for(const entry of items.split(' ')){
 const [key,meaning]=entry.split(':');drillGloss.set(key.replaceAll('_',' '),{pos,meaning});
}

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

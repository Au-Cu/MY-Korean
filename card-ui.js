function linkKorean(root){
 if(!root?.querySelectorAll)return;
 for(const p of root.querySelectorAll('.example .kr,.auto-live-example .kr,.builder-output h2,.lesson-card .card-top h2,.vocab-row strong,.feedback,.panel .kr[lang=ko]')){
  if(p.querySelector('.lookup'))continue;
  const line=p.textContent;
  if(state.page==='system'&&state.unit===0)continue;
  const head=p.matches('.card-top h2,.vocab-row strong');
  const parts=head?[line]:line.split(/([가-힣]+)/);
  const nodes=parts.map(part=>{
   const key=head&&wordData.cards[part]?part:wordData.index[part];
   if(!wordData.cards[key])return document.createTextNode(part);
   const b=document.createElement('button');b.type='button';b.className='lookup';b.lang='ko';b.textContent=part;b.dataset.lemma=key;
   b.setAttribute('aria-label',part+' · 查看词卡');return b;
  });
  p.replaceChildren(...nodes);
 }
}
function cardView(key,word,line,head){
 const [rr,base,...forms]=wordData.cards[key];
 let meaning=base;
 if(!head&&word==='이')meaning='这、这个（放在名词前）';
 if(!head&&word==='다'&&line.includes('가 나 다'))meaning='다 音节';
 if(word==='수')meaning='可能、能力 · -(으)ㄹ 수 있다 表示能做某事';
 if(word==='수밖에')meaning='办法 · -(으)ㄹ 수밖에 없다 表示只能……';
 if(word==='보고'&&line.includes('싶'))meaning='看、见 · 보고 싶다 表示想见、想念';
 if(word==='거예요')meaning='接在 -(으)ㄹ 后表示将来或打算';
 if(word==='수가')meaning='数量';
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
 const rows=verb?[[key==='말다'?'禁止':'礼貌体',forms[0]],['过去式',forms[1]]]:noun?[[ '作话题',key+(batchim?'은':'는')],['作主语',key+(batchim?'이':'가')],['作宾语',key+(batchim?'을':'를')]]:forms.map(v=>['常用形式',v]);
 const sound=v=>recordedSpeech[v]?audio(v,'听 '+v):'';
 return `<form method="dialog"><button aria-label="关闭词卡">×</button></form><div class="lex-orb" lang="ko">${key}</div><div class="lex-rr">${rr} ${sound(key)}</div><h2>${meaning}</h2>${note?'<p class="lex-note">'+note+'</p>':''}${rows.map(([label,value])=>'<div class="lex-row"><span>'+label+'</span><b lang="ko">'+value+'</b>'+sound(value)+'</div>').join('')}${!head?'<p class="lex-source" lang="ko"></p>':''}`;
}
document.addEventListener('click',event=>{
 const btn=event.target.closest('button.lookup');if(!btn)return;
 const line=btn.parentElement.textContent,key=btn.dataset.lemma;
 const dialog=document.createElement('dialog');dialog.className='lex-card';dialog.setAttribute('aria-label',key+' 词卡');
 dialog.innerHTML=cardView(key,btn.textContent,line,btn.parentElement.matches('.card-top h2,.vocab-row strong'));
 const src=dialog.querySelector('.lex-source');if(src)src.textContent=line;
 document.body.append(dialog);dialog.addEventListener('close',()=>dialog.remove());
 dialog.addEventListener('click',e=>{
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.showModal();
});
linkKorean(document);

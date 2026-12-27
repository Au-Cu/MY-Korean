const elBy=id=>document.getElementById(id);
async function cloudCall(route,body){
 const res=await fetch('/api/'+route,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:true}:{cache:'no-store'});
 const data=await res.json();
 if(!res.ok)throw Error(data.error||'同步失败');
 return data;
}
const accountStore=(()=>{
 let user,writing=false,failed=false,timer;
 const values=new Map(),revs=new Map(),pending=new Set();
 const notice=s=>elBy('sync').textContent=s;
 async function flush(){
  if(writing||failed||!pending.size)return;
  writing=true;
  try{
   while(pending.size){
    const key=pending.values().next().value,value=values.get(key);
    const result=await cloudCall('save',{owner:user.id,key,value,rev:revs.get(key)||0});
    revs.set(key,result.rev);
    if(values.get(key)===value)pending.delete(key);
   }
   notice(user.name+' · 已同步');
  }catch(err){
   if(/刷新|切换|格式/.test(err.message)){failed=true;notice(err.message+'，未同步');}
   else{notice('未同步 · 正在重试');setTimeout(flush,4000)}
  }finally{writing=false}
 }
 async function init(){
  const data=await cloudCall('me');
  user=data.user;
  window.clockAccount={owner:user.id,records:data.records.filter(r=>r.name.startsWith('clock:')),sync:body=>cloudCall('clock',{...body,owner:user.id})};
  for(const r of data.records){values.set(r.name,r.value);revs.set(r.name,r.revision)}
  notice(user.name+' · 已同步');
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else cloudCall('me').then(d=>{
   if(d.user.id!==user.id)location.reload();
   else if(!writing&&!pending.size&&d.records.some(r=>!r.name.startsWith('clock:')&&r.revision!==revs.get(r.name)))location.reload();
   else window.studyClock?.refresh(d.records);
  }).catch(()=>notice('连接中断，请重新登录'))});
  window.addEventListener('beforeunload',e=>{if(pending.size){flush();e.preventDefault();e.returnValue=''}});
  for(const src of courseFiles)await new Promise((ok,no)=>{const script=document.createElement('script');script.src=src;script.onload=ok;script.onerror=no;document.body.append(script)});
 }
 return {init,getItem:k=>values.get(k)??null,setItem(k,v){
  if(values.get(k)===v)return;
  values.set(k,String(v));pending.add(k);notice('保存中…');clearTimeout(timer);
  if(k.includes('essay'))timer=setTimeout(flush,450);else flush();
 },async logout(){
  if(pending.size&&!confirm('还有未同步的修改。确定放弃这些修改并退出吗？'))return;
  await window.studyClock?.stop();pending.clear();await cloudCall('logout',{});location.replace('/');
 }};
})();
function bookIds(){
 try{return JSON.parse(accountStore.getItem('my-book')||'[]').filter(id=>/^(?:[wgc]-\d+|[re]-\d+-\d+|p-\d+-[가-힣_]+|k-[가-힣_]+(?:-[가-힣_]+)?)$/.test(id))}catch{return []}
}
function lexBookmark(word,head,line){
 // Keep distinct readings in context, but share a single bookmark across repeated occurrences.
 const context=!head&&['이','한','보고','노래하고','가고','만나고','갈'].includes(word)
   ?'-'+(line.match(/[가-힣]+/g)||[word]).join('_'):'';
 return 'k-'+word.replaceAll(' ','_')+context;
}
function savedLex(id){
 const [,token,example]=id.split('-'),word=token.replaceAll('_',' '),line=example?.replaceAll('_',' ')||'';
 const key=!line&&wordData.cards[word]?word:wordData.index[word];
 const drill=drillGloss.has(word)&&[...soundTasks.values()].find(t=>t.word===word);
 if(!drill&&!wordData.cards[key])return;
 const meaning=drill?drillGloss.get(word).meaning:word==='이'&&line?'这、这个':wordData.surface[word]?.[2]||wordData.cards[key][1];
 return {title:word+' · '+meaning,open:()=>openLexCard(key||word,word,line,!line,drill)};
}
function bookButton(id){
 if(id.startsWith('k-')){
  const saved=bookIds().includes(id);
  return `<button class="bookbtn lex-save" type="button" data-book="${id}" aria-pressed="${saved}">${saved?'✓ 已加入学习集 · 移除':'＋ 加入学习集'}</button>`;
 }
 if(/^[rep]-/.test(id)){
  const saved=bookIds().includes(id);
  return `<button type="button" class="bookbtn rule-save" data-book="${id}" aria-pressed="${saved}" aria-label="${saved?'从学习集移除此条':'单条加入学习集'}" title="${saved?'移除':'加入学习集'}">${saved?'✓':'＋'}</button>`;
 }
 return '<button class="bookbtn" data-book="'+id+'">'+(bookIds().includes(id)?'已加入学习集 ✓':'＋ 加入学习集')+'</button>'}
function showBook(){
 const list=elBy('list');list.replaceChildren();
 for(const id of bookIds()){
  const [kind,n,j]=id.split('-'),card=kind==='k'&&savedLex(id),item=kind==='k'?card:({w:words,g:grammar,c:course,r:course,e:course,p:course})[kind][n];if(!item)continue;
  const row=document.createElement('p'),open=document.createElement('button'),remove=document.createElement('button');
  const pair=item.guide?.rows[j];
  if(kind==='r'&&!pair)continue;
  const drill=kind==='e'&&endingChoices()[j];
  if(kind==='e'&&!drill)continue;
  const phon=kind==='p'&&soundTasks.get(id);
  if(kind==='p'&&!phon)continue;
  open.textContent=card?card.title:phon?phon.word+' · '+item.title:drill?drill[0]+' · '+(+n===6?'过去式':'礼貌现在式')+' · '+item.title:kind==='r'?item.title+' · '+pair.join(' → '):kind==='c'?item.title:item[1]+' · '+item[3];
  open.onclick=()=>{elBy('book').close();if(card)return card.open();if(['c','r','e','p'].includes(kind)){state.mode='system';state.unit=+n;state.page='system';render();window.scrollTo(0,0);if(kind==='r'||kind==='e'||kind==='p'){const btn=document.querySelector('.bookbtn[data-book="'+id+'"]');const group=btn?.closest('details');if(group)group.open=true;btn?.focus({preventScroll:true});btn?.closest('.rule-pair,.end-row,.phon-question')?.scrollIntoView({block:'center'})}}else{
   state.mode='concert';go(kind==='w'?'words':'grammar');document.querySelector('.bookbtn[data-book="'+id+'"]')?.closest('article')?.scrollIntoView({block:'center'});
  }};
  remove.textContent='移除';remove.dataset.book=id;row.append(open,remove);list.append(row);
 }
 if(!list.children.length)list.textContent='点规则或练习题旁的 ＋，或在词卡、语法和课程中点「加入学习集」。';
 if(!elBy('book').open)elBy('book').showModal();
}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
if(elBy('login')){
 let signup=false;
 elBy('switchLogin').onclick=()=>{
  signup=!signup;elBy('password').autocomplete=signup?'new-password':'current-password';
  elBy('submitLogin').textContent=signup?'创建账号并开始学习':'登录';
  elBy('switchLogin').textContent=signup?'已有账号？登录':'第一次来？创建账号';elBy('message').textContent='';
 };
 elBy('login').onsubmit=async e=>{
  e.preventDefault();elBy('submitLogin').disabled=true;
  try{await cloudCall(signup?'register':'login',{name:elBy('username').value,password:elBy('password').value});location.replace('/')}
  catch(err){elBy('message').textContent=err.message;elBy('submitLogin').disabled=false}
 };
}else{
 elBy('exit').onclick=()=>accountStore.logout().catch(()=>alert('未退出，请检查连接。'));
 elBy('closebook').onclick=()=>elBy('book').close();
 elBy('mybook').onclick=showBook;
 document.addEventListener('click',e=>{
  const id=e.target.dataset?.book;if(!id)return;
  const ids=bookIds();accountStore.setItem('my-book',JSON.stringify(ids.includes(id)?ids.filter(x=>x!==id):[...ids,id]));
  for(const b of document.querySelectorAll('.bookbtn'))if(b.dataset.book===id)b.outerHTML=bookButton(id);
  if(elBy('book').open)showBook();
 });
 accountStore.init().catch(()=>{elBy('sync').textContent='加载失败，请刷新或重新登录'});
}

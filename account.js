const elBy=id=>document.getElementById(id);
async function cloudCall(route,body){
 const res=await fetch('/api/'+route,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:JSON.stringify(body).length<15000}:{cache:'no-store'});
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
const bookTypes={k:'词卡',w:'演唱会单词',g:'语法',c:'系统课程',r:'规则',e:'变形练习',p:'音变练习'};
let bookRaw,bookCache,bookDamaged=false;
function bookEntries(){
 const raw=accountStore.getItem('my-book')||'[]';
 if(raw===bookRaw)return bookCache;
 const saved=new Map();
 let records;
 try{records=JSON.parse(raw)}catch{records=null}
 bookDamaged=!Array.isArray(records);
 for(const entry of bookDamaged?[]:records){
  if(typeof entry!=='string'&&!Array.isArray(entry)){bookDamaged=true;continue}
  // A legacy item has an insertion position but no known date.
  const [id,time]=typeof entry==='string'?[entry,0]:entry;
  if(typeof id==='string'&&/^(?:[wgc]-\d+|[re]-\d+-\d+|p-\d+-[가-힣_]+|k-[가-힣_]+(?:-[가-힣_]+)?)$/.test(id))
   saved.set(id,Number.isSafeInteger(time)&&time>0&&time<=8640000000000000?time:0);
  else bookDamaged=true;
 }
 // Expand pre-split bookmarks once in memory. The next edit saves the individual IDs.
 for(const [id,time] of [...saved]){
  const [kind,n,j]=id.split('-');
  const moved={'r-3-3':['r-6-130','r-6-131'],'r-3-130':['r-6-130'],'r-3-131':['r-6-131']}[id];
  if(Array.isArray(moved)){
   saved.delete(id);
   for(const dest of moved)if(!saved.has(dest))saved.set(dest,time);
   continue;
  }
  const children=kind==='r'&&course[n]?.guide?.split?.[j];
  if(!children)continue;
  saved.delete(id);
  for(const key of children)saved.set('r-'+n+'-'+key,time);
 }
 bookRaw=raw;bookCache=saved;
 return saved;
}
function bookDay(time){
 if(!time)return '';
 const d=new Date(time);
 return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
const bookSearch=s=>s.normalize('NFC').toLowerCase().replace(/\s/g,'');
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
  const saved=bookEntries().has(id);
  return `<button class="bookbtn lex-save" type="button" data-book="${id}" aria-pressed="${saved}">${saved?'✓ 已加入学习集 · 移除':'＋ 加入学习集'}</button>`;
 }
 if(/^[rep]-/.test(id)){
  const saved=bookEntries().has(id);
  return `<button type="button" class="bookbtn rule-save" data-book="${id}" aria-pressed="${saved}" aria-label="${saved?'从学习集移除此条':'单条加入学习集'}" title="${saved?'移除':'加入学习集'}">${saved?'✓':'＋'}</button>`;
 }
 return '<button class="bookbtn" data-book="'+id+'">'+(bookEntries().has(id)?'已加入学习集 ✓':'＋ 加入学习集')+'</button>'}
function collectBook(){
 const items=[];
 for(const [id,time] of bookEntries()){
  const [kind,n,j]=id.split('-'),card=kind==='k'&&savedLex(id),item=kind==='k'?card:({w:words,g:grammar,c:course,r:course,e:course,p:course})[kind][n];if(!item)continue;

  const rowIndex=item.guide?.keys?item.guide.keys.indexOf(Number(j)):Number(j);
  const pair=item.guide?.rows[rowIndex];
  const section=item.guide?.groups?.filter(([start])=>start<=rowIndex).at(-1)?.[1];
  if(kind==='r'&&!pair)continue;
  const focused=kind==='e'&&focusedEndings[+n]?.[+j-20];
  const drill=kind==='e'&&(focused||endingChoices()[j]);
  const legacy=drill&&!focused&&focusedEndings[+n];
  if(kind==='e'&&!drill)continue;
  const phon=kind==='p'&&soundTasks.get(id);
  if(kind==='p'&&!phon)continue;
  const title=card?card.title:phon?phon.word+' · '+item.title:focused?focused[0]+' · '+item.title:drill?drill[0]+' · '+(+n===6?'过去式':'礼貌现在式')+' · '+(legacy?course[1]:item).title:kind==='r'?item.title+' · '+(section?section+' · ':'')+pair.join(' ｜ '):kind==='c'?item.title:item[1]+' · '+item[3];
  const jump=()=>{elBy('book').close();if(card)return card.open();if(['c','r','e','p'].includes(kind)){state.mode='system';state.unit=legacy?1:+n;state.page='system';render();window.scrollTo(0,0);if(kind==='r'||kind==='e'||kind==='p'){const btn=document.querySelector('.bookbtn[data-book="'+(legacy?'e-1-'+j:id)+'"]');const group=btn?.closest('details');if(group)group.open=true;btn?.focus({preventScroll:true});btn?.closest('.rule-pair,.end-row,.phon-question')?.scrollIntoView({block:'center'})}}else{
   state.mode='concert';go(kind==='w'?'words':'grammar');document.querySelector('.bookbtn[data-book="'+id+'"]')?.closest('article')?.scrollIntoView({block:'center'});
  }};
  const extra=card?[wordData.index[n],wordData.cards[wordData.index[n]||n]?.[0],j]:phon?[phon.answer,phon.why]:drill?drill.slice(1,4):kind==='w'||kind==='g'?item:[item.sub];
  items.push({id,time,day:bookDay(time),kind,title,jump,order:items.length,search:bookSearch([title,bookTypes[kind],...extra].join(' '))});
 }
 return items;
}
let library=[],restoreScroll=0;
const collapsed=new Set();
const koSort=new Intl.Collator('ko',{numeric:true});
function bookControls(){
 const list=elBy('list');
 if(elBy('book-query'))return;
 const dialog=elBy('book');
 dialog.querySelector('h2').remove();
 const header=document.createElement('div');header.className='library-head';
 header.innerHTML=`<div class="library-title"><h2>我的学习集</h2><span id="book-total"></span></div>
 <input type="search" id="book-query" aria-label="搜索学习集" placeholder="搜韩语、中文释义或规则">
 <div class="library-filters">
 <select id="book-kind" aria-label="内容分类"></select>
 <select id="book-sort" aria-label="排序方式"><option value="desc">最新加入</option><option value="asc">最早加入</option><option value="abc">按名称</option></select>
 <select id="book-day" aria-label="加入日期"></select>
 </div>
 <div class="library-options"><label><input id="book-group" type="checkbox" checked> 按日期分组</label><span id="book-count" role="status"></span><button id="book-reset">重置</button></div>`;
 dialog.insertBefore(header,list);header.querySelector('.library-title').append(elBy('closebook'));
 elBy('book-query').oninput=()=>paintBook();
 for(const id of ['book-kind','book-day','book-sort','book-group'])elBy(id).onchange=()=>{
  if(id==='book-sort')elBy('book-group').checked=elBy(id).value!=='abc';
  paintBook();
 };
 elBy('book-reset').onclick=()=>{
  for(const id of ['book-query','book-kind','book-day'])elBy(id).value='';
  elBy('book-sort').value='desc';elBy('book-group').checked=true;collapsed.clear();paintBook();
 };
 list.onscroll=()=>{if(dialog.open)restoreScroll=list.scrollTop};
}
function paintBook(offset=0){
 const kind=elBy('book-kind').value,day=elBy('book-day').value,order=elBy('book-sort').value;
 const query=bookSearch(elBy('book-query').value),grouped=elBy('book-group').checked;
 const rows=library.filter(x=>(!kind||x.kind===kind)&&(!day||x.day===day)&&x.search.includes(query));
 const byDate=(a,b)=>a.time-b.time||a.order-b.order;
 rows.sort(order==='abc'?(a,b)=>koSort.compare(a.title,b.title):order==='asc'?byDate:(a,b)=>byDate(b,a));
 const list=elBy('list');list.replaceChildren();
 elBy('book-count').textContent=rows.length===library.length?'':'匹配 '+rows.length+' 条';
 const groups=new Map();
 for(const entry of rows){
  const key=grouped?entry.day:'all';
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(entry);
 }
 const dates=[...groups.keys()];
 if(grouped&&order==='abc')dates.sort((a,b)=>byDate(groups.get(b)[0],groups.get(a)[0]));
 for(const date of dates){
  const entries=groups.get(date);
  let box=list;
  if(grouped&&date){
   box=document.createElement('details');box.open=!!(query||day||kind)||!collapsed.has(date);
   const summary=document.createElement('summary');
   summary.textContent=(date===bookDay(Date.now())?'今天 · '+date:date)+'  ('+entries.length+')';
   box.append(summary);list.append(box);
   box.ontoggle=()=>{if(box.isConnected&&!query&&!day&&!kind)box.open?collapsed.delete(date):collapsed.add(date)};
  }
  for(const x of entries){
   const row=document.createElement('p'),open=document.createElement('button'),remove=document.createElement('button'),tag=document.createElement('small');
   tag.textContent=bookTypes[x.kind]+(grouped||!x.time?'':'  ·  '+x.day);
   open.append(tag,document.createTextNode(x.title));
   open.onclick=()=>{restoreScroll=list.scrollTop;x.jump()};
   remove.textContent='移除';remove.dataset.book=x.id;remove.setAttribute('aria-label','移除 '+x.title);
   row.append(open,remove);box.append(row);
  }
 }
 if(!rows.length){
  const empty=document.createElement('div');empty.className='library-empty';
  empty.textContent=bookDamaged?'学习集加载异常，请刷新后再试。':library.length?'没有匹配的收藏，试试重置筛选。':'在词卡、课程或练习中点「加入学习集」或 ＋，就能在这里复习。';
  list.append(empty);
 }
 restoreScroll=offset;list.scrollTop=offset;
}
function showBook(){
 bookControls();library=collectBook();
 const dialog=elBy('book');
 const optionList=(name,options)=>{
  const select=elBy(name),current=select.value;
  select.replaceChildren(...options.map(([id,label])=>new Option(label,id)));
  if(options.some(([id])=>id===current))select.value=current;
 };
 const types=Object.entries(bookTypes).map(([id,name])=>[id,name+' ('+library.filter(x=>x.kind===id).length+')']);
 optionList('book-kind',[['','全部分类'],...types]);
 const days=[...new Set(library.map(x=>x.day))].sort().reverse();
 optionList('book-day',[['','全部日期'],...days.filter(Boolean).map(d=>[d,d])]);
 elBy('book-total').textContent=library.length+' 条';
 if(!dialog.open)dialog.showModal();
 paintBook(restoreScroll);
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
  const entries=new Map(bookEntries());
  if(bookDamaged){alert('学习集数据异常，请刷新后再试。原记录已保留。');return}
  if(entries.has(id))entries.delete(id);else entries.set(id,Date.now());
  const value=JSON.stringify([...entries]);
  if(value.length>120000){alert('学习集已达到容量上限，请先移除部分内容。');return}
  accountStore.setItem('my-book',value);
  for(const b of document.querySelectorAll('.bookbtn'))if(b.dataset.book===id)b.outerHTML=bookButton(id);
  if(elBy('book').open)showBook();
 });
 accountStore.init().catch(()=>{elBy('sync').textContent='加载失败，请刷新或重新登录'});
}

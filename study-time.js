(()=>{
 const account=window.clockAccount;
 const key='study-time-v1:'+ (account?.owner||'offline');
 const day=t=>{const d=new Date(t);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
 const format=ms=>[Math.floor(ms/3600000),Math.floor(ms/60000)%60,Math.floor(ms/1000)%60].map(v=>String(v).padStart(2,'0')).join(':');
 let persistent=true;
 function read(){try{return JSON.parse(localStorage.getItem(key)||'null')}catch{persistent=false;return null}}
 const initial=read();
 const device=initial?.device||[...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('');
 let lastTry=-Infinity;
 let own={device,day:day(Date.now()),total:0,today:0,days:{}},session=0,paused=!!initial?.paused,active=false,last=performance.now(),sent=0,failed=false;
 const peers=new Map();
 function daysOf(v){
  const days={...v.days};
  if(v.today>0)days[v.day]=Math.max(days[v.day]||0,v.today);
  return days;
 }
 function merge(other){
  if(!other||!Number.isSafeInteger(other.total)||other.total<own.total)return;
  const days={...own.days};
  for(const [d,t] of Object.entries(daysOf(other)))days[d]=Math.max(days[d]||0,t);
  own={device,day:other.day,total:other.total,today:other.today,days};
 }
 merge(initial);
 function refresh(records){
  for(const {name,value} of records){
   if(!name.startsWith('clock:'))continue;
   const id=name.slice(6),v=JSON.parse(value);
   if(id===device){merge(v);sent=Math.max(sent,v.total)}
   else if(!peers.has(id)||peers.get(id).total<=v.total)peers.set(id,v);
  }
 }
 refresh(account?.records||[]);
 const pill=document.createElement('button'),dialog=document.createElement('dialog');
 pill.className='study-time';pill.type='button';pill.setAttribute('aria-label','查看前台学习时长');
 document.querySelector('.top-right').prepend(pill);
 dialog.className='time-panel';
 dialog.innerHTML='<form method="dialog"><button aria-label="关闭">×</button></form><h2>学习时长</h2><dl>'+['今天','本次打开','累计'].map(label=>'<div><dt>'+label+'</dt><dd></dd></div>').join('')+'</dl><p>仅统计前台学习时间，按设备当地日期分天。</p><p role="status"></p><button class="secondary"></button>';
 dialog.insertAdjacentHTML('beforeend','<section class="daily"><div><h3>每日明细</h3><select aria-label="查看月份"></select></div><ol></ol><p class="unassigned"></p></section>');
 document.body.append(dialog);
 const month=dialog.querySelector('select'),list=dialog.querySelector('ol');
 let lastMonths='',lastList='',lastDate='';
 function historyView(date,total){
  const days={};
  for(const v of [own,...peers.values()])for(const [d,t] of Object.entries(daysOf(v))){
   if(t>0)days[d]=(days[d]||0)+t;
  }
  const current=date.slice(0,7);
  const dates=Object.keys(days).sort().reverse();
  const months=[...new Set([current,...dates.map(d=>d.slice(0,7))])].sort().reverse();
  if(lastMonths!==months.join()||lastDate!==date){
   const selected=lastDate===date?month.value:current;
   month.replaceChildren(...months.map(m=>new Option(m.slice(0,4)+' 年 '+Number(m.slice(5))+' 月',m)));
   month.value=months.includes(selected)?selected:current;
   lastMonths=months.join();lastDate=date;
  }
  const visible=dates.filter(d=>d.startsWith(month.value+'-'));
  const signature=month.value+'|'+visible.join();
  if(signature!==lastList){
   list.replaceChildren();lastList=signature;
   if(!visible.length){const li=document.createElement('li');li.textContent='本月暂无学习记录';list.append(li)}
   for(const d of visible){
    const li=document.createElement('li'),label=document.createElement('time');
    label.dateTime=d;label.textContent=d.slice(5).replace('-',' 月 ')+' 日 · 周'+'日一二三四五六'[new Date(d+'T12:00:00').getDay()];
    if(d===date)label.textContent+='（今天）';
    li.append(label,document.createElement('b'));list.append(li);
   }
   list.scrollTop=0;
  }
  visible.forEach((d,i)=>list.children[i].lastChild.textContent=format(days[d]));
  const unknown=total-Object.values(days).reduce((a,b)=>a+b,0);
  const note=dialog.querySelector('.unassigned');
  note.hidden=unknown<=0;
  note.textContent=unknown>0?'另有 '+format(unknown)+' 旧记录未保存日期，已计入累计。':'';
 }
 month.onchange=()=>paint();
 const toggle=dialog.querySelector('.secondary');
 function paint(){
  const date=day(Date.now());let today=0,total=0;
  for(const v of [own,...peers.values()]){total+=v.total;today+=v.days?.[date]??(v.day===date?v.today:0)}
  pill.textContent=(paused?'暂停 ':'今日 ')+format(today);
  pill.dataset.active=active?'on':'off';
  if(dialog.open){
   historyView(date,total);
   dialog.querySelectorAll('dd').forEach((el,i)=>el.textContent=format([today,session,total][i]));
   toggle.textContent=paused?'继续计时':'暂停计时';
   dialog.querySelector('[role=status]').textContent=failed?'时长未同步，将自动重试。':!persistent?'浏览器存储不可用。':'';
  }
 }
 function tick(){
  const now=performance.now(),wall=Date.now(),date=day(wall);
  const delta=Math.floor(now)-Math.floor(last);
  last=now;
  if(own.day!==date){own.day=date;own.today=own.days[date]||0}
  // Do not backfill gaps after mobile suspension or sleep.
  if(active&&delta>0&&delta<10000){
   const midnight=new Date(wall);midnight.setHours(0,0,0,0);
   const current=Math.min(delta,wall-midnight.getTime());
   if(current<delta){
    const previous=day(midnight.getTime()-1);
    own.days[previous]=(own.days[previous]||0)+delta-current;
   }
   own.total+=delta;own.today+=current;session+=delta;
   if(own.today)own.days[date]=own.today;
  }
  paint();
 }
 function save(){
  try{merge(read());localStorage.setItem(key,JSON.stringify({...own,paused}))}catch{persistent=false}
 }
 async function sync(){
  if(!account||own.total<=sent)return;
  lastTry=performance.now();const snapshot={...own,days:{...own.days}};
  try{await account.sync(snapshot);sent=Math.max(sent,snapshot.total);failed=false}catch{failed=true}
 }
 function update(stop=false){
  tick();const previous=active;
  active=!stop&&!paused&&!document.hidden&&document.hasFocus();
  if(active&&!previous)merge(read());
  save();paint();
  if(!active||!previous)return sync();
 }
 window.studyClock={refresh,stop:()=>update(true)};
 pill.onclick=()=>{dialog.showModal();lastDate='';paint()};
 toggle.onclick=()=>{paused=!paused;update()};
 document.addEventListener('visibilitychange',()=>update());
 for(const name of ['focus','pageshow'])window.addEventListener(name,()=>update());
 for(const name of ['blur','pagehide'])window.addEventListener(name,()=>update(true));
 window.addEventListener('storage',e=>{if(e.key===key){const v=read();merge(v);if(v&&paused!==v.paused){paused=v.paused;update()}paint()}});
 setInterval(()=>{if(active){tick();save();if(own.total-sent>=30000&&account&&performance.now()-lastTry>=15000)sync()}},1000);
 update();
})();

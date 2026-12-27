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
 let own={device,day:day(Date.now()),total:0,today:0},session=0,paused=!!initial?.paused,active=false,last=performance.now(),sent=0,failed=false;
 const peers=new Map();
 function merge(other){
  if(!other||!Number.isSafeInteger(other.total)||other.total<=own.total)return;
  own={device,day:other.day,total:other.total,today:other.today};
 }
 merge(initial);
 function refresh(records){
  for(const {name,value} of records){
   if(!name.startsWith('clock:'))continue;
   const id=name.slice(6),v=JSON.parse(value);
   if(id===device){merge(v);sent=Math.max(sent,v.total)}
   else peers.set(id,v);
  }
 }
 refresh(account?.records||[]);
 const pill=document.createElement('button'),dialog=document.createElement('dialog');
 pill.className='study-time';pill.type='button';pill.setAttribute('aria-label','查看前台学习时长');
 document.querySelector('.top-right').prepend(pill);
 dialog.className='time-panel';
 dialog.innerHTML='<form method="dialog"><button aria-label="关闭">×</button></form><h2>学习时长</h2><dl>'+['今天','本次打开','累计'].map(label=>'<div><dt>'+label+'</dt><dd></dd></div>').join('')+'</dl><p>只记录页面在前台且获得焦点的时间。切到后台自动暂停，跨天按设备当地时间统计。</p><p role="status"></p><button class="secondary"></button>';
 document.body.append(dialog);
 const toggle=dialog.querySelector('.secondary');
 function paint(){
  const date=day(Date.now());let today=0,total=0;
  for(const v of [own,...peers.values()]){total+=v.total;if(v.day===date)today+=v.today}
  pill.textContent=(paused?'暂停 ':'今日 ')+format(today);
  pill.dataset.active=active?'on':'off';
  if(dialog.open){
   dialog.querySelectorAll('dd').forEach((el,i)=>el.textContent=format([today,session,total][i]));
   toggle.textContent=paused?'继续计时':'暂停计时';
   dialog.querySelector('[role=status]').textContent=failed?'时长未同步，将自动重试。':!persistent?'浏览器存储不可用。':'';
  }
 }
 function tick(){
  const now=performance.now(),wall=Date.now(),date=day(wall);
  const delta=Math.floor(now)-Math.floor(last);
  last=now;
  if(own.day!==date){own.day=date;own.today=0}
  // Do not backfill gaps after mobile suspension or sleep.
  if(active&&delta>0&&delta<10000){
   const midnight=new Date(wall);midnight.setHours(0,0,0,0);
   own.total+=delta;own.today+=Math.min(delta,wall-midnight.getTime());session+=delta;
  }
  paint();
 }
 function save(){
  try{merge(read());localStorage.setItem(key,JSON.stringify({...own,paused}))}catch{persistent=false}
 }
 async function sync(){
  if(!account||own.total<=sent)return;
  lastTry=performance.now();const snapshot={...own};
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
 pill.onclick=()=>{dialog.showModal();paint()};
 toggle.onclick=()=>{paused=!paused;update()};
 document.addEventListener('visibilitychange',()=>update());
 for(const name of ['focus','pageshow'])window.addEventListener(name,()=>update());
 for(const name of ['blur','pagehide'])window.addEventListener(name,()=>update(true));
 window.addEventListener('storage',e=>{if(e.key===key){const v=read();merge(v);if(v&&paused!==v.paused){paused=v.paused;update()}paint()}});
 setInterval(()=>{if(active){tick();save();if(own.total-sent>=30000&&account&&performance.now()-lastTry>=15000)sync()}},1000);
 update();
})();

const enc=new TextEncoder();
const hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const hash=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
async function password(p,salt){
 const key=await crypto.subtle.importKey('raw',enc.encode(p),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:100000},key,256));
}
const cookie=(t,age)=>'__Host-korean='+t+'; Path=/; Max-Age='+age+'; Secure; HttpOnly; SameSite=Lax';
const reply=(obj,status=200,headers={})=>Response.json(obj,{status,headers:{'cache-control':'private, no-store',...headers}});
const fail=(msg,status)=>reply({error:msg},status);
export default {
 async fetch(req,env){
 const url=new URL(req.url),path=url.pathname;
 const sql=(s,...args)=>env.DB.prepare(s).bind(...args);
 const api=path.startsWith('/api/');
 const token=req.headers.get('cookie')?.match(/(?:^|; )__Host-korean=([a-f0-9]{64})(?:;|$)/)?.[1];
 const digest=token?await hash(token):'';
 const session=async()=>digest?sql('SELECT u.id,u.name FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=? AND s.expires>unixepoch()',digest).first():null;
 if(!api){
  if(!['GET','HEAD'].includes(req.method))return fail('不支持',405);
  const root=path==='/'||path==='/index.html';
  if(!root&&!/^\/(?:[\w-]+\.(?:css|js)|(?:audio|live-audio)\/[a-f0-9]+\.(?:mp3|wav))$/.test(path))return fail('未找到',404);
  let response;
  if(root){
   const file=await session()?'/study.html':'/login.html';
   response=await env.ASSETS.fetch(new Request(new URL(file,url),{redirect:'manual'}));
  }else{
   if(path.startsWith('/live-audio/')&&!await session())return fail('请先登录',401);
   response=await env.ASSETS.fetch(req);
  }
  // Some asset backends ignore Range. Mobile players probe the first few bytes before playback.
  const audio=/^\/(?:live-audio|audio)\//.test(path);
  const range=req.headers.get('Range')?.match(/^bytes=(\d*)-(\d*)$/i);
  if(audio&&response.status===200&&req.method==='GET'&&range&&(range[1]||range[2])&&!req.headers.has('If-Range')){
   const bytes=await response.arrayBuffer(),size=bytes.byteLength;
   const start=range[1]?Number(range[1]):Math.max(0,size-Number(range[2]));
   const end=range[1]&&range[2]?Math.min(size-1,Number(range[2])):size-1;
   const headers=new Headers(response.headers);
   headers.delete('Content-Encoding');
   if(start>=size||end<start){
    headers.set('Content-Range','bytes */'+size);headers.set('Content-Length','0');
    response=new Response(null,{status:416,headers});
   }else{
    headers.set('Content-Range','bytes '+start+'-'+end+'/'+size);
    headers.set('Content-Length',String(end-start+1));
    response=new Response(bytes.slice(start,end+1),{status:206,headers});
   }
  }
  const r=new Response(response.body,response);
  if(audio)r.headers.set('Accept-Ranges','bytes');
  r.headers.set('Referrer-Policy','no-referrer');
  r.headers.set('X-Content-Type-Options','nosniff');
  r.headers.set('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'");
  r.headers.set('Cache-Control',root||path.startsWith('/live-audio/')?'private, no-store':'no-cache');
  return r;
 }
 if(req.method==='GET'&&path==='/api/me'){
  const u=await session();if(!u)return fail('请重新登录',401);
  const {results}=await sql('SELECT name,value,revision FROM study_sets WHERE user_id=?',u.id).all();
  return reply({user:u,records:results});
 }
 if(req.method!=='POST'||req.headers.get('origin')!==url.origin||req.headers.get('content-type')!=='application/json')return fail('请求被拒绝',403);
 if(!req.headers.has('Content-Length')||Number(req.headers.get('Content-Length'))>(path==='/api/save'?524288:65536))return fail('请求过大',413);
 let b;try{b=await req.json()}catch{return fail('无效请求',400)}
 if(!b||typeof b!=='object')return fail('无效请求',400);
 if(path==='/api/logout'){
  if(digest)await sql('DELETE FROM sessions WHERE token=?',digest).run();
  return reply({ok:true},200,{'Set-Cookie':cookie('',0)});
 }
 if(path==='/api/register'||path==='/api/login'){
  const signup=path==='/api/register';
  const name=typeof b.name==='string'?b.name.normalize('NFKC').trim().toLowerCase():'';
  if(!/^[\p{L}\p{N}_-]{3,30}$/u.test(name)||typeof b.password!=='string'||b.password.length<12||b.password.length>128)return fail('用户名限 3–30 个文字、数字、下划线或短横线，密码需 12–128 个字符。',400);
  const slot=Math.floor(Date.now()/600000);
  const bucket=await hash(path+':'+slot+':'+(req.headers.get('cf-connecting-ip')||'local'));
  const a=await sql('INSERT INTO attempts VALUES(?,1,unixepoch()+1200) ON CONFLICT(bucket) DO UPDATE SET n=n+1 RETURNING n',bucket).first();
  if(a.n>(signup?6:30))return fail('尝试次数过多，请十分钟后再试。',429);
  let user=await sql('SELECT * FROM users WHERE name=?',name).first();
  const salt=user?.salt||random(),pwd=await password(b.password,salt);
  if(signup){
   if(user)return fail('这个用户名已被注册',409);
   user={id:crypto.randomUUID()};
   const created=await sql('INSERT OR IGNORE INTO users(id,name,salt,digest) VALUES(?,?,?,?)',user.id,name,salt,pwd).run();
   if(!created.meta.changes)return fail('这个用户名已被注册',409);
  }else if(!user||!crypto.subtle.timingSafeEqual(enc.encode(user.digest),enc.encode(pwd)))return fail('用户名或密码有误',401);
  const t=random();
  await env.DB.batch([env.DB.prepare('DELETE FROM attempts WHERE expires<=unixepoch()'),sql('DELETE FROM sessions WHERE expires<=unixepoch() OR token=?',digest),sql('INSERT INTO sessions VALUES(?,?,unixepoch()+604800)',await hash(t),user.id)]);
  return reply({ok:true},200,{'Set-Cookie':cookie(t,604800)});
 }
 if(path==='/api/clock'){
  const u=await session();
  if(!u||b.owner!==u.id)return fail('账号已切换，请刷新',401);
  const {device,day,total,today,days={}}=b;
  const validDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
  if(!days||typeof days!=='object'||Array.isArray(days)||!validDate(day)||
    Object.entries(days).some(([d,t])=>!validDate(d)||!Number.isSafeInteger(t)||t<0)||
    (days[day]??today)!==today||Object.values({...days,[day]:today}).reduce((a,b)=>a+b,0)>total)return fail('每日时长无效',400);
  if(typeof device!=='string'||!/^[a-f0-9]{32}$/.test(device)||typeof day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(day)||
   !Number.isSafeInteger(total)||!Number.isSafeInteger(today)||today<0||today>total||total<=0)return fail('时长格式无效',400);
  // Per-device cumulative counters make retries idempotent, including delayed pagehide requests.
  // Merge dates atomically so an older browser cannot discard earlier daily totals.
  if(today)days[day]=today;
  await sql(`INSERT INTO study_sets VALUES(?,?,?,?) ON CONFLICT(user_id,name) DO UPDATE SET
   value=json_patch(json_set(study_sets.value,'$.days',json_patch(coalesce(json_extract(study_sets.value,'$.days'),'{}'),
     json_object(json_extract(study_sets.value,'$.day'),json_extract(study_sets.value,'$.today')))),excluded.value),
   revision=excluded.revision WHERE excluded.revision>study_sets.revision`,u.id,'clock:'+device,JSON.stringify({day,total,today,days}),total).run();
  return reply({ok:true});
 }
 if(path==='/api/save'){
  const u=await session();
  if(!u||b.owner!==u.id)return fail('账号已切换，请刷新',401);
  if(typeof b.key!=='string'||!/^my-(?:book|resume|system-progress|learning-mode|korean-progress|concert-live-audio-enabled|topik-progress-v1(?:essay[0-3]|past(?:64|83|91)[12][012])?)$/.test(b.key)||typeof b.value!=='string'||b.value.length>(b.key==='my-book'?120000:16000)||!Number.isSafeInteger(b.rev)||b.rev<0)return fail('数据格式无效',400);
  const r=b.rev===0?await sql('INSERT OR IGNORE INTO study_sets VALUES(?,?,?,1)',u.id,b.key,b.value).run():await sql('UPDATE study_sets SET value=?,revision=revision+1 WHERE user_id=? AND name=? AND revision=?',b.value,u.id,b.key,b.rev).run();
  return r.meta.changes?reply({rev:b.rev+1}):fail('另一台设备已修改，请刷新后再试',409);
 }
 return fail('未找到',404);
 }};

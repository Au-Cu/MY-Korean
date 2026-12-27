import {DatabaseSync} from 'node:sqlite';
import {timingSafeEqual} from 'node:crypto';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import worker from './worker.mjs';
const db=new DatabaseSync(':memory:');
db.exec(readFileSync('schema.sql','utf8'));
crypto.subtle.timingSafeEqual=timingSafeEqual;
const env={DB:{prepare(query){
 const stmt=db.prepare(query);let values=[];
 return {bind(...args){values=args;return this},first(){return stmt.get(...values)},run(){return {meta:stmt.run(...values)}},all(){return {results:stmt.all(...values)}}};
},batch(a){return a.map(x=>x.run())}},ASSETS:{fetch:r=>new Response(new URL(r.url).pathname)}};
const root='https://unit.test';
async function call(path,cookie='',body,status=200){
 const text=JSON.stringify(body);
 const headers={cookie,origin:root,'content-type':'application/json'};
 if(text)headers['content-length']=String(Buffer.byteLength(text));
 const res=await worker.fetch(new Request(root+path,{method:body?'POST':'GET',headers,body:text}),env);
 assert.equal(res.status,status,path);
 return {cookie:res.headers.get('set-cookie')?.split(';')[0],data:path==='/'?await res.text():await res.json()};
}
const creds=name=>({name,password:'test password only 505'});
const a=(await call('/api/register','',creds('用户一'))).cookie;
const b=(await call('/api/register','',creds('用户二'))).cookie;
assert.equal((await call('/',a)).data,'/study.html');
assert.equal((await call('/')).data,'/login.html');
const info=await call('/api/me',a);
for(const [range,status,expected] of [['bytes=0-1',206,'/l'],['bytes=-3',206,'wav'],['bytes=0-',206,'/live-audio/abc.wav'],['bytes=1000-',416,'']]){
 const req=new Request(root+'/live-audio/abc.wav',{headers:{cookie:a,Range:range}});
 const result=await worker.fetch(req,env);
 assert.equal(result.status,status);assert.equal(await result.text(),expected);
 assert.equal(result.headers.get('Accept-Ranges'),'bytes');
}
assert.equal((await worker.fetch(new Request(root+'/live-audio/abc.wav',{headers:{Range:'bytes=0-1'}}),env)).status,401);
const change={key:'my-book',owner:info.data.user.id,value:'["w-0"]',rev:0};
await call('/api/save',a,change);
await call('/api/save',a,change,409);
await call('/api/save',b,change,401);
assert.equal((await call('/api/me',b)).data.records.length,0);
await call('/api/logout',a,{});
await call('/api/me',a,undefined,401);
const again=await call('/api/login','',creds('用户一'));
assert.equal((await call('/api/me',again.cookie)).data.records[0].value,change.value);
await call('/api/login','',{...creds('用户一'),password:'invalid password!'},401);
const clock={owner:info.data.user.id,device:'a'.repeat(32),day:'2026-12-27',total:40000,today:10000};
await call('/api/clock',again.cookie,clock);
await call('/api/clock',again.cookie,{...clock,total:20000});
await call('/api/clock',again.cookie,clock);
await call('/api/clock',b,clock,401);
await call('/api/clock',again.cookie,{...clock,today:-1},400);
const records=(await call('/api/me',again.cookie)).data.records;
assert.equal(JSON.parse(records.find(r=>r.name.startsWith('clock:')).value).total,40000);
assert.equal((await call('/api/me',b)).data.records.length,0);
const large=JSON.stringify(Array.from({length:1100},(_,i)=>['r-1-'+i,Date.now()]));
await call('/api/save',again.cookie,{...change,rev:1,value:large});
assert.equal((await call('/api/me',again.cookie)).data.records.find(r=>r.name==='my-book').value,large);
await call('/api/save',again.cookie,{...change,key:'my-system-progress',value:large},400);
console.log('SQLite account isolation, login, saved set, conflict and logout passed');

const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({channel:'msedge',...(process.env.TEST_PROXY?{proxy:{server:process.env.TEST_PROXY}}:{})});
 try{
 const p=await b.newPage({viewport:{width:375,height:812},isMobile:true,hasTouch:true});
 const errors=[]; p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(15000);
 await p.goto(process.argv[2]||pathToFileURL(path.resolve('dist/index.html')).href,{waitUntil:'domcontentloaded'});
 await p.click('button[data-go="recordings"]');
 const players=p.locator('audio[data-live-audio]');
 assert.equal(await players.count(),17);
 const durations=await players.evaluateAll(nodes=>Promise.all(nodes.map(a=>new Promise((resolve,reject)=>{
  assertSameOrigin();
  function assertSameOrigin(){if(new URL(a.src).origin!==location.origin)throw Error(a.src)}
  a.onloadeddata=()=>resolve(a.duration);
  a.onerror=()=>reject(Error(a.src));a.preload='auto';a.load();
 }))));
 assert(durations.every(t=>t>0));
 console.log('Decoded',durations.length,'clips');
 const ready=await players.first().evaluate(async a=>{a.muted=true;await a.play();return !a.paused});
 assert(ready);
 await p.click('[data-live-example-toggle]');assert.equal(await players.count(),0);
 await p.click('[data-live-example-toggle]');assert.equal(await players.count(),17);
 for(const page of ['words','grammar','practice']){
  await p.evaluate(page=>go(page),page);
  if(page==='practice')await p.click('[data-practice-mode="live"]');
  assert(await players.count()>0);console.log(page,await players.count());
 }
 assert.deepEqual(errors,[]);
 if(!process.argv[2]){
  await p.goto(pathToFileURL(path.resolve('MY-Korean.html')).href);
  await p.evaluate(()=>go('words'));assert.equal(await players.count(),0);
 }
 }finally{await b.close()}
})();

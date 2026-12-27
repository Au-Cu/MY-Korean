const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try{
 const p=await b.newPage();
 await p.clock.install({time:new Date(2026,11,27,23,59,54)});
 await p.clock.pauseAt(new Date(2026,11,27,23,59,57));
 await p.setContent('<div class="top-right"></div>');
 await p.evaluate(()=>{window.clockAccount={owner:'a',records:[],sync:async v=>window.latest=v}});
 await p.addScriptTag({path:'dist/study-time.js'});
 await p.clock.runFor(5000);
 await p.evaluate(()=>window.dispatchEvent(new Event('blur')));
 const v=await p.evaluate(()=>window.latest);
 assert.equal(v.total,5000);assert.equal(v.today,2000);assert.equal(v.day,'2026-12-28');
 await p.clock.runFor(10000);assert.equal(await p.locator('.study-time').textContent(),'今日 00:00:02');
 console.log('Midnight rollover, save on blur and background pause passed');
 }finally{await b.close()}
})();

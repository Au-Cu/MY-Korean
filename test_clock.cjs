const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try{
 const p=await b.newPage();
 await p.clock.install({time:new Date(2026,11,27,23,59,54)});
 await p.clock.pauseAt(new Date(2026,11,27,23,59,57));
 await p.setContent('<div class="top-right"></div>');
 await p.evaluate(()=>{window.clockAccount={owner:'a',records:[{name:'clock:previous',value:JSON.stringify({day:'2026-11-30',total:90000,today:60000})}],sync:async v=>window.latest=v}});
 await p.addScriptTag({path:'dist/study-time.js'});
 await p.clock.runFor(5000);
 await p.evaluate(()=>window.dispatchEvent(new Event('blur')));
 const v=await p.evaluate(()=>window.latest);
 assert.equal(v.total,5000);assert.equal(v.today,2000);assert.equal(v.day,'2026-12-28');
 await p.clock.runFor(10000);assert.equal(await p.locator('.study-time').textContent(),'今日 00:00:02');
 assert.deepEqual(v.days,{'2026-12-27':3000,'2026-12-28':2000});
 await p.evaluate(()=>document.querySelector('.study-time').click());
 assert.deepEqual(await p.locator('.daily b').allTextContents(),['00:00:02','00:00:03']);
 await p.locator('.daily select').selectOption('2026-11');
 assert.equal(await p.locator('.daily b').textContent(),'00:01:00');
 assert.match(await p.locator('.unassigned').textContent(),/00:00:30/);
 console.log('Midnight rollover, save on blur and background pause passed');
 }finally{await b.close()}
})();

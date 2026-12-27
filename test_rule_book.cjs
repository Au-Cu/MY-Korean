const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path');
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try{
 const p=await b.newPage({viewport:{width:320,height:820}});p.setDefaultTimeout(3500);
 const saved=new Map();
 p.on('pageerror',console.error);
 await p.route('https://test.invalid/**',r=>{
 const url=new URL(r.request().url()).pathname;
 if(url==='/api/clock')return r.fulfill({json:{ok:true}});if(url==='/api/me')return r.fulfill({json:{user:{name:'test',id:1},records:[...saved.values()]}});
 if(url==='/api/save'){const {key,value,rev}=r.request().postDataJSON();saved.set(key,{name:key,value,revision:rev+1});return r.fulfill({json:{rev:rev+1}})}
 return r.fulfill({path:path.join('cloud-dist',url==='/'?'study.html':url)});
 });
 await p.goto('https://test.invalid/');
 await p.waitForFunction(()=>typeof unitPage==='function');
 await p.evaluate(()=>{state.mode='system';state.page='system';state.unit=42;render()});
 assert.equal(await p.locator('.rule-pair .rule-save').count(),7);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await p.locator('.rule-save').nth(2).click();
 await p.waitForFunction(()=>document.querySelector('#sync').textContent.includes('已同步'));
 assert.deepEqual(JSON.parse(saved.get('my-book').value).map(([id])=>id),['r-42-2']);
 await p.reload();await p.waitForFunction(()=>typeof unitPage==='function');
 await p.click('#mybook');await p.click('#book p button:first-child');
 await p.waitForSelector('.rule-save[aria-pressed=true]');
 await p.click('#mybook');await p.click('#book p button:last-child');
 assert.equal(await p.locator('.rule-save[aria-pressed=true]').count(),0);
 await p.click('#closebook');await p.evaluate(()=>{state.unit=1;render()});
 await p.locator('.ending-lab summary').nth(0).click();
 await p.click('.bookbtn[data-book="e-1-9"]');
 await p.waitForFunction(()=>document.querySelector('#sync').textContent.includes('已同步'));
 assert.deepEqual(JSON.parse(saved.get('my-book').value).map(([id])=>id),['e-1-9']);
 await p.reload();await p.waitForFunction(()=>typeof unitPage==='function');
 await p.click('#mybook');await p.click('#book p button:first-child');
 await p.waitForSelector('details[open] [data-book="e-1-9"][aria-pressed=true]');
 assert.equal(await p.locator('.end-row .right-choice').count(),0);
 await p.locator('.end-row').nth(9).locator('[data-ending=yes]').click();
 await p.click('.bookbtn[data-book="e-1-9"]');
 assert.equal(await p.locator('.end-row .right-choice').count(),1);
 await p.evaluate(()=>{state.unit=45;render()});
 await p.locator('.phon-drills summary').nth(1).click();
 await p.click('.bookbtn[data-book="p-45-삶"]');
 await p.waitForFunction(()=>document.querySelector('#sync').textContent.includes('已同步'));
 assert.deepEqual(JSON.parse(saved.get('my-book').value).map(([id])=>id),['p-45-삶']);
 await p.reload();await p.waitForFunction(()=>typeof unitPage==='function');
 await p.click('#mybook');await p.click('#book p button:first-child');
 await p.waitForSelector('details[open] .bookbtn[data-book="p-45-삶"][aria-pressed=true]');
 assert.equal(await p.locator('[data-drill="p-45-삶"] .phon-answer').isVisible(),false);
 await p.click('.bookbtn[data-book="p-45-삶"]');
 await p.evaluate(()=>{state.unit=42;render()});
 await p.click('[data-drill="p-42-국"] .lookup');
 await p.click('.lex-save');
 await p.waitForSelector('.lex-save[aria-pressed=true]');
 await p.click('.lex-card form button');
 await p.click('.vocab-row .lookup');await p.click('.lex-save');
 await p.waitForFunction(()=>document.querySelector('#sync').textContent.includes('已同步'));
 assert.deepEqual(JSON.parse(saved.get('my-book').value).map(([id])=>id),['k-국','k-밖']);
 await p.reload();await p.waitForFunction(()=>typeof unitPage==='function');
 for(const word of ['밖','국']){
   await p.click('#mybook');
   await p.click('#book p button:first-child');
   assert.equal(await p.locator('.lex-orb b').textContent(),word);
   await p.click('.lex-save[aria-pressed=true]');await p.click('.lex-card form button');
 }
 await p.waitForFunction(()=>document.querySelector('#sync').textContent.includes('已同步'));
 assert.deepEqual(JSON.parse(saved.get('my-book').value).map(([id])=>id),[]);
 console.log('rule save, reload, jump, remove passed');
 }finally{await b.close()}
})();

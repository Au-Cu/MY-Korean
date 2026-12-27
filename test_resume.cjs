const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try{
 const p=await b.newPage({viewport:{width:375,height:812},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
 await p.goto(pathToFileURL(path.resolve(process.argv[2]||'dist/index.html')).href);
 await p.evaluate(()=>{state.mode='system';localStorage.setItem('my-learning-mode','system');go('system')});
 const button=p.locator('[data-resume]');
 assert.equal(await button.getAttribute('data-resume'),'0');
 await p.evaluate(()=>{systemDone=[0,43];render()});
 assert.equal(await button.getAttribute('data-resume'),'42');
 await button.click();await p.waitForSelector('.phon-drills');
 await p.evaluate(()=>{const q=document.querySelector('[data-drill="p-42-달"]');q.closest('details').open=true;q.scrollIntoView()});
 await p.reload();
 assert.equal(await button.getAttribute('data-resume'),'42');
 await button.click();
 const check=()=>p.evaluate(()=>{const q=document.querySelector('[data-drill="p-42-달"]');return q.closest('details').open&&Math.abs(q.getBoundingClientRect().top-100)<5});
 assert(await check());
 await p.evaluate(()=>document.querySelector('[data-course-home]').click());
 await p.setViewportSize({width:430,height:820});await button.click();assert(await check());
 assert.deepEqual(errors,[]);console.log('First unfinished, reload, group and position restoration passed');
 }finally{await b.close()}
})();

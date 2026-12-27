const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try{
 const p=await b.newPage({viewport:{width:320,height:768},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(pathToFileURL(path.resolve(process.argv[2]||'dist/index.html')).href);
 const report=await p.evaluate(()=>{
 const problems=[];state.mode='system';go('system');let total=0;
 for(let i=42;i<59;i++){
  state.unit=i;render();
  const lab=document.querySelector('.phon-drills');
  if(!lab)throw Error('missing '+i);
  lab.querySelectorAll('details').forEach(d=>d.open=true);
  for(const q of lab.querySelectorAll('.phon-question')){
   total++;
   const task=soundTasks.get(q.dataset.drill);
   q.querySelector('.lookup').click();
   const card=document.querySelector('.lex-card');
   if(!card||/undefined|NaN/.test(card.textContent))problems.push(task.word);
   card?.remove();
   if(!recordedSpeech[task.word])problems.push(task.word);
   for(const val of [task.wrong,task.answer]){
    q.querySelector('[data-reading-choice="'+val+'"]').click();
    if(q.dataset.done!==(val===task.answer?'yes':'no')||q.querySelector('.phon-answer').hidden)problems.push(task.word);
   }
  }
  if(document.documentElement.scrollWidth>innerWidth+1)problems.push('width '+i);
  lab.querySelector('[data-drill-reset]').click();
  if(lab.querySelector('[data-done]'))problems.push('reset '+i);
 }
 state.unit=45;render();
 return {problems,total,groups:soundGroups.size,first:soundGroups.get(45)[0].items.length};
 });
 console.log(report);assert.equal(report.groups,17);assert.equal(report.first,6);assert.deepEqual(report.problems,[]);
 if(process.env.PREVIEW)await p.locator('.phon-drills details').first().screenshot({path:'.wrangler/phon.png'});
 await p.waitForTimeout(1200);
 const clock=()=>p.locator('.study-time').textContent();
 const t=await clock();assert(!t.endsWith('00:00:00'));
 await p.evaluate(()=>window.dispatchEvent(new Event('blur')));
 const stopped=await clock();await p.waitForTimeout(1200);assert.equal(await clock(),stopped);
 await p.evaluate(()=>window.dispatchEvent(new Event('focus')));
 await p.waitForFunction(t=>document.querySelector('.study-time').textContent!==t,stopped,{timeout:3500});
 await p.click('.study-time');await p.click('.time-panel .secondary');
 const pause=await clock();await p.reload();assert.equal(await clock(),pause);
 assert.deepEqual(errors,[]);console.log('Focus, blur, pause and reload passed');
 }finally{await b.close()}
})();

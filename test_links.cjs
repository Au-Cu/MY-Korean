const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'msedge'});
try{
 const p=await b.newPage({viewport:{width:375,height:812}});p.setDefaultTimeout(4000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.argv[2]||require('url').pathToFileURL(process.cwd()+'/dist/index.html').href);
 await p.evaluate(()=>{state.mode='system';state.unit=1;state.page='system';render()});
 const box=p.locator('.reading-steps').first();await box.locator('summary').click();
 for(const id of [2,4,1]){
  const link=box.locator('[data-explain="'+id+'"]').first();await link.scrollIntoViewIfNeeded();
  const pos=await p.evaluate(()=>scrollY);await link.click();
  assert.equal(await p.evaluate(()=>state.unit),id);
  await p.click('.return-example');
  assert(await box.evaluate(x=>x.open));
  assert(Math.abs(await p.evaluate(()=>scrollY)-pos)<4);
 }
 assert.equal(await p.locator('.rule-pair .derive').count(),4);
 if(process.env.PREVIEW)await box.screenshot({path:'.wrangler/detail.png'});
 const audit=await p.evaluate(()=>{
  const problems=[];
  for(let i=0;i<8;i++){
   const d=document.createElement('div');d.innerHTML=concertRule(i,'');
   for(const r of d.querySelectorAll('dt'))if(!r.textContent.includes(' · '))problems.push(r.textContent);
  }
  for(const page of ['words','grammar','builder','system']){
   state.mode=['words','grammar'].includes(page)?'concert':'system';state.page=page;
   for(const unit of page==='system'?lessonOrder:[null]){
    state.unit=unit;render();
    for(const a of document.querySelectorAll('[data-explain]')){
     if(!course[+a.dataset.explain]||a.textContent.includes('↗')||getComputedStyle(a,'::after').content.includes('↗'))problems.push(a.textContent);
    }
    for(const r of document.querySelectorAll('.rule-pair'))if(!r.querySelector('dd').textContent.trim())problems.push(r.textContent);
   }
  }
  return problems;
 });
 assert.deepEqual(audit,[]);
 assert.deepEqual(errors,[]);
 console.log('Grammar links, steps and return position passed');
}finally{await b.close()}})();

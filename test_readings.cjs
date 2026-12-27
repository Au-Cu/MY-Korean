const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const corpus=require('./word-source.cjs');
(async()=>{
 const b=await chromium.launch({channel:'msedge'});
 try{
 const p=await b.newPage({viewport:{width:375,height:800},isMobile:true,hasTouch:true});
 p.on('pageerror',e=>console.log(e.message));
 await p.goto(pathToFileURL(path.resolve(process.argv[2]||'dist/index.html')).href);
 const report=await p.evaluate(texts=>{
 const errors=[];let vocab=0;
 for(const text of texts){
  const el=document.createElement('div');readingSteps.attach(el,text);
  if(!el.querySelector('summary')||/undefined|NaN/.test(el.textContent))errors.push(text);
 }
 state.mode='system';go('system');
 for(let i=0;i<course.length;i++){
  state.unit=i;render();
  const nodes=document.querySelectorAll('.vocab-row .lookup');
  if(nodes.length!==course[i].vocab.length)errors.push([i,nodes.length]);
  for(const node of nodes){
   node.click();const card=document.querySelector('.lex-card');
   if(!card?.querySelector('.lex-orb small')||!card.querySelector('.lex-rr')?.textContent.includes('[')||card.scrollWidth>card.clientWidth+1)errors.push(node.textContent);
   card?.remove();vocab++;
  }
  if(document.querySelectorAll('.example .roman,.auto-live-example .roman').length!==document.querySelectorAll('.reading-steps').length)errors.push('missing steps '+i);
 }
 state.mode='concert';go('words');
 const live=document.querySelector('.auto-live-example');
 if(!live||live.closest('article').querySelector('.example'))errors.push('live priority');
 if(!document.querySelector('.example .reading-steps'))errors.push('fallback');
 for(const page of ['grammar','words','builder']){
  go(page);
  for(const el of document.querySelectorAll('.example .roman,.featured .roman,.auto-live-example .roman'))if(!el.querySelector('summary'))errors.push(page);
 }
 state.mode='system';go('system');state.unit=1;render();
 document.querySelectorAll('.reading-steps').forEach(x=>x.open=true);
 if(!document.body.textContent.includes('가아요'))errors.push('contraction');
 if(!readingSteps.analyze('마이입니다')[0].rr.endsWith('imnida'))errors.push('nasal');
 return {vocab,count:texts.length,errors};
 },corpus.texts);
 console.log(report);
 if(process.env.PREVIEW){
 await p.locator('.unit-example').last().screenshot({path:'.wrangler/steps.png'});
 await p.evaluate(()=>{state.unit=42;render()});
 await p.locator('.vocab-row .lookup').first().click();
 await p.locator('.lex-card').screenshot({path:'.wrangler/lex.png'});
 }
 assert.deepEqual(report.errors,[]);
 }finally{await b.close()}
})();

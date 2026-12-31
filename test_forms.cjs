const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'msedge'});
try{
const p=await b.newPage({viewport:{width:375,height:812},isMobile:true,hasTouch:true});
p.setDefaultTimeout(4500);const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(process.argv[2]||require('url').pathToFileURL(process.cwd()+'/dist/index.html').href);
await p.evaluate(()=>{state.mode='system';state.unit=3;state.page='system';render()});
assert.deepEqual(await p.locator('.rule-group-title').allTextContents(),['是 · 이다','不是 · 아니다']);
assert(!/이었어요|였어요|아니었어요/.test(await p.locator('.rule-sheet').textContent()));
if(process.env.PREVIEW)await p.locator('.rule-sheet').screenshot({path:'.wrangler/group.png'});
await p.click('.past-link');assert.equal(await p.evaluate(()=>state.unit),6);
assert.match(await p.locator('.rule-grid').last().textContent(),/아니었어요/);
await p.evaluate(()=>{state.unit=3;render()});
await p.locator('.auto-live-example .lookup').first().click();
assert.match(await p.locator('.lex-origin').textContent(),/안녕하다.*安寧/);
if(process.env.PREVIEW)await p.locator('.lex-card').screenshot({path:'.wrangler/origin.png'});
await p.click('.lex-card form button');await p.locator('.lex-card').waitFor({state:'detached'});
await p.locator('.reading-steps summary').first().click();
const greeting=p.locator('.reading-steps [data-explain="24"]').first();
assert.equal(await greeting.locator('li').count(),7);
await greeting.click();assert.equal(await p.evaluate(()=>lessonNumber(state.unit)),42);
await p.click('.return-example');
await p.evaluate(()=>openLexCard('지금','지금','',true));
assert.match(await p.locator('.lex-origin').textContent(),/只今/);
assert.equal(await p.evaluate(()=>cardOrigin('이','이',false)),'');
const sections=await p.evaluate(()=>{
 const el=document.createElement('div');readingSteps.attach(el,'고생하셨다는 말을');
 return [...el.querySelectorAll('.reading-note a')].map(a=>[a.dataset.explain,a.textContent]);
});
assert.deepEqual(sections.slice(0,3).map(s=>s[0]),['24','33','53']);
assert.match(sections[0][1],/고생하시었 → 고생하셨/);
assert.match(sections[1][1],/다고 하는/);
assert.match(sections[2][1],/셛따/);
assert.equal(await p.evaluate(()=>cardOrigin('강이','강이',true).includes('江')),true);
const thanks=await p.evaluate(()=>{
 const el=document.createElement('div');readingSteps.attach(el,'이렇게 반갑게 맞아주셔서 너무너무 감사합니다.');
 return [...el.querySelectorAll('.reading-note a')].map(a=>[a.dataset.explain,a.textContent]);
});
for(const [id,t] of [['9','맞아주다'],['24','주 + 시 → 주시-'],['10','주시어서 → 주셔서']])
 assert(thanks.some(([i,s])=>i===id&&s.includes(t)),t);
const connected=await p.evaluate(()=>{
 const el=document.createElement('div');
 readingSteps.attach(el,'즐기려면 안전하게 즐겨야 되겠죠?');
 return [...el.querySelectorAll('.reading-note a')].map(a=>[a.dataset.explain,a.textContent]);
});
for(const [id,term] of [['27','즐기어야'],['7','되겠지요'],['53','되겓쪼'],['27','注意安全']])
 assert(connected.some(([i,t])=>i===id&&t.includes(term)),term);
await p.click('.lex-card form button');await p.locator('.lex-card').waitFor({state:'detached'});
for(const [word,origin] of Object.entries({디자인:'design',멜로디도:'melody',투어의:'tour',팬:'fan',컨디션:'condition',텐션이:'tension',마이예요:'MY',지금:'只今',오늘:''})){
 await p.evaluate(w=>openLexCard(wordData.index[w],w,'',false),word);
 const tag=origin==='MY'?'专名':origin==='只今'?'汉源词':origin?'英源词':'';
 assert.equal((await p.locator('.lex-origin').allTextContents()).join(''),tag+origin,word);
 assert(await p.locator('.lex-card').evaluate(e=>e.scrollWidth<=e.clientWidth));
 await p.click('.lex-card form button');await p.locator('.lex-card').waitFor({state:'detached'});
}
assert.deepEqual(errors,[]);
console.log('Lesson groups, past link, honorific and Hanja cards OK');
}finally{await b.close()}})();

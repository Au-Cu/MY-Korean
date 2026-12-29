const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({channel:'msedge'});try{
const p=await b.newPage({viewport:{width:320,height:720},isMobile:true,hasTouch:true});
p.setDefaultTimeout(4000);
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(process.argv[2]||require('url').pathToFileURL(process.cwd()+'/dist/index.html').href);
await p.evaluate(()=>{
state.mode='system';go('system');
for(const i of lessonOrder){
 state.unit=i;render();
 const example=[...document.querySelectorAll('.unit .kr')].map(x=>x.textContent).join(' ');
 for(const target of ({3:['예요'],9:['주세요'],10:['서'],11:['거예요','같이'],26:['보세요'],29:['보다'],44:['밭 아래'],58:['좋습니다']})[i]||[])if(!example.includes(target))throw Error(i+' '+example);
 if(!example||document.documentElement.scrollWidth>innerWidth)throw Error('layout '+i+' '+example);
 if([9,10,26].includes(i)){
 const rows=document.querySelectorAll('.targeted .end-row');
 if(!rows.length)throw Error('rows');
 for(const row of rows){
 row.querySelector('[data-ending=yes]').click();
 if(row.querySelector('.end-result').hidden||!recordedSpeech[row.querySelector('[data-speak]').dataset.speak])throw Error('feedback '+i);
 }}
}
state.unit=3;render();
if(!document.querySelector('.rule-grid').textContent.includes('입니다'))throw Error('formal');
});
await p.click('[data-open-lessons]');
assert.equal(await p.locator('.lesson-drawer [data-unit]').count(),59);
assert.equal(await p.locator('.lesson-drawer [aria-current]').getAttribute('data-unit'),'3');
assert(await p.locator('.lesson-drawer [aria-current]').evaluate(e=>e.getBoundingClientRect().top>30&&e.getBoundingClientRect().bottom<innerHeight));
for(const width of [375,390,430,768,1280,320]){
 await p.setViewportSize({width,height:720});
 assert(await p.locator('.lesson-drawer nav').evaluate(nav=>{
  const rows=[...nav.children];
  return Math.abs(nav.closest("dialog").offsetWidth-Math.min(320,Math.max(240,innerWidth*.7)))<=1 && nav.scrollWidth<=nav.clientWidth && nav.scrollHeight>nav.clientHeight &&
    rows.every((r,i)=>(!i||r.offsetTop>=rows[i-1].offsetTop+rows[i-1].offsetHeight)&&
      (!r.matches('button')||r.offsetWidth>=nav.clientWidth-1&&r.scrollWidth<=r.clientWidth&&r.offsetHeight===48));
 }), 'vertical drawer at '+width);
}
await p.click('.lesson-drawer [data-unit="11"]');
await p.waitForFunction(()=>state.unit===11);
await p.click('[data-course-home]');
assert(await p.locator('.course-card[data-unit="11"]').evaluate(e=>Math.abs(e.getBoundingClientRect().top+e.offsetHeight/2-(innerHeight-parseFloat(getComputedStyle(document.documentElement).scrollPaddingBottom))/2)<5));
assert.deepEqual(errors,[]);console.log('59 lessons, drills, navigation OK');
}finally{await b.close()}})()

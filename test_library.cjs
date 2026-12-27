const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'msedge'});
 try{
 const p=await browser.newPage({viewport:{width:375,height:812},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(4000);
 const old=['w-0','k-국','g-1','c-1','e-1-9','p-45-삶','r-42-2'];
 let value=JSON.stringify(old),rev=1;
 await p.route('https://test.invalid/**',r=>{
 const url=new URL(r.request().url()).pathname;
 if(url==='/api/clock')return r.fulfill({json:{ok:true}});
 if(url==='/api/me')return r.fulfill({json:{user:{id:1,name:'test'},records:[{name:'my-book',value,revision:rev}]}});
 if(url==='/api/save'){const data=r.request().postDataJSON();if(data.key==='my-book')value=data.value;return r.fulfill({json:{rev:++rev}})}
 return r.fulfill({path:path.join('cloud-dist',url==='/'?'study.html':url)});
 });
 const open=async()=>{await p.waitForFunction(()=>typeof unitPage==='function');await p.click('#mybook')};
 await p.goto('https://test.invalid/');await open();
 assert.equal(await p.locator('#list p').count(),7);
 assert.deepEqual(JSON.parse(value),old);
 await p.click('#closebook');
 await p.evaluate(()=>{state.mode='system';state.unit=42;state.page='system';render()});
 await p.click('.bookbtn[data-book="r-42-1"]');
 await p.waitForFunction(()=>document.querySelector('#sync').textContent.includes('已同步'));
 const saved=JSON.parse(value);assert(saved.slice(0,-1).every(x=>x[1]===0));assert(saved.at(-1)[1]>0);
 const today=Date.now();
 value=JSON.stringify([...saved,['k-밖',today-86400000],['k-앞',today-172800000],['k-옷',today-172800001]]);
 await p.reload();await open();
 if(process.env.PREVIEW)await p.locator('#book').screenshot({path:'.wrangler/library.png'});
 assert.equal(await p.locator('#list details').count(),3);
 const check=async id=>assert.equal(await p.locator('#list p button:last-child').first().getAttribute('data-book'),id);
 await check('r-42-1');
 await p.selectOption('#book-sort','asc');await check('w-0');
 await p.selectOption('#book-kind','k');await check('k-국');
 assert.equal(await p.locator('#book-day option').count(),4);await p.selectOption('#book-day',{index:1});
 await p.fill('#book-query','外面');assert.equal(await p.locator('#list p').count(),0);
 await p.selectOption('#book-day','');await check('k-밖');
 await p.fill('#book-query','국');await check('k-국');
 await p.click('#book-reset');await p.selectOption('#book-sort','abc');assert.equal(await p.locator('#list details').count(),0);
 await p.click('#book-reset');await p.click('#list details:first-child summary');
 assert.equal(await p.locator('#list details:first-child p').first().isVisible(),false);
 await p.click('#book-reset');
 await p.evaluate(()=>{const items=course.flatMap((c,n)=>c.guide.rows.map((_,j)=>['r-'+n+'-'+j,Date.now()]));accountStore.setItem('my-book',JSON.stringify(items));showBook()});
 assert((await p.locator('#list p').count())>200);
 for(const width of [320,375,430,768,1280]){
 await p.setViewportSize({width,height:812});
 assert(await p.evaluate(()=>['book','list'].every(id=>document.getElementById(id).scrollWidth<=document.getElementById(id).clientWidth+1)));
 }
 await p.evaluate(()=>elBy('list').scrollTop=3000);await p.waitForTimeout(100);
 await p.evaluate(()=>elBy('list').querySelectorAll('p button:last-child')[35].click());
 assert(await p.evaluate(()=>elBy('list').scrollTop>2800));
 assert.deepEqual(errors,[]);console.log('Legacy migration, seven types, date groups, search, sorting and large sets passed');
 }finally{await browser.close()}
})();

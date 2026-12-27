const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({channel:process.env.TEST_BROWSER||'msedge'});
 try{
 const p=await b.newPage({isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',err=>errors.push(err.message));
 await p.goto(pathToFileURL(path.resolve(process.argv[2]||'dist/index.html')).href,{waitUntil:'domcontentloaded'});
 for(const width of [320,375,430,768,1280]){
 await p.setViewportSize({width,height:820});
 const result=await p.evaluate(()=>{
  const fails=[];let sounds=0;
  function audit(label,num){
   const all=document.querySelectorAll('.rule-sheet');
   if(all.length!==num)fails.push([label,'guides',all.length]);
   if(document.documentElement.scrollWidth>innerWidth+1)fails.push([label,'width',document.documentElement.scrollWidth]);
   for(const el of document.querySelectorAll('button.sound,button.mini-sound')){
    const r=el.getBoundingClientRect();if(!r.width)continue;sounds++;
    if(r.width!==r.height||r.width<44||r.right>innerWidth+1)fails.push([label,r.width,r.height,r.right]);
   }
  }
  state.mode='system';go('system');
  for(let i=0;i<course.length;i++){state.unit=i;render();document.querySelectorAll('details').forEach(d=>d.open=true);audit(i+1,1)}
  go('builder');for(let j=0;j<builds.length;j++){buildType=j;render();audit('builder'+j,1)}
  state.mode='concert';go('grammar');audit('grammar',grammar.length);go('words');audit('words',0);go('practice');audit('practice',0);
  return {fails,sounds};
 });console.log(width,result.sounds,result.fails.slice(0,6));if(result.fails.length)process.exitCode=1;
 }
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
})()

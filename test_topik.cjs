const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync('dist/'+f+'.js','utf8');
const app=read('app'), start=app.indexOf('const shuffle = (() =>');
const ctx={render(){},audio:s=>s,state:{},document:{addEventListener(){},querySelector(){return null}},localStorage:{getItem(){return null},setItem(){}}};
const api=vm.runInNewContext(app.slice(start,app.indexOf('})();',start)+5)+'\n'+read('curriculum')+'\n'+read('speech')+'\n'+read('system')+'\n;({gradeMessage,writeLines,pastPapers,examPage,examAction,topikBank,recordedSpeech,current:()=>examRun})',ctx);
const {examPage:page,examAction:act,topikBank:bank,current}=api;
assert.equal(bank.length,48);
assert.equal(new Set(bank.map(q=>q.ko)).size,48);
for(const q of bank){
 assert.equal(new Set(q.choices).size,4);
 assert(fs.statSync('dist/'+api.recordedSpeech[q.ko]).size>1000);
}
for(let n=0;n<6;n++)for(const k of ['L','R','M']){
 act(k+n);assert.equal(current().ids.length,k==='M'?8:4);
}
act('all');
for(let i=0;i<48;i++){
 const q=bank[current().ids[i]];
 assert.equal(page().includes(q.ko),q.kind==='阅读');
 act(i?'A0':'A1');act('A0');assert(page().includes(q.why));act('next');
}
assert(page().includes('47 / 48'));act('errors');assert.equal(current().ids.length,1);
act('A0');act('next');act('home');assert(page().includes('暂无错题'));
for(let i=0;i<4;i++){act('W'+i);assert(page().includes('textarea'))}
console.log('48 items, audio, six levels, review and four writing tasks passed');

assert.equal((api.pastPapers().match(/TWSTDY0090/g)||[]).length,12);
assert.match(api.gradeMessage(['80','60'],1),/2 级/);
assert.match(api.gradeMessage(['80','70','80'],2),/6 级/);
assert.match(api.gradeMessage(['80','','80'],2),/缺科/);
assert.match(api.gradeMessage(['101','0'],1),/整数/);
for(let i=0;i<4;i++)for(const line of api.writeLines(i))assert(api.recordedSpeech[line]);
assert(api.writeLines(2).join(' ').length>=200);
assert(api.writeLines(3).join(' ').length>=600);

const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const handlers={};
const elements=new Map();
function element(selector){
  if(!elements.has(selector))elements.set(selector,{innerHTML:'',textContent:'',hidden:true,dataset:{},classList:{toggle(){},add(){}}});
  return elements.get(selector);
}
const ctx={console,Math,JSON,localStorage:{getItem(){return null},setItem(){}},
  document:{body:{dataset:{}},querySelector:element,querySelectorAll(){return []},
            addEventListener(name,cb){handlers[name]=cb}},
  scrollTo(){},renderAutoExamples(){return ''},autoExampleControls(){return ''}};
ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(fs.readFileSync('dist/auto-concert-examples.js','utf8'),ctx);
ctx.autoLiveAudioEnabled=()=>true;
const source=fs.readFileSync('dist/app.js','utf8');
const api=vm.runInContext(source+'\n({state,words,practicePage,resetQuiz})',ctx);
assert.equal(api.words[17][1],'오늘');
assert.equal(api.words[30][1],'일어나다');
api.state.page='practice';
let html=api.practicePage();
assert(html.includes('听音辨词') && html.includes('data-practice-mode="sentence"'));
function click(dataset,attrs=[]){handlers.click({target:{closest:()=>({dataset,hasAttribute:k=>attrs.includes(k),classList:{add(){}}})}})}
click({practiceMode:'sentence'});
html=api.practicePage();
assert(html.includes('听音辨句') && html.includes('选出整句的意思'));
assert.equal(api.state.quiz,0);
for(const question of api.state.questions){
  assert.equal(question.options.length,4);
  assert(question.options.includes(question.i));
  assert.equal(new Set(question.options.map(i=>api.words[i][6])).size,4);
}
const q=api.state.questions[0], expected=api.words[q.i];
assert(html.includes('data-speak="'+expected[4]+'"'));
click({answer:String(q.i)});
assert(element('.feedback').textContent.includes(expected[4]));
assert(element('.feedback').textContent.includes(expected[6]));
assert.equal(element('[data-next]').hidden,false);
click({practiceMode:'word'});
assert(api.practicePage().includes('听音辨词'));
assert.equal(api.state.answered,false);
click({practiceMode:'live'});
html=api.practicePage();
assert(html.includes('现场辨句') && html.includes('data-live-audio') && html.includes('合成对照'));
assert(!html.includes('成员、内容与音质未经听辨'));
for(const question of api.state.questions){
  assert.equal(new Set(question.options.map(i=>ctx.autoConcertExamples[i].zh)).size,4);
}
const liveQuestion=api.state.questions[0], liveExpected=ctx.autoConcertExamples[liveQuestion.i];
click({answer:String(liveQuestion.i)});
assert(element('.feedback').textContent.includes(liveExpected.text));
assert(element('.feedback').textContent.includes(liveExpected.zh));
ctx.autoLiveAudioEnabled=()=>false;
assert(api.practicePage().includes('现场音频已关闭'));
assert(api.practicePage().includes('合成对照'));
assert(!api.practicePage().includes('data-live-audio'));
console.log('Word, sentence and live-candidate listening modes, distinct answers and feedback passed');


const fs=require('fs'),vm=require('vm'),r=f=>fs.readFileSync('dist/'+f+'.js','utf8');
let ctx={state:{},window:{},localStorage:{getItem(){}},JSON};
let {words,grammar,course,builds}=vm.runInNewContext(r('app').split('const names=')[0]+r('curriculum')+r('system').split('function systemPage()')[0]+';({words,grammar,course,builds})',ctx);
vm.runInNewContext(r('auto-concert-examples'),ctx);
const texts=[...words.map(w=>w[4]),...grammar.map(g=>g[5]),...course.flatMap(c=>c.examples.map(x=>x[0])),...builds.flatMap(b=>b.items.map(x=>x[1])),...ctx.window.autoConcertExamples.map(x=>x.text)];
let vocab=[...words.map(w=>w.slice(1,4)),...course.filter(c=>!c.soundUnit).flatMap(c=>c.vocab)];
let tokens=[...new Set(texts.join(' ').match(/[가-힣]+/g))];module.exports={texts,vocab,tokens,course};




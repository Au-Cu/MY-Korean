const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');

const course=vm.runInNewContext(fs.readFileSync('dist/curriculum.js','utf8')+'\ncourse');
const speech=vm.runInNewContext(fs.readFileSync('dist/speech.js','utf8')+'\nrecordedSpeech');
const buildSource=fs.readFileSync('dist/system.js','utf8').split('function systemPage()')[0];
const builds=vm.runInNewContext(buildSource+'\nbuilds',{course,state:{},localStorage:{getItem(){return null}},JSON});
assert(course.length>=42);
assert(builds.length>=8);
assert.equal(new Set(course.map(unit=>unit.title)).size,course.length);
for (const unit of course) {
  assert(unit.title && unit.sub && unit.rule && unit.detail && unit.feedback);
  assert(unit.options.length>=2 && Number.isInteger(unit.answer) && unit.answer>=0 && unit.answer<unit.options.length);
  assert(unit.vocab.length && unit.examples.length);
  for (const item of [...unit.vocab,...unit.examples]) {
    assert(item[0] && item[1] && item[2]);
    const asset=speech[item[0]];
    assert(/^audio\/[a-f0-9]{16}\.mp3$/.test(asset || ''),'Missing recorded reading: '+item[0]);
    const data=fs.readFileSync('dist/'+asset);
    assert(data.length>=1000 && (data.subarray(0,3).toString('ascii')==='ID3' || (data[0]===255 && (data[1]&224)===224)));
  }
  for (const example of unit.examples) assert(['普通语境','演唱会语境','real2026'].includes(example[3]));
}
for (const build of builds) {
  assert(build.title && build.rule && build.hint && build.items.length>=3);
  for(const item of build.items){
    assert(item.length===5 && item.every(Boolean));
    assert(fs.existsSync('dist/'+speech[item[1]]),'Missing builder reading: '+item[1]);
  }
}
for(const sound of '애 에 와 워 외 위 까 따 빠 싸 짜 한 물 밥 한국어 같이'.split(' ')){
  assert(speech[sound] && fs.existsSync('dist/'+speech[sound]),'Missing alphabet reading: '+sound);
}
console.log(course.length+' lessons and '+builds.length+' sentence patterns have recorded Korean readings');


const context={render(){},state:{unit:null},localStorage:{getItem(){return null}},document:{addEventListener(){}},course};
const api=vm.runInNewContext(fs.readFileSync('dist/system.js','utf8')+'\n;({systemPage,writingPanel,writingFeedback})',context);
assert.equal((api.systemPage().match(/class="course-card"/g)||[]).length,course.length);
for(const i of [39,40,41]){
 assert(api.writingPanel(i).includes('<textarea'));
 assert(api.writingFeedback(i,'').includes('尚未'));
 const model=i===41?course[39].examples[1][0]+course[i].examples[0][0]:course[i].examples[i===39?1:0][0];
 assert(api.writingFeedback(i,model).includes('已找到'));
}

assert.equal(course.filter(c=>c.soundUnit).length,17);
for(const c of course.filter(c=>c.soundUnit)){
 for(const [ko,rr,zh,pr] of c.vocab)assert(/^[가-힣· ]+$/.test(pr),ko);
 assert.equal(c.options[c.answer],'['+c.vocab[1][3]+']');
 assert.equal(new Set(c.options).size,c.options.length);
}
for(const i of [1,6])assert(course[i].rule.includes('ㅏ')||course[i].detail.includes('ㅏ'));
assert(course[47].vocab.some(x=>x[0]==='같이'&&x[3]==='가치'));

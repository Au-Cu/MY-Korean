const assert=require('node:assert/strict'),fs=require('fs'),vm=require('vm');
const read=p=>fs.readFileSync('dist/'+p+'.js','utf8');
const course=vm.runInNewContext(read('curriculum')+';course');
for(const [i,c] of course.entries()){
 assert(c.guide?.title && c.guide.rows.length>=2,'Missing decision rows in '+(i+1));
 for(const row of c.guide.rows)assert(row.length===2&&row.every(x=>x.trim()),c.title);
 assert(!/另有规则|另行学习|另外学习|以后再学|要另学|之后再学|先整体记住|逐步积累|需要另学|需单独学习|暂不展开/.test(JSON.stringify(c)),c.title);
}
assert.equal(course[42].guide.rows.length,7);
for(const pair of [['ㅎ','조아요'],['ㄷ','구지'],['ㅌ','바치'],['ㅇ','강이']])assert(course[43].guide.rows.some(r=>pair.every(x=>r.join('').includes(x))));
console.log('Checked structured rules in',course.length,'lessons');

assert.doesNotMatch(JSON.stringify(course[0]),/词尾|助词|词干|은 \/ 는|아요|어요/);

for(const c of course)for(const [condition,example] of c.guide.rows){
 assert(condition.includes(' · '),c.title+' missing condition or rule: '+condition);
 for(const step of example.split(/[。\n，]/)){
  assert(!/^(接|用|加|改成|换成|保留|先去|去掉).* → /.test(step),c.title+' rule used as operand: '+step);
  assert(step.split(' → ').length<=2,c.title+' chained transformations: '+step);
 }
}
assert.equal(course[2].guide.rows[0][1],'학생 + 은 → 학생은');
assert(course[1].guide.rows[0][1].includes('좋 + 아요 → 좋아요'));
console.log(course.flatMap(c=>c.guide.rows).length,'rule examples checked');

for(const c of course)c.guide.rows.forEach(([,example],j)=>{
 if(example.includes('\n'))assert(c.guide.leads?.[j]?.trim(),c.title+' needs an introduction for step '+j);
});

for (const {guide:g} of course) {
 if(!g.split)continue;
 assert.equal(new Set(g.keys).size,g.rows.length);
 for(const [old,children] of Object.entries(g.split)){
  assert(!g.keys.includes(+old));
  assert(children.length>1&&children.every(k=>g.keys.includes(k)));
 }
}

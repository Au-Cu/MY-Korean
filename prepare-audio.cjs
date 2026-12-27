const fs=require('fs'),vm=require('vm'),crypto=require('crypto');
const root=process.cwd()+'/dist/';
let app=fs.readFileSync(root+'app.js','utf8').split('const names=')[0];
let curr=fs.readFileSync(root+'curriculum.js','utf8');
let sys=fs.readFileSync(root+'system.js','utf8').split('function systemPage()')[0];
const ctx={state:{},localStorage:{getItem(){return null}},JSON};vm.createContext(ctx);
const list=vm.runInContext(app+'\n'+curr+'\n'+sys+'\n[...words.flatMap(x=>[x[1],x[4]]),...grammar.map(x=>x[5]),...course.flatMap(x=>[...x.vocab.map(v=>v[0]),...x.examples.map(v=>v[0])]),...builds.flatMap(x=>x.items.map(v=>v[1]))]',ctx);
list.push(...vm.runInNewContext(fs.readFileSync(root+'system.js','utf8').split('// TOPIK UI')[1].split('function examWriting')[0]+';writeTasks.flatMap((_,i)=>writeLines(i))',{topikBank:[]}));
list.push(...vm.runInNewContext(fs.readFileSync(root+'system.js','utf8').split('// TOPIK BANK')[1].split('// TOPIK UI')[0]+';topikBank.map(x=>x.ko)'));
list.push(...'아 야 어 여 오 요 우 유 으 이 가 나 다 라 마 바 사 자 차 카 타 파 하 애 에 와 워 외 위 까 따 빠 싸 짜 한 물 밥 한국어 같이'.split(' '));
list.push(...fs.readFileSync('card-words.txt','utf8').trim().split(/\r?\n/).map(s=>s.split(' ')[0]));
list.push(...Object.values(require('./card-data.json').cards).flatMap(x=>x.slice(2,4)));
list.push('써요','썼어요','돼요','됐어요','되어요','키워요','예뻐요','쉴 거예요');
for(const line of fs.readFileSync(root+'drills.js','utf8').split(/\r?\n/))if(/^[가-힣]/.test(line))list.push(line.split(' ')[0].replaceAll('_',' '));
let unique=[...new Set(list)];let manifest=Object.fromEntries(unique.map(s=>[s,'audio/'+crypto.createHash('sha256').update(s).digest('hex').slice(0,16)+'.mp3']));fs.writeFileSync('audio-list.json',JSON.stringify(manifest));console.log(unique.length+' unique audio clips');





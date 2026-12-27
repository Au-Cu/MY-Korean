const fs=require('fs'),{vocab,tokens,texts}=require('./word-source.cjs');
const lines=p=>fs.readFileSync(p,'utf8').trim().split(/\r?\n/).map(s=>s.split(' '));
const cards=Object.fromEntries(vocab.map(([w,...rest])=>[w,rest])),index={};
for(const [w,rr,cn,...f] of lines('card-words.txt'))cards[w]=[rr,cn,...f];
for(const [w,...forms] of lines('card-forms.txt'))cards[w].push(...forms);
for(const [w,[rr,cn,...forms]] of Object.entries(cards)){
 if(forms.some(f=>/[一-龥]/.test(f)))throw Error('中文混入变形栏 '+w);
 index[w]=w;
 for(const f of forms)index[f]=w;
}
cards['보고 싶다'].push('보고 싶어요','보고 싶었어요');index['한']='하나';const endings={'이거든요':'是……（补充说明）','이니까':'因为是……','이라고':'引用“是……”','인지':'是否是、是什么','이에요':'是……','예요':'是……','입니다':'是……（正式）','뿐만':'不仅','으로':'向、到','에서':'在、从','부터':'从……起','까지':'直到','보다':'比','은':'话题','는':'话题','이':'主语','가':'主语','을':'宾语','를':'宾语','에':'时间或地点','도':'也','만':'只','랑':'和','와':'和','의':'的','들':'复数','밖에':'除……之外（后接否定）'};
const notes={};
for(const t of tokens){
 if(index[t])continue;
 for(const [e,n] of Object.entries(endings)){
  const w=t.slice(0,-e.length);
  if(t.endsWith(e)&&cards[w]){index[t]=w;notes[t]=w+' + '+e+' · '+n;break}
 }
}
console.log('unmapped',tokens.filter(t=>!index[t]));
console.log('extra',vocab.filter(x=>!cards[x[0]]));
fs.writeFileSync('card-data.json',JSON.stringify({cards,index,notes}));

const base=fs.readFileSync('dist/system.js','utf8').split('// WORD CARDS')[0].trimEnd();
if(tokens.some(t=>!index[t]))throw Error('missing card');
fs.writeFileSync('dist/system.js',base+'\n// WORD CARDS\nconst wordData='+JSON.stringify({cards,index,notes})+';\n'+fs.readFileSync('card-ui.js','utf8'));

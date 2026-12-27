const fs=require('fs'),{vocab,tokens,texts,course}=require('./word-source.cjs');
const lines=p=>fs.readFileSync(p,'utf8').trim().split(/\r?\n/).map(s=>s.split(' '));
const cards=Object.fromEntries(vocab.map(([w,...rest])=>[w,rest])),index={};
for(const [w,rr,cn,...f] of lines('card-words.txt'))cards[w]=[rr,cn,...f];
for(const [w,...forms] of lines('card-forms.txt'))cards[w].push(...forms);
// Inflected items link to their dictionary entries, with the surface reading retained.
const surface={};
Object.assign(cards,{
 쓰다:['sseuda','写、使用','써요','썼어요'],값:['gap','价格'],받다:['batta','收、接','받아요','받았어요','받는'],놓다:['nota','放、搁','놓아요','놓았어요','놓는'],
 싫다:['silta','不喜欢、讨厌','싫어요','싫었어요'],많다:['manta','多','많아요','많았어요'],
 굳히다:['guchida','使变硬、巩固','굳혀요','굳혔어요'],밟다:['baptta','踩','밟아요','밟았어요']
});
const aliases={옷이:'옷',밭이:'밭',값이:'값',입니다:'이다',나의:'나',좋습니다:'좋다',반갑습니다:'반갑다',꽃이:'꽃',밭에:'밭'};
for(const unit of course.filter(c=>c.soundUnit)){
 for(const [w,rr,cn,reading] of unit.vocab){
  surface[w]=[reading,rr,cn];
  if(!aliases[w]&&!cards[w]&&!Object.values(cards).some(v=>v.slice(2).includes(w)))cards[w]=[rr,cn];
 }
}
for(const [w,[rr,cn,...forms]] of Object.entries(cards)){
 if(forms.some(f=>/[一-龥]/.test(f)))throw Error('中文混入变形栏 '+w);
 index[w]=w;
 for(const f of forms)index[f]=w;
}
cards['보고 싶다'].push('보고 싶어요','보고 싶었어요');index['한']='하나';const endings={'이거든요':'是……（补充说明）','이니까':'因为是……','이라고':'引用“是……”','인지':'是否是、是什么','이에요':'是……','예요':'是……','입니다':'是……（正式）','뿐만':'不仅','으로':'向、到','에서':'在、从','부터':'从……起','까지':'直到','보다':'比','은':'话题','는':'话题','이':'主语','가':'主语','을':'宾语','를':'宾语','에':'时间或地点','도':'也','만':'只','랑':'和','와':'和','의':'的','들':'复数','밖에':'除……之外（后接否定）'};
Object.assign(index,aliases);
const notes={옷이:'옷 + 이 · 主语',밭이:'밭 + 이 · 主语',값이:'값 + 이 · 主语',입니다:'이다 → 이- + -ㅂ니다 → 입니다 → [임니다]',나의:'나 + 의 · 我的',좋습니다:'좋다 → 좋- + -습니다',반갑습니다:'반갑다 → 반갑- + -습니다'};
for(const w of Object.keys(surface))if(!index[w]||!cards[index[w]])throw Error('Missing '+w);

for(const t of tokens){
 if(index[t])continue;
 for(const [e,n] of Object.entries(endings)){
  const w=t.slice(0,-e.length);
  if(t.endsWith(e)&&cards[w]){index[t]=w;notes[t]=w+' + '+e+' · '+n;break}
 }
}
console.log('unmapped',tokens.filter(t=>!index[t]));
console.log('extra',vocab.filter(x=>!cards[x[0]]));
fs.writeFileSync('card-data.json',JSON.stringify({cards,index,notes,surface}));

const base=fs.readFileSync('dist/system.js','utf8').split('// WORD CARDS')[0].trimEnd();
if(tokens.some(t=>!index[t]))throw Error('missing card');
fs.writeFileSync('dist/system.js',base+'\n// WORD CARDS\nconst wordData='+JSON.stringify({cards,index,notes,surface})+';\n'+fs.readFileSync('card-ui.js','utf8'));

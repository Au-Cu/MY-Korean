const fs = require("node:fs"), vm = require("node:vm"), assert = require("node:assert/strict");
const source = fs.readFileSync("dist/app.js","utf8");
const start = source.indexOf("const shuffle = (() =>");
assert(start >= 0);
const code = source.slice(start, source.indexOf("})();",start)+5);
const input = Object.freeze([0,1,2,3]);
const outcomes = new Set();
for(let a=0;a<4;a++) for(let b=0;b<3;b++) for(let c=0;c<2;c++){
  const draws = [(a+.5)/4,(b+.5)/3,(c+.5)/2,.5];
  const shuffle = vm.runInNewContext(code+";shuffle",{Math:{random:()=>draws.shift() ?? 0}});
  const out = shuffle(input);
  assert.equal([...out].sort().join(),"0,1,2,3");
  outcomes.add(out.join());
  assert.equal(shuffle([]).length,0);
  assert.equal(shuffle([1])[0],1);
}
assert.equal(outcomes.size,24);
console.log("All 24 equiprobable draw paths produce distinct permutations.");

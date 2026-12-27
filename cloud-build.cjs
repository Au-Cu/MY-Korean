const fs=require('node:fs'),path=require('node:path');
const out='cloud-dist';
fs.mkdirSync(out,{recursive:true});
const put=(name,s)=>fs.writeFileSync(path.join(out,name),s);
const read=f=>fs.readFileSync('dist/'+f,'utf8');
for(const folder of ['audio','live-audio']){fs.mkdirSync(out+'/'+folder,{recursive:true});for(const file of fs.readdirSync('dist/'+folder)){if(/^[a-f0-9]+\.(mp3|wav)$/.test(file))put(folder+'/'+file,fs.readFileSync('dist/'+folder+'/'+file))}}
const files=[];
const html=read('index.html').replace(/<script src="([\w-]+\.js)"><\/script>/g,(_,name)=>{files.push(name);return ''});
for(const file of files){
 let s=read(file).replaceAll('localStorage',file==='study-time.js'?'localStorage':'accountStore').replaceAll('本机浏览器','当前账号').replaceAll('本机草稿','账号草稿').replaceAll('本机保存失败','保存失败');
 if(file==='app.js')s=s.replace('return `<button class="mark','return bookButton(id)+`<button class="mark');
 if(file==='system.js')s=s.replace('试着用一用</h2>','试着用一用</h2>${bookButton("c-"+i)}');
 if(file==='auto-concert-examples.js'){const items=JSON.parse(s.slice(s.indexOf('['),s.lastIndexOf(']')+1));s='window.autoConcertExamples='+JSON.stringify(items.map(({speaker_hint,report_url,report_note,...lesson})=>lesson))+';'}
 put(file,s);
}
put('study.html',html.replace(/<div style="text-align:right;[^>]+>本机学习.*?<\/div>/,'').replace('学习进度保存在本机','个人学习空间').replace('<body>','<body><div class="cloudbar"><button id="mybook">我的学习集</button><span id="sync">正在同步…</span><button id="exit">退出</button></div><dialog id="book"><button id="closebook">关闭</button><h2>我的学习集</h2><div id="list"></div></dialog>').replace('</body>','<script src="account.js"></script></body>'));
put('login.html',`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MY 한국어</title><link href="/style.css" rel="stylesheet"></head><body class="login"><form id="login" method="post"><div class="eyebrow">✳　MY 한국어</div><h1>今天想听懂哪一句？</h1><p>演唱会速成 · 系统韩语 · TOPIK</p><label>用户名<input id="username" required autocomplete="username" minlength="3" maxlength="30" placeholder="3–30 个字符"></label><label>密码<input id="password" required type="password" autocomplete="current-password" minlength="12" maxlength="128" placeholder="至少 12 个字符"></label><p role="alert" id="message"></p><button class="primary" id="submitLogin">登录</button><button type="button" class="text-button" id="switchLogin">第一次来？创建账号</button><p class="small-note">每个账号有独立的学习集和进度。请妥善保存密码，暂不支持找回。</p></form><script src="/account.js"></script></body></html>`);
put('account.js','const courseFiles='+JSON.stringify(files)+';\n'+fs.readFileSync('account.js','utf8'));
put('style.css',read('style.css')+`
.login{display:grid;min-height:100dvh;place-items:center;background:radial-gradient(circle at 10% 5%,#dfd6ff,transparent 58%),#f7f8ff;padding:18px}
.login form,#book{border:none;border-radius:26px;background:white;padding:clamp(20px,5vw,40px);width:min(100%,460px);box-shadow:0 20px 80px #38306519}
.login h1{font-size:clamp(23px,6vw,30px);margin:20px 0 8px}
.login p{margin:12px 0 22px;color:#65647c}
.login input,.login label{display:block;width:100%;font-size:16px}
.login input{padding:14px;border-radius:12px;border:1px solid #dfdfee;margin:7px 0 16px}
.login button{width:100%;min-height:46px;justify-content:center}
.login #message{color:#a32340}
.cloudbar{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:8px 4%;background:#eeeaff;color:#412892;font-size:13px;flex-wrap:wrap}
.cloudbar button,#book button,.bookbtn{background:#fff;border:1px solid #d7d0f5;color:#5433b1;padding:9px 12px;border-radius:12px;cursor:pointer}
#book{margin:auto;max-width:92vw;max-height:80dvh}#book::backdrop{background:#17133077}
#book p{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:12px 0}
.rule-pair:has(.rule-save){position:relative;padding-right:46px;min-height:48px}
.rule-pair .rule-save{position:absolute;right:0;top:50%;transform:translateY(-50%);width:44px;height:44px;margin:0;padding:0;border:0;background:transparent;color:#6546ad;font-size:21px}
.rule-pair .rule-save[aria-pressed=true]{color:#267450}
.rule-pair:focus-within{background:#ede8ff}
#book p button:first-child{text-align:left;overflow-wrap:anywhere}
#book p button:last-child{flex:none}
#sync{overflow-wrap:anywhere}.bookbtn{margin:4px 8px 4px 0}
@media(min-width:901px){.cloudbar{margin-left:238px}}
#book{width:min(94vw,660px);max-width:94vw;height:min(86dvh,800px);max-height:90dvh;padding:0;overflow:hidden;color:#29233e}
#book[open]{display:flex;flex-direction:column}
.library-head{padding:18px 22px 0;border-bottom:1px solid #eae6f4;background:linear-gradient(#f6f3ff,white);flex:none}
.library-title,.library-options{display:flex;align-items:center;gap:10px}
.library-title h2{margin:0;font-size:21px}
#book-total{color:#674da4;background:#e9e2fb;padding:4px 9px;border-radius:20px;font-size:13px}
#book #closebook,#book #book-reset{margin-left:auto;background:none;border:none;font-size:14px;min-height:40px;padding:6px}
#book-query,.library-filters select{width:100%;min-width:0;height:44px;border-radius:12px;border:1px solid #ded8ee;padding:0 10px;color:#392e57;background:white;font:inherit}
#book-query{margin:12px 0 8px;font-size:16px}
.library-filters{display:grid;grid-template-columns:1.1fr 1fr 1.12fr;gap:8px;font-size:14px}
.library-options{font-size:13px;color:#655b79;min-height:46px}
.library-options label{display:flex;align-items:center;gap:5px;cursor:pointer}
.library-options input{width:17px;height:17px;accent-color:#7052b8}
#book-count{margin-left:auto}
#book #book-reset{margin-left:0}
#list{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:10px 22px 24px;flex:1}
#list summary{padding:13px 10px;border-radius:11px;font-size:14px;color:#5b448f;font-weight:650;background:#f5f2fc;cursor:pointer}
#list details{margin:5px 0 12px}
#book #list p{margin:0;border-bottom:1px solid #eeebf6;gap:6px}
#book #list p button{border:none;background:none;min-height:44px}
#book #list p button:first-child{font:inherit;line-height:1.55;padding:12px 6px;flex:1;min-width:0;color:#2e2841}
#book #list small{display:block;font-size:12px;color:#6c50ae;margin-bottom:4px;font-weight:600}
#book #list p button:last-child{color:#8a6472;padding:6px;font-size:13px}
#book #list p button:hover{background:#f7f5fc}
.library-empty{text-align:center;color:#74688b;line-height:1.7;padding:40px 10px}
@media(max-width:520px){
 .library-head{padding:10px 14px 0}
 #list{padding:6px 14px 18px}
 .library-filters{grid-template-columns:1fr 1fr;gap:7px}
 #book-kind{grid-column:1/-1}
 #book-query{margin-top:6px}
 .library-options{gap:6px}
}
@media(max-height:520px){#book{overflow:auto;display:revert}#book[open]{display:block}#list{overflow:visible}}
`);


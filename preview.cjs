const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, 'dist');
const fixed = new Set(['index.html','app.js','curriculum.js','speech.js','system.js','style.css',
  'auto-concert-examples.js','auto-concert-ui.js','drills.js','resume.js','reading.js','study-time.js']);
function allowed(name) {
  return fixed.has(name) || /^audio\/[a-f0-9]{16}\.mp3$/.test(name) ||
    /^live-audio\/[a-f0-9]{64}\.(wav|mp3)$/.test(name);
}
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8','.mp3':'audio/mpeg','.wav':'audio/wav'};
const requestedPort = Number(process.env.MY_KOREAN_PREVIEW_PORT ?? 4173);
if (!Number.isInteger(requestedPort) || requestedPort < 0 || requestedPort > 65535) throw new Error('Invalid preview port');
const mobile = process.argv.includes('--mobile');
const host = mobile ? process.env.KOREAN_WIFI_IP : '127.0.0.1';
if (mobile && (!require('net').isIPv4(host || '') || !Object.values(require('os').networkInterfaces()).flat().some(x=>x.address===host&&!x.internal))) throw Error('Missing Wi-Fi address');
const prefix=mobile?'/'+require('crypto').randomBytes(16).toString('hex')+'/':'/';
const research=path.resolve(__dirname,'../aespa-audio-research');
const server = http.createServer((req,res) => {
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('X-Content-Type-Options','nosniff');
  if(mobile && (!req.url.startsWith(prefix)||req.headers.host!==host+':'+server.address().port)){res.writeHead(404);return res.end()}
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405); return res.end(); }
  let name;
  try { name = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html'; }
  catch (_) { res.writeHead(400); return res.end(); }
  if(mobile)name=name.slice(prefix.length-1)||'index.html';
  if(name.split("/").some(x=>x===".."||x===".")){res.writeHead(404);return res.end()}
  const review=mobile && (name==='review.html'||/^(?:results\/(?:[\w.-]+\/){1,3}draft_clips|speaker_contexts\/[\w-]+)\/[\w.-]+\.wav$/.test(name));
  const offline=mobile&&name==='MY-Korean.html';
  if (!allowed(name)&&!review&&!offline) { res.writeHead(404); return res.end('Not found'); }
  const base=review?research:offline?__dirname:root;
  const file = path.resolve(base, name);
  if (!file.startsWith(base + path.sep)) { res.writeHead(404); return res.end('Not found'); }
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) { res.writeHead(404); return res.end('Not found'); }
    const headers = {'Content-Type':types[path.extname(file)], 'Accept-Ranges':'bytes'};
    if(offline)headers['Content-Disposition']='attachment; filename="MY-Korean.html"';
    if(mobile && name.endsWith('.html') && /\bgzip\b/.test(req.headers['accept-encoding']||'')&&!req.headers.range){
      res.writeHead(200,{'Content-Type':headers['Content-Type'],'Content-Encoding':'gzip','Vary':'Accept-Encoding',...(offline?{'Content-Disposition':headers['Content-Disposition']}:{})});
      if(req.method==='HEAD')return res.end();
      const source=fs.createReadStream(file);
      const steps=[source];
      if(review){
        let first=true;
        steps.push(new (require('stream').Transform)({transform(buf,enc,done){
          if(first){
            first=false;
            const idx=buf.indexOf('</style>');
            if(idx>=0)buf=Buffer.concat([buf.subarray(0,idx),Buffer.from('@media(max-width:620px){main{padding:14px 10px}.card{padding:12px;overflow-wrap:anywhere}input,select,textarea,button,audio{max-width:100%;box-sizing:border-box}button{min-height:44px}header>*{min-width:0}h1{font-size:23px}}'),buf.subarray(idx)]);
          }
          done(null,buf)
        }}))
      }
      return require('stream').pipeline(...steps,require('zlib').createGzip({level:1}),res,()=>{});
    }
    let start=0, end=stat.size-1, code=200;
    if (req.headers.range) {
      const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range);
      if (!m) { res.writeHead(416, {'Content-Range':`bytes */${stat.size}`}); return res.end(); }
      start=Number(m[1]); end=m[2]?Math.min(Number(m[2]),end):end;
      if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start>end || start>=stat.size) {
        res.writeHead(416, {'Content-Range':`bytes */${stat.size}`}); return res.end();
      }
      code=206; headers['Content-Range']=`bytes ${start}-${end}/${stat.size}`;
    }
    headers['Content-Length']=end-start+1;
    res.writeHead(code,headers);
    if (req.method==='HEAD') return res.end();
    fs.createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res);
  });
});
server.listen(requestedPort,host,()=>console.log((mobile?'':'Local: ')+'http://'+host+':'+server.address().port+prefix));



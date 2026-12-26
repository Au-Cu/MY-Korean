const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const vendor=path.join(path.dirname(process.execPath),'node_modules/npm/node_modules/qrcode-terminal/vendor/QRCode');
const QR=require(vendor);
const p=spawn(process.execPath,['preview.cjs','--mobile'],{cwd:__dirname,env:{...process.env,MY_KOREAN_PREVIEW_PORT:'4180'},stdio:['ignore','pipe','inherit']});
p.stdout.once('data',chunk=>{
 const url=chunk.toString().trim();
 const labels=['学习软件','素材审核','下载离线学习版'];
 const links=['','review.html','MY-korean.html'].map((suffix,i)=>{
  const qr=new QR(-1,1);qr.addData(url+suffix);qr.make();
  const n=qr.getModuleCount();let blocks='';
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))blocks+='M'+x+' '+y+'h1v1h-1z';
  return '<a href="'+url+suffix+'"><svg viewBox="-4 -4 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges"><path d="'+blocks+'"/></svg>'+labels[i]+'</a>';
 });
 const page=path.join(__dirname,'手机扫码.html');
 fs.writeFileSync(page,'<!doctype html><meta charset="utf-8"><title>MY 한국어 · 手机入口</title><style>body{font:17px system-ui;text-align:center;background:#f6f4ff;padding:7vh 4vw;color:#231845}a{display:inline-block;width:260px;padding:18px;margin:10px;background:white;border-radius:18px;color:#50379b;font-weight:bold}svg{display:block;width:100%;margin-bottom:12px}</style><h1>用手机扫码打开</h1><p>手机和电脑连接同一 Wi-Fi，保持电脑运行。二维码含私人访问码，请勿公开分享。</p>'+links.join('')+'<p>不同浏览器的学习进度和审核记录分别保存。离线版仅包含学习内容。</p>');
 console.log(url);
});
p.on('exit',code=>process.exitCode=code);

const fs=require('fs'),path=require('path');
const read=p=>fs.readFileSync(path.join(__dirname,'dist',p),'utf8');
const data={};
for(const dir of ['audio','live-audio'])for(const name of fs.readdirSync(path.join(__dirname,'dist',dir))){
 if(!/^[a-f0-9]+\.(mp3|wav)$/.test(name))continue;
 if(dir==='live-audio'&&name.endsWith('.wav'))continue;
 const p=dir+'/'+name;
 data[p]='data:audio/'+(p.endsWith('.wav')?'wav':'mpeg')+';base64,'+fs.readFileSync(path.join(__dirname,'dist',p)).toString('base64');
}
let html=read('index.html').replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css')+'</style><script>const embeddedAudio='+JSON.stringify(data)+'</script>');
html=html.replace(/<script src="([\w-]+\.js)"><\/script>/g,(_,file)=>{
 const s=read(file).replaceAll('new Audio(file)','new Audio(embeddedAudio[file])').replace(/src="\$\{(?:escape\()?((?:item|clip)\.(?:standard_)?audio)\)?\}"/g,(_,key)=>'src="$'+'{embeddedAudio['+key+']}"');
 require('vm').createScript(s);
 return '<script>'+s.replace(/<\/script/gi,'<\\/script')+'</script>';
});
fs.writeFileSync(path.join(__dirname,'MY-Korean.html'),html);
console.log('offline audio',Object.keys(data).length);

const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:1080,height:1920}});const e=[];p.on('pageerror',x=>e.push(x.message));p.on('console',m=>m.type()==='error'&&e.push(m.text()));
await p.goto('http://127.0.0.1:5231/i.html');try{await p.waitForFunction(()=>window.ready,null,{timeout:90000})}catch(x){console.log(e);process.exit(1)}
const get=async t=>Buffer.from((await p.evaluate(t=>frame(t),t)).split(',')[1],'base64');
if(process.argv[2]){const s=Date.now();let i=0;for(const t of [.3,1.6,3.4,5.0,6.6,7.9,9.0,11.2])fs.writeFileSync(`s${i++}.jpg`,await get(t));console.log((Date.now()-s)/8,'ms',e);return b.close()}
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i','../music2.wav','-vf','noise=alls=4:allf=t','-c:v','libx264','-crf','21','-preset','slow','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','v3.mp4'],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<360;f++){const x=await get(f/30);if(!ff.stdin.write(x))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();ff.on('close',c=>console.log('ffmpeg',c,e));await b.close()})();

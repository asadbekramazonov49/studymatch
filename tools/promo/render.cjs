const {chromium}=require('playwright'),{spawn}=require('child_process');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/reel.html');await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i','music.wav','-c:v','libx264','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart','studymatch-reel.mp4'],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<432;f++){await p.evaluate(t=>draw(t),f/30);const x=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(x))await new Promise(r=>ff.stdin.once('drain',r))}
ff.stdin.end();ff.on('close',c=>console.log('ffmpeg',c));await b.close()})();

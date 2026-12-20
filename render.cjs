/* Frame-accurate reconstruction: Node 22+ and FFmpeg. */
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const {spawn}=require('node:child_process');
const {once}=require('node:events');
const fs=require('node:fs'),path=require('node:path');
require('./motion.js');
const {W,H,S,paint}=MotionDemo;
for(const [file,family] of [['DejaVuSans-Bold.ttf','MotionHeavy'],['DejaVuSerif.ttf','MotionSerif'],['DejaVuSansMono.ttf','MotionMono']])
 if(!GlobalFonts.registerFromPath(path.join(__dirname,'fonts',file),family))throw Error('Missing font '+file);
const input=process.argv[2]||'press', dest=process.argv[3]||'video.mp4';
if(!S[input])throw Error('Expected press, cabinet or thread');
const fps=24, frames=fps*S[input].seconds, canvas=createCanvas(W,H), c=canvas.getContext('2d');
async function video(){
 fs.mkdirSync(path.dirname(dest),{recursive:true});
 const args=['-y','-loglevel','error','-threads','2','-f','image2pipe','-framerate',String(fps),'-c:v','mjpeg','-i','pipe:0',
 '-an','-threads','2','-c:v','libx264','-pix_fmt','yuv420p','-crf','19','-preset','fast','-movflags','+faststart',dest];
 const p=spawn('ffmpeg',args,{stdio:['pipe','ignore','inherit']});
 const done=once(p,'exit');p.stdin.on('error',(e)=>{if(e.code!=='EPIPE')throw e});
 for(let i=0;i<frames;i++){paint(c,input,i/fps);const im=canvas.encodeSync('jpeg',95);if(!p.stdin.write(im))await once(p.stdin,'drain');if(i%240===0)console.log(input,i+'/'+frames);}
 p.stdin.end();if((await done)[0]!==0)throw Error('FFmpeg render failed');
 console.log(input,frames,'frames exported');
}
video().catch(e=>{console.error(e.message);process.exitCode=1});

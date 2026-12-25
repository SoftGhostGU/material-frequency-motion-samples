from pathlib import Path
import json,hashlib,subprocess,sys
base=Path(__file__).resolve().parent
data=json.loads((base/'events.json').read_text())
video=base/'Trace.mp4'
assert hashlib.sha256(video.read_bytes()).hexdigest()==data['video_sha256']
rows=data['rows']
proc=subprocess.Popen([sys.argv[1] if len(sys.argv)>1 else 'ffmpeg','-v','error','-i',str(video),'-pix_fmt','rgb24','-f','rawvideo','-'],stdout=subprocess.PIPE)
tiles=[0,17,25,12,3,4,27,22,15,5,23,7]
for i,row in enumerate(rows):
 assert i==row['id'] and row['frame']*40==row['video_ms']
 assert row['frame']==(rows[i-1]['stop_frame'] if i else 0)
 if i:assert row['before']==rows[i-1]['after']
 for f in range(row['frame'],row['stop_frame']):
  buf=proc.stdout.read(390*844*3)
  assert len(buf)==390*844*3
  def pixel(x,y):
   j=(390*y+x)*3
   return buf[j:j+3]
  assert i==sum(1<<j for j in range(5) if pixel(364-j*17,785)[0]>175)
  mask=0
  for j,k in enumerate(tiles):
   x,y=63+52*(k%6),202+52*(k//6)
   def white(d):
    return max(min(pixel(u,v)) for u in range(x+6,x+11) for v in range(y+d-2,y+d+3))
   mask|=int(white(8)>white(-8))<<j
  assert mask==row['after']['mask'],(f,mask,row['after']['mask'])
  lit=int(pixel(369,413)[1]>150)+int(pixel(375,307)[0]>175)
  assert str(lit)+'/2'==row['after']['lit'],(f,lit)
assert f+1==data['frames'] and not proc.stdout.read(1) and proc.wait()==0
print('PASS',f+1,'frames,',len(rows)-1,'actions')

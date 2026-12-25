from pathlib import Path
import subprocess as sp,json,sys,hashlib,re
base=Path(__file__).parent
data=json.loads((base/'events.json').read_text())
video=base/'Trace.mp4'
assert hashlib.sha256(video.read_bytes()).hexdigest()==data['sha256']
p=sp.Popen([sys.argv[1] if len(sys.argv)>1 else 'ffmpeg','-v','error','-i',str(video),'-pix_fmt','rgb24','-f','rawvideo','-'],stdout=sp.PIPE)
def pixel(x,y):
 j=3*(y*1024+x)
 return frame[j:j+3]
palette=[(255,130,152),(255,204,101),(114,218,189),(184,154,255)]
def flower(k):
 x,y=112+k%6*79,170+k//6*79
 samples=[pixel(x+dx,y+dy) for dx,dy in [(0,-21),(-15,-15),(15,15),(0,21),(-21,0),(21,0)]]
 dist,index=min((sum(abs(a-b) for a,b in zip(s,c)),i) for i,c in enumerate(palette,1) for s in samples)
 return index if dist<92 else 0
board=data['rows'][0]['before']['board']
pts=last=end=0
stack=[]
for i,r in enumerate(data['rows']):
 assert i==r['id'] and end==r['frame'] and end*40==r['video_ms']
 if i:assert r['before']==prev
 if 'Undo' in r['action']:board,pts,last=stack.pop()
 elif i:
  y,x=[int(n)-1 for n in re.findall('[0-9]+',r['action'])]
  assert abs(r['x']-(112+79*x))<=2 and abs(r['y']-(170+79*y))<=2
  k=y*6+x
  color=board[k]
  group={k}
  while True:
   new={j for j,t in enumerate(board) if t==color and any(abs(j//6-u//6)+abs(j%6-u%6)==1 for u in group)}
   if not new-group:break
   group.update(new)
  if len(group)>1:
   stack.append((board,pts,last))
   pts+=len(group)**2+(5 if last and color!=last else 0)
   last=color
   cols=[[v for j,v in enumerate(board) if j%6==c and j not in group and v] for c in range(6)]
   board=[([0]*(6-len(cols[j%6]))+cols[j%6])[j//6] for j in range(36)]
 prev=r['after']
 assert (board,pts,last,len(stack))==(prev['board'],prev['points'],prev['previous'],prev['depth'])
 end=r['stop_frame']
 for f in range(r['frame'],end):
  frame=p.stdout.read(1024*720*3)
  assert len(frame)==1024*720*3
  assert sum(1<<j for j in range(5) if pixel(980-j*22,688)[0]>170)==i
  for k in range(36):
   v=flower(k)
   assert v==board[k],(f,k,v,board[k])
assert end==data['frames'] and not p.stdout.read(1) and not p.wait()
assert not any(board) and pts==176
print('PASS',end,'frames',36*end,'cell checks',pts,'points')

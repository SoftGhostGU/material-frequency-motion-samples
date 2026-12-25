from pathlib import Path
import subprocess as sp,sys,json,hashlib
root=Path(__file__).parent
data=json.loads((root/'events.json').read_text())
v=root/'Trace.mp4'
assert hashlib.sha256(v.read_bytes()).hexdigest()==data['sha256']
h=data['size']['height']
p=sp.Popen([sys.argv[1] if len(sys.argv)>1 else 'ffmpeg','-v','error','-i',str(v),'-vf',f'crop=160:64:864:{h-64}','-pix_fmt','gray','-f','rawvideo','-'],stdout=sp.PIPE)
end=0
for i,r in enumerate(data['rows']):
 assert i==r['id'] and r['frame']==end and r['video_ms']==end*40
 if i: assert prev==r['before'] and r['clock_ms']>last
 a=prev=r['after'];last=r['clock_ms']
 if 'answer' in a:
  n,d=a['answer'];u,w=a['target']
  assert 0<=n<=d
  if a['feedback']!='ready':assert a['feedback']==('short' if n*w<u*d else 'long' if n*w>u*d else 'equal')
  assert a['ok']==(a['feedback']=='equal')
 elif 'node' in a:
  assert a['energy']>=0 and a['ending']==(a['node'] in ['hold','home','drift'])
  if i:assert a['energy']==(3 if a['node']=='start' else r['before']['energy']-{'sweep':2,'east':1,'home':2,'hold':int(r['before']['node']=='sweep')}.get(a['node'],0))
 else:
  assert a['score']==[sum(3 if k in [5,18,31] else 1 for k,t in enumerate(a['board']) if t==color) for color in [1,-1]]
  if i:
   old=r['before']['board']
   assert set(a['flips'])=={k for k,t in enumerate(old) if t and t!=a['board'][k]}
   assert old[a['last']]==0 and a['board'][a['last']]==r['before']['turn']
 end=r['stop_frame']
 assert end>r['frame']
 for f in range(r['frame'],end):
  b=p.stdout.read(10240)
  assert len(b)==10240 and sum(1<<j for j in range(5) if b[5120+116-22*j]>170)==i,(i,f)
assert end==data['frames'] and not p.stdout.read(1) and not p.wait()
print('PASS',end,'frames',i,'actions')


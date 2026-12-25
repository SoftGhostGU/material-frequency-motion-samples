"""Offline rule check. Run with Python 3, without -O."""
import json
from pathlib import Path
d=json.loads(Path(__file__).with_name('trials.json').read_text(encoding='utf8'))
coords=[(x,y) for y in range(-3,4) for x in range(-3,4) if abs(x+y)<=3]
grid={p:1 if p[0]==-3 else -1 if p[0]==3 else 0 for p in coords}
directions=[(x,y) for x in range(-1,2) for y in range(-1,2) if max(abs(x),abs(y),abs(x+y))==1]
def legal(color):
 return [i for i,(x,y) in enumerate(coords,1) if not grid[x,y] and any(grid.get((x+dx,y+dy))==color for dx,dy in directions)]
def score():
 return [sum(3 if i in (6,19,32) else 1 for i,p in enumerate(coords,1) if grid[p]==color) for color in (1,-1)]
turn=1
passes=[]
total=0
assert [m+1 for m in d['export']['moves']]==d['moves']
for step,tile in enumerate(d['moves'],1):
 assert tile in legal(turn)
 x,y=coords[tile-1]
 flips=set()
 for dx,dy in directions:
  ray=[]
  a,b=x+dx,y+dy
  while grid.get((a,b))==-turn:
   ray.append((a,b))
   a,b=a+dx,b+dy
  if grid.get((a,b))==turn:flips.update(ray)
 total+=len(flips)
 for p in flips|{(x,y)}:grid[p]=turn
 if legal(-turn):turn=-turn
 elif legal(turn):passes.append((step,legal(turn)))
 else:turn=0
 if step<=27:
  state=d['original'][step-1]
  assert state['board']==list(grid.values()) and state['score']==score() and state['turn']==turn
  assert sorted(state['flips'])==sorted(coords.index(p)+1 for p in flips)
 if step==28:assert score()==[24,18] and turn==-1
assert passes==[(28,[28])] and total==16 and turn==0
assert list(grid.values())==d['export']['result']['b'] and score()==d['replay']['score']==[24,19]
assert len(d['trials'])==6
for r in d['trials']:
 assert r['pass']['legal']==[28] and r['pass']['score']==[24,18]
 assert (r['pass']['focus'],r['again']['count'])==(('BODY',28) if r['variant']=='original' else ('Tile 28',29))
 assert r['end']['score']==[24,19]
print('PASS | 29 legal moves, 16 flips, one forced pass, replay and six keyboard trials')

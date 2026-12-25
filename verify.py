import json
from pathlib import Path
data=json.loads(Path(__file__).with_name('runs.json').read_text(encoding='utf8'))
paths={'AAA':('home',0),'AAB':('hold',2),'ABA':('hold',0),'ABB':('drift',1),'BA':('hold',0),'BB':('drift',1)}
edges={'start':[('log',0),('sweep',2)],'log':[('east',1),('sweep',2)],'east':[('home',2),('hold',0)],'sweep':[('hold',1),('drift',0)]}
assert len(data['runs'])==36
for version in ['original','candidate']:
 for trial in (1,2,3):
  runs={r['path']:r for r in data['runs'] if r['variant']==version and r['trial']==trial}
  assert set(runs)==set(paths)
  endings={}
  for path,r in runs.items():
   s=r['first']
   assert (s['node'],s['energy'],s['log'])==('start',3,False)
   assert len(path)==len(r['steps'])
   for key,step in zip(path,r['steps']):
    i=int(key=='B')
    assert step['choice']==s['choices'][i]
    dest,cost=edges[s['node']][i]
    t=step['post']
    assert (t['node'],t['energy'],t['log'])==(dest,s['energy']-cost,s['log'] or dest=='log')
    s=t
   assert s['ending'] and (s['node'],s['energy'])==paths[path]
   endings[path]=s
   miss=version=='original' and path.endswith('B')
   assert s['focus']==('BODY' if miss else 'a')
   assert r['restart']['node']==(s['node'] if miss else 'start')
   for k in ('energy','lit','node','log','choices','body'):assert r['reset'][k]==r['first'][k]
  assert (endings['AAB']['body']==endings['BA']['body'])==(version=='original')
  assert endings['AAA']['beam']==(0.78 if version=='original' else 0)
print('PASS | 6 paths x 3 runs x 2 builds | routes, energy, text, focus, restart')

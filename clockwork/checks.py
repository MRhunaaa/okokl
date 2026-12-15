"""Check projected grips after animation and camera motion."""
from pathlib import Path
from collections import defaultdict
from math import hypot
import json,os,subprocess as sp
os.chdir(Path(__file__).resolve().parent)
sp.run(['node','geometry.cjs'],check=True)
traces=[{} for i in range(2700)]
for f,k,x,y,s in json.load(open('cache/positions.json')):
 traces[f][k]=(x,y,s)
limits={'bow_grip':(0,.01),'finger_clearance':(1,6),'handset':(0,.01),'chopsticks':(0,.01),'band_error':(0,.01),'pizza':(0,.01),'case_offset':(5.7,6.0)}
probes=defaultdict(list)
for f,p in enumerate(traces):
 def d(a,b):
  x,y,s=p[a];u,v,_=p[b]
  return hypot(u-x,v-y)/s
 if 'bow' in p:
  probes['bow_grip'].append(d('bow','pinch'))
  # Local Y at bottom of glove vs closest edge of watch face in the shared parent space
  probes['finger_clearance'].append(d('maxwrist1','dial')-65*.85-27)
 if 'maxChop' in p:
  probes['chopsticks']+=[d('maxChop','maxwrist-1'),d('emChop','emwrist1')]
 for actor in ('ben','max'):
  if actor+'phone' in p:probes['handset'].append(d(actor+'phone',actor+'wrist-1'))
 if 'band' in p:probes['band_error'].append(d('band','finger')-1/1.8)
 if 'crust' in p and f<29.52*60:probes['pizza'].append(d('crust','benwrist1'))
 if 'support' in p:probes['case_offset'].append(d('maxwrist1','support'))
stats={k:dict(samples=len(v),low=round(min(v),4),high=round(max(v),4),bounds=limits[k],passed=limits[k][0]-1e-4<=min(v)<=max(v)<=limits[k][1]) for k,v in probes.items()}
Path('contacts.json').write_text(json.dumps(stats,indent=2))
for k,v in stats.items():print(k,v)
assert len(stats)==len(limits) and all(v['passed'] for v in stats.values())

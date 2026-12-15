"""Project screen-space anchors and test contacts across all 2,700 frames."""
import json, math, subprocess as sp,os
from pathlib import Path
from collections import defaultdict
os.chdir(Path(__file__).resolve().parent)
sp.run(['node','geometry.cjs'],check=True)
frames=[defaultdict(list) for i in range(2700)]
for i,obj,x,y,s in json.load(open('cache/positions.json')):
    frames[i][obj].append((x,y,s))
mouth=json.load(open('mouths.json'))
def distance(a,b):
    return math.hypot(a[0]-b[0],a[1]-b[1])
tests=defaultdict(list)
for i,f in enumerate(frames):
    if i<195:
        a,b=f['boot']
        tests['boot_separation_local'].append(distance(a,b)/a[2])
    if 183<=i<=233:
        a=f['note'][0]
        b=f['frankHand'][-1]
        tests['note_grip_local'].append(distance(a,b)/a[2])
    if 'phone' in f:
        a=f['phone'][0]
        b=f['linHand'][-1]
        tests['phone_grip_local'].append(distance(a,b)/a[2])
    if 'wheel' in f:
        a=f['wheel'][0]
        for b in f['fin'][-2:]:
            tests['wheel_fin_local'].append(distance(a,b)/a[2])
    for k in mouth:
        if mouth[k][i][0]>.1 and k in f:
            x,y,s=f[k][0]
            tests['speaker_eye_height_px'].append(y)
            tests['speaker_eye_center_px'].append(x)
limits={'boot_separation_local':(83.98,84.02),'note_grip_local':(79.97,80.03),'phone_grip_local':(41.15,41.22),'wheel_fin_local':(125,129),'speaker_eye_height_px':(300,1190),'speaker_eye_center_px':(145,938)}
report={k:{'n':len(v),'min':round(min(v),3),'max':round(max(v),3),'allowed':limits[k],'passed':limits[k][0]<=min(v)<=max(v)<=limits[k][1]} for k,v in tests.items()}
print(report)
Path('contacts.json').write_text(json.dumps(report,indent=2))
assert len(report)==len(limits) and all(x['passed'] for x in report.values())

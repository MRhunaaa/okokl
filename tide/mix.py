"""Dialogue edit, analysis of each actor, and synthesised Foley."""
import json,os
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy import signal
os.chdir(Path(__file__).parent)
R=24000
rng=np.random.default_rng(927)
mix=np.zeros((45*R,2))
mouths={k:[[0,0,0] for _ in range(2700)] for k in ['frank','lin','nan','bass','kid']}
def put(t,y,g=1,p=0):
 i=round(t*R)
 z=y[:len(mix)-i]*g
 mix[i:i+len(z)]+=z[:,None]*np.sqrt([1-p,1+p])
def clock(d):return np.arange(round(d*R))/R
def hiss(d,lo,hi):
 t=clock(d);return signal.sosfilt(signal.butter(2,[lo,hi],fs=R,btype='bandpass',output='sos'),rng.normal(size=len(t)))
def ping(t,f,d,g,pan=0,fall=0):
 q=clock(d);put(t,np.sin(2*np.pi*(f*q+fall*q*q/2))*np.exp(-q*5/d)*np.minimum(q*370,1),g,pan)
def knock(t,pan=0):
 q=clock(.25);put(t,hiss(.25,145,2400)*np.exp(-38*q),.43,pan)
 for n in (93,185,622):ping(t,n,.24,.16,pan,-.45*n)
def click(t):
 knock(t)
 for f in [1198,1781,3001]:ping(t+.039,f,.69,.092)
def whoosh(t,d,g):
 q=clock(d);put(t,hiss(d,150,1860)*np.sin(np.pi*q/d)**2,g)
def voice(i,t,k,g=1,p=0):
 rate,y=wavfile.read('lines/%s.wav'%i);assert rate==R
 y=signal.sosfilt(signal.butter(2,72,fs=R,btype='highpass',output='sos'),y/32768.)
 # Shape inflection and timing independently by take
 shapes={1:[1.12,.95,1.14,1.05],2:[1.19,1.22,1.23,1.21],3:[1.07,.96,1,1],4:[1.03,.92,.87],6:[1.09,1,.97],9:[1,.95,1.13],10:[1,1.08,.96,1.13],11:[1.16,.94,1.08,1],13:[1.07,.99,.93],14:[.95,.94,1.06],15:[1.02,1.01,.97],16:[1,1.08,1.2],18:[1.01,.95,.93],19:[.99,1.03,.97],21:[1.02,1.06,1,1.05],23:[.95,.94,.98],25:[1.03,1.03,.94,.98],26:[1,.98,.96]}
 if i in shapes:
  u=np.linspace(0,1,len(y));a=shapes[i]
  speed=np.interp(u,np.linspace(0,1,len(a)),a)
  new=np.cumsum(1/speed)
  y=np.interp(np.arange(new[-1]),new,y)
 if i==2:y=np.r_[y[:],np.zeros(240)]
 y*=.118/(np.sqrt(np.mean(y*y))+.00001)
 y=np.tanh(y*1.29)*.83

 if k=='lin' and t>35:
  for j in range(1,3):put(t+j*.059,y,.025*.51**j,(-1)**j*.8)
 if k=='lin' and t>35:y=signal.sosfilt(signal.butter(2,[390,3100],fs=R,btype='bandpass',output='sos'),y)*1.22
 put(t,y,g,p)
 for delay in [.059,.116,.173]:put(t+delay,y,g*.047*np.exp(-6*delay),-p)
 if k=='n':return
 for j in range(round(t*60),min(2700,round((t+len(y)/R)*60))):
  n=round((j/60-t)*R)
  a=y[max(0,n-96):n+960]
  if len(a)<64:continue
  amp=np.sqrt((a*a).mean())
  power=abs(np.fft.rfft(a*np.hanning(len(a)),2048))**2
  ratio=power[145:420].sum()/(power[8:420].sum()+.0001)
  vowel=power[47:92].sum()/(power[19:140].sum()+.0001)
  mouths[k][j]=[round(float(np.clip((amp-.008)*6.7,0,1)),3),round(float(vowel),3),round(float(ratio),3)]
schedule=[(0,0,'n'),(1,2.12,'frank'),(2,4.01,'kid'),(3,5.06,'bass'),(4,7.01,'frank'),(5,8.12,'bass'),(6,10.06,'frank'),(31,11.24,'bass'),(9,15.16,'lin'),(10,16.04,'lin'),(11,17.65,'frank'),(12,19.44,'lin'),(13,21.04,'frank'),(14,22.46,'lin'),(15,23.45,'frank'),(16,25.27,'lin'),(17,26,'frank'),(18,27.7,'frank'),(19,29.43,'frank'),(28,31.31,'frank'),(21,33.55,'lin'),(22,35.42,'lin'),(23,37.32,'nan'),(24,39.55,'nan'),(25,41.22,'nan'),(26,43.32,'bass')]
for i,start,k in schedule:
 voice(i,start,k,1,{'lin':.13,'frank':-.12,'kid':-.25,'bass':.12,'nan':-.14}.get(k,0))
for k,L in mouths.items():
 w=np.array(L)
 for j in range(2,2698):L[j][0]=round(float(w[j,0]*.41+.24*w[j+1,0]+.18*w[j-1,0]+.1*w[j+2,0]+.07*w[j-2,0]),3)
json.dump(mouths,open('mouths.json','w'))
# Additional mix layers
speech=mix.copy()
Path("cache").mkdir(exist_ok=True)
wavfile.write('cache/vo.wav',R,(np.clip(speech*1.52,-1,1)*32767).astype('int16'))
mix*=0
# foam wash, tiny breaking crests and distant harbour
for i in [-1,1]:
 q=clock(15.1)
 e=(.64+.32*np.sin(q*2.09+i)+.07*np.sin(q*7.2))*np.clip((15.1-q)*7,0,1)
 put(0,(hiss(15.1,75,825)*.031+hiss(15.1,711,5710)*.0075)*e,1,i*.64)
def squawk(t,pan,f):
 q=clock(.58);a=q/.58
 phase=2*np.pi*np.cumsum(f*(1+.27*np.sin(a*3.8)+.019*np.sin(q*94)))/R
 put(t,(np.sin(phase)+.44*np.sin(phase*2)+.11*np.sin(phase*4))*np.sin(np.pi*a)**2,.017,pan)
squawk(.57,.62,1034);squawk(1.02,.83,947);squawk(7.39,-.58,1160)
def liquid(t,d,g,pan):
 q=clock(d)
 rush=(hiss(d,58,635)*.59+hiss(d,540,4800)*.16+hiss(d,2540,8200)*.068)
 put(t,rush*np.exp(-5*q/d)*np.clip(q*31,0,1),g,pan)
 for j in range(round(235*d)):
  u=rng.uniform(.005,d);hz=rng.uniform(170,1620);dl=rng.uniform(.02,.088)
  ping(t+u,hz,dl,g*rng.uniform(.017,.088)*(1-u/d)**.84,rng.uniform(-.78,.78),hz*rng.uniform(.4,1.7)/dl)
def ratchet(t,d,rate,g):
 for u in np.arange(0,d,1/rate):
  q=clock(.047)
  put(t+u,(hiss(.047,2000,8500)+.8*hiss(.047,470,1450))*np.exp(-166*q),g*(.62+.32*np.cos(13*u)),.25)
  ping(t+u,842+45*np.sin(u*22),.028,.019,.3,-3301)
def mech(t,d,lo,hi,g,p):
 q=clock(d)
 put(t,hiss(d,lo,hi)*np.exp(-6*q/d)*np.clip(q*1300,0,1),g,p)
# note rustle, tug and tackle
for a in [.15,.48,1.06,1.55,2.82,2.96,3.07]:mech(a,.14,1910,7200,.071,.17)
knock(3.07,-.24)
whoosh(3.15,.48,.106);ratchet(3.2,.39,48,.069)
liquid(3.634,.83,.61,.43)
for a in [4.32,4.86,5.3,6.11]:ratchet(a,.29,27,.071)
liquid(6.81,.71,.29,-.29);liquid(7.91,.48,.27,-.35)
for a in [8.49,9.34,10.86,12.1,13.23]:liquid(a,.22,.067,.24)
# mechanical camera release, two curtains and quick winding
for dt,g in [(0,.58),(.027,.25),(.094,.41),(.14,.22)]:
 mech(12.743+dt,.065,353,6933,g,.1)
 mech(12.743+dt,.088,101,817,g*1.7,.03)
ratchet(12.93,.21,57,.062)
# lip smack, air swish, then a second body splashing in
q=clock(.14)
put(13.94,(np.sin(2*np.pi*(305*q+1260*q*q))+.46*hiss(.14,956,5270))*np.sin(np.pi*q/.14)**3,.106)
mech(14.06,.06,630,4680,.47,0)
whoosh(14.37,.32,.15);liquid(14.72,.92,.78,-.45)
# Painted kitchen room tone, phone haptic, oilskin creaking, mantel clock
put(15.1,hiss(20.2,75,1650),.008)
for j in range(20):
 mech(15.54+j,.045,1274,4801,.021 if j!=13 else .098,-.44)
 mech(15.548+j,.032,281,960,.046,-.44)
for a in [15.02,15.83,19.32,20.92,22.44,26.13,31.43,35.11]:
 q=clock(.23)
 put(a,hiss(.23,420,3230)*np.sin(np.pi*q/.23)**2,.019,-.31)
for a in [15.0,15.23,35.09]:
 q=clock(.141)
 put(a,(np.sin(2*np.pi*143*q)+.6*np.sin(2*np.pi*286*q))*np.sin(np.pi*q/.141)**.57,.057,.22)
for a in [16.96,21.87,24.43,28.88,30.21,32.68]:
 ping(a,673,.09,.026,-.25,6254);mech(a,.033,1800,7200,.031,-.18)
# vintage four-stroke, street pass and retracting seat belt
q=clock(9.7)
phase=np.cumsum(2*np.pi*(42+6*np.sin(1.5*q)+7*np.cos(.41*q)+12*np.clip(q-8.61,0,2))/R)
put(35.3,(np.sin(phase)+.52*np.sin(phase*2)+.25*np.sin(phase*4))*.022+hiss(9.7,80,610)*.025+hiss(9.7,560,2810)*.005)
for a in [35.72,39.58,42.15]:
 whoosh(a,.83,.047)
for a in [39.82,40.59,41.36,42.13,42.9,43.67]:
 mech(a,.087,171,635,.14,.34);mech(a+.025,.063,940,4810,.053,.3)
q=clock(.72)
put(43.83,hiss(.72,1160,7700)*np.sin(q*np.pi/.72)**.9,.034,-.51)
ratchet(43.91,.53,48,.037)
for a,g in [(44.66,.4),(44.713,.76),(44.747,.4)]:
 mech(a,.108,172,1430,g*.63,-.34);mech(a,.048,1580,7900,.47*g,-.4)
# Plucked bass, muted chords, short vocal harmonies under the kiss and the button
def pluck(at,hz,g,d=.7,pan=0):
 q=clock(d)
 s=0
 for j in range(1,11):
  s+=np.sin(2*np.pi*hz*j*(1+.00011*j*j)*q+.17*j)*np.exp(-(3.8+j*.7)*q/d)/j
 put(at,s*np.minimum(q*300,1),g,pan)
def hum(at,hz,d,g,pan):
 q=clock(d)
 ph=2*np.pi*np.cumsum(hz*(1+.006*np.sin(2*np.pi*5.1*q)-.06*np.exp(-q*21)))/R
 s=0
 for n in range(1,18):
  hz1=n*hz
  s+=np.sin(n*ph)*(.82*np.exp(-((hz1-460)/115)**2)+.42*np.exp(-((hz1-940)/166)**2)+.36/n)
 put(at,s*np.sin(np.pi*q/d)**1.1,g,pan)
for j in range(26):
 t0=.033+j*.48
 hz=[146.83,220,196,164.81,110,146.83,185,110][j%8]
 if j%2==0:pluck(t0,hz/2,.034,.57,-.16)
 if j%2:
  for m,n in enumerate([1,1.25,1.5]):pluck(t0+.014*m,hz*2*n,.01,.23,.22)
for j,hz in enumerate([146.83,220,293.66,370]):
 hum(13.21+.04*j,hz,.97,.025,(-1)**j*.54)
 hum(44.29+.03*j,hz,.68,.026,(-1)**j*.54)
for j,hz in enumerate([110,165,220,277.18,330]):
 pluck(39.49+j*.062,hz,.025,1.1)
 pluck(43.05+j*.041,hz*1.335,.019,.77)
# mild side chain for speech intelligibility
env=signal.fftconvolve(np.max(abs(speech),axis=1),np.ones(3600)/3600,mode='same')
mix=mix*(1-.27*np.clip(env[:,None]*12,0,1))+speech
mix[-2100:]*=np.linspace(1,0,2100)[:,None]
mix=np.tanh(mix*1.81)*.739
wavfile.write('sound.wav',R,(mix*32767).astype(np.int16))

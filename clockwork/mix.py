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
mouths={k:[[0,0,0] for _ in range(2700)] for k in ['max','ben','em','kid']}
music=np.zeros_like(mix)
def put(t,y,g=1,p=0,dest=mix):
 i=round(t*R)
 z=y[:len(mix)-i]*g
 dest[i:i+len(z)]+=z[:,None]*np.sqrt([1-p,1+p])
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
 shapes={0:[1,.98,1,1],1:[1.02,1,.98],2:[1.05,1,.94,.88],5:[1.04,1,1.03,1.06],6:[1,.92],8:[1,.95,.92],9:[1.03,.99,1.07],11:[.97,.89,.97,1.03],12:[1.05,1.13],15:[1.1,1.05,1.06],17:[1.12,1.05,.91],19:[1.04,1,1,1.1],21:[1.1,1.03,1,.99],22:[1.06,.99,.96],24:[1.07,1.05,.96,1.07],25:[1.28,1.25,1.31],26:[1,.96,.94,.95]}
 if i in shapes:
  u=np.linspace(0,1,len(y));a=shapes[i]
  speed=np.interp(u,np.linspace(0,1,len(a)),a)
  new=np.cumsum(1/speed)
  y=np.interp(np.arange(new[-1]),new,y)

 y*=.118/(np.sqrt(np.mean(y*y))+.00001)
 y=np.tanh(y*1.29)*.83

 dry=y
 if i==6:y=y*np.clip((.342-clock(len(y)/R))/.049,0,1)
 put(t,y,g,p)
 for delay in [.059,.116,.173]:put(t+delay,y,g*.047*np.exp(-6*delay),-p)
 y=dry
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
schedule=[(0,0,'n'),(1,3.48,'max'),(2,4.94,'ben'),(3,6.68,'max'),
(4,7.61,'max'),(5,9.02,'em'),(6,10.74,'max'),(35,11.55,'em'),(8,12.99,'max'),(9,14.93,'em'),(10,15.95,'max'),
(11,19.55,'max'),(12,21.31,'em'),
(13,23.60,'ben'),(14,24.31,'max'),(15,26.17,'ben'),(16,27.04,'max'),(17,29.35,'ben'),(32,30.69,'max'),
(19,31.98,'ben'),(20,33.30,'max'),(21,34.16,'max'),(22,36.1,'em'),(23,37.54,'max'),(24,38.71,'ben'),(25,40.57,'kid'),(26,41.96,'max')]
for i,start,k in schedule:voice(i,start,k,1,{'max':-.08,'ben':.1,'kid':.21,'em':.12}.get(k,0))
for k,L in mouths.items():
 w=np.array(L)
 for j in range(2,2698):L[j][0]=round(float(w[j,0]*.41+.24*w[j+1,0]+.18*w[j-1,0]+.1*w[j+2,0]+.07*w[j-2,0]),3)
json.dump(mouths,open('mouths.json','w'))
speech=mix.copy()
Path('cache').mkdir(exist_ok=True)
wavfile.write('cache/dialogue.wav',R,(np.clip(mix*1.55,-1,1)*32767).astype('int16'))
mix*=0
# Foley and score. Cue points in seconds, rendered offline.
def hit(t,f,g,d=.14,pan=0):
 q=clock(d)
 put(t,(hiss(d,f,4*f)*.77+hiss(d,f*2,5*f)*.47)*np.exp(-q*6/d),g,pan)
 ping(t,f*.66,d,g*.21,pan,-f)
def tick(t,side,g=1):
 hit(t,1141,.091*g,.044,side)
 ping(t,794 if side<0 else 641,.062,.032*g,side,-317)
def fabric(t,d,g,p):
 q=clock(d)
 put(t,hiss(d,675,6148)*np.sin(q*np.pi/d)**2,g,p)
def pluck(t,f,g,d,pan=0):
 q=clock(d);y=np.zeros_like(q)
 for j in range(1,9):
  y+=np.sin(2*np.pi*f*j*q*(1+.00014*j*j))*(.62+.33*np.cos(2.2*j))*np.exp(-(4+j*.69)*q/d)/j
 put(t,y*np.minimum(1,q*500),g,pan)
 put(t,y*np.minimum(1,q*500),g,pan,music)
def chord(t,hz,d,g):
 for j,h in enumerate(hz):
  pluck(t+j*.014,h,g,d,-.48+.24*j)
def string(t,f,d,g,pan):
 q=clock(d);y=np.zeros_like(q)
 phase=np.cumsum(f*(1+.0048*np.sin(q*33)+.0012*np.sin(q*10)-.013*np.exp(-q*19)))*2*np.pi/R
 for j in range(1,10):
  y+=np.sin(phase*j)*(.77+.21*np.sin(j*3.13))/j
 y*=np.minimum(1,q*7)*np.minimum(1,(d-q)*5)
 put(t,y,g,pan)
 put(t,y,g,pan,music)
# Ticket hall. Paper tension, tearing fibres and split.
put(0,hiss(7.5,79,487),.009)
fabric(.08,.39,.062,.23)
for j in range(34):
 u=j/33
 hit(.425+u*.219,512+845*u,.125*rng.uniform(.44,1),.042,(u-.5)*1.1)
fabric(.37,.4,.122,0)
whoosh(.45,.24,.18);hit(.651,168,.32,.21)
for j in range(12):tick(1.52+j*.451,(-1)**j*.31,.46)
for j in range(4):
 chord(1.64+.38*j,[146.83,220,369.99,440] if j%2==0 else [110,220,329.6,415.3],.38,.028)
fabric(3.19,.4,.012,-.11)
for j in range(4):
 hit(3.58+j*.057,1243-j*91,.075,.116)
fabric(4.86,.24,.012,.33)
hit(7.024,1012,.22,.043)
hit(7.065,553,.19,.07)
for j in range(4):tick(7.09+j*.11,.2,1.18)
# Street stall: low chatter-like air, simmer and ceramic knocks
for p in [-.6,.6]:
 q=clock(11.9);put(7.5,(hiss(11.9,181,1490)*.011+hiss(11.9,1850,5810)*.0047)*(.8+np.sin(q*3.7+p)*.25),1,p)
for j in range(126):
 t=7.51+rng.random()*11.6
 hit(t,rng.uniform(710,1670),rng.uniform(.004,.018),.044,rng.uniform(-.6,.6))
for t in [8.83,14.55]:
 fabric(t,.21,.010,.2)
for t in [14.59,14.69,16.32,16.45,17.38]:
 hit(t,600,.092,.078,-.14);ping(t,485,.067,.025,.15)
# A stretched slurp, then a springy smack on the face.
for p in [-.51,.51]:
 q=clock(.98);s=np.sin(q*np.pi/.98)**.6
 put(16.87,(hiss(.98,405,1700)*.078+hiss(.98,2302,5204)*.031)*s*(.77+.18*np.sin(71*q+p*6)),1,p)
 for j in range(17):
  ping(16.94+j*.044+rng.uniform(-.01,.01),rng.uniform(220,470),.067,rng.uniform(.024,.061),p,3207)
q=clock(.43)
phase=np.cumsum(236+939*q*q+56*np.sin(q*42))*2*np.pi/R
put(17.65,np.sin(phase)*np.sin(np.pi*q/.43)*.072)
hit(18.175,816,.4,.054,.05)
whoosh(18.165,.137,.245)
hit(18.281,291,.52,.11,-.31)
q=clock(.53)
put(18.28,np.sin(np.cumsum(128+196*np.cos(59*q)*np.exp(-7*q))*2*np.pi/R)*np.exp(-7*q),.13,-.18)
for j in range(2):ping(18.45+.14*j,443+j*163,.073,.045,-.2,842)
# Short waltz that cuts off when Ben answers
for j,f in enumerate([293.66,369.99,440,587.33]):
 string(19.43+j*.08,f,1.96,.019,-.4+.26*j)
for j,f in enumerate([196,293.66,392,493.88,587.33]):
 string(21.23+.025*j,f,2.08,.016,-.57+.24*j)
for t,f in [(19.4,146.83),(20.02,220),(20.65,146.83),(21.24,98),(21.88,196),(22.47,293.66),(23.09,392)]:
 pluck(t,f,.054,.62)
fabric(19.55,.39,.052,-.16);hit(20.1,167,.26,.19)
hit(20.38,405,.103,.09)
for j,h in enumerate([987.77,1174.66,1480,1975.5]):
 ping(20.4+.064*j,h,.91,.042)
fabric(21.9,.77,.013,-.39)
chord(22.65,[987.77,1568,1975.5],.72,.056)
q=clock(.37);put(23.36,(np.sin(q*140*np.pi*2)+.54*np.sin(q*280*np.pi*2))*np.sin(np.pi*q/.37)**1.7,.082,-.19)
hit(23.58,520,.11,.061)
# The same watch continues under the family call
for j in range(32):
 tick(24.26+j*.493,(-1)**j*.16,1.02 if j>24 else .36)
for t in [24.22,29.23,34,40.44]:fabric(t,.17,.008,.12)
for t in [24.51,25.36,27.57,28.23,33.53,34.58,37.55,40.79]:
 ping(t,1924,.11,.013,.59,3650)
put(23.4,hiss(21.6,111,786),.006)
q=clock(.31)
put(29.33,np.sin(2*np.pi*(194*q+566*q*q))*np.exp(-q*9),.083)
whoosh(29.54,.34,.086)
hit(29.91,127,.52,.18,.29)
hit(29.924,660,.198,.105,.42)
for j in range(11):ping(29.95+.021*j,rng.uniform(247,543),.046,.018,.27,3737)
# comic rests and payout
for t,f in [(30.65,146),(30.85,220),(31.12,277),(31.53,220),(35.94,193),(37.47,293.66),(37.74,246.94),(38.07,220)]:
 pluck(t,f,.052,.42)
for t in [39.94,40.11,40.28,40.45]:tick(t,-.3,1.11)
for t,h in [(40.46,220),(40.98,330),(41.67,440),(41.99,196),(42.49,246.94),(42.99,293.66),(43.55,369.99)]:
 chord(t,[h,h*1.5,h*2],.35,.032)
for j in range(13):hit(44.11+j*.029,427+.5*j,.122,.059,.09)
fabric(44.14,.38,.026,.17)
hit(44.55,116,.6,.23);chord(44.57,[110,220,277.18,329.63,440],.59,.1)
ping(44.61,1255,.5,.068);ping(44.61,1917,.45,.041)
from score import score
band=score(R)
music+=band
music[-2100:]*=np.linspace(1,0,2100)[:,None]
wavfile.write("On-the-Meter.wav",R,(music/np.max(abs(music))*27200).astype("int16"))
mix+=band
env=signal.fftconvolve(abs(speech).max(axis=1),np.ones(3350)/3350,mode='same')
mix=mix*(1-.28*np.clip(env[:,None]*11,0,1))+speech
mix[-2100:]*=np.linspace(1,0,2100)[:,None]
mix=np.tanh(mix*1.86)*.74
# Offline look-ahead control, including intersample peaks.
from scipy.ndimage import maximum_filter1d, gaussian_filter1d
resampled=signal.resample_poly(mix,2,1,axis=0)
peaks=maximum_filter1d(np.max(abs(resampled),axis=1),size=1301)
resampled/=np.maximum(1,gaussian_filter1d(peaks,sigma=86)/.73)[:,None]
wavfile.write('sound.wav',2*R,(resampled*32767).astype(np.int16))

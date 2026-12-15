"""Dialogue edit, analysis of each actor, and synthesised Foley."""
import json,os
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from scipy import signal
os.chdir(Path(__file__).parent)
R=24000
rng=np.random.default_rng(927)
mix=np.zeros((30*R,2))
mouths={k:[[0,0,0] for _ in range(900)] for k in ['joe','rose','mayor','bob']}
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
 y*=.118/(np.sqrt(np.mean(y*y))+.00001)
 y=np.tanh(y*1.29)*.83
 put(t,y,g,p)
 for delay in [.059,.116,.173]:put(t+delay,y,g*.047*np.exp(-6*delay),-p)
 if k=='n':return
 for j in range(round(t*30),min(900,round((t+len(y)/R)*30))):
  n=round((j/30-t)*R)
  a=y[max(0,n-96):n+960]
  if len(a)<64:continue
  amp=np.sqrt((a*a).mean())
  power=abs(np.fft.rfft(a*np.hanning(len(a)),2048))**2
  ratio=power[145:420].sum()/(power[8:420].sum()+.0001)
  vowel=power[47:92].sum()/(power[19:140].sum()+.0001)
  mouths[k][j]=[round(float(np.clip((amp-.008)*6.7,0,1)),3),round(float(vowel),3),round(float(ratio),3)]
schedule=[(0,0,'n'),(1,4.34,'joe'),(24,6.27,'joe'),(3,8.38,'mayor'),(4,9.90,'mayor'),(5,11.49,'joe'),(6,15.34,'joe'),(7,16.15,'rose'),(8,17.92,'joe'),(9,19.72,'rose'),(13,21.76,'bob',.70,-.42),(14,21.83,'rose',.57,.3),(15,21.71,'mayor',.55,.1),(20,23.43,'joe'),(21,26.48,'joe')]
for a in schedule:voice(*a)
for k,L in mouths.items():
 w=np.array(L)
 for j in range(1,899):L[j][0]=round(float(w[j,0]*.65+.22*w[j+1,0]+.13*w[j-1,0]),3)
json.dump(mouths,open('mouths.json','w'))
# light square ambience
put(0,hiss(30,240,3200),.004)
for t in [2.7,2.88,10.9,11.13,13.75,15.84]:
 ping(t,2150,.11,.016,.6,5600)
for t in [5.60,7.99,25.57]:
 whoosh(t-.19,.18,.26);click(t)
ping(4.20,2010,.19,.07);ping(4.24,1490,.1,.06)
for t in [8.16,8.32,8.46,11.16,11.34]:ping(t,131,.13,.09)
# hard cut to the burning house
q=clock(15.57)
put(14.43,hiss(15.57,60,660)*(.045+.016*np.sin(q*8)))
put(14.43,hiss(15.57,900,6200)*.008)
for t in rng.uniform(14.43,29.95,176):
 q=clock(.044);put(t,hiss(.044,780,5600)*np.exp(-q*160),rng.uniform(.013,.071),rng.uniform(-.7,.7))
q=clock(.8);put(14.43,hiss(.8,34,530)*np.exp(-q*5),1.42)
ping(14.43,109,.77,.48,0,-139)
knock(19.42,.42)
for t in [21.8,22.07,22.42,22.73]:ping(t,90,.2,.17)
ping(25.62,342,.8,.17);ping(25.63,514,.51,.09)
knock(27.37);ping(27.38,730,.22,.06)
q=clock(2.56);put(27.44,hiss(2.56,140,5200)*np.minimum(.23,.013+.012*q+.31*np.clip(q-1.1,0,1)))
for t in [27.48,27.73,27.96,28.14,28.36,28.6,28.73,28.91]:ping(t,rng.uniform(340,619),.11,.046,0,3340)
whoosh(28.88,.77,.45)
# A sip, a quick toast, and the last sputter of the hose
q=clock(.43)
put(3.03,hiss(.43,1020,3450)*np.sin(np.pi*q/.43)*(.024+.012*np.sin(q*94)))
whoosh(19.78,.34,.068)
ping(20.86,708,.107,.056,.34,1703)
q=clock(.43)
put(20.8,hiss(.43,4800,8700)*np.sin(q*np.pi/.43)*.027,1,.47)
knock(29.06)
for t in [29.41,29.55,29.73]:
 ping(t,493,.11,.065,0,4113)
mix[-5200:]*=np.linspace(1,0,5200)[:,None]
mix=np.tanh(mix*1.65)*.927
wavfile.write('sound.wav',R,(mix*32767).astype(np.int16))

"""Original cue "On the Meter". Four little swing choruses in D, with a table for the camera stops."""
import numpy as np
from scipy import signal

def score(rate):
    r=np.random.default_rng(255)
    mix=np.zeros((rate*45,2))
    def add(t,x,g,p):
        k=round(t*rate)
        a=np.array(x[:len(mix)-k])*g
        mix[k:k+len(a)]+=a[:,None]*np.sqrt([1-p,1+p])
    def note(t,m,d,voice,v=1):
        u=np.arange(round(d*rate))/rate
        f=440*2**((m-69)/12)
        z=2*np.pi*f*u
        end=np.minimum(1,(d-u)*26)
        if voice=='bass':
            z*=1+.031*np.exp(-46*u)
            a=(np.sin(z)+.6*np.sin(2*z+.2)+.41*np.sin(3*z)*np.exp(-7*u)+.14*np.sin(4*z+.6))
            a*=np.minimum(1,u*210)*np.exp(-3.35*u/d)*end
            add(t,a,.063*v,-.04)
        if voice=='reed':
            z+=.043*np.sin(32*u)-.61*(1-np.exp(-38*u))
            a=(np.sin(z)+.23*np.sin(3*z)+.07*np.sin(2*z+.4)+.14*np.sin(5*z+.21))
            a*=np.minimum(1,u*59)*np.minimum(1,(d-u)*14)*(.83+.16*np.sin(31*u+.5))
            add(t,a,.033*v,.19)
        if voice=='git':
            y=sum((np.sin(2.05*j)*np.sin(z*j*(1+.000065*j*j)+j*.3)*np.exp(-(2+j*.53)*u/d)/j**.88) for j in range(1,11))
            add(t,y*end*np.minimum(1,u*365),.04*v,-.35)
        if voice=='brush':
            a=signal.sosfilt(signal.butter(2,[2900,8300],btype='bandpass',fs=rate,output='sos'),r.normal(size=len(u)))
            add(t,a*np.sin(u*np.pi/d)**1.5,.009*v,.32)
    def passage(t,b,changes,lick,level=1):
        for j,(bass,x,y,z) in enumerate(changes):
            a=t+4*j*b
            for i,m in enumerate([bass,bass+7]):
                note(a+2*i*b,m,1.61*b,'bass',level*(1-.22*i))
                at=a+(1+2*i)*b
                for n,h in enumerate([x,y,z]):note(at+n*.012,h,.69*b,'git',level*(1-.14*i))
                note(at-.04,1,.115,'brush',level)
                note(at+.54*b,1,.077,'brush',level*.57)
        for offset,pitch,hold in lick:
            note(t+offset*b,pitch,b*hold,'reed',level)
    D=(38,54,57,64);A=(33,55,61,64);B=(35,54,57,62);G=(31,55,59,62);E=(40,55,59,62);F=(42,54,58,64)
    tag=[(0,69,.55),(.67,71,.33),(1,74,.72),(2.7,73,.3),(3,71,.41),(4,69,1.36)]
    passage(.10,.378,[D,A,D,B],tag+[(6.67,64,.33),(7,67,.5),(8,66,.91),(11,62,.49),(12,66,.54),(12.67,67,.33),(13,66,.74)],.94)
    note(6.15,33,.48,'bass')
    passage(7.51,.359,[G,D,E,A],[(.65,71,.35),(1,74,.72),(2.66,71,.34),(3,69,.55),(4,66,1.22),(8.68,64,.32),(9,67,.75),(10.65,71,.35),(11,74,.55),(12,73,1.35)],.89)
    # Hold for the bus line, and let the noodle do the solo.
    passage(14.57,.372,[D,G,A],[(0,66,.66),(1,69,.67),(2,74,1.27),(4,71,.61),(5,74,.72),(6,79,1),(8,76,.52),(9,73,.83)],.95)
    note(18.53,38,.75,'bass')
    for k,h in enumerate([62,66,69,74]): note(18.59+k*.104,h,.7,'git',1.32)
    # The proposal uses the bowed strings in mix.py. The phone breaks the waltz.
    passage(24.29,.411,[D,A,B],tag+[(8,66,.52),(8.65,69,.35),(9,71,.55),(10.71,74,.36),(11.11,78,.57)],.91)
    passage(30.65,.345,[D,G,E,A],[(0,62,.73),(1,66,.53),(1.67,69,.33),(2,73,.75),(3.67,71,.31),(4,71,.85),(7,67,.41),(8,64,.74),(10.68,67,.3),(11,71,.87),(12,69,1.12)],.87)
    note(37.48,38,.68,'bass')
    note(37.52,66,.19,'reed')
    note(37.76,62,.33,'reed')
    # Stop again to hear the ticks. Resolve the opening motif on the receipt.
    passage(40.46,.449,[A,D],[(0,64,.68),(1,67,.55),(1.66,69,.34),(2,73,.68),(3.68,73,.32),(4,74,.88),(5.68,69,.34),(6,66,.62),(7,62,.8)],.87)
    note(44.56,33,.43,'bass',1.3)
    for j in range(2):
        wet=np.zeros(len(mix))
        for lag,g in [(.041,.083),(.071,.052),(.115,.047),(.149,.038),(.231,.023)]:
            n=round((lag+j*.004)*rate)
            wet[n:]+=g*mix[:-n,1-j]
        mix[:,j]+=wet
    return mix

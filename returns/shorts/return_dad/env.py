# voice loudness at 60 Hz (0..1), smoothed: drives every mouth
import wave, json, numpy as np
w=wave.open("../../public/return_dad/voice.wav"); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
hz=60; n=int(len(x)/sr*hz)+1; e=np.array([np.sqrt(np.mean(x[max(0,int((i-.6)*sr/hz)):int((i+1.1)*sr/hz)+1]**2)) for i in range(n)])
e=np.clip(e/np.percentile(e[e>.01],88),0,1)**.8; e=np.convolve(np.pad(e,2,mode="edge"),[.1,.2,.4,.2,.1],"valid")
json.dump({"hz":hz,"e":[round(float(v),3) for v in e]},open("env.json","w")); print(n,round(float(e.max()),2), "peak",abs(x).max())

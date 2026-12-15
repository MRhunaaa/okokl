import os,sys,json
from pathlib import Path
import numpy as np
import onnxruntime as ort
from kokoro_onnx import Kokoro
from scipy.io import wavfile
out=Path(__file__).parent/'lines'
out.mkdir(exist_ok=True)
settings=ort.SessionOptions();settings.intra_op_num_threads=3;settings.inter_op_num_threads=1
session=ort.InferenceSession(os.getenv('KOKORO','/tmp/kokoro.onnx'),settings,providers=['CPUExecutionProvider'])
model=Kokoro.from_session(session,os.getenv('VOICES','/tmp/voices.bin'))
print(list(model.voices.keys()))
cast={'n':'bm_george','joe':'am_michael','mayor':'bm_daniel','rose':'af_heart','bob':'am_fenrir'}
script=[
('n',1.02,"In this town... if you complain about somebody's job, it's yours."),
('joe',1.08,"This coffee's cold."),
('joe',1.1,"What dumbass runs this town?"),
('mayor',1.05,"Oh, thank God!"),
('mayor',.99,"Eleven years."),
('joe',1.12,"Wait. So all I have to do is be a terrible mayor?"),
('joe',1.03,"Well?"),
('rose',1.02,"Best mayor we've ever had."),
('joe',1.1,"Your house is on fire!"),
('rose',.98,"I love the open floor plan."),
('joe',1.07,"Where the hell's the fire department?"),
('joe',.88,"Shit."),
('mayor',1.02,"Don't."),
('bob',.96,"Four more years!"),
('rose',1.07,"Four more years!"),
('mayor',1.1,"Four more years!"),
('joe',1.09,"This coffee's ice cold."),
('joe',1.04,"What kind of dumbass runs this town?"),
('joe',1.04,"You know what? I quit."),
('rose',1,"Oh, I love the open floor plan."),
('joe',1.02,"Where the hell is the fire department?!"),
('joe',1.05,"Oh, shit."),
('n',1.08,"In this town, if you criticize somebody's work, you get their job."),
('joe',1.09,"So... I just have to be a really lousy mayor."),
]
script.extend([('joe',1.08,'What dumb ass runs this town?'),('joe',1.12,'What idiot runs this town?'),('joe',1.12,'What moron runs this town?'),('joe',1.11,'Your HOUSE is on FIRE!'),('joe',1.09,'What kind of idiot runs this town?!')])
for i,(role,speed,s) in enumerate(script):
 file=out/f'{i}.wav'
 if file.exists():continue
 y,sr=model.create(s,voice=cast[role],speed=speed,lang='en-gb' if role in ('mayor','n') else 'en-us')
 inds=np.flatnonzero(abs(y)>.009);y=y[max(0,inds[0]-700):inds[-1]+1300]
 print(i,s,round(len(y)/sr,3),flush=True)
 wavfile.write(file,sr,(y/np.max(abs(y))*28500).astype('int16'))
json.dump(script,open(out/'lines.json','w'))

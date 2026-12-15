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
cast={'n':'bm_george','joe':'am_michael','mayor':'bm_daniel','rose':'af_heart','bob':'am_fenrir','god':'am_santa'}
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
script.extend([
('joe',1.09,"Who the hell came up with this stupid rule?"),
('god',1.06,"Congratulations. You're God."),
('joe',1.11,"Cool. I'm turning off gravity."),
('god',1.13,"What?! You've been God for six seconds, and you're already terrible at it!"),
('god',1.0,"Oh, damn it."),
('joe',1.05,"How's the coffee?"),
('god',1,"It's... perfect."),
('god',1.07,"You're God now."),
('god',1.11,"You idiot! You're the worst God we've ever had!"),
('joe',1.05,"Okay. No more gravity."),
('god',1.12,"You're a terrible God!"),
('god',.97,"Perfect."),
('joe',1.04,"Coffee?"),
('god',1.05,"It's cold."),
('god',1.10,"What the hell?! You're a terrible God!"),
])
for i,(role,speed,s) in enumerate(script):
 if i<29 and i not in [0,1,3,4,5,6,7,8,9,13,14,15,20,21,24]:continue
 file=out/f'{i}.wav'
 if file.exists():continue
 y,sr=model.create(s,voice=cast[role],speed=speed,lang='en-gb' if role in ('mayor','n') else 'en-us')
 inds=np.flatnonzero(abs(y)>.009);y=y[max(0,inds[0]-700):inds[-1]+1300]
 print(i,s,round(len(y)/sr,3),flush=True)
 wavfile.write(file,sr,(y/np.max(abs(y))*28500).astype('int16'))
json.dump(script,open(out/'lines.json','w'))

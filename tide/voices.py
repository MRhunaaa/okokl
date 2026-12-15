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
cast={'n':'bf_emma','frank':'am_eric','bass':'am_onyx','lin':'af_kore','nan':'bf_lily','kid':'am_puck'}
script=[
('n',1.03,'In this town... the fish go fishing.'),
('frank',1.05,'Oh! Twenty bucks.'),
('kid',1.10,'Dad! You got one!'),
('bass',1.1,'Easy. Let him tire himself out.'),
('frank',1.07,"I'm tired."),
('bass',1.07,'Two hundred and forty pounds.'),
('frank',1.17,'One eighty five.'),
('bass',1.12,"They do that when they're scared."),
('bass',1.09,'Quick picture.'),
('lin',1.02,'Frank?'),
('lin',1.08,'Why are you on a dating app?'),
('frank',1.08,"What? I'm not on a dating app."),
('lin',1.08,'Then who the hell is this?'),
('frank',1.04,"Oh, that's Dennis."),
('lin',.94,'Dennis.'),
('frank',1.12,'He picked me up down at the pier.'),
('lin',1.05,'And?'),
('frank',1.12,'Gave me twenty bucks.'),
('frank',1.12,'We kissed.'),
('frank',1.12,'I should have led with the fishing.'),
('frank',1.14,"Hang on. Why are YOU on a dating app?"),
('lin',1.09,"I'm not. My mother sent me this."),
('lin',1.06,'Mom, are you on a date with a fish?'),
('nan',.97,"Linda. I'm seventy nine."),
('nan',1.03,"He owns a boat."),
('nan',.98,'And he can drive at night.'),
('bass',1.05,'Seat belt, gorgeous.'),
('nan',1.01,'Oh, Dennis.'),
('frank',1.12,'Wait a minute. Why are you on a dating app?'),
('lin',1.03,"Mom. That's a fish."),
('nan',1.02,"Linda, I'm seventy nine years old."),
('bass',1.09,'They lie when they’re scared.'),
('frank',1.11,'Should’ve started with the fishing.'),
('lin',1.03,"My mother sent it to me."),
('frank',1.08,'He gave me twenty bucks.'),
('kid',1.16,'Dad, take a picture!')]
for i,(role,speed,s) in enumerate(script):
 file=out/f'{i}.wav'
 if file.exists():continue
 y,sr=model.create(s,voice=cast[role],speed=speed,lang='en-gb' if role in ('nan','n') else 'en-us')
 inds=np.flatnonzero(abs(y)>.009);y=y[max(0,inds[0]-500):inds[-1]+1200]
 print(i,s,round(len(y)/sr,3),flush=True)
 wavfile.write(file,sr,(y/np.max(abs(y))*28500).astype('int16'))
json.dump(script,open(out/'lines.json','w'))

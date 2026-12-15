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
cast={'n':'bm_fable','ben':'am_puck','max':'am_michael','em':'af_heart','kid':'af_bella'}
script=[
('n',1.11,"In this town... you can hire a guy to dump your girlfriend."),
('max',1.06,'Twenty bucks an hour.'),
('ben',1.11,'Fine. Just... let her down easy.'),
('max',1.08,'Got it.'),
('max',1.09,'Emma? Ben sent me.'),
('em',1.11,"He's breaking up with me, isn't he?"),
('max',.99,'Yeah.'),
('em',1.10,"He couldn't even come here himself?"),
('max',1.03,'He made me take the bus.'),
('em',1.04,'You hungry?'),
('max',1.02,'I could eat.'),
('max',1.02,'Emma... Will you marry me?'),
('em',1.03,'Yes!'),
('ben',1.07,'Hello?'),
('max',1.13,"Good news, Ben. You're single."),
('ben',1.08,'Who is this?'),
('max',1.10,'The guy you hired to break up with Emma.'),
('ben',1.11,'That was six years ago!'),
('max',1.13,'You said to let her down easy.'),
('ben',1.13,"And you're sure she's over me?"),
('max',1.13,'Hang on.'),
('max',1.13,'Honey? You still think about Ben?'),
('em',1.03,'Who the fuck is Ben?'),
('max',1.08,"Yeah, you're good."),
('ben',1.14,'Wait. Are you still on the clock?'),
('kid',.96,"Daddy? Who's that?"),
('max',1.09,"That's the man who's putting you through college."),
('max',1.04,"That’s the man who’s paying for your college."),
('ben',1.03,'Wait a minute... are you still on the clock?!'),
('em',1.04,'Who the hell is Ben?'),
('em',.98,'Yes! Oh my God!'),
('ben',1.07,'Six years ago?!'),
('max',1.07,'You said easy.'),
('n',1.10,'In this town... you can hire someone to dump your girlfriend.'),
('ben',1.08,'Oh my God. Are you still on the clock?'),
('em',1.11,"He couldn't tell me himself?"),
('max',1.09,"You said to take it slow.")]
for i,(role,speed,s) in enumerate(script):
 file=out/f'{i}.wav'
 if file.exists():continue
 y,sr=model.create(s,voice=cast[role],speed=speed,lang='en-gb' if role=='n' else 'en-us')
 inds=np.flatnonzero(abs(y)>.009);y=y[max(0,inds[0]-500):inds[-1]+1200]
 print(i,s,round(len(y)/sr,3),flush=True)
 wavfile.write(file,sr,(y/np.max(abs(y))*28500).astype('int16'))
json.dump(script,open(out/'lines.json','w'))

"""Verify actual visible cue extents and timing, plus audio identity."""
import cv2
import hashlib
import os
import json
import numpy as np
import subprocess as sp
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
from captions import lines
cv2.setNumThreads(1)
files=['clean.mp4','captioned.mp4']
def audio(file):
    return hashlib.sha256(sp.check_output(['ffmpeg','-v','error','-i',file,'-map','0:a:0','-c:a','copy','-f','adts','-'])).hexdigest()
def read(name):
    cap=cv2.VideoCapture(name)
    while True:
        ok,img=cap.read()
        if not ok: break
        yield cv2.cvtColor(img[1270:1570],cv2.COLOR_BGR2GRAY)
    cap.release()
if __name__=='__main__':
    digests=list(map(audio,files))
    assert len(set(digests))==1
    bounds=[]
    expected=set(i for a,b,t in lines for i in range(a,b))
    found=set()
    for i,(a,b) in enumerate(zip(*map(read,files))):
        mask=cv2.absdiff(a,b)>85
        if mask.sum()>1100:
            found.add(i)
            y,x=np.where(mask)
            bounds.append([int(x.min()),int(y.min())+1270,int(x.max()),int(y.max())+1270])
    assert i==1349
    stats={'frames_with_text':len(found),'cue_count':len(lines),'max_words':max(len(t.split()) for a,b,t in lines),'caption_timing_difference_frames':sorted(expected^found),'enclosing_box':np.min(bounds,axis=0).tolist()[:2]+np.max(bounds,axis=0).tolist()[2:],'matching_aac_sha256':digests[0]}
    print(stats)
    Path('audit.json').write_text(json.dumps(stats,indent=2))

"""Decode both exports, check presentation and sample the rendered action."""
from pathlib import Path
import os,subprocess as sp,json
import numpy as np,cv2
os.chdir(Path(__file__).resolve().parent)
cv2.setNumThreads(1)
def probe(name):
    v=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',name]))
    movie,audio=v['streams']
    assert (movie['width'],movie['height'],movie['nb_frames'],movie['r_frame_rate'])==(1080,1920,'1350','30/1')
    assert abs(float(v['format']['duration'])-45)<.001 and abs(float(audio['duration'])-45)<.001
    assert audio['codec_name']=='aac' and audio['channels']==2
    return {k:movie[k] for k in ['width','height','nb_frames','duration','r_frame_rate','codec_name','pix_fmt']}|{'audio':audio['codec_name'],'sample_rate':audio['sample_rate'],'audio_seconds':audio['duration']}
def review():
    result={}
    for mode in ('clean','captioned'):
        fn=mode+'.mp4'
        result[mode]=probe(fn)
        cap=cv2.VideoCapture(fn)
        count=0
        pages=[];prev=None;diff=[]
        while True:
            ret,frame=cap.read()
            if not ret:break
            assert frame.shape==(1920,1080,3)
            thumb=cv2.resize(frame,(162,288),interpolation=cv2.INTER_AREA)
            if prev is not None:diff.append(float(cv2.absdiff(prev,thumb).mean()))
            prev=thumb.copy()
            if count%10==0 and mode=='captioned':
                cv2.putText(thumb,str(count),(5,15),cv2.FONT_HERSHEY_SIMPLEX,.42,(255,255,255),1,cv2.LINE_AA)
                pages.append(thumb)
            count+=1
        cap.release()
        assert count==1350
        result[mode]['decoded']=count
        result[mode]['largest_changes']=[int(x)+1 for x in np.argsort(diff)[-15:][::-1]]
        result[mode]['max_change']=round(max(diff),2)
        result[mode]['min_change']=round(min(diff),3)
        for i in range(0,len(pages),30):
            while len(pages)%6:pages.append(np.zeros_like(pages[0]))
            board=np.vstack([np.hstack(pages[j:j+6]) for j in range(i,min(i+30,len(pages)),6)])
            cv2.imwrite(f'board{i//30}.jpg',board,[1,94])
    print(json.dumps(result,indent=2))
    Path('review.json').write_text(json.dumps(result,indent=2))
if __name__=='__main__':review()

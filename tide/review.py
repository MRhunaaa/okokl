from pathlib import Path
import os,subprocess as sp,json,re,hashlib
import numpy as np,cv2
from captions import lines
os.chdir(Path(__file__).resolve().parent)
cv2.setNumThreads(1)
def probe(fn):
 v=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',fn]))
 movie,audio=v['streams']
 assert (movie['width'],movie['height'],movie['nb_frames'],movie['r_frame_rate'])==(1080,1920,'2700','60/1')
 assert abs(float(v['format']['duration'])-45)<.001 and abs(float(audio['duration'])-45)<.001
 assert audio['codec_name']=='aac' and audio['channels']==2
 sha=hashlib.sha256(sp.check_output(['ffmpeg','-v','error','-i',fn,'-map','0:a:0','-c:a','copy','-f','adts','-'])).hexdigest()
 return {k:movie[k] for k in ['width','height','nb_frames','duration','r_frame_rate','codec_name','pix_fmt']}|{'audio':audio['codec_name'],'sample_rate':audio['sample_rate'],'audio_seconds':audio['duration'],'aac_sha256':sha}
def frames(fn):
 with sp.Popen(['ffmpeg','-v','error','-threads','2','-i',fn,'-filter_threads','1','-vf','scale=216:384:flags=area','-f','rawvideo','-pix_fmt','bgr24','-'],stdout=sp.PIPE) as p:
  while buf:=p.stdout.read(216*384*3):
   yield np.frombuffer(buf,np.uint8).reshape((384,216,3))
  if p.wait():raise Exception('decode failed')
def run():
 result={};framesets=[];framesWithText=set()
 for fn in ['Saltwick-Clean.mp4','Saltwick.mp4']:
  print(fn,flush=True)
  result[fn]=probe(fn)
  last=None;diff=[];bright=[];proofs=[];bars=[]
  for i,im in enumerate(frames(fn)):
   luma=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY)
   bright.append(luma.mean())
   if last is not None:diff.append(cv2.absdiff(luma,last).mean())
   last=luma
   region=luma[22:52] if 1160<=i<1257 else luma[241:323]
   if not framesets:bars.append(region.copy())
   else:
    if (cv2.absdiff(region,framesets[0][i])>65).sum()>39:framesWithText.add(i)
    if i%30==12:proofs.append(cv2.resize(im,(144,256),interpolation=cv2.INTER_AREA))
  assert i==2699
  result[fn].update(decoded=i+1,brightness_range=[round(min(bright),2),round(max(bright),2)],night_mean=round(np.mean(bright[2118:]),2),largest_cuts=(np.argsort(diff)[-20:][::-1]+1).tolist(),repeated_frames=int(np.sum(np.array(diff)==0)))
  framesets.append(bars)
  for n in range(0,len(proofs),30):
   page=np.array(proofs[n:n+30]).reshape(5,6,256,144,3).transpose(0,2,1,3,4).reshape(1280,864,3)
   cv2.imwrite('review-%d.jpg'%(n//30),page,[1,94])
  print(result[fn],flush=True)
 expected=set(i for a,b,t in lines for i in range(a,b))
 assert result['Saltwick.mp4']['aac_sha256']==result['Saltwick-Clean.mp4']['aac_sha256']
 result['captions']={'cues':len(lines),'max_words':max(len(t.split()) for a,b,t in lines),'expected':len(expected),'detected':len(framesWithText),'timing_difference_frames':sorted(framesWithText^expected)}
 print(result['captions'])
 data=sp.run(['ffmpeg','-i','Saltwick.mp4','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True,check=True)
 result['loudness']=data.stderr.split('Summary:')[-1].split('[out')[0].strip()
 print(result['loudness'])
 Path('review.json').write_text(json.dumps(result,indent=2))
if __name__=='__main__':run()

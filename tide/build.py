from pathlib import Path
import sys, subprocess as sp,os
os.chdir(Path(__file__).resolve().parent)
ff=['ffmpeg','-loglevel','error','-y']
codec=['-c:v','libx264','-preset','veryfast','-crf','15','-threads','3','-pix_fmt','yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-movflags','+faststart']
cuts=[0,238,482,906,1164,1380,1710,1960,2118,2358,2592,2700]
Path('cache').mkdir(exist_ok=True)
def part(i):
 a,b=cuts[i:i+2]
 print('Shot group',i,a,b,flush=True)
 with sp.Popen(['node','runner.cjs','film',str(a),str(b-1)],stdout=sp.PIPE) as app:
  run(*ff,'-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-framerate','60','-i','pipe:0','-vf','scale=out_color_matrix=bt709','-bf','0','-video_track_timescale','60000',*codec,f'cache/{i}.mp4',stdin=app.stdout)
  if app.wait():raise RuntimeError('drawing failed')
def run(*a,**kw):sp.run(a,check=True,**kw)
if __name__=='__main__':
 mode=sys.argv[1] if len(sys.argv)>1 else 'all'
 if mode in ['audio','all']:run(sys.executable,'mix.py')
 if mode in ['render','all']:
  for i in (map(int,sys.argv[2:]) if len(sys.argv)>2 else range(len(cuts)-1)):part(i)
 if mode in ['finish','all']:
  Path('cache/parts.txt').write_text(''.join("file %d.mp4\n"%i for i in range(len(cuts)-1)))
  run(*ff,'-f','concat','-safe','0','-i','cache/parts.txt','-i','sound.wav','-c:v','copy','-ar','48000','-c:a','aac','-b:a','224k','-movflags','+faststart','Saltwick-Clean.mp4')
 if mode in ['subs','finish','all']:
  run(sys.executable,'captions.py')
  run(*ff,'-i','Saltwick-Clean.mp4','-vf','ass=captions.ass','-c:a','copy',*codec,'Saltwick.mp4')

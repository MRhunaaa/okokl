"""Rebuild, export or inspect the programmable trench animation."""
import sys,subprocess as sp, pathlib,os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
def run(*args):sp.run([str(a) for a in args],check=True)
def encode(folder,out,height):
 run('ffmpeg','-hide_banner','-loglevel','error','-y','-framerate','30','-start_number','0','-i',folder+'/frame_%04d.jpg','-frames:v','438','-an','-vf',f'scale=-2:{height}:flags=lanczos:in_range=full:out_range=tv,format=yuv420p','-c:v','libx264','-threads','3','-preset','veryfast','-crf','15','-movflags','+faststart',out)
 run('ffprobe','-v','error','-show_entries','stream=codec_name,width,height,nb_frames,duration,avg_frame_rate',out)
def extract(src,folder):
 Path(folder).mkdir(exist_ok=True)
 run('ffmpeg','-y','-loglevel','error','-i',src,'-compression_level','2','-start_number','0',folder+'/frame_%04d.png')
 assert len(list(Path(folder).glob('frame_*.png')))==438
if __name__=='__main__':
 cmd=sys.argv[1]
 Path('review').mkdir(exist_ok=True)
 if cmd=='extract':
  extract(sys.argv[2],'reference_frames')
  run(sys.executable,'sheets.py')
 elif cmd=='frame':
  run('node','render.cjs','single',sys.argv[2],'1.5',*sys.argv[3:])
 elif cmd=='render':
  run('node','render.cjs','frames','all','1.5','dual')
  run(sys.executable,'export.py','encode')
 elif cmd=='encode':
  folder=sys.argv[2] if len(sys.argv)>2 else 'frames'
  encode(folder+'-titles','Comparison.mp4',1280)
  encode(folder,'Clean.mp4',1280)
  encode(folder,'Clean-1080.mp4',1920)
 elif cmd=='compare':
  run(sys.executable,'evaluate.py','Comparison.mp4','final')
 elif cmd=='preview':
  run(sys.executable,'-m','http.server','3000','--bind','127.0.0.1')
 else:raise SystemExit('Choose extract, frame, render, encode, compare or preview')

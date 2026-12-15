"""Offline frame rendering, sound mixing and caption burn-in."""
import subprocess as sp,sys,os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
mode=sys.argv[1] if len(sys.argv)>1 else 'all'
if mode not in ('clean','captioned','all','part','assemble'):raise SystemExit(__doc__)
ff=['ffmpeg','-y','-loglevel','error']
codec=['-c:v','libx264','-pix_fmt','yuv420p','-preset','veryfast','-crf','14','-threads','3','-movflags','+faststart','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709']
def part(i):
    name=f'cache/p{i}.mp4'
    enc=sp.Popen(ff+['-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-framerate','30','-i','pipe:0','-vf','scale=out_color_matrix=bt709','-bf','0','-video_track_timescale','30000']+codec+[name],stdin=sp.PIPE)
    try:sp.run(['node','runner.cjs','film',str(150*i),str(150*i+149)],stdout=enc.stdin,check=True)
    finally:
        enc.stdin.close()
        code=enc.wait()
    if code:raise SystemExit(code)
Path('cache').mkdir(exist_ok=True)
if mode in ('clean','all','part'):
    sp.run([sys.executable,'mix.py'],check=True)
    for i in (map(int,sys.argv[2:]) if mode=='part' else range(9)):part(i)
if mode in ('clean','all','assemble'):
    Path('cache/list.txt').write_text(''.join(f'file p{i}.mp4\n' for i in range(9)))
    sp.run(ff+['-f','concat','-safe','0','-i','cache/list.txt','-i','sound.wav','-c:v','copy','-ar','48000','-c:a','aac','-b:a','192k','-movflags','+faststart','clean.mp4'],check=True)
if mode in ('captioned','all','assemble'):
    sp.run([sys.executable,'captions.py'],check=True)
    sp.run(ff+['-i','clean.mp4','-vf','ass=captions.ass','-c:a','copy']+codec+['captioned.mp4'],check=True)

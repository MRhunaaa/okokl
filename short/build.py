"""Run from any directory with python build.py [clean|captioned|all]."""
import subprocess as sp,sys,os
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
mode=sys.argv[1] if len(sys.argv)>1 else 'all'
if mode not in ('clean','captioned','all'):raise SystemExit(__doc__)
ff=['ffmpeg','-y','-loglevel','error']
codec=['-c:v','libx264','-pix_fmt','yuv420p','-preset','veryfast','-crf','14','-threads','3','-movflags','+faststart','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709']
if mode in ('clean','all'):
    sp.run([sys.executable,'mix.py'],check=True)
    enc=sp.Popen(ff+['-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-framerate','30','-i','pipe:0','-i','sound.wav','-vf','scale=out_color_matrix=bt709','-ar','48000','-c:a','aac','-b:a','192k']+codec+['clean.mp4'],stdin=sp.PIPE)
    try:
        for start in range(0,900,150):
            sp.run(['node','runner.cjs','film',str(start),str(start+149)],stdout=enc.stdin,check=True)
    finally:
        enc.stdin.close()
        code=enc.wait()
    if code: raise SystemExit(code)
if mode in ('captioned','all'):
    sp.run([sys.executable,'captions.py'],check=True)
    sp.run(ff+['-i','clean.mp4','-vf','ass=captions.ass','-c:a','copy']+codec+['captioned.mp4'],check=True)

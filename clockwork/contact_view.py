"""Inspect the final compressed file around watch actions at 1:1 crop and phone size."""
from pathlib import Path
import os, subprocess as sp
os.chdir(Path(__file__).resolve().parent)
times=[1.97,3.94,6.10,7.03,24.99,28.57,31.37,37.98]
Path('proof').mkdir(exist_ok=True)
base=['ffmpeg','-v','error','-y','-threads','1']
for i,t in enumerate(times):
    sp.run(base+['-ss',str(t),'-i','Easy.mp4','-filter_threads','1','-vf','scale=270:480:flags=lanczos','-frames:v','1',f'proof/watch{i}.png'],check=True)
from PIL import Image
view=Image.new('RGB',(1080,960))
for i,t in enumerate(times):
    view.paste(Image.open(f'proof/watch{i}.png'),(270*(i%4),480*(i//4)))
view.save('watch.jpg',quality=95)
sp.run(base+['-ss','7.03','-i','Easy.mp4','-frames:v','1','-vf','crop=600:870:480:630','-q:v','2','proof/grip.jpg'],check=True)

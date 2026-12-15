"""Smoke test a distribution with only the files from the zip and installed dependencies."""
from pathlib import Path
import hashlib,os,subprocess as sp,tempfile,sys,zipfile
os.chdir(Path(__file__).resolve().parent)
def digest(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
with tempfile.TemporaryDirectory(dir='.') as temp:
    d=Path(temp)/'Easy'
    with zipfile.ZipFile('Easy-source.zip') as z:
        z.extractall(temp)
    sp.run([sys.executable,'mix.py'],cwd=d,check=True)
    for file in ['sound.wav','mouths.json','On-the-Meter.wav']:
        assert digest(file)==digest(d/file),file
    frames='421,1017,1242,2607'
    for directory in [Path('.'),d]:
        sp.run(['node','runner.cjs','still',frames],cwd=directory,check=True)
    for k in frames.split(','):
        file='proof/'+k+'.jpg'
        assert digest(file)==digest(d/file),file
    print('Archive playback data, music, mix and four shots reproduced')

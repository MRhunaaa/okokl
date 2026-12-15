"""Rebuild selected 60 fps frames and sound from source in an isolated working directory."""
from pathlib import Path
import argparse, hashlib, json, os, shutil, subprocess, sys, tempfile

ROOT = Path(__file__).resolve().parent
SAMPLES = json.loads((ROOT/'tests/samples.json').read_text())

def render(name):
    source = ROOT / name
    expected = SAMPLES[name]
    frames = [Path(x).stem for x in expected if x.startswith('proof/')]
    with tempfile.TemporaryDirectory(prefix='test-',dir=source) as directory:
        here = Path(directory)
        for glob in ('*.cjs','*.js','*.py','engine/*.js','lines/*.wav','lines/*.json'):
            for path in source.glob(glob):
                dest = here/path.relative_to(source)
                dest.parent.mkdir(exist_ok=True)
                shutil.copyfile(path,dest)
        def run(*args):
            subprocess.run(args,cwd=here,check=True,env={**os.environ,'OPENBLAS_NUM_THREADS':'1'})
        for cmd in ['mix.py','captions.py','checks.py']:
            run(sys.executable,cmd)
        run('node','runner.cjs','still',','.join(frames))
        mismatches=[]
        for file,reference in expected.items():
            ok=hashlib.sha256((here/file).read_bytes()).hexdigest()==reference
            if not ok:mismatches.append(file)
            print(name,'OK' if ok else 'DIFFERENT',file,flush=True)
        if mismatches:
            raise SystemExit(f'{name} mismatch on {mismatches}. Compare versions.txt, system fonts and canvas before editing the drawings.')

if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('film',choices=[*SAMPLES,'both'],default='both',nargs='?')
    film=p.parse_args().film
    for name in SAMPLES if film=='both' else [film]:render(name)

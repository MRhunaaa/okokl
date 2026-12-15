"""Local restore, hash audit and render comparison for the Idlewick collection."""
from pathlib import Path
import argparse, hashlib, json, os, shutil, subprocess, tempfile

ROOT = Path(__file__).resolve().parent
ITEMS = json.loads((ROOT/'manifest.json').read_text(encoding='utf-8'))
OUT = ROOT/'restored'
MOVIES = {
    'clockwork': {f:f for f in ('Easy.mp4','Easy-Clean.mp4')},
    'tide': {f:f for f in ('Saltwick.mp4','Saltwick-Clean.mp4')},
    'previews': {f:f for f in ('Saltwick-Preview.mp4','Saltwick-Clean-Preview.mp4')},
    'sky': {'Idlewick-45-'+m+'.mp4':m+'.mp4' for m in ('captioned','clean')},
    'short': {'Idlewick-30-'+m+'.mp4':m+'.mp4' for m in ('captioned','clean')},
    'trench': {'Trench-'+m+'.mp4':m+'.mp4' for m in ('Comparison','Clean','Clean-1080')},
}
def digest(paths, dest=None):
    h=hashlib.sha256()
    count=0
    for path in paths:
        with path.open('rb') as f:
            while block:=f.read(1024*1024):
                h.update(block)
                count+=len(block)
                if dest is not None:dest.write(block)
    return h.hexdigest(),count

def check(name, paths, dest=None):
    expected=ITEMS[name]
    sha,n=digest(paths,dest)
    if sha!=expected['sha256'] or n!=expected['bytes']:
        raise ValueError(f'SHA-256 or length mismatch for {name}: {sha} ({n} bytes)')
    print('OK',name,sha)

def restore(name,verify_only=False):
    parts=[ROOT/p for p in ITEMS[name]['files']]
    if verify_only:
        return check(name,parts)
    OUT.mkdir(exist_ok=True)
    target=OUT/name
    if target.exists():
        return check(name,[target])
    with tempfile.NamedTemporaryFile(dir=OUT,delete=False) as stream:
        tmp=Path(stream.name)
    try:
        with tmp.open('wb') as output:
            check(name,parts,output)
        tmp.replace(target)
        check(name,[target])
    finally:
        tmp.unlink(missing_ok=True)

def inspect(name):
    p=OUT/name
    check(name,[p])
    streams=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',p]))['streams']
    video=next(x for x in streams if x['codec_type']=='video')
    audio=[x for x in streams if x['codec_type']=='audio']
    fps=60 if name.startswith(('Easy','Saltwick')) else 30
    comedy=fps==60 or name.startswith('Idlewick')
    n=2700 if fps==60 else 1350 if name.startswith('Idlewick-45') else 900 if comedy else 438
    width=720 if name.endswith('-Preview.mp4') else 1080 if comedy or '1080' in name else 720
    if not (video['codec_name']=='h264' and video['width']==width and video['height']==width*16//9
            and int(video['nb_frames'])==n and video['avg_frame_rate']==f'{fps}/1'
            and abs(float(video['duration'])-n/fps)<.001 and len(audio)==int(comedy)):
        raise ValueError(f'Unexpected stream format: {name}')
    if comedy and not (audio[0]['codec_name']=='aac' and audio[0]['channels']==2 and abs(float(audio[0]['duration'])-n/fps)<.001):
        raise ValueError(f'Unexpected soundtrack: {name}')
    print(n,'frames,',n/fps,'seconds,',width,'px,',len(audio),'audio stream(s)')

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('action',choices=['verify','restore','inspect','compare'])
    parser.add_argument('selection',nargs='?',choices=['all',*MOVIES],default='all')
    args=parser.parse_args()
    entries=ITEMS if args.selection=='all' else MOVIES[args.selection]
    if args.action=='compare':
        for project,files in MOVIES.items():
            if args.selection in ('all',project):
                if args.selection=='all' and project=='previews':continue
                if project=='previews':project='tide'
                for original,output in files.items():
                    check(original,[ROOT/project/output])
    else:
        for name in entries:
            if args.action=='inspect':
                if name.endswith('.mp4'):inspect(name)
            else:
                restore(name,args.action=='verify')
if __name__=='__main__':
    try:main()
    except (OSError,ValueError,subprocess.CalledProcessError) as exc:
        raise SystemExit(str(exc))

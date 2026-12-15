"""Download verified Idlewick masters with Python 3.10+ and no dependencies."""
from pathlib import Path
from urllib.request import urlopen
import argparse
import hashlib
import json
import tempfile
import time

REV = '5e28efee6564367a8bdbbce725fb42d9bf1b637d'
BASE = f'https://raw.githubusercontent.com/MRhunaaa/okokl/{REV}/'
MANIFEST_SHA = '0dbeed05cdcf5991edca698535a8c39832af73cef4ee2e0692a4ce9b4e54e291'


def get_manifest():
    with urlopen(BASE + 'manifest.json', timeout=45) as response:
        data = response.read()
    if hashlib.sha256(data).hexdigest() != MANIFEST_SHA:
        raise ValueError("Manifest verification failed")
    return json.loads(data)


def append_part(path, stream):
    start = stream.tell()
    for attempt in range(3):
        try:
            with urlopen(BASE + path, timeout=120) as response:
                if response.status != 200:
                    raise ValueError(f'Unexpected HTTP status {response.status}')
                while block := response.read(1024 * 1024):
                    stream.write(block)
            return
        except (OSError, ValueError):
            stream.seek(start)
            stream.truncate()
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)


def verify(path, entry):
    digest = hashlib.sha256()
    with path.open('rb') as f:
        while block := f.read(1024 * 1024):
            digest.update(block)
    if path.stat().st_size != entry['bytes'] or digest.hexdigest() != entry['sha256']:
        raise ValueError(f'File mismatch at {path}. No existing files were overwritten.')


def fetch(target, entry):
    if target.exists():
        verify(target, entry)
    else:
        with tempfile.TemporaryDirectory(dir=target.parent) as work:
            temp = Path(work) / 'download'
            with temp.open('wb') as stream:
                for part in entry['files']:
                    print('Downloading', part, flush=True)
                    append_part(part, stream)
            verify(temp, entry)
            temp.rename(target)
    print('SHA-256 OK', target, entry['sha256'])


GROUPS = {
    'captioned': ['Idlewick-45-captioned.mp4'],
    'clean': ['Idlewick-45-clean.mp4'],
    'both': ['Idlewick-45-captioned.mp4', 'Idlewick-45-clean.mp4'],
    'clockwork': ['Easy.mp4', 'Easy-Clean.mp4'],
    'tide': ['Saltwick.mp4', 'Saltwick-Clean.mp4'],
    'previews': ['Saltwick-Preview.mp4', 'Saltwick-Clean-Preview.mp4'],
    'sources': ['Easy-source.zip', 'Saltwick-source.zip'],
    'extras': ['Easy-4K.png', 'Saltwick-4K.png', 'On-the-Meter.m4a'],
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('selection', nargs='?', default='both',
                        choices=[*GROUPS, 'all'])
    parser.add_argument('--output', type=Path, default=Path('restored'))
    args = parser.parse_args()
    entries = get_manifest()
    args.output.mkdir(exist_ok=True, parents=True)
    names = entries if args.selection == 'all' else GROUPS[args.selection]
    for name in names:
        fetch(args.output / name, entries[name])


if __name__ == '__main__':
    try:
        main()
    except (OSError, ValueError) as exc:
        raise SystemExit(str(exc))

"""Verify that cuts and material caches don't depend on render order."""
from pathlib import Path
import subprocess as sp,hashlib,os
os.chdir(Path(__file__).resolve().parent)
def take(order):
    sp.run(['node','runner.cjs','still',','.join(map(str,order))],check=True)
    return {f:hashlib.sha256(Path(f'proof/{f}.jpg').read_bytes()).digest() for f in order}
if __name__=='__main__':
    beats=[0,177,222,312,462,612,852,980,1162,1225,1527,2278,2693]
    a=take(beats)
    b=take(beats[::-1])
    fail=[i for i in a if a[i]!=b[i]]
    assert not fail,f'Differing frames: {fail}'
    print(f'{len(beats)} independently repeatable frames')

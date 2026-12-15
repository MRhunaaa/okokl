"""Optional frame-by-frame proof sheets, read left to right, top to bottom."""
import cv2,sys,os,numpy as np
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
cv2.setNumThreads(1)
source=sys.argv[1] if len(sys.argv)>1 else "captioned.mp4"
out=Path('sheets')
out.mkdir(exist_ok=True)
v=cv2.VideoCapture(source)
for page in range(9):
    board=np.empty((15*144,10*81,3),np.uint8)
    for i in range(150):
        ok,bgr=v.read()
        if not ok:raise ValueError('Fewer than 1350 frames')
        y,x=divmod(i,10)
        board[y*144:y*144+144,x*81:x*81+81]=cv2.resize(bgr,(81,144),interpolation=cv2.INTER_AREA)
    cv2.imwrite(str(out/f'{page*5}-{(page+1)*5}s.jpg'),board,[1,93])
v.release()

"""Generate a contact strip from the original drawings. No video frames used as input."""
from pathlib import Path
import os,subprocess as sp
from PIL import Image
os.chdir(Path(__file__).resolve().parent)
poses=[134,753,1548,2540]
sp.run(['node','runner.cjs','still',','.join(map(str,poses))],check=True)
strip=Image.new('RGB',(1458,640),'#fff5dc')
for j,n in enumerate(poses):
 strip.paste(Image.open(f'proof/{n}.jpg').resize((360,640),Image.Resampling.LANCZOS),(366*j,0))
strip.save('Saltwick-scenes.jpg',quality=95,subsampling=0)

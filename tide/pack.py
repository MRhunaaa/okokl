import zipfile
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
paths=['*.js','*.cjs','*.py','*.json','*.wav','*.md','*.ass','*.srt','*.txt','engine/*.js','lines/*.wav','lines/*.json','review-*.jpg']
with zipfile.ZipFile('Saltwick-source.zip','w',zipfile.ZIP_DEFLATED) as z:
 for g in paths:
  for p in sorted(Path('.').glob(g)):
   if p.name!='view.py':z.write(p,'Saltwick/'+p.as_posix())
with zipfile.ZipFile('Saltwick-source.zip') as z:
 assert z.testzip() is None
 print(len(z.namelist()),'files')

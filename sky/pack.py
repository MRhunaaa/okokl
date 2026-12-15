import zipfile
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
paths=['*.js','*.cjs','*.py','*.json','*.wav','*.md','*.ass','*.srt','*.txt','engine/*.js','lines/*.wav','lines/*.json']
with zipfile.ZipFile('Idlewick-45-source.zip','w',zipfile.ZIP_DEFLATED) as z:
 for g in paths:
  for p in sorted(Path('.').glob(g)):
   if p.name!='view.py':z.write(p,'Idlewick-45/'+p.as_posix())
with zipfile.ZipFile('Idlewick-45-source.zip') as z:
 assert z.testzip() is None
 print(len(z.namelist()),'files')

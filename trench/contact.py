from PIL import Image,ImageDraw,ImageFont
import cv2 as v
from measure import read
frames=[0,55,143,180,269,401]
sheet=Image.new('RGB',(1428,1360),'#151416')
font=ImageFont.truetype('DejaVuSans.ttf',18)
draw=ImageDraw.Draw(sheet)
cap=v.VideoCapture('Comparison.mp4')
for f in range(438):
 ok,im=cap.read()
 assert ok
 if f not in frames:continue
 i=frames.index(f)
 x=20+(i%2)*708;y=14+(i//2)*448
 draw.text((x,y),f'Frame {f:03d}     •     {f/30:.3f} s',fill='#fff2d1',font=font)
 ref=read(f)
 diff=v.applyColorMap(v.cvtColor(v.absdiff(im,ref),v.COLOR_BGR2GRAY),v.COLORMAP_INFERNO)
 for j,(title,img) in enumerate(zip(('Reference','Reconstruction','Difference'),(ref,im,diff))):
  a=Image.fromarray(v.cvtColor(img,v.COLOR_BGR2RGB)).resize((225,400),Image.Resampling.LANCZOS)
  sheet.paste(a,(x+j*230,y+30))
  if i<2:draw.text((x+j*230+6,y+35),title,font=font,fill='white',stroke_width=2,stroke_fill='black')
sheet.save('Shot-review.jpg',quality=95)

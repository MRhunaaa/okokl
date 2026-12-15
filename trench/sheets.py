from PIL import Image, ImageDraw
import sys
def sheets(folder,out,steps):
 for step in steps:
  frames=list(range(0,438,step))
  for j in range(0,len(frames),50):
   sub=frames[j:j+50]; w=162 if step>=5 else 108; h=w*16//9
   canvas=Image.new('RGB',(10*w,((len(sub)+9)//10)*h))
   for i,n in enumerate(sub):
    a=Image.open(f'{folder}/frame_{n:04d}.png').convert('RGB').resize((w,h))
    ImageDraw.Draw(a).text((1,1),str(n),fill='white',stroke_width=2,stroke_fill='black')
    canvas.paste(a,(i%10*w,i//10*h))
   canvas.save(f'review/{out}-{step}-{j}.jpg',quality=91)
if __name__=='__main__': sheets('reference_frames','ref',[10,5,3,1])

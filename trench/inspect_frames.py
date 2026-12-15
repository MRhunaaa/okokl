from PIL import Image,ImageDraw
import sys
out,w,cols=sys.argv[1:4];w=int(w);cols=int(cols);h=int(w*16/9)
frames=list(map(int,sys.argv[4:]))
im=Image.new('RGB',(cols*w,((len(frames)-1)//cols+1)*h))
for i,f in enumerate(frames):
 a=Image.open(f'reference_frames/frame_{f:04}.png').resize((w,h));ImageDraw.Draw(a).text((1,1),str(f),'red')
 im.paste(a,(i%cols*w,i//cols*h))
im.save('review/'+out+'.jpg',quality=94)

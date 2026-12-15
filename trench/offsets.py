from measure import *
d=json.load(open('movie/measured.json'))
for m in d:
 f=m['f'];x,y,w,h=m['face']
 a,b,W,H,_=min([p for p in faces(v.imread('pass1/frame_%04d.jpg'%f)) if w*.55<p[2]<w*1.55],key=lambda p:np.hypot(p[0]-x,p[1]-y))
 m['offset']=[x-a,y-b,w-W,h-H]
 if f%15==0:print(f,m['offset'])
json.dump(d,open('movie/measured.json','w'))

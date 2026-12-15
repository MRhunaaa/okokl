from measure import *
from PIL import Image,ImageDraw
data=[]
sheets=[]
for f in range(438):
 im=read(f); grey=v.cvtColor(im,v.COLOR_BGR2GRAY)
 shot=sum(f>=i for i in (38,87,154,215))
 if f in [0,38,87,154,215]:
  base=grey;pts=v.goodFeaturesToTrack(base,1400,.01,9)
 q,ok,err=v.calcOpticalFlowPyrLK(base,grey,pts,None,winSize=(21,21),maxLevel=4)
 idx=(ok[:,0]>0)&(err[:,0]<22)
 a,mask=v.estimateAffinePartial2D(pts[idx],q[idx],ransacReprojThreshold=6)
 cand=[p for p in faces(im) if [(p[0]>300 and 540<p[1]<800),(p[0]>490 and 670<p[1]<820),(390<p[1]<610),(p[0]>300 and 520<p[1]<850),(p[0]>315 and 350<p[1]<650)][shot]]
 if not cand: print('miss',f);cand=[data[-1]['face']]
 x,y,w,h,*_=cand[0]
 sub=im[y-h//2:y+h//2,x-w//2:x+w//2];b,g,r=v.split(sub)
 ww=(b>178)&(r>178)&(g>168)&(b.astype(float)>r*.83)
 xs=np.arange(int(w*.22),int(w*.78));ys=np.argmax(ww[:,xs],axis=0)
 slope=np.polyfit(xs,ys,1)[0];angle=np.arctan(slope)
 cap=grey[852:930,40:680]
 if f>0:
  diff=np.abs(cap.astype(int)-prev)
  change=np.mean((diff>90)&((cap>220)|(prev>220)))
 else:change=0
 prev=cap
 data.append(dict(f=f,shot=shot+1,face=[x,y,w,h],rim=round(float(angle),3),motion=round(float(change),4),camera=a.round(5).tolist()))
 if f%3==0:
  tile=v.resize(im[max(0,y-200):y+180,max(0,x-190):x+190],(114,114))
  v.putText(tile,str(f),(0,12),0,.42,(0,0,255),1)
  sheets.append(tile)
 if f>=215 and (f-215)%4==0:
  tile=v.resize(im[300:830,:],(180,132));v.putText(tile,str(f),(0,12),0,.44,(0,0,255),1);v.imwrite('review/d%d.jpg'%f,tile)
json.dump(data,open('review/measured.json','w'))
for i in range(0,len(sheets),80):
 group=sheets[i:i+80]
 while len(group)%10: group.append(group[-1])
 v.imwrite('review/expressions%d.jpg'%i,np.vstack([np.hstack(group[j:j+10]) for j in range(0,len(group),10)]))
print([(d['f'],d['motion']) for d in data if d['motion']>.035])

import cv2 as cv, numpy as np,json,sys,csv,os
from measure import faces,read
from pathlib import Path
cv.setNumThreads(1)
Path('review').mkdir(exist_ok=True)
name=sys.argv[2]; out=Path('review')/name;out.mkdir(exist_ok=True)
cap=cv.VideoCapture(sys.argv[1]);rows=[]
tracks=json.load(open('movie/measured.json'))
def ssim(x,y):
 x=x.astype('float32');y=y.astype('float32')
 blur=lambda a:cv.GaussianBlur(a,(11,11),1.5)
 u,v=blur(x),blur(y)
 return np.mean(((2*u*v+6.5025)*(2*(blur(x*y)-u*v)+58.52))/((u*u+v*v+6.5025)*(blur(x*x)+blur(y*y)-u*u-v*v+58.52)))
def gray(a):return cv.cvtColor(a,cv.COLOR_BGR2GRAY)
def edge(a):return cv.Canny(a,65,130)>0
def match(a,b):return (a&(cv.dilate(b.astype('uint8'),np.ones((5,5),'uint8'))>0)).sum()/max(1,a.sum())
def paint(a):
 b,g,r=cv.split(a)
 return (b>178)&(g>168)&(r>178)&(b>r*.83)
def iou(a,b):return (a&b).sum()/max(1,(a|b).sum())
def low(a):return cv.resize(a,(180,320),interpolation=cv.INTER_AREA)
for f,m in enumerate(tracks):
 ok,im=cap.read();assert ok
 im=cv.resize(im,(720,1280),interpolation=cv.INTER_AREA)
 ref=read(f);x,y,w,h=m['face'];cand=faces(im)
 cand=[p for p in cand if w*.56<p[2]<w*1.55 and abs(p[1]-y)<100 and abs(p[0]-x)<100]
 err=vel=float('nan')
 if cand:
  a,b,*_=min(cand,key=lambda t:np.hypot(t[0]-x,t[1]-y));err=np.hypot(a-x,b-y)
  if f and m['shot']==tracks[f-1]['shot'] and before is not None:vel=np.linalg.norm(np.array([a-x,b-y])-before)
  before=np.array([a-x,b-y])
 else:before=None
 zone=np.s_[y-h*2//3:y+h*2//3,x-w*2//3:x+w*2//3]
 overlap=iou(paint(ref[zone]),paint(im[zone]))
 r,t=low(ref),low(im);g,k=gray(r),gray(t)
 e1,e2=edge(g),edge(k)
 # Local motion relative to the start of each shot, evaluated on background corners.
 if f in [0,38,87,154,215]:
  base=k;pts=cv.goodFeaturesToTrack(base,360,.01,5)
 p,good,loss=cv.calcOpticalFlowPyrLK(base,k,pts,None)
 idx=(good[:,0]>0)&(loss[:,0]<27)
 mat,_=cv.estimateAffinePartial2D(pts[idx],p[idx],ransacReprojThreshold=2)
 frameErr=float('nan')
 if mat is not None:
  mat[:,2]*=4
  frameErr=np.linalg.norm((mat-np.array(m['camera']))@np.array([[100,600,100,600],[200,200,1100,1100],[1]*4]),axis=0).mean()
 rows.append([f,m['shot'],ssim(g,k),err,vel,overlap,(match(e1,e2)+match(e2,e1))/2,frameErr,cv.absdiff(g,k).mean(),cv.absdiff(k,prev).mean() if f else 0])
 prev=k
 if f%20==0:tiles=[]
 diff=cv.applyColorMap(cv.absdiff(g,k),cv.COLORMAP_INFERNO)
 tile=np.hstack([r,t,diff]);cv.putText(tile,str(f),(4,18),0,.55,(0,0,255),2);tiles.append(tile)
 if f%20==19 or f==437:
  if len(tiles)%2:tiles.append(tiles[-1])
  cv.imwrite(str(out/f'sheet-{f//20:02}.jpg'),np.vstack([np.hstack(tiles[i:i+2]) for i in range(0,len(tiles),2)]),[1,88])
assert not cap.read()[0]
keys='frame shot SSIM face_px velocity_px face_IoU edge_match camera_px MAE frame_change'.split()
with open(out/'metrics.csv','w') as fp:
 writer=csv.writer(fp);writer.writerow(keys);writer.writerows(rows)
for i in range(6):
 a=np.array([r for r in rows if not i or r[1]==i])
 print(i,len(a),np.isfinite(a[:,3]).sum(),np.round(np.nanmean(a,axis=0),3))
print('cuts',sorted(np.argsort(np.array(rows)[:,-1])[-4:]))

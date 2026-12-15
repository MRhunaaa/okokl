import cv2 as v,numpy as np,sys
imgs=[]
for f in map(int,sys.argv[1:]):
 a=v.resize(v.imread('short/proof/%d.jpg'%f),(270,480),interpolation=v.INTER_AREA)
 v.putText(a,str(f),(5,22),0,.6,(255,255,255),2)
 imgs.append(a)
while len(imgs)%4:imgs.append(imgs[-1])
v.imwrite('short/look.jpg',np.vstack([np.hstack(imgs[i:i+4]) for i in range(0,len(imgs),4)]),[1,93])

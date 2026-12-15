import cv2 as v,numpy as np,json,sys
v.setNumThreads(1)
def read(f,folder='reference_frames'):
 return v.imread(f'{folder}/frame_{f:04}.png')
def faces(im):
 b,g,r=v.split(im)
 mask=((b>178)&(r>178)&(g>168)&(b.astype(float)>r*.83)).astype('uint8')
 n,lab,stat,cent=v.connectedComponentsWithStats(v.morphologyEx(mask,v.MORPH_CLOSE,np.ones((5,5),np.uint8)))
 return sorted([[int(x+w/2),int(y+h/2),int(w),int(h),int(a)] for x,y,w,h,a in stat[1:] if a>700 and y>90 and w>28 and .6<w/h<2.4],key=lambda p:-p[-1])
if __name__=='__main__':
 for f in range(0,438,10):print(f,faces(read(f))[:4])

import cv2 as v,glob,numpy as np,sys
a=sorted(glob.glob(sys.argv[1]+'/*.jpg'))
if len(sys.argv)>2:a=[f'{sys.argv[1]}/frame_{int(f):04d}.jpg' for f in sys.argv[2:]]
b=[v.resize(v.imread(f),(315,560),interpolation=v.INTER_AREA) for f in a]
while len(b)%4:b.append(b[-1])
v.imwrite('review/output.jpg',np.vstack([np.hstack(b[i:i+4]) for i in range(0,len(b),4)]),[1,94])

function cam(x,y,z,angle=0){layer(360,640,angle,z);c.translate(-x,-y)}
function frame(n){
 fr=n;t=n/60;c=art.getContext('2d');init();seed(7)
 if(t<15.1)sea()
 else if(t<35.3)home()
 else night()
}

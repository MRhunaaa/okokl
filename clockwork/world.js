function foliage(x,y,s,bloom=false){
 layer(x,y,0,s)
 for(let j=0;j<20;j++){
 let a=r(-177,159),b=r(-205,-52)
 twig(0,0,a,b,4,-a*.32,'#2a4539')
 for(let i=0;i<10;i++){
 let u=i/11
 layer(a*u-(1-u)*a*u*.65,b*u,Math.sign(i%2-.5)*r(.26,1.34),r(.26,1))
 let p=path('M0 0Q-40 -36 4 -85Q32 -28 0 0',horiz(-20,21,...pick([['#163643','#287766','#acbe57'],['#164543','#5c943d','#ffd94a'],['#10585b','#3f9784','#c1d979']])),'#1836387d',1.2)
 stroke(0,0,3,-76,'#edfb8d94',1.7);end()
 }
 if(bloom)blossom(a,b,r(.37,1.25),pick([ruby,['#fff7a9','#ff9a11','#ec3525'],['#fff8dd','#ffadb6','#d72a64']]))
 }
 end()
}
function pot(x,y,z){
 layer(x,y,0,z);shade(0,-3,115,18)
 foliage(0,-117,.84,true)
 let d=path('M-71 -129L-57 -21Q-6 8 56 -16L73 -129Z',horiz(-65,68,'#773223','#ed7e3d','#ffa957','#952a33','#582433'),D,4)
 wear(d,-79,-144,163,145)
 for(let j=0;j<2;j++)rope(-65,-72+10*j,64,-72+j*10,23,Y,4)
 box(-80,-145,160,34,7,horiz(-80,80,...brass),D,3);end()
}
function lamp(x,y,s){
 layer(x,y,0,s)
 stroke(0,-430,0,-72,D,8);stroke(-2,-430,-2,-72,Y,2)
 velvet('M-32 -74L-61 -26L-42 54L0 88L42 54L61 -26L32 -74Z',-64,-84,128,167,rad(-6,-6,87,'#fffefa','#fff1b9','#ff9a24','#a32f2c'),4)
 box(-35,-85,70,14,3,horiz(-38,34,...brass),D,4)
 line('M-31 -72L-23 -26L-15 53L0 85L18 53L25 -26L32 -71M-59 -27H59M-42 54H42','#783839',4)
 bolt(0,84,1.6);wash(-143,-145,286,287,rad(0,-8,142,'#fff8ac96','#ffc24400'));end()
}
function fluted(x,y,w,h){
 layer(x,y)
 box(-w/2,0,w,h,4,horiz(-w*.5,w*.5,'#403141','#bf7042','#ffcb83','#97502e','#472338'),D,3)
 for(let j=-.32;j<=.38;j+=.13){
 let a=j*w;stroke(a,0,a,h,'#6c2b2d90',4);stroke(a+3,0,a+3,h,'#ffd579b8',2)
 }
 for(let Y of [0,23,h-48,h-23])box(-w*.61,Y,w*1.22,22,6,horiz(-w*.6,w*.6,...brass),D,3)
 end()
}
function haze(x,y,w,h){
 fleck(x,y,x+w,y+h,20200,['#3610342b','#ffeed149','#62303824','#ffc59247'],2.04,.92,-.7)
}
function floorboards(y,pal){
 for(let i=0;i<8;i++){
 let a=y+i*72,b=a+72
 for(let j=-5;j<5;j++){
 let x=360+(j+i%2*.5)*(185+i*20)
 let p=poly([[x,a],[x+185+i*20,a],[x+205+i*20+(j+i%2*.5)*20,b],[x+(j+i%2*.5)*20,b]],pick(pal),'#552833',2)
 stroke(x+1,a+2,x+172+i*20,a+2,'#fff6c975',3)
 }
 }
 fleck(-130,y,890,1440,7123,['#50252944','#ffda9c60','#4f244236'],3.5,.51)
}
function dust(){
 seed(437)
 for(let j=0;j<55;j++){
 let x=r(-70,831),y=r(-32,1210),a=.3+.61*sin(j+3*t)**2
 oval(x+15*cos(j+t),y-14*sin(t+j*.7),r(.32,2.3),1.8,'rgba(255,242,177,'+a+')')
 }
}

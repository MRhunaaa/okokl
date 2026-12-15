function blossom(x,y,s,pal=['#fff1ce','#fff','#f7aac0']){
 layer(x,y,.33,s)
 for(let j=0;j<6;j++){c.rotate(pi/3);path('M0 -3Q-18 -14 -9 -28Q-1 -37 2 -30Q15 -37 12 -18Q10 -9 0 -3',vert(-33,0,...pal),'#80303989',1.2);stroke(1,-4,3,-21,'#f5946052',2)}
 oval(0,0,9,9,'#ffa13b',0,'#984337',2);fleck(-6,-5,8,4,14,[F,Y],1.6);end()
}
function wave(d,h,x,y,w,z) {
 let p=velvet(d,x,y,w,z,vert(y,y+z,...h),6,.57);clip(p)
 for(let i=0;i<30;i++){
 let a=r(x,x+w),b=r(y,y+z)
 rope(a,b,a+37,b-16,-7,pick(['#ffeabd36','#a1593859','#0a102839']),r(1,4))
 }end()
}
function curls(){
 for(let j=0;j<17;j++){
 let a=j*pi/16,x=119*cos(a),y=14-130*sin(a)+r(-9,3)
 let w=r(23,39)
 oval(x,y,w,w,rad(x-12,y-17,w*1.45,'#cb7a45','#72302d','#3f1d2a','#201121'),0,I,4)
 rope(x-15,y-9,x+7,y-16,-18,'#ffb56857',4)
 }
}
function portrait(k,cost){
 const em=k==='em',b=k==='ben',kid=k==='kid',m=k==='max'
 if(em||kid){
 if(em){
 let d=velvet('M-114 21Q-157 -20 -101 -98Q-81 -182 19 -128Q136 -159 134 -24Q152 58 105 118Q79 145 41 111H-93Q-151 100 -114 21Z',-134,-138,283,263,horiz(-109,125,...chest),7)
 for(let i of [-1,1])for(let j=0;j<4;j++)oval(i*(104+j*5),104-j*24,24,26,rad(i*112-9,90-j*24,40,...chest),0,I,3)
 }
 curls()
 }
 for(let i of [-1,1]){
 oval(i*103,23,19,24,accent(k)[2],0,I,5);rope(i*106,17,i*108,31,-4,'#963933',3)
 if(em)oval(i*112,54,12,21,null,0,'#eda52f',6)
 }
 let d=m?'M-108 -29Q-105 -119 -14 -115Q98 -122 108 -29L99 53Q91 96 41 111Q-28 128 -87 81Q-106 67 -108 -29Z':'M-109 -18C-99 -152 99 -142 108 -26C137 119 -88 162 -108 30Z'
 let f=velvet(d,-118,-95,238,225,rad(-28,-5,151,...accent(k)),8,.25)
 clip(f)
 path('M-121 -63Q-32 -124 112 -69L113 9L91 -22Q9 -47 -60 -35L-104 -9Z','#56204529')
 if(m){
 path('M-122 24Q-85 58 -43 49Q-14 41 34 49Q91 63 122 3L101 128H-97Z','#78333727')
 for(let j=0;j<50;j++){
 let a=r(-1.38,1.38),x=sin(a)*91,y=31+cos(a)*r(56,86)
 stroke(x,y,x-1,y+3,'#49193378',1.47)}
 }
 end()
 if(b){
 let hair=['#ffe588','#fb9438','#be4327','#672236']
 wave('M-109 13L-137 -51L-115 -56Q-136 -78 -143 -102Q-112 -92 -89 -97Q-95 -127 -79 -149Q-55 -125 -38 -132Q0 -181 50 -170L30 -143Q89 -151 125 -111L99 -104Q152 -76 123 -45L105 10L81 -52Q27 -71 -8 -50L0 -73Q-12 -51 -57 -48L-51 -66Q-92 -58 -90 -19Z',hair,-146,-175,291,198)
 line('M-103 -89Q-86 -74 -49 -97M-36 -102Q-8 -123 33 -124M53 -110Q80 -107 94 -92','#ffe79694',6)
 }else if(m){
 let hair=['#826172','#393247','#172038','#101327']
 wave('M-110 9Q-110 -42 -132 -69L-112 -68Q-121 -122 -62 -125Q-1 -178 80 -142Q116 -142 125 -114Q154 -90 118 -49L102 17L84 -7L76 -67Q58 -49 3 -48L14 -67Q-62 -39 -88 -59L-87 -5Z',hair,-127,-149,268,179)
 line('M-73 -100Q-9 -137 36 -120M25 -94Q64 -110 93 -94','#b9dcff67',6)
 if(cost==='work'){
 layer(-7,-94,-.092)
 velvet('M-104 12L-118 -53Q-123 -72 -98 -79Q-3 -110 106 -74Q122 -72 113 -47L103 8Z',-123,-99,245,120,horiz(-117,119,...turq),6)
 line('M-113 -67Q-16 -104 109 -64M-100 -12Q-5 -36 103 -11',Y,4)
 velvet('M-110 -7Q-2 -37 111 -4Q83 22 52 16L-73 18Q-119 13 -110 -7Z',-113,-21,225,45,vert(-21,21,'#355263','#12182a'),5)
 oval(-12,-33,34,33,horiz(-45,24,...brass),0,I,3)
 heart(-12,-33,1.19,'#f83649',true);end()
 }
 }else if(em){
 for(let j=0;j<8;j++){
 let a=.28+j*.36,x=100*cos(a),y=-36-68*sin(a)
 oval(x,y,32,28,rad(x-10,y-12,41,...chest),0,I,3.8)
 rope(x-20,y-3,x+4,y-11,-17,'#ffb2708c',3)
 }
 line('M-103 -53Q-49 -196 107 -76',cost==='wedding'?F:'#d82846',10)
 blossom(87,-97,1.36);blossom(116,-66,.75)
 }else{
 let p=velvet('M-122 28Q-153 -149 -24 -164Q69 -188 123 -88Q150 -18 118 17L95 -11Q53 -108 -53 -71Q-96 -57 -100 18Z',-137,-172,270,192,vert(-170,27,...flag(k)),6)
 for(let i of [-1,1]){
 oval(i*43,-133,27,31,F,0,I,4);oval(i*39,-131,8,15,I)
 path('M'+(i*62)+' -76l10 27 13 -18',F,I,3)
 }
 line('M-17 -98l-6 8M16 -98l6 8',I,4)
 }
}
function face(k,p){
 let [a,v,h]=p.silent?[0,0,0]:mouthData[k][fr]
 let em=k==='em',b=k==='ben',kid=k==='kid',m=k==='max'
 let blink=1
 for(let u of p.bl||[])blink*=1-pulse(u,.143)
 let g=p.g||0,s=p.s||0
 layer(g*6,0)
 mark(k+'Eyes',0,0)
 for(let i of [-1,1]){
 let op=(p.o??.93)*blink*(i===1?1-(p.wink||0):1),x=i*(b?39:35)
 layer(x,0)
 if(op<.13)rope(-28,-2,26,-3,s>.5?-16:12,I,5.4)
 else{
 layer(0,1,0,kid?1.08:1,op)
 let eye=oval(0,0,29,27,vert(-29,10,'#bea5b8','#fff','#fff'),0,I,4.5)
 clip(eye)
 let u=g*12-i*2,w=(p.d||0)*11
 oval(u,w,12,17,em?'#693129':kid?'#405f4e':b?'#35718b':'#472a3d',0,I,2)
 oval(u,w-1,7,13,I);oval(u-4,w-8,4,5,'white');oval(u+4,w+6,1.6,1.6,F)
 end();end()
 if(op<.68)rope(-27,-op*21,27,-op*21,-2,I,5)
 if(em)line('M'+(i*21)+' '+(-op*15)+'q'+i*14+' 1 '+i*18+' -13',I,5)
 }
 layer(0,-38+(p.lift||0)-4*a+(i===1?p.ask||0:0),-i*(p.b||0),1,em?.74:1)
 path('M-25 1Q-15 -11 20 -7Q31 -4 25 1Q-3 -3 -22 6Z',b?'#88371e':'#39202a',I,2.6)
 end();end()
 oval(i*72,31,18,8,em?'#be302a74':'#f0676069',i*-.19)
 for(let j=0;j<3;j++)oval(i*(63+j*9),29+j%2*7,2.2,2.1,em?'#85302e':'#c66c43')
 }
 if(b)for(let i of [-1,1]){
 layer(i*40,2,.03*i)
 box(-37,-32,74,64,19,'#baf9ff14',I,5);line('M-27 -18L-32 -5M-17 -21L-23 -12','#fff9',4)
 stroke(i*38,-9,i*64,-15,I,5);end();stroke(-4,-3,5,-3,I,4)}
 oval(0,25,10,7,em?'#bb522d':'#f39971');line('M-9 25Q-1 34 7 28',em?'#71212d':'#a34a3f',2)
 layer(0,53)
 let w=22+11*v+9*s-8*h,j=4+a*(26+11*v),u=-s*9
 if(p.slurp)oval(0,0,10,11,'#401225',0,I,4)
 else if(a<.073&&!p.grin)rope(-w,u,w,u,-2*u,I,5)
 else {
 if(p.grin)j=max(17,j)
 let mouth=path('M-'+w+' '+u+'Q0 '+(-j*.48-u*.68)+' '+w+' '+u+'Q'+w+' '+j+' 0 '+j+'Q-'+w+' '+j+' -'+w+' '+u,'#421629',I,4)
 clip(mouth);oval(2,j+3,21,11,'#ef5375')
 box(-39,-17,78,p.grin?28:22,7,'#fffce9',I,1.7)
 if(kid)box(-3,0,8,8,1,'#421629')
 stroke(4,-4,4,4,'#ad9290');end();line(mouth,I,4)
 }
 end();end()
}

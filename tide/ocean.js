function money(x,y,s=1,a=0){
 layer(x,y,a,s)
 snap('money',-110,-64,221,128,()=>{
 let p=path('M-97 -49Q-51 -31 -7 -43T97 -39L99 48Q50 28 -10 44Q-58 55 -100 36Z',horiz(-101,94,'#709e6b','#ddf1ab','#acd888','#659065'),I,4)
 wear(p,-105,-55,210,110)
 c.scale(.9,.79);line(p,'#275441',2)
 oval(0,1,36,40,'#22513e',0,'#eff5bd',3)
 label('20',0,0,39,'#fffbc3','DejaVu Serif')
 for(let i of [-1,1]){label('20',i*64,-11,19,'#215344');for(let y=3;y<24;y+=5)stroke(i*45,y,i*83,y,'#497241',2)}
 });end()
}
function spray(x,y,start,s=1){
 let a=t-start;if(a<0||a>1.12)return
 seed(901);layer(x,y,0,s)
 for(let j=0;j<124;j++){
 let X=a*r(-400,400),Y=a*(790*a-r(112,838)),w=r(2,13)*(1-a*.85)
 if(Y>12)continue
 oval(X,Y,w,w*r(1,3),pick(['#fffdea','#98fcf8','#dbfffe','#11bee8','#a4eeffbc']),-.002*X)
 oval(X-w*.3,Y-w*.47,w*.42,w*.62,'#fff')
 }
 end()
}
function bait(){
 let l=curve(0,1.72),reach=curve(2.35,3.04),yank=curve(3.18,3.72),fly=curve(3.25,3.87)
 let x=202+438*fly,y=448-160*sin(fly*pi)+661*fly*fly,z=1.21
 let X=479+22*cos(4*t)*(1-reach)+438*fly,Y=583+30*sin(t*5)*(1-reach)-218*sin(fly*pi)+704*fly*fly
 cam(mix(332,360,l)+95*yank,mix(571,641,l)+115*yank,mix(1.26,1.04,l),-.03*sin(l*pi))
 bg('harbor',harbor);glints()
 snap('dock',-166,640,681,806,pier)
 layer();alpha(1-yank);shade(228,911,158,24,'#372339c9');end()
 let R=[mix(119,(X-x-80)/z,reach),mix(201,(Y-y)/z,reach)]
 human('frank',x,y,z,{look:.97,down:.57,open:1-.58*pulse(1.3,.47)+.21*reach,smile:.7-1.4*yank,tilt:.14-.18*pulse(2,.58),blinks:[1.04,3.19],kick:-sin(fly*pi)*.72,L:[-117-60*yank,228-293*yank+173*curve(3.62,3.89)],R,hx:18*reach})
 rope(X,Y-42,948,1163,-78,I,3.8);rope(X,Y-42,948,1163,-78,F,1.28)
 money(X,Y,1,.1*cos(4*t)+.23*fly)
 oval(X,Y-41,7,9,'#d0c5a3',0,I,2)
 if(reach>.83)hand('frank',x+R[0]*z,y+R[1]*z,1.28)
 if(!reach)gleam(X+76,Y-34,1.8*abs(sin(t*6)))
 if(t>3.40){
 clip('M-130 940H890V1450H-130Z')
 waves(1470-358*curve(3.40,3.59))
 snap('dock',-166,640,681,806,pier)
 end()
 }
 spray(615,1112,3.644,1.48);end()
}
function hull(){
 path('M-70 17 Q338 63 848 -39L750 216Q362 247 -9 199Z',vert(7,227,'#812d2b','#e45739','#ad2926','#4a182a'),D,8)
 for(let j=0;j<4;j++){
 let d='M'+(-59+j*15)+' '+(35+43*j)+' Q331 '+(100+43*j)+' '+(815-j*15)+' '+(7+43*j)
 line(d,'#512137',3);line(d,'#ffb55f74',1.25)
 }
 fleck(0,48,720,206,2450,['#5a133162','#ffb87252','#ffea9640'],2,.39)
 line('M-56 5Q330 76 840 -26',D,44)
 line('M-56 2Q330 73 840 -29','#f1b66a',35)
 line('M-56 -10Q330 61 840 -41',F,6)
 for(let x=32;x<800;x+=98)bolt(x,22-(x-300)**2*.000088,1.52)
 label('SALTWICK',340,130,62,F,'DejaVu Serif',D,4)
 for(let x of [37,666]){
 twist(x,-17,x,88,0,13)
 oval(x,138,69,78,'#211d30',0,I,5);oval(x,138,43,52,'#723040',0,'#504452',5)
 for(let i=0;i<14;i++){let a=i*pi/7;stroke(x+51*cos(a),138+60*sin(a),x+62*cos(a+.12),138+72*sin(a+.12),'#483d4d',7)}
 }
}
function waves(y){
 layer(0,y)
 snap('froth',-148,-80,1010,690,()=>{
 let p=path('M-150 12Q-11 -32 127 -6T406 1Q551 -21 652 6T872 -6V630H-150Z',vert(-15,400,'#7af2db','#00abbc','#135387','#0b3158'),F,7)
 clip(p);for(let i=0;i<5600;i++){
 let x=r(-152,871),y=r(-12,557)
 daub(x,y,r(2,51),r(.45,6),pick(['#0e3a656b','#94ffc359','#fffecc68','#1ddbe148','#11426976']),r(-.078,.08))
 }
 end()
 });end()
}
function rod(){
 let a=-.37+.17*sin(8*t)*range(4,5.9)+.11*curve(5.68,6.6)+.08*pulse(6.11,.48)
 layer(384,695,a)
 path('M55 -146Q1 -131 -19 -77L13 -53Q13 -99 80 -119Z',vert(-133,-60,'#e14123','#fc9d3b'),I,5)
 let d='M0 110 Q-8 -302 -262 -369'
 line(d,I,14);line(d,'#bb5a34',8);line(d,'#ffdc79',2)
 box(-14,-103,29,225,8,'#744432',I,5)
 for(let i=-94;i<111;i+=11)stroke(-9,i,11,i-5,'#d6a05c',3)
 rope(-262,-369,-462,22,31,I,2.8)
 oval(-19,-21,43,43,horiz(-70,30,Y,'#d26927','#fbb330'),0,I,6)
 oval(-19,-21,29,29,'#204860',0,I,4)
 layer(-19,-21,t*13)
 stroke(0,0,0,35,F,7);oval(0,35,10,10,'#702d27',0,I,4);end()
 fin(48,-77,.16,1.35);fin(58,52,-.13,1.4)
 end()
}
function trophy(photo=false){
 let u=photo?0:curve(12.99,13.94)-curve(14.07,14.4),fly=photo?0:curve(14.31,14.98)
 let X=204+11*u+3*sin(t*5)*(photo?0:1)-502*fly,Y=631-166*u+(photo?0:6*sin(6*t))+537*fly*fly,a=-1.55+.13*u-1.42*fly,z=.96
 path("M207 559L536 539L617 892H155Z",horiz(168,591,"#645437","#393344","#62482d"),I,7)
 let grips=[]
 for(let i of [-1,1]){
 let d=i<0?131:284
 let x=mix(X-sin(a)*d-61*cos(a),368+i*163,curve(0,.46,fly)),y=mix(Y+cos(a)*d-61*sin(a)+30,648,curve(0,.46,fly))
 grips.push([x,y,i])
 let q="M"+(370+i*149)+" 523 Q"+(370+i*233)+" "+(y+56)+" "+x+" "+y
 line(q,I,73);line(q,vert(513,747,"#c33227","#ff8f34","#bc3721"),60)
 }
 fish('bass',369,382,1.24,{held:1,tilt:-.05*u,look:photo?0:-.62+.65*range(12.41,13.42),down:.4,open:photo?.86:.78-.68*u,smile:.94,grin:photo||t>12.63,pout:u>.64,blinks:[9.82,12.43],silent:photo})
 human('frank',X,Y,z,{rot:a,look:photo?0:.48,open:photo?.55:.62+.5*range(9.85,11.4),brow:.19,smile:-.54,kick:-.125-(photo?0:.24*pulse(9.86,.58)+.15*pulse(10.46,.39)+.39*pulse(14.16,.49)),blinks:[8.35,11.24,13.75],L:[-97,189],R:[89,photo?204:204+28*pulse(10,.69)-19*pulse(13.65,.66)],silent:photo})
 if(u>.5){
 layer(358-24*u,448,-.14,curve(.5,.84,u)*1.55)
 path('M17 -7 Q-6 -23 -17 -7L-9 0 Q-21 13 0 11Q13 11 20 6',vert(-11,10,'#ff976c','#c93343'),I,3)
 line('M-11 0L6 1',I,2);end()
 }
 for(let [x,y,i] of grips)fin(x,y,1.57+i*.16,1.03)
 if(!photo&&t<14.38){
 for(let j=0;j<6;j++){
 let n=(t*1.38+j*.27)%1
 layer(X-92+j*69,Y+74+154*n*n,0,.9);alpha(1-n*n)
 path('M0 -11Q-8 2 -3 6Q7 9 5 2Z','#ace5ffbc','#327aac',1)
 oval(-1,2,1.6,2,F);end()
 }
 }
}
function sea(){
 if(t<3.96)return bait()
 let rock=sin(t*3.4)*9
 if(t<6.87){
 cam(360+18*sin(t*2),613,1.02+.05*curve(4,6.86))
 bg('harbor',harbor);glints()
 layer(0,rock,-.018*cos(t*3))
 fish('kid',167,640+19*sin(9*t),.74,{look:.8-1.7*range(4,4.52)+.1*range(5.2,6.5),down:-.6,open:1.15,smile:1,blinks:[5.12],tilt:.09*sin(8*t)})
 fish('bass',485,482,1.28,{held:1,look:-1,down:.25,open:.69,brow:.1,smile:.37,blinks:[4.8,6.28],tilt:.05*sin(t*6)})
 line("M541 642Q619 734 419 731",I,70);line("M541 642Q619 734 419 731","#ed6431",58);rod();layer(0,777);snap('boat',-80,-76,954,335,hull);end();end();waves(945+sin(t*3+1)*8)
 }else if(t<8.03){
 cam(366,642,1.14+.21*curve(6.87,8))
 bg('harbor',harbor);glints()
 let yy=531+sin(6*t)*15
 human('frank',339,yy,1.88,{open:.41,smile:-.62,tilt:.08,look:.69,down:-.55,R:[137,141],L:[-157,135]})
 waves(774+rock)
 }else{
 let zoom=range(9.98,11.21,.096)
 cam(360-128*zoom,615+.2*rock-114*range(13.26,14.57,.38),1+zoom*.78+.29*range(13.26,14.57,.38)+.055*range(11.22,12.7))
 bg('harbor',harbor);glints()
 layer(0,rock)
 trophy()
 layer(0,817);snap('boat',-80,-76,954,335,hull);end()
 end();waves(981+rock);spray(48,950,14.735,1.38)
 if(t>12.74&&t<13.09)wash(-100,-100,970,1460,'rgba(255,253,246,'+((1-curve(12.76,13.09)))+')')
 }
 end()
}

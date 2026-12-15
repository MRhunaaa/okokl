function balloon(x,y,s,pal){
 layer(x,y,0,s)
 for(let a of [-1,1])stroke(21*a,49,10*a,89,'#4b2845',2)
 let d=path('M-24 56C-132 -67 -24 -106 10 -95C69 -92 102 -40 26 56Z',horiz(-61,60,...pal),'#71283e',2)
 clip(d)
 for(let j=-2;j<=2;j++){
 let a=j*11
 line('M'+a+' 62 Q'+a*5+' -43 '+a*.45+' -98','#ffefc6',13)
 }
 end()
 box(-14,83,28,21,5,'#985532',D,2);end()
}
function vista(){
 seed(6424)
 wash(-145,-135,1110,1590,vert(-100,713,'#1943a4','#338ecc','#8ddae8','#ffe698','#fab470'))
 for(let i=0;i<680;i++){
 let x=r(-141,855),y=431-153*Math.exp(-(((x-131)/91)**2))-121*Math.exp(-(((x-687)/146)**2))+r(-99,45)
 daub(x,y,r(11,81),r(8,48),pick(['#ffcfcb59','#fff9d68a','#fff8dd85']),0,12)
 }
 for(let j=0;j<3;j++){
 let y=630+41*j
 for(let i=0;i<10;i++){
 let x=i*140-206,w=r(93,256),h=r(110,312)-36*j
 let p=new Path2D;p.moveTo(x-w,y)
 for(let k=-45;k<=45;k++)p.lineTo(x+k*w/45,y-h*(1-abs(k)/45)+r(-9,6))
 p.closePath()
 path(p,vert(y-h,y,['#6379b0','#386f96','#195873'][j],['#c7c2db','#8eaac5','#408189'][j]))
 clip(p)
 for(let a=0;a<85;a++){
 let X=r(-w,w),Y=r(0,h)
 twig(x+X,y-Y*1.04,x+X-w*.26,y-Y+77,r(2,18),19,pick(['#ffcfb444','#194f713b','#fff8e636']))
 }
 if(!j){
 daub(x,y-h,113,53,'#fff5e1',0,27,.57)
 fleck(x-77,y-h-11,x+85,y-h+75,114,['#fffcea','#9ebedf99'],7,1.46,.77)
 }
 end()
 }}
 wash(-150,635,1084,264,vert(623,877,'#86dada','#319fbc','#73d3c4','#0e7185'))
 fleck(-150,645,874,892,2366,['#ffecaa8b','#a6fbf2bb','#2257756e'],11,.18)
 for(let i=0;i<48;i++){
 let x=r(-125,879),y=r(566,623)
 box(x,y,23,638-y,0,pick(['#fbc578','#fceac4','#ffb797']))
 poly([[x-4,y],[x+11,y-16],[x+31,y]],'#a63442')
 for(let a=0;a<2;a++)box(x+3+a*11,y+4,5,10,1,D)
 }
 for(let x of [276,315,345]){
 box(x,501,31,119,4,vert(500,618,F,'#dd8159'))
 path('M'+(x-6)+' 502l22 -69 20 69Z','#822c4f')
 box(x+9,519,12,35,7,'#604566')
 }
 floorboards(844,['#ba6a4d','#dd995e','#e99569','#ecae6d'])
 for(let x=-150;x<880;x+=62)fluted(x,730,33,146)
 wood(-142,704,1097,42,2)
 for(let i=0;i<22;i++)foliage(i*55-196,919,r(.23,.59),true)
 for(let s of [-1,1]){
 layer(360,0,0,s,1)
 path('M272 937Q363 609 291 285L100 184L278 209L206 23L332 129L341 -143H478L434 891Z',horiz(246,430,'#4b2031','#aa6743','#663036','#301f31'))
 for(let i=0;i<148;i++)rope(385+r(-35,39),r(0,900),319+r(5,59),r(117,919),63,'#efb35933',2)
 for(let j=0;j<67;j++){
 let x=r(-191,517),y=r(-126,42)+x*.61
 daub(x,y,91,82,pick(['#6b183a','#df2a47','#f56573','#942443']))
 for(let i=0;i<90;i++){
 let X=x+r(-99,99),Y=y+r(-90,71)
 daub(X,Y,r(3,14),r(3,15),pick(['#ff8597','#ffcac4','#fe6157','#ffb588','#ee394b','#fff2d3']))
 }
 }
 end()
 }
 haze(-110,-90,986,1385);wash(-114,-110,961,1327,rad(480,319,465,'#ffde885c','#ffd58800'))
}
function petals(n=61){
 seed(73)
 for(let j=0;j<n;j++){
 let a=r(0,8)+t*r(2,5),x=r(-98,840)+51*sin(.86*t+j),y=(r(0,1540)+t*r(55,184))%1540-122
 layer(x,y,a*.7,r(.25,.95)*(.1+abs(sin(a))),r(.4,1.2))
 path('M0 3Q-18 -14 -2 -17L2 -12Q13 -16 11 -2Q8 4 0 3',pick(['#ffc89e','#ff6781','#fff5df','#ffbdc0']))
 end()
 }}
function ring(x,y,s,a=0){
 layer(x,y,a,s)
 mark('gem',0,-22)
 oval(0,0,22,21,null,0,I,9);oval(0,0,22,21,null,0,horiz(-18,22,...brass),5)
 path('M-16 -30L-10 -38H10L16 -30L0 -17Z',horiz(-18,18,'#209cec','#efffff','#9deaff','#2360ae'),I,2.3)
 line('M-12 -30H15M-9 -37L-5 -30L0 -20L7 -30L2 -37','#ffffff',1.5)
 gleam(9,-35,1.7*abs(sin(t*8))+.24);end()
}
function jewelBox(open){
 layer(3,-18)
 box(-47,-11,95,34,9,vert(-15,22,...ruby),I,4)
 box(-48,-16,97,16,6,'#681329',I,4)
 stroke(-42,0,42,0,Y,3);bolt(0,9,1)
 layer(0,-14,0,1,.025+open*.975)
 box(-47,-75,95,78,11,vert(-71,0,...ruby),I,4)
 box(-38,-64,77,58,11,'#511330','#ffab57',2)
 end()
 if(open>.01){ring(1,-26,open);box(-25,-13,51,9,4,'#761630',I,2)}
 if(open<.6){layer(0,-12,0,1,1-open);box(-48,-26,97,24,8,vert(-28,0,...ruby),I,4);end()}
 end()
}
function closeRing(){
 let pct=curve(21.86,22.74),y=601,x=263+163*pct
 layer(347,614,.087,1.31+.17*pct);c.translate(-347,-614)
 // The ring is split at the finger contour for the slide.
 let finger=path('M862 562Q683 492 549 485Q475 441 408 459L289 476Q242 489 267 508Q273 516 310 514L446 520L242 557Q194 580 233 605L254 607L448 584L283 642Q250 661 274 681Q298 692 333 680L478 640L389 708Q357 743 405 750L570 670L618 650L891 696',vert(471,727,...honey),I,8)
 wear(finger,206,445,711,333,.32)
 line('M299 564Q312 575 311 586M320 562L330 577M325 645L337 659M476 544Q561 552 567 587','#ab4c36',3)
 path('M232 577Q238 563 270 564Q284 575 274 592L235 597Z','#db3453','#9e273d',2)
 layer(x,579-(x-261)*.12,-.113)
 mark('finger',0,0)
 let d=box(-15,-42,30,78,9,horiz(-18,18,...brass),I,4)
 layer(-1,-45,0,1.8);mark('band',0,25)
 path('M-23 -4L-13 -18H13L22 -4L0 15Z',horiz(-20,21,'#52ade3',F,'#89e6ff','#2979d1'),I,3)
 line('M-22 -4H21M-10 -18L-6 -5L1 14L9 -4L5 -16',F,2);gleam(-8,-16,1.6+cos(t*8));end()
 end()
 let pull=curve(22.77,23.34)
 layer(x-17-375*pull,579-(x-261)*.12)
 path('M-594 -182L-246 -145Q-99 -211 -32 -116L-30 -74Q-42 -55 -70 -71L-133 -98L-181 8L-46 51Q21 8 45 33Q72 59 33 83Q-61 154 -235 91L-584 109Z',vert(-145,138,...cream),I,7)
 line('M-142 62Q-104 94 -38 96M-40 -98L-64 -93','#a77572',4)
 box(-377,-171,119,304,22,horiz(-374,-252,...turq),I,9);stroke(-292,-161,-291,127,Y,9);bolt(-321,57,3)
 end();end()
}
function garden(){
 let k=curve(19.48,20.13),c1=range(20.42,21.31,.14),yes=curve(21.11,21.38)
 cam(360,681-26*c1,.987+.032*k+.39*c1)
 bg('vista',vista)
 balloon(355+7*t-131,282+9*sin(t*2),.55,ruby);balloon(178,243+13*cos(t),.38,turq)
 if(t<21.88){
 shade(199,973,191,31,'#642e34b7');shade(522,974,150,25,'#692639b0')
 let open=curve(20.12,20.43)
 actor('max',186,517+86*k,1.16,{legs:1,knee:k,g:.94,d:-.46*k,o:.88+.2*k,s:.78,tilt:-.146*k,bl:[19.72,21.51],R:[95+32*k,195-92*k,'case',-.015],right:()=>jewelBox(open),L:[-100,202-49*k]})
 actor('em',536,505,1.19,{legs:1,g:-.87,d:.59,o:.94+.22*k-.96*yes,tilt:-.09+.2*yes,s:yes,grin:t>21.71,bl:[20.48],L:[-60+7*yes,216-152*yes],R:[108-63*yes,205-137*yes]})
 }else closeRing()
 petals(57)
 end()
}

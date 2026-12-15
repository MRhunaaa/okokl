// The homeward ride. Back, cabin, glass and hood move independently.
function skyline(){
 seed(7339)
 wash(-132,-139,998,1572,vert(-104,825,'#0d2562','#284aa3','#6592e0','#fa998a','#fabb77'))
 for(let i=0;i<400;i++){let y=r(-126,496);oval(r(-120,940),y,r(.4,2),1.2,F)}
 for(let i=0;i<21;i++)gleam(r(-126,904),r(0,426),r(.26,.75))
 let p=oval(559,190,85,85,rad(548,183,91,'#fffef3','#ffe79e'))
 clip(p);fleck(467,114,651,268,97,['#c4a98637'],8);end()
 wash(254,-100,663,662,rad(556,190,298,'#ffeebc6a','#edfeff00'))
 for(let i=0;i<5;i++){
 let x=r(-160,723),y=r(51,328)
 for(let j=0;j<21;j++)daub(x+r(-150,150),y+r(-22,19),r(33,137),r(4,21),'#c9b9ff16',-.04)
 }
 for(let j=0;j<2;j++){
 for(let x=-142;x<900;){
 let h=r(80,353)+max(0,135-.5*abs(x-365)),w=r(41,120),y=663+110*j-h
 let f=pick(['#153372','#172158','#442d5e','#1b4163'])
 box(x,y,w,h,1,vert(y,y+h,f,'#191044'))
 box(x+w*.7,y,w*.31,h,1,'#121c49')
 box(x+12,y-14,w*.53,16,2,f)
 stroke(x+21,y-6,x+21,y-54,'#1f3158',2)
 oval(x+21,y-54,2,2,'#ff6469')
 for(let a=x+4;a<x+w-5;a+=12)for(let b=y+8;b<y+h;b+=17){
 if(rand()<.54)box(a,b,7,10,1,pick(['#84d0fc','#ffa969','#fbe3ad','#dd7d62','#686fba','#ffecc5']))
 }
 x+=w+1}
 wash(-132,139,999,624,vert(110,747,'#5e8fff00','#ae9cec39'))
 }
}
function lamps(){
 for(let i=0;i<5;i++)for(let j of [-1,1]){
 let u=((t*.61+i)/5)%1,z=.18+u**3*2
 let x=360+j*(85+324*z),y=567-282*z
 layer(x,y,0,j*z,z)
 line('M74 484V48Q72 5 0 5','#272849',13);line('M68 484V48Q67 9 0 9','#a795c3',2)
 oval(0,6,36,13,'#292c47');oval(0,12,32,9,'#fff8c9')
 wash(-152,-131,299,300,rad(0,15,143,'#fff6c8f0','#ffc25355','#ff9f3700'))
 end()
 }
}
function seat(x){
 layer(x,0)
 let p=box(-169,437,353,480,80,horiz(-162,192,'#411932','#be3940','#80243a','#34162f'),I,6)
 wear(p,-169,437,353,480)
 for(let i=-120;i<154;i+=34)stroke(i,518,i,882,'#ffd2a058',3)
 box(-112,389,226,141,42,vert(389,533,'#d05b52','#7a1e31'),I,6)
 line('M-96 432Q-92 400 -64 403H84','#ffc98fbd',3);end()
}
function dials(){
 let chrome=vert(783,894,'#ffffcf','#9ea3bb','#f5f9e4','#57638a','#283d57')
 let panel=path('M-97 884Q-97 794 52 795L664 792Q810 797 830 878L878 1450H-153Z',vert(788,1280,'#571f2e','#f6463a','#ab152e','#570f37','#300e29'),I,10)
 wear(panel,-118,796,986,561,.39)
 line('M-63 821Q317 783 792 820',chrome,31)
 line('M-63 816Q317 778 792 815',F,4)
 path('M-128 1430Q-18 951 146 876Q350 821 608 881Q836 1129 877 1430Z',vert(843,1280,'#ef5035','#d02539','#8c1332','#ff6351'))
 for(let i of [-1,1]){
 layer(360,0,0,i,1)
 path('M224 885Q327 974 403 1223L380 1270Q264 950 209 891Z','#ff97707a')
 line('M214 892Q286 959 380 1286','#ffdf9372',6)
 for(let j=0;j<10;j++){
 let x=20+j*20;line('M'+x+' 885l8 20','#661530',8);stroke(x+2,885,x+10,903,'#ffab7c',2)
 }
 end()
 }
 for(let x of [114,448]){
 stroke(x,807,x+119,767,I,10);stroke(x+78,770,x+226,770,I,13)
 stroke(x+78,766,x+226,766,'#8fa4be',4)
 }
 path('M328 1086L360 1061L394 1086L360 1144Z',horiz(321,396,'#9799ab',F,'#847d94'),D,5)
 path('M342 1087L360 1076L382 1087L360 1128Z','#c42039',D,3)
}
function rim(){
 line('M-46 832L-2 387 Q8 295 103 289 Q362 265 635 286Q730 293 747 375L806 838','#391b30',34)
 line('M-46 832L-2 387 Q8 295 103 289 Q362 265 635 286Q730 293 747 375L806 838',vert(279,811,'#fffec7','#5d6486','#ffe5ba','#60567b','#ffb577'),22)
 line('M-48 831L-5 380Q5 291 103 283Q362 259 636 280Q733 287 749 370L806 838',F,3)
 line('M-57 786L128 290L185 290L-12 791','#ffffff0f',21)
 path('M436 279L531 284L314 798L267 799Z','#e5f9ff10')
 stroke(365,286,365,319,D,12)
 box(280,303,171,56,18,vert(303,359,'#ab998b','#514350','#25253e'),I,5)
 line('M292 316L440 315','#ffe1bd8c',4)
}
function wheel(){
 for(let i of [-1,1])stroke(0,0,110*i,-15,'#facc80',16)
 stroke(0,0,0,104,'#b18b5b',18)
 oval(0,0,111,108,null,0,I,25)
 oval(0,0,111,108,null,0,vert(-110,99,'#ffefb1','#bd8657','#6a3533'),15)
 oval(0,0,35,33,horiz(-36,35,'#515371','#fff1c9','#c8a98a','#655064'),0,I,4)
 oval(0,0,18,17,'#aa2434',0,D,2)
 fin(-121,-41,3.48,.84);fin(119,-41,-.48,.84)
}
function night(){
 let reveal=curve(39.32,39.99),slow=curve(40,43.23),sway=sin(t*3.1),belt=curve(43.86,44.60)
 let center=t<39.33?143+10*curve(35.3,37.3):mix(153,355,reveal)
 let z= t<37.22?1.75+.10*curve(35.3,37.1):mix(1.83,1.01,reveal)+.066*slow
 cam(center,mix(578,611,reveal),z)
 layer(-12*sway,0);bg('city',skyline);lamps();end()
 layer(0,3*sin(t*6.9)+1.5*sin(t*17),.003*sway)
 wash(-109,714,1020,722,'#301923');snap('seats',-80,329,900,650,()=>{seat(185);seat(522)})
 let happy=curve(38.81,39.53),lean=range(37.2,38.1)
 let grab=curve(43.43,43.86),lower=curve(42.94,43.46)
 let vx=mix(94,-104,grab)+192*belt,vy=185-92*grab+153*belt
 human('nan',181,535,1.36,{tilt:-.092*lean+.115*range(41.39,43.17,.31)+.031*sway,hx:6*happy,open:.63+.28*happy-.25*lean,smile:.84*happy-.24*lean,ask:-9,look:-.87+1.76*range(40.84,46,.21),down:.21,blinks:[35.97,37.01,38.82,40.76,43.11,44.56],L:[-74,179+95*lower],R:[vx,vy],prop:([u,v])=>phone(u+19,v-44,-.09,.91)})
 let X=39+262*belt,Y=661+210*belt
 line('M32 610L'+X+' '+Y+'L49 850',I,30)
 line('M32 610L'+X+' '+Y+'L49 850','#4e5069',23)
 stroke(32,613,X+2,Y-4,'#adb0ac',2)
 if(grab>.89){layer(X,Y,.09,1.29);hand('nan',0,0,1);end()}
 fish('bass',512,531,1.04,{formal:1,held:1,look:-.12-.79*range(43.18,44.18,.25), wink:pulse(44.52,.34),tilt:-.064*range(43.21,44.73,.23)+.03*sway,smile:.82,open:.82,blinks:[36.8,39.76,41.48,43.09,44.68]})
 layer(529,764,.08*sin(3*t))
 for(let i of [-1,1]){
 layer(0,0,0,i,1)
 path('M131 -107Q173 -47 128 -15L96 -33Q137 -50 111 -89Z',horiz(99,151,'#feb838','#de4720','#f48b38'),I,5)
 end()
 }
 wheel();end()
 let glow=.09+.22*(.5+.5*sin(3.9*t))
 wash(-52,282,837,582,rad(268+sin(t*3.9)*334,432,467,'rgba(255,211,118,'+glow+')','#ffdc8b00'))
 snap('glass',-95,231,927,644,rim)
 let a=.15*sin(5*t)
 layer(392,354,a)
 stroke(0,0,0,66,D,2)
 money(0,72,.5,.02);end()
 snap('dash',-140,739,1000,680,dials)
 for(let i of [-1,1]){
 let u=(t*1.1+.24)%1
 layer(360+i*(180+75*u),980+350*u,i*-.42,1,3)
 wash(-54,-86,112,155,rad(0,-21,51,'#ffd4a34d','#ffcca500'));end()
 }
 end();end()
}

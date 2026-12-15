// The second act. Stage is measured in 720 x 1280 camera coordinates.
function gold(a,b){return horiz(a,b,'#814128','#f7ae39','#fff8a7','#f7b63d','#ac5520','#ffdd7c')}
function glint(x,y,s,rot=0){
 layer(x,y,rot,s)
 path('M0 -19 Q1 -1 14 0 Q1 1 0 19 Q-1 1 -14 0Q-1 -1 0 -19Z','#fffbd5')
 end()
}
function ring(x,y,s,t,roll=0){
 layer(x,y,roll,s)
 rect(-143,-115,286,230,rad(0,0,130,'#fff4a186','#ffd33b42','#ffd42a00'))
 for(let [offset,col,w] of [[4,'#5d2c20',17],[0,'#9f491b',15],[0,gold(-78,78),11],[-3,'#fff7a4',3]])oval(0,offset,76,19,null,0,col,w)
 glint(65,9,1.2+.5*sin(t*9),.2)
 glint(-60,-12,.6+.24*cos(t*6))
 end()
}
function divineHair(){
 let d=path('M-93 12Q-104 10 -105 -9Q-139 -27 -113 -52Q-129 -92 -92 -98Q-87 -137 -53 -123C-35 -165 3 -134 8 -131Q50 -148 69 -118C109 -124 114 -83 104 -72Q131 -58 106 -27Q120 -1 92 19L76 11Q86 -11 62 -28L62 -56Q19 -35 -13 -70Q-18 -43 -51 -52Q-74 -60 -78 -30Q-70 -8 -93 12Z',vert(-139,11,'#fffedf','#fff8e2','#f0d5c3','#a18da8'),ink,5)
 weather(d,-111,-125,111,-5,110);dryBrush(d,-131,-162,269,195,.8)
 line('M-105 -47Q-97 -78 -75 -70Q-80 -103 -51 -99C-63 -69 -27 -71 -32 -98M-3 -104Q12 -67 47 -79Q68 -86 56 -104Q46 -110 43 -99M84 -84Q100 -60 83 -46','#c7a399',3)
 line('M-84 -94Q-77 -112 -52 -105M-36 -120Q-9 -135 14 -109M18 -118Q58 -136 62 -110','#fff',4)
}
function beard(){
 let d=path('M-91 5Q-82 38 -49 38Q-41 23 -25 29Q-40 72 0 73Q37 73 27 29Q40 24 49 38Q79 37 94 6Q121 44 92 61C107 89 79 112 68 110Q63 143 39 134Q25 169 -2 151Q-30 162 -46 135Q-81 135 -83 105Q-113 91 -98 65Q-122 41 -91 5Z',vert(20,158,'#fffdeb','#fff9de','#e0c7c0','#b39cb2'),ink,5)
 weather(d,-99,30,94,150,85);dryBrush(d,-120,0,251,168,.72)
 line('M-79 56Q-81 79 -58 73Q-64 112 -39 107Q-48 91 -31 92M-22 117Q-6 148 12 114M33 103Q66 103 56 77Q80 85 84 59M-28 81Q0 101 27 79','#b59590',2.7)
 line('M-87 46Q-77 60 -60 50M-50 82Q-40 69 -28 80M8 100Q22 115 35 90M54 51Q73 65 83 41','#fff',4)
}
function robe(){
 let d=path('M-54 64Q-90 78 -85 147L-68 199Q-73 260 -117 344Q-101 368 -75 358Q-42 384 -18 359Q0 381 28 365Q47 386 86 360Q118 362 111 345Q71 240 71 182L84 112Q71 60 36 66Z',horiz(-100,108,'#a287aa','#fff1db','#dfc9c0','#fff9db','#fffced','#c1a1a6'),ink,6)
 weather(d,-112,88,108,370,235);weave(d)
 clip(d)
 for(let i=-3;i<=3;i++){
 layer(i*29,348,-i*.09)
 path('M-18 13Q-3 -26 4 -121Q-14 -33 10 15Z',vert(-120,20,'#ac87951c','#876c906f'))
 line('M-13 -9L-3 -59','#fffce5',3)
 end()
 }
 line('M-118 329Q-98 344 -73 334Q-44 356 -19 337Q2 358 30 341Q52 360 78 339L117 333',gold(-80,85),8)
 end()
 path('M-86 104Q-70 61 -36 78Q34 113 65 190L39 219Q-64 131 -86 104Z',vert(98,198,'#feb650','#da662c','#953824'),'#593122',4)
 line('M-72 102L50 207','#ffef92',4)
 path('M-71 188Q-15 202 71 184L74 207Q2 229 -70 210Z',gold(-82,78),'#632c23',3)
 oval(12,203,21,19,gold(-7,30),0,'#663d2e',3)
 oval(13,203,12,12,rad(11,199,15,'#ffeb9c','#c82c23','#73112a'))
 glint(10,199,.39)
}
function celestialSet(){
 seed(5135)
 rect(0,0,720,1280,vert(0,1230,'#162776','#4660bc','#9d8ac6','#faa795','#ffdc8a','#fff2b9','#46669c'))
 rect(0,0,720,1080,rad(320,596,607,'#fffce2','#ffdf95ae','#ff965200'))
 for(let i=0;i<600;i++){
 let x=r(0,720),y=r(0,590)
 oval(x,y,r(.3,2),1.2,pick(['#f8f6ffc1','#ffdb82ae','#cff4ff']))
 if(i%18===0)glint(x,y,r(.24,.73))
 }
 for(let i=0;i<60;i++){
 layer(317,560,r(0,tau))
 poly([[0,0],[-18,-1010],[r(12,83),-1010]],vert(-990,0,'#fffabc00','#fff4be21','#fffac35a'));end()
 }
 for(let j=0;j<9;j++)cloud(160*j-172,606+43*sin(j*38),1.46)
 // arched brass gates, marble pillars and gilded acanthus curls
 for(let sign of [-1,1]){
 layer(360,0,0,sign,1)
 let arch='M13 938V330C36 265 191 246 248 127V933'
 path(arch,vert(150,910,'#25236373','#35306939','#ffcd741c'),'#5e392c',18)
 line(arch,gold(22,247),12)
 for(let j=0;j<5;j++){
 let x=36+j*45,y=313-j*21-j*j*3
 stroke(x,y,x,915,'#583447',10)
 stroke(x-1,y,x-1,915,'#f9c866',6)
 layer(x,y)
 path('M-2 4Q-16 -22 0 -55Q15 -22 2 4Z',gold(-12,10),'#643533',2)
 oval(0,-6,10,6,gold(-10,10));end()
 }
 for(let j=0;j<3;j++){
 layer(119,398+j*145,0,1,.88)
 for(let side of [-1,1]){
 layer(0,0,0,side,1)
 let curl='M0 9C77 81 136 -14 76 -29Q37 -36 46 -2Q54 15 72 -4M1 -75Q10 -36 61 -54Q105 -65 115 -98'
 line(curl,'#71342e',9);line(curl,gold(0,91),5);end()
 }
 path('M0 -39L14 -11 0 33 -14 -11Z',gold(-17,16),'#4e2639',2)
 end()
 }
 rect(252,110,98,890,horiz(254,351,'#816394','#fff1c8','#ffe6c9','#9182b2'))
 for(let j=0;j<5;j++){
 let x=263+j*18
 rect(x,139,8,730,horiz(x,x+8,'#b99591','#fff4ce'))
 }
 for(let y of [115,154,830,894]){
 rect(231,y,139,31,gold(230,371));stroke(232,y+30,370,y+30,'#793933',5)
 for(let i=0;i<7;i++)stud(242+i*19,y+14,5)
 }
 oval(306,85,35,34,rad(292,62,50,'#fff3b3','#ffd96a','#a4512d'),0,'#643634',4)
 glint(290,65,1.65)
 end()
 }
 for(let j=0;j<8;j++)cloud(j*145-142,893+45*sin(j*2),1.8)
 rect(0,876,720,404,vert(876,1280,'#fae0ae','#ffc985','#f0a479','#8f6895','#644d89'))
 for(let j=0;j<16;j++){
 let theta=j*pi/8
 let d=poly([[360,997],[360+990*cos(theta),997+523*sin(theta)],[360+990*cos(theta+.393),997+523*sin(theta+.393)]],j%2?'#fffdd93b':'#b460623b','#954e644a',2)
 }
 for(let j=0;j<36;j++){
 layer(360,992,0,1,.28);c.rotate(j*tau/36)
 path('M0 248Q-35 333 0 395Q35 319 0 248Z',vert(251,395,'#fffcc060','#97453362','#ffcf8332'),'#ffeaba9c',3)
 line('M0 270V381','#ffe5a483',4);end()
 }
 for(let a of [215,237,417,445,510,519])oval(360,992,a,a*.28,null,0,'#fff4bbad',5)
 fleck(0,883,720,1280,3700,['#fffacc57','#a3595431','#652d6634'],3,.33)
 cloud(76,1278,1.7);cloud(694,1295,1.91)
}
function shimmer(t){
 seed(318)
 for(let i=0;i<91;i++){
 let a=(r()+t*.074)%1
 let x=r(0,720)+11*sin(i+t*1.6),y=1210-1250*a
 let size=r(.08,.63)*(.61+.39*sin(i+t*4))
 glint(x,y,size,.18*t+i)
 }
}
function ice(x,y,amount){
 layer(x,y-24,0,.97)
 let k=clamp(amount)
 for(let [u,v,a] of [[-19,-4,-.21],[0,-12,.3],[19,-5,.2]]){
 layer(u,v-37*sin(k*pi)*(1+u*.014)+6*(1-k),a+.2*sin(k*pi),clamp(k*3))
 path('M-11 -9L-4 -15 11 -14 14 3 9 10 -10 8Z',vert(-14,8,'#fffffb','#bbf1ff','#569ac8'),'#2f506b',2)
 line('M-9 -7L8 -6 11 -12M8 -5V6','#e8fcff',2.6)
 end()
 }
 if(amount>=1){
 layer(1,-22,0,1,clamp((amount-1)*3))
 path('M-9 2Q-16 -6 -9 -12V-21Q-23 -22 -24 -34Q-23 -48 -12 -51L-12 -67Q-9 -76 0 -76Q11 -76 12 -66L12 -50Q24 -45 23 -33Q22 -24 9 -20V-11Q15 -1 10 2Z','#f7fbef','#354866',2)
 line('M-1 -14V-52','#1e78ad',6)
 oval(-1,-37,6,6,'#1985ad')
 for(let i=0;i<5;i++)stroke(5,-65+i*6,9,-65+i*6,'#2f3962',1.8)
 end()
 }
 end()
}
function lever(pos){
 layer(548,691)
 shade(0,313,171,27)
 path('M-76 -105L78 -105 102 266 81 299 -102 298Z',horiz(-113,105,'#38243d','#844629','#c47131','#6c3327','#251d33'),'#231422',7)
 for(let y of [116,213,273])rect(-102,y,204,12,gold(-108,102))
 path('M-113 -181L104 -173 117 104 -119 109Z',gold(-114,118),'#302031',7)
 path('M-99 -165L91 -161 102 89 -101 94Z',vert(-156,110,'#3f3940','#1b2634'),'#943d21',5)
 label('GRAVITY',-2,-112,34,'#ffdf88','DejaVu Serif',172)
 for(let x of [-103,97])for(let y of [-172,95])stud(x,y,7)
 for(let k=0;k<2;k++){
 let y=k?52:-61
 let lit=k?pos>.58:pos<=.58
 oval(34,y,17,16,lit?rad(30,y-3,18,'white',k?'#ff6651':'#89ff92',k?'#b02c14':'#1aa57b'):'#472d36',0,'#daa460',3)
 label(k?'OFF':'ON',35,y+7,21,lit?'#fffad0':'#a67459','DejaVu Sans',53)
 }
 oval(-24,-2,31,85,'#100f1b',0,'#dba367',4)
 let Y=-64+126*pos
 stroke(-24,-4,-61,Y,ink,26)
 stroke(-24,-4,-61,Y,'#f4c77b',15)
 oval(-61,Y,29,28,rad(-69,Y-11,31,'#ffde86','#e34118','#9f101a'),0,ink,5);end()
}
function ascent(f,t){
 let launch=ease(t,29.61,30.1),lift=ease(t,27.37,28.14),raise=ease(t,28.19,29.29)
 let z=1.14+.21*raise-.22*launch
 pivot(348,465,0,z,z)
 if(launch>0)rect(-40,-40,812,1360,vert(0,1280,"#576fc0","#f1be95","#ffebba"))
 layer(0,launch*790)
 plate('square',720,1280,square);fire(t);end()
 if(launch>0){
 rect(0,0,720,1280,vert(0,996,'#ffe68f','#ffd68700'))
 for(let i=0;i<8;i++){
 layer(35+i*85,-125+launch*870,0,1)
 let a=surface('wisps',450,255,()=>cloud(220,174,1.93));c.drawImage(a,-225,-175,450,255);end()
 }
 }
 let bounce=sin(t*7)*raise
 person(f,'joe',337,463-495*launch,1.6,{hat:'fire',apron:1,sash:1,tilt:-.05-.14*raise,turn:.08-.12*raise,brow:-3,lift:-4,anger:-.27,smile:-10,look:track(t,[27.32,.61],[27.93,-.69],[28.27,-.69],[28.5,.33],[29.47,.18]),down:5-15*lift,eye:.71+.31*lift,blinks:[27.93,29.58],left:[-93-36*ease(t,27.32,27.63),118+44*ease(t,27.32,27.63)-lift*107],right:[26+98*ease(t,27.32,27.63),155-196*raise+bounce*13],point:raise>.43?1:0})
 if(t<27.98){let d=ease(t,27.33,27.96);layer(-120*d,d*826,.36*d);stream(t,0);end()}
 end()
 if(t>29.52){
 let a=ease(t,29.52,30.07)
 rect(0,0,720,1280,rad(345,410,720,'#ffefa4ab','#ffd58a00'))
 alpha(a);rect(0,0,720,1280,'#fff8e1');alpha(1)
 }
}
function celestialPair(f,t){
 let first=t<33
 let h=first?ease(t,31.4,32.08):1-ease(t,38.09,38.43)
 let fly=first?0:ease(t,34.54,35.94)*(1-ease(t,38.38,38.66)),slam=pulse(t,38.6,.21)
 let joeX=185-fly*6,joeY=524-130*fly+slam*18
 let godX=540-fly*4,godY=503-201*fly+25*slam
 let k=first?ease(t,30.52,31.49):0
 let jScale=1.075,gScale=1.145
 let point=first?0:ease(t,35.39,35.93)*(1-ease(t,38.28,38.57))
 person(f,'joe',joeX,joeY,jScale,{float:fly,hat:'fire',tilt:-.06,apron:1,sash:1,look:first?.91-.74*h:.82,turn:.046+.06*k+.14*fly,down:first?-9*h:-4,eye:first?1.1-.39*h:.55+.45*slam,smile:first?-5:25,blinks:[30.36,31.93,35.37,38.51],left:[-112-15*fly,199-fly*191],right:[115,166-107*h+27*fly]})
 person(f,'god',godX,godY,gScale,{float:fly,look:first?-.91:-.96+.88*ease(t,38.19,38.52),eye:first?.85+.14*k:1.04-.55*slam,anger:first?0:-.34,brow:-7,turn:-.09+.12*k-.14*fly,smile:first?21:-8,blinks:[31.42,35.1,38.5],left:[-125-14*point,176-71*k-75*point],right:[119,171-56*k-fly*160],point:point>.3||k>.61?-1:0})
 ring(mix(godX,joeX,h),mix(godY-227,joeY-250,h)-116*sin(pi*h)+5*sin(5*t),1.2,t,.075*cos(t*3)+.25*sin(tau*h))
}
function floatingTown(t,f){
 let a=ease(t,35.26,37.93)
 if(t>35.34&&t<37.84){
 layer(142+42*sin(a*5),1409-1738*a,-a*5.8,.79)
 person(f,'rose',0,0,.78,{float:1,eye:.56,smile:11,look:.6,turn:.081,blinks:[36.69],left:[-109,159],right:[116,88],cup:-1})
 roast(88,69,.62,.6,t);end()
 }
 // The fire chief took the equipment upstairs with him.
 for(let i=0;i<4;i++){
 let a=(t-34.5-.51*i)*.51
 if(a<0||a>1.3)continue
 layer((i%2?569:132)+80*sin(4*a+i),1400-1550*a,a*4*(i%2?1:-1),.9+i*.23)
 if(i===0)mug(0,0,0,1.17)
 if(i===1||i===2)bean(0,0,.71)
 if(i===3)mug(0,0,.2,.76)
 end()
 }
}
function switchOff(f,t){
 let k=ease(t,34.37,34.58)
 let hand=ease(t,33.44,34.04)
 person(f,'joe',221,482,1.34,{lever:true,hat:'fire',sash:1,apron:1,eye:.48+.36*hand,smile:15,turn:.09-.13*hand,look:.82,down:hand*8,blinks:[33.07],left:[-106,150],right:[118,119-7*hand+73*k]})
 ring(209,198+6*sin(t*4),1.43,t,-.1)
 lever(k)
 let X=mix(377,485,hand),Y=mix(729,627+126*k,hand)
 joint([369,659],[X,Y],[395+29*hand,695+35*hand],21)
 layer(X-5,Y,.71,1.44);glove(0,0);end()
}
function allFall(t,f){
 let y=457-64*sin(t*4)
 person(f,'god',418,y,1.53,{float:1,eye:.9+.2*sin(5*t),anger:-.38,turn:.16*sin(t*7),brow:-4,look:-.96,smile:-10,blinks:[36.15],left:[-133,-11+42*sin(11*t)],right:[112,38+88*sin(t*7)],point:-1})
}
function heaven(f,t){
 let z=t<32.58?1.012+.05*ease(t,30.1,31.38):t<34.71?1.1:t<35.4?1:t<37.77?1.12+.09*ease(t,35.6,37.7):t<38.76?1:1.16
 pivot(355,498,0,z,z)
 plate('sky',720,1280,celestialSet)
 rect(0,0,720,1280,rad(350,570,719,'#d7807500','#9b496031','#27133f55'))
 if(t>34.55)floatingTown(t,f)
 if(t>=32.58&&t<34.71)switchOff(f,t)
 else if(t>=35.4&&t<37.77)allFall(t,f)
 else if(t>=38.76){
 person(f,'god',359,522,1.77,{look:track(t,[38.76,.27],[39.1,.04],[39.5,-.9]),down:t<39.2?-7:0,eye:track(t,[38.76,1],[39.07,.77],[39.33,.48]),smile:-11,turn:.06-.13*ease(t,39.23,39.63),blinks:[39.18],left:[-124,99+81*ease(t,39,39.4)],right:[108,142]})
 ring(348,183+5*sin(t*5),1.69,t,.12)
 }else celestialPair(f,t)
 shimmer(t);end()
 if(t<30.32){alpha(1-ease(t,30.08,30.32));rect(0,0,720,1280,'#fff8e1');alpha(1)}
}
function cafeReturn(f,t){
 let tight=ease(t,41.66,42.36),hold=ease(t,42.76,43.72),zoom=1+.54*tight+.185*hold
 pivot(528,513,0,zoom,zoom)
 layer(-59*tight-13*hold,0)
 plate('square',720,1280,square);plate('cafe',720,1280,cafe)
 person(f,'joe',169,488,1.36,{apron:1,sash:1,hat:'fire',turn:.11,look:.88,lift:-8,eye:.59,blinks:[40.33],smile:21,left:[-99,188],right:[109,157-64*pulse(t,40.44,1.12)],point:1})
 let bob=4*sin(t*4)
 let iceDrop=ease(t,41.53,41.96)+ease(t,42,42.45)
 person(f,'god',510,481+bob,1.33,{turn:-.07+.15*hold,eye:track(t,[40.19,.77],[41.76,.53],[41.97,1.17],[42.5,1],[43.01,.81],[43.51,.51],[43.79,.78]),look:track(t,[40.11,-.83],[41.7,-.51],[42.1,-.36],[42.91,-.36],[43.03,-.98],[43.82,-.92]),down:9*(1-hold),brow:-4,anger:.14,smile:-6+31*ease(t,43.44,43.91),blinks:[41.12,42.98,44.47],left:[-125,158],right:[109,190],cup:-1,ice:iceDrop})
 ring(510,244+bob,1.27,t,.06)
 if(hold>0){
 layer(604,494+hold*36)
 path('M0 -20C0 -15 -15 4 -8 10C-4 17 12 15 9 3Z',vert(-16,13,'#fff','#64c2e7'),'#4c4250',2)
 end()
 }
 plate('counter',720,1280,counter)
 end();end()
}
function sequel(f,t){
 if(t<30.1)ascent(f,t)
 else if(t<40.1)heaven(f,t)
 else cafeReturn(f,t)
 atmosphere(t)
 rect(0,0,720,1280,rad(350,561,797,'#ffeca700','#48201200','#29112049'))
}

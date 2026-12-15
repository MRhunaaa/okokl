// Blue hour, galley kitchen
function plant(x,y,z){
 layer(x,y,0,z)
 for(let i=0;i<24;i++){
 let u=r(-92,92),v=r(-189,-68)
 rope(0,-44,u,v,-39,'#3e6133',4)
 for(let j=0;j<4;j++){
 let d=j*.19;layer(u*(1-d),mix(v,-44,d),r(-1.22,1.22),r(.54,1.2))
 path('M0 4Q-31 -15 -2 -45Q25 -27 0 4',horiz(-15,15,'#205040','#608a32','#c1d74d'),'#314334',1)
 stroke(0,0,-2,-33,'#f5d84289',1.3);end()
 }}
 let p=path('M-58 -78L-42 0H39L55 -78Z',horiz(-60,53,'#9b4036','#f9a353','#973431','#502437'),D,3)
 wear(p,-60,-80,118,82);box(-64,-86,124,21,6,horiz(-60,57,'#984338','#efa55d','#a93931','#412536'),D,3);end()
}
function kitchen(){
 seed(143)
 wash(-135,-135,995,1553,vert(-110,1002,'#53202e','#fca35c','#ffde96','#a65d45'))
 for(let x=-145;x<881;x+=82)for(let y=278;y<989;y+=82){
 box(x,y,81,81,5,vert(y,y+82,pick(['#398e98','#89c4bb','#58aea9']),'#33757e'),'#c6dcc1',2)
 layer(x+41,y+41,pi/4);for(let i=0;i<4;i++){
 c.rotate(pi/2);path('M0 0Q-26 -16 0 -37Q25 -18 0 0','#e3e0a88c','#21496762',2)
 oval(0,-18,5,9,'#31648391')
 }
 oval(0,0,6,6,'#fff3b5');end()
 }
 for(let j=0;j<5;j++)wood(-150,j*80-116,1030,80,j%2)
 let p=box(118,125,464,568,148,vert(120,700,'#263d89','#5586cd','#ffd293','#d67d4e','#304063'),'#652d28',30)
 clip(p)
 oval(251,312,52,52,rad(240,310,67,'#fffdf6','#fff1bb','#ffc386'))
 for(let i=0;i<60;i++)oval(r(110,601),r(111,377),r(.7,2),1.4,F)
 for(let j=0;j<14;j++)town(r(50,623),r(520,663),r(.52,1.2))
 for(let j=0;j<8;j++)crown(r(100,586),618,72)
 wash(90,109,592,580,'#52428d2c')
 for(let x of [245,435])stroke(x,100,x,740,'#733a2e',17)
 for(let y of [331,510])stroke(74,y,650,y,'#8b4730',16)
 for(let j=0;j<2;j++){
 layer(100+500*j,106,0,j?-1:1,1)
 let d=path('M-23 0H162Q144 206 42 289Q109 430 80 620H-60Z',horiz(0,132,'#742635','#e1563a','#b42c2b','#ea704f','#922136'),D,3)
 clip(d)
 for(let x=-6;x<185;x+=29)stroke(x,0,x-13,621,'#fff3c351',12)
 for(let y=5;y<647;y+=34)stroke(-11,y,188,y,'#ffeba94f',13)
 end();end()
 }
 end()
 line(p,'#ffc37d',5)
 wood(69,676,572,39,2)
 plant(201,678,.84);plant(544,678,.69)
 for(let x of [-212,600]){
 for(let j=0;j<2;j++){
 let y=265+j*190
 wood(x,y,280,31,1)
 for(let i=0;i<4;i++){
 let X=x+39+i*68,h=r(67,128)
 let b=box(X-29,y-h,57,h,14,horiz(X-28,X+28,'#773333',pick(['#ffc873','#ec6129','#5ba8a7']),'#f9df95','#78312e'),D,3)
 wear(b,X-32,y-h,61,h)
 box(X-24,y-h-6,47,11,4,'#673124',D,2);box(X-23,y-h*.62,46,29,5,'#ffefc6','#994429',2)
 label(['TEA','OATS','SALT','JAM'][i],X,y-h*.62+15,11,D)
 }
 }}
 for(let j=0;j<4;j++){
 let x=j%2?689+j*27:23-j*36,y=574+22*j
 box(x-9,457,18,y-446,7,'#78392d',D,3)
 oval(x,y,62,64,rad(x-31,y-23,108,F,'#d87536','#703024','#ed9543'),0,D,4)
 oval(x,y,51,52,rad(x+22,y+23,71,'#eb8a45','#7e392a','#381e2a'),0,'#ffad68',4)
 }
 wood(-145,802,1030,46,2)
 for(let i=0;i<5;i++)wood(-165,851+i*111,1045,111,3)
 fleck(-135,-135,850,929,14640,['#54193433','#ffefd942'],1.86,.71)
 stroke(360,-135,360,76,D,9)
 path('M225 146Q258 101 324 69L330 26H391L400 67Q463 92 496 146Z',horiz(237,500,'#461f37','#dd7733','#fff3a2','#d8712f','#542435'),D,6)
 oval(360,145,137,22,'#fff5c3',0,'#66342c',5)
 oval(360,153,34,28,'#ffffda')
 wash(27,-60,671,580,rad(360,158,324,'#ffef9f99','#ffd76300'))
}
function tabletop(){
 for(let j=0;j<7;j++)wood(-159,0+j*87,1050,88,[2,0,0,1][j%4])
 shade(531,108,186,46,'#572133cb')
 oval(535,106,140,39,'#246277',0,D,4)
 oval(535,99,141,36,'#fff4d4',0,'#63a3b1',6)
 oval(535,99,116,27,'#c7ad9b')
 for(let i=0;i<3;i++){
 layer(457+57*i,83-i%2*19,.22*i,.88)
 let d=path('M-51 5Q-50 -66 18 -43Q55 -37 64 7Q8 31 -51 5Z',vert(-53,22,'#ffefa1','#efa336','#7d2722'),D,3)
 wear(d,-60,-55,130,82)
 for(let a of [-23,2,27])rope(a-11,-28,a+3,-5,-15,'#a34622',6)
 end()
 }
 shade(145,117,160,41,'#462032aa')
 oval(114,51,53,42,'#eedcb6',0,D,5)
 oval(114,51,38,25,'#935037',0,I,3)
 let mug=path('M124 2Q124 121 153 118Q189 138 233 115Q250 97 254 2Z',horiz(121,249,'#1c3950','#29969d','#75dcc3','#136786','#172d4f'),I,4)
 wear(mug,118,0,147,120)
 oval(189,0,65,15,F,0,I,4);oval(189,4,57,11,'#4e2720')
 label('DAD',189,61,33,F,'DejaVu Serif',D,2)
 for(let i=0;i<98;i++)daub(r(323,579),r(99,204),r(1,5),r(1,4),pick([Y,'#812f21','#eda338']))
 plant(-19,233,1.03)
}
function phone(x,y,a,s){
 layer(x,y,a,s)
 box(-33,-64,66,121,11,vert(-62,52,'#da6261','#8e2544'),I,5)
 box(-26,-56,31,29,6,'#411d35')
 for(let i of [-18,-4])oval(i,-45,6,6,'#325067',0,'#d3f3d2',1.3)
 oval(0,1,13,13,'#ffe4be',0,'#822846',3)
 hand('lin',-20,36,-1,-.3)
 end()
}
function profile(){
 layer(358,606,-.12+curve(19.24,20.6)*.14,1.02+.08*curve(19.3,21))
 snap('profile',-291,-508,582,1020,()=>{
 box(-269,-490,538,982,71,'#b83655',I,11)
 box(-258,-481,516,959,64,'#211832','#fc9373',4)
 let p=box(-240,-458,480,907,49,'#fff4e7')
 clip(p)
 label('♥  TIDAL',0,-392,35,'#d72749')
 box(-87,-464,174,32,14,I)
 let pic=box(-222,-349,444,556,28,'#227f93')
 clip(pic)
 layer(-222,-396,0,.62)
 bg('harbor',harbor)
 let before=t;t=12.74;trophy(true);t=before;layer(0,817);snap('boat',-80,-76,954,335,hull);end()
 end();end()
 label('Dennis,  54',-16,253,45,D)
 label('Catch & release',-27,305,29,'#964955')
 for(let i of [-1,1]){
 oval(86*i,381,51,49,i<0?'#d64053':'#189a8b')
 label(i<0?'×':'♥',86*i,382,53,F)
 }
 end()
 })
 for(let i of [-1]){
 layer(304*i,188,i*.085,-i*3.66,3.66)
 path("M-25 102L-26 -4Q-26 -34 -6 -24Q0 -36 12 -22L13 15L16 101Z",vert(-24,98,...skin),I,4)
 path("M-11 6Q3 -12 9 -24Q17 -39 25 -29Q36 -22 23 3L12 29",vert(-34,18,...skin),I,4)
 path("M-29 43Q-7 55 21 38L36 213L-50 224Z",horiz(-32,23,...mint),I,3)
 line('M-28 54Q-7 65 21 49','#185663',2);bolt(10,50,.73)
 line('M-6 70Q-2 63 12 67M-2 74L7 69','#c3ffcfaf',2);end()
 }
 end()
}
function home(){
 if(t>=19.33&&t<20.95){
 cam(358,646,1.09);bg('galley',kitchen);layer(0,855);snap('table',-150,-57,1040,655,tabletop);end();end();profile();return
 }
 let point=range(15.73,20,.31),susp=range(16,25.95,.35),fear=range(27.4,31.28,.25),accuse=range(31.42,33.55,.22)
 let A=curve(15.1,16),B=curve(17.58,18.98)
 let [x,y,z]= t<17.51?[360+145*A,625-49*A,1.02+.48*A]:
 t<19.33?[196,571,1.55+.14*B]:
 t<20.95?[360,640,1]:
 t<22.3?[187,563,1.65+.17*curve(20.95,21.74)]:
 t<23.31?[521,540,2.03+.18*curve(22.3,23)]:
 t<25.86?[350+22*curve(23.31,25.72),615,1.01+.07*curve(23.31,25.6)]:
 t<28.4?[193,563,1.56+.45*curve(27.22,27.91)]:
 t<29.34?[525,544,2.29+.17*curve(28.4,29.23)]:
 t<31.22?[358,605,1.07+.03*curve(29.4,31)]:
 t<33.4?[201,555,1.46+.23*curve(31.3,33)]:
 [521,565,1.65+.16*curve(33.4,35)]
 cam(x,y,z);bg('galley',kitchen)
 let shrug=range(17.66,19.67,.21)+range(23.4,24.94,.3)+range(29.53,30.91,.39)
 let glance=range(19.08,22.24,.16)
 let P=[-92-24*point,172-69*point+5*sin(5*t)]
 let L=[-114-12*shrug,210-shrug*101-108*fear],R=[96+23*shrug+15*accuse,226-91*shrug-145*accuse-109*range(26.1,27.31,.4)]
 human('frank',187,521,1.31,{L,R,look:.83-1.59*range(27.01,27.69,.13)-1.6*range(28.29,30.69,.29),down:.62*glance+.38*fear,open:.86+.26*fear-.29*range(21.26,22.27)-.21*accuse,tilt:.051*sin(t*5)+.076*pulse(21.1,.43)+.09*pulse(27.65,.49)-.04*shrug-.14*glance+.12*accuse,smile:.9*range(21.2,22.79)-.55*fear-.21*accuse,brow:.24*accuse-.22*fear,lift:8*shrug+6*fear,blinks:[15.73,17.56,18.82,21.13,23.45,25.5,27.18,29.41,31.22,33.37,34.91],ask:6*glance,hx:7*shrug+8*accuse,wet:1})
 human('lin',535,505,1.32,{L:P,R:[101,215-128*range(25,25.88)],look:-.89+.91*range(28.46,29.24,.1),down:.73*(1-point)*range(15.07,16.5),open:.95-.39*susp+.23*fear-.45*range(32.16,34.35),tilt:-.12*point+.11*range(22.32,23.24)-.14*range(33.4,35.13),brow:.31*susp-.06*fear+.17*accuse,lift:9*fear,ask:-9-4*fear,smile:-.64,blinks:[15.83,17.81,19.39,22.38,24.9,27.38,29.3,31.63,33.4,34.46],prop:([u,v])=>phone(u+22,v-35,-.24-.18*point,1)})
 layer(0,855);snap('table',-150,-57,1040,655,tabletop);end()
 for(let i=0;i<3;i++){
 let j=(t*.59+i*.33)%1,u=185+sin(t*4+i)*18
 rope(u,848-105*j,u+9,812-105*j,-8,'rgba(255,255,233,'+(.37*(1-j))+')',6)
 }
 end()

}

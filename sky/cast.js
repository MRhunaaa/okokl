const ease=(t,a,b)=>{let v=clamp((t-a)/(b-a));return v*v*(3-2*v)}
const pulse=(t,start,d=.17)=>sin(pi*clamp((t-start)/d))
function track(t,...pairs){
 let prev=pairs[0]
 for(let next of pairs.slice(1)){if(t<=next[0])return mix(prev[1],next[1],ease(t,prev[0],next[0]));prev=next}
 return prev[1]
}
function mug(x,y,rot=0,s=1,level=1){
 layer(x,y,rot,s)
 line('M-30 -16C-76 -35 -64 23 -28 17','#3d1c19',14)
 line('M-30 -16C-76 -35 -64 23 -28 17','#fcebc2',8)
 path('M-39 -25Q-40 25 -25 32Q0 40 25 32Q37 26 39 -25Z',horiz(-40,41,'#bb8a72','#f3d7a5','#fff9df','#fff4cb','#bd9475'),'#28171b',4)
 oval(0,-25,39,9,'#ffedc2',0,'#39201b',3)
 if(level)oval(0,-24,35,6.1,'#4c2115',0,'#cc7532',2)
 line('M-33 -10Q-32 9 -28 16M27 -9L25 6','#fffdf1',3.1)
 line('M-23 24Q0 32 24 24','#99552a',1.8)
 oval(-14,-25,12,1.4,'#e9b473',-.075)
 oval(1,6,15,16,'#15524a');bean(1,5,.22);end()
}
function hair(name){
 if(name==="god")return divineHair()
 if(name==='bob'){
 path('M-93 -5Q-119 -55 -92 -64C-123 -101 -78 -114 -52 -100C-38 -129 -5 -121 11 -114C50 -134 77 -102 74 -93Q123 -91 91 -8L73 -18 62 -59Q29 -41 15 -61Q-6 -38 -47 -60Q-74 -54 -76 -19Z',vert(-118,-6,'#795346','#4f3334','#24171d'),ink,5)
 line('M-72 -75Q-56 -100 -28 -87M-12 -87Q18 -108 33 -94','#b97b57',4)
 }else if(name==='joe'){
 let d=path('M-90 -11Q-113 -48 -87 -79L-102 -86Q-86 -103 -61 -98C-67 -129 -31 -136 -21 -128Q-35 -121 -28 -114C-4 -145 42 -140 63 -128L49 -117Q107 -117 90 -64Q109 -34 87 -9L77 -62Q44 -37 19 -45L29 -59Q-15 -34 -46 -49L-43 -65Q-68 -40 -80 -46Z',vert(-137,-30,'#f2ad45','#bc5828','#673024'),'#251419',6)
 weather(d,-91,-133,84,-42,68);dryBrush(d,-112,-143,226,141,.78)
 clip(d)
 for(let i=0;i<7;i++){
 layer(i*4,-i*2);line('M-96 -47Q-84 -91 -17 -81Q52 -75 59 -99','#65182338',1.4);end()
 }
 end()
 path('M-58 -89Q-51 -116 2 -118Q-29 -109 -28 -99Q11 -120 42 -108Q-7 -100 -18 -82L-4 -92Q-23 -72 -52 -78Z','#f1a146')
 line('M43 -80Q79 -101 78 -78M-16 -122L3 -128M-57 -57Q-48 -76 -18 -76','#ffce73',3)
 }else if(name==='rose'){
 path('M-98 -4C-121 -96 -59 -118 -28 -108Q54 -153 87 -80Q109 -53 96 -4L81 -27Q64 -45 68 -68Q32 -40 -16 -59Q-53 -65 -67 -37Q-81 -12 -98 -4Z',vert(-116,0,'#593039','#903e36','#4b2430'),ink,6)
 line('M-82 -52Q-57 -98 -24 -82T53 -89M-37 -93Q-5 -89 9 -93','#db7651',4)
 }else{
 path('M-91 -4Q-119 -80 -57 -94L-43 -73 -60 -70 -45 -58 -70 -57 -76 -22ZM91 -4Q119 -80 57 -94L43 -73 60 -70 45 -58 70 -57 76 -22Z',horiz(-94,100,'#92838a','#fff1ca','#ac9090'),ink,4)
 }
}
function hat(kind){
 if(kind==='mayor'){
 let d=path('M-81 -82L-95 -178Q-85 -211 92 -189L76 -83Z',horiz(-90,88,'#221c2b','#504357','#292336','#12131e','#4a3840'),ink,6)
 weather(d,-90,-185,88,-84);headdress(d,kind)
 path('M-84 -115Q-23 -101 83 -120L77 -85Q0 -70 -80 -86Z',horiz(-83,80,'#972126','#ed5c3d','#93251d'),ink,3)
 path('M-139 -92Q-117 -107 -79 -90Q-1 -70 78 -92Q135 -116 138 -100Q123 -63 3 -64Q-123 -63 -139 -92Z',vert(-107,-64,'#574956','#181321'),ink,6)
 line('M-128 -92Q-94 -67 -56 -77M87 -86Q112 -89 130 -98','#db967cae',2.3)
 line('M-78 -110 Q-2 -96 70 -111','#ffad58c9',2)
 oval(57,-100,16,17,horiz(40,69,'#ac5a1e','#ffdc69','#ca7d24'),0,'#241718',3)
 brassButton(57,-100,1.51);glint(62,-108,.55)
 }else if(kind==='fire'){
 let d=path('M-102 -57C-107 -186 76 -209 103 -74L96 -47Z',rad(19,-128,132,'#ff8c45','#d9291b','#781c20','#3a1e2c'),ink,7)
 weather(d,-95,-164,99,-44,166);headdress(d,kind)
 line('M-66 -76Q-54 -165 -9 -166Q53 -172 65 -98','#671316',8)
 line('M-62 -84Q-46 -161 0 -165','#ff9b46',4)
 path('M-159 -68Q-146 -82 -91 -78L102 -79Q159 -72 164 -46Q75 -64 -8 -46Q-133 -26 -159 -68Z',vert(-81,-43,'#c44424','#90211d','#53161d'),ink,7)
 path('M-38 -131Q-16 -127 0 -145Q16 -128 39 -135L37 -90Q28 -65 2 -65Q-40 -73 -38 -131Z',horiz(-40,40,'#9e5319','#ffe675','#b46222'),'#3d1710',4)
 line('M-31 -124Q-12 -120 0 -134Q14 -121 31 -128Q36 -79 2 -73Q-30 -78 -31 -124Z','#9d421f',1.3)
 line('M-143 -66Q-95 -74 -39 -69M54 -72Q112 -81 150 -55','#ffaf68',3)
 for(let i=0;i<3;i++)brassButton(-83+i*14,-60,.57)
 label('1',0,-86,51,'#84251b');glint(23,-122,.47)
 }
}
function uniform(name,p){
 if(name==="god")return robe()
 const apron=p.apron,sash=p.sash
 let tone=name==='rose'?['#632336','#bd3850','#ee6970']:name==='joe'?['#283344','#47829b','#9cc9ce']:['#221e31','#4e4159','#746274']
 const coat=path('M-42 65Q-83 69 -89 129L-107 287Q-49 313 10 307Q76 306 105 285L80 114Q76 73 42 63Z',horiz(-101,103,tone[0],tone[1],tone[2],tone[1],tone[0]),ink,7)
 weather(coat,-91,64,88,300,209)
 clip(coat)
 line('M-87 169Q-54 195 -18 187M-67 280Q-17 305 71 283M34 240Q63 219 93 219','#160f233f',7)
 line('M-67 276Q-17 299 71 278M34 237Q48 227 62 223','#fff2cb72',2)
 path('M-90 75L91 55 74 121Q24 77 -92 156Z','#28132266');end()
 path('M-42 72L1 91 40 68 22 154 1 209 -30 129Z','#ffefc6','#302024',3)
 path('M-53 76L-81 113 -49 128 -65 141 -4 219 -33 113ZM52 76L80 112 51 127 66 144 9 211 29 119Z',tone[2],ink,3)
 line('M-69 219L-23 210M35 207L77 196M-64 232L-38 225M7 221V300','#241924',3)
 for(let i=0;i<3;i++)stud(-4,231+i*25,5)
 if(name==='rose'){
 for(let j=0;j<5;j++)oval(-35+17*j,103-abs(j-2)*6,7,8,'#fff2c3',0,'#682939',1.6)
 }else{
 path('M0 94L-32 82Q-44 94 -31 115L1 104 29 116Q41 99 33 82Z','#a22c2c',ink,3);stud(0,100,6)
 }
 weave(coat)
 if(apron)coffeeApron(apron)
 if(sash){
 layer(0,-(1-sash)*628)
 path('M-84 90L-66 85 95 275 86 304 71 300 -88 146Z','#24152687')
 path('M-84 84L-59 64 111 257 96 304 68 283 -96 123Z','#93231f',ink,5)
 path('M-86 99L-63 76 104 265 83 289Z',horiz(-86,104,'#e6a43f','#ffef91','#efac39'))
 layer(6,180,.84);label('MAYOR',0,10,29,'#461f1a','DejaVu Serif',153);end()
 for(let j=0;j<15;j++){
 let a=j*tau/15;daub(86+20*cos(a),270+20*sin(a),5.5,6.3,pick(['#d13514','#921e26','#e05827']),a,6)
 }
 oval(86,270,19,18,'#ae2822',0,'#39121c',3);brassButton(86,270,1.97)
 path('M85 259L88 266 95 267 90 272 91 280 85 276 79 280 80 272 75 267 83 266Z','#a7531d')
 end()}
}
function coffeeApron(apron){

 layer(0,-(1-apron)*615)
 line('M-28 69L-46 140M29 72L48 137','#231d17',15)
 line('M-28 69L-46 140M29 72L48 137','#b87436',9)
 let d=path('M-54 125L56 123Q57 186 88 196L100 295Q14 331 -99 298L-86 196Q-56 175 -54 125Z',horiz(-94,89,'#123235','#126457','#348975','#15514a'),ink,5)
 weather(d,-92,122,94,303,200)
 path('M-76 212L65 212 46 276Q-3 286 -67 269Z',vert(213,277,'#113336','#27695c','#195549'))
 path('M-68 218L59 218 47 261Q6 270 -64 260Z',horiz(-68,63,'#0a3639','#308475','#174138'))
 c.setLineDash([3,4]);line('M-84 292Q-18 319 82 295M-39 133L39 132M-64 221L54 221','#fad69c',1.4);c.setLineDash([])
 line('M-77 197Q-68 204 -49 194M49 179Q50 190 63 193','#10283273',4)
 line('M-73 214L-69 261Q-41 278 51 266L64 215ZM-78 290Q-29 309 68 292','#beb477',2.5)
 weave(d);brassButton(-46,137,.78);brassButton(46,137,.78);bean(0,173,.54);end()}
function expression(p,f){
 let {name,look,eye,brow,smile}=p, [v,open,bright]=mouthData[name][f]
 brow-=v*3
 if(name==='god'){
 path('M-86 -58Q-137 -42 -109 15C-139 48 -91 86 -64 60L74 67Q135 55 113 11Q147 -40 73 -86Z','#ffeed7',ink,5)
 }
 if(name==='rose'){
 oval(54,-94,48,49,rad(45,-117,73,'#c86a42','#502433'),0,ink,5)
 line('M31 -115Q62 -140 84 -103','#e58b56',3)
 }
 let face=path('M-87 -26C-101 -115 57 -134 86 -52C125 55 49 103 -16 91Q-98 78 -87 -26Z',rad(21,-1,121,'#fffdf4','#fff8ef','#efdcdf','#b798ae'),ink,8)
 clip(face)
 path('M-104 -82L110 -110 86 -2Q80 -52 49 -43Q3 -33 -26 -45Q-77 -50 -91 16Z','#4a1e4338')
 path('M-114 -37Q-82 98 36 79L111 33 89 113 -86 131Z','#58204a20')
 end()
 optical(face,name)
 hair(name)
 for(let s of [-1,1]){
 let x=32*s
 oval(53*s,31,20,12,'#f58c761f')
 for(let [j,k] of [[0,0],[-5,5],[6,4]])oval(s*(52+j),30+k,2.4,2.1,'#d88b6f')
 layer(x+look*4,1)
 if(eye>.07){
 let e=oval(0,0,23,22*eye,'#fffdfa',0,ink,3.4)
 clip(e)
 oval(look*10,p.down||0,9,12,vert(-9,12,'#171628','#32243b','#59373c'),0,ink,1)
 oval(look*10,p.down||0,5,9,ink)
 oval(look*10+2,(p.down||0)-4,2.3,3,'white')
 end()
 }
 if(eye<.85)line('M-25 -'+(eye*19)+'q24 -3 50 0',ink,5)
 if(name==='rose'){
 path('M-29 -23Q6 -27 28 -22C28 30 -25 31 -29 -23Z','#85d1f21c','#6e1b29',4)
 line('M-23 -13L-15 -19M-22 -5L-7 -19','#fffdf6cd',2.3)
 if(s===-1)stroke(26,-11,38,-11,'#671f24',4)
 }
 layer(0,-32+brow+(s===1?p.lift||0:0),s*(p.anger||0))
 path('M-21 4Q-27 -4 -12 -6Q8 -9 21 -3Q25 3 19 4Q0 0 -21 4Z',name==='joe'?'#743321':name==='mayor'?'#806248':'#432331',ink,1.5)
 end();end()
 }
 if(name==="god")beard()
 let y=name==='mayor'?53:44
 if(v<.095){
 line('M-16 '+y+'q16 '+smile+' 34 0',ink,4.25)
 }else{
 let h=5+v*20,w=9+(1-open)*14+smile*.18
 layer(0,y,0,w/21,h/18)
 let m=path(smile<0?'M-20 7C-21 -13 20 -14 21 7Q21 14 15 12Q0 9 -14 13Q-22 13 -20 7Z':'M-21 -4Q-6 -10 19 -4Q25 13 2 15Q-22 16 -21 -4Z','#4d1624',ink,3.8)
 clip(m)
 oval(3,15,16,6,'#ea5761')
 path('M-24 -8H22V'+(bright>.37?6:0)+'Q4 4 -22 0Z','#fffbee')
 line(m,ink,3.8);end();end()
 }
 if(name==='mayor'){
 let m=path('M0 21Q16 7 41 26Q58 34 65 19Q66 54 29 48L0 36Q-58 68 -67 22Q-55 38 -37 24Q-12 9 0 21Z',vert(15,49,'#fffce3','#e6ccac','#a67e6e'),ink,4)
 weather(m,-59,15,62,51,48)
 }
 if(p.splatter){
 seed(635)
 for(let j=0;j<24;j++){
 let x=r(1,84),y=r(-27,52)
 if(x>69&&y>37)continue
 alpha(p.splatter*.85)
 daub(x,y,r(1,6),r(2,9),pick(['#743122','#9c4d23','#602318']),.25)
 }
 alpha(1)
 }
 if(p.hat){
 clip(face);path('M-96 -98L98 -110 99 -42Q44 -53 -92 -28Z','#35203a26');end()
 layer(0,p.drop||0,p.tilt||0);hat(p.hat);end()}
}
function player(f,p){
 let {x,y,s,name,lean=0,turn=0,left,right}=p
 seed(560)
 layer(x,y,0,s)
 layer(0,-(p.bob||0));if(!p.float){
 shade(0,420,154,30,'#451416ba')
 for(let side of [-1,1])shade(side*51,422,45,13,'#25101dbe')
 }
 for(let side of [-1,1]){
 let a=side*52+(p.float||0)*(side*26+sin(f*.14)*27)
 joint([side*43,268],[a,394],[a+side*9,338],15);shoe(a,410,side*.32)
 }
 end();layer(0,0,lean)
 uniform(name,p)
 for(let side of [-1,1]){
 let [u,v]=side===-1?left:right
 let elbow=[side*130+u*.16,(v+121)/2+36]
 let a=Math.atan2(elbow[1]-103,elbow[0]-side*69)
 let wool=name==='god'?['#ad92ac','#fffbdf','#e3b47c']:name==='joe'?['#294457','#83b8c1','#3c6b86']:name==='rose'?['#822037','#ec6570','#ac293e']:['#31283f','#786577','#493a52']
 let cuff=[side*76+48*cos(a),109+48*sin(a)]
 let bend=v<101?side*33:side*14
 if(!(p.lever&&side===1))joint(cuff,[u,v],[(cuff[0]+u)/2+bend,(cuff[1]+v)/2+16],14)
 layer(side*76,109,a-pi/2)
 let sleeve=path('M-18 -14Q-38 10 -20 53Q0 64 22 52Q29 2 13 -14Z',horiz(-20,24,...wool),ink,4)
 dryBrush(sleeve,-35,-18,73,91,.94)
 clip(sleeve)
 path('M-32 16Q-12 34 13 17Q-7 39 -14 26L-24 38Z','#22152654')
 line('M-19 -7Q-33 19 -18 40','#f9c688a9',2.3)
 line('M-17 26Q-6 33 15 19','#fff4c342',1.9)
 end()
 path('M-22 42Q1 52 22 43L20 54Q1 64 -20 54Z',horiz(-20,24,'#c99b74','#fff8d9','#feddb2'),ink,2)
 line('M-21 36Q-8 42 -1 34','#2813299c',2);stud(13,49,3);end()
 if(!(p.lever&&side===1)&&(!p.hold||side!==-1))glove(u,v,p.point===side?.52:a,p.point===side)
 }
 shade(0,86,79,23,'#2c1337b0')
 layer(0,0,turn);expression(p,f);end()
 if(p.cup){let [u,v]=p.cup===1?right:left;mug(u+47,v,p.cupAngle||0,p.cupScale||.91);if(p.ice)ice(u+47,v,p.ice)}
 end();end()
}

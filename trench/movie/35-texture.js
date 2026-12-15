// Project the shared shale and clay material into the plan view of a trench cut.
function cutDetail(points,width){
 for(let k=1;k<points.length;k++){
 let [x,y]=points[k-1],[X,Y]=points[k],angle=Math.atan2(Y-y,X-x),len=Math.hypot(X-x,Y-y)
 layer(x,y,angle)
 let half=width*.5
 let path2=new Path2D()
 for(let sign of [-1,1])for(let j=0;j<=len;j+=3){
 let u=sign===-1?j:len-j
 path2.lineTo(u,sign*(half+noise(u/18,k)*5+noise(.43*u)*3))
 }
 path2.closePath();clip(path2)
 section(91,859,231,386,-3,-half-12,len+7,width+24)
 c.fillStyle=grad(0,-half,0,half,'#190f18c2','#332531aa','#463544a7','#1e1522dd');c.fillRect(-4,-half-9,len+9,width+18)
 for(let sign of [-1,1]){
 let panel=new Path2D()
 for(let j=0;j<len+6;j+=3)panel.lineTo(j,sign*(half-32+noise(j/30)*10+noise(j/3)*5))
 panel.lineTo(len+4,sign*(half+16));panel.lineTo(-4,sign*(half+16));panel.closePath()
 clip(panel);section(44,578,332,270,-4,sign===1?half-61:-half-13,len+10,74);end()
 }
 for(let j=0;j<len*.54;j++){
 let u=r(0,len),v=r(-half*.63,half*.63)
 daub(u,v,r(.75,3.75),r(.72,3.7),pick(['#1208089c','#ffe5aa99','#cca365b5']))
 }
 end()
 for(let j=0;j<len;j+=r(4,10)){
 let v=pick([-1,1])*r(.93,1.1)*half
 stone(j,v,r(2,8),r(2,6),pick(['dust','gold','shale','loam']))
 }
 end()
 }}
function wideDetails(){
 cutDetail([[310,-20],[381,213],[50,226],[-40,235]],138)
 cutDetail([[245,257],[245,475],[111,477],[102,684]],146)
 cutDetail([[403,229],[515,642]],162)
 cutDetail([[120,690],[527,684],[658,1174],[787,1173]],190)
 let trench=path('M112 619L603 624 714 1070 814 1071 816 1234 599 1232 505 764 110 772Z','#dfb27b')
 clip(trench);section(190,621,203,299,98,603,523,184)
 section(438,929,266,195,478,733,284,520)
 for(let i=0;i<1300;i++){
 let x=r(108,783),y=r(602,1210)
 daub(x,y,r(1,5),r(1,4),pick(['#ffdda980','#b0612d52','#4b28154f']))
 }
 end()
 // The path turns here. Recessed tread boards overlap the end grain of each bank.
 section(3,585,133,229,6,516,152,257)
 let recess=path('M37 518L126 526 112 693 174 731 168 770 12 772Z','#392529')
 clip(recess)
 section(0,846,238,361,0,509,204,279)
 c.fillStyle=vert(520,760,'#160d1ce6','#26172970');c.fillRect(0,509,198,284)
 end()
 for(let j=0;j<9;j++)wood(72,639+j*15,89,13,-.09)
 for(let i=0;i<60;i++){
 let x=r(4,207),y=r(745,798)
 stone(x,y,r(1,8),r(1,6),pick(['loam','salt','dust']))
 }
 for(let i=0;i<220;i++){
 let x=r(160,623),y=r(726,804)
 stone(x,y,r(1,6),r(1,5),pick(['salt','dust','gold','shale']))
 }
 for(let j=0;j<3;j++){
 let x=460+j*67,y=727+j*59
 shade(x,y,75,58,'#56291273')
 }
 for(let i=0;i<50;i++)stone(r(95,164),r(490,726),r(2,8),r(2,5),pick(['loam','dust','salt']))
 for(let j=0;j<4;j++){
 wood(322+j*10,119+j*29,59,11,-.15)
 wood(451+j*15,471+j*20,46,15,-.12)
 }
 for(let j=0;j<280;j++){
 let x=r(0,723),y=r(0,1230)
 if(x<140&&y>795||x>498&&y<303||y>514&&y<595){
 tuft(x,y,r(.24,.82),17)
 if(x<140)blossom(x,y,.76,r()<.18,true)
 }}
 for(let i=0;i<300;i++){
 let x=r(13,298),y=r(767,1110)
 if(x<127||y<840)daub(x,y,r(1,4),r(1,4),pick(['#fff3c8','#3b1811','#d1a069']))
 }
}
function lane(){
 let d=path('M269 857Q401 807 561 857L737 844 918 1328 353 1337Z','#a86d49')
 clip(d);section(431,923,271,267,254,802,684,544)
 for(let i=0;i<2700;i++){
 let x=r(275,855),y=r(828,1322),a=r(.6,6)
 daub(x,y,a,a*.55,pick(['#c5854566','#ffdf9d92','#fffae4b0','#59352657','#eed0a286']))
 }end()
 for(let i=0;i<31;i++){
 let x=r(355,706),y=r(856,1309)
 if(x<300+.27*(y-852))continue
 stone(x,y,r(3,14),r(2,8),pick(['dust','loam','loam','gold']))
 }
 let edge=path('M-10 835L275 833Q341 881 325 1042L362 1330H-5Z','#673520')
 clip(edge);section(36,859,449,409,-10,819,374,531);end()
 for(let i=0;i<35;i++)stone(r(162,303),r(853,1211),r(3,13),r(3,12),pick(['salt','gold','loam']))
}
function fortGround(){
 section(97,114,713,212,0,-4,824,317)
 section(47,294,844,206,0,237,823,426)
 section(13,578,372,81,-16,222,486,50)
 for(let i=0;i<98;i++)tuft(r(0,500),r(241,275),r(.34,.75),13)
 for(let i=0;i<67;i++)blossom(r(8,800),r(459,666),r(.46,1.15),r()<.32,false)
 for(let i=0;i<35;i++){
 let x=r(380,820),h=r(6,22);stroke(x,231,x+25,231-h,'#574637',3)
 }
 for(let j=0;j<55;j++){
 let x=r(8,772),y=r(426,659)
 stone(x,y,r(4,14),r(3,11),pick(['salt','shale','gold']))
 }
}
function dirtLip(){
 path('M-10 695Q142 658 311 698Q505 711 548 802L635 1041 721 1227 831 1373H-12Z','#7a4529')
 let edge='M-10 695Q142 658 311 698Q505 711 548 802L635 1041 721 1227 831 1373H-12Z'
 clip(edge)
 section(45,860,412,416,-10,656,791,701)
 for(let i=0;i<520;i++){
 let x=r(132,580),y=r(681,1196)
 daub(x,y,r(1,8),r(.7,5),pick(['#ffddb576','#f1a56b6c','#5c2b1355','#fff6d8a8']))
 }
 end()
 for(let i=0;i<55;i++){
 let y=r(768,1080),x=503+(y-764)*.325+r(-7,16)
 stone(x,y,r(2,12),r(2,10),pick(['gold','salt','dust']))
 }
 for(let i=0;i<79;i++){
 let u=r(0,1)
 stone(105+u*319+r(-57,61),939+u*88+r(-41,33),r(3,19),r(4,16),pick(['salt','honey','salt','pearl','loam']))
 }
 for(let i=0;i<28;i++)stone(r(325,510),r(731,865),r(2,10),r(1,7),pick(['salt','gold','dust']))
}

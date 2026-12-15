function crown(x,y,s){
 for(let i=0;i<45;i++){
 let X=x+r(-s,s),Y=y+r(-s,s)*.56
 daub(X,Y,s*.28,s*.35,pick(Y>y?['#203c48','#1f5252','#3f7370']:['#408f70','#83af57','#b6bf59','#598453']))
 fleck(X-s*.3,Y-s*.4,X+s*.16,Y,12,['#ffda7799','#99b74291','#ccef7884'],s*.09)
 }}
function town(x,y,s){
 layer(x,y,0,s)
 let color=pick(['#fff3c7','#f09269','#ebac54','#d5614e','#8cdcca','#fff1ca']),roof=pick(['#763950','#bb3b38','#235061','#bb5a3b'])
 let n=pick([1,2,3]),h=42+36*n
 box(-44,-h,69,h,1,vert(-h,0,color,'#ba756a'))
 box(25,-h,44,h,1,'#644359')
 poly([[22,-h],[48,-h-38],[69,-h]],'#895669')
 poly([[-53,-h+3],[-25,-h-40],[49,-h-40],[24,-h+3]],roof,'#623244',2)
 for(let j=0;j<7;j++)stroke(-51+j*4,-h+1-j*6,22+j*4,-h+1-j*6,'#ffd98378',1.6)
 stroke(23,-h,48,-h-39,F,3);stroke(48,-h-39,75,-h,'#4b3547',4)
 box(-32,-h-51,11,27,0,'#9b5550');stroke(-34,-h-51,-19,-h-51,F,3)
 for(let j=0;j<=n;j++)for(let i of [-30,0,39]){
 let v=-h+11+j*33
 box(i,v,13,18,1,pick(['#2f4962','#305b73','#ffdf83']),i===39?'#bd8a75':F,2.5)
 stroke(i+6,v,i+6,v+18,'#edd5b6');stroke(i-3,v+19,i+16,v+19,'#733945',2)
 }
 fleck(-43,-h,66,0,120,['#f4e9a450','#64365352'],1.9);end()
}
function lighthouse(x,y,s){
 layer(x,y,0,s)
 let p=path('M-48 0L-24 -228H25L50 0Z',horiz(-36,42,'#fff8cd','#ffecd9','#b68999','#6b547a'),'#764251',1)
 clip(p);for(let j=0;j<3;j++)wash(-60,-210+j*86,120,44,horiz(-34,37,'#ff7150','#dc3343','#702343'))
 fleck(-52,-220,51,0,1090,['#ffebb861','#682e4155'],1.7)
 for(let j=0;j<3;j++)box(-15,-186+67*j,11,23,5,'#1b3144',F,2)
 end()
 box(-24,-277,48,49,3,horiz(-26,23,'#ffa538',F,'#ffbf42','#bc5025'),'#3e3541',5)
 for(let i=-20;i<30;i+=13)stroke(i,-277,i,-233,'#683438',2)
 path('M-37 -276 Q-31 -293 0 -301Q31 -296 36 -276Z',horiz(-30,36,'#fe9661','#ac273c','#562347'),D,3)
 stroke(0,-301,0,-321,D,3)
 box(-43,-232,86,9,2,D)
 for(let i=-40;i<=40;i+=8)stroke(i,-254,i,-227,D,2)
 stroke(-41,-254,41,-254,D,3)
 shade(-6,-254,69,67,'#ffe588ab');end()
}
function harbor(){
 seed(928)
 wash(-140,-140,1000,820,vert(-130,625,'#144698','#198ddd','#61c9ec','#ffd3a0','#fee49d'))
 for(let [x,y,s] of [[40,184,1.07],[682,234,1.2],[345,344,.64],[87,408,.42],[-110,304,1]]){
 for(let j=0;j<130;j++){
 let a=r(-220,202),b=r(0,1),X=x+a*s,Y=y+s*(b*106-118*Math.exp(-a*a/6200)+abs(a)*.19),w=r(16,52)*s
 daub(X,Y,w,w*.7,b<.47?'#fff6dc9e':'#d5ceef5a',0,13,.14)
 fleck(X-w,Y-w*.74,X+w,Y,16,['#ffffef60','#fbebd259'],w*.26,.79)
 }}
 for(let i=0;i<82;i++){
 let x=r(-160,900),y=580+30*sin(x*.009)
 daub(x,y,87,r(49,139),'#657ab2a1',0,8)
 }
 for(let i=0;i<2;i++){
 for(let x=-160;x<930;x+=22){
 let y=574+i*58-(1.34+sin(x*.009))*(35-i*10)
 crown(x,y-32,36);town(x,y,r(.43,.71))
 }
 wash(-150,300,1070,350,vert(300,640,'#f6b2bc00','#ffc88955'))
 }
 lighthouse(594,570,.94)
 for(let x=-160;x<950;x+=63){
 if(x<370||x>675) town(x,627,r(.66,1.04))
 crown(x,605,r(20,43))
 }
 for(let i=0;i<360;i++){
 let x=r(-160,955),y=r(614,656)
 daub(x,y,17,11,pick(['#504458','#906659','#dd9971','#583956','#a98871']))
 }
 wash(-150,640,1100,820,vert(640,1370,'#1493ad','#36c2bc','#0085a1','#115481','#13295e'))
 for(let i=0;i<7800;i++){
 let x=r(-146,888),y=r(640,1430),a=(y-510)/270
 daub(x,y,r(4,33)*a,r(.44,3.4)*a,pick(['#06285a49','#23f8d130','#0065865d','#ffeeb740','#caffe344','#1773997d']),r(-.05,.05),6)
 }
 for(let j=0;j<1700;j++){
 let y=r(640,1410),x=112+(r(-1,1)+r(-1,1))*(y-430)*.24
 daub(x,y,r(1,18),r(.4,2.5),pick(['#fffad1ad','#ffe48c93','#ffffffe9']))
 }
 for(let [x,y,s] of [[55,713,.93],[731,744,1.23],[398,671,.48]]){
 layer(x,y,0,s);shade(0,6,100,8,'#132257aa')
 path('M-83 -29 Q-5 -19 86 -38L46 0H-52Z',vert(-28,0,'#b33c33','#472d41'),D,3)
 stroke(-83,-28,86,-36,F,4);stroke(-6,-31,-6,-199,D,3)
 path('M-13 -182L-13 -46L-90 -48Q-44 -91 -13 -182 M0 -166 Q24 -95 67 -53L1 -46Z',horiz(-79,65,'#d19996','#fff9d7','#eeb487','#fffdda'))
 path('M-7 -201L-44 -190L-7 -185Z','#d43839');end()
 }
 wash(-140,-140,1000,1440,rad(30,386,594,'#ffe49255','#ffe4ad00'))
}
function glints(){
 seed(227)
 for(let i=0;i<116;i++){
 let x=r(-50,825),y=r(632,1300),a=i+t*(2+i%6)
 if(sin(a)>.25) daub(x+9*cos(a*.43),y+4*sin(a),r(1,23)*sin(a),r(.6,2.6),'#fffbd6ae',0,5)
 if(i<11)gleam(x,y,abs(cos(a*.76))**8*.95)
 }
 for(let j=0;j<4;j++){
 let X=((t*55+340+j*72)%1100)-130
 layer(X,122+j*28+sin(t*2+j)*9,.06,.75-j*.086)
 let v=-24*sin(4*t+j)
 path('M-39 '+v+'Q-12 -14 0 -4Q17 -19 39 '+(v+3)+' Q14 -12 0 5 Q-16 -10 -39 '+v,F,'#434163',2);end()
 }}
function pier(){
 for(let i of [-36,310]){
 layer(i,1002,pi/2);wood(0,-38,434,83,1)
 for(let y of [37,51,68,89])twist(y,-40,y,51,3,15)
 end()
 }
 for(let i=0;i<6;i++){
 layer(-190+5*i,819+i*25,0,1,.61)
 wood(0,0,539+i*19,44,i%3)
 for(let x of [147,461+i*17])bolt(x,23)
 end()
 }
 wood(-180,969,637,60,1)
 for(let i of [30,357,406])bolt(i,1000,1.4)
 layer(-44,677,1.52)
 wood(0,-55,364,118,0)
 for(let i of [27,47,67,88])twist(i,-54,i,60,4,20)
 end()
 for(let j=0;j<6;j++)twist(-100,865+j*14,104,876+14*j,15,16)
}

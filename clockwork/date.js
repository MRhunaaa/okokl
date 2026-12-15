function lantern(x,y,z){
 layer(x,y,0,z)
 stroke(0,-432,0,-114,D,5)
 for(let i=-2;i<3;i++)rope(i*2,90,i*5-6,176,-14,'#b1163c',6)
 let p=path('M-42 -106Q-129 -3 -43 109H44Q127 4 42 -106Z',rad(-16,-16,125,'#fff6a2','#ff9523','#db1a26','#751338'),D,4)
 wear(p,-86,-108,181,220)
 clip(p)
 for(let j=-7;j<=7;j++)rope(-98,j*15,99,j*15,j*6,'#67183892',2.7)
 end()
 for(let j of [-113,101])box(-46,j,91,19,3,horiz(-45,45,'#183443','#503443','#141528'),D,3)
 path('M-46 -13L-32 20Q0 34 32 20L47 -13Z',D);stroke(-29,28,29,28,D,6)
 stroke(-4,-24,31,-66,D,4);stroke(13,-24,41,-61,D,4)
 wash(-171,-170,350,351,rad(0,0,174,'#ffba3754','#ff552200'));end()
}
function stall(){
 wash(-144,-131,1020,1493,vert(-121,785,'#292054','#81528a','#fd7172','#ffd87a','#881634'))
 for(let i=0;i<145;i++)daub(r(-140,884),r(-101,514),r(14,112),r(3,21),'#ffd19725')
 oval(387,333,94,94,F)
 for(let j=0;j<2;j++)for(let x=-137;x<875;x+=60){
 let y=r(331,558)+j*80
 box(x,y,79,559,2,vert(y,818,j?'#242040':'#794064','#372039'))
 for(let a=x+5;a<x+68;a+=17)for(let b=y+9;b<730;b+=22)
 box(a,b,11,14,1,pick(['#ffd469','#ff9966','#fab588','#563455','#b75c64']))
 }
 layer(362,471,0,.6)
 for(let j=0;j<4;j++){
 let y=-167+j*87,w=83+j*22
 box(-w,y-31,w*2,99,1,'#532948')
 for(let i=-w+14;i<w;i+=16)box(i,y-24,8,45,1,'#ffbd56')
 path('M-'+(w+48)+' '+(y-74)+' q54 19 '+(w+48)+' -59 q'+w+' 76 '+(w+48)+' 59l-22 37h-'+(2*w+50)+'Z','#341f45','#b25636',3)
 }
 stroke(0,-278,0,-434,D,6);for(let j=0;j<8;j++)oval(0,-335-j*9,15-j,4,Y);end()
 wash(-128,20,1011,795,rad(391,312,417,'#ffcc6961','#ff784000'))
 for(let x of [-29,735])fluted(x,-100,122,1054)
 for(let j=0;j<3;j++)wood(-160,-128+85*j,1103,89,1)
 for(let i=0;i<10;i++){
 let x=-139+104*i
 let p=path('M'+x+' 94h102v131q-9 25 -98 20Z',vert(96,247,'#521435','#bb243b','#d53342','#8c192d'),D,2)
 wear(p,x,92,108,180)
 for(let j of [109,218])stroke(x+3,j,x+99,j,Y,2)
 }
 for(let j=0;j<20;j++){let x=j*48-101,y=155+sin(j*.4-2.7)*38;oval(x,y,7,8,F,0,'#e99036',3);wash(x-42,y-42,84,84,rad(x,y,41,'#ffdc5db2','#ff9c3800'))}
 for(let i of [-1,1])lantern(361+i*245,287,.91)
 for(let j=0;j<8;j++)wood(-172,669+j*95,1081,98,1)
 for(let x of [-85,801])pot(x,788,1.15)
 haze(-125,-111,980,1357)
}
function bowl(x,y,z){
 layer(x,y,0,z)
 shade(0,97,159,29,'#451429eb')
 box(-63,76,126,29,12,vert(75,103,'#6494bb','#f2efdc','#50739b'),D,4)
 let p=path('M-134 -6Q-117 97 2 99Q118 94 134 -6Z',horiz(-132,134,'#24527a','#ffebbc','#fffdee','#bcd3de','#4c5990','#293f73'),I,5)
 wear(p,-130,0,272,96,.44)
 clip(p)
 for(let y of [30,38,67])rope(-133,y-12,133,y-12,47,'#1c6592',4)
 for(let i=-5;i<=5;i++)oval(i*21,55-i*i*.53,6,7,'#29608e',.2)
 end()
 oval(0,-6,134,36,'#fffde2',0,D,4);oval(0,-5,125,28,'#b33516',0,'#839baa',3)
 clip(oval(0,-5,124,28,null))
 for(let u=0;u<54;u++){
 let X=r(-144,114),Y=r(-37,16)
 rope(X,Y,X+51,Y+10,r(-22,20),'#963519',7);rope(X,Y,X+51,Y+10,r(-22,20),'#ffca57',3.5)}
 end()
 layer(-59,-21,-.21)
 oval(0,0,39,21,F,0,'#99462b',3);oval(4,0,18,14,vert(-11,17,'#ffcf43','#fe6123'));end()
 for(let x of [35,78]){layer(x,-25,.26);box(-19,-26,37,53,4,'#1b393e',D,2);fleck(-19,-26,19,25,78,['#73976877'],1.8);end()}
 for(let j=0;j<21;j++)oval(r(-20,92),r(-15,19),6,4,'#a7e44c',.3,'#4b7323',2)
 rope(-125,8,126,7,30,'#fffccd',5);end()
}
function feast(){
 for(let j=0;j<9;j++)wood(-140,j*83,1064,83,j%3)
 bowl(161,89,.97);bowl(537,89,.94)
 for(let i=0;i<2;i++){
 let x=311+i*61,y=169+i*20
 shade(x,y,72,18)
 box(x-26,y-83,54,84,13,horiz(x-26,x+27,'#49161c','#9d4630','#320f21'),I,3)
 box(x-19,y-105,38,31,5,'#b8272e',D,4)
 box(x-24,y-59,50,42,5,'#ffe4ab')
 heart(x,y-36,.59,'#ae2136')
 }
 for(let j=0;j<6;j++)blossom(57+j*124,274+r(-25,75),r(.4,1.31))
}
function chop(i,a){
 layer(0,0,a,i,1)
 for(let j of [-1,1]){
 let y=j*10
 stroke(-45,y,92,52+j*4,I,8)
 stroke(-45,y,92,52+j*4,'#ffc068',4)
 stroke(-45,y,-25,y+7,'#c12325',5)
 }
 end()
}
function noodle(d){
 line(d,'#6f271c',10);line(d,'#ffba30',6.9);line(d,'#fff897',2)
}
function date(){
 let A=range(8.97,10.63,.12)+range(11.46,12.94,.15),B=range(10.62,11.46,.095)+range(12.94,14.74,.11)
 let gag=curve(16.77,16.94),lean=range(17.01,18.29,.42),jerk=pulse(18.135,.34),snapback=curve(18.16,18.295)
 let X=360+150*A-162*B-135*curve(18.28,18.58), Z=1.015+.5*A+.64*B+.063*curve(7.7,8.98)+.12*gag-.26*range(16.26,17.79,.42)+.54*curve(18.17,18.57)
 cam(X,608-49*A-70*B-21*gag,Z,.028*jerk)
 bg('stall',stall)
 let sel=range(7.5,8.99)+range(12.98,14.54)+range(15.93,16.86)
 let hx=31*lean-21*jerk,bob=8*lean-18*jerk+3*cos(t*4),ta=.095*lean-.093*jerk
 let lift=curve(16.38,16.98),release=curve(17.04,17.42)
 let U=lift-release
 let ma=ta+.083*B-.067*sel*(1-gag),ea=-.083*lean-.102*A+.115*jerk
 let mh=at(hx,bob,ma,(.92-.98*snapback)*6,53),eh=at(-hx,bob,ea,-5.4,53)
 let ca=.6-1.44*U,cb=-.67+1.53*U
 function reach(i,a,pt){
 let d=at(0,0,a,92*i,52)
 let x=mix(-68*i,pt[0]-d[0],U),y=mix(183,pt[1]-d[1],U)
 return [x,y,'wrap',0]
 }
 let la=reach(1,ca,mh),rb=reach(-1,cb,eh)
 let a=actor('max',182,514,1.33,{cost:'work',g:.92-.98*snapback+.4*pulse(18.68,.36),d:.46*range(13.5,14.73)+.4*gag,o:.74-.27*B+.41*snapback,b:-.24*range(8.8,11.4),s:.67*range(15.75,16.84)-.5*B,bl:[8.51,10.48,11.97,14.63,16.4,18.13,18.86],tilt:ma,hx,bob,slurp:gag>.45&&snapback<.8,L:la,left:()=>chop(1,ca),R:[90,177-42*range(13.08,14.6)]})
 let b=actor('em',535,515,1.29,{g:-.9,d:.3*range(7.5,8.6),o:.89-.4*A-.87*range(18.43,19.53),tilt:ea,s:-.7*range(8.35,13.64)+.72*range(14.72,20),b:.17*A,bl:[8.95,11.23,13.22,14.7,15.58,17.48],ask:-6,hx:-hx,bob,grin:t>18.47,slurp:gag>.3&&t<18.2,L:[-99,191-53*range(11.54,12.88),'offer'],R:rb,right:()=>chop(-1,cb)})
 layer(0,777);snap('dinner',-145,-31,1030,748,feast);end()
 for(let x of [170,524])for(let j=0;j<4;j++){
 let q=(t*.45+j/4)%1,X=x+sin(t*3+j)*24
 rope(X,852-101*q,X+13,802-121*q,-16,'rgba(255,255,219,'+(.4*(1-q))+')',5)}
 if(t>16.38&&t<16.98){
 let l=at(la[0],la[1],ca,92,52),r=at(rb[0],rb[1],cb,-92,52)
 let x=182+l[0]*1.33,y=514+l[1]*1.33,X=535+r[0]*1.29,Y=515+r[1]*1.29
 layer();alpha(curve(16.38,16.55))
 noodle('M'+x+' '+y+'Q'+(x+30)+' '+(y+91*lift)+' 361 '+(807-93*lift)+'Q'+(X-27)+' '+(Y+103*lift)+' '+X+' '+Y)
 end()
 }
 if(t>=16.98){
 let [x,y]=a,[u,v]=b
 if(!snapback){
 let bow=170-150*curve(16.9,17.63)+7*sin(t*26)
 noodle('M'+x+' '+y+'Q'+(x+44)+' '+(y+bow)+' '+(x+u)*.5+' '+((y+v)/2+bow*.71)+' Q'+(u-36)+' '+(v+bow*.44)+' '+u+' '+v)
 }else{
 layer(x,y,-.25*jerk)
 let far=mix(u-x,76,snapback)
 noodle('M-62 -24Q-85 6 -39 -4Q-7 -37 27 -13Q'+far+' 9 '+far+' -26')
 noodle('M-63 -18Q-64 15 -26 -5T42 -2Q65 9 71 -17')
 end()
 for(let j=0;j<11;j++){
 let q=t-18.16;if(q<.35)oval(x+q*(j-4)*133,y+q*(1100*q-460*sin(j*33)),4,6,'#f29132')
 }
 }}
 dust();end()
}

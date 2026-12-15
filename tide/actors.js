const gold=['#fff19b','#ffc62d','#ef830d','#983419'],mint=['#a2ffec','#33beac','#07757e','#303160'],rose=['#ffadd1','#d9476e','#8e2359','#461f53'],skin=['#fffde7','#fff7f2','#f4cabb','#be8496']
function gaze(k,p){
 let [a,v,h]=p.silent?[0,0,0]:mouthData[k][fr],side=p.look||0,b=p.brow||0,s=p.smile||0
 let female=k==='lin'||k==='nan',fish=k==='bass'||k==='kid'
 let blink=1
 for(let beat of p.blinks||[])blink*=1-pulse(beat,.152)
 layer(side*7,0)
 for(let i of [-1,1]){
 let x=i*35,y=1,op=max(.035,(p.open??.9)*blink*(i===-1?1-(p.wink||0):1))
 layer(x,y)
 if(op<.17)rope(-27,0,27,-3,9,I,5)
 else{
 layer(0,0,0,1,op)
 let eye=oval(0,0,30,29,vert(-28,18,'#b69bb4','#fff','#fff'),0,I,4)
 clip(eye)
 let u=13*side+i*-3,l=10*(p.down||0)
 oval(u,l,12,17,fish?'#62374b':female?'#216169':'#4c3840',0,I,2)
 oval(u,l-1,8,14,I);oval(u-3,l-7,3.9,4.6,'#fff');oval(u+4,l+6,1.6,1.6,Y)
 end();end()
 if(op<.72)rope(-27,-op*20,27,-op*20,-3,I,6)
 if(female)line('M'+i*20+' '+(-17*op)+'q'+i*12+' -1 '+i*16+' -10',I,4)
 }
 layer(0,-36-(p.lift||0)-a*4+(i===1?p.ask||0:0),-b*i)
 path('M-25 1Q-12 -12 21 -7Q32 -5 24 2Q7 -1 -21 6Q-28 8 -25 1',female?'#792634':'#3c252a',I,2.6)
 end();end()
 }
 if(!fish){
 oval(0,24,12,8,'#f69a78');line('M-10 24Q-7 34 7 29','#733631',2.5)
 for(let i of [-1,1]){
 oval(i*71,32,18,8,'#ea68537d',i*-.2)
 for(let j=0;j<3;j++)oval(i*(61+j*8),29+j%2*5,1.9,1.9,'#c35844')
 }}
 layer(0,fish?57:51,0,fish?1.23:1)
 let w=(23+10*v-9*h+9*s)*(p.pout?.48:1),g=4+a*(22+13*v),u=-s*10
 if(p.pout)path('M-9 -6Q-1 -14 9 -8L15 -4 9 1Q18 10 4 10Q-5 9 -9 4','#d04556',I,3)
 else if(a<.07&&!p.grin)rope(-w,u,w,u,-2*u,I,4.8)
 else{
 if(p.grin)g=max(g,16)
 let m=path('M-'+w+' '+u+'Q0 '+(-g*.51-u*.7)+' '+w+' '+u+'Q'+w+' '+g+' 0 '+g+'Q-'+w+' '+g+' -'+w+' '+u,'#45152b',I,4)
 clip(m);oval(4,g+3,20,10,'#f4697c');box(-42,-19,84,p.grin?29:23,9,F,I,1.4);stroke(3,-5,3,4,'#b29d9c',1);end();line(m,I,3.4)
 }
 end()
 if(k==='nan'){
 for(let i of [-1,1]){
 layer(i*36,0,-i*.12)
 path('M-32 -24Q-42 -29 26 -29Q43 -30 36 -17L29 14C25 38 -23 39 -30 13Z','#ffddfa28','#81143d',6)
 line('M-24 -20L-31 3M-18 -17L-23 -4','#fffee990',4);end()
 }
 stroke(-3,-5,3,-5,'#85103c',5)
 }
 end()
}
function portrait(k){
 let f=k==='frank',n=k==='nan',hair=n?['#fffbd9','#f9eafc','#c59fbe','#79648c']:['#ff9862','#bc4423','#7a1f25','#42182a']
 if(!f){
 let h=path('M-117 9 Q-150 -26 -113 -85Q-95 -141 -33 -128 Q8 -167 62 -131 Q138 -124 135 -52Q164 -12 125 35Q121 90 70 96L-46 77Q-130 81 -117 9Z',vert(-141,80,...hair),I,7)
 wear(h,-130,-145,272,237)
 if(!n){
 oval(62,-125,66,53,rad(37,-152,98,...hair),.3,I,7)
 line('M30 -91 Q95 -122 121 -99',Y,8)
 line('M37 -153Q76 -177 100 -129M51 -145Q72 -154 81 -132','#ffad6080',5)
 }}
 for(let i of [-1,1]){
 oval(i*101,24,18,23,'#f0a580',0,I,5)
 if(!f)oval(i*105,46,10,13,rad(i*105-4,40,19,F,n?'#f9b8e9':'#f6bc25','#a85435'),0,I,3)
 }
 let face=path('M-102 -43C-98 -127 87 -120 103 -36C125 62 67 107 -3 106C-74 106 -122 41 -102 -43Z',rad(-20,6,132,...skin),I,8)
 wear(face,-115,-110,230,220,.26)
 if(f){
 let p=path('M-104 -15Q-81 -24 -85 27L-59 47Q-50 27 -19 35Q-64 62 -8 79Q48 81 38 45L27 36Q51 32 59 51Q95 33 86 -11L104 -25Q126 37 91 83L94 100L72 95Q47 133 4 119L-11 134L-61 110Q-115 96 -104 -15Z',vert(15,126,'#864435','#4c2930','#241c2b'),I,5)
 wear(p,-113,-30,235,162)
 clip(p);for(let j=0;j<98;j++){let x=r(-100,100),y=r(0,126);rope(x,y,x-x*.058,y+r(3,14),1,pick(['#e393694f','#f3937070','#1e112690']),1.5)}end()
 let top=path('M-114 -59L-99 -124Q-97 -152 -41 -158 Q35 -170 82 -148L107 -71Z',horiz(-106,97,...gold),I,7)
 wear(top,-110,-166,222,100)
 line('M-57 -144Q-75 -101 -61 -63 M60 -142L81 -73','#955127',2)
 path('M-108 -99 Q-20 -122 100 -94L105 -73L-112 -58Z','#263953',I,4)
 let brim=path('M-141 -43 Q-145 -62 -112 -86 Q-5 -111 104 -84Q152 -53 145 -40Q138 -29 107 -40Q-3 -77 -115 -38Q-139 -33 -141 -43Z',vert(-93,-32,...gold),I,7)
 wear(brim,-150,-98,302,71)
 line('M-126 -64Q-7 -115 119 -68','#fff3ad',4)
 for(let x of [-93,-78])bolt(x,-76,1.1)
 path('M-111 -36Q-1 -68 109 -38L106 -13Q3 -47 -104 -16Z','#63254f24')
 }else{
 let bangs=path(n?'M-116 -18Q-142 -55 -110 -90Q-118 -131 -66 -133Q-46 -168 0 -142Q26 -166 66 -136 Q123 -142 115 -93Q149 -45 103 -12Q81 -28 78 -65Q53 -49 20 -74Q-6 -48 -41 -70Q-76 -41 -87 -59Z':'M-107 5Q-155 -113 -40 -119Q47 -162 98 -100Q131 -76 103 -10L72 -78Q46 -47 15 -64L26 -80Q-2 -52 -63 -56L-49 -70Q-87 -61 -107 5Z',vert(-148,-11,...hair),I,6)
 wear(bangs,-135,-165,276,170)
 line(n?'M-96 -89Q-85 -116 -60 -111M-45 -105Q-28 -136 -2 -117M41 -109Q65 -120 77 -93':'M-93 -84Q-21 -136 44 -107M-61 -79Q-17 -109 15 -102','#ffedf484',5)
 if(n)line('M-85 29l-9 3M-80 37l-9 6M81 27l11 4M76 38l11 6M-34 60l-10 14M33 60l8 12','#b76d6d',2.2)
 }
}
function coat(k){
 let f=k==='frank',pal=f?gold:k==='nan'?rose:mint
 let p=path('M-77 108Q-66 75 -19 77L44 77Q91 91 83 145Q99 226 93 266Q0 297 -94 266Q-102 217 -77 108Z',horiz(-97,92,...pal),I,7)
 wear(p,-100,70,200,215)
 clip(p)
 if(f){box(-106,198,218,20,1,'#fff6af',D,1);stroke(-97,214,95,214,'#cdac5f',2)}
 else for(let j=0;j<8;j++)for(let x=-102;x<94;x+=38)for(let i=0;i<5;i++)oval(x+j%2*17+cos(i*1.257)*6,120+j*24+sin(i*1.257)*6,4.6,2,'#fff8ca73',i*1.257)
 end()
 path('M-89 96L-75 61L1 112L66 64L90 94L5 163Z',vert(73,142,pal[0],pal[1],pal[3]),I,5)
 path('M-57 101L-2 159L45 99Z','#20334c',I,3)
 stroke(0,157,1,277,I,4);stroke(7,160,8,271,pal[0],2)
 for(let j=0;j<4;j++)bolt(16,167+j*30,.94)
 for(let i of [-1,1]){
 layer(i*58,227,i*-.1)
 box(-24,-12,48,45,5,pal[1],D,3);box(-25,-18,50,21,3,pal[0],D,3);bolt(0,-7,.8);end()
 }
 if(k==='nan')for(let j=0;j<=13;j++)oval(-69+j*10,104+45*sin(j*pi/13),6,7,vert(103+45*sin(j*pi/13),113+45*sin(j*pi/13),F,'#efaece'),0,D,1.5)
}
function arm(k,i,x,y,up=0){
 let pal=k==='frank'?gold:k==='lin'?mint:rose
 let a=i*62,b=131,ex=mix(a,x,.52)+i*(34+up),ey=mix(b,y,.56)+38
 let d='M'+a+' '+b+' Q'+ex+' '+ey+' '+x+' '+y
 line(d,I,62);line(d,horiz(min(a,x)-12,max(a,x)+20,...pal),50)
 layer(x,y,Math.atan2(y-ey,x-ex))
 box(-36,-28,28,56,7,pal[1],I,4);stroke(-28,-24,-28,23,pal[0],4);bolt(-22,14)
 end()
}
function hand(k,x,y,i,ang=0){
 layer(x,y,ang,i,1)
 let f=k==='frank'
 path('M-17 15Q-30 4 -22 -15 Q-21 -31 -7 -24Q1 -31 9 -23Q27 -25 25 0Q26 29 -8 23Z',vert(-19,22,...(f?['#48607b','#20314e','#181529']:skin)),I,5)
 line('M-11 -20L-9 -10 M7 -20L6 -9 M-22 0Q-4 -9 1 4Q3 14 -14 13',I,3.4)
 end()
}
function boot(){
 path('M-25 -64L21 -64L23 -30Q56 -25 50 -1L-27 -1Z',horiz(-24,45,'#574760','#1c2840','#294464','#11152c'),I,6)
 box(-28,-10,79,15,4,'#493135',I,4);box(-28,-66,55,13,4,'#e89828',I,4)
 line('M-13 -48L-13 -25M24 -22L36 -19','#aacddb',3)
 for(let j=0;j<5;j++)stroke(-18+14*j,1,-17+14*j,6,I,4)
}
function human(k,x,y,z,p={}){
 let f=k==='frank',a=mouthData[k][fr][0],tilt=p.tilt||0
 layer(x,y,p.rot||0,z)
 if(f)for(let i of [-1,1]){
 let l=(p.kick||0)*i
 layer(i*42,235,l,i,1)
 box(-25,0,49,123,16,'#2a3850',I,6);layer(0,145);snap('boot',-36,-76,98,90,boot,2);end();end()
 }
 snap('j'+k,-112,50,222,252,()=>coat(k),2)
 let L=p.L||[-115,230],R=p.R||[115,230]
 for(let i of [-1,1]){let v=i<0?L:R;arm(k,i,...v)}
 layer(p.hx||0,4*sin(t*3.1+y*.04)+5*a,tilt,1+.013*a,1-.017*a)
 snap('p'+k,-169,-208,340,364,()=>portrait(k),2.5)
 gaze(k,p)
 if(p.wet){
 for(let j=0;j<5;j++){
 let u=(t*.48+j*.31)%1,X=[-105,94,-73,104,82][j],Y=-38+u*u*193
 layer(X,Y,0,1.04);alpha(min(1,(1-u)*4))
 path('M0 -11Q-9 0 -3 6Q1 10 5 5Q10 1 0 -11','#9eeafaac','#314d6c',1.2)
 oval(-2,1,1.2,2.5,F);end()
 }}
 end()
 for(let i of [-1,1]){if(i<0&&p.prop)continue;let v=i<0?L:R;hand(k,v[0],v[1],i,i*(p.wrist||0))}
 if(p.prop)p.prop(L,R)
 end()
}

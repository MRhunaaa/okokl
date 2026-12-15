function records(){
 seed(451)
 wash(-133,-132,1000,1550,vert(-100,1100,'#30244c','#634786','#bd615e','#603254'))
 for(let i=0;i<19;i++)box(-162+i*62,-130,59,1130,3,horiz(0,718,'#1c2545a2','#ac6795a3','#33243fa9'),'#28133080',2)
 let w=box(349,48,409,709,89,vert(48,700,'#314698','#b061bf','#f8a578'),'#341833',35)
 clip(w)
 oval(538,258,104,106,'#ffdea5')
 for(let j=0;j<21;j++){
 let x=r(295,799),y=r(366,648)
 box(x,y,64,600,3,vert(y,801,'#442451','#173551'))
 stroke(x+30,y,x+30,y-40,'#434975',3)
 for(let a=y+12;a<688;a+=18)for(let u=6;u<60;u+=12)
 box(x+u,a,7,10,1,pick(['#55ceec','#ffae8b','#fdcc66','#58306e']))
 }
 for(let j=0;j<16;j++)stroke(285,72+32*j,850,124+j*32,'#36203969',13)
 stroke(576,0,576,793,'#45233d',15)
 end();line(w,'#ff8667',6)
 // A hand-painted arcade poster and a shelf of records
 layer(89,296,-.08)
 box(-180,-205,365,462,4,'#e6b581',I,12)
 box(-162,-188,331,422,3,vert(-191,239,'#131540','#4450a1','#e75256','#2a235a'))
 oval(23,14,104,104,'#ff8556')
 for(let j=0;j<61;j++)gleam(r(-149,142),r(-162,72),r(.12,.64))
 label('ORBIT',0,-119,68,F,'DejaVu Sans',I,6)
 layer(12,44,.53)
 path('M-106 70Q-61 -12 -61 -39L57 -37Q61 -10 108 74L67 54L1 95L-60 54Z','#bd4597',D,4)
 path('M-43 87Q-66 -15 0 -102Q68 -5 43 89Z',horiz(-47,51,'#3f518b','#f7deb3','#87bce9'),I,4)
 oval(0,-8,25,32,'#293f73',0,'#f6884d',5);end()
 end()
 wood(-138,585,469,31,1)
 for(let x=-144;x<254;x+=26){
 let h=r(65,134)
 box(x,582-h,24,h,2,pick(['#d9b25b','#ae2942','#238e95','#f4815b','#461e52']),D,2)
 stroke(x+4,565,x+20,565,Y,3)
 }
 for(let j=0;j<3;j++)wood(-146,796+j*76,1087,76,1)
 // overstuffed ribbed chair
 box(33,304,556,729,95,vert(322,850,'#473155','#262445','#35224b'),I,9)
 box(54,335,501,641,76,horiz(51,548,'#595197','#323360','#262040'),I,6)
 box(81,363,443,217,48,vert(381,578,'#e2475b','#971845'),D,4)
 for(let j=0;j<11;j++)stroke(114+37*j,555,114+37*j,907,'#16123881',5)
 lamp(653,144,.95)
 haze(-130,-123,991,1363)
}
function benDesk(){
 for(let j=0;j<6;j++)wood(-160,j*97,1117,98,1)
 layer(549,74,.12)
 for(let i=2;i>=0;i--){
 let p=box(-166,33*i,347,55,4,'#ffc973',D,4)
 wear(p,-179,-5,362,97)
 stroke(-166,33*i+13,178,33*i+13,'#a73929',6)
 label('P I Z Z A',0,33*i+36,26,'#ba242f','DejaVu Serif')
 }
 end()
 shade(149,218,173,36)
 layer(144,162,-.21)
 velvet('M-145 -63Q-109 -125 -33 -76H42Q124 -114 145 27Q159 109 100 72L47 19L-36 23L-89 72Q-146 107 -145 -63Z',-147,-101,301,193,vert(-103,84,'#866699','#30213e','#261c33'),6)
 line('M-111 -29H-49M-80 -57V0',I,19)
 for(let i=0;i<4;i++)oval(81+cos(i*1.57)*26,-24+sin(i*1.57)*23,10,10,['#ef344d','#0cc496','#ffdf5f','#77bdff'][i],0,I,3)
 end()
 fleck(21,17,678,273,179,['#ffd187','#57212a','#d0491f'],2.9)
 for(let x of [16,658]){
 let y=x===16?103:238;layer(x,y,x===16?-.12:.05)
 box(-42,-191,84,193,12,horiz(-43,44,'#2e1535','#ad2463','#ee7477','#821c4a','#30162f'),I,4)
 for(let a of [-191,-1])oval(0,a,40,9,horiz(-40,40,'#736989','#ffecbd','#655b73'),0,D,2)
 oval(11,-191,15,6,D)
 path('M-14 -158L-33 -87H-5L-17 -27L32 -112H7L24 -158Z',Y)
 end()
 }
}
function conservatory(){
 seed(238)
 wash(-150,-150,1090,1580,vert(-100,796,'#71b1d4','#fff1ba','#ffd586','#b94332'))
 for(let j=0;j<30;j++)daub(r(-140,871),r(32,446),122,56,'#fffcde81')
 for(let x=-116;x<908;x+=68){
 let y=r(306,505)
 daub(x,y,135,r(160,246),pick(['#3e9584','#5c9079','#74a857']))
 fleck(x-96,y-192,x+114,y+110,626,['#ffee80a1','#2b8689','#9ccc67','#5a9a3d'],9,.87)
 }
 for(let j=-3;j<=3;j++){
 let x=344+j*131
 stroke(x,14,x,812,'#0d4b50',18);stroke(x-6,6,x-6,895,'#d0cb80',3)
 rope(x,287,x+128,287,-256,'#136064',17);rope(x,289,x+128,289,-245,'#ffe9a2',4)
 }
 for(let y of [52,328,627]){wood(-137,y,1061,39,3);stroke(-118,y,893,y,Y,4)}
 for(let i=0;i<7;i++)wood(-146,653+96*i,1098,100,i%2?2:0)
 floorboards(915,['#c77c55','#e4a978','#ed9460','#985044'])
 for(let x of [-40,750])pot(x,958,1.41)
 for(let j=0;j<8;j++)foliage(112*j-47,67,.52,true)
 // hanging plants in knotted slings
 for(let x of [53,661]){
 for(let i of [-1,1])stroke(x,-60,x+i*59,210,Y,4)
 box(x-59,176,119,84,18,horiz(x-59,x+59,...brass),D,3)
 foliage(x,185,.59,true)
 for(let j=0;j<5;j++)for(let h=0;h<14;h++){
 let a=x-46+j*21+sin(h+j)*9
 oval(a,208+13*h-j*8,9,19,pick(['#369656','#81b645','#31774b']),sin(j+h))
 }
 }
 for(let x of [165,370,544]){let y=188+sin(x)*69;rope(x-87,y-73,x+91,y-80,105,D,2)
 for(let j=0;j<6;j++){
 let X=x-74+j*29,Y=y-17-5*(j-2.5)**2
 oval(X,Y,11,15,F,0,'#cf8e45',2)
 wash(X-65,Y-65,130,130,rad(X,Y,64,'#ffe982bb','#ff932200'))
 }}
 haze(-119,-121,980,1406)
 wash(-90,-126,924,1300,rad(235,252,460,'#fff87b47','#ffd47300'))
}
function loveseat(){
 box(-104,27,947,444,101,vert(26,483,'#ffaf66','#db4b38','#8e253a','#4e193c'),D,6)
 for(let i=0;i<4;i++){
 let p=box(-151+i*267,0,265,263,60,vert(0,243,'#ffc477','#ea563d','#ae3235'),D,4)
 wear(p,-155+i*267,-2,272,258)
 box(-137+i*267,14,237,231,56,null,'#ffcc868c',4)
 }
}
function receipt(){
 let a=curve(44.1,44.54),y=-400+994*a-29*pulse(44.56,.32)
 layer(358,y,.016*sin(35*t),.96)
 let p=box(-316,-240,632,471,23,vert(-241,257,'#ffecd1','#fff9e7','#fbd599'),I,8)
 wear(p,-314,-240,639,479)
 for(let j of [-214,201])for(let i=0;i<31;i++)oval(-287+i*19,j,5,5,'#c08863')
 heart(0,-149,1.68,'#ce213a',true)
 label('BREAKUP SERVICE',0,-79,42,D,'DejaVu Serif')
 label('52,584 HOURS   ×   $20',0,-19,34,D)
 stroke(-250,24,250,24,'#932533',3)
 label('$1,051,680',0,101,83,'#b91f31','DejaVu Sans',I,2)
 end()
}
function family(){
 let ben=(t<24.24||t>=26.09&&t<26.95||t>=29.23&&t<30.59||t>=31.83&&t<33.21||t>=38.56&&t<40.39||t>=44.1)
 if(ben){
 let shock=curve(29.34,29.59),worry=curve(38.56,38.89),drop=curve(29.52,29.96)
 let z=t<24.24?1.06+.12*curve(23.4,24.23):t<26.95?1.38+.11*curve(26.1,26.93):t<30.59?1.09+.32*shock:t<33.21?1.55:t<44?1.27+.77*curve(38.85,40.1):1.04
 cam(334,573+48*(1-worry),z,.05*pulse(29.34,.32))
 bg('gaming',records)
 let jump=pulse(29.34,.45)
 actor('ben',341,520,1.68,{decor:()=>{
 for(let j=0;j<37;j++){
 let a=sin(j*23.11)*1.14,x=sin(a)*81,y=23+cos(a)*(60+10*cos(j*1.71))
 stroke(x,y,x-2.1,y+5,'#8e392794',1.65)
 }
 },call:-1,g:.43-.85*range(23,24.25)-.4*shock,d:.24*worry+.73*range(23.4,24),b:-.28*shock+.18*range(26.1,27),lift:-10*jump-5*worry,tilt:.1-.216*range(26.11,26.94)+.11*jump-.15*worry,bob:-37*jump+4*sin(3*t),ask:-6,s:-.19-.51*shock,o:.75+.47*shock,bl:[23.56,26.3,29.25,32.04,38.69,39.63],R:t>=29.52?[107+17*drop,141+19*drop,'offer',-.26]:[107,141+10*sin((t-29.52)*5),'wrap',.86+.11*sin((t-29.52)*4)],right:t<29.52?pizza:null})
 if(t>=29.52&&t<30.11){layer(341,520+4*sin(29.52*3)-37*pulse(29.34,.45,29.52),0,1.68);loosePizza();end()}
 if(t>29.91&&t<30.51){
 let q=t-29.91
 for(let i=0;i<16;i++){
 let x=611+q*(i-8)*47,y=882+q*(1240*q-260-327*abs(cos(11*i)))
 oval(x,y,4,9,i%2?'#ec9a3b':'#dc3b22',i*.56)
 }}
 if(t>38.6){
 for(let i=0;i<4;i++){
 let u=((t-38.6)*1.4+i*.31)%1;layer(463+21*i,483+145*u*u,.13,1.1);alpha(1-u**3)
 path('M0 -16Q19 8 0 13Q-16 9 0 -16','#adedff',D,2);oval(2,2,3,5,F);end()
 }}
 layer(0,873);snap('desk',-165,-137,1120,800,benDesk);end()
 end()
 if(t>=44.1)receipt()
 return
 }
 let kid=t>=40.39,wife=t>=34&&t<37.5
 let focus=range(35.92,37.5,.13),smug=curve(42,43.8)
 let x=kid?375-20*smug:wife?346+170*focus:365
 let y=kid?621:wife?609-60*focus:576
 let z=kid?1.06+.11*smug:wife?1+.71*focus:t<26?1.19+.11*curve(24.24,26.1):t<29.23?1.09+.17*curve(27,29):t<31.83?1.26+.067*curve(30.59,31.66):t<37.5?1.28:1.29
 cam(x,y,z)
 bg('sunroom',conservatory);dust()
 let q=wife||kid?201:354,H=wife||kid?1.22:1.57
 let turn=range(34.05,37.48,.36)
 let elbow=kid?curve(41.22,41.95):0
 let call=kid?0:-1
 let phone=kid?[-109-7*(1-elbow),42+99*elbow,'wrap',-.15]:null
 let lift=range(24.48,25.95,.35)+range(27.32,28.71,.34)+range(30.64,31.65)
 actor('max',q,524,H,{call,g:.33+.61*turn+.46*Number(kid),d:kid?.72:.1-.3*lift,s:.46+.39*smug,b:-.15*turn,tilt:.06+.062*turn-.19*lift+.07*smug,o:.79-.18*smug,ask:-7,bl:[25.13,27.35,28.69,30.91,33.64,34.92,36.18,37.61,41.56,43.12],L:phone||undefined,left:kid?()=>mobile('max',-1):null,R:kid?[108+75*elbow,187-181*elbow,'offer',.16]:wife?[78,209,'fist']:[107,99-24*lift,'pinch',0],right:!kid&&!wife?stopwatch:null})
 if(wife){
 actor('em',528,504,1.24,{g:-.96,d:.23*(1-focus),o:.89-.45*focus,b:.23*focus,lift:-3,bl:[35.4,36.04,37.2],s:-.51,ask:-13*focus,tilt:-.17*focus,L:[-78,188-51*focus,'offer'],left:()=>{line('M-5 -11L-4 20','#ac4e13',6);line('M-5 -11L-4 20',Y,3);oval(-5,-11,5,5,'#9afaff',0,I,1.6)},R:[98,188,'wrap',.21],right:roses})
 }
 if(kid)actor('kid',492,695,.89,{g:-.87,d:-.71,tilt:-.17+.098*smug,s:.28+.57*smug,o:1.17-.46*smug,bl:[41.69,43.36],L:[-112,137,'point',.78],R:[91,165],grin:smug>.85})
 if(kid&&elbow>.65){layer(201+1.22*(108+75*elbow),524+1.22*(187-181*elbow));palm('max',1,0,0,'offer',.16);end()}
 layer(0,wife?806:kid?839:899);snap('sofa',-163,-17,1098,629,loveseat);end()
 end()
}

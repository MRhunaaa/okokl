function joint(a,b,k,w=10){
 let p=new Path2D();p.moveTo(...a);p.quadraticCurveTo(k[0],k[1],...b)
 line(p,ink,w);line(p,'#292531',w*.38)
}
function glove(x,y,a=0,open=false){
 layer(x,y,a)
 path('M-13 6Q-23 0 -14 -10L-8 -14Q0 -20 11 -13Q18 -8 15 2L9 11Q0 17 -13 6Z',horiz(-17,14,'#17131a','#373241','#100f1b'),ink,3)
 line('M-8 -8Q-2 -1 -8 5M2 -11Q5 -7 1 4',ink,2)
 if(open)path('M-7 -10Q-10 -35 -3 -36Q5 -39 3 -12Z','#211d29',ink,4)
 end()
}
function limb(start,to,side,up=false,bend=1){
 let [x,y]=start,[u,v]=to
 let k=[mix(x,u,.52)+side*min(52,abs(v-y)*.53)*bend,mix(y,v,.5)+(up?58:-32)*bend]
 joint(start,to,k);glove(u,v,side*.24,up)
}
function shoe(x,y,angle){
 layer(x,y,angle)
 path('M-16 -46Q0 -53 15 -46L18 -12Q28 12 9 14L-12 14Q-26 8 -18 -11Z',horiz(-18,18,'#1d161d','#75513b','#362329'),ink,5)
 path('M-17 -4Q-5 -14 16 -4L20 10Q2 20 -19 9Z','#2c2025',ink,3)
 line('M-8 -37L8 -30 -8 -22 7 -16M8 -37L-7 -30 8 -22 -6 -16','#b38a62',2)
 end()
}
function badge(x,y,s=1){
 layer(x,y,.1,s)
 path('M-14 -9H15V10H-14Z','#ecd4c1','#392826',1.7)
 for(let j=-8;j<10;j+=3)stroke(-13,j,14,j,'#963b32',1.6)
 path('M-13 -8H-2V1H-13Z','#3e4058')
 for(let i=-12;i<-3;i+=3)for(let j=-7;j<0;j+=3)oval(i,j,.63,.63,'#ffedd6')
 end()
}
function eyesOf(mode,opts={}){
 for(let side of [-1,1]){
 let i=side<0?0:1,style=opts.lids?.[i]||mode
 layer(side*28,7,0,side,1)
 if(style==='wide'){
 oval(-3,1,24,25,'#fffdfa',0,ink,3.7)
 oval(-4+side*(opts.gaze?.[i]||0),2,5.5,6,ink)
 }else if(style==='arc'||(style==='wink'&&side<0))line('M-20 5Q0 -18 21 5',ink,5.5)
 else if(style==='shut')line('M-14 1L13 1',ink,4.4)
 else{
 let sl=style==='mad'?-6:style==='low'?3:0
 path('M-13 -2Q-12 16 0 15Q11 14 12 -3Z',ink)
 stroke(-20,-3-sl,19,-3+sl,ink,5.5)
 }
 if(style!=='wide'&&style!=='arc'){
 layer(0,-22+(opts.brows?.[i]||0),style==='mad'?-.3:.075)
 path('M-20 3Q-26 -6 3 -7Q24 -6 21 1Q21 5 14 3Q-1 1 -20 3Z',opts.boss?'#351f1e':'#75471f')
 end()}
 end()
 }}
function lips(type,x=0,y=44,w=1){
 layer(x,y,0,w,1)
 if(type==='line'||type==='smile'){line(type==='smile'?'M-20 0Q-2 19 20 0':'M-12 2L13 2',ink,4.3);end();return}
 let shape=type==='teeth'?'M-25 -3Q0 0 25 -3Q21 22 0 21Q-21 21 -25 -3Z':type==='o'?'M-8 3C-8 -7 9 -7 9 4Q7 11 0 10Q-7 10 -8 3Z':type==='grid'?'M-22 7C-21 -11 22 -10 22 6C23 21 -20 23 -22 7Z':'M-15 -3Q-1 -1 16 -5Q18 20 0 21Q-14 20 -15 -3Z'
 let q=path(shape,'#431027',ink,4);clip(q)
 if(type==='teeth'||type==='grid'||type==='snarl'){
 path('M-20 -9H-3V10H-20ZM4 -9H19V10H4Z','#fffdfa',ink,1.7)
 if(type==='grid'||type==='snarl'){path('M-14 -10H14V20H-14Z','#fff');line('M-20 4H19M-6 -8V20M5 -8V20',ink,2.5)}
 }
 if(type!=='grid')oval(2,19,12,6,'#d22b41')
 line(q,ink,3.5);end();end()
}
function head(p){
 layer(0,0,p.a,p.headWidth,1)
 layer(-610,-705);hairTufts();end()
 path('M-84 -53C-125 22 -64 89 0 88C69 88 119 15 81 -56Q8 -113 -84 -53Z',rad(21,15,126,'#fffefa','#fffdfd','#e1d6ea','#9785a9'),ink,9)
 layer(0,-4,p.hair||0)
 path('M-83 -64Q-70 -32 -60 -37L-53 -49Q-44 -28 -27 -28Q-31 -41 -23 -50Q-8 -29 4 -33L7 -51Q28 -37 38 -43L33 -68Z',vert(-63,-27,'#d97c0c','#ffcb32','#ffeb90'),ink,5);end()
 for(let side of [-1,1])for(let [u,v] of [[-7,0],[0,5],[4,-2],[10,2]])daub(side*(49+u),35+v,2.4,2.8,'#cd7e6a')
 eyesOf(p.eyes,p);lips(p.mouth)
 layer(-610,-705);pivot(608,643,p.hat||0);helmet();end();end();end()
}
function soldier(p,f,shot){
 layer(p.x,p.y,0,p.s)
 seed(65)
 let dx=(p.hip[0]-p.x)/p.s,dy=(p.hip[1]-p.y)/p.s
 for(let i=0;i<2;i++){
 let [x,y]=p.feet[i],side=i*2-1
 shade(x,y+9,47,13,'#401a1499')
 joint([dx+side*33,dy+17],[x,y-35],[mix(dx,x,.57)+side*23,dy+88],11)
 shoe(x,y,side*.09)
 }
 layer(0,0,p.lean,1,shot===5?1.12:1)
 path('M-19 44L-23 106 26 111 13 45Z','#ca9a64',ink,6)
 layer(-610,-705);tunic({arm:0});badge(589,834,.85);end()
 end()
 for(let i=0;i<2;i++){
 let side=i*2-1,pt=p.hands[i]
 let base=[side*53*cos(p.lean)-sin(p.lean)*94,94*cos(p.lean)+side*53*sin(p.lean)]
 limb(base,pt,side,pt[1]<0&&f<169)
 layer(...base,Math.atan2(pt[1]-base[1],pt[0]-base[0])-pi/2)
 path('M-20 -10Q-1 -20 18 -9L15 26Q-2 30 -18 23Z',cloth(-20,19),ink,4.7)
 line('M-16 18L15 20','#99613d',2.8);end()
 }
 head(p)
 if(shot===4&&f>=173)glove(...p.hands[0])
 end()
}
function sergeant(b,f){
 let {x,y,a,s,red,mood}=b
 layer(x,y,0,s)
 let wool=horiz(-116,116,'#443638','#746036','#988049','#b29b59','#705539')
 let d=path('M-66 61C-101 74 -121 140 -119 270L115 272Q117 102 67 56Z',wool,ink,8)
 weather(d,-110,60,110,255,223)
 path('M-48 61L-20 160 21 62ZM-83 136L-26 146 -36 200 -90 186ZM43 136L97 126 99 177 50 187Z','#857146','#422f23',3)
 line('M-85 140L-59 159 -29 146M45 136L72 151 96 128M-13 98L-9 256','#443525',3)
 for(let i=0;i<3;i++){stud(0,128+44*i,4);line('M-119 '+(125+i*14)+'l15 -9 12 16','#e1ad52',4)}
 badge(68,107,1.1);line('M-66 65Q-46 159 0 211Q25 171 51 71','#231c21',3)
 path('M-14 199L6 195 12 216 -8 218Z','#c0bdb5',ink,2)
 let [lx,ly,rx,ry]=key(f,[[215,-141,175,99,205],[228,-135,177,160,107],[235,-134,172,133,130],[240,9,17,130,126],[251,10,28,133,137],[257,-100,141,151,99],[261,-87,152,172,118],[266,-109,168,231,-69],[294,-101,166,240,-82],[299,-63,175,193,-133],[304,21,-76,61,-86],[310,14,-86,59,-102],[314,12,5,53,25],[317,95,175,180,192],[342,98,170,185,187],[352,-132,202,175,172],[361,-135,183,126,163],[437,-133,190,138,170]])
 limb([-86,91],[lx,ly],-1,false);limb([82,95],[rx,ry],1,ry<0)
 layer(0,0,a)
 for(let i of [-1,1])oval(89*i,11,17,31,'#e9ccd3',0,ink,6)
 let hue='rgb(255,'+floor(250-red*127)+','+floor(251-red*138)+')'
 path('M-91 -37Q-97 80 -1 84Q95 82 90 -39Z',vert(-40,89,'#9f8295',hue,hue,'#cca3a7'),ink,9)
 layer(0,-7);eyesOf(mood,{boss:true,gaze:[4,4]});end()
 let mouth=take(f,[[215,'line'],[218,'o'],[232,'line'],[250,'open'],[256,'o'],[260,'snarl'],[266,'open'],[271,'teeth'],[277,'o'],[285,'open'],[290,'snarl'],[297,'o'],[303,'snarl'],[309,'open'],[315,'snarl'],[320,'o'],[325,'snarl'],[331,'o'],[337,'line'],[427,'open']])[1]
 lips(mouth,0,52,1.25)
 let mustache=path('M0 16C23 12 42 23 66 50Q40 60 0 41Q-40 59 -65 48Q-43 17 0 16Z',horiz(-68,67,'#342628',f>=316?'#d3b996':'#654e43',f>=316?'#ebd4ad':'#412e29'),ink,4.5)
 clip(mustache);for(let i=-65;i<68;i+=7)stroke(i,17,i+Math.sign(i)*9,57,'#28172291',1.8);end()
 layer(0,-27,0,.99,1)
 let brim=path('M-159 -58C-158 -105 138 -109 161 -55C183 18 -159 17 -159 -58Z',horiz(-153,158,'#514035','#957450','#514333','#987759'),ink,9)
 weather(brim,-151,-79,155,-4,150)
 let crown=path('M-99 -49Q-84 -153 0 -159Q82 -156 99 -51Q14 -11 -99 -49Z',rad(21,-137,130,'#ae9061','#806039','#422e26'),ink,7)
 weather(crown,-99,-154,100,-33,152)
 line('M-78 -95Q-53 -150 -11 -150','#dcc08d88',3)
 line('M-61 -69L-49 -67M25 -105L32 -100M-66 -76L-64 -71','#f9d89299',2)
 for(let i of [-1,1])path('M'+(i*26)+' -131q'+(i*32)+' 15 '+(i*21)+' 52Z','#382020','#d6af74',1.8)
 line('M-95 -53Q-5 -21 95 -53','#162033',9);line('M-95 -55Q-5 -23 95 -55','#8ca2b7',2)
 stud(58,-39,6);stud(69,-41,5);end()
 end()
 if(f>=314&&f<346)limb([-86,91],[lx,ly],-1)
 if(f>=237&&f<254||f>=301&&f<315)limb([-86,91],[lx,ly],-1)
 if(f>=301&&f<315)limb([82,95],[rx,ry],1)
 end()
}

const surfaces=new Map()
function surface(name,w,h,draw){
 if(!surfaces.has(name)){
 let a=sheet(w,h,S),old=c,oldSeed=state;c=a.getContext('2d');init();seed(792);draw();c=old;state=oldSeed;surfaces.set(name,a)
 }
 return surfaces.get(name)
}
function plate(name,w,h,draw){c.drawImage(surface(name,w,h,draw),0,0,w,h)}
function wood(x,y,w,h,angle=0){
 layer(x,y,angle)
 let d=poly([[-w/2+1,-h/2],[w*.43,-h*.52],[w*.5,-h*.39],[w*.485,h/2],[-w*.5,h/2],[-w*.47,.2*h]],vert(-h/2,h/2,'#573326','#aa7449','#74452a','#88502f','#52301d'),'#51281d',1.6)
 clip(d)
 for(let j=0;j<h*1.6;j++){
 let u=r(-w*.6,w*.5),v=r(-h/2,h/2)
 rope(u,v,u+r(.1,.7)*w,v+r(-1,1),r(-3,3),pick(['#ffe8ae51','#431c1570','#28131360']),r(.45,1.6))
 }
 end()
 for(let i of [-1,1])stud(w*.38*i,0,min(3,h*.075))
 end()
}
function sign(x,y,s,label,angle=0){
 layer(x,y,angle,s)
 let ten=label==='10',wide=ten?114:245
 wood(0,49,147,14,pi/2-.09)
 wood(0,-24,wide,52);wood(0,26,wide,51)
 if(lettering){
 c.font='900 '+(ten?84:34)+'px DejaVu Sans';c.textAlign='center'
 c.fillStyle='#fff5d9';c.fillText(label,ten?0:-20,ten?32:12,wide-(ten?16:61))
 }
 if(!ten)pin(91,41,.56,0)
 end()
}
function bag(x,y,s,angle=0){
 layer(x,y,angle,s)
 shade(-4,11,45,14,'#20101ac7')
 let d=path('M-39 -12Q-3 -20 34 -12Q46 -11 39 4L41 11Q6 18 -39 12Q-48 3 -39 -12Z',vert(-15,16,'#f1cf91','#b78c59','#8c603e','#432918'),'#54362a',1.25)
 weather(d,-39,-14,39,14,63);line('M-38 7Q-12 14 38 7','#53301c',1.3);end()
}
function box(x,y,s){
 layer(x,y,-.08,s)
 shade(0,54,74,29)
 for(let i=-2;i<=2;i++)wood(0,i*21,108,22)
 for(let d of [-1,1])wood(d*43,0,116,13,1.57)
 wood(0,0,120,16,.73);end()
}
function extra(x,y,s,rot=0){
 layer(x,y,rot,s)
 joint([-24,220],[-39,413],[-50,330]);joint([24,220],[34,415],[45,320])
 shoe(-39,413,0);shoe(34,415,0)
 layer(-610,-705);tunic({arm:0});end()
 path('M-94 -48C-112 119 99 133 89 -46Z',rad(24,19,134,'white','#eadfee','#907b95'),ink,8)
 eyesOf('low');lips('line')
 layer(-610,-705);helmet();end()
 line('M50 81L-55 215','#392a21',19);line('M50 81L-55 215','#977249',9)
 limb([-55,97],[-47,232],-1);limb([52,103],[2,143],1)
 end()
}
function tower(){
 layer(220,125)
 for(let i of [-1,1]){
 wood(i*143,-5,262,21,pi/2)
 wood(i*118,-55,132,14,i*.89)
 }
 wood(0,-69,351,27)
 for(let i=-3;i<4;i++)bag(i*49,-95,.67)
 for(let i of [-1,1]){
 let x=i*34+42
 clip("M-200 -82H200V92H-200Z");extra(x,14,.32);end()
 path('M'+(x-34)+' 9q3 -50 53 -38q16 6 17 39Z',horiz(x-34,x+33,'#292738','#757664','#47463f'),ink,2)
 }
 for(let j=0;j<6;j++)for(let i=-3;i<=3;i++)if(j<2||abs(i)>1)bag(i*45+j%2*11,109-j*14,.58,r(-.07,.07))
 end()
}
function groundCover(w,h){
 for(let j=0;j<27000;j++){
 let x=r(-8,w+8),y=r(0,h),t=r(1,7),light=noise(x/109,y/76)
 daub(x,y,t,t*r(.24,.8),pick(light>0?['#ffdc968f','#ffb45986','#ba704785','#47261e80']:['#2c19179c','#78482ea8','#efac658d','#f2dfad7d']),r(-.48,.48))
 }
}
function wide(){
 c.fillStyle=vert(0,1300,'#63442d','#826243','#864629','#a97143','#654027');c.fillRect(0,0,820,1350)
 groundCover(800,1340)
 for(let i=0;i<520;i++){
 let x=r(0,780),y=r(0,1250)
 if((x>452&&y<580)||(x<139&&y>701)||(y>435&&y<653)){
 tuft(x,y,r(.18,.64),13)
 if(r()<.38)blossom(x,y,r(.25,.75),r()<.41,false)
 }}
 // Raised sections of the same trench system viewed from the south.
 wideDetails()
 for(let i=0;i<17;i++){
 bag(360+i*9,i*14,.49,1.22);bag(51+i*22,225,.43)
 bag(477+i*7,250+i*18,.51,1.31);bag(i*29,492,.51)
 wood(210,279+i*12,41,10,.08)
 }
 for(let j=0;j<3;j++)extra(342+j*18,52+j*44,.19,-.11)
 for(let j=0;j<4;j++)box(108+j%2*38,366+floor(j/2)*45,.38)
 extra(269,327,.34,.04)
 shade(494,522,51,18)
 layer(503,455,0,.39);layer(-610,-705);tunic({arm:.15});end();end()
 lookoutAt(503,462,.62,0)
 for(let j=0;j<3;j++)wood(486,556+j*13,82,12,-.14)
 for(let j=0;j<32;j++)tuft(r(514,636),r(542,571),.53,14)
 wood(228,133,154,9,1.57);wood(291,140,172,9,1.57)
 layer(239,82,.18);board();end()
 sign(321,536,.61,'PIN ALLEY',.06);sign(657,655,.45,'10',.14)
 layer(407,331,0,.42,.53);rubble();end()
 layer(356,498,0,.45);castle();end()
 for(let i=0;i<4;i++)wood(716+i*4,1049+i*24,113,20,-.07)
 for(let i=0;i<56;i++)tuft(r(135,414),r(570,625),r(.4,.84))
 for(let i=0;i<41;i++)blossom(r(41,176),r(818,1093),r(.3,.87),i%5===0,true)
 for(let i=0;i<140;i++)tuft(r(514,754),r(0,359),r(.26,.85),11)
 for(let i=0;i<3;i++)box(496,1121+i*49,.75)
 box(390,1034,.74)
 wood(241,1067,222,29,-1.15);wood(282,1079,227,27,-1.17)
 wood(316,912,148,10,.35)
 for(let i=0;i<320;i++)stone(r(210,474),r(795,997),r(1,6),r(1,5),pick(['honey','salt','loam']))
 for(let i=0;i<3;i++)pin(281+i*25,900+i*13,.27,0)
 layer(143,533,0,.42);lantern();end()
}
function board(){
 path('M-79 -25L79 -24 80 26 -78 28Z','#f4e5c7','#694934',6)
 c.fillStyle='#3d2822';c.textAlign='center';c.font='bold 24px DejaVu Serif'
 if(lettering)c.fillText('BROADWAY',0,8,148)
}
function lookoutAt(x,y,s,f){
 layer(x,y,0,s);c.translate(-150,-394)
 lookout(0,{lift:0,tilt:f>=18&&f<28?.12:0,gaze:0,eyes:f>=18&&f<24?.18:1})
 if(f>=118&&f<128)lips('o',152,416,.81)
 if(f>=130&&f<154)limb([105,438],[69,361],-1)
 end()
}
function setBase(){
 c=paint.getContext('2d');init()
 horizon();earth();earthDetail();meadow();finish()
}
function section(x,y,w,h,X,Y,width,height){c.drawImage(art,x*S,y*S,w*S,h*S,X,Y,width,height)}
function rear(j){
 if(j===2){wide();return}
 if(j===1){
 section(0,0,892,1280,-31,-9,799,1298)
 for(let k=0;k<6;k++)bag(k*52,409+k%2*19,.9)
 sign(601,492,1,'10',-.04);return
 }
 if(j===4){
 section(0,10,892,555,-64,-71,903,924)
 section(0,574,892,690,-35,813,862,567)
 fortGround()
 for(let k=0;k<25;k++)bag(k*32,220,.48)
 tower()
 for(let i=0;i<3;i++){let x=[29,423,699][i];for(let k=0;k<90;k++)twig(x+r(-39,43),422,x+r(-8,9),r(297,324),r(1,5),r(-8,7),pick(['#a16a22','#ffcf70','#da9c39']))}
 sign(132,615,1.12,'10',-.08)
 for(let i=0;i<7;i++){wood(i*135,736,148,13,1.6);rope(i*135,702,(i+1)*135,702,21,'#f1d4a1',4)}
 for(let i=0;i<96;i++)tuft(r(0,756),r(793,839),r(.5,1.75))
 return
 }
 if(j===3){
 section(0,0,892,570,0,-135,1160,616)
 section(380,0,504,295,0,-29,1180,315)
 for(let i=0;i<7;i++)bag(i*123,277,1.48)
 section(0,567,892,713,0,477,1140,859)
 // Recesses in the lane and the exposed face of the front bank
 for(let i=0;i<1300;i++){
 let x=r(270,776),y=r(841,1318)
 if(x>.29*(y-840)+277&&x<639+.23*(y-840))daub(x,y,r(4,20),r(2,11),pick(['#ffdb96','#edb56c','#fff0be','#e2ae76','#ffefc7']))
 }
 for(let i=0;i<64;i++)stone(r(386,687),r(931,1280),r(2,13),r(2,7),pick(['loam','gold','shale','dust']))
 lane()
 wood(286,286,137,12,1.57);wood(443,303,140,12,1.57)
 layer(337,226);board();end()
 clip("M0 0H400V332H0Z");extra(157,211,.43,.04);end()
 sign(111,326,1,'PIN ALLEY',-.04)
 for(let i=0;i<9;i++)bag(267+i*83,381,1.15)
 return
 }
 section(0,81,892,1199,-63,-155,1077,1498)
 section(0,699,892,573,0,558,1080,798)
 section(16,63,816,201,0,-34,932,168)
 for(let i=0;i<275;i++){let x=r(0,800);daub(x,134+noise(x*.014)*6,r(3,11),r(3,9),pick(['#99774c','#bb9049','#f3cb6e']))}
 for(let i=0;i<72;i++)tuft(r(0,831),r(362,403),r(.27,.91))
 for(let i=0;i<73;i++)stone(r(650,760),r(838,1072),r(3,11),r(2,7),pick(['pearl','salt','loam','dust']))
 propDraw({type:'spade',x:758,y:504,rot:.078})
 for(let i=0;i<9;i++)bag(46+i*56,236+i%2*22,.93)
 sign(42,277,1.05,'PIN ALLEY',0)
}
function mound(j){
 if(j===2||j===4)return
 if(j===1){layer(-34,-4,0,.877,.958);cord();rubble();castle();barriers();end()}
 if(j===3){layer(316,-102,0,1.07,1.05);cord();rubble();end()}
 if(j===5){layer(154,-145,0,1.18,.99);cord();rubble();end()}
}
function foreground(j){
 if(j===2)return
 if(j===1){
 layer(-49,0,0,.898,1);looseStones();lantern();margins();end();tuft(507,1099,2.18,70)
 ball(42,961,40);pin(36,1022,1.04,-.023);pin(109,1048,1.04,.02)
 }else if(j===3){
 let ledge=new Path2D('M0 865L257 840Q320 874 319 1056L365 1334H0Z')
 clip(ledge);section(33,849,415,421,-8,828,378,521);end()
 for(let i=0;i<46;i++)stone(r(119,298),r(847,1058),r(2,11),r(2,10),pick(['salt','loam','gold']))
 layer(8,-30);castle();end()
 }else if(j===4){
 section(15,966,363,312,-20,1007,856,443)
 for(let i=0;i<110;i++)stone(r(0,720),r(1007,1027),r(2,9),r(2,7),pick(['dust','gold','loam','salt']))
 for(let x of [32,122,210]){layer(x-117,238,0,.91);castle();end()}
 wood(335,1200,876,36);wood(340,1254,876,48)
 ball(683,1148,53)
 for(let i=0;i<19;i++)tuft(r(124,673),r(1106,1261),r(1,1.92))
 }else{
 let lip=path('M-80 685Q160 663 351 730C457 789 448 1094 701 1283L815 1360H-80Z','#905429')
 clip(lip);section(13,845,462,435,-12,665,667,683)
 layer(46,-147,0,1.24,1.08);looseStones();end()
 end()
 dirtLip()
 for(let x=4;x<190;x+=25)tuft(x,688,.65)
 ball(277,826,44);pin(282,877,.98,.02);pin(363,895,.94,-.03)
 stump();wood(241,1127,358,16,.39);wood(233,1145,353,12,.4)
 layer(39,-10,0,1.02);lantern();end()
 }
}
function ball(x,y,a){
 shade(x-13,y+a,a*1.55,a*.43)
 oval(x,y,a,a,rad(x+.4*a,y-.6*a,a*1.54,'#e4b384','#9a4925','#411c1a','#190e17'))
 for(let [u,v] of [[.11,-.62],[-.23,-.51],[-.12,-.23]])oval(x+u*a,y+v*a,a*.091,a*.055,'#291511')
}
function stump(){
 shade(73,1023,142,54)
 let p=path('M-35 821L189 824Q181 950 230 1004Q71 1072 -63 1034Z',horiz(-30,215,'#342022','#87512c','#ab6d3b','#543023'))
 clip(p);for(let i=0;i<130;i++){let x=r(-32,211),y=r(821,1032);stroke(x,y,x+r(-3,9),y+r(2,110),pick(['#27191a80','#febd6c66']),r(.8,3))}end()
 oval(78,829,112,36,'#bf884d',0,'#5a351c',4)
 for(let i=1;i<9;i++)oval(72,830,i*12,i*3.7,null,.02,'#87532788',1.5)
 layer(90,821,0,.92,1.17)
 path('M-10 0Q-30 -18 -15 -52Q-6 -80 -11 -115Q-4 -134 10 -119Q7 -77 19 -45Q30 -14 11 0Z',horiz(-24,26,'#764425','#dfa357','#ffce75','#804626'),'#734528',2);end()
}

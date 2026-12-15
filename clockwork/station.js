function office(){
 wash(-132,-132,986,1552,vert(-90,947,'#163643','#438c94','#f8bf73','#b14c30'))
 for(let x=-131;x<951;x+=90)for(let y=-134;y<849;y+=90){
 layer(x,y,0,.9);let d=box(0,0,99,99,4,vert(0,104,pick(['#0a6576','#197888','#056878']),'#06435b'),'#dfc492',2)
 path('M50 5Q51 46 94 50Q52 51 50 95Q49 51 5 50Q48 48 50 5Z','#59bead6a','#a2efd554',2);end()
 }
 let arch=path('M2 900V414C2 -52 718 -52 718 414V900Z',vert(70,582,'#2e64a5','#70cdf3','#ffedb0','#d17e45'),'#662e26',33)
 clip(arch)
 for(let j=0;j<26;j++)daub(r(-100,837),r(10,445),121,44,'#fff2dc66')
 for(let x=-131;x<842;x+=87){
 let h=r(135,346)
 box(x,691-h,96,h,1,horiz(x,x+90,'#77445c','#e07143','#ffae69','#9c5264'))
 for(let i=0;i<3;i++)for(let y=714-h;y<703;y+=41){
 let X=x+10+i*26;box(X,y,15,28,4,pick(['#213f59','#ffdf73','#386883']),'#fdd2a2',2);stroke(X,y+13,X+15,y+13,'#9a6b63',2)}
 }
 for(let i=-7;i<=7;i++)stroke(355,711,356+i*147,0,'#653032',11)
 for(let j of [320,531,756])stroke(-24,j,776,j,'#723832',17)
 end();line(arch,'#f3af53',12);line(arch,'#ffe7ac',3)
 for(let i of [15,705])fluted(i,182,104,699)
 for(let i of [94,627])lamp(i,389,.82)
 for(let j=0;j<5;j++)wood(-144,734+j*103,1088,104,j%2)
 floorboards(882,['#b9654c','#d8824f','#e6aa70','#a75347'])
 for(let x of [7,733])pot(x,932,.81)
 box(73,84,574,206,48,horiz(75,646,...brass),D,8)
 box(90,99,540,173,39,vert(102,267,'#541023','#c41c41','#7c1933'),D,5)
 box(102,111,516,149,33,null,Y,2)
 for(let x=146;x<605;x+=42)for(let y of [119,252])oval(x,y,5,5,F,0,'#db782e',2)
 label('BREAKUPS',360,178,76,Y,'DejaVu Serif','#4b162a',7)
 label('W H I L E   Y O U   W A I T',360,228,19,F)
 heart(360,73,1.91,'#ef2a4a',true)
 haze(-124,-115,980,1400)
 wash(-131,-120,990,1460,rad(542,369,453,'#fff0a33c','#ffc95d00'))
}
function counter(){
 for(let j=0;j<4;j++)wood(-151,j*114+6,1103,115,j===0?2:1)
 box(-152,106,1110,23,2,vert(102,134,...brass),D,3)
 for(let x=-49;x<831;x+=93)bolt(x,117,1.34)
 box(156,151,408,104,23,horiz(152,573,...brass),I,6)
 box(167,162,385,81,17,'#263446',I,3)
 label('$20 / HOUR',360,207,53,'#ffdc77','DejaVu Serif')
 for(let x of [179,541])bolt(x,205,1.1)
 shade(664,52,83,16)
 box(594,41,141,18,7,D,I,3);path('M602 40Q600 -21 660 -24Q716 -24 726 40Z',horiz(610,731,...brass),D,4);bolt(663,-28,2)
}
function photo(){
 box(-118,-140,236,280,4,'#fff2cb',D,3)
 box(-108,-128,216,225,1,vert(-116,104,'#77c6dc','#ffe6a6','#efa062'))
 for(let k of [-1,1]){
 layer(k*53,-24,k*.04,.467)
 snap((k<0?'ben':'em')+'daycoat',-130,55,266,299,()=>outfit(k<0?'ben':'em','day'),2.12)
 snap((k<0?'ben':'em')+'dayface',-176,-231,352,388,()=>portrait(k<0?'ben':'em','day'),2.2)
 face(k<0?'ben':'em',{silent:1,grin:1,s:.93,g:-k*.6});end()
 }
 box(-116,96,232,41,1,'#fff4ce');heart(0,108,.96,'#e23244')
}
function scrap(i){
 layer(-i*91,-24,0,.82)
 let tear='M0 -147L-5 -117L7 -105L-2 -84L4 -58L-8 -24L3 -16L-2 3L5 13L-6 29L-1 48L-8 71L6 89L-1 105L6 129L2 145'
 clip(tear+'H'+(i*130)+'V-147Z')
 snap('photo',-123,-146,246,292,photo,2.75)
 if(t>.46)line(tear,F,5);end();end()
}
function station(){
 let tear=curve(.46,.61),tug=pulse(.11,.36),go=curve(1.06,1.66),cut=t<1.53,show=curve(3.21,3.65),click=curve(6.76,7.07)
 if(cut){
 cam(360,626-20*go,1.72-.63*curve(.43,1.16),.025*sin(8*t))
 bg('office',office)
 let x=74.46+86*tear+15*pulse(.46,.32)
 actor('max',360,389,1.47,{cost:'work',g:.13,d:.66,o:1-.5*tear,b:.17*tear,s:.1,bl:[.48],tilt:-.06*tear,
 L:[-x,191+29*tear,'wrap',-.21*tear],R:[x,191-29*tear,'wrap',.27*tear],left:()=>scrap(-1),right:()=>scrap(1)})
 layer(0,773);snap('counter',-160,-72,1120,562,counter);end()
 }else{
 let rate=range(3.3,4.89,.16),response=range(4.9,6.57,.2),punch=curve(6.5,6.99)
 let zoom=1.03+.065*curve(1.54,3.3)+.39*rate+.68*response+1.09*punch
 cam(363-112*rate+155*response-86*punch,634-43*rate-103*response+4*punch,zoom)
 bg('office',office)
 let shock=curve(3.99,4.11)
 actor('ben',539,515,1.33,{g:-.93,o:1.03+.24*shock-.52*curve(5.24,5.43),d:.1+.7*show,s:-.61,b:-.19*shock,bl:[1.61,3.37,4.84,6.25],ask:-6,tilt:.07+.098*response,L:[-68,218-36*shock],R:[88-42*response,210-69*response,'offer',-.94]})
 let w=[102+14*show,105-30*show+8*pulse(6.95,.19),'pinch',0]
 actor('max',181,507,1.34,{cost:'work',g:.85-.82*show,d:.7*show,tilt:-.083*rate+.11*click,o:.83,s:.48,ask:-7,bl:[2.03,3.25,4.82,6.91],L:[-99,213-81*rate],R:w,right:stopwatch})
 layer(0,833);snap('counter',-160,-72,1120,562,counter);end()
 dust()
 }
 end()
}

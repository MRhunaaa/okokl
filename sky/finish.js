// Paint pass. Texture coordinates stay fixed to the surface during animation.
let sun=0
function brushField(){
 seed(6142)
 for(let i=0;i<7900;i++){
 let x=r(0,400),y=r(0,508),t=r(.19,1.43)
 let a=noise(x/35,y/68)+.51
 daub(x,y,t,t*r(1.15,4.5),pick(['#ffe5b632','#63262023','#3319371b','#fffac82a','#ffd5c227','#1809391c']),a,6,.61)
 }
 for(let i=0;i<3500;i++){
 let x=r(0,400),y=r(0,508)
 stroke(x,y,x+r(1,7),y+r(-2,1),pick(['#210f291e','#ffffdd43','#ffe48f40']),r(.16,.8))
 }
}
function dryBrush(d,x,y,w,h,gain=1){
 clip(d)
 alpha(gain)
 let buf=surface('tooth',400,508,brushField)
 c.drawImage(buf,x,y,w,h)
 end()
}
function brocade(){
 seed(678)
 for(let j=0;j<133;j++){
 let y=j*2.2
 rope(-3,y,257,y+r(-1,1),r(-1,2),j%3?'#2b17392c':'#fffbb62d',r(.24,.67))
 }
 for(let j=-77;j<100;j++){
 let u=j*3.5
 stroke(u,0,u+218,292,j%2?'#ebfbe322':'#100f2a2a',.6)
 }
 for(let j=0;j<1600;j++){
 let x=r(0,260),y=r(0,288)
 daub(x,y,r(.41,1.46),r(.28,.95),pick(['#fff7d340','#14072933','#ffde9f36','#3d112845']),r(-.63,.82),5,.58)
 }
}
function weave(d){
 clip(d)
 c.drawImage(surface('linen',260,292,brocade),-128,65,260,292)
 rect(-132,53,265,302,horiz(-113,110,'#190d4185','#2107251a','#ffdc8800',sun?'#ffac4139':'#ffe5991a',sun?'#ffd561ea':'#fff3b18f'))
 rect(-112,66,224,101,vert(73,162,'#250a37ad','#2b162646','#30183900'))
 end()
}
function brassButton(x,y,s){
 layer(x,y,0,s)
 oval(-1,2,8,8,'#231127af')
 oval(0,0,7,7,gold(-7,7),0,'#361835',1)
 oval(0,0,4.6,4.6,rad(3,-3,6,'#fff9af','#f9bf45','#914825'))
 stroke(0,-2,0,2,'#874327',1.2)
 end()
}
function headdress(d,kind){
 dryBrush(d,-104,-205,215,169,.86)
 clip(d)
 if(kind==='fire'){
 path('M-99 -113Q-73 -132 -57 -134L-73 -98 -89 -94 -85 -109Z','#f67c374d')
 path('M43 -148Q74 -121 61 -95L84 -105 71 -151Z','#ffda8573')
 path('M41 -147L48 -139 57 -122 46 -126Z','#fff5d9ba')
 line('M-89 -80Q-96 -142 -4 -164Q67 -166 100 -93','#ffef8ca6',2.3)
 line('M-89 -79Q-87 -121 -46 -134M74 -84L66 -101M54 -139L83 -100','#4d181cbc',2)
 for(let s of [-1,1]){
 for(let x of [45,78])brassButton(s*x,-88,.7)
 }
 }else{
 path('M-88 -176Q-44 -195 88 -183L86 -165Q25 -175 -89 -157Z','#fcd8b318')
 line('M-87 -176Q-57 -199 93 -186','#ecae748c',2.5)
 line('M-81 -121Q-18 -107 86 -126','#03041c99',2)
 for(let i=0;i<24;i++){
 let x=i*7-79
 stroke(x,-179,x+2,-121,'#ffe8bc14',1)
 }
 }
 for(let i=0;i<35;i++){
 let x=r(-98,100),y=r(-176,-66)
 stroke(x,y,x+r(1,9),y+r(-7,4),pick(['#fff5dc73','#29162d83','#fed09e70']),r(.28,1.2))
 }
 rect(-101,-196,207,160,horiz(-98,101,'#2918546f','#190d2d11','#ffae3900',sun?'#ffca5db1':'#ffe7c34c'))
 end()
}
function optical(face,name){
 clip(face)
 rect(-111,-105,227,215,rad(6,18,103,'#ffecbe00','#fff5c100','#a46a7623','#5930638e'))
 if(sun){
 rect(20,-100,91,201,horiz(43,92,'#ffc15300','#ffcd62b0','#fff5a8'))
 line('M77 -51Q110 13 66 64','#fff4ad',3.7)
 }
 line('M-71 36Q-58 69 -21 74','#fffae3a9',2.6)
 for(let side of [-1,1]){
 rect(side*57-29,4,57,57,rad(side*57,32,29,'#ed8c6c59','#ed856000'))
 }
 end()
}
function cityGarden(){
 seed(994)
 // Broken slate edge, exposed mortar and grit
 for(let i=0;i<990;i++){
 let x=r(-5,725),y=r(691,1259),s=r(.21,1.5)
 if(noise(x/36,y/40)>.14){
 daub(x,y,s*3,s*1.5,pick(['#ffe4b3bd','#4013225d','#4a282170','#ffffe3b7']),r(-.8,.9))
 }
 }
 for(let i=0;i<110;i++){
 let x=r(0,720),y=r(713,1278)
 if(x<153||x>555||y<795||y>1183){
 let size=r(1,7)
 stone(x,y,size,size*.66,pick(['dust','shale','salt','gold']))
 }
 }
 for(let i=0;i<5;i++){
 let x=i*161+42
 shade(x-17,727,122,21,'#562125bc')
 for(let j=0;j<24;j++){
 let u=x+r(-120,85),v=r(684,733)
 stone(u,v,r(4,14),r(3,8),pick(['loam','dust','salt','gold']))
 }
 for(let j=0;j<17;j++){
 let u=x+r(-123,90),v=r(693,722)
 tuft(u,v,r(.48,1.44),16)
 }
 for(let j=0;j<28;j++){
 let u=x+r(-103,70),v=r(652,709),h=r(14,57)
 poppy(u,v-h,r(.45,1.17),h,j%4!==1)
 }
 }
 rect(0,706,720,574,vert(709,1260,'#5e162325','#ffe69819','#380f2928'))
 // Clusters of leaves over the wall, with shadow beneath
 for(let x of [17,127,152,396,431,706]){
 let top=x>138&&x<410?306:223
 for(let j=0;j<10;j++){
 let a=x+r(-41,40),b=top+r(-22,24),h=r(34,192),bend=r(-23,20)
 rope(a,b,a+bend,b+h,8,'#362c1d9a',2.5)
 for(let i=0;i<h/6;i++){
 let u=a+bend*i*6/h+11*sin(i*4),v=b+i*6,w=r(4,14)
 let turn=r(-1.2,1.2)
 daub(u-3,v+5,w,w*1.2,'#240d3256',turn)
 ivyLeaf(u,v,w*1.26,turn)

 if(rand()<.11)blossom(u,v,r(.37,.68),rand()<.72,true)
 }
 }
 }
 for(let x of [45,681])gasLamp(x,449,.86)
}
function gasLamp(x,y,s){
 layer(x,y,0,s)
 let g=gold(-24,25)
 line('M0 46V128Q23 147 28 119Q29 109 20 112','#332332',8)
 path('M-30 -33L31 -33 20 42 -20 42Z',rad(1,7,43,'#fffde0','#ffd866','#de7938'),'#31202e',5)
 path('M-41 -28Q-11 -49 -3 -67L5 -67Q14 -43 42 -29Z',horiz(-43,42,'#24192b','#956444','#422230','#1e1825'),'#291e23',4)
 line('M-12 -28L-8 37M15 -26L8 38M-26 42H26','#45252a',4.5)
 line('M-33 -28H34M-23 38H23',g,3)
 brassButton(0,-70,1.15)
 rect(-88,-88,176,176,rad(0,6,83,'#ffe08a86','#ffb56022','#ffdc4e00'))
 end()
}
function gardenEdge(){
 seed(8123)
 for(let s of [-1,1]){
 layer(s>0?724:-4,1262,0,-s,1)
 shade(33,16,180,47,'#361a27b7')
 for(let j=0;j<48;j++){
 let x=r(-75,180),t=r(2,16)
 stone(x,r(-11,39),t,t*.7,pick(['salt','honey','shale','pearl','gold']))
 }
 for(let j=0;j<33;j++){
 let x=r(-33,157),y=r(-12,45)
 tuft(x,y,r(.62,2.8)*(1.21-x/230),23)
 }
 for(let j=0;j<19;j++){
 let x=r(-34,146),h=r(22,167)*(1-x/195)
 poppy(x,-h,r(.69,2.04),h,rand()<.58)
 }
 end()
 }
}
function brassCounter(){
 seed(317)
 for(let side of [-1,1]){
 layer(350,1072,0,side,1)
 // Gold leaf arabesque and enamel berries
 for(let h of [-1,1]){
 layer(0,0,0,1,h)
 let p='M116 30C161 108 198 28 226 53C262 84 249 103 214 97C188 93 205 61 220 81M143 84Q112 66 106 101M224 53Q262 27 299 40Q317 47 309 63Q298 76 289 61M195 33Q146 24 140 60'
 line(p,'#09232e',7);line(p,gold(90,318),3.2)
 for(let [x,y] of [[134,48],[162,70],[189,53],[277,40],[266,48],[124,82]]){
 layer(x,y,-.45)
 path('M0 0Q5 -31 29 -24Q25 -3 0 0Z',gold(0,32),'#5a341e',1.3)
 line('M0 0L21 -18','#64391d',1.3);end()
 }
 for(let [x,y] of [[143,83],[307,46],[175,55],[224,82]])brassButton(x,y,.95)
 end()
 }
 end()
 }
 for(let i=0;i<55;i++){
 let a=i*tau/55
 daub(350+124*cos(a),1070+108*sin(a),2.1,2.1,'#fdce6f')
 }
 for(let j=0;j<81;j++){
 let x=r(12,697),y=r(885,1197)
 stroke(x,y,x+r(-2,2),y+r(-29,32),'#e3cd8847',.96)
 }
}
function atmosphere(t){
 seed(921)
 if(sun){
 // Slight bounce off the burning building
 rect(48,90,672,1110,rad(685,532,621,'#ffac3827','#f563160f','#e5510600'))
 for(let j=0;j<26;j++){
 let a=(r()+t*r(.13,.28))%1
 let x=r(238,798)-145*a+sin(t+j)*36,y=931-1073*a
 let z=r(.6,2.9)
 daub(x,y,z,z*2.1,pick(['#ff8d1ad9','#fff2a4e6','#b8502098']),.28)
 }
 }else{
 for(let j=0;j<26;j++){
 let x=r(0,754)+13*cos(t*1.7+j),y=(r(0,1250)+t*r(12,33))%1280
 if(y<310||y>880)daub(x,y,r(.56,2.1),1.2,'#fff7c995')
 }
 }
}
// Smoke sprites are sculpted in code and advected in depth.
function smokeBank(k){
 seed(505+k*317)
 let q=[]
 for(let j=0;j<154;j++){
 let a=r(0,tau),d=sqrt(rand())*63
 let x=118+d*cos(a),y=108+d*sin(a)*.86
 let u=r(12,49)*(1-d/231)
 q.push([x,y,u])
 }
 q.sort((a,b)=>b[1]-a[1])
 for(let [x,y,u] of q){
 let f=rad(x+u*.26,y-u*.48,u*1.5,'#d89c7461','#9663596f','#60435094','#412a3c80','#39253700')
 daub(x,y,u*1.31,u*1.21,f,.3,14,.2)
 }
}
function shoe(a,y,turn){
 layer(a,y,turn)
 let d=path('M-16 -46Q0 -53 15 -46L18 -14Q31 7 15 15Q-2 19 -18 12Q-25 5 -17 -15Z',horiz(-18,19,'#1d161d','#75513b','#362329'),ink,5)
 dryBrush(d,-20,-50,46,70,.75)
 path('M-14 -30Q-7 -23 -12 -11L-4 -9Q-4 -19 2 -17Z','#2816296b')
 path('M-19 2Q-1 7 21 3L20 14Q0 23 -20 13Z','#1a1321',ink,3)
 path('M-18 0Q-16 -19 12 -9Q17 -7 20 4Q0 11 -18 4Z',vert(-13,5,'#694331','#312331','#211b22'),ink,2.5)
 line('M-12 -5Q-6 -10 3 -9M-12 -41L-16 -15','#f4c08881',1.55)
 for(let side of [-1,1])for(let j=0;j<3;j++)oval(side*9,-38+j*9,2.28,2.28,'#dab070',0,ink,.94)
 line('M-9 -38L9 -29 -9 -20 M9 -38L-9 -29 9 -20','#edc28e',2.2)
 end()
}
function ivyLeaf(x,y,w,a){
 layer(x,y,a,w/18)
 let tones=pick([['#343520','#747828','#ecbb47'],['#1a302c','#5f7833','#959430'],['#23342a','#475d21','#ccb33c'],['#435421','#b2a43a','#f6d769']])
 path('M0 -18Q19 -10 14 1L10 0Q13 13 1 18Q-7 14 -8 4L-11 8Q-18 -8 0 -18Z',grad(-14,11,12,-11,...tones))
 path('M0 -17Q20 -9 11 -1L8 -2Q12 12 2 18Z','#f4ce4e3a')
 line('M1 21L0 -15M1 9L8 4M0 1L-8 -6','#ffe78275',1.7);end()
}

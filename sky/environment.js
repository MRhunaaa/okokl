// Painted town of Idlewick. Camera units are two thirds of an output pixel.
function rect(x,y,w,h,fill){c.fillStyle=fill;c.fillRect(x,y,w,h)}
function label(s,x,y,sz,col,font='DejaVu Serif',width=900){
 c.font='bold '+sz+'px "'+font+'"';c.fillStyle=col;c.textAlign='center';c.fillText(s,x,y,width)
}
function masonry(x,y,w,h,palette){
 rect(x,y,w,h,palette[0]);clip('M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z')
 for(let j=0;j<h;j+=18)for(let i=-40;i<w;i+=37){
 let l=x+i+(j%36)*.99,u=y+j
 poly([[l,u],[l+35,u+r(-1,2)],[l+35,u+16],[l+r(-1,1),u+16]],pick(palette))
 stroke(l+1,u+2,l+34,u+1,'#ffebc755',1.6)
 }
 fleck(x,y,x+w,y+h,w*h/185,['#41263625','#712c1536','#fff4c33c','#fff3d538'],3)
 end()
}
function sashWindow(x,y,s){
 layer(x,y,0,s)
 shade(2,7,71,98,'#46253a75')
 path('M-47 55V-25Q-43 -78 1 -78Q48 -75 48 -23V55Z','#503339','#4e3032',6)
 let d=path('M-38 51V-29C-36 -76 34 -81 38 -30V51Z',vert(-68,53,'#26334e','#42677b','#25314b','#805949'),'#ebcb89',8)
 clip(d)
 for(let i=0;i<9;i++)daub(r(-40,38),r(-67,54),r(4,18),r(5,44),pick(['#f9a84b58','#98cdd933','#03072964']),.52)
 line('M-40 34L14 -65M-24 37L26 -42','#c6fcf83c',5)
 line('M0 -72V58M-40 -11H41','#dab680',5)
 end()
 wood(1,61,109,13);line('M-51 55H50','#ffdfa4',4)
 for(let j=0;j<23;j++){
 let u=r(-48,48),v=r(39,61);daub(u,v,r(4,11),r(5,13),pick(['#4e4f28','#719446','#afad43']),r(-1,1))
 if(j%3===0)blossom(u,v-6,.62,j%2,true)
 }
 end()
}
function roof(x,y,w,h){
 layer(x,y)
 let d=path('M-35 5L52 -'+h+'H'+(w-60)+'L'+(w+34)+' 6Z','#613c38','#603636',7)
 clip(d)
 for(let j=-h;j<1;j+=17)for(let i=-49;i<w+30;i+=23){
 let a=i+(j%2)*9
 path('M'+a+' '+j+'l2 19q10 6 22 0l-1 -19Z',vert(j,j+22,pick(['#e99a57','#bd6043','#984339','#b6553b']),'#713b38'),'#682c2866',1)
 }
 fleck(-32,-h,w+30,0,630,['#ffbf7557','#461d216d'],2)
 end();wood(w/2,9,w+65,18);stroke(-33,1,w+31,1,'#ffbb75',3.2)
 end()
}
function shop(x,y,w,h,index){
 layer(x,y)
 let wall=[['#a64c37','#c76a48','#b86446','#d58158'],['#ac744b','#dcb477','#f6cb86','#e7b677'],['#8f4739','#c66445','#bd5843','#ca7652']][index%3]
 masonry(0,0,w,h,wall)
 for(let i of [10,w-10])wood(i,h/2,h,19,pi/2)
 rect(8,0,w-18,88,vert(0,89,'#351634bb','#37142900'))
 for(let j=0;j<2;j++)sashWindow(w*(.24+j*.52),109,.92)
 wood(w/2,210,w+8,19)
 rect(12,222,w-24,h-225,horiz(8,w,'#183945','#375a56','#23433f'))
 for(let j=0;j<3;j++)sashWindow(w*(.18+j*.32),319,.7)
 for(let j=0;j<5;j++)wood(w*j/5+28,h-46,52,75)
 wood(w/2,h-2,w+14,16)
 masonry(w-88,-125,49,118,wall);wood(w-63,-123,64,13)
 roof(0,0,w,103)
 end()
}
function tree(x,y,s){
 layer(x,y,0,s)
 path('M-33 2Q0 -46 -12 -140L-62 -223 -17 -177 -5 -259 20 -168 85 -225 26 -126Q6 -39 35 5Z',horiz(-29,25,'#432a27','#74482f','#ab7240'))
 for(let i=0;i<900;i++){
 let a=r(0,tau),d=sqrt(rand()),x=d*147*cos(a),y=-264+d*124*sin(a)
 daub(x,y,r(5,23),r(4,19),pick(y-x*.33>-258?['#23433f','#3e623b','#415633','#617038']:['#88a43e','#aabb50','#c5bc44','#7d9a39']),r(-1,1))
 }
 end()
}
function square(){
 seed(4388)
 rect(-200,-200,1300,1800,vert(-40,493,'#1070b6','#63bcda','#ffe3a6'))
 cloud(104,103,1.29);cloud(557,136,.96)
 for(let i=0;i<4;i++){layer(204*i-98,-125,0,1.43,2.65);village();end()}
 rect(-70,168,948,490,vert(168,581,'#dfedee15','#f8da9c8e'))
 tree(50,629,1.18);tree(720,673,1.55)
 shop(-151,206,281,502,0);shop(158,260,254,435,1);shop(429,212,303,492,2);shop(737,187,263,531,1)
 rect(-150,106,1200,624,vert(106,700,'#ffeaba16','#ffa24d26','#572a2458'))
 // Foreshortened irregular cobbles
 rect(-190,692,1200,830,'#9e6746')
 for(let y=688;y<1500;){
 let h=(y-495)*.085
 for(let x=-210;x<1040;){
 let w=h*r(1.5,3.56)
 let pts=[[x+5,y+1],[x+w-6,y+r(-3,3)],[x+w-1,y+6],[x+w-5,y+h-4],[x+w*.51,y+h+r(-3,1)],[x+2,y+h-4]]
 poly(pts,vert(y,y+h,pick(['#e6b37e','#d49769','#f3c583','#dca574','#c88a61']),pick(['#bc7656','#925f49','#cf9058'])),'#61332388',1.9)
 stroke(x+6,y+3,x+w-9,y+2,'#ffe6a485',2);x+=w}
 y+=h
 }
 fleck(-100,693,930,1440,15490,['#30132a35','#fff4bc75','#5926165f','#ffcf8993'],3.4,.68)
 for(let x=-31;x<820;x+=14){tuft(x,710,r(.46,1.5));if(rand()<.59)blossom(x,681,.85,false,true)}
 shade(302,935,581,171,'#6f333258')
 cityGarden()
 // bunting
 rope(-20,74,793,39,232,'#53372e',3)
 for(let j=0;j<15;j++){
 let t=(j+.4)/15,x=-20+813*t,y=74-35*t+464*t*(1-t)
 layer(x,y,.44-.91*t)
 path('M-19 0L16 0Q20 16 -4 47Z',horiz(-16,16,pick(['#db4431','#0f7376','#e2ab39']),'#fff1ae'),'#402d2655',1.2)
 end()}
}
function cafe(){
 seed(140)
 for(let x of [7,695])wood(x,540,849,31,1.57)
 for(let j=0;j<13;j++){
 let x=-74+j*68
 let d=path('M'+x+' 84h70l11 166q-35 65 -70 4Z',vert(84,280,...(j%2?['#8b1c25','#ea4134','#ac232b']:['#d8b18d','#fff2c9','#c69364'])),'#68271783',1.4)
 weather(d,x,86,x+80,263,100)
 clip(d)
 path('M'+(x+3)+' 85l10 168q35 30 62 -4l-5 -162Z',horiz(x,x+70,'#49202d4d','#ffeebd4c','#ffba5600','#52153851'))
 c.setLineDash([4,4]);line('M'+(x+6)+' 92l9 156q30 51 58 -4l-8 -152','#7a412a87',1.3);c.setLineDash([])
 end()
 }
 wood(346,148,489,89)
 path('M122 114H571V182H122Z','#0f4a49','#eeb669',4)
 label('IDLEWICK  •  COFFEE',345,161,36,'#ffdda0','DejaVu Serif',427)
}
function counter(){
 seed(2325)
 shade(334,1196,540,96)
 rect(-80,816,884,450,horiz(0,722,'#103737','#277069','#0e4945'))
 for(let i=-10;i<812;i+=53){stroke(i,824,i+3,1277,'#062429',4);stroke(i+4,827,i+8,1266,'#80ae865e',3)}
 wood(358,864,900,37);wood(355,1208,874,39)
 path('M-68 856L-13 775 717 775 815 858Z',vert(771,857,'#522d23','#c98848','#f4b565'),'#2e1715',5)
 for(let i=0;i<300;i++){let x=r(-51,779),y=r(778,851);rope(x,y,x+r(3,142),y+r(-2,2),2,pick(['#42180c50','#ffd2846b']),1)}
 stroke(-60,853,820,853,'#ffe39d',6)
 for(let i=0;i<2;i++){oval(350,1070,129-i*11,113-i*11,'#174141',0,'#d8ad5d',3)}
 bean(349,1071,1.7)
 for(let i=0;i<10;i++)bean(r(45,199),r(801,837),r(.14,.34))
 brassCounter();cafeProps()
}
function bean(x,y,s){
 layer(x,y,.52,s)
 path('M-31 3C-27 -54 23 -55 31 -13C38 33 9 49 -12 40Q-35 36 -31 3Z',horiz(-33,32,'#60311e','#e19543','#84452d'),'#362426',4)
 line('M2 -40Q23 -24 0 1T0 39','#321b19',5);end()
}
// Brass counter bell, porcelain saucers and tips
function cafeProps(){
 seed(324)
 for(let side of [-1,1]){
 layer(351,1071,0,side,1)
 for(let i=0;i<4;i++){
 let x=164+i*38
 line('M'+x+' -26q27 24 0 51q-25 -18 0 -51','#ebbc754f',3)
 daub(x,0,5,12,'#edc47f88',.2)
 }
 end()
 }
 for(let i=0;i<4;i++){
 let x=47+i*174,y=868
 stud(x,y,8);stud(x,1212,8)
 }
 layer(601,799,-.04)
 shade(-8,16,91,16)
 let g=horiz(-57,60,'#50312c','#d7993d','#fff6a3','#de9041','#6d3120','#f6c478')
 oval(0,10,69,16,'#53302a',0,ink,4)
 oval(0,3,65,15,g,0,'#291921',3)
 let b=path('M-54 1C-54 -76 47 -70 54 1Q7 20 -54 1Z',g,'#432724',4)
 weather(b,-54,-51,50,6,160)
 stroke(0,-49,0,-62,'#391f1b',9);oval(0,-62,16,6,g,0,ink,3)
 line('M-38 -21Q-33 -36 -20 -38','#fff8b9',4)
 line('M-46 -7Q-14 4 48 -8','#79412b',3)
 end()
 for(let i=0;i<3;i++){
 let y=804-i*13
 oval(63,y,61,13,vert(y-9,y+12,'#f9f2d9','#a37053'),0,'#492828',2.5)
 oval(63,y-3,52,8,'#ffebbc',0,'#9d6553',2)
 }
 for(let i=0;i<3;i++){
 layer(43+i*21,774-7*(i%2),-.2+i*.14)
 path('M-17 -6 Q-20 -21 2 -21Q23 -17 19 2Q10 16 -14 9Z',vert(-24,13,'#ffe39a','#d78339','#7c3b24'),'#44222a',3)
 for(let j=0;j<5;j++)daub(r(-14,12),r(-14,3),3,2,'#562822')
 end()
 }
}

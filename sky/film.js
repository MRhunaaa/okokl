function blinks(t,beats){
 let k=1;for(let a of beats)k*=1-pulse(t,a,.147)
 return k
}
function person(f,name,x,y,s,custom={}){
 const t=f/30
 let p={name,x,y:y+s*(1.7*sin(t*3.4+x*.017)+mouthData[name][f][0]*2.7),s,look:0,brow:-2,eye:.8,smile:0,left:[-114,224],right:[119,209],...custom}
 p.bob=(p.y-y)/s
 p.eye*=blinks(t,p.blinks||[])
 player(f,p)
}
function flames(x,y,s,t){
 let twist=.24*sin(t*4.3)+.13*sin(2*t)
 layer(x,y,twist,s*(.86+.27*cos(t*3.7)),s*(1+.12*sin(4*t)))
 for(let j=0;j<5;j++){
 let a=t*6+j*1.29,h=(125-j*18)*(1+.24*sin(a)+.1*sin(a*2.1)),w=57-8*j,d=sin(a)*23+sin(t*3)*14
 let p=new Path2D(),peak=-h*(1.13+.21*cos(t*7))
 if(j===3){
 let tx=w*.6*sin(5*t+2*j),ty=peak*1.13
 path('M'+tx+' '+ty+'q17 -20 1 -49q-8 28 -16 30q-7 14 15 19Z',vert(ty-49,ty,'#fed13d19','#ff7e12bd'))
 }
 p.moveTo(-w,6)
 p.bezierCurveTo(-w*1.25,-h*.29,-w*.38,-h*.41,-w*.68,-h*.74)
 p.quadraticCurveTo(-w*.21,-h*.47,-9,-h*.4)
 p.bezierCurveTo(d+29*sin(a*2),-h*.69,d-26*cos(a),-h*.85,d,peak)
 p.bezierCurveTo(d+7,-h*.77,w,-h*.68,w*.76,-h*.35)
 p.quadraticCurveTo(w,-h*.37,w*(1.01+.26*sin(a)),-h*(.55+.13*cos(a*3)))
 p.bezierCurveTo(w*.83,-h*.26,w*1.49,-h*.16,w*.66,7)
 p.quadraticCurveTo(0,32,-w,6)
 path(p,vert(peak,23,...[['#f0611674','#c2330bed','#4d1a1b00'],['#f34910c4','#dc3607','#79171754'],['#ff8320','#ff6810','#d02b0100'],['#ffe56c','#ffae19','#f4470600'],['#fff3a2','#ffd24d','#ffbd3c00']][j]))
 }
 end()
}
function fire(t){
 seed(135)
 for(let i=0;i<23;i++){
 let u=r(0,1),h=(u+t*.25)%1
 let x=r(320,767)+sin(i+t*.86)*36-h*102,y=274-h*520
 let a=r(61,144)
 alpha((1-h)*.9)
 let shade=surface('billow'+(i%3),236,220,()=>smokeBank(i%3))
 c.drawImage(shade,x-1.24*a,y-a*1.13,2.48*a,2.26*a)
 }
 alpha(1)
 for(let j=0;j<10;j++)flames(411+j*36,212+27*sin(j*32),.94+(j%4)*.22,t*.91+j*3.7)
 for(let j=0;j<6;j++)flames(462+j*51,395+sin(j*17)*30,.64+.34*(j%3),t+4*j)
 for(let j=0;j<9;j++)flames(443+j*39,666+23*sin(j*11),.81+.21*(j%5),t+j*9.3)
 for(let j=0;j<20;j++){
 let a=t*3+j*1.32,x=466+13.7*j+sin(a)*12,y=691-28*cos(j*11)
 let h=32+26*cos(5*a)
 path('M'+x+' '+y+'q-29 -27 -14 -'+h+'q5 19 14 13q14 -7 12 -33q21 45 -12 '+(h+20)+'Z',vert(y-75,y+20,'#ffb31748','#ffed7aaf','#ff781700'))
 }
 rect(0,0,720,939,rad(588,361,465,'#ff941c68','#ffa23719','#f1611500'))
 seed(344)
 for(let j=0;j<78;j++){
 let a=(r()+t*r(.3,.72))%1
 daub(r(307,797)-120*a+sin(j+t*4)*21,633-740*a,1.8,5,pick(['#ffec88','#ff9135','#ffe18a']),.3)
 }
}
function stream(t,amount){
 // coffee spout and hose
 let lift=sin(t*9)*3
 let hose='M-118 1145C298 1121 52 668 245 629'
 for(let [k,w] of [['#1b1420',62],['#9b3723',52],['#d25e33',31]])line(hose,k,w)
 c.setLineDash([3,12]);line(hose,'#4f1d2373',49);c.setLineDash([])
 line('M-102 1131C283 1107 34 651 238 617','#ffe59061',5)
 layer(219,637,-.16+lift*.005)
 let brass=horiz(-81,65,'#6d381b','#ffb24d','#ffe4a7','#ac6630','#603318')
 let nozzle=path('M-61 -42L56 -29 84 -42 95 -41 95 0 66 8 32 11 -65 34Z',vert(-36,32,'#743d22','#ffdc86','#b4752e','#6c3419'),ink,6)
 dryBrush(nozzle,-68,-46,183,96,.9)
 for(let x of [-56,-39,-24,62,76]){stroke(x,-38,x,28,'#4c251b',9);stroke(x+1,-34,x+1,24,'#e69f52',4)}
 end()
 if(t<27.33){layer(201,654,-.2,1.55);glove(0,0,.36);end()}mug(454,734,-.05,1.31)
 if(amount<=0)return
 let launch=clamp((amount-.38)*2.2),y=703-launch*202
 let u=443-launch*21,X=315
 let curve='M310 596Q'+(401+launch*25)+' '+(561-amount*86)+' '+u+' '+(y+14)
 line(curve,'#321416',5+amount*27);line(curve,'#753019',3+amount*19);line(curve,'#cf762e',.8+amount*4)
 seed(65)
 if(launch>0)for(let i=0;i<38;i++){
 let phase=(r()+t*3)%1
 let x=mix(307,u,phase),v=mix(597,y,phase)-sin(phase*pi)*36
 daub(x+r(-1,1)*phase*83*launch,v+r(-1,1)*phase*71*launch,r(3,12)*launch,r(2,10)*launch,pick(['#582214','#9b4824','#e29451','#582511']))
 }
 seed(932)
 for(let i=0;i<42;i++){
 let a=r(-1,1),dt=(t*3+r())%1
 daub(u+a*dt*(90+launch*370),y-dt*(1-dt)*r(98,400)*(1+launch*3)+dt*dt*162,r(2,8)*(1+launch),r(2,11),pick(['#53210c','#7b321a','#a65520','#ffcb70']),a)
 }
}
function heroClose(f,t,opening=false){
 let shift=opening?0:-lerp(t,27.25,27.62)*9*(1-ease(t,29.43,30)),boom=opening?.19:track(t,[27.41,0],[27.69,.145],[28.48,.12],[28.81,.18],[29.07,1],[29.33,1],[29.8,.19])
 let impact=opening?0:pulse(t,28.87,.78)
 let d=opening?0:1-ease(t,25.39,25.6)
 let v=opening?0:1-ease(t,25.46,25.84)
 let offset=v*141
 let surprise=opening?sin(pi*t/1.17):0
 person(f,'joe',352,466+shift-17*impact,1.69,{hat:opening||t>25.38?'fire':'mayor',apron:1,sash:1,drop:-435*d+24*pulse(t,25.57,.15),tilt:-.088+impact*.25,eye:opening?1.14:track(t,[25.32,.96],[25.6,.01],[25.76,1.23],[26.4,1.07],[27.28,.64],[28.63,.61],[29.03,1.25],[29.77,1.14]),look:opening?.61-1.4*surprise:t<27?0:.61,down:opening?7:t<26.34?-8:7,splatter:opening?0:ease(t,28.95,29.09)*(1-ease(t,29.45,29.99)),blinks:[.7,26.3,28.22,29.05,29.23],brow:-7,turn:.04-.077*surprise,smile:-4,hold:true,left:[-87,114+offset],right:[26,160+offset]})
 if(opening||t>=25.4){
 layer(0,offset*1.69);stream(t,boom);end()
 }
}
const lerp=ease
function coffee(f,t){
 if(t<6.17){
 let k=ease(t,1.13,5.55),handoff=ease(t,5.27,5.63),land=pulse(t,5.61,.19)
 pivot(271,598,0,1+.087*k,1+.087*k)
 person(f,'mayor',374,397,.505,{sash:1,hat:'mayor',turn:-.08,eye:t<4.27?.51:1.07,look:-.87,lift:-9,smile:t>4.2?20:-10,blinks:[2.3,4.04]})
 person(f,'bob',542,489-12*handoff,1.25,{look:-.78,turn:.09*(1-handoff)-.13*handoff,eye:.83-.36*handoff,brow:4,smile:22*handoff,apron:handoff===0?1:0,blinks:[2.42,4.68,5.6],left:[-113,158-101*handoff],right:[109,202-144*handoff]})
 let drink=track(t,[1.2,135],[2.83,80],[3.14,61],[3.7,61],[4.15,122],[5.39,117],[5.8,182])
 person(f,'joe',193,469+land*21,1.43,{look:track(t,[2,.78],[2.84,.29],[4.07,.21],[4.28,.92]),down:t<4.17?6:0,turn:track(t,[1.2,.08],[3.16,-.16],[4.32,.065],[5.55,.055],[5.79,.15]),eye:track(t,[1.2,.9],[3.08,.41],[4.1,.43],[5.51,.61],[5.74,1.1]),smile:track(t,[1.3,15],[3,9],[3.9,-12]),brow:1,lift:-7,anger:t>3.75?-.18:.04,apron:handoff===1?1:0,blinks:[1.89,3.33,5.54],left:[-111,184],right:[12-37*ease(t,2.35,3.12)*(1-ease(t,3.6,4.18)),drink],cup:1,cupAngle:-ease(t,2.74,3.14)*.22*(1-ease(t,3.63,4.1))})
 if(handoff>0&&handoff<1){
 let k=sin(handoff*pi)
 layer(mix(542,193,handoff),mix(481,490,handoff)-k*243,-.24*sin(handoff*tau),mix(1.25,1.43,handoff))
 coffeeApron(1);end()
 }
 end();plate('counter',720,1280,counter)
 }else if(t<8.32){
 let k=ease(t,7.83,8.03),land=pulse(t,7.99,.18)
 person(f,'joe',329,462+land*23,1.73,{look:t<7.86?.74:0,hat:k?'mayor':null,drop:-340*(1-k),tilt:.065,apron:1,sash:k,turn:-.08+.16*land+.11*sin(4*t)*(1-k),eye:.61+.47*k,anger:-.32*(1-k),brow:-2,lift:-7,blinks:[7.92],left:[-121,161],right:[127,95+k*72-41*pulse(t,6.44,.82)],point:1})
 }else if(t<11.39){
 let k=ease(t,8.35,9.71)
 person(f,'mayor',389+ease(t,11,11.36)*235,494+7*sin(t*5),1.94,{look:-.71,eye:track(t,[8.34,1.04],[9,.5],[9.42,.01],[10.04,.87],[11.21,.58]),brow:-7,turn:.16-.27*k,smile:15,left:[-115,134],right:[112-100*k,98+k*7],blinks:[10.77]})
 }else{
 let idea=ease(t,12.3,13.8)
 person(f,'joe',357,487,1.67,{hat:'mayor',sash:1,apron:1,turn:.08-.21*idea,look:.68-.83*idea,brow:-2,lift:-12,eye:.99-.44*idea,smile:22*idea,blinks:[11.96,13.21],left:[-112,170],right:[99+24*idea,142-94*idea],point:idea>.6?1:0})
 }
}
// Rose takes full advantage of the newly installed outdoor kitchen.
function roast(x,y,a,heat,t){
 layer(x,y,a)
 stroke(0,0,0,-105,ink,7)
 stroke(-.8,-5,-.8,-103,'#d9a96c',3)
 layer(0,-107,-.1)
 const syrup=heat>.52
 if(syrup)flames(1,1,.42*(heat-.52)*2.08,t*1.32)
 let m=path('M-21 -17Q-22 -24 -1 -24Q22 -24 22 -18L20 15Q20 23 2 23Q-20 23 -21 16Z',horiz(-23,22,...(syrup?['#532d26','#bd6d31','#ffce75','#814126']:['#c88f7b','#fffdee','#fffefa','#fbc988'])),ink,3.5)
 line('M-20 -16Q-5 -10 20 -16',syrup?'#722c1d':'#d29971',2)
 seed(167)
 if(syrup)weather(m,-21,-22,21,23,95)
 end()
 glove(0,0,.12);end()
}
function rally(f,t){
 let chant=ease(t,21.42,21.78)*(1-ease(t,22.99,23.37)),hop=chant*abs(sin((t-21.76)*pi*2.7))
 if(t<15.97||t>17.72&&t<19.52||t>=23.19&&t<25.4){
 let y=t<15.97?526:491,s=t<15.97?1.27:1.56
 let lift=track(t,[15.1,0],[15.55,.22],[17,0],[18.09,1],[19.53,.96],[23.19,0],[23.57,.92],[25.4,1])
 let panic=t>23?ease(t,23.24,23.85):0
 let jolt=pulse(t,24.29,.68)
 person(f,'joe',t<15.97?207:287+panic*33,y+panic*17-18*jolt,s,{lean:panic*.085,hat:'mayor',turn:.13-.28*lift+panic*.27-.14*jolt,apron:1,sash:1,look:panic?track(t,[23.2,.89],[23.77,-.78],[24.04,-.81],[24.31,.8],[25.2,.52]):.81,eye:t<15.97?.52:1.03+.14*panic,brow:-4,lift:-7,anger:t>23?-.32:0,smile:t<15.97?22:-5,blinks:[15.08,18.45,24.08],left:[-113-13*panic,168-206*panic-18*jolt],right:[139,143-lift*196+104*panic-54*jolt],point:panic?0:1})
 if(t<15.97)person(f,'rose',534,604,1.09,{look:-.95,eye:.72,blinks:[14.67],smile:3,turn:-.08,left:[-128,166],cup:-1})
 }else if(t>=21.44&&t<23.19){
 for(let [name,x,s,dir] of [['mayor',133,1.02,-1],['bob',578,1.02,1],['rose',361,1.32,1]]){
 let y=name==='rose'?595:501
 person(f,name,x,y-hop*29,s,{look:-.31,turn:dir*(hop-.6)*.19,eye:.79,smile:20,brow:-7,left:[-117,name==='bob'?53:-54-hop*51],right:[114,name==='mayor'?53:-44-hop*60]})
 }
 }else{
 let k=ease(t,19.58,20.5),g=ease(t,20.54,21.11)
 person(f,'rose',t>19?296:384,504,t>19?1.89:1.78,{eye:.71,smile:18,look:-.85+1.72*ease(t,20.09,20.32)*(1-ease(t,21,21.24)),brow:-2,lift:-6,turn:t<18?-.09:-.12+k*.21,blinks:[16.9,19.84,21.1],left:[-98,151],cup:-1,right:[118,148-164*k]})
 if(t>=19.52){
 let x=296+1.89*118,y=504+1.89*(148-164*k)
 layer(x,y,0,1.89);roast(0,0,2.65-2.35*ease(t,19.53,20.19)-.265*g,g,t);end()
 }
 }
}
function frame(f){
 const t=f/30, opening=t<1.17
 sun=t<1.17||t>=14.43&&t<30.1
 c=art.getContext('2d');init();seed(916)
 let cafeScene=t>=1.17&&t<14.43
 if(t>=27.33)return sequel(f,t)
 // Dolly and reaction framing, with a stable screen axis
 let q=opening?1.45-.35*ease(t,0,1.15):
 t<6.17?1:t<8.32?1.005+.047*pulse(t,6.27,1.63):
 t<11.39?1.26+.27*ease(t,9.66,10.23):
 t<14.43?1+.109*ease(t,11.66,14.4):
 t<15.97?1.06:t<17.72?1.33:t<19.52?1.085:t<21.44?1.06:
 t<23.19?1.045:t<25.4?1.045+.079*ease(t,23.39,25.4):1.14+.215*ease(t,25.76,26.51)
 pivot(357,472,0,q,q)
 let z=cafeScene?(t<6.17?1.04:t<11.39?1.22:1.18+.18*ease(t,11.4,14.43)):1.01+.054*ease(t,14.44,15.95)*(1-ease(t,15.97,16.0))+.08*ease(t,23.19,25.39)*(1-ease(t,25.4,25.42))
 pivot(341,577,0,z,z)
 plate('square',720,1280,square)
 if(cafeScene){
 let scale=t<6.17?1:min(1,1.24/(z*q))
 pivot(356,72,0,scale,scale)
 layer(0,t<6.17?0:310*(z*q-1))
 plate('cafe',720,1280,cafe);end();end()
 }
 else fire(opening?t+30:t)
 end()
 if(opening||t>=25.4)heroClose(f,t,opening)
 else if(cafeScene)coffee(f,t)
 else rally(f,t)
 if(t>=6.17&&t<25.39)plate("garden",720,1280,gardenEdge)
 end()
 atmosphere(t)
 rect(0,0,720,1280,rad(350,561,797,'#ffeca700','#48201200','#29112049'))
}

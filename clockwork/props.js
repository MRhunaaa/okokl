function mobile(k,i){
 mark(k+'phone',0,0)
 layer(0,-18)
 box(-24,-57,48,119,10,horiz(-24,25,'#fc6265','#762341','#402340'),I,4)
 box(-19,-51,31,27,7,'#301d31','#a95660',1.6)
 for(let a of [-11,3])oval(a,-39,5.2,6,'#346380',0,I,2)
 stroke(19,-32,19,-3,'#ffc292',1.6)
 end()
}
function clock(x,y,z,start){
 layer(x,y,0,z)
 snap('watch',-70,-108,140,179,()=>{
 oval(0,-75,17,18,null,0,I,8);oval(0,-75,17,18,null,0,'#f9af3b',4)
 box(-12,-77,24,18,4,horiz(-12,12,...brass),I,3)
 for(let i=-8;i<11;i+=4)stroke(i,-74,i,-64,'#91501d',1.5)
 oval(0,0,63,63,grad(-49,-60,40,45,...brass),0,I,4)
 oval(0,0,53,53,rad(0,4,61,'#fffceb','#fff4be','#a35437'),0,D,3)
 for(let i=0;i<60;i++){layer(0,0,i*tau/60);stroke(0,-49,0,i%5?-46:-42,I,i%5?1:2.4);end()}
 for(let j=1;j<=12;j++)label(j+'',sin(j*pi/6)*34,-cos(j*pi/6)*34,10,D,'DejaVu Serif')
 heart(0,18,.39,'#ec3652',true)
 },2.6)
 let s=max(0,t-start)
 layer(0,0,s*.53+.9);stroke(0,0,0,-25,I,4);end()
 layer(0,0,s>0?floor(s*9)*.24:0);stroke(0,6,0,-43,'#b81337',2.7);end()
 bolt(0,0,.87);gleam(-44,-39,.82+.4*sin(7*t));end()
}
function stopwatch(){
 // The upper arc of the bow sits between thumb and index pad.
 let a=.094*sin(t*4)-.21*pulse(3.19,.51)+.19*pulse(6.8,.52)
 layer(13,5.85,a*.33,.85)
 mark('bow',0,0)
 clock(0,92,1,7.03)
 mark('dial',0,92)
 end()
}
function pizza(){
 snap('pizza',-103,-42,161,160,()=>{
 let p=velvet('M-91 96Q-36 26 -2 -33Q30 -20 39 23Z',-90,-30,145,134,vert(-26,102,'#e43122','#ffb531','#ffe784'),4)
 clip(p)
 for(let [x,y] of [[-20,15],[1,38],[-43,55],[-68,74],[5,-12]]){
 oval(x,y,15,13,'#a82422',0,'#771f1a',2);fleck(x-10,y-9,x+9,y+9,18,['#ffbc4b'],1.7)}
 fleck(-93,-23,35,99,126,['#743719','#ffeda8','#71782a'],2.8)
 end()
 path('M-77 85Q-80 105 -74 107Q-69 109 -68 94L-57 77Q-56 97 -52 92L-47 68','#ffce44','#c96615',1.6)
 line('M-4 -32Q25 -22 39 23',I,21);line('M-4 -32Q25 -22 39 23','#bf521b',15);line('M-4 -36Q26 -26 39 18','#ffbd51',6)
 },2)
}
function loosePizza(k){
 let rel=curve(29.52,29.96)
 layer(107+53*rel,141+198*rel*rel,.86-1.5*rel)
 pizza();end()
}
function roses(){
 for(let i=-2;i<=2;i++){
 let x=i*16,y=-84+7*abs(i)
 stroke(0,15,x,y,'#1c6634',5)
 blossom(x,y,.78,ruby)
 }
}

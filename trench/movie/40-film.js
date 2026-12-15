let lettering=true
const film=sheet(720,1280,S)
function propDraw(o){
 if(!o)return
 layer(o.x,o.y,o.rot)
 if(o.type==='spade'){
 let s=o.x<550&&o.y>720?.4:1
 c.scale(s,s)
 path('M-36 292L37 291 36 342Q32 362 1 380Q-33 365 -36 343Z',horiz(-37,36,'#3e3438','#81705d','#3c3333','#75604a'),'#31231e',3)
 path('M-7 -8L9 -8 8 317 1 341 -6 314Z',horiz(-7,8,'#452a1c','#d09052','#673917'),'#352218',2)
 line('M-20 -12L-2 24 21 -12Z','#302725',7);stroke(-19,-12,20,-12,'#b87d45',8)
 }else if(o.type==='scoop'){
 layer(0,0,0,.89);c.translate(-410,-809)
 if(o.load){spoon({scoop:0})}
 else{
 path('M253 808Q270 753 347 767L385 785 379 835 288 849Q259 846 253 808Z',vert(768,849,'#fff0cf','#c7ad85','#876743'),'#67442a',3)
 path('M291 810L361 800 445 800 442 818 363 816Z','#685241',ink,2)
 }
 path('M405 801L592 807 593 822 404 817Z',vert(801,822,'#d69255','#804626','#392016'),ink,2)
 end()
 }else pin(0,74,.77,0)
 end()
 if(o.held||o.type!=='pin')glove(o.x,o.y,.21)
}
function blast(d){
 seed(475)
 if(d.f>=167&&d.f<=179){
 let x=248+sin(d.f)*8,y=170
 shade(x,y,50,50,'#fff68abb')
 for(let i=0;i<18;i++){let a=r(0,tau);twig(x,y,x+cos(a)*r(17,53),y+sin(a)*r(18,64),8,2,'#fff4a0bf')}
 daub(x,y,12,14,'#fffdeb')
 }
 for(let [x,y,s,k,i] of d.dust){
 alpha(k)
 if(i===0)stone(x,y,s,s*.7,pick(['loam','gold','shale']),false)
 else {let size=s*6;c.fillStyle=rad(x,y,size,'#dfc49993','#dabe864d','#d6b89100');c.fillRect(x-size,y-size,size*2,size*2)}
 }
 alpha(1)
}
function cam(d,depth=1){
 let {tx,ty,z,roll}=d.camera
 layer(tx*depth,ty*depth,roll*depth,1+(z-1)*depth)
}
function drawFrame(f){
 const d=timeline(f),j=d.shot
 c=film.getContext('2d');init();seed(33)
 c.fillStyle='#7c4b31';c.fillRect(0,0,720,1280)
 cam(d);plate('rear'+j,1100,1330,()=>rear(j));end()
 cam(d,.93)
 if(j!==4){
 let [x,y,s,sy]=[[],[-29,26,.877,.89],[492,341,.445,.41],[358,-246,1.035,1.39],[0],[196,-190,.945,.976]][j]
 layer(x,y,0,s,sy);flag(d.wind);end()
 }
 if(j===1)lookoutAt(98,388,.808,f)
 if(j===3)lookoutAt(552,331,.94,f)
 if(j===5)lookoutAt(326,241,.86,f)
 end()
 cam(d)
 if(j!==2){
 seed(804)
 for(let i=0;i<53;i++){
 let x=r(0,860),y=(j===4?808:j===3?467:j===5?392:527)+r(-8,10)
 let wave=sin(3.8*d.t+x*.018)
 twig(x,y,x+r(-13,13)+wave*3.4,y-r(12,39),r(.9,2.7),wave*4,pick(grassColors.slice(2)))
 }}
 end()
 cam(d);plate('crest'+j,1100,1330,()=>mound(j));end()
 if(d.boss){
 shade(d.boss.x-35,595,177,195,'#31122194')
 sergeant(d.boss,f)
 }
 let p=d.hero
 shade(p.x-68*p.s,p.y+40*p.s,p.s*139,p.s*151,'#2913208c')
 shade(p.x-48*p.s,p.y+212*p.s,p.s*113,p.s*139,'#2c101a85')
 
 if(j===5){
 cam(d,1.26);plate('near5',1100,1330,()=>foreground(5));end()
 }
 
 if(j===5&&f>=316){
 seed(93);cam(d,1.19)
 for(let i=0;i<28;i++)stone(r(243,394),r(696,754),r(2,11),r(1,8),pick(['salt','gold']))
 end()}
 if(d.prop?.type==='spade')propDraw(d.prop)
 if(j===5&&f>=316&&f<349){
 let u=d.boss.x+89,v=d.boss.y+151
 limb([d.boss.x-63,d.boss.y+88],[u,v],-1,false,.19)
 glove(u,v)
 }
 
 soldier(d.hero,f,j)
 if(j===5){
 // A near bank hides the lower legs while the leaning torso stays above the rim.
 cam(d,1.26)
 clip('M-50 732L360 716Q477 736 533 794L640 1082 788 1310H-55Z')
 plate('near5',1100,1330,()=>foreground(5));end();end()
 if(f<316){cam(d,1.19);layer(165,-65,0,.925);castle();end();end()}
 }
 if(d.prop?.type!=='spade')propDraw(d.prop)
 if(d.beltPin){
 let {x,y,s}=d.beltPin
 pin(x,y+95*s,s*.89,.062)
 if(j===1)glove(x,y,.16)
 }
 if(j!==5){cam(d,1.13);plate('near'+j,1100,1330,()=>foreground(j));end()}
 blast(d)
 c.fillStyle='#a4644213';c.fillRect(0,0,720,1280)
 return film
}
function subtitle(f){
 let [start,title]=take(f,titles)
 if(!title)return
 c.save()
 c.font='900 51px DejaVu Sans';c.textAlign='center';c.lineJoin='round'
 let w=min(646,c.measureText(title).width)*(f===start?.88:f===start+1?1.045:1)
 c.strokeStyle='#130e13';c.fillStyle='#fff'
 c.lineWidth=12;c.strokeText(title,360,914,w);c.fillText(title,360,914,w)
 c.restore()
}
function setup(){
 lettering=!params.has('blankSigns');setBase()
 document.body.replaceChildren(film)
}
window.scene={setup,drawFrame,subtitle,timeline,film}

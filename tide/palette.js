const I='#1b1423',D='#443047',Y='#ffe691',F='#fff8db', cache=new Map
let t=0,fr=0
function snap(key,x,y,w,h,fn,res=S){
 if(!cache.has(key)){
  let old=c,st=state,a=sheet(w,h,res)
  c=a.getContext('2d'); c.setTransform(res,0,0,res,-x*res,-y*res);c.lineCap=c.lineJoin='round'
  seed(913); fn(); c=old; state=st;cache.set(key,a)
 }
 c.drawImage(cache.get(key),x,y,w,h)
}
function patina(p,x,y,w,h,a=.8){
 clip(p);c.globalAlpha*=a
 snap('grain',0,0,400,500,()=>{
  fleck(0,0,400,500,7900,['#39112c31','#ffee9d40','#26184625','#fff9e238'],1.6,1.85,-.47)
  for(let i=0;i<3700;i++){let x=r(0,400),y=r(0,500);stroke(x,y,x+r(1,8),y+r(-3,1),pick(['#3314323d','#fdeed64a']),r(.27,1.1))}
 })
 end()
}
function wear(p,x,y,w,h,a=.82){
 clip(p);c.translate(x,y);c.scale(w/400,h/500);patina('M0 0H400V500H0Z',0,0,400,500,a);end()
}
function box(x,y,w,h,r,fill,edge,sw=1){
 let p=new Path2D;p.roundRect(x,y,w,h,r);return path(p,fill,edge,sw)
}
function label(s,x,y,size,col,face='DejaVu Sans',edge=null,w=3){
 c.font='bold '+size+'px "'+face+'"';c.textAlign='center';c.textBaseline='middle'
 if(edge){c.lineWidth=w;c.strokeStyle=edge;c.strokeText(s,x,y)}
 c.fillStyle=col;c.fillText(s,x,y)
}
function gleam(x,y,s,co=F){
 layer(x,y,.13,s);path('M0 -13Q0 0 9 0Q0 0 0 13Q0 0 -9 0Q0 0 0 -13',co);end()
}
function wash(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function curve(a,b,x=t){let u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
function pulse(a,d,x=t){let u=clamp((x-a)/d);return sin(u*pi)**2}
function range(a,b,d=.17){return curve(a,a+d)-curve(b-d,b)}
function bolt(x,y,s=1){
 oval(x,y,s*5,s*5,I);oval(x,y-1,4*s,4*s,vert(y-s*4,y+s*4,F,'#c98335','#724029'))
 stroke(x-s*2,y-1,x+s*2,y-2,'#563541',s)
}
function bg(n,fn){snap(n,-130,-130,980,1540,fn)}
function wood(x,y,w,h,k=0){
 let pal=[['#5b2a28','#c16a38','#e99244','#763c30'],['#572836','#873e25','#c57944','#622e36'],['#633838','#ac6853','#f8b86a','#6f3927'],['#0f303b','#197679','#38958c','#1e3943']][k]
 let p=box(x,y,w,h,4,vert(y,y+h,pal[2],pal[1],pal[1],pal[3]),pal[0],2)
 clip(p)
 for(let i=0;i<w*h/177;i++){
  let X=x+r(-50,w+6),Y=y+r(0,h),l=r(8,114)
  rope(X,Y,X+l,Y+r(-2,2),r(-6,6),pick(['#42122e43','#501d1646','#ffcd8468','#f7aa5042']),r(.4,2.4))
 }
 for(let i=0;i<w/200;i++){
  let X=x+r(0,w),Y=y+r(0,h)
  for(let j=0;j<4;j++)oval(X,Y,j*6+5,j*1.8+1,'#4d21251d',-.02,'#4f213767',1.4)
 }
 fleck(x,y,x+w,y+h,w*h/80,['#ffedc461','#33132b66'],1.9,.39)
 stroke(x,y+1,x+w,y+1,'#ffc885',1.75);end()
}
function twist(x,y,X,Y,b,w=12){
 rope(x,y,X,Y,b,'#4c2732',w+4);rope(x,y,X,Y,b,'#ac6843',w)
 let n=Math.ceil(Math.hypot(X-x,Y-y)/(w*.55))
 for(let i=0;i<n;i++){
  let u=i/n;layer(mix(x,X,u),mix(y,Y,u)+2*b*u*(1-u),Math.atan2(Y-y+2*b*(1-2*u),X-x),w/12)
  stroke(-2,-5,2,4,'#764129',2.4);stroke(-.5,-5,2,-1,'#ffe098',2);end()
 }}

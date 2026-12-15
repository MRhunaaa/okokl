function outfit(k,cost){
 let pal=flag(k),em=k==='em',b=k==='ben',m=k==='max',white=cost==='wedding',work=cost==='work'
 if(white)pal=em?['#fff','#fff9e2','#fadaca','#b3849b']:['#626489','#303457','#232340','#10152a']
 let p=velvet(em?'M-74 129Q-72 78 -23 78H31Q85 78 72 152L58 191Q81 215 115 318Q10 351 -114 319Q-80 223 -57 188Z':'M-82 140Q-74 83 -43 81L48 80Q86 89 83 151L94 263Q-10 293 -91 264Z',-119,74,240,270,horiz(-88,93,...pal),7)
 clip(p)
 if(em){
 for(let i=0;i<17;i++){
 let x=(i-8)*8;stroke(x,203,x*1.9,336,'#78123139',5)
 }
 for(let j=0;j<8;j++)for(let i=-6;i<=6;i++){
 layer(i*25+12*(j%2),131+j*26,.5,.28);blossom(0,0,1,white?['#ffffff','#fad6b5']:['#ffe282','#fa9169']);end()
 }
 box(-89,184,179,23,0,horiz(-79,87,...brass),D,3)
 heart(0,196,.75,ruby[1])
 }else{
 line('M-102 244Q-15 273 104 244M-91 252Q-5 279 100 252',b?'#feae4e':'#14183577',3)
 if(!work&&!white&&m){
 for(let x=-88;x<99;x+=27)stroke(x,79,x,277,'#eee09550',10)
 for(let y=121;y<273;y+=29)stroke(-103,y,130,y,'#8af1e73d',9)
 }
 }
 end()
 if(m){
 path('M-60 90L0 185L53 90Z',vert(98,206,F,'#c7c4d6'),I,4)
 path('M-18 102L16 102L8 125L17 171L0 192L-15 169L-9 122Z',vert(107,179,...ruby),I,3)
 for(let i of [-1,1]){
 layer(0,0,0,i,1)
 path('M45 87L75 111L45 131L59 144L1 201Z',vert(100,196,...pal),I,4)
 line('M10 182L51 144L40 133',work?Y:'#ffffff67',2)
 box(26,207,46,27,3,pal[2],I,3);box(24,203,51,13,2,pal[1],D,1.7)
 end()
 }
 stroke(0,196,0,269,I,3);for(let y of [202,226,249])bolt(-10,y,.96)
 if(work){box(29,164,44,30,4,horiz(28,74,...brass),D,3);heart(51,179,.57,'#c91d38',true)}
 if(white){path('M-38 105L0 116L36 103L39 140L0 128L-39 140Z',vert(104,143,...ruby),I,3);blossom(51,160,.62)}
 }else if(em){
 for(let j=0;j<=13;j++){let x=-56+j*8.7,y=97+38*sin(pi*j/13);oval(x,y,5.6,6.3,rad(x-2,y-2,7,F,'#ffdf99','#c08c66'),0,D,1.35)}
 }else if(b){
 path('M-86 116L-75 70L0 121L68 77L90 117L0 159Z',vert(95,161,...pal),I,5)
 path('M-46 191H49L72 233Q-4 249 -67 234Z',vert(192,241,...pal),D,3)
 for(let x of [-28,28]){bolt(x,136);rope(x,136,x+6,183,-2,F,4);stroke(x+6,175,x+7,186,I,5)}
 }else{
 oval(0,189,53,74,'#ffd882',0,D,3)
 for(let i=0;i<3;i++)rope(-44,165+i*31,44,165+i*31,13,'#ce773c',3)
 }
}
function leg(k,i,p){
 let x=38*i,y=234,knee=p.knee||0
 let foot=i<0?[x-41*knee,391-74*knee]:[x+55*knee,391-74*knee]
 let e=i<0?[x+24*knee,317-18*knee]:[x+61*knee,317-82*knee]
 let d='M'+x+' '+y+' Q'+e[0]+' '+e[1]+' '+foot[0]+' '+(foot[1]-24)
 if(knee>0)d='M'+x+' '+y+'L'+e[0]+' '+e[1]+'L'+foot[0]+' '+(foot[1]-24)
 line(d,I,48);line(d,k==='em'?'#d99162':'#333150',37);line(d,'#d0bef43d',6)
 layer(foot[0],foot[1],0,i,1)
 path('M-23 -40H18L23 -29Q59 -21 54 -3L-25 -2Z',vert(-39,3,'#623840','#352337','#0e101f'),I,5)
 box(-25,-7,81,10,4,'#6d4134',I,3)
 stroke(27,-23,36,-20,'#ffe1aea8',4);mark(k+'foot',0,3);end()
}
function sleeve(k,i,V,cost){
 let [x,y]=V,ax=i*62,ay=137
 let dx=x-ax,dy=y-ay,L=max(1,Math.hypot(dx,dy))
 // Two equal sleeve segments. Bend outward, keep the cuff axis tangent to the forearm.
 let bend=min(78,sqrt(max(36,78**2-L*L*.25))),sg=(dy>=0?1:-1)*i
 let ex=(x+ax)*.5+sg*dy/L*bend,ey=(y+ay)*.5-sg*dx/L*bend
 if(dy<35){ex=(x+ax)/2+i*(59-.07*L);ey=(y+ay)/2+48}
 let pal=flag(k);if(cost==='wedding')pal=k==='em'?['#fff','#fff4dd','#e9c9ca','#b66e76']:['#64698a','#383650','#191939','#0c1324']
 if(V[2]==='pinch'){ex=ax+50;ey=ay+45}
 let d='M'+ax+' '+ay+' Q'+ex+' '+ey+' '+x+' '+y
 let col=grad(ax-22,ay-26,x+15,y+23,...pal)
 line(d,I,53);line(d,col,43)
 let hi='M'+(ax-5)+' '+(ay-12)+' Q'+(ex-3)+' '+(ey-13)+' '+(x-2)+' '+(y-10)
 line(hi,'#fff4c136',4)
 layer(x,y,Math.atan2(y-ey,x-ex))
 line('M-62 15L-49 -8M-52 19L-40 1','#37173061',3)
 box(-41,-24,26,48,6,pal[1],I,3.8)
 stroke(-34,-21,-34,20,cost==='work'?Y:pal[0],4);bolt(-25,12,.73)
 end()
}
function palm(k,i,x,y,style='fist',a=0,thing=null){
 let co=k==='max'?['#fff','#fff7eb','#c1c3db','#656a92']:accent(k)
 layer(x,y,a)
 layer(0,0,0,i,1)
 let gradH=vert(-24,27,...co)
 if(style==='offer'||style==='case'){
 path('M-22 -8Q-5 -16 7 -18Q22 -15 8 -4L32 -5Q48 -8 45 5Q38 25 -1 22Q-23 21 -25 7Z',gradH,I,4.5)
 line('M37 3Q24 10 13 9M31 13L16 15',D,1.8)
 }else if(style==='point'){
 path('M-21 -14Q-10 -27 1 -17L42 -22Q63 -20 51 -9L22 -3Q30 10 16 19Q5 27 -15 18Q-29 8 -21 -14Z',gradH,I,4)
 line('M8 -5L20 -4M11 5L22 4M8 14L18 12',D,2.5)
 }else{
 path('M-23 -6Q-22 -22 -13 -22Q-6 -28 6 -21Q22 -28 25 -4Q30 27 -5 24Q-29 25 -23 -6Z',gradH,I,4.5)
 }
 end()
 mark(k+'wrist'+i,0,0)
 if(thing)thing()
 if(style==='pinch'){
 path('M-24 2Q-26 -17 -12 -20L15 -18Q35 -13 24 6Q18 12 9 6Q5 -5 -6 -3L-12 7',gradH,I,3.4)
 path('M-20 5Q-21 -3 -8 -7L9 -6Q20 -1 12 9L-1 12Q-8 17 -13 12',gradH,I,3.1)
 line('M-13 17L-8 13',D,1.5)
 mark('pinch',13,5.85)
 }
 if(style==='case'){
 path('M-19 5Q-3 2 18 -1Q28 -2 34 -8Q45 -15 46 -2Q43 15 18 19Q-6 27 -19 14',gradH,I,3.5)
 line('M36 4Q30 10 11 10M25 14L6 17',D,1.7)
 }
 if(style==='fist'||style==='wrap'){
 layer(0,0,0,i,1)
 if(style==='wrap')for(let j=0;j<3;j++){let y=-12+j*12;box(3,y-5,22-j,13,6,vert(y-5,y+9,...co),I,2.3)}
 else line('M-8 -20L-7 -9M6 -20L7 -11M17 -18L18 -9',D,2.3)
 path('M-22 9Q-28 -11 -9 -14L6 -13Q16 -9 10 0Q4 3 -2 3L-8 10',gradH,I,3)
 end()
 }
 end()
}
function actor(k,x,y,z,p={}){
 let cost=p.cost||'day',m=k==='max',L=p.L||[-107,221],R=p.R||[109,217]
 let a=p.tilt||0,bob=p.bob??(2.65*sin(t*3.3+(k.length))+3.1*mouthData[k][fr][0])
 let hx=p.hx||0,hy=bob
 if(p.call){
 let i=p.call,V=at(hx,hy,a,i*117,38)
 if(i<0)L=V;else R=V
 }
 layer(x,y,p.rot||0,z)
 if(p.legs)for(let i of [-1,1])leg(k,i,p)
 if(p.veil)path('M-106 -103Q-119 47 -176 326Q-40 356 117 315L114 -42Z','#fffdf5bc',F,4)
 snap(k+cost+'coat',-130,55,266,299,()=>outfit(k,cost),2.12)
 sleeve(k,-1,L,cost);sleeve(k,1,R,cost)
 layer(hx,hy,a)
 snap(k+cost+'face',-176,-231,352,388,()=>portrait(k,cost),2.2)
 face(k,p)
 if(p.decor)p.decor()
 end()
 if(!p.hide)for(let i of [-1,1]){
 let v=i<0?L:R,prop=i<0?p.left:p.right
 if(p.call===i)prop=()=>mobile(k,i)
 palm(k,i,v[0],v[1],v[2]||(prop?'wrap':'fist'),v[3]??(p.call===i?a+i*.05:0),prop)
 }
 end()
 return [x+z*(hx+cos(a)*(p.g||0)*6-sin(a)*53),y+z*(hy+cos(a)*53+sin(a)*(p.g||0)*6)]
}

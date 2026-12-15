const grassColors=['#302109','#61500d','#85800a','#af9f09','#d4bd16','#e8d62a','#ffe950','#ffed88']

function tuft(x,y,s,num=24,wind=0) {
  shade(x,y,22*s,5*s,'#251006ae')
  for (let i=0;i<num;i++) {
    let b=r(-1,1),a=x+r(-10,10)*s,t=y+r(-3,3)*s,h=s*r(8,42),X=a+(b*h*1.6+wind*s),Y=t-h*(1-b*b*.88),k=b*r(-9,7)*s
    let w=r(.5,3)*s,idx=floor(r(0,6))
    let p=new Path2D()
    p.moveTo(a,t)
    p.quadraticCurveTo((a+X)/2+k,Y-abs(b)*h*.32,X,Y)
    p.quadraticCurveTo((a+X)/2+k+w*.27,Y-abs(b)*h*.32+abs(b)*w,a+w,t)
    path(p,grad(a,t,X,Y,grassColors[max(0,idx-2)],grassColors[idx+1],grassColors[idx+2]))
  }
}

function blossom(x,y,s,white,detail) {
  layer(x,y,r(-.28,.28),s)
  let tones=white?['#f0b875','#ffecd4','#fff6ed','#fffff5']:['#8a220c','#ce1904','#f12a0a','#ff430b']
  for (let i=0;i<5;i++) {
    let a=i*tau/5
    daub(5.8*cos(a),3.4*sin(a)-2,5.4,3.6,tones[i===1?1:2+(i%2)],a*.04,9,.22)
  }
  daub(0,0,2.5,1.5,white?'#ffb300':'#681711')
  if (detail) {
    for (let i=0;i<8;i++)daub(r(-5,5),r(-2,1),r(.28,.85),.55,pick(white?['#c85d07','#fe8e13']:['#561407','#fb792c']))
  }
  end()
}

function poppy(x,y,s,h,white=false) {
  let u=x+r(-11,10)*s,v=y+h
  twig(u,v,x,y-3,2*s,r(-6,5)*s,grad(x,y,u,v,'#442206','#342900','#8e831e'))
  for (let j=0;j<4;j++) {
    let t=r(.25,.86),a=mix(x,u,t),b=y+t*h
    twig(a,b,a+r(-15,16)*s,b-r(4,15)*s,5*s,r(-3,2),pick(['#767307','#898b0a','#444609']))
  }
  blossom(x,y,s,white,s>.72)
}

function meadow() {
  seed(472)
  let verge=new Path2D()
  verge.moveTo(-10,376)
  verge.lineTo(912,405)
  for (let x=912;x>=-10;x-=2)verge.lineTo(x,profile(lip,x)-1)
  path(verge,vert(380,577,'#c48331','#ffc951','#efb737','#71630e','#594b14'))
  for (let i=0;i<4200;i++) {
    let x=r(-10,904),y=r(375,457)+sin(x*.018)*8
    let k=noise(x/36,y/12)
    let col=k>.18?['#d88229','#efa239','#ffcf54','#ffdf78']:['#473414','#575022','#766329','#928124','#aa982a']
    daub(x,y,r(1,7),r(2,6),pick(col),r(-1,1))
  }
  for (let i=0;i<720;i++) {
    let x=r(-2,894),y=r(363,425)+.024*x;
    let white=noise(x*.021,y*.065)>.07&&x>40&&x<608;
    if (noise(x*.03,y*.042)>.02)poppy(x,y,r(.29,.76),r(10,35),white)
  }
  for (let j=0;j<200;j++) {
    let x=r(167,547),y=r(375,443)+sin(x/28)*8
    blossom(x,y,r(.28,.74),rand()>.07,false)
  }
  // sunlit heads of wild oats behind the poppies
  for (let i=0;i<5500;i++) {
    let x=r(-5,901),y=profile(lip,x)-r(-2,185)
    if (y<451+(x-566)*.08||y>profile(lip,x)+3)continue
    let a=r(-6,6),h=r(5,16),k=noise(x*.03,y*.06)
    let col=y>profile(lip,x)-75+k*18?pick(grassColors.slice(0,6)):pick(['#fff5a1','#f5aa21','#d38324','#ffdf50','#ffef89'])
    twig(x,y,x+a,y-h,r(.6,1.98),r(-2,2),col)
    if (rand()<.24)daub(x+a,y-h,r(1,3),r(1,5),pick(['#ffe978','#fff3ad','#b17017','#fff8df']),a*.05)
  }
  c.fillStyle=vert(362,547,'#f4aa7429','#ffe08814','#ffd04572','#f2c04a00')
  c.fillRect(0,362,W,185)
  for (let i=0;i<2450;i++) {
    let x=r(348,908),y=r(438,560)
    if (y>profile(lip,x)-50||y<427+44*noise(x*.007)*.5)continue
    let h=r(3,13)
    twig(x,y,x+r(-3.5,3.5),y-h,r(1.2,3.2),1,pick(['#fff3ad72','#ffdb67a0','#ffae335d','#ffe96672']))
  }
  for (let i=0;i<92;i++) {
    let x=r(331,893),y=r(469,534)
    if (y>profile(lip,x)-60)continue
    daub(x,y,r(1,4),r(1,5),pick(['#fffcefdb','#ffe97dcc','#ffeaba72']))
  }
  seed(87)
  for (let j=0;j<210;j++) {
    let x=r(-8,201),y=r(438,477)+noise(x*.04)*9
    daub(x,y,r(4,14),r(4,11),pick(['#533728','#824624','#3b3022','#63621c','#724327','#e0a442','#8b7138']))
  }
  for (let i=0;i<85;i++) {
    let x=r(385,900),y=profile(lip,x)-r(-4,14)
    tuft(x,y,r(.48,1.25),17)
  }
  seed(681);for (let i=0;i<164;i++) {
    let x=r(-14,904),y=profile(lip,x)-r(-6,39)
    tuft(x,y,r(.48,1.32),13)
  }
  for (let i=0;i<65;i++) {
    let x=r(347,899),y=profile(lip,x)-r(48,120)
    if (y>438&&y<540)poppy(x,y,r(.4,.83),r(25,72))
  }
  for (let [x,y,s,h] of [[31,406,1.56,57],[57,423,.82,34],[579,473,1.53,70],[564,478,1,34],[730,478,1.58,89],[711,507,1.17,61],[758,500,1,52],[852,518,1.44,90],[715,508,.94,65],[584,472,1.1,80],[737,477,1,68],[879,502,1.02,57],[835,550,.9,54]])poppy(x,y,s,h)
}

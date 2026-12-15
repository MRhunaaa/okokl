const mineral={
  salt:['#915e3d','#c6986c','#f2d3aa','#fff4d7','#fffff5'],
  pearl:['#71452e','#b78f80','#e1c6b9','#fff3eb','#fffcfb'],
  honey:['#804114','#b66413','#e99a26','#ffbb37','#ffdc67'],
  dust:['#613317','#a35f37','#cc8344','#eda452','#ffcd88'],
  loam:['#30170d','#482416','#653718','#904b24','#aa663c'],
  shale:['#40251d','#664439','#825c4a','#9f7968','#b9917c'],
  gold:['#9c5731','#d59653','#f6be76','#ffe197','#fff0be']
}

function stone(x,y,a,b,type='salt',shadow=true) {
  let m=mineral[type],ang=r(-.46,.46);
  if (shadow)shade(x-a*.35,y+b*.57,a*1.5,b*.69,'#321207c7',-.05)
  layer(x,y,ang)
  let pts=[],n=floor(r(7,12));
  for (let i=0;i<n;i++) {
    let q=i*tau/n+r(-.14,.14)
    pts.push([Math.sign(cos(q))*pow(abs(cos(q)),.8)*a*r(.74,1.14),sin(q)*b*r(.81,1.09)])
  }
  let p=poly(pts,grad(-a,b,a,-b,m[0],m[2],m[4]))
  clip(p)
  let u=r(-.64,-.15)*a,v=r(-.5,.1)*b,k=r(.25,.69)*a,l=r(.17,.69)*b
  poly([[u,v],[k,l],[a*1.2,-b*.37],[a,-b*1.5],[-a,-b*1.3]],grad(0,b,0,-b,m[2],m[4]))
  poly([[-a*1.3,-b*.36],[u,v],[u+a*.28,b*1.35],[-a*1.3,b]],grad(-a,0,0,b,m[2],m[1],m[0]))
  poly([[k,l],[a*1.1,-b*.45],[a*1.24,b],[k*.74,b*1.2]],m[3])
  if (a>25) {
    let old=state
    for (let i=0;i<93;i++) {
      let X=r(-a,a),Y=r(-b,b)
      daub(X,Y,r(1,6),r(1,5),pick([m[0]+'40',m[1]+'3c',m[3]+'46',m[4]+'35']))
    }
    for (let i=0;i<6;i++)fissure(r(-a,a),r(-b,b),r(-.7,1.6),r(1,4),r(.61,1.42),m[0]+'70')
    state=old
  }
  if (a>7) {
    fleck(-a,-b,a,b,9,[m[1]+'42',m[4]+'71'],.1*a)
    stroke(u,v,u+a*.35,v-b*.5,m[4]+'99',.55)
  }
  end()
  end()
}

function region(a,b) {
  let p=new Path2D()
  p.moveTo(-15,profile(a,-15))
  for (let i=-15;i<=911;i+=2)p.lineTo(i,profile(a,i)+noise(i*.26)*2)
  for (let i=911;i>=-15;i-=2)p.lineTo(i,profile(b,i)+noise(i*.26)*2)
  p.closePath()
  return p
}

function fissure(x,y,a,d,w,col) {
  for (let j=0;j<8;j++) {
    let X=x+cos(a+r(-.8,.8))*d*r(.3,1.7),Y=y+sin(a+r(-.75,.75))*d
    stroke(x,y,X,Y,col,w*(1-j*.115))
    x=X
    y=Y
    if (j===3&&w>1.3)fissure(x,y,a-1,d*.6,w*.53,col)
  }
}
// Clip a local cell by each of its neighbors' bisectors for chipped limestone.
function faults() {
  const foot=[[-20,854],[230,849],[343,910],[409,900],[491,926],[578,958],[682,1032],[741,1085],[823,1111],[866,1167],[912,1177]]
  clip(region(chalk,foot))
  let sites=[]
  for (let j=0;j<610;j++) {
    let x=r(-15,925),y=r(708,1200)
    if (y<profile(chalk,x)-40||y>profile(foot,x)+40)continue
    sites.push([x,y])
  }
  for (let [x,y] of sites) {
    let pts=[[-60,-60],[60,-60],[60,60],[-60,60]]
    for (let [u,v] of sites) {
      let a=u-x,b=v-y,h=.5*(a*a+b*b)
      if (h===0||h>4400)continue
      let arr=[],dot=([l,m])=>l*a+m*b-h
      for (let i=0;i<pts.length;i++) {
        let A=pts[i],B=pts[(i+1)%pts.length],p=dot(A),q=dot(B)
        if (p<=0)arr.push(A)
        if (p*q<0)arr.push([mix(A[0],B[0],p/(p-q)),mix(A[1],B[1],p/(p-q))])
      }pts=arr
    }
    if (pts.length<3)continue
    const shadow=clamp((x-376-(y-814)*.36)/84+noise(x/44,y/44)*.18)
    const rgb=blend([255,220,156],[130,94,77],shadow),tone=(v)=>'rgb('+rgb.map(z=>z*v).join(',')+')'
    let k=r(.9,1.105)
    layer(x,y)
    alpha(r(.54,.88))
    let cell=poly(pts,grad(-11,25,8,-16,tone(k*.84),tone(k),tone(k*1.1)),'#4827113b',r(.15,1.18))
    clip(cell)
    for (let i=0;i<pts.length;i++) {
      let A=pts[i],B=pts[(i+1)%pts.length]
      if (r()<.41)poly([A,B,[A[0]*r(.35,.94),A[1]*r(.2,.79)]],pick(['#3f160c28','#fff8df26','#61361918']))
    }
    fleck(-22,-20,20,27,24,['#ffedc527','#5d372318','#fcda9c29'],2)
    end()
    end()
  }
  for (let i=0;i<53;i++) {
    let x=r(10,897),y=r(profile(chalk,x),profile(foot,x))
    if (r()<.48)fissure(x,y,r(0,pi),r(2,6),r(.36,1.42),'#4927177e')
    else daub(x,y,r(1,5),r(2,6),'#2c130dc4',r(-1,1))
  }
  for (let i=0;i<580;i++) {
    let x=r(-8,910),y=r(profile(chalk,x),profile(foot,x))
    daub(x,y,r(1.2,12),r(1.5,13),pick(x>420?['#3820151b','#c18d6d2b','#4c2b222d']:['#fff5bf3c','#d2782e21','#ffc87941']))
  }
  shade(459,869,80,119,'#34172380',-.57)
  shade(838,1127,155,90,'#3013108f')
  end()
}

function earthDetail() {
  seed(67)
  let wall=region(lip,chalk)
  clip(wall)
  for (let i=0;i<5120;i++) {
    let x=r(-5,910),y=r(523,1030),a=r(.36,3.2)
    if (y<profile(lip,x)||y>profile(chalk,x))continue
    let isLit=x<409&&x>113&&y>profile(seam,x)
    let col=pick(isLit?['#fff29b88','#ffe18977','#e9833456','#9145176b','#73360d66']:['#2c0e0a55','#f69c5c49','#d8855341','#4c271866','#d3865c58'])
    daub(x,y,a,a*r(.4,1.9),col,r(-.65,.65))
  }
  for (let i=0;i<107;i++) {
    let x=r(-8,910),y=r(profile(lip,x),profile(chalk,x));
    fissure(x,y,r(1.1,2.3),r(1,5),r(.45,1.9),'#240a0769')
  }
  for (let top of [seam,chalk]) {
    for (let x=-8;x<(top===seam?475:900);x+=r(3,12)) {
      let y=profile(top,x)
      shade(x,y,r(9,24),r(2,9),'#2b0c089a',r(-.26,.26))
      daub(x,y+r(-4,2),r(1,7),r(1,4),'#1b07069f')
    }
  }
  for (let i=0;i<540;i++) {
    let x=r(0,903),y=r(profile(lip,x),profile(chalk,x)),a=r(.44,2.7)
    daub(x,y,a*.93,a*r(.6,1.5),pick(['#f3c1a4a9','#f5b2738c','#ffe9d7ce','#511f0a88','#ffc78b7c']))
  }
  end()
  faults()
  let lane=region([[-10,839],[220,842],[325,907],[419,899],[544,954],[706,1058],[905,1164]],flat(1300))
  clip(lane)
  for (let i=0;i<10700;i++) {
    let x=r(-4,910),y=r(842,1290),t=r(.55,5.4),k=profile(bank,x);
    let bright=y<k&&abs(x-y+517)<142
    let col=bright?pick(['#ffefb1a4','#ee933466','#fffcdaae','#cf783452','#fff6cf95','#ffca6a9e']):pick(['#38150d84','#5428178d','#ffc58380','#ffd08e57','#cf7e486b','#e7a57360'])
    daub(x,y,t*r(.6,1.48),t*r(.18,.68),col,r(-.5,.41),7)
  }
  for (let i=0;i<580;i++) {
    let x=r(10,889),y=r(837,1290),t=r(.7,3.4);
    daub(x-1,y+1,t*1.2,t*.8,'#451c0fab')
    daub(x,y,t,t*.64,pick(['#f4c89b','#fff4d7','#e1934b','#602b15']))
  }
  end()
  // Undercut foreground ledge and ochre crust
  path('M225 841Q292 852 361 945C420 949 404 1084 463 1134L503 1208Q430 1182 405 1086L353 955Z','#441d1390')
  path('M247 857C334 890 323 925 380 954C411 986 413 1087 455 1127L485 1194Q418 1169 383 1057L344 962Z',grad(437,1017,354,1058,'#fff7d7','#ffc46a','#b55f26'))
  for (let i=0;i<440;i++) {
    let y=r(948,1166),x=376+(y-968)*.43+r(-33,11)
    daub(x,y,r(1,6),r(1,5),pick(['#ffdeb1ac','#dc7c2987','#fff3c4dd','#fff7dae6']))
  }
  let save=state
  for (let i=0;i<140;i++) {
    let x=r(251,390),y=851+.83*(x-250)+r(-11,11)
    daub(x,y,r(1,6),r(1,5),pick(['#843814ba','#d07b43d2','#ffc683ab','#fff3bbad']))
  }
  for (let i=0;i<360;i++) {
    let y=r(904,1280),x=y-518+r(-114,74)
    if (y>profile(bank,x))continue
    daub(x,y,r(2,8),r(.9,3),pick(['#fffae2cc','#fffdf0d6','#fff9cbc6','#ffc170a9','#fff7ca80']),r(-.4,.24))
  }
  state=save
  shade(504,1064,104,38,'#3f1d1437',.03)
  shade(725,1159,69,18,'#37131aa2',.18)
  for (let [x,y,a,b,m] of [[275,854,6,6,'loam'],[451,918,46,29,'shale'],[441,979,17,13,'salt'],[456,989,8,6,'honey'],[571,949,18,12,'dust'],[761,1051,55,41,'shale'],[840,1139,32,29,'shale'],[92,997,58,40,'loam'],[412,701,12,10,'honey'],[310,1267,21,14,'loam']])stone(x,y,a,b,m)
  for (let [x,y,a,b] of [[721,996,10,15],[750,991,6,6],[761,997,10,11],[787,1059,11,9],[842,1106,6,8],[866,1139,7,6]]) {
    shade(x,y,a*2,b*1.8,'#3317098e')
    daub(x,y,a*.72,b*.74,'#2c160ddc',.44,13,.15)
  }
  for (let i=0;i<31;i++) {
    let u=r(-1,1),v=r(-1,1)
    if (u*u+v*v<1.05)stone(454+u*49,918+v*26,r(4,16),r(3,12),'shale',false)
  }
  for (let i=0;i<24;i++)stone(r(733,834),r(1151,1181),r(3,10),r(2,7),pick(['shale','shale','pearl']))
  for (let i=0;i<53;i++) {
    let x=r(688,891),y=profile(chalk,x)+r(7,72)
    daub(x,y,r(1,7),r(1,12),pick(['#f4c19438','#36180c52','#481d1150','#efb98e36']),r(-.3,.7))
  }
  for (let [x,y] of [[737,1058],[797,1065],[836,1116],[715,1003],[764,971],[543,917],[501,861]]) {
    fissure(x,y,r(.9,1.9),r(2,5),1.76,'#29170c94')
  }
  for (let i=0;i<110;i++) {
    let x=r(701,866),y=r(997,1110)
    if (y<profile(chalk,x)||y>profile(chalk,x)+85)continue
    daub(x,y,r(.44,2.7),r(1.1,3.7),pick(['#33140859','#f5ba6f5a','#c8804278']))
  }
  shade(77,846,68,14,'#36180cc5')
  tuft(78,848,1.16,23)
  stone(40,852,20,14,'salt')
}

function rubble() {
  seed(1341)
  const mound=path('M14 544Q54 495 117 486L175 466Q205 453 239 450Q267 453 297 466Q356 464 397 502L422 555Q400 571 377 566C282 592 236 574 168 583Q89 585 14 544Z',grad(251,456,219,580,'#ffe6a9','#d88c3c','#f1ba6e','#9c581f'))
  clip(mound)
  for (let j=0;j<52;j++) {
    let x=r(39,407),y=r(450,589)
    daub(x,y,r(14,49),r(8,31),pick(['#72360c8e','#f298499d','#ffe9a9a3','#ad581e9c','#fff9d272']),r(-.8,.5))
  }
  for (let [x,y,a,b] of [[105,515,48,33],[186,558,63,28],[253,546,52,32],[315,513,44,26],[364,539,61,41]])stone(x,y,a,b,pick(['gold','gold','dust']))
  for (let j=0;j<740;j++) {
    let x=r(33,430),y=r(441,583)
    daub(x,y,r(1,5),r(1,4),pick(['#ffda9677','#fffff9de','#ffffe9bd','#a8591d56','#ffefb4a2']))
  }
  end()
  for (let j=0;j<140;j++) {
    let x=r(28,410),v=profile([[20,538],[91,499],[151,477],[238,452],[349,485],[406,526]],x),y=r(v,min(v+51,571)),a=r(2,12)
    stone(x,y,a,a*r(.55,1.2),pick(['loam','loam','honey','salt','salt','pearl','gold','salt','dust']))
  }
  for (let [x,y,a,b,m] of [[180,489,17,16,'pearl'],[232,488,14,14,'honey'],[321,483,21,14,'salt'],[363,531,17,12,'salt'],[434,519,10,13,'salt'],[149,578,14,10,'salt'],[246,550,11,9,'loam'],[157,506,12,12,'loam'],[123,565,14,10,'salt'],[104,536,16,12,'pearl'],[405,558,9,10,'gold']])stone(x,y,a,b,m)
  for (let i=0;i<77;i++) {
    let x=r(79,431),y=profile(lip,x)+r(-25,36)
    daub(x,y,r(.6,3.1),r(.6,2.7),pick(['#fff8e1','#ffffe4','#753112','#ffe9c7']))
  }
  let before=state
  for (let i=0;i<22;i++) {
    let x=r(2,56)
    twig(x,525,x+r(-18,17),r(476,505),r(.6,3.2),r(-8,8),pick(grassColors.slice(1,7)))
  }
  state=before
  for (let [x,y,s] of [[15,582,1.3],[49,548,.9],[4,677,1.32],[757,735,1.28],[801,754,1.5],[852,781,1.58],[816,760,1.34],[895,794,1.68]])tuft(x,y,s,39)
}

function looseStones() {
  seed(130)
  for (let [x,y,X,Y,n,a,b] of [[230,1007,350,1038,18,5,14],[333,1103,463,1203,39,4,14],[63,1111,194,1186,24,6,20],[56,1194,155,1221,14,6,21],[233,1172,465,1217,16,4,12],[219,1244,465,1273,11,3,10],[38,1281,110,1298,6,7,20],[242,907,308,976,9,5,13],[664,633,855,676,11,5,14]]) {
    let rocks=[]
    for (let i=0;i<n;i++) {
      let t=rand(),w=r(a,b);rocks.push([mix(x,X,t)+r(-22,25),mix(y,Y,t)+r(-16,15),w,r(.54,1.03)*w,pick(['salt','salt','pearl','honey','honey','loam','salt'])])
    }
    rocks.sort((a,b)=>a[1]-b[1]).forEach(s=>stone(...s))
  }
  for (let [x,y,a,b,m] of [[102,1153,23,18,'salt'],[135,1148,21,17,'pearl'],[155,1115,22,17,'honey'],[191,1150,16,12,'pearl'],[95,1224,19,14,'pearl'],[276,983,12,14,'pearl'],[294,1049,20,15,'salt'],[431,1168,17,15,'salt'],[373,1185,16,12,'gold'],[504,1218,18,14,'salt'],[308,937,13,7,'loam']])stone(x,y,a,b,m)
  stone(303,1079,20,15)
  stone(114,1062,19,12,'pearl')
  stone(113,1193,22,16,'pearl')
}

function margins() {
  seed(110)
  for (let p of ['M-5 650C31 715 21 834 36 917Q45 1050 67 1182L-12 1220Z','M903 1040Q887 1154 834 1254L889 1305 910 1300Z']) {
    let cl=path(p,horiz(-2,76,'#6e3218','#8c4d23','#5c2816','#552515'),'#482415',2)
    clip(cl)
    for (let i=0;i<1900;i++) {
      let x=r(-11,86),y=r(651,1290)
      daub(rand()<.73?x:830+x,y,r(.5,5),r(1,13),pick(['#ff995535','#ed965c35','#4319098a','#4c1a0e77']),r(-.5,.5))
    }
    end()
  }
  for (let [x,y,s] of [[612,1163,1.84],[596,1160,1.68],[600,1171,1.61],[629,1173,1.54],[647,1179,1.09],[870,1284,1.95],[889,1285,1.8],[9,1243,1.65],[2,1288,1.37],[13,687,1.2]])tuft(x,y,s,28)
  for (let [x,y,h,a] of [[600,1168,75,.34],[620,1168,66,.85],[646,1173,64,.88],[18,1276,62,1.2],[875,1289,73,1.1],[833,781,62,.95],[787,757,56,1.28]]) {
    for (let i=0;i<19;i++) {
      let u=x+r(-18,18),v=y+r(-7,3),X=u+r(-1.12,1.12)*h*a,Y=v-r(.16,.97)*h+abs(u-X)*.44
      twig(u,v,X,Y,r(1.35,3.4),r(-12,15),grad(u,v,X,Y,'#37290c',pick(grassColors.slice(1,6)),pick(grassColors.slice(4))))
    }
  }
  for (let i=0;i<12;i++) {
    let x=r(0,54)
    rope(x-18,r(1200,1277),x+54,r(1190,1258),-45,pick(['#302909','#766310','#22230b']),r(1,3))
  }
}

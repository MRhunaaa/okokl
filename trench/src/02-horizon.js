function cloud(x,y,size) {
  layer(x,y,0,size)
  const clumps=[[-94,0,19],[-66,-7,26],[-42,-17,34],[-10,-12,32],[17,-31,44],[46,-19,36],[69,-4,25],[91,-5,14]];
  for (let j=0;j<2;j++)for (let [u,v,s] of clumps) {
    alpha(j?1:.39)
    let dye=j?vert(v-s,v+s,'#fffaf1','#fff4ee','#eee5e9','#bab9da'):vert(-50,28,'#fff2edaa','#9aa6d999')
    for (let i=0;i<35;i++) {
      let a=r(0,tau),d=r(.18,.9)*s,h=s*r(.12,.43);
      daub(u+d*cos(a),v+d*sin(a)+10-j*10,h,h*.87,dye,0,13,.08)
    }
    fleck(u-s,v-s,u+s,v+s,46,['#fff4df21','#ffffff19','#f1e9fa25'],4)
  }
  alpha(.43)
  for (let i=0;i<230;i++) {
    let [u,v,s]=pick(clumps),a=r(-pi,pi),d=r(.75,1.12)*s
    let px=u+cos(a)*d,py=v+sin(a)*d,t=r(1,7)
    daub(px,py,t*1.2,t,pick(py<0?['#fffef5b4','#ffece9af','#fffdfa90']:['#a4abd962','#aea1c84d','#f0e0de7a']))
  }
  end()
}

function village() {
  layer()
  alpha(.89);
  path('M-8 246L-8 202 14 187 23 155 32 150 43 187 63 166 69 124 85 124 88 175 105 172 109 119 138 125 141 191 179 220 186 253Z',vert(125,252,'#e6c9cb','#f0d3be','#deb997'))
  path('M74 128L89 118 101 146 109 121 133 126 130 178 64 179Z','#e5c9b1')
  path('M89 121L104 121 106 163 89 164Z','#997d97')
  path('M76 122L91 75 97 86 107 86 110 79 131 125Z',horiz(70,131,'#877dac','#a09bbe','#d2b9bd'))
  path('M70 128L81 128 81 171 77 166ZM111 128L122 131 117 170 112 157ZM87 181L100 178 101 229 88 231ZM19 187L21 149 31 150 37 191Z','#a5879e')
  for (let [x,y,s] of [[-20,198,.56],[13,222,.81],[171,225,.78],[63,239,.52]]) {
    layer(x,y,0,s)
    path('M8 -4L80 -7 85 46 7 54Z','#edccae')
    path('M0 -2L15 -29 70 -31 85 0Z','#ae7184')
    path('M11 0L17 -11 19 20 11 21ZM34 18L34 7Q42 -1 46 9L46 19ZM70 2L72 34 62 33 62 3Z','#787496')
    end()
  }
  for (let [x,y] of [[19,190],[55,181],[80,162],[86,205],[118,128],[107,175],[125,180],[24,228],[38,225]]) {
    path('M'+x+' '+y+'l1 -9 4 -2 1 11Z','#66537da1')
  }
  for (let i=0;i<27;i++) {
    let x=r(2,135),y=r(x<59?171:121,227)
    stroke(x,y,x+r(-2,1),y+r(1,14),pick(['#fff2d788','#dca99788','#65557c99']),r(1,4))
  }
  end()
}

function snag(x,y,s,lean) {
  layer(x,y,lean,s)
  const bark=pick(['#504062','#5a4358','#5e3941','#453041']);
  function branch(u,v,t,len,w,l) {
    let X=u+sin(t)*len,Y=v-cos(t)*len;
    let q=r(-.084,.084)*len;
    let trunk=new Path2D()
    trunk.moveTo(u,v)
    trunk.quadraticCurveTo((u+X)*.5+q,(v+Y)*.5,X,Y)
    line(trunk,bark,w*.57)
    twig(u,v,X,Y,w,q,bark)
    twig(u+1,v,X+1,Y,w*.37,q,'#b8928e98')
    if (l>0) {
      branch(mix(u,X,.54)+q*.45,mix(v,Y,.54),t+pick([1,-1])*r(.42,1.12),len*r(.43,.95),w*.56,l-1)
      branch(X,Y,t+r(-.15,.15),len*.76,w*.79,l-1)
      if (l>2)branch(X,Y,t+r(-.68,.72),len*.62,w*.5,l-2)
    }
  }
  branch(0,0,0,53,9,4)
  end()
}

function rail(x,y,X,s) {
  let length=54*s;
  for (let j=0;j<3;j++) {
    let v=y-s*(5+8*j)
    stroke(x,v,X,v+r(-3,2),'#54404a',6*s)
    stroke(x,v-2*s,X,v-2*s,'#c79165',1.5*s)
  }
  for (let u=x;u<=X+5;u+=r(.7,1.1)*length) {
    stroke(u,y,u-2,y-r(28,36)*s,'#4d3943',5*s)
    stroke(u-1,y-5,u-3,y-32*s,'#bf8f66',1.6*s)
  }
}

function horizon() {
  seed(45)
  c.fillStyle=vert(0,315,'#1670d9','#1686e8','#70b2f7','#ffecdb')
  c.fillRect(0,0,W,510)
  cloud(147,-6,1.34)
  cloud(803,29,1.1)
  cloud(643,67,.85)
  cloud(187,185,.89)
  cloud(882,213,.61)
  seed(806)
  village()
  for (let i=0;i<175;i++) {
    let x=r(-10,912),y=251-38*Math.exp(-((x-221)**2)/3400)+r(-17,16);
    for (let j=0;j<45;j++) {
      let u=x+r(-24,24),v=y+r(-12,15)+j*.35,t=r(2,7)
      daub(u,v,t,t*1.3,pick(v-y<3?['#729078','#707d75','#a19e68','#698381']:['#44475f','#405671','#426269','#6f735c']),0,7)
    }
  }
  for (let i=0;i<1040;i++) {
    let x=r(0,914),y=r(253,281)
    daub(x,y,r(2,10),r(3,13),pick(['#48476062','#50687795','#5e704d8b','#5f733f8e','#3d4a6f66']))
  }
  for (let i=0;i<31;i++)snag(r(679,910),r(286,309),r(.27,.56),r(-.26,.21))
  for (let [x,y,s,a] of [[173,274,.91,-.35],[254,288,1.18,-.22],[262,290,.86,.16],[801,305,.93,-.14],[816,307,1.03,.11]])snag(x,y,s,a)
  seed(22)
  for (let i=0;i<960;i++) {
    let x=r(-8,920),y=r(226,276)
    if ((x>733 && x<878)||y<255&&x<140)continue
    daub(x,y,r(.4,3),r(1,4),pick(['#d6bd6577','#aaae658e','#38446680','#81a55d75']))
  }
  c.fillStyle=vert(61,316,'#bdc0fc00','#d1c4ec44','#9cbaf066')
  c.fillRect(0,62,W,258)
  c.fillStyle=vert(281,464,'#daa367','#ffcf55','#d58232','#775020')
  c.fillRect(0,281,W,229)
  for (let j=0;j<19;j++) {
    let y=278+j*6;
    for (let i=0;i<370;i++) {
      let x=r(-12,904),v=y+r(-3,3)+sin(x/55+y*.2)*3;
      daub(x,v,r(2,9),r(1,4),pick(['#ffde5b80','#a9552744','#ffed9677','#e18e3579','#ffd24c9c']),r(-.25,.22))
    }
  }
  layer()
  alpha(.87)
  rail(-22,285,100,.43)
  rail(145,292,237,.59)
  rail(237,299,284,.43)
  rail(677,322,790,.93)
  rail(821,322,917,1)
  end()
  c.fillStyle=vert(250,408,'#d6c5ff00','#ffd57040','#ffd47a22')
  c.fillRect(0,250,W,158)
  for (let i=0;i<1700;i++) {
    let x=r(0,W),y=r(296,395),h=r(2,12)
    twig(x,y,x+r(-5,5),y-h,r(.3,2),1,pick(['#9c561b80','#fbf39988','#cd923482','#ecaf4477']))
  }
  wireFence()
}

function wireFence() {
  let posts=[[-30,293],[34,295],[92,306],[203,304],[264,311],[335,308],[459,324],[513,333],[551,335],[616,323],[696,333],[774,332],[843,337],[933,342]]
  for (let i=1;i<posts.length;i++) {
    let [x,y]=posts[i-1],[X,Y]=posts[i]
    for (let k=0;k<4;k++) {
      let v=y+11+k*21,V=Y+11+k*21;
      rope(x,v,X,V,3,'#64302699',.94)
      for (let t=.1;t<1;t+=r(.28,.43)) {
        let u=mix(x,X,t),l=mix(v,V,t)+1;
        stroke(u-2,l+3,u+2,l-4,'#56291f99',.8)
        stroke(u-2,l-3,u+3,l+3,'#712f2090',.86)
      }
    }
    layer(X,Y,r(-.05,.05))
    path('M-4 98L-2 2Q1 -3 4 2L3 108Z',horiz(-4,4,'#46241b','#74402f','#ca8750','#794526'))
    stroke(0,2,2,88,'#451f244a',1)
    end()
  }
}

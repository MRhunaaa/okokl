// Constrained cloth ribbon with pinned hoist and several coupled wind modes.
// The artwork, edge seams, normals and fold shadows use the same deformed grid.
const upper=[[0,49],[.15,58],[.30,56],[.45,67],[.57,69],[.76,103],[.92,106],[1,118]]
const lower=[[0,303],[.21,298],[.42,311],[.62,311],[.81,334],[.96,342],[1,347]]
// Damped spring lattice. The rest state is the measured billow. Gravity is
// balanced by the hoist in that state. Integrate deviations around it.
function silkGrid(t) {
  const m=42,n=25,stride=m+1,size=stride*(n+1),dz=new Float32Array(size),velocity=new Float32Array(size)
  const steps=Math.ceil(abs(t)*36),dt=abs(t)/max(1,steps)
  for (let step=1;step<=steps;step++) {
    for (let j=0;j<=n;j++)for (let i=1;i<=m;i++) {
      const k=j*stride+i,u=i/m,v=j/n,time=step*dt
      let d=dz[k-1]+dz[i===m?k:k+1]+dz[j===0?k:k-stride]+dz[j===n?k:k+stride]-4*dz[k]
      let wind=(55*sin(13*u-3.5*v-3*time)+24*cos(25*u+3*v-4*time))*u
      velocity[k]+=(wind+d*182-dz[k]*6-velocity[k]*3.7)*dt
    }
    for (let k=0;k<size;k++)dz[k]+=velocity[k]*dt
  }
  return (u,v)=>{
    let x=clamp(u)*m,y=clamp(v)*n,i=min(m-1,floor(x)),j=min(n-1,floor(y)),k=i+j*stride;
    return mix(mix(dz[k],dz[k+1],x-i),mix(dz[k+stride],dz[k+stride+1],x-i),y-j)
  }
}
let ripple=()=>0

function drape(u,v,t) {
  const wave=(k,l)=>sin(u*k-v*l-t)-sin(u*k-v*l)
  let f=ripple(u,v),z=f+9*sin(17*u-3*v)+4*sin(29*u+v*4)+7*u*wave(14,3)+3*u*wave(25,-4)
  let x=mix(303+11*v,696-10*sin(v*pi)-4*v,u)+u*(1-u)*z*.67+2*u*wave(10,4)-f*.42;
  let y=mix(profile(upper,u),profile(lower,u),v)+sin(pi*v)*(2*sin(12*u-1)-3*u)+4*u*wave(9,1.5)+f*.85
  return [x,y,z]
}

function flag(t) {
  seed(680)
  ripple=silkGrid(t)
  path('M306 479L296 302 279 54Q271 26 286 26Q305 23 305 36L329 477Z',grad(298,180,321,179,'#3c1b0b','#99552e','#bf763a','#e59550','#713a21','#341b11'),ink,2.2)
  layer(293,29,-.052)
  for (let i=0;i<80;i++) {
    let x=r(-10,9),y=r(0,430)
    stroke(x,y,x+r(-2,1),y+r(9,79),pick(['#2a140d66','#ffc06b7f','#542715a6']),r(.35,1.25))
  }
  for (let y of [22,269]) {
    layer(0,y,-.09)
    path('M-15 10Q-17 -2 -13 -5Q1 -8 15 -5L17 5Q-3 1 -15 10Z',horiz(-16,16,'#191420','#765247','#e1b777','#3c2218','#211924'),'#271819',1.6)
    line('M-15 3Q-11 -3 14 -2','#ffe7b7aa',1.3)
    line('M-11 6Q-15 0 12 7L24 1','#382021',4)
    line('M-10 3Q-5 3 9 7L22 1','#ca967b',1.3)
    end()
  }
  end()
  const map=(u,v)=>drape(u,v,t).slice(0,2)
  function panel(a,b,d,e) {
    let p=new Path2D()
    p.moveTo(...map(a,d))
    for (let i=1;i<=112;i++)p.lineTo(...map(mix(a,b,i/112),d))
    for (let i=1;i<=40;i++)p.lineTo(...map(b,mix(d,e,i/40)))
    for (let i=111;i>=0;i--)p.lineTo(...map(mix(a,b,i/112),e))
    for (let i=39;i>=0;i--)p.lineTo(...map(a,mix(d,e,i/40)))
    p.closePath()
    return p
  }
  let whole=panel(0,1,0,1)
  path(whole,'#fff6ed',ink,2.1)
  clip(whole)
  for (let j=0;j<13;j+=2)path(panel(0,1,j/13,(j+1)/13),horiz(309,694,'#c41426','#b51223','#ce192b','#c41021'))
  path(panel(0,.404,0,7/13),vert(54,202,'#182c59','#223566','#172d58'))
  for (let j=0;j<6;j++) {
    let count=(j===0||j===5)?9:8;
    for (let i=0;i<count;i++) {
      let a=.025+i*.351/(count-1),b=.061+j*.084
      let pts=[];for (let l=0;l<10;l++) {
        let q=pi*l/5-pi*.5+r(-.09,.09),h=l%2?2.9:r(6.1,7.9)
        pts.push(map(a+cos(q)*h/393,b+sin(q)*h/250))
      }
      poly(pts,'#fff8ee')
    }
  }
  for (let i=0;i<27;i++) {
    let u=r(.048,.367),v=.1+.083*floor(r(0,5))
    let [x,y]=map(u,v)
    daub(x,y,r(.5,2.2),r(1.3,3.4),pick(['#fff4dbd4','#fffdfeca','#b7c4db8e']),r(-.46,.65))
  }
  // Integrate the directional light over the cloth normal field.
  const shadows=sheet(400,310,1),brush=shadows.getContext('2d'),pixels=brush.createImageData(400,310)
  for (let x=0;x<400;x++)for (let y=0;y<310;y++) {
    let u=x/392,v=(y+43-profile(upper,u))/245
    let slope=(drape(u+.006,v,t)[2]-drape(u,v,t)[2])/2.35
    let idx=4*(y*400+x),rgba=slope<0?[52,9,32,-slope*52]:[255,235,196,slope*30]
    pixels.data.set(rgba,idx)
  }
  brush.putImageData(pixels,0,0)
  c.drawImage(shadows,301,43)
  for (let [u,v,w,h,a] of [[.24,.58,15,165,-.79],[.54,.55,20,184,-.37],[.456,.49,19,159,-.26],[.938,.32,9,135,.04]]) {
    layer(...map(u,v),a)
    c.fillStyle=horiz(-w,w,'#45112a00','#470e2c26','#37061d3d','#66102100')
    c.fillRect(-w,-h*1.5,2*w,h*3)
    end()
  }
  fleck(307,49,695,350,1100,['#ffffff2a','#5f07271a'],.86,.45)
  line(whole,'#4f162560',2.4)
  end()
  for (let v of [.022,.977]) {
    let [x,y]=map(.012,v)
    oval(x,y,4,4,'#462221',0,'#cc9f73',1)
    stroke(x,y,x-12,y+1,'#362222',2.4)
  }
}

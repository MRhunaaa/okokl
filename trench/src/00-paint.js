// Drawing units are in portrait-camera pixels. All caches are built locally from code.
const W=892,H=1280, art=document.getElementById("art"), params=new URLSearchParams(location.search);
const S=Math.max(1,Math.min(4,+params.get("scale")||2));
art.width=W*S; art.height=H*S;
const pi=Math.PI, tau=2*pi, {sin,cos,pow,sqrt,abs,floor,min,max}=Math;
let state=1;

function seed(n) {
  state=n|0
}

function rand() {
  state=(Math.imul(state,1664525)+1013904223)>>>0; return state/4294967296
}
const r=(a=0,b=1)=>a+(b-a)*rand(), pick=a=>a[floor(rand()*a.length)], mix=(a,b,t)=>a+(b-a)*t, clamp=t=>max(0,min(1,t));
const lattice=Float32Array.from({length:65536},()=>r(-1,1));

function noise(x,y=0) {
  let i=floor(x),j=floor(y),u=x-i,v=y-j
  u*=u*(3-2*u)
  v*=v*(3-2*v);
  let k=i+j*293
  return mix(mix(lattice[k&65535],lattice[(k+1)&65535],u),mix(lattice[(k+293)&65535],lattice[(k+294)&65535],u),v)
}

function sheet(w=W,h=H,s=S) {
  let a=document.createElement("canvas")
  a.width=w*s
  a.height=h*s
  return a
}
const paint=sheet();
let c=paint.getContext('2d');

function init() {
  c.setTransform(S,0,0,S,0,0)
  c.lineCap=c.lineJoin='round'
}
init()

function layer(x=0,y=0,angle=0,sx=1,sy=sx) {
  c.save()
  c.translate(x,y)
  c.rotate(angle)
  c.scale(sx,sy)
}

function end() {
  c.restore()
}

function alpha(a) {
  c.globalAlpha=a
}
const ink='#100f14';

function stops(g,cols) {
  cols.forEach((z,i)=>Array.isArray(z)?g.addColorStop(...z):g.addColorStop(i/(cols.length-1),z))
  return g
}
const grad=(x,y,X,Y,...a)=>stops(c.createLinearGradient(x,y,X,Y),a),rad=(x,y,R,...a)=>stops(c.createRadialGradient(x,y,0,x,y,R),a);
const vert=(top,b,...a)=>grad(0,top,0,b,...a), horiz=(a,b,...cols)=>grad(a,0,b,0,...cols)

function path(d,fill,edge,w=1) {
  let p=typeof d==='string'?new Path2D(d):d;
  if (fill) {
    c.fillStyle=fill
    c.fill(p)
  }
  if (edge) {
    c.lineWidth=w
    c.strokeStyle=edge
    c.stroke(p)
  }
  return p
}

function clip(d) {
  c.save()
  c.clip(typeof d==='string'?new Path2D(d):d)
}

function line(d,col,w) {
  return path(d,null,col,w)
}

function stroke(x,y,X,Y,col,w=1) {
  c.beginPath()
  c.moveTo(x,y)
  c.lineTo(X,Y)
  c.strokeStyle=col
  c.lineWidth=w
  c.stroke()
}

function oval(x,y,a,b,col,turn=0,e,w) {
  let p=new Path2D
  p.ellipse(x,y,a,b,turn,0,tau)
  return path(p,col,e,w)
}

function poly(pts,f,e,w) {
  let p=new Path2D();p.moveTo(...pts[0]);for (let i=1;i<pts.length;i++)p.lineTo(...pts[i]);p.closePath();return path(p,f,e,w)
}
// Broken edges of loaded brush and stone faces
function daub(x,y,a,b,col,rot=0,n=8,rough=.32) {
  const ca=cos(rot),sa=sin(rot),pts=[];
  for (let i=0;i<n;i++) {
    let t=(i+r(-.15,.15))*tau/n,l=r(1-rough,1+rough),u=cos(t)*a*l,v=sin(t)*b*l;pts.push([x+u*ca-v*sa,y+v*ca+u*sa])
  }
  return poly(pts,col)
}

function shade(x,y,a,b,col='#290f0ae6',turn=0) {
  layer(x,y,turn,1,b/a)
  c.fillStyle=rad(0,0,a,col,col.slice(0,7)+'80',col.slice(0,7)+'00')
  c.fillRect(-a,-a,a*2,a*2)
  end()
}

function fleck(x,y,X,Y,count,palette,size=1,ratio=.7,tilt=0) {
  for (let i=0;i<count;i++) {
    let t=r(.25,1.3)*size
    daub(r(x,X),r(y,Y),t,t*r(.35,1.15)*ratio,pick(palette),tilt+r(-.45,.45),6)
  }
}

function rope(x,y,X,Y,bend,col,w) {
  const p=new Path2D();p.moveTo(x,y);p.quadraticCurveTo((x+X)/2,(y+Y)/2+bend,X,Y)
  line(p,col,w)
}

function twig(x,y,X,Y,w,b,col) {
  let p=new Path2D()
  p.moveTo(x-w/2,y)
  p.quadraticCurveTo(mix(x,X,.54)+b,mix(y,Y,.54),X,Y)
  p.quadraticCurveTo(mix(x,X,.54)+b+w*.65,mix(y,Y,.54),x+w/2,y)
  path(p,col)
}

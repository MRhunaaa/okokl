// Orthographic relief meshes. x runs along the cut, v travels from rim to foot.
// Ridge profiles use monotone x and cubic interpolation between survey knots.
function profile(a,x) {
  let i=0
  while (i<a.length-2&&a[i+1][0]<x)i++;
  let [x0,h]=a[i],[x1,k]=a[i+1],t=clamp((x-x0)/(x1-x0)),p=a[max(0,i-1)][1],q=a[min(i+2,a.length-1)][1];
  return h+.5*t*(k-p+t*(2*p-5*h+4*k-q+t*(3*(h-k)+q-p)))
}
const gpu=sheet(),gl=gpu.getContext('webgl2',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true,antialias:true});
if (!gl)throw Error('WebGL 2 is required for terrain and paper shading')

function program(v,f) {
  const pr=gl.createProgram()
  for (let [type,src] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]) {
    let sh=gl.createShader(type)
    gl.shaderSource(sh,'#version 300 es\nprecision highp float;\n'+src)
    gl.compileShader(sh)
    if (!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
    gl.attachShader(pr,sh)
    gl.deleteShader(sh)
  }
  gl.linkProgram(pr)
  if (!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr))
  return pr
}

function buffer(data,attributes) {
  let b=gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER,b)
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
  let stride=attributes.reduce((a,b)=>a+b),off=0;
  attributes.forEach((k,i)=>{gl.enableVertexAttribArray(i)
    gl.vertexAttribPointer(i,k,gl.FLOAT,false,stride*4,off*4)
    off+=k})
  return b
}
const grainGL=`
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.11369,.13787));q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);}
float N(vec2 p){vec2 i=floor(p),t=fract(p);t=t*t*(3.-2.*t);
return mix(mix(hash(i),hash(i+vec2(1,0)),t.x),mix(hash(i+vec2(0,1)),hash(i+1.),t.x),t.y);}
float tooth(vec2 p){
return (N(p*.09)-.5)*.35+(N(p*.26)-.5)*.27+(N(p*.54)-.5)*.16+(hash(floor(p*1.7))-.5)*.11;}
`
const groundShader=program(`
layout(location=0) in vec3 position;layout(location=1) in vec3 pigment;
layout(location=2) in float depth;out vec3 base;out vec3 world;out float v;
void main(){
 world=position;base=pigment;v=depth;
 gl_Position=vec4(position.x/446.-1.,1.-(position.y-position.z*.36)/640.,0.,1.);
}`,grainGL+`
in vec3 base;in vec3 world;in float v;out vec4 outColor;
uniform float wall;
void main(){
 vec2 p=world.xy+world.z*.06;
 vec3 n=normalize(cross(dFdy(world),dFdx(world)));
 vec3 light=normalize(vec3(.46,-.7,.76));
 float sun=dot(n,light);
 vec2 q=p*mix(vec2(.81,1.38),vec2(1.31,.68),wall);
 float grit=tooth(q);
 float brush=N(q*.16+N(q)*.6);
 float chip=smoothstep(.66,.74,brush)-smoothstep(.73,.85,1.-brush);
 float ao=mix(1.,.61,wall*(1.-smoothstep(0.,.19,min(v,1.-v))));
 float l=.865+sun*.195+grit*.79+chip*.079;
 vec3 rgb=base*l*ao+vec3(.026,.009,.04)*max(0.,.6-sun);
 outColor=vec4(rgb,1.);
}`)

function mesh(top,bottom,wall,pigment,roughness=1) {
  const x0=top[0][0],x1=top.at(-1)[0],m=Math.ceil((x1-x0)/2.4),n=wall?50:96;
  const verts=[],idx=[];
  for (let j=0;j<=n;j++) {
    let v=j/n;
    for (let i=0;i<=m;i++) {
      let x=mix(x0,x1,i/m),a=profile(top,x),b=profile(bottom,x),y=mix(a,b,v);
      let z=(noise(x*.045,y*.034)*9+noise(x*.14,y*.09)*3.7+noise(x*.63,y*.37)*2.1)*roughness;
      if (wall)z+=noise(x*.059+v*1.6,y*.008)*6;
      let rgb=pigment(x,y,v).map(f=>f/255);
      verts.push(x,y,z,...rgb,v);
      let k=i+j*(m+1)
      if (i*j)idx.push(k-m-2,k-m-1,k,k,k-1,k-m-2)
    }
  }
  gl.useProgram(groundShader)
  gl.uniform1f(gl.getUniformLocation(groundShader,'wall'),wall);
  let buf=buffer(verts,[3,3,1]);
  let e=gl.createBuffer()
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,e)
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(idx),gl.STATIC_DRAW)
  gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_INT,0)
  gl.deleteBuffer(e)
  gl.deleteBuffer(buf)
}

function blend(a,b,t) {
  return a.map((k,i)=>mix(k,b[i],clamp(t)))
}
const lip=[[-15,579],[32,588],[60,579],[91,584],[121,591],[164,583],[267,582],[331,578],[397,568],[439,533],[507,526],[556,536],[642,574],[711,600],[782,624],[909,670]]
const seam=[[-10,650],[77,641],[151,640],[215,631],[276,633],[362,624],[410,635],[526,636],[890,817]]
const chalk=[[-12,779],[58,753],[114,748],[141,740],[188,745],[265,740],[327,735],[367,740],[390,750],[445,768],[509,793],[601,865],[716,954],[801,976],[844,1008],[905,1020]]
const bank=[[-10,831],[77,857],[155,846],[230,843],[277,875],[303,903],[354,937],[397,976],[417,1046],[447,1115],[477,1160],[509,1214],[573,1228],[610,1193],[676,1214],[810,1280],[910,1310]]
const flat=y=>[[-18,y],[913,y]]

function earth() {
  gl.clear(gl.COLOR_BUFFER_BIT)
  mesh(flat(655),flat(1320),0,(x,y,v)=>{
    let sun=clamp(1.23-abs(x-(y-534))*.0057+noise(x/57,y/70)*.21);
    return blend([112,67,45],[255,207,132],sun+.11)})
  mesh(chalk,[[-20,850],[230,849],[343,910],[409,900],[491,926],[578,958],[682,1032],[741,1085],[823,1111],[866,1167],[912,1177]],1,(x,y,v)=>blend([255,219,153],[124,94,79],(x-377-(y-830)*.26)/74+noise(x/55,y/76)*.3))
  mesh(lip,chalk,1,(x,y,v)=>{
    let s=clamp((x-60)/163)*clamp((448-x)/90)*clamp((y-profile(seam,x)+7)/32)
    return blend([101+15*noise(x*.01,y*.04),51,29],[255,159,53],s*.92+noise(.02*x,.02*y)*.11)
  })
  mesh(lip,seam,1,(x,y,v)=>blend([85,44,29],[159,89,48],.64-v*.5+noise(x/46,y/25)*.35))
  mesh([[399,534],[521,527],[591,551],[681,582],[754,614],[846,636],[916,669]],[[399,569],[539,612],[670,690],[737,743],[840,797],[910,850]],0,(x,y,v)=>blend([87,43,22],[248,161,67],(x-645)/195+noise(x*.025,y*.028)*.25))
  mesh(bank,flat(1320),0,(x,y,v)=>{
    let rim=clamp(1.16-abs(profile(bank,x)-y)/91)*clamp((x-268)/140)*clamp((551-x)/90);
    return blend([133,69,34],[255,185,88],rim+noise(x/69,y/46)*.24)})
  c.drawImage(gpu,0,0,W,H)
}
// Subpixel dry-brush breakup varies across the landscape, skin, cloth and ink.
const finishShader=program(`
layout(location=0) in vec2 a;out vec2 uv;
void main(){uv=vec2(a.x,1.-a.y);gl_Position=vec4(2.*a-1.,0.,1.);}`,grainGL+`
uniform sampler2D tex;in vec2 uv;out vec4 col;
float inside(vec2 p,vec2 center,vec2 radius){return 1.-smoothstep(.97,1.03,length((p-center)/radius));}
void main(){
 vec2 size=vec2(892,1280),p=uv*size;
 float f=max(inside(p,vec2(611,700),vec2(113,100)),inside(p,vec2(151,376),vec2(91,80)));
 f=max(f,inside(p,vec2(617,863),vec2(86,137)));
 f=max(f,float(p.y<352.&&p.x>269.&&p.x<701.));
 float distanceFade=1.-smoothstep(305.,504.,p.y);
 float k=mix(1.02,.29,f);
 float sky=(1.-smoothstep(76.,263.,p.y))*(1.-f);
 vec2 d=vec2(tooth(p*.83),tooth(p*.84+89.))*3.3*k;
 vec2 uvPaint=uv+d/size;
 vec3 color=texture(tex,uvPaint).rgb;
 // The pigment diffuses slightly more into the paper in the distant planes.
 vec2 s=vec2(.45+.28*distanceFade)/size;
 vec3 neighbors=texture(tex,uvPaint+s).rgb+texture(tex,uvPaint-s).rgb+
   texture(tex,uvPaint+vec2(-s.x,s.y)).rgb+texture(tex,uvPaint+vec2(s.x,-s.y)).rgb;
 color=mix(color,neighbors*.25,(.28+distanceFade*.31)*(1.-f*.77));
 float t=tooth(p*1.54)+.44*(hash(floor(p*1.9))-.5);
 color+=t*(.036+k*.051)*(1.-sky*.56);
 color+=vec3(.021,.014,.004)*smoothstep(700.,1200.,p.y);
 // Warm bounce in the cut and direct light down the track.
 float sun=inside(p,vec2(301.,688.),vec2(192.,75.));
 sun*=smoothstep(610.,682.,p.y)*(1.-smoothstep(704.,766.,p.y));
 sun*=1.-smoothstep(.45,1.,abs((p.x-300.)/170.));
 color+=vec3(.076,.031,.003)*sun;
 float beam=(1.-smoothstep(58.,149.,abs(p.x-p.y+522.)))*smoothstep(901.,980.,p.y);
 color+=vec3(.076,.047,.021)*beam*smoothstep(.21,.73,color.r);
 col=vec4(color,1.);
}`)
const texture=gl.createTexture()

function finish() {
  gl.disableVertexAttribArray(1)
  gl.disableVertexAttribArray(2)
  gl.useProgram(finishShader)
  let buf=buffer([0,0,2,0,0,2],[2]);
  gl.bindTexture(gl.TEXTURE_2D,texture)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,paint)
  gl.drawArrays(gl.TRIANGLES,0,3)
  gl.deleteBuffer(buf)
  const dest=art.getContext('2d');dest.clearRect(0,0,art.width,art.height);dest.drawImage(gpu,0,0)
}

// Replay the actual transformations on a tiny surface. Log only projected landmarks.
const fs=require('fs'),{createCanvas,Path2D}=require('@napi-rs/canvas')
process.chdir(__dirname)
const canvas=createCanvas(2,2)
let src=['engine/00-paint.js','palette.js','harbor.js','actors.js','bass.js','ocean.js','house.js','drive.js','film.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')
src=src.replace('art.width=W*S; art.height=H*S;','')
src=src.replace('function gaze(k,p){','function gaze(k,p){mark(k,0,0);')
 .replace('function money(x,y,s=1,a=0){','function money(x,y,s=1,a=0){mark("note",x,y,s);')
 .replace('function phone(x,y,a,s){','function phone(x,y,a,s){mark("phone",x,y,s);')
 .replace('function wheel(){','function wheel(){mark("wheel",0,0);')
 .replace('function hand(k,x,y,i,ang=0){','function hand(k,x,y,i,ang=0){mark(k+"Hand",x,y);')
 .replace('function fin(x,y,a,s,k=\'bass\'){','function fin(x,y,a,s,k=\'bass\'){mark("fin",x,y);')
 .replace("snap('boot',","mark('boot',0,0);snap('boot',")
const run=new Function('Path2D','document','location','mouthData',src+`
let log=[]
function mark(id,x,y,s=1){
 let m=c.getTransform()
 log.push([fr,id,...[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f,Math.hypot(m.a,m.b)*s].map(n=>+n.toFixed(7))])
}
snap=glints=waves=lamps=spray=()=>{}
for(let i=0;i<2700;i++)frame(i)
return log
`)
let log=run(Path2D,{getElementById:()=>canvas,createElement:()=>createCanvas(1,1)},{search:'?scale=1.5'},JSON.parse(fs.readFileSync('mouths.json')))
fs.mkdirSync('cache',{recursive:true})
fs.writeFileSync('cache/positions.json',JSON.stringify(log))

// Replay the actual transformations on a tiny surface. Log only projected landmarks.
const fs=require('fs'),{createCanvas,Path2D}=require('@napi-rs/canvas')
process.chdir(__dirname)
const canvas=createCanvas(2,2)
let src=['engine/00-paint.js','palette.js','faces.js','rig.js','props.js','world.js','station.js','date.js','garden.js','family.js','film.js'].map(x=>fs.readFileSync(x,'utf8')).join('\n')
src=src.replace('art.width=W*S; art.height=H*S;','')
 .replace('function chop(i,a){','function chop(i,a){mark(i>0?"maxChop":"emChop",0,0);')
 .replace('function jewelBox(open){','function jewelBox(open){mark("support",3,5);')
 .replace("mark('bow',0,0)","mark('bow',0,0);mark('edge',0,27)")
 .replace("if(thing)thing()", "if(style==='pinch')mark('skin',0,25);if(thing)thing()")
 .replace('function pizza(){','function pizza(){mark("crust",0,0);')
const run=new Function('Path2D','document','location','mouthData',src+`
let log=[]
function mark(id,x,y,s=1){
 let m=c.getTransform()
 log.push([fr,id,...[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f,Math.hypot(m.a,m.b)*s].map(n=>+n.toFixed(7))])
}
snap=dust=petals=()=>{}
for(let i=0;i<2700;i++)frame(i)
return log
`)
let log=run(Path2D,{getElementById:()=>canvas,createElement:()=>createCanvas(1,1)},{search:'?scale=1.5'},JSON.parse(fs.readFileSync('mouths.json')))
fs.mkdirSync('cache',{recursive:true})
fs.writeFileSync('cache/positions.json',JSON.stringify(log))

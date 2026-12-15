const fs=require('fs'),{createCanvas,Path2D}=require('@napi-rs/canvas')
process.chdir(__dirname)
let [mode='still',first='0',last='2699']=process.argv.slice(2)
const art=createCanvas(1,1),doc={getElementById:()=>art,createElement:()=>createCanvas(1,1)}
const src=['engine/00-paint.js','palette.js','faces.js','rig.js','props.js','world.js','station.js','date.js','garden.js','family.js','film.js']
const frame=new Function('Path2D','document','location','mouthData',src.map(n=>fs.readFileSync(n,'utf8')).join('\n')+'\nreturn frame')(Path2D,doc,{search:'?scale='+(mode==='poster'?3:1.5)},JSON.parse(fs.readFileSync('mouths.json')))
fs.mkdirSync('proof',{recursive:true})
async function run(){
 let t=performance.now()
 for(let f of mode==='film'?Array.from({length:last-first+1},(_,i)=>i+Number(first)):first.split(',').map(Number)){
 frame(f)
 if(mode==='film'){if(!process.stdout.write(art.data()))await new Promise(r=>process.stdout.once('drain',r))}
 else if(mode==='poster') fs.writeFileSync('proof/'+f+'.png',art.toBuffer('image/png'))
 else fs.writeFileSync('proof/'+f+'.jpg',art.toBuffer('image/jpeg',96))
 if(f%120===0||mode!=='film')console.error(f,Math.round(performance.now()-t))
 }}
run()

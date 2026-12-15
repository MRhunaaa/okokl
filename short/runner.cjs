const fs=require('fs'),vm=require('vm'),{createCanvas,Path2D}=require('@napi-rs/canvas')
process.chdir(__dirname)
const art=createCanvas(1080,1920), document={getElementById:()=>art,createElement:()=>createCanvas(1,1)}
const root={Path2D,document,URLSearchParams,location:{search:'?scale=1.5'},console, mouthData:JSON.parse(fs.readFileSync('mouths.json'))}
const src=[...fs.readdirSync('engine').sort().map(n=>'engine/'+n),'environment.js','cast.js','film.js']
const js=src.map(n=>fs.readFileSync(n,'utf8')).join('\n')
const ctx=vm.createContext(root)
vm.runInContext(js,ctx)
const [mode='still',frames='0',range='899']=process.argv.slice(2)
const seq=mode==='film'?Array.from({length:+range-Number(frames)+1},(_,i)=>i+Number(frames)):frames.split(',').map(Number)
fs.mkdirSync('proof',{recursive:true})
async function render(){
 let start=performance.now()
 for(let f of seq){
 ctx.frame(f)
 if(mode==='film'){
 if(!process.stdout.write(art.data()))await new Promise(res=>process.stdout.once('drain',res))
 }else fs.writeFileSync('proof/'+f+'.jpg',art.toBuffer('image/jpeg',95))
 if(f%60===0||mode!=='film')console.error(f,Math.round(performance.now()-start))
 }
}
render()

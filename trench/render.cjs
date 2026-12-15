const fs=require('fs'),{chromium}=require('playwright')
;(async()=>{
const args=process.argv.slice(2),dir=args[0]||'frames',seq=args[1]==='all'?Array.from({length:438},(_,i)=>i):args[1].split(',').map(Number)
fs.mkdirSync(dir,{recursive:true})
const browser=await chromium.launch({executablePath:process.env.CHROME|| (fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),args:process.env.GPU?[]:['--enable-unsafe-swiftshader']})
try{
let page=await browser.newPage()
page.on('pageerror',console.error)
let source=fs.readFileSync('Trench.html','utf8').replace('new URLSearchParams(location.search)','new URLSearchParams("offline&scale='+Number(args[2]||1.5)+(args.includes('blankSigns')?'&blankSigns':'')+'")')
await page.setContent(source,{timeout:90000})
await page.evaluate(()=>scene.setup())
let start=Date.now()
const dual=args.includes('dual')
if(dual)fs.mkdirSync(dir+'-titles',{recursive:true})
for(let f of seq){
let result=await page.evaluate(([f,titles,dual])=>{
let canvas=scene.drawFrame(f)
if(titles)scene.subtitle(f)
let clean=canvas.toDataURL('image/jpeg',.976).split(',')[1]
if(dual){
 scene.subtitle(f)
 const a=window.scaled||(window.scaled=document.createElement('canvas'))
 a.width=720;a.height=1280
 a.getContext('2d').drawImage(canvas,0,0,720,1280)
 return [clean,a.toDataURL('image/jpeg',.976).split(',')[1]]
}
return [clean]
},[f,args.includes('titles'),dual])
fs.writeFileSync(dir+'/frame_'+String(f).padStart(4,'0')+'.jpg',Buffer.from(result[0],'base64'))
if(dual)fs.writeFileSync(dir+'-titles/frame_'+String(f).padStart(4,'0')+'.jpg',Buffer.from(result[1],'base64'))
if(f%50===0||seq.length<20)console.log(f,Date.now()-start)
}
fs.writeFileSync('timeline.json',JSON.stringify(await page.evaluate(()=>Array.from({length:438},(_,i)=>scene.timeline(i)))))
}finally{await browser.close()}
})()

// Optional development harness. The standalone page itself requires no packages.
const {chromium}=require('playwright')
const fs=require('node:fs')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({
  executablePath:process.env.CHROME || (fs.existsSync('/usr/bin/chromium')?'/usr/bin/chromium':undefined),
  args:['--enable-unsafe-swiftshader']
 })
 try {
  const page=await browser.newPage({viewport:{width:892,height:1280},deviceScaleFactor:+process.argv[3]||1})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error'||e.text().includes('INVALID_OPERATION'))errors.push(e.text())})
  const source=fs.readFileSync(__dirname+'/PoppyField.html','utf8')
  await page.setContent(source.replace('new URLSearchParams(location.search)',
    'new URLSearchParams('+JSON.stringify(process.argv[4] || '')+')'),{timeout:90000})
  assert.deepEqual(errors,[])
  assert.ok(await page.evaluate(()=>window.done))
  const path=process.argv[2]||'frame.png'
  const first=await page.screenshot({path,timeout:60000})
  if(process.argv[5]==='check'){
   await page.evaluate(()=>field.render(.85,true))
   const moved=await page.screenshot({timeout:60000})
   assert.ok(!first.equals(moved),'pose should change')
   await page.evaluate(()=>field.render(0))
   const reset=await page.screenshot({timeout:60000})
   if(!first.equals(reset))fs.writeFileSync(path+'.reset.png',reset)
   assert.ok(first.equals(reset),'rest pose should be reproducible')
   console.log('Pose change and reset passed.')
  }
  assert.deepEqual(errors,[])
  console.log(path,'saved')
 } finally {await browser.close()}
})()

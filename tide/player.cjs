const fs=require('node:fs'),http=require('node:http')
process.chdir(__dirname)
const files={'/preview.mp4':'Saltwick-Preview.mp4','/clean.mp4':'Saltwick-Clean-Preview.mp4','/original.mp4':'Saltwick.mp4','/original-clean.mp4':'Saltwick-Clean.mp4','/cover.jpg':'poster.jpg'}
const page=`<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Saltwick · Catch &amp; Release</title>
<style>*{box-sizing:border-box}body{margin:0;background:#071923;color:#fffcf5;font:16px system-ui;display:grid;min-height:100dvh;place-items:center}main{display:flex;gap:clamp(20px,5vw,75px);align-items:center;padding:20px}video{width:min(48vw,48vh,510px);aspect-ratio:9/16;background:black;border-radius:16px;box-shadow:0 15px 65px #0006}h1{font:700 clamp(44px,6vw,85px)/1 Georgia;margin:15px 0 8px;letter-spacing:-2px}p{color:#acced2;margin:12px 0 25px}b{color:#ffbd50;letter-spacing:3px;font-size:12px}button,a{font:inherit;display:inline-block;border:1px solid #79b4b9;background:#0e2a37;color:white;padding:10px 14px;border-radius:9px;text-decoration:none;cursor:pointer}button[aria-pressed=true]{color:#1b2836;background:#ffbd50;border-color:#ffbd50}a:hover,button:hover{border-color:#fff}h2{font-size:15px;margin:30px 0 10px}div{display:flex;gap:8px;flex-wrap:wrap}@media(max-width:730px){main{flex-direction:column;gap:12px;padding:10px}video{width:min(92vw,39dvh)}h1{font-size:30px;margin:4px 0}h1 br{display:none}b{font-size:10px}p{margin:5px 0 12px}h2{margin:14px 0 8px}button,a{font-size:14px;padding:8px 12px}}</style>
<main><video controls poster="/cover.jpg" playsinline preload="metadata" src="/preview.mp4"></video>
<section><b>SALTWICK</b><h1>Catch &amp; <br>Release</h1><p>45 detik · 60 fps · Audio Inggris</p>
<div><button aria-pressed="true" data-path="/preview.mp4">Subtitle Inggris</button><button aria-pressed="false" data-path="/clean.mp4">Tanpa teks</button></div>
<h2>Unduh master 1080p</h2><div><a href="/original.mp4" download="Saltwick.mp4">Dengan subtitle ↓</a><a href="/original-clean.mp4" download="Saltwick-Clean.mp4">Tanpa teks ↓</a></div></section></main>
<script>const v=document.querySelector('video'),bs=document.querySelectorAll('button');bs.forEach(b=>b.onclick=()=>{if(b.getAttribute('aria-pressed')==='true')return;const t=v.currentTime,p=!v.paused;bs.forEach(k=>k.setAttribute('aria-pressed',k===b));v.src=b.dataset.path;v.onloadedmetadata=()=>{v.currentTime=t;if(p)v.play()}})</script></html>`
http.createServer((req,res)=>{
 const p=req.url.split('?')[0]
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return}
 if(p==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(page);return}
 if(!Object.hasOwn(files,p)||!fs.existsSync(files[p])){res.writeHead(404);res.end();return}
 const file=files[p],size=fs.statSync(file).size,range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
 let start=range?+range[1]:0,end=range?.[2]?Math.min(+range[2],size-1):size-1
 if(start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});res.end();return}
 let headers={'Content-Type':p.endsWith('jpg')?'image/jpeg':'video/mp4','Content-Length':end-start+1,'Accept-Ranges':'bytes','Cache-Control':'private, no-transform'}
 if(range)headers['Content-Range']='bytes '+start+'-'+end+'/'+size
 if(p.startsWith('/original'))headers['Content-Disposition']='attachment; filename="'+file+'"'
 res.writeHead(range?206:200,headers)
 if(req.method==='HEAD'){res.end();return}
 const stream=fs.createReadStream(file,{start,end});res.on('close',()=>stream.destroy());stream.pipe(res)
}).listen(3000,'0.0.0.0',()=>console.log('Saltwick player ready'))

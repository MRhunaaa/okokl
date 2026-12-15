from pathlib import Path
src=sorted(Path('src').glob('0*.js'))+sorted(Path('movie').glob('*.js'))
code='\n'.join(p.read_text() for p in src)
code=code.replace('||2));','||1.5));')
code=code.replace('sheet(400,310,1)','sheet(100,78,1)').replace('createImageData(400,310)','createImageData(100,78)').replace('x<400;x++)for (let y=0;y<310','x<100;x++)for (let y=0;y<78').replace('u=x/392,v=(y+43','u=x/98,v=(y*4+43').replace('y*400+x','y*100+x').replace('shadows,301,43)','shadows,301,43,400,312)')
html="""<!DOCTYPE html><meta charset=utf-8><style>body{background:#191415;margin:0;display:grid;place-items:center;height:100vh}canvas{width:min(56.25vh,100vw)}</style><canvas id="art"></canvas><script>
const measured="""+Path('movie/measured.json').read_text()+'\n'+code+"""
if(!params.has('offline')){
 setup()
 let f=Number(params.get('frame')||0)
 function show(){drawFrame(f);if(params.has('titles'))subtitle(f)}
 show()
 if(!params.has('frame')){
 const t0=performance.now()
 function play(t){let i=Math.floor((t-t0)*.03)%438;if(i!==f){f=i;show()}requestAnimationFrame(play)}
 requestAnimationFrame(play)
 }
}
</script>"""
Path('Trench.html').write_text(html)

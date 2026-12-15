const scoutPose={x:0,y:0,knee:0,arm:0,scoop:0,tilt:0,hat:0,squint:0,eyes:1,grin:1,lean:0}
const lookoutPose={gaze:0,lift:0,tilt:0,eyes:1}
const cache=new Map()

function cached(key,draw) {
  if (!cache.has(key)) {
    let old=c,can=sheet()
    c=can.getContext('2d')
    init()
    draw()
    c=old
    cache.set(key,can)
  }
  c.drawImage(cache.get(key),0,0,W,H)
}

function render(t=0,animate=false) {
  init()
  c.clearRect(0,0,W,H)
  c.fillStyle="#724220"
  c.fillRect(0,0,W,H)
  cached('land',()=>{
    horizon()
    earth()
    earthDetail()
    meadow()
  })
  flag(t)
  cached('props',()=>{
    looseStones()
    props()
  })
  let bob=animate?sin(2*t):0,tilt=animate?sin(1.4*t):0
  lookout(t,{...lookoutPose,lift:lookoutPose.lift+2*bob,gaze:lookoutPose.gaze+tilt*2})
  cached('crest',()=>{
    cord()
    rubble()
  })
  scout({...scoutPose,tilt:scoutPose.tilt+.03*tilt,scoop:scoutPose.scoop+.045*bob,lean:scoutPose.lean+.008*bob})
  margins()
  finish()
  window.done=true
}
window.field={render,scoutPose,lookoutPose,cache}
render(min(120,max(0,+params.get('time')||0)),params.has('motion'))

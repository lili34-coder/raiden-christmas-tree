const scene=$('#scene'),next=$('#next'),sound=$('#sound'),full=$('#full'),replay=$('#replay'),notice=$('#notice')
const fade=(a,b,t)=>smooth(clamp((t-a)/(b-a)))
let phase=0,elapsed=0,clock=0,opening=true,introPan=0,introLight=0
let holdAge=0,turnAtBurst=0,rotationBase=0,spinSpeed=speeds[0],drift=0,giftTurn=0
let lastTime=0,toastTimer,baseUnit=1,baseY=0,musicTouched=false
const prompts=['轻点礼盒，开启惊喜','轻点画面，散开礼物','轻点画面，汇聚雷霆','轻点画面，点亮圣诞树','再拆一次']
const pauses=[0,5.18,1.22,2.03,4.55]
const stacked=()=>W/H<1.14
function toast(s){notice.textContent=s;notice.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>notice.classList.remove('show'),2250)}
function prepare(){
  CX=W*.5;CY=baseY;U=baseUnit
  if(phase===4){
    const move=fade(.07,2.32,elapsed)
    if(stacked()){
       U=mix(baseUnit,min(H/1450,W/666),move)
       CY=mix(baseY,.32*H-435*min(H/1450,W/666),move)
    }else CX-=W*.161*move
  }
  L=W/2/U;topY=-CY/U;endY=(H-CY)/U
}
function clearLayer(c){
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H)
 c.globalAlpha=1;setup(c)
}
function resize(){
  const w=innerWidth,h=innerHeight
  DPR=min(devicePixelRatio||1,2,Math.sqrt(4150000/(w*h)))
  W=Math.round(w*DPR);H=Math.round(h*DPR)
  baseUnit=min(H/1000,W/686)
  baseY=(H-baseUnit*1000)*.46+.022*baseUnit*1000
  CX=W/2;CY=baseY;U=baseUnit;L=CX/U;topY=-CY/U;endY=(H-CY)/U
  for(const el of [sky,base,dust,light]){el.width=W;el.height=H}
  setup(bg);setup(fg)
  paintSky()
  prepare()
}
function comet(f){
 const a=clamp(f/1.08),d=445+309*zoom+introPan
 const start=(H*.442-CY)/U
 return [min(208,L*.47)*sin(a*PI*1.89)*(1-a)**.68,mix(start,d,a**1.46)-81*sin(PI*a)]
}
function wrapped(c){
 const age=phase===0?-1:elapsed
 if(age>1.65)return
 c.save();c.setTransform(1,0,0,1,0,0)
 const s=min(H/890,W/584)
 c.translate(W*.5,H*.455);c.scale(s,s)
 c.globalAlpha=age<0?1:1-fade(.4,1.5,age)
 c.globalCompositeOperation='source-over'
 mist(c,0,0,480,414,'7,3,41',.69)
 c.globalCompositeOperation='lighter'
 mist(c,0,3,295,259,'104,51,255',.32+.06*sin(clock*1.7))
 c.save();c.rotate(.09*clock)
 for(let j=0;j<4;j++){
   c.rotate(.5*PI)
   strokeArc(c,0,0,240,240,.06,1.51,'#ddc8ff47',.73)
   strokeArc(c,0,0,247,247,.45,1.18,'#a69fff54',.81)
   glint(c,240,0,6.4,'#ffeaff',1.22)
   diamond(c,240,0,11,8,'#d6beff98')
   for(let x=0;x<13;x++){const p=.47+x*.057;c.fillStyle='#e2d7ff98';c.fillRect(251*cos(p),251*sin(p),1.48,1.48)}
 }
 c.restore()
 for(let i=0;i<46;i++){
    let p=i*2.4+clock*.22
    let r=158+126*abs(sin(i*2.77+clock*.36))
    let x=r*sin(p),y=r*cos(p)
    glint(c,x,y,1.3+5.7*abs(sin(clock*1.83+i))**8,'#dfd6ff')
 }
 c.restore()
 c.save();c.setTransform(s,0,0,s,W*.5,H*.455)
 paintGiftBox(c,clock,age,giftTurn)
 c.restore()
}
function syncPrompt(){
 const locked=elapsed<pauses[phase]
 next.disabled=locked
 if(next.textContent!==prompts[phase])next.textContent=prompts[phase]
 const title=locked?'动画播放中':prompts[phase]
 if(scene.getAttribute('aria-label')!==title)scene.setAttribute('aria-label',title)
}
function setAudio(on){
 const v=TreeAudio.setEnabled(on)
 sound.setAttribute('aria-pressed',String(v))
 sound.setAttribute('aria-label',v?'关闭音乐':'开启音乐')
 if(!v&&on)toast('当前浏览器未能开启声音')
}
function restart(){
 phase=0;elapsed=0;time=0;opening=true;introLight=0;introPan=0
 rotation=rotationBase=angle=turn=targetTilt=tilt=parX=parY=giftTurn=0
 zoom=targetZoom=.95;mode=from=we=ws=0;wt=1;spinSpeed=speeds[0];drift=0
 switchTime=burstTime=-10;holdAge=turnAtBurst=scatter=0;transition=1
 document.body.dataset.phase='0';document.body.classList.remove('clean')
 dust.style.visibility='hidden';replay.hidden=true
 syncPrompt();frame(0)
}
function advance(){
 if(document.body.classList.contains('clean')){document.body.classList.remove('clean');return}
 if(next.disabled)return
 if(phase===4){restart();return}
 phase++;elapsed=0
 replay.hidden=false
 document.body.dataset.phase=String(phase)
 if(phase===1){
   if(!musicTouched)setAudio(true)
   time=0;turn=angle=0;dust.style.visibility='visible'
   zoom=targetZoom=.95;TreeAudio.play('chime')
 }else if(phase===2){
   opening=false;introPan=0;introLight=1
   burstX=0;burstY=421;burstTime=time;turnAtBurst=turn
   targetZoom=1;targetTilt=0
   TreeAudio.play('burst')
 }else if(phase===3){
   holdAge=driftAge(time-burstTime)
   from=0;mode=1;switchTime=time;transition=0
   drift=rotationBase=Math.atan2(sin(rotation),cos(rotation))
   angle=turn=0;targetTilt=0;targetZoom=min(1.082,W/(728*baseUnit))
   TreeAudio.play('gather')
 }else if(phase===4){
   from=1;mode=0;switchTime=time;transition=0
   burstTime=-10;targetTilt=turn=0;targetZoom=1
   TreeAudio.play('burst')
 }
 syncPrompt()
}
function frame(dt){
 const prev=elapsed
 clock+=dt;elapsed+=dt
 if(phase===0)time=clock
 else if(phase===1)time=max(0,elapsed-.66)
 else time+=dt
 const hit=(at,name)=>{if(prev<at&&elapsed>=at)TreeAudio.play(name)}
 if(phase===1){
    opening=time<4.48
    introLight=fade(3.14,3.42,time)
    hit(.36,'gather');hit(1.72,'chime');hit(2.92,'gather');hit(3.89,'chime')
    if(opening)zoom=targetZoom=.95+.075*fade(1.8,4.46,time)
 }else if(phase===3){
    hit(1.77,'flash')
 }else if(phase===4){
    hit(.74,'gather');hit(2.16,'chime');hit(4.36,'chime')
 }
 if(next.disabled&&elapsed>=pauses[phase])syncPrompt()
 prepare()
 const old=transition
 transition=clamp((time-switchTime)/1.99)
 const s=smooth(transition)
 wt=(from===0?1-s:0)+(mode===0?s:0)
 we=1-wt
 if(!phase)wt=we=0
 const age=spreadClock()
 scatter=age<2.36?sin(pow(age/2.36,.67)*PI):0
 const ease=1-exp(-dt*8.6)
 spinSpeed=mix(spinSpeed,speeds[mode],ease)
 if(phase>0)rotationBase+=dt*spinSpeed
 if(mode===1)rotationBase-=drift*(s-smooth(old))
 angle=mix(angle,turn,ease);tilt=mix(tilt,targetTilt,ease);zoom=mix(zoom,targetZoom,ease)
 rotation=rotationBase+angle+.04*we*sin(time)
 atmosphere()
 if(phase)particles()
 foreground()
 if(phase===1&&opening&&time>0)openingEffects()
 if(phase===0||phase===1&&elapsed<1.66)wrapped(fg)
 if(phase>0)drawGifts(fg)
 if(phase===3&&elapsed<3.8){
    const c=fg;c.save();setup(c);c.globalCompositeOperation='lighter'
    const w=fade(1.17,1.9,elapsed)*(1-fade(1.9,2.65,elapsed))
    c.globalAlpha=w*.61;mist(c,0,435,507,350,'101,71,234',.45)
    if(w>.001)discharge(c,101,topY-5,55,245,w,floor(time*15),1.63)
    starShower(c,0,425,elapsed-1.76,386,155,211)
    c.restore()
 }
 if(phase===4){letter(fg,elapsed);newStar(fg,elapsed)}
}
function run(now){
 const dt=lastTime?clamp((now-lastTime)/1000,0,.125):0
 lastTime=now
 if(!document.querySelector('dialog[open]'))frame(dt)
 requestAnimationFrame(run)
}
function reset(){
 angle=Math.atan2(sin(rotation),cos(rotation));rotationBase=0
 turn=targetTilt=giftTurn=0;targetZoom=1
}
const pointers=new Map()
let drag=false,distance=0,startX=0,startY=0
function pinch(){
 const [a,b]=[...pointers.values()]
 return Math.hypot(a.x-b.x,a.y-b.y)
}
scene.onpointerdown=e=>{
 if(e.button!==0)return
 scene.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 startX=e.clientX;startY=e.clientY;drag=pointers.size>1
 if(drag)distance=pinch()
}
scene.onpointermove=e=>{
 const x=e.clientX,y=e.clientY
 parX=x/innerWidth-.5;parY=y/innerHeight-.5
 const last=pointers.get(e.pointerId)
 if(!last)return
 pointers.set(e.pointerId,{x,y})
 if(pointers.size>1){let d=pinch();targetZoom=clamp(targetZoom*d/max(1,distance),.64,1.65);distance=d;return}
 if(Math.hypot(x-startX,y-startY)>6)drag=true
 if(drag){
    if(phase===0)giftTurn+=(x-last.x)*.01
    else{turn+=(x-last.x)*.008;targetTilt=clamp(targetTilt+(y-last.y)*.00215,-.37,.35)}
 }
}
scene.onpointerup=e=>{
 if(!pointers.has(e.pointerId))return
 pointers.delete(e.pointerId)
 if(drag||pointers.size)return
 if(phase===4){document.body.classList.toggle('clean');return}
 advance()
}
scene.onpointercancel=e=>{pointers.delete(e.pointerId);drag=true}
scene.addEventListener('wheel',e=>{
 e.preventDefault()
 if(phase>0)targetZoom=clamp(targetZoom*exp(-e.deltaY*(e.deltaMode?.021:.001)),.64,1.65)
},{passive:false})
next.onclick=advance
replay.onclick=restart
sound.onclick=()=>{musicTouched=true;setAudio(sound.getAttribute('aria-pressed')!=='true')}
function clean(){
 document.body.classList.toggle('clean')
 if(document.body.classList.contains('clean'))toast('轻触画面即可恢复界面')
 else notice.classList.remove('show')
}
function fullChange(){
 const state=!!(document.fullscreenElement||document.webkitFullscreenElement)
 full.setAttribute('aria-pressed',state);full.setAttribute('aria-label',state?'退出全屏':'全屏')
}
full.onclick=async()=>{
 try{
    if(document.fullscreenElement||document.webkitFullscreenElement)await(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen())
    else{const el=document.documentElement;await(el.requestFullscreen?el.requestFullscreen():el.webkitRequestFullscreen())}
 }catch{clean()}
}
for(const name of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(name,fullChange)
function snapshot(){
 const out=canvas(W,H),ctx=out.getContext('2d')
 ctx.drawImage(sky,0,0);ctx.drawImage(base,0,0)
 if(phase>0){ctx.globalCompositeOperation='screen';ctx.drawImage(dust,0,0)}
 ctx.globalCompositeOperation='source-over';ctx.drawImage(light,0,0)
 return out
}
$('#save').onclick=()=>{
 snapshot().toBlob(blob=>{
   if(!blob){toast('未能生成壁纸');return}
   const a=document.createElement('a'),url=URL.createObjectURL(blob)
   a.href=url;a.download='雷樱圣夜·'+['礼盒','圣树','礼物','雷霆','祝福'][phase]+'-'+Date.now()+'.png';a.click()
   setTimeout(()=>URL.revokeObjectURL(url),30000);toast('已生成无界面壁纸')
 })
}
window.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.repeat||document.querySelector('dialog[open]'))return
 const key=e.key.toLowerCase()
 if((e.code==='Space'||key==='enter')&&e.target.tagName!=='BUTTON'){e.preventDefault();advance()}
 if(key==='r')restart()
 if(key==='0')reset()
 if(key==='escape')document.body.classList.remove('clean')
 if(key==='h')clean()
 if(key==='m')sound.click()
 if(key==='f')full.click()
})
if(matchMedia('(pointer:coarse)').matches)$('#zoomHint').textContent='双指缩放'
let resTimer
window.addEventListener('resize',()=>{clearTimeout(resTimer);resTimer=setTimeout(()=>{resize();frame(0)},115)})
document.addEventListener('visibilitychange',()=>lastTime=0)
window.addEventListener('nameChanged',()=>{toast('已保存祝福名字');frame(0)})
window.addEventListener('giftExported',()=>toast('请把下载的 HTML 文件发给对方'))
resize();restart()
requestAnimationFrame(run)


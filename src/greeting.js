const handwriting=new Image()
handwriting.src='data:image/png;base64,{{handwriting}}'
const recipientEl=document.querySelector('meta[name=recipient]')
const recipient=()=>recipientEl.content.trim()||'旅行者'
const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh',{granularity:'grapheme'}):null
function letter(c,age){
 if(age<.38)return
 c.save()
 c.setTransform(1,0,0,1,0,0)
 const portrait=stacked()
 const screenScale=portrait?min(W/515,H/1165):min(H/720,W/1190)
 c.globalAlpha=fade(.26,2.12,age)
 const wash=portrait?c.createLinearGradient(0,H*.51,0,H*.91):c.createLinearGradient(W*.52,0,W*.98,0)
 c.fillStyle=grad(wash,'#06031b00','#0502218c','#06041f94')
 c.fillRect(0,0,W,H)
 c.translate(portrait?W*.5:W*.742,portrait?H*.74:H*.417)
 c.scale(screenScale,screenScale)
 const opening=fade(.94,2.35,age)
 const tip=500*opening-250
 c.save();c.beginPath();c.rect(-251,-208,tip+251,167);c.clip()
 if(handwriting.naturalWidth)c.drawImage(handwriting,-250,-168,500,132)
 c.restore()
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=sin(PI*opening)
 const ty=-107-11*sin(opening*21)
 mist(c,tip,ty,37,37,'248,174,255',.45);glint(c,tip,ty,13,'#fffdf2',1.39)
 c.restore()
 const k=fade(1.69,2.57,age)
 c.globalAlpha=k
 for(let s of [-1,1]){
   c.save();c.scale(s,1)
   line(c,[12,-31,12+151*k,-31],grad(c.createLinearGradient(12,-31,164,-31),'#ffe1b9db','#f5c2fd00'),1)
   c.restore()
 }
 glint(c,0,-31,5,'#ffd9ab',1.37)
 c.textAlign='center';c.textBaseline='middle'
 const lineText=(value,y,size,spacing,at,dur,color)=>{
    c.font=size+'px "Songti SC","STSong","SimSun","Noto Serif SC",serif'
    const parts=segmenter?Array.from(segmenter.segment(value),s=>s.segment):[...value]
    const widths=parts.map(token=>c.measureText(token).width)
    const length=widths.reduce((a,b)=>a+b,0)+spacing*(parts.length-1)
    c.save();c.translate(0,y)
    const fit=min(1,462/length)
    c.scale(fit,fit)
    c.fillStyle=color;c.shadowColor='#a378ff';c.shadowBlur=8*screenScale
    let x=-length/2+(/[，。！]$/.test(value)?size*.19:0)
    parts.forEach((symbol,i)=>{
       const v=fade(0,.34,age-at-dur*i/parts.length)
       c.globalAlpha=v
       c.fillText(symbol,x+widths[i]/2,(1-v)*9)
       x+=widths[i]+spacing
    })
    c.restore()
 }
 const name=recipient()
 c.font='33px "Songti SC","STSong","SimSun","Noto Serif SC",serif'
 const long=c.measureText(name).width>274
 if(!long)lineText(name+'，圣诞快乐！',23,34,4,2.02,.44,'#fff2ff')
 else {
    lineText(name,4,31,1.4,1.95,.3,'#ffe3fe')
    lineText('圣诞快乐！',46,30,5,2.31,.26,'#fff2ff')
 }
 lineText('愿你的每一次祈愿，',long?98:93,24,2.6,2.76,.38,'#f5eaff')
 lineText('都能等来那道金色的光。',long?137:136,24,2.6,3.22,.48,'#ffe6ad')
 c.restore()
}
function newStar(c,age){
 if(age<1.32)return
 c.save();setup(c);c.globalCompositeOperation='lighter'
 starShower(c,-min(L*.62,349),196,age-1.64,122,72,8)
 starShower(c,min(L*.56,153),128,age-1.9,95,65,9)
 starShower(c,-min(L*.74,392),465,age-4.36,83,46,7)
 c.restore()
 c.save();c.setTransform(1,0,0,1,0,0)
 const q=min(W/900,H/880),u=clamp((age-2.85)/1.51)
 const endX=W*(stacked()?.29:.534),endY=H*(stacked()?.245:.17)
 c.globalCompositeOperation='lighter'
 if(u>0&&u<1){
   const a=sin(PI*u)**.49
   c.globalAlpha=a
   c.translate(mix(W*1.02,endX,u),mix(-H*.05,endY,u))
   c.scale(q,q)
   c.save();c.rotate(-Math.atan2(endY+H*.05,W*1.02-endX))
   const g=grad(c.createLinearGradient(0,0,419,0),'#fff6bb','#ffb3369b','#ff953e36','#ff732200')
   poly(c,[0,-2.1,419,0,0,2.1],g)
   for(let j=0;j<81;j++){
     let v=(j/81),spread=3+v*13
     let rx=v*300,ry=sin(j*4.53+time*3)*spread
     c.globalAlpha=a*(1-v)
     glint(c,rx,ry,1.15+2.22*(sin(j*8)**8),'#ffe9ba')
   }
   c.restore()
   mist(c,0,0,165,96,'255,174,60',.36)
   mist(c,0,0,52,45,'255,201,67',.87)
   glint(c,0,0,40,'#fff5c7',1.29)
   streak(c,0,0,102,'#ffde92',1)
 }else if(u===1){
   c.translate(endX,endY);c.scale(q,q)
   starShower(c,0,0,age-4.34,148,120,77)
 }
 c.restore()
}


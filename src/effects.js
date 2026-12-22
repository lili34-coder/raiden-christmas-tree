const rnd=seed(1291)
const skyPoints=Array.from({length:538},()=>[rnd(),rnd(),rnd(),rnd()*T,rnd()])
const drops=Array.from({length:710},()=>[rnd(),rnd(),rnd(),rnd(),rnd()])
const flakes=Array.from({length:88},()=>[rnd(),rnd(),rnd(),rnd(),rnd()])
const water=Array.from({length:500},()=>[rnd(),rnd(),rnd(),rnd()])
let parX=0,parY=0
function strokeArc(c,x,y,rx,ry,a,b,col,w=1){
   c.beginPath();c.ellipse(x,y,rx,ry,0,a,b);c.strokeStyle=col;c.lineWidth=w;c.stroke()
}
function diamond(c,x,y,w,h,col,fill=false){
   const pts=[x,y-h,x+w,y,x,y+h,x-w,y,x,y-h]
   if(fill)poly(c,pts,col);else line(c,pts,col,1)
}
function streak(c,x,y,len,col,width=.83){
 const g=grad(c.createLinearGradient(x-len,y,x+len,y),col+'00',col+'44',col+'ff',col+'44',col+'00')
 c.fillStyle=g;c.fillRect(x-len,y-width*.5,len*2,width)
}
function crown(x,y,amount){
 const c=fg
 c.save();c.globalAlpha=amount;c.translate(x,y);let s=zoom*(1+.026*sin(time*2))
 c.scale(s,s);mist(c,0,0,131,131,'121,41,246',.55);mist(c,0,0,72,72,'181,99,255',.66)
 streak(c,0,0,148,'#c494ff',.82)
 c.save();c.rotate(PI/2);streak(c,0,0,107,'#b978ff',1.25);c.restore()
 c.save();c.rotate(time*.27)
 for(let j=0;j<4;j++){
    c.rotate(PI/2)
    strokeArc(c,0,0,42,42,.13,1.45,'#d1a4ffab',.85)
    strokeArc(c,0,0,46,46,.52,1.11,'#edc5ffae',.76)
    diamond(c,42,0,3,2,'#ffdff6',true)
    for(let h=0;h<9;h++){
       c.rotate(PI/18);c.fillStyle='#ffe3fbad';c.fillRect(50,-.7,1.3,1.3)
    }
    c.rotate(-PI/2)
 }
 c.restore()
 c.globalCompositeOperation='source-over';c.save();c.rotate(sin(time*.56)*.16)
 for(let j=0;j<4;j++){
    c.rotate(PI/2)
    poly(c,[0,0,3,-10,25,-25,10,-3],'#bd75ff')
    poly(c,[0,0,25,-25,10,-3],'#fdd2ff')
 }
 c.restore()
 for(let j=0;j<4;j++){
    c.rotate(PI/2)
    let len=j%2?57:42
    poly(c,[0,0,-10,-10,0,-len,10,-10],'#fff2ff')
    poly(c,[1,0,0,-len,10,-10],'#b972ff')
    poly(c,[0,-11,0,-len+4,4,-11],'#ffe3f1')
    line(c,[0,-len-10,0,-len-5],'#fff2ff',1)
 }
 diamond(c,0,0,13,16,'#6b1ace',true);glint(c,0,0,17,'#fff4ff',1.27)
 mist(c,0,0,24,24,'251,185,255',.23)
 c.restore()
}
function ground(){
 const c=bg
 c.save();c.translate(0,445+309*zoom);c.scale(zoom,zoom)
 const purple=ws>.5?'236,84,186':we>.5?'71,84,255':'137,57,255'
 mist(c,0,3,420,50,purple,.55);mist(c,0,7,234,29,'191,107,255',.4)
 mist(c,0,0,61,120,purple,.45)
 for(let i=0;i<water.length;i++){
    let [p,r,phase,h]=water[i],d=r*r*185,xx=(p-.5)*(470-300*r)+4*sin(time*3+phase*98)
    const a=(.28+.2*sin(phase*37+time*2))*(1-r)*exp(-abs(xx)*.012)
    c.fillStyle='rgba('+(h>.88?'255,214,251':purple)+','+a+')';c.fillRect(xx,d-9,1+phase*(2+33*r),.4+h*1.1)
 }
 for(let n=0;n<5;n++){
   const rad=[132,193,244,287,308][n],wave=rad+2.3*cos(time*1.2+n)
   strokeArc(c,0,0,wave,wave*.151,0,T,['#dfa2ff99','#9b57f577','#8953ff66','#bc68fda8','#9273ff4a'][n],n===3?1.3:.87)
   for(let i=0;i<6;i++){
     const start=(n%2?1:-1)*time*(.17+n*.052)+i*PI/3
     strokeArc(c,0,0,wave-6,(wave-6)*.151,start,start+.36,'#ffaeff99',1.08)
   }
 }
 for(let i=0;i<140;i++){
   const a=T*i/140+time*.111,d=i%5?4:11
   line(c,[cos(a)*270,sin(a)*40.77,cos(a)*(270+d),sin(a)*(270+d)*.151],'#cc96ff80',.8)
 }
 for(let i=0;i<12;i++){
   const a=T*i/12+time*.151,x=287*cos(a),y=43.3*sin(a)
   mist(c,x,y,27,9,purple,.8);glint(c,x,y,9,'#e0ceff',.46)
 }
 streak(c,0,0,412,'#d992ff',1.26)
 for(let j=0;j<3;j++)mist(c,0,-j*4,130/(j+1),9,'220,138,254',.56)
 c.restore()
}
function atmosphere(){
 const c=bg
 clearLayer(c)
 c.globalCompositeOperation='lighter'
 c.save();c.translate(0,445);c.scale(zoom,zoom);c.translate(0,-445)
 mist(c,0,450,394,510,'96,32,227',.26)
 if(wt>.001){
    mist(c,0,488,201,333,'72,11,204',.27*wt)
    mist(c,0,226,81,188,'90,52,255',.27*wt)
    for(let j=0;j<5;j++)mist(c,0,346+j*84,130+j*36,56,'82,30,253',wt*.17)
 }
 if(ws>.001)mist(c,0,370,510,385,'255,59,131',.4*ws)
 if(we>.001){mist(c,0,431,465,447,'33,60,255',we*.39);mist(c,0,450,130,260,'100,73,254',we*.59)}
 c.restore()
 // Distant stars and drifting snow share the same camera motion at different depths.
 for(let i=0;i<skyPoints.length;i++){
    const [u,v,w,s,h]=skyPoints[i]
    const x=L*(u*2-1)+w*parX*10,y=mix(topY,687,v)+w*parY*7,r=.43+w**6*1.65
    const a=.59+.38*sin(time*(.53+h)+s)
    c.globalAlpha=a
    c.fillStyle=h>.64?'#e1c4ff':'#9f9cf4';c.fillRect(x,y,r,r)
    if(w>.975){mist(c,x,y,13,13,'115,86,255',.64);glint(c,x,y,5+h*3,'#e7daff',1.1)}
 }
 c.globalAlpha=1
 for(let i=0;i<3;i++){
    const t=(time+i*3.8+.66)%12
    if(t>1.56)continue
    const f=t/1.56,cx=(i===1?-.33:.77)*L-f*290,cy=65+i*83+f*148
    c.save();c.translate(cx,cy);c.rotate(-.47)
    c.globalAlpha=sin(PI*f)*.78
    const g=c.createLinearGradient(0,0,182,0);g.addColorStop(0,'#e2c8ff');g.addColorStop(.3,'#9d82ff80');g.addColorStop(1,'#a35cff00')
    poly(c,[0,-.83,182,0,0,.83],g);mist(c,0,0,11,11,'140,88,255',.74);glint(c,0,0,4,'#e4c9ff');c.restore()
 }
 c.save();c.translate(0,introPan)
 if(opening)c.globalAlpha=phase===0?.36:.36+.64*fade(.9,1.68,time)
 ground();c.restore()
}
function ribbon(){
 const c=fg
 c.save();c.globalAlpha=wt*(1-scatter)
 const rad=rotation+.24*time
 for(let n=0;n<3;n++){
   let prev,tail
   for(let j=0;j<=434;j++){
     const f=j/434
     let a=T*(f*3.65+.06)+.13*sin(f*23.6)
     let rr=14+257*f**1.05+(10+13*f)*sin(f*17+1)+sin(f*61+n*1.9)*(n===0?2:6)
     let y=166+538*f+sin(f*54+n*1.4)*5+11*sin(f*23)
     const p=project(rr*sin(a),y,rr*cos(a),rad)
     if(j%19===1)tail=null
     if(prev&&p[2]>-14){
       let dt=clamp((p[2]+13)/55)*(.72+.22*sin(7*a-time*4))
       if(opening)dt*=fade(0,.58,time-1.39-(1-f)*1.61)
       c.globalAlpha=wt*(1-scatter)*dt
       if(n===0){
         line(c,[prev[0],prev[1],p[0],p[1]],'#b366ff33',7.1*zoom)
         line(c,[prev[0],prev[1],p[0],p[1]],'#facbff',1.5*zoom)
       }else line(c,[prev[0],prev[1],p[0],p[1]],n===1?'#ffaeee':'#cfb1ff',.72*zoom)
       if(n===0){
         if(j%19===1)tail=p
         if(j%19===0&&tail){
           const power=clamp(.42+.65*cos(j*.062+time*2.87))*dt*wt*(1-scatter)
           discharge(c,tail[0],tail[1],p[0],p[1],power,floor(time*6)+j,.76)
         }
         if((j+floor(time*27))%77===0)mist(c,p[0],p[1],22,22,'255,163,227',.75)
       }
     }
     prev=p
   }
 }
 c.restore()
}
function discharge(c,x1,y1,x2,y2,intensity,phase,width=1){
 if(intensity<.015)return
 const r=seed(891+phase*359),D=Math.hypot(x2-x1,y2-y1)
 const pts=[x1,y1]
 function split(ax,ay,bx,by,amp,n){
   if(!n){pts.push(bx,by);return}
   const x=(ax+bx)/2+amp*(r()-.5),y=(ay+by)/2+amp*(r()-.5)
   split(ax,ay,x,y,amp*.58,n-1);split(x,y,bx,by,amp*.58,n-1)
 }
 split(x1,y1,x2,y2,D*.31,6)
 c.save();c.globalAlpha=clamp(intensity)
 for(let i=0;i<5;i++){
   let j=(5+floor(r()*50))*2,x=pts[j],y=pts[j+1]
   const sub=[x,y]
   for(let k=0;k<6;k++){
      x+=(x2-x1)*.024+(r()-.5)*D*.078;y+=(y2-y1)*.024+(r()-.5)*D*.065
      sub.push(x,y)
   }
   line(c,sub,'#be8bff99',.72*width)
 }
 for(let [w,col] of [[20,'#6711f929'],[9,'#8742ff60'],[4,'#a774ff8e'],[1.28,'#eee2ff']])line(c,pts,col,width*w)
 mist(c,x2,y2,68,42,'122,52,249',.94);c.restore()
}
function flash(){
 const c=fg,age=time-burstTime,d=time-switchTime
 if(age<2.4){
   const f=clamp(age/1.18),r=12+620*(1-(1-f)**2)
   c.save();c.globalAlpha=1-f
   strokeArc(c,burstX,burstY,r,r,0,T,'#e2bcff',1.46)
   strokeArc(c,burstX,burstY,r*.925,r*.925,0,T,'#aa92ffb1',.77)
   mist(c,burstX,burstY,r*1.25,r*1.25,'138,69,250',.61*(1-f))
   for(let j=0;j<100;j++){
       let a=j*2.39,R=r*(.7+.35*sin(7*j))
       line(c,[burstX+cos(a)*R,burstY+sin(a)*R,burstX+cos(a)*(R+45),burstY+sin(a)*(R+45)],'#e0aaff6b',.94)
   }
   c.restore()
   if(age<.74){
     const power=(1-age/.74)**1.7
     c.save();c.globalAlpha=power;c.translate(burstX,burstY);c.rotate(-.14)
     mist(c,0,0,L*1.7,39,'152,54,255',.92);mist(c,0,0,L,8,'229,183,255',.9)
     streak(c,0,0,L*1.87,'#ffeeff',3.7*power+.51)
     glint(c,0,0,239,'#ffddff',.31);c.restore()
     discharge(c,burstX+66,topY-2,burstX,burstY,power,floor(age*9),1.3)
     for(let j=0;j<2;j++){
        const dx=(j?1:-1)*min(800,1.6*L)
        discharge(c,burstX,burstY,burstX+dx,burstY-dx*.14,power*.85,floor(age*10)+j*50,1)
     }
   }
 }
 if(d<1.9){const v=sin(PI*min(1,d/1.9));mist(c,0,440,460,398,'102,43,234',v*.36)}
 if(we>.05){
   const t=time*.84
   c.save();c.globalAlpha=we*(1-scatter)
   for(let i=0;i<6;i++){
     const theta=time*.156+i*PI/3
     for(let n=0;n<2;n++){
       const seq=[],rad=n?218:279
       for(let k=0;k<=34;k++){
         let a=theta+(n?.07:.16)+k*(PI/3-(n?.14:.32))/34
         const pos=project(-sin(a)*rad,425+cos(a)*rad+7*sin(time*1.31),0)
         seq.push(pos[0],pos[1])
       }
       line(c,seq,n?'#ffd0ff85':'#9da2ff91',(n?.9:1.2)*zoom)
     }
     const p=project(-sin(theta)*291,425+cos(theta)*291+7*sin(time*1.31),0)
     c.save();c.translate(p[0],p[1]);c.scale(p[3],p[3]);c.rotate(theta)
     mist(c,0,0,25,25,'65,100,251',.76);diamond(c,0,0,8,18,'#d3bbff');diamond(c,0,0,4,10,'#dfe9ff',true)
     glint(c,0,0,18,'#fffaff');c.restore()
   }
   c.restore()
   for(let j=0;j<4;j++){
     const phase=j*PI*.5+t,rad=227+29*cos(phase*4)
     const a=project(64*sin(phase+1),418-86*cos(phase+1),0)
     const b=project(rad*sin(phase),425-rad*cos(phase),0)
     discharge(c,a[0],a[1],b[0],b[1],we*(.61+.31*sin(j+time*3)),j*233+floor(time*7),.95)
   }
   const tt=(time-switchTime)%3.36
   if(tt<1.04)discharge(c,-120,topY-20,12,431,(1-tt)*we,floor(time*9),1.4)
 }
 if(wt>.8){
   let age=(time+2.44)%8.9
   if(age<1.02){
     const a=project(0,128,0),b=project(198*sin(2.3+time*.11),557,145)
     discharge(c,a[0],a[1],b[0],b[1],.56*(1-age),floor(time*7),.77)
   }
 }
}
function petal(c,x,y,size,angle,squeeze,a,w){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size*squeeze);c.globalAlpha=a
 c.fillStyle=grad(c.createLinearGradient(-1,-1,.72,.5),w>.52?'#ffdcff':'#f4ddff',w>.52?'#ff9acf':'#d091ff',w>.52?'#d4409b':'#842be9')
 c.beginPath();c.moveTo(-.97,.39);c.bezierCurveTo(-.36,-.6,.34,-.79,.91,-.43);c.lineTo(.74,-.24);c.lineTo(.99,-.2);c.quadraticCurveTo(.37,.65,-.97,.39);c.fill()
 c.restore()
}
function foreground(){
 const c=fg
 clearLayer(c);c.globalCompositeOperation='lighter'
 c.save();c.translate(0,introPan)
 if(wt>.01&&(!opening||time>1.39)){
   ribbon()
   const p=project(0,125,0)
   if(!opening||introLight>0)crown(p[0],p[1],wt*(1-scatter)*introLight)
 }
 if(!opening)flash()
 c.restore()
 for(let i=0;i<drops.length;i++){
   let [q,r,s,h,dir]=drops[i]
   let x,y,a
   if(i<382){
     const f=(q+time*(.026+.073*h))%1
     x=(s-.5)*(2*L+48)+sin(7*f+dir*T)*25+r*parX*19
     y=mix(topY,endY,f)
     a=(.33+.25*sin(time*(1.2+2*r)+h*213))*(1-.85*clamp((y-720)/190))
   }else{
     const f=(q+time*(.116+h*.177))%1
     x=zoom*((s-.5)*690+23*cos(f*3+h*85));y=754-zoom*f*(100+310*dir)
     a=(.45+.33*sin(time*2+dir*72))*sin(PI*f)
     if(opening)a*=fade(.88,1.57,time)
   }
   const sz=.58+r**4*2.55
   c.globalAlpha=a;c.fillStyle=dir>.62?'#fff0ff':'#bd87ff'
   c.beginPath();c.arc(x,y,sz*.67,0,T);c.fill()
   if(r>.84)mist(c,x,y,sz*4,sz*4,'177,105,255',.48)
   if(r>.98)glint(c,x,y,sz*3.2,'#dfbeff',1.16)
 }
 c.globalAlpha=1
 c.globalCompositeOperation='source-over'
 const num=Math.min(86,Math.floor(14+L*.048+ws*30))
 for(let i=0;i<num;i++){
   let [q,r,s,h,dir]=flakes[i]
   const f=(q+time*(.034+h*.046))%1
   let x=((s+f*.16+sin(3*PI*f+dir*12)*.027)%1-.5)*(2*L+64)+r*parX*41
   const y=mix(topY-32,endY+36,f)+sin(time+h*94)*7
   const sz=2.5+9*r**2+3*ws
   const a=clamp(.13+r*.74+.12*ws)*clamp((endY-y)*.006)
   petal(c,x,y,sz,dir*18+1.37*time+.75*sin(h*T+time),.14+abs(cos(time*1.8+q*18))*.89,a,dir)
 }
}

;
function climb(t){
 const f=clamp((t-1.1)/2.14),h=1-f,y=125+629*h
 const a=PI*(1.6+f*6.9),r=(64+233*h)*sin(f*PI)**.48
 const p=project(sin(a)*r,y,r*cos(a),.18*time)
 return [p[0],p[1]+introPan]
}
function lightTrail(c,t,track,life,amount,w){
 if(amount<.002)return
 const [x,y]=track(t)
 c.save();c.globalAlpha=amount
 let px=x,py=y
 for(let i=1;i<64;i++){
   const v=i/64,[a,b]=track(t-life*v),k=(1-v)**1.65
   c.globalAlpha=amount*k
   for(const [width,col] of [[22,'#7829f81a'],[7,'#c38aff6a'],[1.9,'#fff3ff']]){
     line(c,[px,py,a,b],col,w*(.21+.79*k)*width)
   }
   if(i%2===0){
      const d=sin(73*i+t*5)*v*28
      glint(c,a+d,b+cos(i*3)*14*v,2+i%5,i%3?'#ffd1ff':'#a296ff')
   }
   px=a;py=b
 }
 c.globalAlpha=amount
 mist(c,x,y,103*w,103*w,'112,47,255',.75)
 mist(c,x,y,28*w,28*w,'255,176,255',.96)
 streak(c,x,y,124*w,'#dfa8ff',1.3)
 glint(c,x,y,35*w,'#fff4ff',1.3)
 c.restore()
}
function starShower(c,x,y,age,size,count,which){
 if(age<=0||age>=1.9)return
 const rand=seed(which*993+6242)
 c.save()
 const p=age/1.9,grow=(1-(1-p)**3)*size
 c.globalAlpha=1-fade(0,.35,age)
 mist(c,x,y,90,90,'195,127,255',.63)
 c.globalAlpha=1
 for(let i=0;i<count;i++){
    const theta=T*(i+rand()*.9)/count,speed=.25+.75*rand(),bend=(rand()-.5)*.3
    const dx=cos(theta)*grow*speed,dy=sin(theta)*grow*speed
    const sx=x+dx+dy*bend,sy=y+dy+size*.35*p*p
    const power=clamp((1-p)*1.68)*(.35+rand()*.65)*(.85+.15*sin(i*3.7+age*13))
    c.globalAlpha=power
    let k=(1-p)*.21
    const warm=i%5===0
    line(c,[sx,sy,sx-dx*k,sy-dy*k],warm?'#ffcf95a4':'#c29afeb3',1.15)
    const r=rand()
    if(r>.86)glint(c,sx,sy,4+r*6,warm?'#ffddb4':'#ffe2ff')
    else{c.fillStyle=warm?'#ffe0ae':'#dfb5ff';c.fillRect(sx,sy,1+r,1+r)}
 }
 c.restore()
}
function openingEffects(){
 const c=fg,y=445+309*zoom+introPan
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round'
 if(time<1.43)lightTrail(c,time,comet,.55,1-fade(1.07,1.43,time),1.24)
 if(time>1.05&&time<2.74){
    const p=clamp((time-1.05)/1.66),a=1-p
    c.globalAlpha=a*a
    mist(c,0,y,656,101,'146,65,255',.96)
    mist(c,0,y,234,47,'255,182,255',.85)
    streak(c,0,y,723,'#ffccff',2)
    for(let i=0;i<3;i++){
      let rad=(1-a**3)*(425+i*64)+.02
      strokeArc(c,0,y,rad,rad*.146,0,T,'#e6beffbb',1.6)
    }
    c.globalAlpha=1
 }
 if(time>1.1&&time<3.74)lightTrail(c,time,climb,.36,fade(1.1,1.41,time)*(1-fade(3.21,3.73,time)),.82)
 const star=project(0,125,0)
 if(time>3.18&&time<4.53){
   const y=star[1]+introPan,a=clamp((time-3.18)/1.35)
   c.globalAlpha=fade(0,.095,a)*pow(1-a,2)
   mist(c,0,y,550,110,'143,87,255',.8);streak(c,0,y,793,'#ffe0ff',2.15)
   glint(c,0,y,149,'#fff0ff',.61);c.globalAlpha=1
   starShower(c,0,y,time-3.2,164,96,2)
 }
 const d=min(.59*L,502),size=min(161,L*.29)
 starShower(c,-d,300,time-3.58,size,76,1)
 starShower(c,d*.91,224,time-4.07,size*.82,64,3)
 starShower(c,-d*.83,191,time-5.72,size*.58,40,5)
 starShower(c,d*1.18,365,time-6.08,size*.76,56,6)
 c.restore()
}

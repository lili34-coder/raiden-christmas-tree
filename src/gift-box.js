const paintGiftBox = (() => {
  const {PI,sin,cos,sqrt,abs,max,min}=Math
  const TAU=PI*2, mix=(a,b,q)=>a+(b-a)*q, sat=x=>min(1,max(0,x))
  function ease(a,b,x){const q=sat((x-a)/(b-a));return q*q*(3-2*q)}
  let seed=752024
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const dots=[],paths=[],nodes=[]
  const colors=['#9687ff','#93b9ff','#c0a0ff','#ddd5ff','#93e3ff','#f8fcff','#ffe3ff']
  function particle(p,lid,kind,side=-1) {
    const r=rand(), glow=rand(),theta=TAU*rand(),rad=rand()
    const color=kind===0?(r<.29?0:r<.51?1:r<.75?2:r<.92?3:5):
      kind===1?(r<.3?4:r<.62?3:5):(r<.28?6:r<.54?3:r<.79?4:5)
    dots.push({x:p[0],y:p[1],z:p[2], lid,kind,side,color,
      s:(kind===0?.61:.81)+.92*rand()**3+(glow>.98?.87:0),
      v:(.38+.62*rand())*(kind===0?.78:.96),
      phase:TAU*rand(), freq:1.5+rand()*3.5,glow,
      delay:(lid?.28:.40)+.50*rand()+.13*p[1]/140,
      dx:cos(theta)*rad*355, dz:sin(theta)*rad*355,
      up:130+530*rand(),swirl:rand()*3.5-1.75})
  }
  function path(pts,lid,style,side=-1){
    paths.push({pts:pts.map(p=>{nodes.push([...p,lid,0,0]);return nodes[nodes.length-1]}),style,side,lid})
  }
  function edge(a,b,lid,kind,n,side=-1) {
    path([a,b],lid,kind,side)
    for(let i=0;i<n;i++){
      const q=rand(), s=rand()**3*3.3+.38
      particle(a.map((v,j)=>mix(v,b[j],q)+(rand()-.5)*s*2),lid,kind,side)
    }
  }
  function facePoint(side,u,y,R){
    switch(side){
      case 0:return [u,y,R]
      case 1:return [R,y,-u]
      case 2:return [-u,y,-R]
      default:return [-R,y,u]
    }
  }
  // The faces, brass-fine seams, and ribbon bands are separate 3D surfaces.
  for(const lid of [0,1]){
    const R=lid?111:105, lo=lid?-63:-21, hi=lid?-21:130
    for(let j=0;j<4;j++){
      const point=(u,y)=>facePoint(j,u,y,R)
      function quad(w,style){
        path([point(-w,lo),point(w,lo),point(w,hi),point(-w,hi)],lid,style,j)
      }
      quad(R,3);quad(19,4)
      for(let i=0;i<(lid?255:930);i++)
        particle(point((rand()*2-1)*R,mix(lo,hi,rand())),lid,0,j)
      for(let i=0;i<(lid?127:445);i++)
        particle(point((rand()*2-1)*19,mix(lo,hi,rand())),lid,1,j)
      for(const x of [-19,19])edge(point(x,lo),point(x,hi),lid,1,lid?14:44,j)
      edge(point(-R,lo),point(-R,hi),lid,2,lid?23:72)
      edge(point(-R,lo),point(R,lo),lid,2,85,j)
      edge(point(-R,hi),point(R,hi),lid,2,95,j)
    }
  }
  for(let i=0;i<970;i++)particle([rand()*222-111,-63,rand()*222-111],1,0)
  for(let ax=0;ax<2;ax++){
    const p=(u,v)=>ax?[u,-63,v]:[v,-63,u]
    path([p(-19,-111),p(19,-111),p(19,111),p(-19,111)],1,4)
    for(let j=0;j<550;j++)particle(p(rand()*38-19,rand()*222-111),1,1)
    for(const x of [-19,19])edge(p(x,-111),p(x,111),1,1,83)
  }
  // Two folded loops. The width vector twists from the centre knot to the folded edge.
  const ca=cos(.725),sa=sin(.725)
  const diagonal=(u,y,v)=>[u*ca-v*sa,y,u*sa+v*ca]
  const cubic=(a,b,d,e,t)=>((1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*d+t**3*e)
  for(const side of [-1,1]){
    function loop(t,w){
      const q=t<.5?2*t:2*t-1
      const x=t<.5?cubic(2,56,117,123,q):cubic(123,127,50,3,q)
      const y=t<.5?cubic(-73,-178,-164,-125,q):cubic(-125,-86,-78,-73,q)
      const h=10+10*sin(PI*t)**.65
      const a=.6*sin(t*TAU+.17)+.12*side
      return diagonal(side*(x+w*h*.33*sin(PI*t)),y+w*h*sin(a)+side*4*sin(PI*t),w*h*cos(a)-7*sin(TAU*t))
    }
    for(let j=0;j<38;j++){
      const p=j/38,q=(j+1)/38
      path([loop(p,-1),loop(q,-1),loop(q,1),loop(p,1)],1,5)
    }
    for(const w of [-1,1])path(Array.from({length:48},(_,j)=>loop(j/47,w)),1,2)
    for(let i=0;i<1120;i++){
      const w=i%3===0?(rand()<.5?-1:1)*(.92+rand()*.11):rand()*2-1
      particle(loop(rand(),w),1,2)
    }
  }
  for(let i=0;i<320;i++){
    const a=TAU*rand(),r=rand()**.5
    particle(diagonal(22*cos(a)*r,-74+(rand()-.5)*23,17*sin(a)*r),1,2)
  }
  for(let i=0;i<320;i++)particle([rand()*182-91,rand()*130-12,rand()*182-91],0,0)
  dots.sort((a,b)=>a.color-b.color)
  return function paintGiftBox(c,t,age,turn=0){
    if(age>=1.65)return
    const u=max(age,0), breeze=sin(t*1.78)
    const yaw=.722+turn+.59*sin(t*.278), co=cos(yaw),si=sin(yaw)
    const tilt=.246+.021*sin(t*.92),cy=cos(tilt),sy=sin(tilt)
    const front=[co,-si,-co,si].map(n=>.18+.82*ease(-.1,.27,n))
    const push=ease(.06,.53,u), lift=push*142+max(0,u-.53)*109
    const twist=-.27*push-.37*max(0,u-.49)
    const ct=cos(twist),st=sin(twist)
    const lidScale=1-ease(.34,.83,u), bodyScale=1-ease(.52,1.09,u)
    const flare=ease(.065,.33,u)*(1-ease(.39,1.44,u))
    const pulse=sin(PI*ease(0,.18,u)), end=1-ease(1.2,1.65,u)
    let X,Y,Z
    function project(x,y,z,lid){
      const a=x*co+z*si,b=z*co-x*si
      let px=a,py=y*cy+b*sy
      Z=b*cy-y*sy
      if(lid&&u>0){
        px=a*ct-(py+43)*st-18*push
        py=(py+43)*ct+a*st-43-lift+5*pulse
      } else if(u>0)py+=pulse*5+ease(.32,1.25,u)*28
      const scale=1480/(1480-Z)
      X=px*scale;Y=py*scale
    }
    c.save()
    const opacity=c.globalAlpha
    c.translate(0,3.9*breeze)
    c.globalCompositeOperation='lighter'
    function glow(x,y,r,a,shade=0) {
      if(a<.01)return
      const g=c.createRadialGradient(x,y,0,x,y,r)
      g.addColorStop(0,shade===1?'#c2f3ff':shade===2?'#fff2ff':'#a087ff')
      g.addColorStop(.19,shade===1?'rgba(93,188,255,.56)':'rgba(141,94,255,.60)')
      g.addColorStop(.49,shade===1?'rgba(50,105,252,.2)':'rgba(107,51,252,.2)')
      g.addColorStop(1,'rgba(68,32,213,0)')
      c.fillStyle=g;c.globalAlpha=opacity*min(1,a);c.fillRect(x-r,y-r,r*2,r*2)
    }
    function star(x,y,r,a) {
      c.fillStyle='#fffafa'; c.globalAlpha=opacity*a
      c.beginPath();c.moveTo(x-r*.76,y);c.lineTo(x-r*.105,y-r*.13)
      c.lineTo(x,y-r);c.lineTo(x+r*.105,y-r*.13);c.lineTo(x+r*.76,y)
      c.lineTo(x+r*.105,y+r*.13);c.lineTo(x,y+r);c.lineTo(x-r*.105,y+r*.13)
      c.closePath();c.fill()
    }
    glow(0,19,218,.37*bodyScale)
    glow(0,-46-lift,157,.31*lidScale,1)
    glow(0,-73-lift,76,(.67+.08*breeze)*lidScale,2)
    for(const p of nodes){
      project(p[0],p[1],p[2],p[3]);p[4]=X;p[5]=Y
    }
    c.lineCap='round';c.lineJoin='round'
    for(const p of paths){
      const k=p.style,a=(p.lid?lidScale:bodyScale)*(p.side===-1?1:front[p.side])*opacity
      if(a<.005)continue
      c.beginPath()
      for(let i=0;i<p.pts.length;i++){
        const pt=p.pts[i]
        if(!i)c.moveTo(pt[4],pt[5]);else c.lineTo(pt[4],pt[5])
      }
      if(k>2) {
        c.closePath()
        c.fillStyle=k===3?'#805eff':k===4?'#99d9ff':'#a3a1ff'
        c.globalAlpha=(k===3?.155:k===4?.35:.27)*a;c.fill()
      } else {
        c.strokeStyle=k===1?'#7bdfff':'#b49bff'
        c.lineWidth=7;c.globalAlpha=.1*a;c.stroke()
        c.lineWidth=2.8;c.globalAlpha=.19*a;c.stroke()
        c.strokeStyle=k===1?'#b7f4ff':'#ffedff'
        c.lineWidth=k===1?.95:1.13;c.globalAlpha=.62*a;c.stroke()
      }
    }
    if(flare>0){
      const h=-24-push*14
      glow(0,h,228,flare*.86)
      glow(0,h,136,flare,1)
      glow(0,h,67,flare,2)
      c.save();c.translate(0,h);c.scale(1,.085);glow(0,0,247,flare,2);c.restore()
      star(0,h,72,flare*.92)
    }
    // Conserve total light on compact displays with fewer, slightly larger grains.
    const compact=c.canvas&&(c.canvas.clientWidth||c.canvas.width)<620
    let col=-1
    for(let j=0;j<dots.length;j++){
      const d=dots[j]
      if(compact&&j%2&&d.glow<.993)continue
      const life=sat((u-d.delay)/.87), q=life*(2-life)
      const a=(1-ease(.34,1,life))*end
      if(a<.015)continue
      const beat=.5+.5*sin(t*d.freq+d.phase)
      const flash=beat**6
      let x=d.x,y=d.y,z=d.z
      if(q>0){
        const angle=q*d.swirl,ca=cos(angle),sa=sin(angle)
        const dx=d.x+q*d.dx,dz=d.z+q*d.dz
        x=ca*dx-sa*dz;z=ca*dz+sa*dx
        y+=q*(58-d.up*.48)-d.up*life*life
      }
      project(x,y,z,d.lid)
      const side=d.side<0?1:front[d.side]+q*(1-front[d.side])
      const alpha=min(1,(.53+.47*beat+.29*flash+q*.39)*d.v*side*(.89+Z*.0007))*a
      if(alpha<.06)continue
      const s=d.s*(1+.48*flash+.24*q)*(compact?1.36:1)
      if(d.glow>.987&&alpha>.18){
        glow(X,Y,8+12*flash,alpha*(.34+.51*flash),j%3)
        if(d.glow>.993&&flash>.25)star(X,Y,4+8*flash,alpha*.96)
        col=-1
      }
      if(col!==d.color){col=d.color;c.fillStyle=colors[col]}
      c.globalAlpha=alpha*opacity
      c.fillRect(X-s*.5,Y-s*.5,s,s)
    }
    c.restore()
  }
})()

// Vertex data for three sculptures. Positions are in world space, with +Z toward the viewer.
const N=28700,K=8,garland=21400,starEdge=27200
const models=[new Float32Array(N*K),new Float32Array(N*K),new Float32Array(N*K)]
const random=seed(35232),seeds=Float32Array.from({length:N*4},random)
function color(hex){return [hex>>16,(hex>>8)&255,hex&255]}
function makeForm(target){
 const r=seed(3203+target),gauss=()=>r()+r()+r()-1.5,a=models[target]
 const pick=colors=>colors[floor(r()*colors.length)]
 function point(i,x,y,z,size,col,b=1,kind=0){
   const k=i*K
   a[k]=x;a[k+1]=y;a[k+2]=z;a[k+3]=size
   a[k+4]=(col>>16)*b/255;a[k+5]=((col>>8)&255)*b/255;a[k+6]=(col&255)*b/255;a[k+7]=kind
 }
 if(!target){
   const lilac=[0x6132ff,0x962bff,0xbc78ff,0x9d58ff,0x8828ff,0x504aff,0x758bff,0xc287ff,0x3931ff,0xc22dfe,0x643dfe,0x5a32ff,0xbaa6ff,0xff58aa]
   const icy=[0xf7ecff,0xff61b9,0xff9dbe,0x64caff,0xb289ff,0xff76ec,0xffb84c,0x846dff]
   const hems=[262,323,390,459,535,615,699],weights=[.042,.074,.108,.14,.176,.21,.25]
   let count=0
   for(let tier=0;tier<7;tier++){
     const hem=hems[tier],radius=(hem-149)*.422,n=floor(garland*weights[tier])+(tier===6?9:0)
     const len=tier===0?87:112+tier*6,stems=23+tier*5,o=r()*T
     const angles=Array.from({length:stems},(_,k)=>o+(k+r()*.58)*T/stems)
     const ends=angles.map(()=>.89+r()*.17),levels=angles.map(()=>gauss()*21)
     for(let j=0;j<n&&count<garland;j++){
       let idx=floor(r()*stems),f=r()**.59
       const spray=r()<.13,hook=r(),wide=(tier?mix(.26,.49,tier/6):0)
       const angle=angles[idx]+.36*(f-1)+gauss()*(.054+(1-f)*.14)+(spray?.22*gauss():0)
       let dist=radius*(wide+(1-wide)*f**1.33)*(ends[idx]+gauss()*.063)
       let yy=hem-len*pow(1-f,1.58)-13*pow(f,7)+levels[idx]*f+gauss()*(10+spray*24+(1-f)*13)
       yy+=3*sin(7*angle+tier+f*3)
       if(!tier){yy=max(170,yy);dist*=clamp((yy-167)/30)}
       let sz=.77+pow(r(),2)*2.27,b=(.35+.63*r())*(.43+.79*f),type=0
       let shade=pick(lilac)
       if(spray){dist*=.54+r()*.7;sz*=.8;b*=.65}
       if(hook>.969){shade=pick(icy);sz=2.9+3.91*r();b=.7+r()*.42}
       if(hook>.9975){type=1;sz=14+19*r();shade=pick(icy);b=.85+r()*.37}
       if(hook<.0021){type=3;sz=9+7*r();shade=0xff9ada;b=1.12}
       if(hook>.45&&hook<.46){sz=11+18*r();b=.09}
       point(count++,dist*sin(angle),yy,dist*cos(angle),sz,shade,b,type)
     }
   }
   // A loosely braided spiral with tiny stars riding its edge.
   for(let i=garland;i<starEdge;i++){
     let f=r(),v=r(),offset=v<.35?gauss()*3:gauss()*(8+16*f)
     const thin=v<.22
     let strand=v>.88?2:v>.68?1:0
     let angle=T*(f*3.65+.06)+.13*sin(f*23.6)+offset*.004
     let rr=(14+257*f**1.05)+(10+13*f)*sin(f*17+1)+offset*.8+sin(f*61+strand*1.9)*(thin?2:6)
     let y=166+538*f+offset*.67+sin(f*54+strand*1.4)*5+11*sin(f*23)
     let t=r(),sz=thin?1+r()*1.76:.6+r()*1.96
     let shade=pick(thin?[0xffcff5,0xffe4fb,0xe1bcff,0xfac7ff]:[0x956aff,0xff9bed,0xaa9cfe,0xffb4ec,0xc875ff,0xffcd9e]),b=thin?.78:.26+r()*.57,kind=0
     if(t>.996){sz=14+r()*18;kind=1;b=1;shade=pick(icy)}
     else if(t>.946){sz=3+r()*3;b=1;shade=pick(icy)}
     point(i,rr*sin(angle),y,rr*cos(angle),sz,shade,b,kind)
   }
   for(let i=starEdge;i<N;i++){
     const f=r(),ang=r()*T,d=(.82+r()**2*.73)*(34+f*225),y=164+f*535+gauss()*99
     point(i,d*sin(ang),y,d*cos(ang),.7+2*r(),pick(icy),r()*.64+.16)
   }
 }else if(target===1){
   const ice=[0x555bff,0x7664ff,0x56aaff,0xac8aff,0xdeb4ff,0x635aff,0x988bff,0xf1c3ff]
   const path=[[52,-178],[-100,22],[-17,15],[-63,176],[105,-31],[19,-18],[52,-178]]
   for(let i=0;i<N;i++){
     let x,y,z,sz=.7+r()**2*2.4,b=.38+.56*r(),kind=0,hue=pick(ice)
     if(i<8100){
       const seg=pick([0,0,1,2,2,3,3,4,5,5]),f=r(),p=path[seg],q=path[seg+1]
       let u=r(),side=r()>.5?1:-1
       const bevel=(u>.36?1-r()*.22:r()),width=gauss()*(u>.68?4:9)
       x=mix(p[0],q[0],f)*bevel+width;y=mix(p[1],q[1],f)*bevel+width
       z=side*(44*(1-bevel)+gauss()*9)
       if(u>.82){sz=1.4+2*r();b=.65+r()*.4;hue=pick([0xffcdff,0xf2e5ff,0x87dfff])}
     }else if(i<22200){
       const ring=pick([0,1,1,1,2,3,3,4,5,5,6,6]),theta=r()*T
       let angle=(floor(theta*6/PI)+.06+((theta*6/PI)%1)*.88)*PI/6
       let rho=[187,202,207,224,243,256,270][ring]+gauss()*[7,12,4,3,22,4,2][ring]
       if(ring===4){rho=235+r()*(floor(angle*64/PI)%8===0?19:8);angle=floor(angle*64/PI)*PI/64}
       if(ring===6){let factor=abs(((angle*3/PI+.5)%1)-.5);rho+=52*exp(-factor*18)}
       x=rho*sin(angle);y=rho*cos(angle);z=gauss()*(ring%2?23:6)+16*sin(3*angle)
       if(ring===0||ring===4){hue=0xffbcdf;b*=.9}
     }else{
       const f=r()*T,sgn=i%2?1:-1,rr=322+gauss()*20
       x=rr*sin(f);y=rr*(.36*cos(f)+sgn*.385*sin(f))+gauss()*14;z=rr*cos(f)*.9
       b*=.76
       if(i>26200){let theta=r()*T,rad=160+r()*216;x=rad*cos(theta);y=rad*sin(theta);z=gauss()*300;b*=.78}
     }
     if(r()<.003){sz=11+17*r();kind=1;b=1;hue=0xcfaaff}
     point(i,x,425+y,z,sz,hue,b,kind)
   } }
}
makeForm(0);makeForm(1)

;
function makeAtlas(){
  const a=canvas(256,256),c=a.getContext('2d')
  const white='255,255,255'
  c.translate(64,64)
  function round(r,stops){
    const g=c.createRadialGradient(0,0,0,0,0,r)
    for(const [s,o] of stops)g.addColorStop(s,'rgba(255,255,255,'+o+')')
    c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2)
  }
  round(64,[[0,1],[.135,1],[.21,.9],[.31,.28],[.5,.096],[.69,.032],[1,0]])
  c.translate(128,0);mist(c,0,0,63,63,white,.3);mist(c,0,0,32,32,white,.7)
  glint(c,0,0,62,'white');c.save();c.rotate(.78);glint(c,0,0,27,'#ffffff9f');c.restore()
  round(19,[[0,1],[.3,1],[1,0]])
  c.translate(-128,128);mist(c,0,0,64,64,white,.38)
  c.fillStyle='white';c.beginPath();c.moveTo(34,-28);c.bezierCurveTo(31,-4,27,20,-29,32);c.quadraticCurveTo(-34,-10,34,-28);c.fill()
  c.translate(128,0);mist(c,0,0,64,64,white,.6)
  for(let i=0;i<5;i++){
    c.rotate(T/5);c.fillStyle=grad(c.createLinearGradient(0,0,0,-45),'#ffffff38','#ffffffad','#ffffff')
    c.beginPath();c.moveTo(0,-4);c.quadraticCurveTo(-24,-24,-6,-45);c.lineTo(0,-39);c.lineTo(6,-45);c.quadraticCurveTo(23,-24,0,-4);c.fill()
  }
  glint(c,0,0,17,'white')
  return a
}
const atlas=makeAtlas(),stride=7,vtx=new Float32Array(N*stride)
function makeRenderer(out){
 let gl
 try{gl=out.getContext('webgl',{antialias:false,alpha:false,depth:false,preserveDrawingBuffer:true,powerPreference:'high-performance'})}catch(e){}
 if(!gl){
   const ctx=out.getContext('2d',{alpha:false}),pal=[0x9a46ff,0xffa4e9,0xe2d9ff,0x7476ff,0xed70b2,0xffcea0,0xb16fff].map(color)
   const sprites=pal.map(v=>{
     const tint=canvas(256,256),c=tint.getContext('2d')
     c.drawImage(atlas,0,0);c.globalCompositeOperation='source-in';c.fillStyle='rgb('+v+')';c.fillRect(0,0,256,256)
     return tint
   })
   return ()=>{
     setup(ctx);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.fillStyle='black';ctx.fillRect(-CX/U-2,topY-1,W/U+4,endY-topY+2)
     ctx.globalCompositeOperation='lighter'
     for(let i=0;i<N;i++){
       const j=i*stride,r=vtx[j+3],g=vtx[j+4],b=vtx[j+5],id=vtx[j+6],d=vtx[j+2]
       let h=r>b*1.07?g>b?5:4:g>b*.74?2:r>b*.79?1:r<b*.56?3:g<b*.38?0:6
       ctx.globalAlpha=clamp(max(r,b))
       ctx.drawImage(sprites[h],(id%2)*128,(id>>1)*128,128,128,vtx[j]-d*.5,vtx[j+1]-d*.5,d,d)
     }
   }
 }
 function initGL(){
   const program=gl.createProgram()
   for(const [type,source] of [[gl.VERTEX_SHADER,`
   attribute vec3 position;
   attribute vec4 color;
   uniform vec4 view;
   uniform float resX;
   varying vec3 tint;
   varying vec2 cell;
   void main(){
     gl_Position=vec4(position.x*view.x+view.w,(view.z-position.y)*view.y,0.0,1.0);
     gl_PointSize=max(1.0,position.z*view.x*0.5*resX);
     tint=color.xyz;
     cell=vec2(mod(color.w,2.),floor(color.w*.5));
   }`],[gl.FRAGMENT_SHADER,`
   precision mediump float;
   varying vec3 tint;
   varying vec2 cell;
   uniform sampler2D atlas;
   void main(){
     float glow=texture2D(atlas, (cell+gl_PointCoord)*.5).a;
     gl_FragColor=vec4(tint*glow,1.0);
   }`]]){
     const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh)
     if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
     gl.attachShader(program,sh)
   }
   gl.linkProgram(program)
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
   gl.useProgram(program)
   const view=gl.getUniformLocation(program,'view'),resX=gl.getUniformLocation(program,'resX')
   const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,vtx.byteLength,gl.DYNAMIC_DRAW)
   for(const [attr,n,offset] of [['position',3,0],['color',4,12]]){
     let loc=gl.getAttribLocation(program,attr);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,28,offset)
   }
   const tex=gl.createTexture()
   gl.bindTexture(gl.TEXTURE_2D,tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(0,0,0,1)
   return ()=>{
     gl.viewport(0,0,W,H);gl.clear(gl.COLOR_BUFFER_BIT)
     gl.uniform4f(view,2*U/W,2*U/H,(H*.5-CY)/U,2*CX/W-1);gl.uniform1f(resX,W)
     gl.bufferSubData(gl.ARRAY_BUFFER,0,vtx);gl.drawArrays(gl.POINTS,0,N)
   }
 }
 let draw=initGL()
 out.addEventListener('webglcontextlost',e=>e.preventDefault())
 out.addEventListener('webglcontextrestored',()=>{draw=initGL()})
 return ()=>{if(!gl.isContextLost())draw()}
}
const drawParticles=makeRenderer(dust)
let time=0, mode=0, from=0,angle=0,tilt=0,zoom=1, targetZoom=1, targetTilt=0, turn=0, switchTime=-9,burstTime=-8,burstX=0,burstY=430
let wt=1,we=0,ws=0,rotation=0,transition=1,scatter=0
const speeds=[.138,0,.078]
function project(x,y,z,theta=rotation){
   const c=cos(theta),s=sin(theta),vx=c*x+s*z,vz=c*z-s*x
   y-=445
   const dep=vz*cos(tilt)-y*sin(tilt),f=zoom*1700/(1700-dep)
   return [vx*f,445+(y*cos(tilt)+vz*sin(tilt))*f,dep,f]
}
function particles(){
 const A=models[from],B=models[mode],ct=cos(tilt),st=sin(tilt)
 const burstAge=spreadClock()
 const co=cos(rotation),si=sin(rotation),orbit=.24*time,sw=cos(orbit),ss=sin(orbit),cr=cos(time*.156),sr=sin(time*.156)
 const mt=transition,active=mt<1,blast=burstAge<2.56
 const zt=sqrt(zoom),swirl=sin(mt*PI)
 for(let i=0,k=0,l=0,h=0;i<N;i++,k+=K,l+=stride,h+=4){
    let r=seeds[h],q=seeds[h+1],s=seeds[h+2],u=seeds[h+3],t=mt
    let x=B[k],y=B[k+1],z=B[k+2],kind=B[k+7]
    let size=B[k+3]*(kind===1?1:kind>1?1.12:2.87)
    const gar=i>=garland&&i<starEdge,orb=i>=8100&&i<22200
    if(gar&&mode===0){x=B[k]*sw+z*ss;z=z*sw-B[k]*ss}
    if(orb&&mode===1){x=B[k]*cr-(y-425)*sr;y=425+(y-425)*cr+B[k]*sr}
    if(active){
       t=smooth(clamp((mt-q*.26)*1.35135))
       let ax=A[k],ay=A[k+1],az=A[k+2],ak=A[k+7]
       if(gar&&from===0){ax=A[k]*sw+az*ss;az=az*sw-A[k]*ss}
       if(orb&&from===1){ax=A[k]*cr-(ay-425)*sr;ay=425+(ay-425)*cr+A[k]*sr}
       x=mix(ax,x,t);y=mix(ay,y,t);z=mix(az,z,t)
       size=mix(A[k+3]*(ak===1?1:ak>1?1.12:2.87),size,t)*(1-.3*sin(t*PI))
       if(t<.5)kind=A[k+7]
       const a=sin(t*PI),phase=s*T+mt*5,rad=(28+r*365)*a
       x+=cos(phase)*rad;y+=a*((u-.5)*337-56);z+=sin(phase)*rad
    }
    let appear=1
    if(opening&&time<3.6){
       const tier=clamp((717-y)/552)
       const age=time-(.94+1.21*tier+.32*q)
       if(age<=0){vtx[l]=4*L;vtx[l+1]=0;vtx[l+2]=1;continue}
       const travel=clamp(age/(.68+r*.29+.11*tier))
       const settle=smooth(travel),k=1-settle
       const twist=k*(3.2+s*2.1)+u*T
       const radius=(34+267*r)*(1+.44*sin(PI*travel))
       x=x*settle+k*radius*sin(twist)
       z=z*settle+k*radius*cos(twist)
       y=mix(749+(s-.5)*9,y,settle)-sin(travel*PI)*(31+77*s+86*tier)
       appear=fade(0,.24,travel)*(.58+.42*settle+sin(PI*travel)*.39)
       size*=.69+.31*settle
    }
    let xx=x*co+z*si,zz=z*co-x*si
    let shimmer=sin(time*(1.02+r*2.63)+s*77)
    if(we>0){
       const k1=we*4*sin(y*.023+time*1.56)
       xx+=k1; y+=we*7*sin(time*1.31)
    }
    if(ws>0&&i>=10200){xx+=ws*(sin(y*.03+time*1.2)*(3.2+u*2.7)+1.2*shimmer);y+=ws*1.88*shimmer}
    if(gar&&wt>.001){y+=wt*1.2*shimmer;xx+=wt*1.13*sin(q*24+time*2)}
    if(i>=starEdge&&wt>.01){y-=wt*18*sin(time*.52+q*31);xx+=wt*6*shimmer}
    const dy=y-445,dep=zz*ct-dy*st
    let f=1700/(1700-dep),sx=xx*f*zoom,sy=445+(dy*ct+zz*st)*f*zoom
    if(blast){
       const vx=sx-burstX,vy=sy-burstY,dist=sqrt(vx*vx+vy*vy)
       const age=clamp((burstAge-.00043*dist-q*.14)/1.93)
       let radial=age<.34?1-pow(1-age/.34,3):smooth((1-age)/.66)
       const amp=radial*(85+355*r*r)/(dist+48)
       sx+=amp*vx+radial*(84*sin(5*age+u*32)+90*(q-.5))
       sy+=amp*vy+radial*((s-.57)*159-59*sin(age*PI))
       size*=1+radial*.32
    }
    const depth=clamp(.78+dep*.0026,.17,1.28)
    const blink=kind===1?.96+.32*shimmer+.34*sin(time*3+q*39):.86+.24*shimmer
    let b=appear*(.31+.77*depth)*blink*(.99+.1*cos(y*.038+time*1.6))*(1+scatter*.7+swirl*.47)
    if(gar&&dep<0)b*=1-.64*wt
    vtx[l]=sx;vtx[l+1]=sy+introPan;vtx[l+2]=size*f*zt*(.99+.12*shimmer)
    vtx[l+3]=(active?mix(A[k+4],B[k+4],t):B[k+4])*b
    vtx[l+4]=(active?mix(A[k+5],B[k+5],t):B[k+5])*b
    vtx[l+5]=(active?mix(A[k+6],B[k+6],t):B[k+6])*b
    vtx[l+6]=kind
 }
 drawParticles()
}

 const $=s=>document.querySelector(s), PI=Math.PI,T=PI*2,{sin,cos,sqrt,pow,abs,exp,min,max,floor}=Math
const clamp=(x,a=0,b=1)=>min(b,max(a,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=t=>t*t*(3-2*t)
function seed(n){return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296}}
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const sky=$('#sky'),base=$('#field'),dust=$('#dust'),light=$('#light')
const back=sky.getContext('2d',{alpha:false,willReadFrequently:true}),bg=base.getContext('2d'),fg=light.getContext('2d')
let W,H,U,CX,CY,L,topY,endY,DPR
function grad(g,...stops){for(let i=0;i<stops.length;i++)g.addColorStop(i/(stops.length-1),stops[i]);return g}
function mist(c,x,y,w,h,rgb,a=1){
  if(w<=0||h<=0||a<=.001)return
  c.save();c.translate(x,y);c.scale(w,h)
  let g=c.createRadialGradient(0,0,0,0,0,1)
  for(const [p,v] of [[0,1],[.16,.78],[.42,.39],[.7,.115],[1,0]])g.addColorStop(p,'rgba('+rgb+','+clamp(v*a)+')')
  c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
}
function poly(c,pts,color){
  c.fillStyle=color;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.closePath();c.fill()
}
function line(c,pts,color,width=1){
  c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.lineWidth=width;c.strokeStyle=color;c.stroke()
}
function glint(c,x,y,r,col,asp=1){
  c.save();c.translate(x,y);c.scale(r,r*asp);c.fillStyle=col;c.beginPath();c.moveTo(0,-1)
  for(let j=0;j<4;j++){c.bezierCurveTo(.052,-.083,.083,-.052,1,0);c.rotate(PI/2)}
  c.fill();c.restore()
}
function setup(c){c.setTransform(U,0,0,U,CX,CY)}
function paintSky(){
 const c=back,rand=seed(199802),noisearr=Float32Array.from({length:65536},rand)
 function noise(x,y){
   const i=floor(x),j=floor(y),k=(i&255)+((j&255)<<8),n=((i+1)&255)+((j&255)<<8)
   const a=smooth(x-i),b=smooth(y-j)
   return mix(mix(noisearr[k],noisearr[n],a),mix(noisearr[(k+256)&65535],noisearr[(n+256)&65535],a),b)
 }
 function clouds(x,y){
   let a=.52,n=0
   for(let i=0;i<7;i++){n+=noise(x,y)*a;const t=x*1.65-y*1.21;y=x*1.21+y*1.65;x=t;a*=.5}return n
 }
 setup(c)
 const horizon=703
 let g=grad(c.createLinearGradient(0,topY,0,horizon),'#040517','#080924','#100e35','#201553','#51338c')
 c.fillStyle=g;c.fillRect(-L,topY,2*L,endY-topY)
 mist(c,0,390,665,630,'66,35,153',.48);mist(c,0,654,830,253,'139,79,236',.6)
 // Multi-octave drifting veils of cloud over a mountainous shoreline.
 const nw=min(1050,Math.ceil(W*.62)),nh=max(260,Math.round((horizon-topY)/(2*L)*nw))
 const cloud=canvas(nw,nh),cc=cloud.getContext('2d'),im=cc.createImageData(nw,nh),data=im.data
 for(let j=0,k=0;j<nh;j++){
   const y=mix(topY,horizon,j/nh),v=(y-topY)/(horizon-topY)
   for(let i=0;i<nw;i++,k+=4){
     const x=(i/nw-.5)*L*2,ax=abs(x),u=x*.003
     const d=(y-460+x*.27-38*sin(u*1.8))*.008
     const warp=clouds(u*.96+36,y*.0048)
     const cloudV=clouds(u*.72-2, d*1.8+1.65*warp)
     const v1=exp(-abs(d+4*warp-2)*.95)*pow(max(0,cloudV-.3),2)
     const ribbon=clouds(x*.0025-72,y*.021+warp*2)
     const v2=pow(max(0,ribbon-.34),2)*clamp((v-.52)*3.8)
     const shine=exp(-abs(y-635+sin(u*3)*8+50*(warp-.6))*.016)
     const level=(v1*196+v2*162+shine*(.24+v2)*98+(.6-warp)*14+rand()*3)*(.65+.35*clamp(v*2))
     data[k]=level*(.49+warp*.44);data[k+1]=level*(.33+(1-warp)*.4);data[k+2]=level*1.27;data[k+3]=255
   }
 }
 cc.putImageData(im,0,0);c.globalCompositeOperation='lighter';c.drawImage(cloud,-L,topY,2*L,horizon-topY)
 for(let i=0;i<L*1.93;i++){
   const x=(rand()*2-1)*L,y=mix(topY,625,rand()),r=.18+pow(rand(),5)*.889
   c.fillStyle='rgba(186,182,255,'+(.1+rand()*.6)+')';c.beginPath();c.arc(x,y,r,0,T);c.fill()
   if(r>.99)mist(c,x,y,5,5,'126,84,244',.25)
 }
 c.globalCompositeOperation='source-over'
 function pine(x,y,h,col){
   line(c,[x,y,x+h*.018,y-h],col,h*.045)
   for(let i=0;i<9;i++){
     let f=i/11,a=y-h+h*f,w=h*(.035+.18*f)*(.64+rand()*.61)
     poly(c,[x,a-h*.065,x-w,a+h*.18,x-w*.4,a+h*.16,x-w*.6,a+h*.2,x+w*.57,a+h*.15,x+w,a+h*.167],col)
   }
 }
 function gate(x,y,s,col){
   c.save();c.translate(x,y);c.scale(s,s)
   for(let i of [-1,1]){
     c.save();c.scale(i,1)
     poly(c,[26,-1,23,-75,29,-77,34,1],col)
     poly(c,[25,2,24,-16,34,-16,36,2],col)
     poly(c,[22,-68,21,-75,32,-75,30,-68],col)
     line(c,[28,-66,33,-17],'#a664a9',.55)
     c.restore()
   }
   c.fillStyle=col;c.fillRect(-40,-60,80,4);c.fillRect(-3,-73,6,13);c.fillRect(-6,-71,12,11)
   c.beginPath();c.moveTo(-51,-85);c.quadraticCurveTo(0,-75,51,-85);c.lineTo(47,-79);c.quadraticCurveTo(0,-68,-47,-79);c.closePath();c.fill()
   c.beginPath();c.moveTo(-52,-85);c.quadraticCurveTo(0,-75,52,-85);c.lineWidth=1.4;c.strokeStyle='#c690e9';c.stroke()
   c.beginPath();c.moveTo(-44,-78);c.quadraticCurveTo(0,-67,44,-78);c.lineWidth=3;c.strokeStyle=col;c.stroke()
   c.beginPath();c.moveTo(-25,-55);c.quadraticCurveTo(1,-43,25,-55);c.lineWidth=1;c.stroke()
   for(let i=-2;i<=2;i++)line(c,[i*9,-49-i*i*.82,i*9+.8,-46-i*i*.82,i*9-.7,-46-i*i*.82,i*9+.4,-42-i*i*.82],col,1.15)
   c.restore()
 }
 function temple(x,y,s,col){
   c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col
   for(let j=0;j<4;j++){
     let w=33-3*j,yy=-j*18
     c.fillStyle=col;c.fillRect(-w*.51,yy-18,w*1.02,20)
     c.beginPath();c.moveTo(-w,yy-18);c.quadraticCurveTo(-w*.69,yy-10,0,yy-37);c.quadraticCurveTo(w*.69,yy-10,w,yy-18);c.quadraticCurveTo(w*.91,yy-11,0,yy-9);c.quadraticCurveTo(-w*.89,yy-11,-w,yy-18);c.fill()
     c.fillStyle='#f598abb8';for(let k=-1;k<=1;k++)c.fillRect(k*6-1.4,yy-7,2.8,4.4)
   }
   line(c,[0,-86,0,-113],col,1.5)
   for(let i=0;i<5;i++)line(c,[-3,-89-3*i,3,-89-3*i],col,1)
   c.restore()
 }
 const spot=L*(L>540?.68:.81)
 for(let layer=0;layer<5;layer++){
    const col=['#423472','#312759','#241b48','#171333','#0d0c25'][layer],a=layer*.25
    const shore=x=> {
       const nx=x/L,q=abs(nx),v=clouds(x*.005+layer*4,13+layer*4)
       const islet=exp(-pow(abs(x-spot)/86,2))*39+exp(-pow(abs(x+spot*1.1)/100,2))*24
       return 625+a*90 - (q*.76+.17)*(1-a*.72)*(68+210*(v-.45)+34*sin(x*.01+layer*4.6))+(layer>=3?(1-q)*48:0)-(layer===4?islet:0)
    }
    if(layer===3)temple(-spot,shore(-spot)+5,(L>540?.85:.5),'#181435')
    if(layer===4)gate(spot,shore(spot)+3,(L>540?.99:.63),'#100d2b')
    c.fillStyle=col;c.beginPath();c.moveTo(-L,horizon)
    for(let x=-L;x<=L+1;x+=1.1)c.lineTo(x,min(horizon+1,shore(x)+rand()*(layer>2?5:2)))
    c.lineTo(L,horizon);c.closePath();c.fill()
    for(let x=-L;x<=L;x+=1+rand()*5){
      const y=shore(x)+4
      if(y>horizon||layer<2)continue
      const distance=abs(x-spot)
      const h=(1+rand()**3*(layer*5+abs(x/L)**7*52))*((layer===4&&distance<50)?.24:1)
      pine(x,y,h,col)
    }
    if(layer!==4){
      mist(c,0,668+layer*12,2.3*L,88,'151,103,227',.28)
      for(let j=0;j<12;j++)mist(c,(rand()*2-1)*L,643+a*66+rand()*30,100+rand()*220,4+rand()*17,'162,128,228',.095)
    }
    if(layer>=3)for(let i=0;i<40;i++){
        let x=(rand()*2-1)*L,y=shore(x)+rand()*10
        if(y>=horizon||abs(x)<L*.38)continue
        mist(c,x,y,7,5,'255,116,152',.42)
        c.fillStyle='#ffceb9';c.fillRect(x,y,1.8,1.2)
    }
 }
 // A reflected shoreline broken by ripples.
 let sh=Math.ceil(horizon*U+CY)
 const copy=canvas(W,sh);copy.getContext('2d').drawImage(sky,0,0)
 c.setTransform(1,0,0,1,0,0)
 for(let y=sh;y<H;y++){
   let f=(y-sh)/U,k=rand()-.5,dy=Math.max(1,Math.round(sh-1-f*U*.96+min(20,f*.32)*k*U)),dx=U*(1+f*.28)*(rand()-.5)
   c.drawImage(copy,0,min(sh-1,dy),W,1,dx-abs(dx),y,W+2*abs(dx),1)
 }
 setup(c)
 c.fillStyle=grad(c.createLinearGradient(0,703,0,endY),'#110e29a1','#070722cc','#050519ee','#030410fe')
 c.fillRect(-L,703,L*2,endY-702)
 mist(c,0,713,630,111,'98,38,220',.35)
 c.globalCompositeOperation='lighter'
 for(let i=0;i<L*3.2;i++){
   let f=pow(rand(),2),x=(rand()*2-1)*L,y=704+f*(endY-700)
   c.fillStyle='rgba(145,109,255,'+((1-f*.88)*rand()*.22)+')';c.fillRect(x,y,(.35+f)*rand()*37,.3+rand()*.76)
 }
 c.globalCompositeOperation='source-over'
 const shade=c.createRadialGradient(0,497,190,0,450,max(L,650)*1.25)
 shade.addColorStop(0,'#02041900');shade.addColorStop(.61,'#04031825');shade.addColorStop(1,'#020312c7')
 c.fillStyle=shade;c.fillRect(-L,topY,2*L,endY-topY)
}

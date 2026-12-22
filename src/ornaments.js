function drawMilk(c) {
  c.save()
  c.translate(96,100)
  c.rotate(-.145)
  c.translate(-100,-100)
  c.lineJoin='round'
  c.lineCap='round'
  const grad=(x,y,X,Y,...colors)=>{
    const g=c.createLinearGradient(x,y,X,Y)
    colors.forEach((z,i)=>g.addColorStop(i/(colors.length-1),z))
    return g
  }
  function ink(data,fill,line,w=1) {
    c.beginPath()
    c.moveTo(...data[0])
    for(const p of data.slice(1)) {
      if (p.length===6) c.bezierCurveTo(...p)
      else if (p.length===4) c.quadraticCurveTo(...p)
      else if (p.length===2) c.lineTo(...p)
      else c.closePath()
    }
    if(fill){c.fillStyle=fill;c.fill()}
    if(line){c.lineWidth=w;c.strokeStyle=line;c.stroke()}
  }
  function oval(x,y,w,h,fill,line,sw=1,angle=0) {
    c.beginPath()
    c.ellipse(x,y,w,h,angle,0,Math.PI*2)
    if(fill){c.fillStyle=fill;c.fill()}
    if(line){c.lineWidth=sw;c.strokeStyle=line;c.stroke()}
  }
  const shell=[[71,29],[71,46],[71,65,46,69,46,98],[46,166],
    [46,181,58,187,100,187],[142,187,154,181,154,166],[154,98],
    [154,69,129,65,129,46],[129,29],[]]
  const cap=[[66,21],[66,9,134,9,134,21],[136,36],
    [137,48,63,48,64,36],[]]
  ink(shell,'#fff1cd','#ffefc2',7)
  ink(cap,'#fff1cd','#ffefc2',7)
  ink(shell,grad(46,80,154,80,'#c0ddd9','#fffdf3','#fffaf8','#e2ebfc','#c198c7'),'#9b6c82',2.4)
  ink([[76,40],[76,49],[76,66,52,73,52,98],[52,163],
    [52,178,69,180,100,180],[131,180,148,178,148,163],[148,98],
    [148,72,124,66,124,49],[124,40],[]],
    grad(46,73,152,79,'#f7cddb','#fffae8','#fffce8','#ffe3d2','#ecacb8'))
  ink([[55,85],[78,74,94,93,117,85],[132,80,142,81,146,86],
    [149,94,148,109,148,161],[148,174,141,180,100,180],
    [59,180,52,174,52,161],[52,110,51,95,55,85],[]],
    grad(82,84,91,180,'#ffeade','#ffc6cb','#ff99b9','#fb72a0'))
  ink([[131,60],[147,77,151,84,151,101],[151,164],[151,177,135,181,100,181],
    [79,181,61,178,55,174],[93,179,125,175,133,160],[143,137,141,78,131,60],[]],
    'rgba(161,66,128,.22)')
  ink([[51,169],[54,182,147,182,149,169]],null,'rgba(255,246,218,.85)',3.7)
  ink([[57,178],[72,185,125,185,143,179]],null,'#fff7e5',2)
  for(const [x,y,r] of [[78,157,10],[98,161,10],[120,158,10],[132,148,7],[65,146,7]]) {
    oval(x,y,r,r,grad(x,y-r,x,y+r,'#ffb4bc','#ffe9d8'),'#fa9fb1',1.5)
    oval(x-r*.25,y-r*.58,r*.39,r*.15,'#fff7e6',null,1,-.27)
  }
  // The enamel badge is set just above the little pearls in the milk.
  oval(100,118,39,39,'rgba(155,61,99,.28)')
  oval(100,114,39,39,grad(76,77,119,148,'#fff8cd','#eaaa62','#b97248'),'#b7746b',1.8)
  oval(100,114,35.8,35.8,grad(98,78,100,148,'#fff2e3','#fffde8','#ffe6bd'),'#fffdf2',2.2)
  oval(100,114,32.4,32.4,null,'#e7ae72',1.25)
  c.save()
  c.translate(100,114)
  c.rotate(.12)
  for(let j=0;j<5;j++) {
    c.rotate(2*Math.PI/5)
    const petal=[[0,2],[-12,-4,-17,-19,-6,-27],[-4,-29,-2,-27,0,-23],
      [2,-27,4,-29,6,-27],[17,-19,12,-4,0,2],[]]
    ink(petal,grad(0,-27,0,1,'#ffb9bf','#ff6792','#dc326c'),'#da4670',1.7)
    ink([[-6,-22],[-11,-17,-9,-13,-8,-11]],null,'#ffded5',2.1)
    ink([[0,0],[1,-11]],null,'#fff4bd',1.45)
    oval(1,-11,1.9,1.9,'#fff7ab')
  }
  oval(0,0,6.2,6.2,'#ffd469','#fff8bf',1.6)
  oval(-1,-1.9,2.6,1.5,'#fffbdf')
  c.restore()
  // Reflections follow the shoulder and the thick outer glass.
  ink([[74,59],[64,76,51,77,51,103],[51,145],[56,160,58,150,58,132],
    [58,105],[58,83,72,75,77,62],[]],'rgba(255,255,251,.75)')
  ink([[71,68],[63,80,56,83,56,100]],null,'#fff',3)
  ink([[145,93],[149,109,146,122,145,128]],null,'rgba(255,248,236,.73)',3.2)
  oval(145,138,2.4,4.3,'#ffeade')
  ink([[71,37],[69,44,68,49,70,53],[81,60,119,60,130,53],[132,49,131,44,129,37],[]],
    grad(70,48,130,48,'#c17d7e','#ffe3aa','#fff4cb','#dda272','#aa5f77'),'#a25c6e',1.8)
  ink([[69,45],[79,51,121,51,131,45]],null,'#c66579',4)
  ink(cap,grad(64,25,136,25,'#de5176','#ff9fa6','#ff7293','#eb477d','#b83864'),'#954860',2.4)
  for(let i=-3;i<=3;i++){
    const x=100+i*9
    const y=28-i*i*.39
    ink([[x,y],[x+i*.32,y+10]],null,'rgba(136,34,76,.36)',2.6)
    ink([[x-2.1,y],[x-2.1+i*.32,y+9]],null,'rgba(255,226,196,.76)',1.9)
  }
  oval(100,20,33.7,7.4,grad(91,12,91,27,'#fff0c5','#fe96aa','#f96b88'),'#ac4f61',1.4)
  ink([[72,20],[84,15,107,15,117,17]],null,'#fffde4',2.8)
  ink([[68,37],[77,44,123,44,132,37]],null,'#ffd28b',2.2)
  c.restore()
}

function drawDango(c) {
  c.save()
  c.translate(101,93)
  c.rotate(.61)
  c.lineJoin='round'
  c.lineCap='round'
  function paint(fill,line,w=1) {
    if(fill){c.fillStyle=fill;c.fill()}
    if(line){c.lineWidth=w;c.strokeStyle=line;c.stroke()}
  }
  function oval(x,y,w,h,fill,line,sw=1,angle=0) {
    c.beginPath()
    c.ellipse(x,y,w,h,angle,0,Math.PI*2)
    paint(fill,line,sw)
  }
  // Honey-coloured cut bamboo.
  c.beginPath()
  c.moveTo(-6,73);c.lineTo(-5,111);c.quadraticCurveTo(0,120,5,111);c.lineTo(6,73)
  const reed=c.createLinearGradient(-6,105,6,105)
  reed.addColorStop(0,'#ae6235');reed.addColorStop(.3,'#fff0aa')
  reed.addColorStop(.69,'#f0b95e');reed.addColorStop(1,'#ac643c')
  paint(reed,'#fff3cb',7)
  paint(reed,'#915338',2.2)
  c.beginPath()
  c.moveTo(-4,104);c.lineTo(4,104);paint(null,'#b9743d',1.7)
  c.beginPath()
  c.moveTo(-4,105.8);c.lineTo(4,105.8);paint(null,'#fff5b9',1.5)
  for(const [x,y] of [[0,54],[-1,0],[0,-54]]) {
    oval(x,y,36.8,34.9,'#fff5ce','#fff5ce',7.6)
  }
  function sweet(x,y,palette,behind) {
    const [pale,tint,base,shade,edge,line,light]=palette
    c.save()
    c.translate(x,y)
    const g=c.createRadialGradient(-14,-10,1,-7,-5,43)
    g.addColorStop(0,pale);g.addColorStop(.37,tint);g.addColorStop(.69,base)
    g.addColorStop(.93,shade);g.addColorStop(1,edge)
    oval(0,0,36.8,34.9,g,line,2.2)
    c.save()
    c.clip()
    c.beginPath()
    c.moveTo(-29,19)
    c.bezierCurveTo(-4,32,31,14,32,-11)
    c.bezierCurveTo(45,18,4,58,-29,19)
    paint(edge+'62')
    c.beginPath()
    c.moveTo(-29,16)
    c.bezierCurveTo(-18,35,17,37,30,13)
    c.bezierCurveTo(26,32,-15,47,-29,16)
    paint(light+'b8')
    if(behind) {
      const cast=c.createRadialGradient(2,-53,25,2,-53,47)
      cast.addColorStop(0,'#7f385c94');cast.addColorStop(.66,'#974a6d45')
      cast.addColorStop(1,'#975d6800')
      c.fillStyle=cast;c.fillRect(-38,-38,76,76)
    }
    c.beginPath()
    c.moveTo(-29,-10)
    c.bezierCurveTo(-25,-22,-13,-28,-4,-28)
    c.bezierCurveTo(-17,-23,-22,-18,-29,-10)
    paint('#fff9e8aa')
    oval(-24,-6,8,3.45,'#fffdf1e6',null,1,-1.06)
    oval(-29,3,2.36,2.84,'#fffdf1d9')
    oval(-15,-15,2.6,1.8,'#fffdf18a',null,1,-.64)
    oval(19,18,3.84,1.39,light+'ae',null,1,-.62)
    c.restore()
    c.restore()
  }
  sweet(0,54,['#f1ffbc','#d2ee89','#a3d367','#53ae79','#317e75','#527955','#d4f39a'],true)
  sweet(-1,0,['#fffffb','#fffcdf','#fff0c9','#e9b79f','#be809a','#b17860','#fff4cd'],true)
  sweet(0,-54,['#ffe8da','#ffc5c7','#ff849d','#f05183','#c73772','#ad4162','#ffd0bc'],false)
  c.restore()
}

;
// Hand-painted facets for the ornaments from the supplied photo. Rendered on
// an oversampled canvas, reducing by powers of two for stable edges in motion.
function charmArt(kind){
 const dest=canvas(600,600),c=dest.getContext('2d')
 c.scale(3,3)
 if(kind===6){if(typeof drawMilk==='function')drawMilk(c);return dest}
 if(kind===7){if(typeof drawDango==='function')drawDango(c);return dest}
 c.translate(100,100);c.lineJoin='round';c.lineCap='round'
 const l=(a,b,x,y,...colors)=>grad(c.createLinearGradient(a,b,x,y),...colors)
 const r=(x,y,radius,...colors)=>grad(c.createRadialGradient(x,y,0,x,y,radius),...colors)
 const paint=(p,f,s,w=1)=>{if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
 const path=(d,...style)=>paint(new Path2D(d),...style)
 const oval=(x,y,rx,ry,...style)=>{const p=new Path2D();p.ellipse(x,y,rx,ry,0,0,T);paint(p,...style)}
 const circ=(sz,...sty)=>oval(0,0,sz,sz,...sty)
 function twinkle(x,y,len,co='#ffffff'){
   c.save();c.globalCompositeOperation='lighter'
   mist(c,x,y,len*1.75,len*1.75,'251,242,211',.29);glint(c,x,y,len,co,1.12);c.restore()
 }
 const gold=l(-46,-77,52,82,'#fffbd7','#f0ad50','#ffedaa','#fef4c0','#b26324','#fff3ab')
 const pearl=l(-63,-64,49,78,'#ffefff','#fffaf8','#ffdfdc','#8d8cd8','#a7f5fe','#f4fdff')
 function gemStar(factor,colors,frame=true){
   c.save();c.scale(factor,factor)
   const d='M0 -95 L30 -30 L95 0 L30 30 L0 95 L-30 30 L-95 0 L-30 -30 Z'
   if(frame){path(d,'#f7f2ff','#2c2564',8.6);path(d,null,'#fff5d3',5.5)}
   else path(d,pearl,'#fffce7',3.5)
   for(let j=0;j<4;j++){
     let s=colors[j]
     poly(c,[0,0,-30,-30,0,-94],l(0,-94,-12,-6,s[0],s[1]))
     poly(c,[0,0,0,-94,30,-30],l(0,-94,20,-10,s[2],s[3]))
     line(c,[0,-94,0,0,30,-30],'#ffffffb2',1.45)
     line(c,[-30,-30,0,-94,30,-30],'#fff7d9',3)
     path('M-22 -31 L-3 -78 L-15 -31 L-10 -17Z','#fffdf55d')
     c.rotate(PI/2)
   }
   twinkle(0,0,23);c.restore()
 }
 const pris=[['#fff7c8','#ff8fc0','#fff1d3','#ffcfdb'],['#fff2c8','#ff95b0','#b1ffff','#4081cc'],['#bbfaff','#1871bf','#95fff9','#39c0ee'],['#b9faff','#1085c9','#ffded3','#ffafb0']]
 const frost=[['#fff7ff','#f98acd','#fff7e0','#fff0ff'],['#fffed5','#e27dbf','#fbfdff','#c6daff'],['#cff4ff','#ab99e1','#e6fcff','#73d2fc'],['#d6fbff','#9995ed','#fff6dc','#ffb7e5']]
 if(kind===0){
   // Rose-pink glass and blue enamel with intersecting, silver-edged bands.
   circ(85,l(-13,-84,14,86,'#ffc2f4','#fc86ee','#9d75e6','#5797f4','#70f3ff'),'#4e4289',6)
   circ(84,null,pearl,5)
   c.save();const disk=new Path2D();disk.arc(0,0,81,0,T);c.clip(disk)
   circ(80,r(-21,-41,101,'#fffae8dc','#ffc2f64e','#6458de53','#3049904f'))
   for(let j=0;j<12;j++){
      c.rotate(PI/6)
      path('M-18 -80 L 0 -59 L18 -80 L 0 -85 Z',j%2?'#fff5fd86':'#ffffff33','#fff6fd91',.9)
      path('M-17 -63 L0 -53 L17 -63 L0 -41Z','#6f50c63c','#fff7ff82',1.15)
   }
   c.restore()
   function band(k,front){
     c.save();c.rotate(k*.57);c.scale(1,front?1:-1)
     const d='M-90 -10 C-81 13 -44 24 0 24 C44 24 81 13 90 -10 Q94 21 71 27 C29 48 -30 46 -71 27 Q-94 21 -90 -10Z'
     path(d,l(-76,8,74,41,'#7c77d6','#fffee4','#c9c6f5','#f7f4ff','#98f4fc','#976ddc'),'#6b599e',4)
     path(d,null,'#fff3ff',2.8)
     path('M-80 13 C-46 39 38 40 79 14',null,'#fffbf6',2.4)
     c.restore()
   }
   for(let side of [-1,1])band(side,false)
   for(let side of [-1,1])band(side,true)
   c.save();c.rotate(.78)
   for(let j=0;j<4;j++){
     c.rotate(PI/2);path('M-15 -27 L0 -62 L15 -27 L0 -13Z',j<2?'#71c3fc':'#ffa8ce','#fff5ff',3)
   }
   c.restore()
   gemStar(.685,frost)
   for(const [x,y,s] of [[43,-50,12],[-55,36,8],[62,15,9],[-33,-58,9],[15,64,7],[-50,-36,17]])twinkle(x,y,s)
 }else if(kind===1){
   gemStar(.98,pris)
   twinkle(-27,-28,13);twinkle(31,29,7)
 }else if(kind===2){
   // Faceted azure crystal, tilting on one edge.
   c.save();c.rotate(.185)
   const hull='M-84 -48 L-27 -78 L51 -71 L86 -41 L80 3 L21 79 L4 91 L-20 76 L-82 5Z'
   path(hull,l(-70,-50,46,79,'#8ffffa','#057bd3','#0849b8','#53dfff'),'#242575',7)
   const faces=[
    [[-84,-48,-27,-78,-41,-12],'#067ad0','#0ecbef'],
    [[-27,-78,-6,-17,-41,-12],'#d0ffff','#28eaf5'],
    [[-27,-78,51,-71,-6,-17],'#19f8fb','#3660ce'],
    [[51,-71,86,-41,47,-5],'#47edff','#4182db'],
    [[51,-71,47,-5,-6,-17],'#d9fffc','#18cfeb'],
    [[86,-41,80,3,47,-5],'#163da1','#0a8ce4'],
    [[-84,-48,-41,-12,-82,5],'#47f7fe','#0097cb'],
    [[-41,-12,-6,-17,4,91],'#10e3ff','#2442b5'],
    [[-6,-17,47,-5,4,91],'#0984df','#8beefa'],
    [[47,-5,80,3,21,79,4,91],'#2384d7','#014da4'],
    [[-82,5,-41,-12,4,91,-20,76],'#0484bf','#0bdff5']]
   for(let [p,a,b] of faces)poly(c,p,l(p[0],p[1],p[4],p[5],a,b))
   path(hull,null,'#9bfafa',3.3)
   line(c,[-27,-78,-6,-17,51,-71,47,-5,4,91],'#aeffffbe',1.4)
   line(c,[-82,5,-41,-12,-6,-17,47,-5,80,3],'#c1ffffa8',1.5)
   poly(c,[-25,-77,-15,-44,3,-55,47,-71],'#ffffff69')
   twinkle(-30,-72,17);twinkle(49,-10,12);c.restore()
 }else if(kind===3){
   // Golden coin with embossed three-fold filigree.
   circ(87,'#b16a20','#673c40',4)
   oval(-2,-4,84,84,l(-33,-85,39,76,'#fffbc3','#ffc94f','#ce7116','#f0a329'),'#fff4ac',3)
   c.translate(-2,-4)
   circ(75,l(-60,-50,30,72,'#d97a1d','#ffd54a','#fff389','#c27219'),'#9e551d',2.5)
   circ(70,r(-29,-39,94,'#fff690','#ffcf38','#eda51e'),'#fff5ad',2)
   for(let i=0;i<3;i++){
     c.rotate(T/3)
     const d='M0 -67 Q21 -51 38 -16 L18 -12 Q14 -29 0 -43 Q-16 -26 -26 4 L-45 3 Q-37 -29 0 -67 Z'
     path(d,'#ffe764','#a55b22',5)
     path('M-43 1 Q-34 -28 0 -64 Q20 -49 34 -19',null,'#fff7ae',3)
     path('M0 -31 L8 -13 L0 -5 L-8 -13Z','#cd781d','#fff7ae',2)
     path('M0 -31 L0 -5 L-8 -13Z','#fff28e')
   }
   circ(7,'#ffef94','#a8581c',2.5);twinkle(-47,-57,21);twinkle(61,33,10)
 }else if(kind===4){
   c.rotate(-.22)
   const moon='M34 -83 C -17 -95 -76 -63 -83 -8 C-91 75 -4 113 56 72 Q83 53 89 21 C55 58 -7 53 -26 5 C-42 -35 -2 -77 34 -83Z'
   path(moon,l(-52,-73,-16,86,'#86b0ff','#589dfb','#c1eefe','#f9ffff'),'#372b75',8)
   path(moon,null,'#e7faff',4.1)
   path('M20 -81 Q-46 -51 -31 8 C-18 50 29 63 79 35 Q15 90 -37 30 Q-74 -30 20 -81Z','#427ac3ab','#b5dbff',2)
   path('M-67 -41 Q-44 -70 -10 -75 Q-56 -43 -69 16Z','#ffffff89')
   for(let [x,y,s] of [[-63,-17,16],[-52,15,10],[-41,40,15],[-16,55,9],[14,65,12]])twinkle(x,y,s)
   twinkle(41,-27,23,'#efeaff');twinkle(60,-51,8)
 }else if(kind===5){
   circ(86,l(-46,-63,50,71,'#fffad7','#e2b776','#bd8849','#ffdf9a'),'#47346e',6)
   circ(86,null,gold,4);circ(76,r(-20,-57,110,'#eca874','#ceb17a','#8364a6'),'#fffcdb',4)
   for(let j=0;j<4;j++){
     c.rotate(PI/2)
     path('M -40 -60 L-60 -40 L-53 -17 L-26 -28 L-16 -53Z','#f9d697','#fff7bc',2)
     oval(-45,-45,7,7,'#615199','#fffed2',2)
   }
   c.save();c.rotate(PI/4);gemStar(.65,pris);c.restore()
   gemStar(.93,[['#dbedff','#564dd3','#c6abff','#7447b2'],['#c2bcff','#743bc4','#acc3ff','#476ad9'],['#cfedff','#554bd4','#9d8dff','#718df9'],['#9eacff','#484ece','#8c87fe','#624cc9']])
   twinkle(-39,-59,13)
 }
 return dest
}
function textures(){
 return Array.from({length:8},(_,i)=>{
   let result=[charmArt(i)]
   for(let n=300;n>=37;n=Math.floor(n/2)){
     let buf=canvas(n,n),c=buf.getContext('2d')
     c.imageSmoothingQuality='high';c.drawImage(result.at(-1),0,0,n,n);result.push(buf)
   }
   return function(c,px) {
     let set=result.filter(v=>v.width>=px)
     c.drawImage(set.at(-1)||result[0],-100,-100,200,200)
   }
 })
}

;
const gifts=textures()
const heartColours=['228,139,255','158,196,255','57,203,255','255,181,58','123,167,255','191,158,255','255,153,209','255,219,144']
const beads=[]
const arrangements=[
  [245,.14,[1,2,0]],
  [309,-.79,[0,3,0,2]],
  [377,.13,[4,1,0,5,2]],
  [444,-.59,[1,0,3,1,4,3]],
  [514,.04,[0,6,2,0,1,5,7]],
  [585,.38,[1,0,4,2,0,3,2,3]],
  [661,-.08,[5,2,3,1,7,0,3,1,0]]
]
const sizes=[42,44,38,32,39,39,50,50]
for(let j=0;j<arrangements.length;j++){
 let [level,offset,items]=arrangements[j]
 items.forEach((kind,k)=>{
    let id=beads.length,ph=k*T/items.length+offset,rad=(level-149)*.433+5
    let th=ph-.138*9.35
    let v=sin(2.35*id+1.25)*9
    beads.push({id,kind,y:level+v,x:rad*sin(th),z:rad*cos(th),rad,
       size:sizes[kind]*(.82+.031*j),ph,delay:.16*(.5+.5*sin(id*3.6))})
 })
}
// The eight nearest gifts turn to face the camera on the outward arc.
const tableau=[
 [0,-519,236,155],[1,-95,133,147],[3,237,209,127],[4,566,285,139],
 [2,468,596,141],[6,152,719,157],[7,-209,662,161],[5,-576,534,116],
 [2,-732,413,64],[4,-321,378,72],[1,746,465,92],[0,312,430,83],
 [3,-421,784,75],[0,647,799,85],[2,440,77,66],[1,-325,47,70],
 [3,-100,507,70],[0,69,330,74],[1,-764,730,58],[2,21,832,57],
 [3,-703,98,57],[1,360,839,62],[0,-367,578,59],[5,741,134,52],
 [0,-589,896,49],[4,602,468,44],[1,92,552,62],[2,-203,294,40],
 [3,560,882,38],[2,737,651,45],[3,440,330,53],[1,-560,361,42],
 [0,59,68,36],[1,-681,596,38],[2,-461,654,33],[3,-335,195,44],
 [4,-128,843,46],[5,258,613,38],[3,-780,279,38],[0,163,893,38],[2,-31,716,36],[1,359,670,32]
]
tableau.forEach(([type,dx,dy,span],idx)=>{
 const distance=b=>Math.hypot(Math.sin(b.ph+.16)*b.rad*2.47-dx,(b.y-448)*1.6+435-dy)+315*(1-cos(b.ph+.16))+(type===b.kind?0:5000)
 const available=beads.filter(b=>b.slot===undefined)
 const b=available.sort((a,b)=>distance(a)-distance(b))[0]
 b.slot=idx;b.dx=dx;b.dy=dy;b.span=span
})
// Hold the particles aloft until the next tap, independently from rotation.
function driftAge(x){
  return x<=.58?x:.58+.23*(1-exp(-1.67*(x-.58)))+.028*sin((x-.58)*1.6)
}
function spreadClock(){
 if(phase===2)return driftAge(time-burstTime)
 if(phase===3)return holdAge+1.05*(time-switchTime)
 return 9
}
const tallGifts=[[-.49,209],[.02,98],[.54,221],[-.46,446],[.50,495],[.40,745],[-.34,762],[.075,337]]
function getBead(b,tm){
 const {id,kind,dx,dy,span,delay,slot}=b
 const motion=tm*1.68+id*2.61,hero=slot<8
 const age=phase===1?0:tm-burstTime
 const u=phase===1||phase===4?0:fade(.03+delay,1.04+delay,age)
 const gather=phase===3?fade(.16+delay*2,1.72+delay,tm-switchTime):0
 const air=u*(1-gather)
 const back=phase===4?fade(.22+delay,1.89+delay,tm-switchTime):0
 const rise=2.6+(660-b.y)*.003+.18*cos(id*1.24)
 const appear=phase===1?fade(rise,rise+.51,tm):1
 const spin=rotation+(phase===4?.78:0)
 const f=project(b.x,b.y,b.z,spin)
 const near=fade(-.19,.29,cos(b.ph-.138*9.35+spin))
 let a=appear*mix(near,1,u)*(phase===4?fade(.4,.86,back):1-fade(.62,1,gather))
 const z=sin(id*1.3+age*1.52)
 const small=clamp((690-L)/330)
 a*=mix(1,hero?1:slot<22?.9-small*.12:.56-small*.21,air)
 if(a<.001)return null
 const t=age-2.22,rotA=(hero?.24:.34)*sin(t*.71)+.36*sin(angle-turnAtBurst)
 const widthFit=min(1,L/875)
 let X=(dx*cos(rotA)-(dy-419)*1.19*sin(rotA)+sin(.83*motion)*22)*widthFit
 let Y=419+dx*.54*sin(rotA)+(dy-419)*cos(rotA)+cos(.86*motion)*21-18*z
 const screenTop=(75*DPR-CY)/U,screenBottom=(H*.79-CY)/U
 const high=max(112,screenTop+71),low=min(787,screenBottom-15)
 const norm=clamp((Y+48)/955)
 Y=mix(high-40,low+44,norm)
 if(hero){
    let [px,py]=tallGifts[slot]
    X=mix(X,(px+.1*sin(t*1.32+slot))*L,small)
    Y=mix(Y,mix(high,low,(py-79)/715)+17*sin(id+t*1.4),small)
    X=clamp(X,-L*.81,L*.81)
    Y=clamp(Y,high,low)
 }
 const pulse=1+(hero?.059:.102)*z+.075*cos(t*2.6+id)
 let flyScale=mix(.64,1,widthFit)*zoom**.72
 if(!hero)flyScale*=.98-.18*small
 const C=sin(PI*u)
 let x=f[0],y=f[1]+introPan+2*sin(motion)+(1-appear)*14
 const targetX=19*sin(motion)+.33*(430-b.y)
 const targetY=425+(b.y-440)*.65
 if(phase!==4){
   x=mix(mix(x,X,u),targetX,gather)-C*(Y-400)*.24+sin(PI*gather)*(Y-420)*.5
   y=mix(mix(y,Y,u),targetY,gather)+C*X*.093-sin(PI*gather)*X*.28
 }else{
   x=mix(targetX,x,back)+sin(PI*back)*dx*.14
   y=mix(targetY,y,back)+sin(PI*back)*(dy-419)*.14
 }
 const hang=b.size*f[3]*(.9+.1*near)
 let diameter=mix(hang,span*pulse*flyScale,u)
 diameter*=(.4+.6*appear+.17*sin(PI*appear))*(1-.942*gather)
 if(phase===4)diameter=hang*(.16+.84*back+.08*sin(PI*back))
 const yaw=sin(motion*1.3)*.235+air*(.44*sin(t*1.6+id)+.18)+PI*(sin(PI*u)**3)*.6+sin(gather*PI)*1.4
 const roll=.099*sin(motion)+(kind===7?-.19:0)+air*(.23*sin(id+age*2.4)+rotA)+sin(PI*u)*sin(id*1.3)*.89+sin(PI*gather)*1.4
 return {b,x,y,depth:mix(f[2],span*5+z*46,air),diameter,roll,yaw,air,a,near,f,age,u,gather,appearing:sin(PI*appear)}
}


function paintBead(c,state){
 const {b,x,y,diameter:d,roll,yaw,air,a,near,f,age,u,gather,appearing}=state
 let {kind,id,slot}=b
 const color=heartColours[kind]
 c.save();c.globalAlpha=a
 const v=phase===4?1:clamp(1-u)
 if(v>0&&d>15){
   c.save()
   c.globalAlpha=v*a*.83
   let offset=kind===6?-.08:kind===7?.14:0
   const x1=x+offset*d,x2=x1+sin(roll)*.47*d
   const y1=y-.43*d,y2=y1-d*.39
   line(c,[x1,y2,x2,y1],'#ffe6bb',1.05)
   glint(c,x1,y2,d*.103,'#ffffdc')
   strokeArc(c,x2,y1,d*.049,d*.058,0,T,'#ffe5a4',1.19)
   c.restore()
 }
 if((u>.005&&u<.997)||(gather>.002&&gather<.98)){
   const speed=sin(PI*u)+sin(PI*gather)
   let px=x,py=y
   c.save();c.globalCompositeOperation='lighter'
   for(let j=0;j<13;j++){
     const m=getBead(b,time-.014*(1+j))
     if(!m)break
     c.globalAlpha=a*speed*(1-j/13)**2
     line(c,[px,py,m.x,m.y],'rgba('+color+',.29)',d*.19)
     line(c,[px,py,m.x,m.y],'rgba('+color+',.74)',d*.038)
     if(j%3===2)glint(c,m.x+sin(j)*13,m.y+cos(id+j)*17,5,'#fff9e9')
     px=m.x;py=m.y
   }
   c.restore()
 }
 c.save();c.globalCompositeOperation='lighter'
 mist(c,x,y,1.02*d,1.02*d,color,.36+.14*air)
 if(slot<8&&air>.4){
    const s=d*(.84+.07*sin(time*3.4+id))
    c.globalAlpha=a*air*.45
    for(let j=0;j<2;j++){
       let b=PI*j+time*1.97+id
       strokeArc(c,x,y,s*.76,s*.76,b,b+1.36,'rgba('+color+',.9)',.89)
       glint(c,x+s*.76*cos(b),y+s*.76*sin(b),4.7,'#fff2f4')
    }
 }
 c.restore()
 c.translate(x,y);c.rotate(roll)
 // A bevel refracts the rim at steep viewing angles.
 let w=Math.max(.16,Math.abs(cos(yaw)))
 c.scale(d/200,d/200)
 c.save();c.scale(w,1)
 c.shadowColor='rgba(30,6,74,.95)';c.shadowBlur=d*.079*U;c.shadowOffsetY=d*.05
 gifts[kind](c,d*U*1.11);c.shadowBlur=0;c.shadowColor='transparent'
 c.restore()
 const blink=pow(.5+.5*sin(time*4.1+id*4.76),7)
 c.globalCompositeOperation='lighter'
 c.globalAlpha=a*clamp(blink+.16+appearing)
 glint(c,-48*w,-55,22+23*blink,'#fffff2',1.2)
 mist(c,-48*w,-55,41,41,'255,244,210',.68)
 if(appearing>.01){c.globalAlpha=appearing*a;glint(c,0,0,179,'#fffbea',.58)}
 c.restore()
}
function drawGifts(c){
 c.save();setup(c);c.globalCompositeOperation='source-over'
 const set=beads.map(b=>getBead(b,time)).filter(x=>x).sort((a,b)=>a.depth-b.depth)
 for(let obj of set)paintBead(c,obj)
 c.restore()
}

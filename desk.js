import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const r=new T.WebGLRenderer({antialias:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(42,1,.05,80)
const lobby=document.getElementById('viewLobby')
lobby.prepend(r.domElement)
r.shadowMap.enabled=true
r.shadowMap.type=T.PCFShadowMap
const v=(x,y,z)=>new T.Vector3(x,y,z)
function group(p,x,y,z){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
const ink=0x202338,teal=0x8564d7,cream=0xffe7c8,red=0xf35531,gold=0xffae19,white=0xfffaf1
function mesh(p,geo,c,x,y,z){
 let m=new T.Mesh(geo,c.isMaterial?c:new T.MeshStandardMaterial({color:c,roughness:.52}))
 m.castShadow=m.receiveShadow=!c.isMaterial;p.add(m);m.position.set(x,y,z);return m
}
const box=(p,x,y,z,w,h,d,c,b=0)=>mesh(p,b?new RoundedBoxGeometry(w,h,d,2,b):new T.BoxGeometry(w,h,d),c,x,y,z)
function ball(p,x,y,z,a,b,d,c){let m=mesh(p,new T.SphereGeometry(1,28,20),c,x,y,z);m.scale.set(a,b,d);return m}
const cyl=(p,x,y,z,a,h,c,b=a)=>mesh(p,new T.CylinderGeometry(a,b,h,40),c,x,y,z)
function wire(p,pts,a,c){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(t=>v(...t))),28,a,10),c,0,0,0)}
function canvas(w,h){let a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')}
function flat(c){return new T.MeshBasicMaterial({color:c})}
function plane(p,x,y,z,w,h,ctx){
 let map=new T.CanvasTexture(ctx.canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true}),x,y,z)
}
function label(p,x,y,z,w,h,s,col='#fff2d9',bg=null){
 let t=canvas(768,Math.round(768*h/w));if(bg){t.fillStyle=bg;t.fillRect(0,0,768,t.canvas.height)}
 t.fillStyle=col;t.textAlign='center';t.textBaseline='middle';t.font='900 '+t.canvas.height*.79+'px Arial, sans-serif';t.fillText(s,384,t.canvas.height*.54,740)
 return plane(p,x,y,z,w,h,t)
}
const shade=canvas(128,128),grad=shade.createRadialGradient(64,64,0,64,64,64)
grad.addColorStop(0,'#170e2ade');grad.addColorStop(1,'#180f2a00');shade.fillStyle=grad;shade.fillRect(0,0,128,128)
function shadow(x,z,w,d){let m=plane(scene,x,.006,z,w,d,shade);m.rotation.x=-Math.PI/2;m.material.depthWrite=false}
scene.add(new T.HemisphereLight(0xfff2ff,0xc49acc,1.65))
const sun=new T.DirectionalLight(0xffcca3,2.45);sun.position.set(-5,7,3);scene.add(sun);sun.castShadow=true
Object.assign(sun.shadow.camera,{left:-6,right:6,top:5,bottom:-5});sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.013;sun.shadow.radius=4
let rim=new T.DirectionalLight(0xffa584,3);rim.position.set(-3,3,-6);scene.add(rim)
let glow=new T.PointLight(0x77eeff,3,4);glow.position.set(0,1.6,1);scene.add(glow)
scene.background=new T.Color(0x3c69aa)
let sky=canvas(32,1024),g=sky.createLinearGradient(0,0,0,1024)
;['#3c69aa','#949fd6','#ffb599','#ffe0ab','#928aa9'].forEach((c,i)=>g.addColorStop(i/4,c))
sky.fillStyle=g;sky.fillRect(0,0,32,1024);plane(scene,0,2,-20,110,20,sky)
let seed=22;function rand(){return (seed=seed*16807%2147483647)/2147483647}
for(let i=0;i<66;i++){
 let x=rand()*44-22
 box(scene,x,-3,-14+rand()*3,1+rand(),4+rand()*3,2,flat([0x958eaa,0xb39aaa,0x837f9b][i%3]))
 ball(scene,x,3+Math.sin(x)*.65+rand()*.45,-16,1.7,rand()*.46,.5,flat(0xffc9ac))
}
box(scene,0,12.5,-3.7,24,12,.42,ink)

for(let i=0;i<20;i++)box(scene,0,3.15+i*.29,-3.68,24,.082,.38,0xb2a8ca,.024).rotation.x=-.23
for(let x of [-5,-2,2,5])box(scene,x,5.9,-3.45,.02,5.8,.02,cream)
let pot=group(scene,-3.48,.98,-1.99)
cyl(pot,0,.27,0,.4,.56,0xfc987a,.3)
cyl(pot,0,.53,0,.43,.12,0xffbf9b)
for(let i=-3;i<=3;i++){
 let leaf=group(pot,0,.49,0);leaf.rotation.z=i*.34;leaf.rotation.y=i*.75
 ball(leaf,0,.52,0,.16,.63,.105,[0x1e7965,0x56ba79,0x9bc954][(i+3)%3])
}
for(let x of [-8,-5.48,-1.7,1.7,5.65,8])box(scene,x,2,-3.8,.17,9,.3,ink,.03)
box(scene,0,.44,-3.8,24,.15,.3,ink)
box(scene,0,0,-1.95,20,1.95,.23,0x625989,.08)
box(scene,0,.99,-1.95,20,.08,.28,0x172839,.03)
box(scene,0,.77,-1.82,20,.06,.02,0xb2a3db)
box(scene,0,-1.5,1,17,3,5.3,0xaf7458,.08)
box(scene,0,.012,2.05,5.9,.035,2.7,0x373458,.015)
shadow(0,0,6,2.6)
const pc=group(scene,0,1.92,0);pc.rotation.x=-.153
box(scene,0,.095,0,1.96,.18,1,ink,.085);box(scene,0,.49,-.15,.56,.96,.46,ink,.09)
box(pc,0,0,-.19,4.77,3.09,.68,0x383356,.16)
box(pc,0,0,.036,4.72,3.03,.36,0x695997,.125)
box(pc,0,.055,.195,4.49,2.75,.12,ink,.055)
label(pc,0,-1.405,.22,.85,.114,'GENKI  PLAY')
for(let i=0;i<5;i++)box(pc,-2+i*.08,-1.4,.22,.034,.11,.02,ink,.01)
ball(pc,2,-1.4,.225,.034,.034,.015,flat(0x74ff9a))

const display=group(pc,0,.054,.26), targets=[]
function target(obj,fn,title){obj.userData={fn,title};targets.push(obj)}
// Keyboard
let kb=group(scene,-.31,.105,1.91)
box(kb,0,0,0,2.92,.138,.98,0x10192a,.06)
for(let j=0;j<5;j++)for(let i=0;i<15;i++){
 if(j===4&&i>3&&i<10)continue
 box(kb,(i-7+(j===4&&i===3?3:0))*.187,.092,(j-2)*.177,j===4&&i===3?1.29:.169,.115,.155,i===0&&!j||i===14&&j===2?red:i===0||i>12||j===4?teal:cream,.025)
}
ball(scene,1.63,.115,1.92,.229,.149,.38,cream)
box(scene,1.63,.253,1.82,.053,.043,.145,ink,.021)
wire(scene,[[1.63,.1,1.65],[1.45,.05,1],[1.8,.04,.24],[1,.06,-.33]],.022,ink)
// The tabby from the original Desk Freeze illustration.
const pal=group(scene,4.36,.87,-2.48);pal.rotation.y=-.43
const fur=0xffa338
ball(pal,0,.09,0,.69,.75,.52,cream)
box(pal,0,.37,.53,.14,.52,.08,red,.04)
ball(pal,0,1.04,0,.91,.69,.65,fur)
const eyes=group(pal,0,1.07,.59)
for(let s of [-1,1]){
 let ear=group(pal,s*.585,1.605,0);ear.rotation.z=-s*.38
 cyl(ear,0,0,0,.045,.65,fur,.39)
 cyl(ear,0,-.01,.116,.016,.42,0xf67c79,.303)
 let ex=s*.344
 ball(eyes,ex,0,.007,.214,.235,.14,white)
 ball(eyes,ex-.047,.004,.14,.086,.128,.038,ink)
 ball(eyes,ex-.073,.055,.177,.028,.034,.012,flat(white))
 mesh(pal,new T.TorusGeometry(.294,.032,12,44),ink,ex,1.07,.75)
 ball(pal,s*.598,.85,.453,.108,.055,.04,0xff7977)
 ball(pal,s*.51,.18,.7,.206,.154,.2,fur)
 for(let i=-1;i<=1;i++)ball(pal,s*.51+i*.085,.15,.865,.052,.072,.043,cream)
 wire(pal,[[0,.833,.715],[s*.064,.774,.72],[s*.134,.814,.713]],.016,ink)
}
box(pal,0,1.07,.747,.1,.048,.046,ink,.017)
ball(pal,0,.792,.571,.34,.226,.13,cream)
ball(pal,0,.855,.719,.068,.041,.034,ink)
for(let i=-1;i<=1;i++)ball(pal,i*.156,1.59,.377,.047,.128,.07,0xc85a19).rotation.x=-.59
// Coffee, files and stationery
let cup=group(scene,2.85,0,1);cup.rotation.y=-.2
shadow(2.85,1,1.8,1.32)
cyl(cup,0,.444,0,.432,.87,0xc8afec,.399)
cyl(cup,0,.882,0,.439,.05,cream)
cyl(cup,0,.912,0,.395,.009,0x572415)
mesh(cup,new T.TorusGeometry(.244,.073,12,36),0xc8afec,.454,.47,0)
label(cup,0,.47,.44,.49,.37,'☻','#412a65')
target(cup,'calm','对线降压')
let files=group(scene,-2.88,0,1.06);files.rotation.y=.32
shadow(-2.88,1,2,1.5)
for(let i=0;i<3;i++){
 let t=group(files,0,.103+i*.199,0);t.rotation.y=[-.15,.04,-.045][i]
 box(t,0,0,0,1.34,.194,1.03,[teal,red,0x6da883][i],.037)
 label(t,0,0,.517,1.01,.127,['  01   /   INBOX  ','  02   /   IDEAS  ','  03   /   PLAY  '][i],'#24273a','#ffedcb')
}
target(files,'blame','甩锅大作战')
let jar=group(scene,-3.63,0,-.46)
cyl(jar,0,.395,0,.339,.79,teal);cyl(jar,0,.8,0,.351,.08,cream)
for(let i=0;i<6;i++){let pen=group(jar,0,.4,0);pen.rotation.z=(i-2.5)*.155;pen.rotation.x=rand()*.5-.25;cyl(pen,0,.53,0,.046,1.06,[red,gold,ink][i%3]);cyl(pen,0,1.1,0,.047,.087,cream)}
shadow(-3.63,-.46,1.5,1)
let note=group(pc,-2.48,-.61,.34);note.rotation.z=.13
box(note,0,0,0,.65,.61,.012,0xffdf67)
label(note,0,.084,.01,.54,.143,'Take a','#72312c')
label(note,0,-.079,.01,.51,.157,'break!','#72312c')
box(note,0,.31,.02,.31,.093,.015,0xfff2bf).rotation.z=-.1
target(note,'stretch','偷摸伸懒腰')
const ray=new T.Raycaster(),tip=document.createElement('div')
tip.id='deskTip';document.body.append(tip)
r.domElement.id='workstation'
let panel,frame,dx=0,dy=0,last=-100
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
import {picture,at,pet,spark} from './crew.js'
// Use the original data-start-game listener. All later views belong to app.js.
const glove='<path d="M-36 22C-65 2-51-48-19-49H9Q46-48 43-14Q68-10 50 16L27 35H-33Z" fill="#ff554d"/><rect x="-35" y="25" width="66" height="24" rx="8" fill="#fff5db"/><path d="M-35-14Q-33-32-14-33" stroke="white" stroke-width="7"/>'
const poster=picture('0 0 400 282',at(194,164,1.16,pet(0,'happy','#fff6e7',false))+at(76,209,1.15,glove,-22)+at(314,192,1.26,glove,22)+spark(48,80,.92)+spark(354,64,1.22)+spark(332,104,.57,'white'))
const pan='<path d="M-10 0L-60 58" stroke-width="18"/><ellipse rx="45" ry="29" fill="#716591"/><ellipse cy="-7" rx="45" ry="26" fill="#34304b"/><path d="M-17-5Q-16-24 5-19T20-4Q11 10-17-5" fill="white"/><circle cy="-10" r="6" fill="#ffbc42" stroke="none"/>'
const cards=[
 ['blame','甩锅大作战','偏头挥手',at(122,101,.66,pet(2,'oops','#c0ff65',false),-12)+at(48,36,.54,pan,-27)],
 ['stretch','偷摸伸懒腰','举手定格',at(101,104,.52,pet(1,'happy','#ff8662'))],
 ['calm','对线降压','呼吸稳态',at(98,99,.71,pet(3,'calm','#fba2b7',false))+spark(25,50,.52)+spark(171,28,.72)]
]
panel=document.createElement('div')
panel.id='deskPanel'
panel.innerHTML=`<section class="feature">
 <div class="lead"><div class="week">★ 本周热推</div>
 <h1>暴揍老板 PK</h1><p>给对手戴上老板面具，尽情出拳！<br>体感挥拳或按 A / D 键</p>
 <button data-start-game="punch" class="go">▶　开玩！</button> <span class="secs">35 秒</span></div>
 <div class="tabby">${poster}</div></section>
 <div class="library"><b>更多工位小游戏</b><button id="surprise">随机来一局 ↗</button></div>
 <div class="gameShelf">${cards.map(([id,title,hint,art],i)=>`<button data-start-game="${id}" class="shelf${i+1}">${picture('0 0 194 148',art)}<strong>${title}</strong><span>${hint} · ${i===2?36:35} 秒</span></button>`).join('')}</div>`
lobby.append(panel)
lobby.insertAdjacentHTML('beforeend','<div class="deskPrivacy">摄像头画面与老板头像仅在本地处理</div>')
document.getElementById('btnHome').insertAdjacentHTML('beforeend','<span class="deskBrand"><img src="logo.svg" alt="">Genki<span>Play</span></span>')
function launch(id){panel.querySelector('[data-start-game="'+id+'"]').click()}
document.getElementById('surprise').onclick=()=>launch(['punch','blame','stretch','calm'][Math.floor(Math.random()*4)])
lobby.classList.add('deskReady')
window.OfficeLobby={
 init(){},
 setHovered(){},
 start(){cancelAnimationFrame(frame);last=-100;resize();render(performance.now())},
 stop(){cancelAnimationFrame(frame);tip.hidden=true}
}
function resize(){
 if(!lobby.classList.contains("active"))return
 cam.aspect=innerWidth/innerHeight
 cam.fov=Math.max(47.5,2*Math.atan(.405/cam.aspect)*180/Math.PI)
 cam.updateProjectionMatrix();r.setPixelRatio(Math.min(devicePixelRatio,1.6));r.setSize(innerWidth,innerHeight)
}
function hit(e){
 let x=e.clientX/innerWidth*2-1,y=1-e.clientY/innerHeight*2
 if(!still&&cam.aspect>1.25){dx=x*.124;dy=y*.05}
 ray.setFromCamera({x,y},cam)
 let m=ray.intersectObjects(targets,true)[0]?.object
 while(m&&!m.userData.fn)m=m.parent
 return m?.userData
}
r.domElement.onpointermove=e=>{
 const o=hit(e);r.domElement.style.cursor=o?'pointer':'default'
 tip.hidden=!o;tip.textContent=o?.title||'';tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px'
}
r.domElement.onpointerleave=()=>tip.hidden=true
r.domElement.onclick=e=>{let o=hit(e);tip.hidden=true;if(o)launch(o.fn)}
cam.position.set(0,2.8,6)
r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true
function render(t){
 frame=requestAnimationFrame(render)
 if(t-last<32)return
 last=t
 cam.position.x+=(dx-cam.position.x)*.12;cam.position.y+=(2.8+dy-cam.position.y)*.12
 cam.lookAt(0,cam.aspect<1.2?1.78:1.43,0)
 if(!still){pal.position.y=.87+.027*Math.sin(t*.002);eyes.scale.y=1-.94*Math.pow(Math.max(0,Math.sin(t*.0016-2.3)),220)}
 r.render(scene,cam)
 const project=(x,y)=>display.localToWorld(v(x,y,0)).project(cam)
 const a=project(-2.15,1.267),b=project(2.15,-1.267)
 panel.style.transform='translate('+((1+a.x)*innerWidth/2)+'px,'+((1-a.y)*innerHeight/2)+'px) scale('+((b.x-a.x)*innerWidth/2000)+','+((a.y-b.y)*innerHeight/1180)+')'
}
addEventListener('resize',resize);

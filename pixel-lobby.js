// Independent pixel-art layers. CSS lays out all controls and text.
(()=>{
const $=id=>document.getElementById(id), lobby=$('viewLobby')
const ui=document.createElement('div')
ui.id='officeUI';ui.lang='en'
function surface(w,h){const a=document.createElement('canvas');a.width=w;a.height=h;return a.getContext('2d')}
let c
const N='#222a32',D='#181c20',K='#3c494a',L='#677772',C='#e8e2d2',W='#eee8d9',Y='#bdb097',O='#8e7a5b',R='#a55d53',B='#713f3c',G='#9cb4a3',M='#448986',T='#98a8a3',F='#cfa383',S='#a67562',H='#663d39',P='#84635c'
function rect(x,y,w,h,z){c.fillStyle=z;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function box(x,y,w,h,z,a=N,k=1){rect(x,y,w,h,a);rect(x+k,y+k,w-2*k,h-2*k,z)}
function at(x,y,fn,s=1){c.save();c.translate(x,y);c.scale(s,s);fn();c.restore()}
function line(x,y,u,v,z,t=1){
 let d=Math.max(Math.abs(x-u),Math.abs(y-v),1)
 for(let i=0;i<=d;i++)rect(x+(u-x)*i/d,y+(v-y)*i/d,t,t,z)
}
function poly(z,...p){
 const ys=p.filter((_,i)=>i%2)
 for(let y=Math.min(...ys);y<Math.max(...ys);y++){
  let xs=[]
  for(let i=0;i<p.length;i+=2){let j=(i+2)%p.length,a=p[i+1],b=p[j+1]
   if(y>=Math.min(a,b)&&y<Math.max(a,b))xs.push(Math.round(p[i]+(p[j]-p[i])*(y-a)/(b-a)))}
  xs.sort((a,b)=>a-b);for(let i=0;i<xs.length;i+=2)rect(xs[i],y,xs[i+1]-xs[i],1,z)
 }
}
function dot(x,y,s,z){rect(x-s,y,2*s+1,1,z);rect(x,y-s,1,2*s+1,z);rect(x-1,y-1,3,3,z)}
function sprite(x,y,rows,pal,s=1){rows.split('/').forEach((row,j)=>[...row].forEach((k,i)=>{if(pal[k])rect(x+i*s,y+j*s,s,s,pal[k])}))}
// Five columns per glyph, least significant bit at the top.
const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:!?.,-/+%() '
const columns=('7e0909097e 7f49494936 3e41414122 7f4141221c 7f49494941 7f09090901 3e4149497a 7f0808087f 00417f4100 2040413f01 7f08142241 7f40404040 7f020c027f 7f0408107f 3e4141413e 7f09090906 3e4151215e 7f09192946 2649494932 01017f0101 3f4040403f 1f2040201f 7f2018207f 6314081463 0304780403 6151494543 3e5149453e 00427f4000 6251494946 2241494936 1814127f10 2745454539 3c4a494930 0171090503 3649494936 064949291e 0036360000 00005f0000 0201510906 0060600000 0050300000 0808080808 4020100804 08083e0808 2313086462 001c224100 0041221c00 0000000000').split(' ')
const glyph={}
;[...chars].forEach((ch,i)=>glyph[ch]=columns[i].match(/../g).map(n=>parseInt(n,16)))
function text(str,x,y,z=N,s=1,bold=0,italic=0){
 let off=0
 for(const ch of str.toUpperCase()){
  const data=glyph[ch]||glyph[' ']
  data.forEach((col,i)=>{for(let j=0;j<7;j++)if(col&(1<<j)){
   let a=Math.round((off+i)*s),b=Math.round((off+i+1)*s),h=Math.round(j*s)
   rect(x+a+Math.floor((6-j)*italic),y+h,b-a+bold,Math.round((j+1)*s)-h,z)
  }})
  off+=6
 }
}
function center(str,x,y,z=N,s=1,b=0){text(str,x-Math.round((str.length*6-1)*s/2),y,z,s,b)}
function mug(x,y,s=1){sprite(x,y,'...w...w../..w...w.../...w...w../........../kkkkkkkkk./kwwwwwwkkk/kwrrrwgk.k/kwrrrwgk.k/kwwrwwgkkk/kwwwwwgk../.kggggk.../..kkkk....',{w:W,k:D,r:R,g:'#a5bfd0'},s)}
function trophy(x,y,s=1){sprite(x,y,'.kkkkkkkkk./.kyyyyyyok./kkwyyyyyokk/kywyyyyyoyk/kowyyyyyook/.kkoyyyokk./...koyok.../....kyk..../...koyok.../..kkkkkkk../..koyyyok../.kkkkkkkkk.',{k:D,y:Y,o:O,w:W},s)}
function plant(x,y,s=1){at(x,y,()=>{
 for(let [a,b] of [[-10,-2],[9,-7],[-6,-11],[3,-14],[10,-2]]){
 line(0,0,a,b,N,3);line(0,0,a,b,'#458669',2)
 box(a-2,b-2,6,6,'#67ad68');rect(a-1,b-1,3,2,'#acd571')}
 box(-6,0,14,10,'#c55b42');box(-7,0,16,4,'#fa9460');rect(-4,4,3,5,'#ed8455')
},s)}
function blinds(x,y,w,h){
 box(x,y,w,h,'#7b908b',K,2);rect(x+3,y+3,w-6,h-6,'#b6c1b8')
 for(let j=y+4;j<y+h-4;j+=7){rect(x+2,j,w-4,3,'#8a9e99');rect(x+2,j,w-4,1,'#c1cbc0')}
 for(let i=x+9;i<x+w-6;i+=34)rect(i,y+2,1,h-4,'#697e79')
 rect(x,y+h-3,w,3,'#526461')
}
function room(){
 rect(0,0,768,432,'#2a343d')
 for(let x=-28;x<768;x+=154){
  rect(x,44,142,110,'#252f36')
  rect(x+3,47,136,104,'#3e4c50')
  for(let y=49;y<150;y+=6){
   rect(x+4,y,134,1,'#4c5a5b')
   rect(x+4,y+1,134,2,'#354348')
  }
  rect(x+69,47,2,104,'#2e3a41')
  rect(x+22,17,95,4,'#475453')
 }
 rect(0,162,768,174,'#334149')
 for(let x=-60;x<768;x+=191){
  box(x,189,150,94,'#3c4a4d','#2a343d',2)
  rect(x+2,191,146,2,'#4b5a58')
  rect(x+10,282,162,6,'#4b4a40')
  rect(x+27,288,5,36,'#252f36')
  rect(x+144,288,5,36,'#252f36')
  box(x+51,232,43,29,'#303b42','#293239',2)
  rect(x+70,261,5,7,'#293239')
  rect(x+64,268,18,2,'#293239')
 }
 box(734,171,23,30,'#455f68','#26323a',2)
 rect(737,174,16,2,'#536e73')
 box(730,198,31,65,'#4e5a5c','#26323a',2)
 box(735,207,21,23,'#353f47','#2a343d')
 rect(738,211,4,2,'#6d5550');rect(747,211,4,2,'#536b6f')
 rect(0,330,768,102,'#2a343d')
 rect(0,328,768,3,'#424d50')
 for(let x=-120;x<890;x+=78)line(x,349,384+(x-384)*1.5,431,'#303c44')
}
// Original office sprites
function head(x,y,s=1,style=0,expression=0){
 at(x,y,()=>{
 const skin=[F,'#df8d5b','#ffcca0','#c68161'][style%4],hair=[N,'#884331','#e7ad54','#483244'][style%4]
 rect(4,2,16,20,D);rect(2,6,20,13,D);rect(5,19,14,4,D)
 rect(4,6,16,13,skin);rect(6,18,12,3,skin);rect(4,15,2,4,S);rect(6,20,10,1,S)
 box(1,12,5,6,skin);rect(4,12,2,5,skin)
 rect(1,3,20,5,D);rect(4,1,14,4,D);rect(0,5,6,7,D)
 rect(2,4,18,3,hair);rect(5,2,12,3,hair);rect(1,6,4,5,hair)
 if(style===0){rect(0,1,5,4,D);rect(2,0,2,4,D);rect(18,3,5,3,D);rect(3,5,6,2,K);rect(9,3,7,1,L);rect(6,7,3,3,D)}
 if(style===1){rect(7,2,10,6,skin);rect(10,1,5,1,D);rect(5,4,2,3,O)}
 if(style===2){rect(0,10,3,12,hair);rect(20,6,3,16,hair);rect(4,6,8,3,hair);rect(7,3,6,1,Y)}
 for(const i of [9,16]){
  if(expression===2)rect(i,13,4,1,D)
  else {rect(i,11,4,4,W);rect(i+2,11,2,4,D)}
  if(expression===1)line(i-1,i===9?8:10,i+3,i===9?10:8,D,2)
  if(style===1){
   const drop=expression===3&&i===16?2:0
   box(i-1,10+drop,6,6,D);rect(i,11+drop,4,4,'#ddf1e6')
   rect(i+1,12+drop,1,2,D);rect(13,12,3,1+drop,D)
  }
 }
 rect(14,14,2,2,S);rect(7,15,3,1,'#ff866b')
 if(expression===1){box(11,17,7,3,W);rect(12,18,5,1,W)}
 else rect(12,18,5,1,D)
 },s)
}
function glove(x,y,s,flip=false){at(x,y,()=>{
 if(flip){c.translate(27,0);c.scale(-1,1)}
 sprite(0,0,'......############...../....##rrrrrrrrrrrr##.../...#rrrhhhhhhhhrrrrr#../..#rrhhrrrrrrrrrrrbr#./.#rrhhrrrrrrrrrrrrrb#./.#rhhrrrrrrrrrrrrrrb#./#rrhrrrrrrrrrrrrrrrbb#/#rrrrrrrrrrrrrrrrrrbb#/#rrrrrrrrrrrrrrrrrrbb#/#rrrrrrrrrrrrrrrrrbbb#/#rrrrrrrrrrrrrrrbbbbb#/.#rrrrrrrrrrrbbbbbbb#./.#rrrrrrrrbbbbbbbbbb#./..#rrbbbbbbbbb####bb#./...#bbbbbbb###rrrr##../..ww######rrrrrrrb#.../.#wwwwww##rrrrrbb#..../.#wwwwwwww######...../..#wwwwwwwww#......../...#ggwwwww#........./....##ggww#........../......####...........',{r:'#a55d53',h:'#d1a38c',b:'#734039','#':D,w:W,g:'#87b1c6'})
 },s)}
function manager(x,y){at(x,y,()=>{
 box(4,40,50,43,K,D,2);poly(W,13,43,45,43,30,70);rect(26,45,6,24,B)
 head(4,0,2,1);box(0,62,62,27,'#899eab',N,2);rect(2,64,58,3,'#dee4cd')
 box(9,68,45,12,Y);center('MANAGER',31,71)
})}
function starburst(x,y,s,z){at(x,y,()=>poly(z,-49,4,-19,-5,-39,-31,-10,-20,-3,-53,6,-21,35,-39,23,-11,55,-15,30,2,50,18,16,14,20,38,0,20,-25,42,-18,15,-46,22,-24,7),s)}
function badge(x,y,str,bg,fg=N){
 let w=str.length*8+12
 rect(x+2,y+3,w,19,N);box(x,y,w,19,bg,D,2)
 center(str,x+w/2,y+5,fg,1.32);poly(D,x+9,y+19,x+16,y+19,x+9,y+26)
}
function hero(){
 rect(0,0,508,180,'#c6c6b5')
 blinds(260,-5,125,95);blinds(391,-5,118,95)
 box(259,86,253,95,'#697e79',N,2);rect(259,89,252,4,T)
 rect(0,0,224,180,'#e8e2d2')
 for(let j=0;j<180;j+=2){
 let w=65-Math.floor(j*.32)
 rect(223,j,w,2,'#e8e2d2')
 for(let i=0;i<16;i+=2)if((i+j)%4===0)rect(223+w+i,j,2,2,'#e8e2d2')
 }
 for(let i=0;i<19;i++)line(376,93,241,(i*21)%180,i%2?'#b3ac92':'#e4decb',i%3+1)
 manager(446,91)
 starburst(404,81,1.35,N);starburst(404,81,1.26,Y);starburst(404,81,1,W)
 // Shirt, necktie and outstretched arm
 poly(D,238,180,258,131,280,117,309,115,347,107,376,87,395,110,365,136,333,150,332,180)
 poly('#87999b',244,180,262,133,285,119,315,120,344,112,376,92,390,109,363,132,327,148,328,180)
 poly(W,255,178,265,134,283,121,310,123,340,115,354,133,322,145,319,180)
 poly(D,281,125,259,153,230,161,241,166,229,174,265,165,297,131)
 poly('#9c5c53',282,129,261,156,240,161,247,165,239,169,263,162,291,131)
 poly(D,328,117,374,87,393,109,345,137)
 poly(F,335,118,375,93,387,108,346,132)
 line(345,130,385,107,S,3)
 head(260,54,3,0,1)
 glove(363,45,3)
 glove(269,125,2,true)
 for(let [x,y] of [[336,79],[348,69],[348,85],[341,96]])line(x,y,x+17,y-6,N,2)
 badge(309,12,'QUICK SYNC?',W);badge(381,32,'4:55 PM URGENT',N,W)
 dot(435,110,6,W);dot(253,104,4,R);dot(295,38,5,W)
 rect(0,0,507,2,'#e8e2d2')
}
// A second composition at a smaller native resolution keeps faces, text
// and gloves on the pixel grid without downsampling the large drawing.
function compactHero(){
 rect(0,0,190,138,'#e8e2d2')
 blinds(30,-4,83,80);blinds(114,-4,82,80)
 box(20,74,180,70,'#697e79',N,2);rect(21,77,173,3,T)
 poly('#e8e2d2',0,0,47,0,2,138,0,138)
 for(let i=0;i<15;i++)line(104,70,3,(i*19)%138,i%2?'#b3ac92':'#e4decb',i%3+1)
 box(144,101,48,37,K,D,2);poly(W,150,102,182,102,166,119)
 rect(164,105,4,16,B);head(141,66,2,1)
 box(137,119,56,23,'#899eab',N,2);box(142,123,45,12,Y);center('MANAGER',164,126)
 at(115,61,()=>poly(N,-18,-8,-27,-34,-6,-20,7,-32,11,-16,39,-28,24,-4,50,7,23,12,30,33,6,21,-6,38,-12,18,-46,29,-24,4,-42,-14))
 at(115,61,()=>poly(Y,-15,-7,-23,-29,-6,-17,6,-28,10,-13,34,-23,21,-3,43,7,20,11,26,29,6,18,-5,33,-10,15,-40,25,-21,3,-36,-11))
 starburst(114,62,0.52,W)
 poly(D,2,138,19,98,61,82,95,64,110,82,72,109,76,138)
 poly('#87999b',6,138,21,100,58,86,90,70,103,81,68,108,71,138)
 poly(W,14,138,25,100,57,89,72,85,79,97,61,107,65,138)
 poly(D,65,84,95,63,110,81,78,101)
 poly(F,69,85,96,67,105,80,79,97)
 poly(D,30,91,44,94,27,118,1,129,10,117)
 poly(R,32,93,40,95,25,116,7,124)
 head(19,49,2,0,1)
 glove(86,36,2);glove(34,98,1,true)
 badge(22,7,'QUICK SYNC?',W);badge(59,21,'4:55 PM URGENT',N,W)
 dot(10,65,4,W);dot(136,80,3,W)
}
function smallScene(i){
 let bg=['#909895','#9ca59a','#a9a18c'][i],wall=['#6f7775','#5b7268','#817d6e'][i]
 rect(0,0,220,67,bg)
 blinds(5,-6,82,45);blinds(145,-6,71,43)
 box(0,32,220,38,wall,K);rect(1,34,218,3,'#f6e1bc')
 rect(0,58,220,10,'#bb7851');rect(0,59,220,3,'#f6bd78')
 function person(x,k,e){
 box(x-3,41,54,25,[W,'#81918a','#667c6f'][i],D,2);rect(x+21,46,5,14,B);head(x,3,2,k,e)
 }
 function monitor(x){box(x,34,52,31,K,D,2);rect(x+3,37,46,3,L);rect(x+22,46,8,6,'#92a6ae');rect(x+19,64,14,3,D)}
 function mail(x,y){
 box(x,y,23,15,W,N,2);line(x+2,y+2,x+11,y+9,B);line(x+11,y+9,x+20,y+2,B)
 }
 if(i===0){
 person(90,0,0);monitor(42)
 for(let j=0;j<10;j++){let x=144+j%3*2;box(x,57-j*5,44,6,j%3?C:'#ffda79');rect(x+8,59-j*5,18,1,P)}
 mail(13,13);mail(53,6);mail(187,30);mug(21,45,1.5)
 rect(129,22,3,8,'#4aa3e5');rect(128,26,5,4,T)
 }else if(i===1){
 for(let j of [-1,1]){line(109+j*20,48,109+j*38,15,D,10);line(111+j*20,49,111+j*38,16,W,6);box(109+j*38,8,10,12,F,N,2)}
 person(90,3,2);monitor(14);plant(195,49)
 box(22,6,39,20,W,N,2);box(28,11,10,10,'#749383');rect(42,14,13,3,K)
 }else{
 person(87,2,2);plant(27,43,2);plant(163,52,1);plant(202,41,2)
 box(69,50,79,13,W,N,2);mug(51,42,2);dot(153,12,4,W);dot(75,22,3,Y)
 }
}
const archive = [{id:'blame',title:'Scope Creep'},{id:'stretch',title:'Slack Green Dot'},{id:'calm',title:'Inbox Zero Zen'}]
const cursor=surface(24,30)
c=cursor
sprite(0,0,'k........./kk......../kwk......./kwwk....../kwwwk...../kwwwwk..../kwwwwwk.../kwwwwwwk../kwwwwwwwk./kwwwwkkkkk/kwkkwk..../kk.kwwk.../k...kwk.../....kwwk../.....kk...',{k:D,w:W},2)
ui.style.setProperty('--pointer','url('+cursor.canvas.toDataURL()+') 0 0, pointer')
const translate='日程拳击手：对战16:55会议邀请'
ui.innerHTML = `
 <canvas class="office-background" width="768" height="432" aria-hidden="true"></canvas>
 <header class="gp-top">
  <div class="gp-wrap toolbar">
   <div class="wordmark"><span data-art="mug"></span>Genki<span>Play</span></div>
   <div class="cycle"><i></i><span>Weekly Cycle</span></div>
   <div class="toolbar-actions">
    <button data-zone="camera" aria-label="Camera local only"><span data-art="camera"></span><span id="gpCamera"></span></button>
    <button data-zone="sound" aria-label="Toggle sound"><span data-art="speaker"></span><span id="gpSound"></span></button>
    <span id="playerIdentity">Guest</span>
   </div>
  </div>
 </header>
 <div class="spotlight gp-wrap">
  <div class="lobby-grid">
   <section class="gp-hero" aria-labelledby="weeklyTitle">
    <div class="gp-copy">
     <div class="weekly-tag"><i></i>Weekly Trending</div>
     <h1 id="weeklyTitle"><button data-zone="title" aria-describedby="translation"><span>Calendar</span><span>Boxer<span class="title-colon">:</span></span><small>Fight the 4:55 PM Invite</small></button></h1>
     <div class="play-controls">
      <button class="gp-play" data-zone="punch"><i></i>Play Now <small>(35s)</small></button>
      <span class="input-note">Keyboard or webcam</span>
     </div>
    </div>
    <div class="hero-scene"><span data-art="boxer"></span><span data-art="compact"></span></div>
    <div class="hero-footer"><span data-art="lock"></span>All sessions end with a 90-second seated stretch cooldown<button class="motion-toggle" hidden></button></div>
   </section>
   <section class="gp-rank" aria-labelledby="rankingTitle">
    <header class="rank-header">
     <h2 id="rankingTitle"><span data-art="trophy"></span>Leaderboard</h2>
     <div class="countdown"><span>Cycle ends in</span><time id="cycleCountdown"></time></div>
    </header>
    <ol></ol>
    <div class="your-rank"><span>Your rank</span><strong>—</strong></div>
    <button id="refreshLobby">Refresh</button>
    <button data-zone="ranks">Full Board <i></i></button>
   </section>
  </div>
  <a class="archive-jump" href="#weeklyArchive"><span>Explore the archive</span><i></i></a>
 </div>
 <section class="gp-archive" id="weeklyArchive" aria-labelledby="archiveTitle">
  <div class="gp-wrap">
   <header class="archive-header"><h2 id="archiveTitle">Weekly Archive</h2><span>Practice only · No new scores</span></header>
   <div class="archive-rows">${archive.map((game,i)=>`<div class="archive-cover" data-key="${game.id}" data-art="game${i}"></div>`).join('')}</div>
  </div>
 </section>
 <footer class="gp-bottom"><div class="gp-wrap"><span><span data-art="lock"></span>100% local browser camera detection</span><span>Stretch gently while seated. Stop if you feel pain.</span></div></footer>
 <div id="translation" lang="zh-CN" role="tooltip" hidden></div>
 <dialog id="boardDialog" aria-labelledby="boardTitle"></dialog>`
lobby.append(ui)
const tip=$('translation'),dialog=$('boardDialog')
const zone=id=>ui.querySelector('[data-zone="'+id+'"]')
function art(name,w,h,paint){
 c=surface(w,h)
 paint()
 c.canvas.setAttribute('aria-hidden','true')
 for (const node of ui.querySelectorAll('[data-art="'+name+'"]')){
  const copy=surface(w,h)
  copy.drawImage(c.canvas,0,0)
  copy.canvas.setAttribute('aria-hidden','true')
  node.append(copy.canvas)
 }
}
c=ui.querySelector('.office-background').getContext('2d')
room()
art('mug',20,24,()=>mug(0,0,2))
art('trophy',11,12,()=>trophy(0,0))
art('camera',21,12,()=>{box(0,0,15,12,G,D);poly(G,15,3,21,0,21,12,15,9)})
art('speaker',16,14,()=>sprite(0,0,'...w..w./..ww...w/wwww...w/wwww...w/wwww...w/..ww...w/...w..w.',{w:C},2))
art('lock',12,14,()=>sprite(0,0,'..ww../.w..w./.w..w./wwwwww/wwkwww/wwkwww/wwwwww',{w:G,k:N},2))
archive.forEach((_,i)=>art('game'+i,220,67,()=>smallScene(i)))
art('compact',190,138,compactHero)
art('boxer',270,180,()=>at(-238,0,hero))
// A five-second reel at 20 ticks/s. Both native sizes use the same poses.
// Each row holds the first tick, shoulder shift, glove position and sprite scale.
const poses = [
 [0,0,0,103,82,2], [10,0,2,103,85,2], [21,0,0,103,82,2],
 [30,-3,1,97,79,2], [36,-8,4,89,82,2], [41,-12,8,81,88,2],
 [45,0,2,107,56,3], [46,7,-2,128,23,3], [47,12,-5,140,-10,4],
 [53,10,-3,142,4,4], [56,7,0,136,29,3], [60,4,2,118,57,3],
 [63,0,4,101,88,2], [69,0,0,103,82,2], [79,0,2,103,85,2],
 [90,0,0,103,82,2]
]
function drawReel(t,small,pan){
 const w=small?190:270,h=small?138:180,k=small?2:3
 const [,dx,dy,gx,gy,size]=poses.findLast(row=>row[0]<=t)
 const hit=t>=47&&t<56, swing=t>=45&&t<60
 const shock=t>=48&&t<74, lift=t>=66&&t<79
 const scale=n=>Math.round(n*k/3)
 const x=scale(22+dx)+pan,y=h-scale(126-dy)
 const fx=scale(gx)+pan,fy=gy<0?scale(gy):Math.round(gy*h/180)
 const gs=small?size-1:size
 const tx=small?122:180,ty=small?34:42
 // Recessed office, with a stepped diagonal paper edge.
 rect(0,0,w,h,'#b6c1b8')
 c.save();c.beginPath();c.rect(0,0,w,h);c.clip()
 const split=Math.round(w*.56)-Math.sign(pan)
 blinds(18,-5,split-19,Math.round(h/2)+6)
 blinds(split,-5,w-split+4,Math.round(h/2)+6)
 box(12,h/2-3,w,h,'#697e79',N,2)
 rect(13,h/2,w,4,T)
 for(let j=0;j<h;j+=2){
  const edge=Math.round((h-j)*.31)
  rect(0,j,edge,2,C)
  for(let i=0;i<12;i+=2)if((i+j)%4===0)rect(edge+i,j,2,2,C)
 }
 c.restore()
 // The desk stays planted when the manager recoils.
 const mx=w-54+Math.sign(pan),my=h-86
 box(mx+2,my+40,52,46,K,D,2)
 poly(W,mx+9,my+43,mx+43,my+43,mx+26,my+70)
 rect(mx+24,my+44,5,24,B)
 const hx=mx+(shock?5:0),hy=my+(shock?5:0)
 head(hx,hy,2,1,shock?3:0)
 if(shock)box(hx+24,hy+34,10,6,D)
 if(lift){
  line(mx+6,my+60,mx+17,my+33,D,10)
  line(mx+8,my+59,mx+19,my+33,W,6)
  box(mx+16,my+26,10,13,F,D,2)
 }
 box(mx-6,my+62,60,24,'#899eab',N,2)
 box(mx+1,my+68,45,12,Y);center('MANAGER',mx+23,my+71)
 if(swing){
  for(let i=0;i<12;i++){
   const end=(i*37)%h
   line(tx,ty+24,i%3?6:-22,end,i%2?'#b3ac92':'#e4decb',i%2+1)
  }
 }
 if(hit){
  // Snap the burst vertices before filling to keep its edges pixel sharp.
  const rays=[-79,6,-44,-9,-69,-39,-27,-26,-12,-51,8,-28,45,-48,38,-20,80,-28,52,0,78,23,36,20,50,55,12,35,0,68,-16,31,-62,52,-40,18]
  for(const [r,color] of [[1,D],[.93,Y],[.78,W]]){
   const extent=r*(small?.74:1)*(t<53?1:.83)
   poly(color,...rays.map((n,i)=>Math.round(n*extent)+(i%2?ty:tx)))
  }
 }
 // The shirt follows the shoulder while the wrist tracks the glove cuff.
 const sx=x+18*k,sy=y+24*k,wx=fx+7*gs,wy=fy+18*gs
 const elbowX=swing?Math.round((sx+wx)/2):sx+4*k
 const elbowY=swing?Math.round((sy+wy)/2):Math.min(h-5*k,sy+10*k)
 for(const [inset,color] of [[0,D],[2,F]]){
  const radius=4*k-inset
  line(sx-radius,sy-radius,elbowX-radius,elbowY-radius,color,2*radius)
  line(elbowX-radius,elbowY-radius,wx-radius,wy-radius,color,2*radius)
 }
 for(const [i,color] of [[0,D],[3,'#87999b'],[7,W]]){
  poly(color,x-18+i,h,x+2+i,sy+6,x+9*k,sy-6+i,sx+3*k-i,sy-6+i,
   sx+6*k-i,sy+3*k,sx+4*k-i,sy+7*k,sx+5*k-i,h)
 }
 const tail=x-(swing?31:12),tip=sy+(swing?14:scale(39))
 poly(D,x+8*k,sy-2,x+13*k,sy,tail+10,tip+5,tail-6,tip,tail+5,tip-7)
 poly(R,x+9*k,sy+1,x+11*k,sy+1,tail+10,tip+2,tail,tip,tail+6,tip-4)
 head(x,y,k,0,t>=36&&t<62?1:t===17||t===18||t===71?2:0)
 glove(x+4*k,sy+1,k-1,true)
 glove(fx,fy,gs)
 if(t>=17&&t<47)badge(small?9:50,t<20?1:6,'QUICK SYNC?',W)
 if(t>=28&&t<47)badge(w-128,t<31?21:28,'4:55 PM URGENT',N,W)
 if(hit){
  dot(tx-15*k,ty-9,5,W);dot(w-17,ty-17,5,R)
  for(let i=0;i<3;i++)line(fx-27,fy+27+i*8,fx-5,fy+17+i*8,N,2)
 }
 if(t>=47&&t<86){
  const age=t-47
  for(let i=0;i<15;i++){
   const a=i*2.4,d=scale(56+Math.min(age,18)*3)
   const px=tx+Math.round(Math.cos(a)*d)
   const py=ty+Math.round(Math.sin(a)*d*.8+age*age*.14)
   if(px>w-12||py>h-9||py< -11)continue
   box(px,py,(age+i)%6<3?10:5,6,i%4?W:R,D)
  }
 }
}
function animateCover(){
 const scene=ui.querySelector('.hero-scene')
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const frames=[...scene.querySelectorAll('canvas')].map(base=>{
  const ctx=surface(base.width+24,base.height+14)
  ctx.canvas.className='reel'
  ctx.canvas.setAttribute('aria-hidden','true')
  base.after(ctx.canvas)
  return {base,ctx}
 })
 const toggle=scene.closest('.gp-hero').querySelector('.motion-toggle')
 let paused=reduce.matches
 let timer,visible=false,tick=0,pan=0,target=0
 function draw(){
  const current=frames.find(item=>item.base.offsetWidth)
  if(!current)return
  const {ctx,base}=current
  const previous=c
  try{
   c=ctx
   c.clearRect(0,0,c.canvas.width,c.canvas.height)
   pan+=Math.sign(target-pan)
   at(24,14,()=>drawReel(tick,base.width===190,pan))
   base.parentElement.classList.add('playing')
   tick=(tick+1)%100
  }catch(error){
   stop()
   console.error(error)
  }finally{c=previous}
 }
 function stop(){
  clearInterval(timer)
  timer=null
  for(const {base} of frames)base.parentElement.classList.remove('playing')
 }
 function refresh(){
  toggle.title=paused?'Play preview':'Pause preview'
  toggle.setAttribute('aria-label',toggle.title)
  toggle.classList.toggle('paused',paused)
  if(!visible||document.hidden||paused||dialog.open)return stop()
  if(!timer){timer=setInterval(draw,50);draw()}
 }
 const hero=scene.closest('.gp-hero')
 hero.addEventListener('pointermove',e=>{
  if(e.pointerType!=='mouse'||!timer)return
  const bounds=hero.getBoundingClientRect()
  target=Math.round(4*(e.clientX-bounds.left)/bounds.width-2)
 })
 hero.addEventListener('pointerleave',()=>target=0)
 new IntersectionObserver(entries=>{visible=entries.at(-1).isIntersecting;refresh()}).observe(scene)
 new MutationObserver(refresh).observe(dialog,{attributes:true,attributeFilter:['open']})
 document.addEventListener('visibilitychange',refresh)
 reduce.addEventListener('change',()=>{paused=reduce.matches;refresh()})
 toggle.onclick=()=>{paused=!paused;refresh()}
 refresh()
 toggle.hidden=false
}
animateCover()


function sync(){
 const state=$('cameraDot').classList
 $('gpCamera').textContent=state.contains('on')?'Camera: Local On':state.contains('err')?'Retry Camera':'Camera: Local Only'
 zone('camera').setAttribute('aria-pressed',state.contains('on'))
 $('gpSound').textContent=window.sfx.muted?'Sound Off':'Sound On'
 zone('sound').setAttribute('aria-pressed',!window.sfx.muted)
}
const titleButton=zone('title')
tip.textContent=translate
function hide(){tip.hidden=true}
function hint(x,y){
 tip.hidden=false
 const gap=15,edge=9,w=tip.offsetWidth,h=tip.offsetHeight
 const right=document.documentElement.clientWidth-edge, bottom=innerHeight-edge
 // Flip at either edge, then clamp if neither direction fits.
 const r=titleButton.getBoundingClientRect()
 let left=x+gap+w<=right?x+gap:x-gap-w
 let top=y+gap+h<=bottom?y+gap:y-gap-h
 if(left<r.right && left+w>r.left && top<r.bottom && top+h>r.top){
  if(r.right+gap+w<=right)left=r.right+gap
  else if(r.top-gap-h>=edge)top=r.top-gap-h
  else if(r.bottom+gap+h<=bottom)top=r.bottom+gap
 }
 tip.style.left=Math.round(Math.max(edge,Math.min(left,right-w)))+'px'
 tip.style.top=Math.round(Math.max(edge,Math.min(top,bottom-h)))+'px'
}
function hintAtTitle(){
 const r=titleButton.getBoundingClientRect()
 hint(r.right,r.top)
}
titleButton.onpointermove=e=>{if(e.pointerType!=='touch')hint(e.clientX,e.clientY)}
titleButton.onfocus=hintAtTitle
titleButton.onpointerleave=titleButton.onblur=hide
titleButton.onkeydown=e=>{if(e.key==='Escape')hide()}
lobby.addEventListener('scroll',hide,{passive:true})
window.addEventListener('resize',hide)
zone('sound').onclick=()=>{$('btnMute').click();sync()}
zone('camera').onclick=()=>$('btnCameraStatus').click()
function startGame(id){
 hide()
 document.querySelector(`[data-start-game="${id}"]`).click()
}
// Test IDs map to the existing local engines. Never select an engine by list position.
const engines=new Map(['punch','blame','stretch','calm'].map((key,i)=>[
 '01940000-0000-7000-8000-00000000010'+(i+1),key
]))
const labels=new Map([['punch','Calendar Boxer'],...archive.map(game=>[game.id,game.title])])
const api=window.LobbyAPI
const installed=new Map()
const find=selector=>ui.querySelector(selector)
const rows=find('.archive-rows'),side=find('.gp-rank ol'),me=find('.your-rank strong')
const play=zone('punch'),boardButton=zone('ranks'),retry=$('refreshLobby')
const artBank=new Map([...ui.querySelectorAll('.archive-cover')].map(node=>[node.dataset.key,node]))
const formatScore=n=>n.toLocaleString('en-US')
let deadline=0,loading=false,currentPeriod=null,board=null,epoch=0,expired=false,guestReady
function element(tag,value,cls){
 const node=document.createElement(tag)
 if(cls)node.className=cls
 if(value!=null)node.textContent=value
 return node
}
function avatar(path){
 const img=element('img',null,'player-icon')
 img.alt=''
 img.src=/^\/assets\/avatars\/(default|(?:panda|otter)\/0[12])\.svg$/.test(path)?path:'/assets/avatars/default.svg'
 img.onerror=()=>{img.replaceWith(element('span','◆','player-icon'))}
 return img
}
function artFor(key){
 const original=artBank.get(key)?.querySelector('canvas')||find('[data-art=boxer] canvas')
 const canvas=original.cloneNode()
 canvas.getContext('2d').drawImage(original,0,0)
 return canvas
}
function renderRows(items){
 side.replaceChildren()
 if(!items.length)side.append(element('li','No scores yet','rank-notice'))
 for(const item of items.slice(0,5)){
  const li=element('li')
  li.append(element('b',item.rank),avatar(item.avatar_url),element('span',item.nickname),element('strong',formatScore(item.score)))
  side.append(li)
 }
}
function rankText(data){
 return data.rank===null?'Unranked':'#'+data.rank+' · '+formatScore(data.best_score)
}
function showBoard(data,title,archived=false){
 const version=epoch
 const list=element('ol'),more=element('button','Load more'),close=element('button','Close board')
 const message=element('p',data.items.length?data.state:'No scores yet')
 const personal=element('p','Your rank · '+(archived?'Loading…':me.textContent),'board-personal')
 const label=element('div',archived?'Archive · All-time scores':'Leaderboard','dialog-kicker')
 function append(items){
  for(const r of items){
   const li=element('li')
   li.value=r.rank
   li.append(element('span',r.nickname),element('strong',formatScore(r.score)))
   list.append(li)
  }
  more.hidden=!data.next_cursor
 }
 append(data.items)
 more.onclick=async()=>{
  more.disabled=true
  try{
   const page=await api.board(data.period_id,data.next_cursor)
   if(version!==epoch||!more.isConnected||!dialog.open)return
   data.items.push(...page.items)
   data.next_cursor=page.next_cursor
   data.state=page.state
   append(page.items)
   message.textContent=page.state
  }catch{message.textContent='Page unavailable. Try again.'}
  finally{more.disabled=false}
 }
 close.onclick=()=>dialog.close()
 dialog.replaceChildren(label,element('h2',title),message,personal,list,more,close)
 dialog.querySelector('h2').id='boardTitle'
 dialog.showModal()
 if(archived){
  guestReady.then(()=>api.mine(data.period_id)).then(result=>{
   personal.textContent='Your rank · '+rankText(result)
  }).catch(()=>{personal.textContent='Your rank · Unavailable'})
 }
}
boardButton.onclick=()=>{if(board)showBoard(board,find('#rankingTitle').textContent)}
function setFeatured(game,offline=false){
 const key=game&&engines.get(game.game_id)
 const enabled=!!key&&game.playable
 const boxer=key==='punch'
 find('.weekly-tag').replaceChildren(element('i'),offline?'Local practice':'Weekly trending')
 titleButton.replaceChildren()
 if(boxer){
  const second=element('span','Boxer')
  second.append(element('span',':','title-colon'))
  titleButton.append(element('span','Calendar'),second,element('small','Fight the 4:55 PM Invite'))
 }else{
  titleButton.append(element('span',labels.get(key)||game?.title||'No weekly game'))
 }
 tip.textContent=boxer?translate:game?.title||'本周暂无游戏'
 const scene=find('.hero-scene')
 scene.classList.toggle('alternate',!boxer)
 scene.querySelector('.alt-art')?.remove()
 if(key&&!boxer){
  const alt=element('div',null,'alt-art')
  alt.append(artFor(key))
  scene.append(alt)
 }
 find('.motion-toggle').hidden=!boxer
 titleButton.disabled=play.disabled=!enabled
 play.replaceChildren(element('i'),enabled?'Play now ':'Unavailable')
 if(enabled)play.append(element('small',key==='calm'?'(36s)':'(35s)'))
 find('.input-note').textContent=!game?'Check back soon':!key?'Game not installed':
  !enabled?'Game unavailable':game.can_rank?'Camera ranked · Keyboard practice':'Practice only · No ranking'
 play.onclick=()=>{if(enabled)startGame(key)}
}
function archiveRow(game){
 const key=engines.get(game.game_id)
 const title=labels.get(key)||game.title
 const row=element('article',null,'archive-row')
 const cover=element('div',null,'archive-cover')
 if(key)cover.append(artFor(key))
 const name=element('div',null,'archive-name')
 const practice=element('button',key?'Practice':'Not installed','practice')
 practice.dataset.practice=key||''
 practice.title=game.title
 practice.disabled=!key||!game.playable
 if(key&&!game.playable)practice.textContent='Unavailable'
 practice.onclick=()=>startGame(key)
 name.append(element('span','Locked / Archive','archive-tag'),element('h3',title),practice)
 const preview=element('div',null,'archive-top')
 const full=element('button','Full board','full-board')
 full.setAttribute('aria-label','Full board for '+title)
 row.append(cover,name,preview,full)
 // A historical operating period is not a board key on 2.1 servers.
 const id=api.boardId(game,true)
 if(!id){
  preview.textContent='Practice only · Board unavailable'
  full.disabled=true
  return row
 }
 async function load(){
  full.disabled=true
  preview.textContent='Loading scores…'
  try{
   const data=await api.board(id,null,3)
   if(!['finalizing','frozen'].includes(data.state))throw Error('Archive changed')
   const top=element('ol')
   top.setAttribute('aria-label','Top three scores')
   for(const r of data.items){
    const li=element('li')
    li.append(element('span','#'+r.rank),element('strong',formatScore(r.score)),element('b',r.nickname))
    top.append(li)
   }
   preview.replaceChildren(data.items.length?top:element('span','No scores yet'))
   full.textContent='Full board'
   full.setAttribute('aria-label','Full board for '+title)
   full.onclick=()=>showBoard(data,title,true)
  }catch{
   preview.textContent='Scores unavailable'
   full.textContent='Retry'
   full.setAttribute('aria-label','Retry board for '+title)
   full.onclick=load
  }finally{full.disabled=false}
 }
 load()
 return row
}
async function details(item,version){
 try{
  const detail=await api.game(item)
  if(version===epoch&&engines.has(detail.game_id))installed.set(engines.get(detail.game_id),detail)
  return detail
 }
 catch{return {...item,playable:false,can_rank:false}}
}
async function addArchive(page,offset,version){
 const games=await Promise.all(page.history.map(item=>details(item,version)))
 if(version!==epoch)return
 rows.append(...games.map(archiveRow))
 if(!rows.children.length)rows.append(element('p','No past games yet.'))
 if(games.length===20){
  const next=element('button','More games','full-board')
  next.onclick=async()=>{
   next.disabled=true
   try{
    const page=await api.catalog(offset+20)
    if(version!==epoch)return
    if(page.featured?.period_id!==currentPeriod||page.maintenance)return refresh()
    next.remove()
    await addArchive(page,offset+20,version)
   }catch{next.disabled=false;next.textContent='Retry'}
  }
  rows.append(next)
 }
}
function countdown(){
 const time=$('cycleCountdown')
 if(!deadline){time.textContent='—';time.removeAttribute('datetime');return}
 const remaining=deadline-Date.now()
 time.dateTime=new Date(deadline).toISOString()
 const min=Math.ceil(remaining/60000)
 time.textContent=remaining<=0?'Closed':Math.floor(min/1440)+'d '+Math.floor(min/60)%24+'h '+min%60+'m'
 if(remaining<=0&&!loading&&!expired){expired=true;refresh()}
}
async function refresh(){
 if(loading)return
 if(dialog.open&&dialog.querySelector('.board-personal'))dialog.close()
 loading=true
 installed.clear()
 const version=++epoch
 retry.disabled=boardButton.disabled=play.disabled=titleButton.disabled=true
 retry.textContent='Loading…'
 currentPeriod=deadline=board=null
 find('#rankingTitle').lastChild.textContent='Leaderboard'
 countdown()
 side.replaceChildren(element('li','Loading…','rank-notice'))
 me.textContent='—'
 rows.replaceChildren()
 const identity=$('playerIdentity')
 identity.textContent='Guest'
 guestReady=api.init().then(guest=>{
  identity.replaceChildren(avatar(guest.avatar_url),element('span',guest.nickname||'Guest'))
  return guest
 }).catch(()=>null)
 try{
  const page=await api.catalog()
  const game=page.featured&&!page.maintenance?await details(page.featured,version):null
  if(game?.end_at && Date.parse(game.end_at)<=Date.now())game.can_rank=false
  setFeatured(game)
  if(page.maintenance){
   side.replaceChildren(element('li','Maintenance','rank-notice'))
   rows.append(element('p','Games are under maintenance.'))
   return
  }
  currentPeriod=game?.period_id
  deadline=Date.parse(game?.end_at)||0
  expired=deadline<=Date.now()
  countdown()
  const history=addArchive(page,0,version).catch(()=>rows.replaceChildren(element('p','Archive unavailable')))
  const boardId=api.boardId(game)
  find('#rankingTitle').lastChild.textContent=game?.board_period_id?'All-time leaderboard':'Weekly leaderboard'
  if(boardId){
   const standings=api.board(boardId).then(data=>{
    board=data
    renderRows(data.items)
    if(data.state!=='open')find('.input-note').textContent='Board '+data.state+' · Local practice'
   }).catch(()=>side.replaceChildren(element('li','Board unavailable','rank-notice')))
   const personal=guestReady.then(guest=>{
    if(!guest)throw Error('Guest unavailable')
    return api.mine(boardId)
   }).then(data=>{
    me.textContent=rankText(data)
   }).catch(()=>{me.textContent='Unavailable'})
   await Promise.all([standings,personal])
   boardButton.disabled=!board
  }else{
   side.replaceChildren(element('li','No active board','rank-notice'))
  }
  await history
 }catch{
  setFeatured({game_id:[...engines.keys()][0],playable:true},true)
  side.replaceChildren(element('li','Offline · Local practice only','rank-notice'))
  rows.replaceChildren(...[...engines.keys()].slice(1).map((game_id,i)=>archiveRow({game_id,title:archive[i].title,playable:true})))
 }finally{
  await guestReady
  loading=false
  retry.disabled=false
  retry.textContent='Refresh'
 }
}
retry.onclick=refresh
async function openInvitation(refer){
 const close=element('button','Back to lobby')
 close.onclick=()=>dialog.close()
 const title=element('h2','Challenge')
 title.id='boardTitle'
 const note=element('p','Loading challenge…')
 dialog.replaceChildren(title,note,close)
 dialog.showModal()
 try{
  const target=await api.target(refer)
  if(!dialog.open||!note.isConnected)return
  const key=engines.get(target.game_id)
  const game=installed.get(key)
  title.textContent=labels.get(key)||'Challenge'
  const opponent=element('div',null,'pk-opponent')
  opponent.append(avatar(target.avatar_url),element('span',target.nickname||'Guest'),element('strong',formatScore(target.score)+' '+target.unit))
  note.before(opponent)
  if(!game?.playable||!target.can_challenge||target.version_id!==game.version_id){
   note.textContent='This game version is unavailable.'
   return
  }
  note.textContent=!target.can_compare?'Scoring changed. Play without comparison.':
    target.can_rank?'Webcam required for ranked challenges.':'Practice challenge · No weekly ranking'
  const accept=element('button',target.can_compare?'Challenge':'Practice')
  accept.onclick=()=>{
   dialog.close()
   ui.dispatchEvent(new CustomEvent('challenge',{bubbles:true,detail:{key,refer,target}}))
  }
  close.before(accept)
 }catch(e){
  note.textContent=e.status===404?'This invitation has expired.':'Challenge unavailable. Please try again later.'
 }
}
const invitation=new URLSearchParams(location.search).get('refer')
if(invitation){
 const clean=new URL(location.href)
 clean.searchParams.delete('refer')
 history.replaceState(null,'',clean)
}
refresh().then(()=>{if(invitation)openInvitation(invitation)})
setInterval(countdown,10000)
titleButton.onclick=e=>{
 if(e.pointerType==='touch')hintAtTitle()
 else zone('punch').click()
}
new MutationObserver(sync).observe($('cameraDot'),{attributes:true})
window.OfficeLobby={game:key=>installed.get(key),refresh,init(){lobby.classList.add('arcade')},start:sync,stop(){hide();dialog.close()},setHovered(){}}
})()

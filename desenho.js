const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
const canvas=$('c'),screen=canvas.getContext('2d'),pixels=document.createElement('canvas');
const pixelSize=4;
pixels.width=canvas.width/pixelSize;
pixels.height=canvas.height/pixelSize;
const g=pixels.getContext('2d');
g.scale(1/pixelSize,1/pixelSize);
screen.imageSmoothingEnabled=false;
const labels=[];

function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x*T,y*T,w*T,h*T)}
function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()}
function ellipse(x,y,rx,ry,c){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fill();
}
function label(t,x,y){
 labels.push({text:t,x:x*T,y:y*T});
}
function drawLabels(){
 screen.font='bold 12px system-ui';screen.textAlign='center';screen.textBaseline='middle';
 screen.lineWidth=4;screen.strokeStyle='#344836';screen.fillStyle='#fff9e8';
 for(const item of labels){
  screen.strokeText(item.text,item.x,item.y);
  screen.fillText(item.text,item.x,item.y);
 }
}
function drawGround(time){
 box(0,0,20,14,s.area=='bosque'?'#83aa6d':s.area=='clareira'?'#acd086':'#91bd75');
 for(let y=0;y<14;y++)for(let x=0;x<20;x++){
  if((x*13+y*7)%5==0)box(x,y,1,1,s.area=='bosque'?'#7aa364':s.area=='clareira'?'#a1c77d':'#89b66d');
  if(zone(x,y)!='grama')continue;
  const px=x*T+7,py=y*T+10;
  if((x*7+y*11)%13==0){
   dot(px,py,2,'#fff2c0');dot(px+4,py+1,2,'#f5d894');dot(px+2,py+3,1.5,'#dcac56');
  }else if((x*3+y*17)%9==0){
   const sway=Math.sin(time*1.3+x+y)*1.5;
   g.strokeStyle='#72a65f';g.lineWidth=1.5;g.beginPath();
   g.moveTo(px,py+7);g.lineTo(px-2+sway,py+2);
   g.moveTo(px,py+7);g.lineTo(px+4+sway,py+3);g.stroke();
  }
 }
}
function drawPond(time){
 box(1,9,5,4,'#649f87');box(1.12,9.12,4.76,3.76,'#559eaa');
 box(1.22,9.22,4.56,3.56,'#70b7bb');
 for(let x=1;x<6;x++)for(let y=9;y<13;y++)if((x+y)%2==0){
  const wave=Math.sin(time*1.5+x+y)*3;
  g.fillStyle='#b8e0d1';g.fillRect(x*T+9+wave,y*T+13,11,2);
 }
 for(const [x,y] of [[53,316],[156,383],[105,397]]){
  ellipse(x,y,9,5,'#5d9d65');ellipse(x-2,y-1,4,2,'#8dc77a');
 }
 dot(53,313,2,'#f4c8a9');dot(156,380,2,'#f4c8a9');
 label('Lago',3.5,11);
}
function drawBuildings(){
 box(1,1,3,2,'#d7ad79');box(1.12,1.45,2.76,1.45,'#f0d09a');
 box(1,1,3,.48,'#a85e47');box(1.1,1.08,2.8,.12,'#c8795c');
 box(2.15,1.7,.7,1.2,'#966647');dot(2.7*T,2.35*T,1.5,'#efd184');
 box(1.3,1.65,.45,.45,'#83bdbe');box(3.25,1.65,.45,.45,'#83bdbe');
 label('Casa: dormir',2.5,2.25);
 box(15,1,3,2,'#d8c591');box(15.12,1.35,2.76,1.55,'#f2dfb6');
 box(15,1,3,.4,'#698ba0');
 for(let x=15.1;x<17.9;x+=.4)box(x,1.4,.2,.3,'#e28d75');
 box(15.3,1.7,2.4,.32,'#92bbc0');label('Sementes',16.5,2.25);
 box(16,7,2,2,'#916438');box(16.08,7.1,1.84,.3,'#d1a26a');
 box(16.18,7.55,1.64,1.25,'#b48650');label('Vender',17,8.2);
 box(18,11,2,2,s.won?'#c59659':'#70614d');
 for(let y=11;y<13;y+=.4)box(18,y,2,.07,s.won?'#956c42':'#554b3c');
 label('Ponte',19,12);
}
function drawWild(time){
 if(s.area=='clareira')drawPond(time);
 const trees=s.area=='bosque'
  ?[[1,2],[5,1],[8,3],[13,2],[18,1],[1,8],[6,9],[12,10],[18,9],[4,12],[16,12]]
  :[[1,2],[5,2],[18,2],[8,7],[12,8],[18,12]];
 for(const [x,y] of trees){
  const px=x*T+16,py=y*T+16;
  ellipse(px,py+10,13,5,'#739b60');
  g.fillStyle='#98704b';g.fillRect(px-3,py+2,6,9);
  dot(px,py,12,s.area=='bosque'?'#557f4c':'#719f5b');
  dot(px-4,py-4,7,s.area=='bosque'?'#6c9859':'#8cb66d');
 }
 for(const d of DESCOBERTAS.filter(item=>item.area==s.area)){
  const px=d.x*T+16,py=d.y*T+16,found=s.descobertas.includes(d.id);
  ellipse(px,py+9,13,5,'#729260');
  dot(px,py,10,d.cor);dot(px-3,py-3,4,'#e1d7ad');
  if(!found){
   g.strokeStyle='#fff3b0';g.lineWidth=2;g.strokeRect(px-14,py-14,28,28);
   dot(px+10,py-10,2,'#fff7cb');
  }
  label(d.nome,d.x+.5,d.y-.12);
 }
}
function drawTrails(){
 for(const t of AREAS[s.area].trilhas){
  box(t.x,t.y,2,1,'#b49a68');
  box(t.x+.08,t.y+.1,1.84,.8,'#d7c08a');
  label(t.texto,t.x+1,t.y+.5);
 }
}
function drawPlots(time){
 box(7,5,8,5,'#c5a877');
 for(let y=5;y<10;y++)for(let x=7;x<15;x++){
  g.strokeStyle='#ad8f60';g.lineWidth=1;g.strokeRect(x*T+1,y*T+1,T-2,T-2);
 }
 for(const[k,p]of Object.entries(s.plots)){
  const[x,y]=k.split(',').map(Number),px=x*T,py=y*T;
  g.fillStyle=p.water?'#594a3a':'#91704b';g.fillRect(px+2,py+2,T-4,T-4);
  g.fillStyle=p.water?'#6d5943':'#a38258';g.fillRect(px+5,py+24,22,2);
  if(p.water){dot(px+7,py+7,2,'#a8d7ce');dot(px+23,py+9,1.5,'#a8d7ce')}
  if(p.crop==null)continue;
  const c=CROPS[p.crop],r=Math.min(1,p.age/c.days),sway=Math.sin(time*1.5+x+y)*1.2;
  g.strokeStyle='#558849';g.lineWidth=2;g.beginPath();g.moveTo(px+16,py+25);g.lineTo(px+16+sway,py+16);g.stroke();
  ellipse(px+12+sway,py+19,4+r*2,3+r*2,'#68a650');
  ellipse(px+19+sway,py+18,4+r*2,3+r*2,'#4e9145');
  if(r==1){
   dot(px+16+sway,py+13,6,c.c);dot(px+14+sway,py+11,1.5,'#fff0ae');
   const sparkle=1.5+Math.sin(time*2+x+y)*.5;
   g.fillStyle='#fff7c3';g.fillRect(px+25,py+4-sparkle,1,2*sparkle+1);g.fillRect(px+25-sparkle,py+4,2*sparkle+1,1);
  }
 }
}
function drawFrog(time,moving){
 const px=s.x*T+16,baseY=s.y*T+16;
 const bounce=!reducedMotion.matches&&moving?Math.round(Math.abs(Math.sin(time*10)))*4:0;
 const py=baseY-bounce,skin=s.wet>25?'#a1d948':'#b5a94a';
 if(tongue){g.strokeStyle='#e86a8a';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(px,py);g.lineTo(tongue.x,tongue.y);g.stroke();g.lineCap='butt'}
 ellipse(px,baseY+12,13,4,'#62874d');
 const blink=!reducedMotion.matches&&time%5<.12;
 const sprite=['.GG..GG.','GWWGGWWG','GWKGGKWG','GGGGGGGG','GGGLLGGG','.GGLLGG.','.GGGGGG.','GG....GG'];
 const colors={G:skin,W:blink?skin:'#fff',K:'#27342a',L:s.wet>25?'#c4e886':'#d7c875'};
 const left=Math.round((px-16)/pixelSize)*pixelSize,top=Math.round((py-16)/pixelSize)*pixelSize;
 for(let row=0;row<sprite.length;row++)for(let col=0;col<sprite[row].length;col++){
  const color=colors[sprite[row][col]];
  if(color){g.fillStyle=color;g.fillRect(left+col*pixelSize,top+row*pixelSize,pixelSize,pixelSize)}
 }
}
function draw(t,moving){
 const time=reducedMotion.matches?0:t/1000;
 labels.length=0;
 drawGround(time);
 if(s.area=='fazenda'){drawPond(time);drawBuildings();drawPlots(time)}
 else drawWild(time);
 drawTrails();
 const x=Math.round(s.x),y=Math.round(s.y);
 g.strokeStyle='rgba(255,249,201,.65)';g.lineWidth=1.5;g.strokeRect(x*T+3,y*T+3,T-6,T-6);
 if(target){
  g.strokeStyle='#fff9c9';g.lineWidth=2;
  const inset=3+(reducedMotion.matches?0:(1+Math.sin(time*5)));
  g.strokeRect(target.x*T+inset,target.y*T+inset,T-2*inset,T-2*inset);
 }
 for(const f of flies){
  const wing=reducedMotion.matches?3:2+Math.abs(Math.sin(time*18))*2;
  ellipse(f.x-4,f.y-3,3,wing,'#ecf8e8');ellipse(f.x+4,f.y-3,3,wing,'#ecf8e8');dot(f.x,f.y,4,'#28342c');
 }
 drawFrog(time,moving);
 screen.drawImage(pixels,0,0,canvas.width,canvas.height);
 drawLabels();
}

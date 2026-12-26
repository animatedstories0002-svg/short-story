/* Reusable original props and locations for animated mysteries. Requires story-toolkit.js. */
function phone(c,x,y,s=1,t=0,{mode='ring',caller='MUM',time='12:00 AM',date='',pulse=true}={}){
  c.save();c.translate(x,y);if(pulse&&mode==='ring')c.rotate(Math.sin(t*19)*.022);c.scale(s,s);
  rect(c,-81,-139,162,278,'#202234','#111322',5,19);rect(c,-72,-129,144,258,'#101e31','#465367',2,15);
  c.fillStyle=grad(c,-70,-127,70,130,[[0,'#294461'],[1,'#13243d']]);c.beginPath();c.roundRect(-68,-125,136,249,13);c.fill();
  rect(c,-24,-122,48,5,'#141b2a',null,0,5);ell(c,31,-119,2.4,2.4,'#8fa9bf');
  text(c,time,0,-92,12,'#cfdbef',700);ell(c,0,-51,23,23,'#5c7791');
  ell(c,0,-58,9,9,'#f0d5b2');ell(c,0,-39,16,9,'#c7b0a1');
  text(c,caller,0,-10,21,'#fbf6eb',800);
  if(date)text(c,date,0,19,12,'#f8cd86',700);else text(c,mode==='ring'?'INCOMING CALL':mode==='active'?'CONNECTED':'NO CALLS',0,18,11,'#c9dbec',700);
  if(mode==='ring'||mode==='active'){let a=mode==='ring'?.6+.4*Math.sin(t*5)**2:1;if(mode==='ring'){c.save();c.globalAlpha=a;ell(c,-35,72,19,19,'#33a578');c.restore();ell(c,35,72,19,19,'#cb5560');for(let v of [-1,1]){c.save();c.translate(v*35,72);c.rotate(v===-1?-.3:1.57);line(c,[[-10,-5],[-4,4],[7,7],[10,1]],'#fff',4);c.restore()}}else{ell(c,0,72,20,20,'#c95264');line(c,[[-10,72],[-4,65],[5,65],[10,72]],'#fff',4);}}else{line(c,[[-25,73],[25,73]],'#7792a8',2);}
  rect(c,-25,114,50,4,'#8698aa',null,0,4);
  c.restore();
}
function dialClock(c,x,y,s=1,shown='12:00'){c.save();c.translate(x,y);c.scale(s,s);rect(c,-84,-38,168,76,'#232638','#12182a',3,11);rect(c,-74,-28,148,56,'#0c1729',null,0,6);text(c,shown,0,0,39,'#e8a3a0',800);c.restore()}
function bed(c,x,y,w=280){poly(c,[[x-w/2,y],[x+w/2,y],[x+w/2+55,y+105],[x-w/2-55,y+105]],'#7b93ad','#363448',3);rect(c,x-w/2-55,y+105,w+110,47,'#4d6886','#343449',3,3);rect(c,x-w/2,y-61,w,63,'#5e5066','#302d40',3,8);for(let xx of [-.24,.24]){poly(c,[[x+w*xx-50,y+10],[x+w*xx+50,y+10],[x+w*xx+64,y+42],[x+w*xx-61,y+42]],'#d1c3bd','#796f79',2)}}
function apartment(c,t=0,{night=true,nostalgia=false}={}){
  const walls=nostalgia?'#d6a990':night?'#405270':'#bfc4c0';
  c.fillStyle=grad(c,0,0,0,670,[[0,night?'#28344f':'#aab2b2'],[1,walls]]);c.fillRect(0,0,W,H);
  poly(c,[[0,0],[68,99],[68,535],[0,655]],night?'#252c46':'#8c9a9d');
  poly(c,[[540,0],[472,99],[472,535],[540,655]],night?'#202b43':'#929d99');
  poly(c,[[0,655],[68,535],[472,535],[540,655],[540,960],[0,960]],grad(c,0,535,0,960,[[0,night?'#48536d':'#a89e92'],[1,night?'#242a3d':'#6c6b6d']]));
  for(let j=-5;j<14;j++)line(c,[[270+(j*68-270)*.15,535],[j*68,960]],night?'#555d74':'#8b8982',1);
  for(let k=0;k<8;k++){let yy=535+Math.pow(k/7,1.7)*425;line(c,[[0,yy],[540,yy]],night?'#555d74':'#8b8982',1);}
  rect(c,104,130,195,224,'#aeb4b8','#4d5165',7,3);
  c.fillStyle=grad(c,0,138,0,345,[[0,night?'#142940':'#77aac2'],[1,night?'#4e6280':'#d9c2a7']]);c.fillRect(111,137,181,210);
  if(night){ell(c,153,190,24,24,'#f4e4bc');for(let j=0;j<13;j++){let xx=116+(j*31)%168,yy=144+(j*41)%170;ell(c,xx,yy,1.3,1.3,'#e6d7ca');}}else{ell(c,158,190,26,26,'#ffe1a0');}
  line(c,[[201,138],[201,347]],'#ddd8c9',5);line(c,[[110,242],[292,242]],'#ddd8c9',5);
  rect(c,355,141,81,105,'#af9786','#535267',4,3);rect(c,363,149,65,89,'#e0d5c6',null,0,2);
  ell(c,395,180,13,13,'#fff2dc','#5f5160',2);line(c,[[395,193],[395,218],[379,230]],'#876a72',7);line(c,[[395,218],[412,230]],'#876a72',7);
  rect(c,349,399,104,143,'#595165','#292b40',3,4);rect(c,337,391,128,15,'#8c7983','#38364d',3,4);
  for(let yy of [424,476]){rect(c,359,yy,84,37,'#6d6473','#333347',2,4);ell(c,401,yy+18,4,4,'#d9bca1')}
  let lamp=night?'#f5c888':'#ffe0a9';glow(c,397,346,91,night?'rgba(255,183,104,.25)':'rgba(255,218,148,.14)');line(c,[[398,338],[398,390]],'#9e7a66',5);poly(c,[[375,304],[421,304],[435,344],[360,344]],lamp,'#6a5668',3);
}
function teddy(c,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);for(let v of [-1,1])ell(c,v*23,-45,14,14,'#b58564','#684b49',2);ell(c,0,-32,32,30,'#b58564','#684b49',2);ell(c,0,-26,16,12,'#e2ba86');ell(c,0,-29,6,4,'#684b49');for(let v of [-1,1])ell(c,v*11,-37,3,4,'#342b36');ell(c,0,9,25,31,'#b58564','#684b49',2);for(let v of [-1,1]){ell(c,v*26,6,11,20,'#b58564','#684b49',2);ell(c,v*18,34,14,12,'#b58564','#684b49',2);}poly(c,[[-17,-5],[0,4],[17,-5],[17,11],[0,6],[-17,11]],'#ac5666','#794b5d',1.5);c.restore();}
function car(c,x,y,s=1,t=0,{color='#547b96',flip=1}={}){c.save();c.translate(x,y);c.scale(s*flip,s);ell(c,0,8,103,15,'rgba(32,40,50,.25)');poly(c,[[-105,-18],[-92,-49],[-52,-59],[-24,-90],[38,-90],[75,-55],[104,-45],[110,-14]],color,'#252d3b',4);poly(c,[[-44,-60],[-16,-83],[17,-83],[17,-59]],'#c9dbe2','#334352',3);poly(c,[[23,-83],[36,-82],[63,-60],[23,-60]],'#b8ccd6','#334352',3);rect(c,-107,-33,214,26,color,'#252d3b',3,9);for(let z of [-64,65]){ell(c,z,-5,24,24,'#272c39','#171c29',3);ell(c,z,-5,12,12,'#91a0b0');for(let k=0;k<4;k++){let a=k*TAU/4+t*4;line(c,[[z,-5],[z+Math.sin(a)*10,-5+Math.cos(a)*10]],'#526677',2)}}rect(c,91,-43,15,12,'#f9e8a8',null,0,3);rect(c,-105,-43,12,11,'#da6c6b',null,0,3);c.restore();}
function bridgeScene(c,t=0,{broken=0,storm=false}={}){
 c.fillStyle=grad(c,0,0,0,650,[[0,storm?'#46556d':'#87b9ce'],[.7,storm?'#7c8290':'#d6d6bb'],[1,'#b7bbad']]);c.fillRect(0,0,W,H);
 for(let j=0;j<5;j++){let x=j*136-85;poly(c,[[x,422],[x+77,240+(j%2)*65],[x+158,422]],'#6c8991');}
 c.fillStyle=grad(c,0,451,0,960,[[0,'#6d9bb2'],[1,'#355770']]);c.fillRect(0,451,W,509);
 for(let j=0;j<36;j++){let yy=468+(j*31)%445,xx=(j*83+t*12)%620-40;line(c,[[xx,yy],[xx+25+(j%5)*11,yy]],'rgba(204,232,235,.28)',2);}
 for(let x of [80,460]){poly(c,[[x-27,452],[x+27,452],[x+46,680],[x-45,680]],'#9ea7a9','#6b777d',2);}
 const leftEnd=broken?230:270,rightStart=broken?310:270;
 poly(c,[[0,422],[leftEnd,422],[leftEnd-(broken?12:0),467],[0,467]],'#626b7e','#495565',3);
 poly(c,[[rightStart,422],[540,422],[540,467],[rightStart+(broken?12:0),467]],'#626b7e','#495565',3);
 for(const [x1,x2] of [[0,leftEnd],[rightStart,540]]){line(c,[[x1,404],[x2,404]],'#dce0db',6);for(let x=x1+12;x<x2;x+=52)line(c,[[x,403],[x,424]],'#c2c9cc',4);line(c,[[x1,441],[x2,441]],'#e3d497',2);}
 if(broken){for(let i=0;i<8;i++){let a=i*2.4,xx=270+Math.sin(a)*32,yy=477+((t*28+i*23)%135);poly(c,[[xx-9,yy-5],[xx+8,yy-8],[xx+12,yy+8],[xx-4,yy+13]],'#7e8b92','#48596b',1);}for(let k=0;k<4;k++)ell(c,270,614+k*8,25+k*12,6+k*2,'rgba(215,239,234,.19)');}
 poly(c,[[0,689],[127,638],[540,690],[540,960],[0,960]],'#827b79');for(let j=0;j<8;j++)line(c,[[j*90,711],[j*90+60,751]],'#d9ceab',3);
}
function television(c,x,y,w=340,h=230){rect(c,x-w/2-12,y-h/2-12,w+24,h+24,'#292f40','#171927',4,12);rect(c,x-w/2,y-h/2,w,h,'#456a81','#202838',2,8);rect(c,x-9,y+h/2+12,18,30,'#303645',null,0,2);rect(c,x-65,y+h/2+40,130,10,'#303645',null,0,4);}

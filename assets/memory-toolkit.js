/* Original reusable memory props, enchanting shop, and hospital scenes.
   Uses story-toolkit.js drawing primitives. */
function cashStack(c,x,y,s=1,count=5,t=0){
 c.save();c.translate(x,y);c.scale(s,s);
 for(let k=0;k<count;k++){let yy=-k*5,xx=Math.sin(k*2)*3;poly(c,[[xx-49,yy],[xx+47,yy],[xx+57,yy+18],[xx-40,yy+18]],'#6d9a80','#2f554e',1.5);rect(c,xx-40,yy+18,97,5,'#456e65','#2f554e',1);}
 let yy=-(count-1)*5;poly(c,[[-49,yy],[47,yy],[57,yy+18],[-40,yy+18]],'#a8c4a1','#457563',2);ell(c,4,yy+10,15,7,'#497d68');text(c,'$',4,yy+10,13,'#e0dbb2',800);line(c,[[-39,yy+4],[-12,yy+4]],'#658f77',1);line(c,[[17,yy+14],[47,yy+14]],'#658f77',1);c.restore();
}
function memoryOrb(c,x,y,r,t=0,{draw=null,color='#e9c79b',opacity=1,empty=false}={}){
 c.save();c.globalAlpha=opacity;glow(c,x,y,r*1.65,'rgba(251,200,128,.19)');
 let g=c.createRadialGradient(x-r*.3,y-r*.45,r*.1,x,y,r);g.addColorStop(0,'#fff3d4');g.addColorStop(.58,color);g.addColorStop(1,'#6a638b');ell(c,x,y,r,r,g,'#e7d6b5',2.5);c.save();c.beginPath();c.arc(x,y,r-5,0,TAU);c.clip();if(draw){c.translate(x,y);c.scale(r/115,r/115);draw(c,t);}else if(!empty){for(let j=0;j<19;j++){let a=j*2.39+t*.3,rr=(j*23)%r;ell(c,x+Math.sin(a)*rr,y+Math.cos(a)*rr,2+(j%3),2+(j%3),'rgba(255,240,199,.68)')}}else{ell(c,x,y,r*.68,r*.68,'rgba(69,61,98,.33)');}c.restore();c.beginPath();c.arc(x,y,r*.88,3.63,4.65);c.strokeStyle='rgba(255,255,235,.77)';c.lineWidth=4;c.stroke();ell(c,x-r*.55,y-r*.6,r*.1,r*.055,'rgba(255,255,240,.75)');c.restore();
}
function memoryShop(c,t=0){
 c.fillStyle=grad(c,0,0,0,H,[[0,'#36324d'],[.55,'#74617d'],[1,'#302e43']]);c.fillRect(0,0,W,H);
 poly(c,[[0,0],[85,106],[85,528],[0,650]],'#282740');poly(c,[[540,0],[455,106],[455,528],[540,650]],'#29293f');
 poly(c,[[0,650],[85,528],[455,528],[540,650],[540,960],[0,960]],grad(c,0,528,0,960,[[0,'#5e596e'],[1,'#28293e']]));
 for(let x=-600;x<1150;x+=98)line(c,[[270+(x-270)*.15,528],[x,960]],'#666176',1);
 for(let k=0;k<9;k++){let yy=528+Math.pow(k/8,1.8)*432;line(c,[[0,yy],[540,yy]],'#666176',1)}
 rect(c,113,133,313,385,'#4d405b','#2f2c42',5,8);
 for(let i=0;i<3;i++){let y=230+i*117;rect(c,126,y+48,288,15,'#9b7a7e','#3d334b',3,3);
 for(let j=0;j<4;j++){let xx=160+j*72;glow(c,xx,y+12,43,'rgba(251,204,151,.10)');memoryOrb(c,xx,y+17,26,t+j+i,{color:['#b1b8c2','#e3bca1','#b5b9a3','#d3acc3'][j],empty:(j+i)%5===1});rect(c,xx-15,y+40,30,7,'#b78d7e','#5d4559',1,2);}}
 text(c,'MEMORY EXCHANGE',270,181,16,'#e9d1b8',800);
}
function hospital(c,t=0,{night=false}={}){
 c.fillStyle=grad(c,0,0,0,700,[[0,night?'#36506b':'#b8ced0'],[1,night?'#536f83':'#e0e8d7']]);c.fillRect(0,0,W,H);
 poly(c,[[0,0],[82,119],[82,530],[0,647]],night?'#2b465e':'#92adb4');poly(c,[[540,0],[458,119],[458,530],[540,647]],night?'#2a455f':'#a1b9bd');
 poly(c,[[0,647],[82,530],[458,530],[540,647],[540,960],[0,960]],grad(c,0,530,0,960,[[0,night?'#5d7384':'#abbabd'],[1,night?'#293c55':'#738e95']]));
 for(let j=-6;j<14;j++)line(c,[[270+(j*76-270)*.16,530],[j*76,960]],night?'#617789':'#a7b8b9',1);for(let k=0;k<9;k++){let y=530+Math.pow(k/8,1.8)*430;line(c,[[0,y],[540,y]],night?'#617789':'#a7b8b9',1);}
 rect(c,109,150,173,177,'#e0e6de','#6d8994',5,3);rect(c,116,157,159,163,night?'#2a4564':'#b2d2db');line(c,[[195,157],[195,320]],'#e1e6db',4);line(c,[[116,239],[275,239]],'#e1e6db',4);if(night)ell(c,154,194,21,21,'#f6e3b9');else ell(c,154,194,22,22,'#f7e6ae');
 rect(c,320,174,88,83,'#e1e9e2','#829f9f',3,4);rect(c,355,187,18,56,'#729b9d',null,0,2);rect(c,336,206,56,18,'#729b9d',null,0,2);
 line(c,[[85,403],[454,403]],night?'#7992a1':'#a9bbbc',8);
}
function patientBed(c,x,y,s=1,{awake=true,t=0,hair='#685069',ribbon='#e6bf81',blanket='#adced0'}={}){
 c.save();c.translate(x,y);c.scale(s,s);ell(c,0,50,128,17,'rgba(39,56,68,.20)');
 for(let a of [-100,100]){line(c,[[a,15],[a,54]],'#527181',6);ell(c,a,58,7,7,'#435a6c')}
 rect(c,-125,-35,250,72,'#e1e7dd','#6c919b',3,8);
 poly(c,[[-119,-36],[-74,-91],[104,-91],[124,-36]],'#f4f1de','#88a7ab',2);
 ell(c,-72,-61,32,23,'#d0d9d5');ell(c,-77,-68,23,23,'#fff6e5','#362b3d',2.8);poly(c,[[-99,-69],[-91,-86],[-74,-92],[-57,-84],[-52,-69],[-68,-81],[-86,-76]],hair,'#362b3d',2);
 poly(c,[[-49,-82],[-37,-93],[-35,-77],[-48,-72],[-60,-77],[-60,-92]],ribbon,'#5c4c67',1.5);
 for(let a of [-7,7]){if(awake&&t%4.6<4.4)ell(c,-77+a,-67,2.4,3.6,'#2a2636');else line(c,[[-77+a-3,-66],[-77+a+3,-66]],'#2a2636',1.6);}
 if(awake){c.beginPath();c.arc(-77,-61,6,0,Math.PI);c.strokeStyle='#2a2636';c.lineWidth=2;c.stroke();}
 else line(c,[[-81,-58],[-73,-58]],'#2a2636',1.5);
 poly(c,[[-49,-73],[104,-88],[122,-37],[-61,-37]],blanket,'#72939e',2.5);for(let k=0;k<4;k++)line(c,[[-31+k*37,-66],[k*37-40,-41]],'#9cbabe',1.4);
 line(c,[[-128,-3],[-128,31],[128,31],[128,-14]],'#7e9aa3',6);for(let k=-104;k<=104;k+=52)line(c,[[k,0],[k,30]],'#7e9aa3',4);
 c.restore();
}
function monitor(c,x,y,s=1,t=0){c.save();c.translate(x,y);c.scale(s,s);rect(c,-45,-30,90,60,'#e0ded3','#526d78',3,5);rect(c,-36,-22,72,39,'#253c4f',null,0,3);let q=t%1.3;line(c,[[-33,0],[-19,0],[-14,-7],[-9,12],[-4,-14],[2,0],[15,0],[21,-4],[34,-4]],'#85d6ad',2);ell(c,32,24,2.8,2.8,'#78c799');line(c,[[0,30],[0,70]],'#718791',4);line(c,[[-24,70],[24,70]],'#718791',4);c.restore();}

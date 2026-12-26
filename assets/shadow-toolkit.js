/* Original reusable village and shadow effects. Uses story-toolkit.js primitives. */
function duskVillage(c,t=0,{night=0,plaza=false,lightX=90}={}){
  const n=clamp(night);
  c.fillStyle=grad(c,0,0,0,630,[[0,n>.7?'#10182e':'#547a99'],[.55,n>.7?'#323853':'#b78f98'],[1,n>.7?'#64536b':'#e7b38a']]);c.fillRect(0,0,W,H);
  let sunY=99+70*n;glow(c,lightX,sunY,120,n>.7?'rgba(143,188,255,.16)':'rgba(255,227,168,.28)');ell(c,lightX,sunY,32,32,n>.7?'#c0d9e9':'#ffdaa0');
  for(let j=0;j<5;j++){let x=j*145-100;poly(c,[[x,370],[x+74,212+(j%2)*45],[x+145,370]],n>.7?'#24283e':'#627087')}
  for(let j=0;j<9;j++){let x=j*68-20,y=390+(j*19)%35;rect(c,x,y,60,135,n>.7?'#343649':'#77808a');poly(c,[[x-5,y],[x+30,y-39],[x+66,y]],n>.7?'#27273d':'#5b6274');}
  poly(c,[[0,630],[180,455],[360,455],[540,630],[540,960],[0,960]],grad(c,0,455,0,960,[[0,n>.7?'#57526a':'#ad9686'],[1,n>.7?'#302e45':'#806d70']]));
  for(let j=-5;j<15;j++)line(c,[[270+(j*64-270)*.15,455],[j*64,960]],n>.7?'#69647a':'#a48c80',1.2);
  for(let k=1;k<9;k++){let y=455+Math.pow(k/8,1.8)*505;line(c,[[0,y],[540,y]],n>.7?'#69647a':'#a48c80',1.2)}
  for(const [x,y,w,h,flip] of [[-22,286,170,260,1],[392,285,170,265,-1]]){
   let face=n>.7?'#423b55':'#a17b79',side=n>.7?'#302d43':'#7c676d';rect(c,x,y,w,h,face,'#4a4153',2);
   poly(c,[[x+(flip===1?w:0),y],[x+(flip===1?w+49:-49),y+45],[x+(flip===1?w+49:-49),y+h-15],[x+(flip===1?w:0),y+h]],side);
   poly(c,[[x-15,y],[x+w/2,y-80],[x+w+15,y]],n>.7?'#282d47':'#704e65','#3c384f',3);
   for(let a=0;a<2;a++)for(let b=0;b<2;b++){let xx=x+27+a*77,yy=y+29+b*74;rect(c,xx,yy,35,43,n>.7?'#dfbb79':'#d6caa9','#4b414e',3,2);line(c,[[xx+17,yy],[xx+17,yy+43]],'#60525b',2);line(c,[[xx,yy+20],[xx+35,yy+20]],'#60525b',2)}
   rect(c,x+61,y+h-74,48,74,n>.7?'#242b43':'#523e50','#493a4c',3,4);ell(c,x+98,y+h-32,3,3,'#d2a967');
  }
  if(plaza){ell(c,270,580,78,21,n>.7?'#312e47':'#8a7779','#493b51',3);rect(c,255,459,30,120,n>.7?'#4d506e':'#8a8b96','#433e52',3);ell(c,270,452,63,13,n>.7?'#7c87a1':'#c7c0bb','#493b51',3);ell(c,270,449,55,7,n>.7?'#335876':'#94c8cb');line(c,[[270,451],[270,403]],'#aebacc',3);ell(c,270,403,5,5,'#dde9ef');}
}
function shadowShape(c,t=0,{color='#1c2033',eyes=false,reach=0,smile=false}={}){
 const sway=Math.sin(t*2)*4;
 ell(c,sway,-175,37,39,color);
 poly(c,[[-23,-145],[23,-145],[32,-72],[-32,-72]],color);
 for(let j of [-1,1]){line(c,[[j*11,-76],[j*16,-36],[j*21,-3]],color,14);ell(c,j*23,-2,15,6,color);let k=reach?j*72:j*43;line(c,[[j*24,-136],[j*42,-111-reach*23],[k,-93-reach*51]],color,13);ell(c,k,-93-reach*51,8,8,color)}
 if(eyes){for(let j of [-1,1])ell(c,sway+j*13,-178,5.5,3.2,'#fff2aa');if(smile){c.beginPath();c.arc(sway,-169,13,0,Math.PI);c.strokeStyle='#fff2aa';c.lineWidth=2.5;c.stroke();}}
}
function castShadow(c,x,y,s=1,t=0,{direction=1,length=1,reach=0,eyes=false,smile=false,opacity=.67}={}){
 c.save();c.translate(x,y);c.globalAlpha=opacity;c.transform(s,0,-direction*length*s*.62,-s*.41,0,0);shadowShape(c,t,{eyes,reach,smile});c.restore();
}
function risingShadow(c,x,y,s=1,t=0,{rise=1,reach=1,eyes=true,smile=true,opacity=1}={}){
 c.save();c.globalAlpha=opacity;c.translate(x,y);c.scale(s,s*Math.max(.05,rise));shadowShape(c,t,{color:'#131527',eyes,reach,smile});c.restore();
}
function shadowMist(c,x,y,t=0,intensity=1){
 for(let j=0;j<20;j++){let a=j*2.4+t*.13,r=15+(j*37+t*30)%83;let px=x+Math.cos(a)*r,py=y+Math.sin(a)*r*.5;ell(c,px,py,4+((j%5)*1.7),2+((j%3)*1.7),'rgba(22,24,40,'+(.12+intensity*.11)+')')}
}
function villageDoor(c,x,y,w=150,h=245,{opening=0,night=0}={}){rect(c,x-w/2-12,y-h-13,w+24,h+13,'#493a4d','#302d41',4,5);rect(c,x-w/2,y-h,w,h,'#10172b','#22283c',3,5);let dw=w*(1-opening*.85);poly(c,[[x-w/2,y-h],[x-w/2+dw,y-h+opening*22],[x-w/2+dw,y-opening*14],[x-w/2,y]],night?'#493d57':'#806176','#312c3e',3);for(let k=1;k<4;k++)line(c,[[x-w/2+dw*k/4,y-h+5],[x-w/2+dw*k/4,y-6]],'#574555',2);ell(c,x-w/2+dw*.86,y-h*.5,5,5,'#dfb979')}

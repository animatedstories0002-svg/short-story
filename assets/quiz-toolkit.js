/* Reusable canvas quiz helpers for rapid-fire 10-round Shorts.
 * Coordinates are in the caller's logical canvas units; no dependencies.
 * For a 2.5s guess / 1s reveal cycle use quizRoundState(t, 10).
 */
(function(root){
  function quizRoundState(seconds, count=10, guessSeconds=2.5, revealSeconds=1) {
    const cycle=guessSeconds+revealSeconds;
    const i=Math.max(0,Math.min(count-1,Math.floor(seconds/cycle)));
    const elapsed=Math.max(0,seconds-i*cycle);
    return {index:i, elapsed, revealed:elapsed>=guessSeconds,
      final:i===count-1, remaining:Math.max(0,1-elapsed/guessSeconds)};
  }
  function quizTileLayout(count,center,maxWidth=834,maxTile=121,gap=8){
    if (!Number.isInteger(count)||count<1) throw new RangeError('count must be positive');
    const width=Math.min(maxTile,(maxWidth-(count-1)*gap)/count);
    if(width<=0) throw new RangeError('not enough room for tiles');
    const total=count*width+(count-1)*gap;
    return Array.from({length:count},(_,i)=>({x:center-total/2+i*(width+gap),width}));
  }
  function quizTimerBar(c,x,y,w,h,remaining,{track='#10242e',edge='#6a9eaa',fill='#8df2d1',warning='#df584e'}={}){
    const p=Math.max(0,Math.min(1,remaining));
    c.save();c.beginPath();c.roundRect(x,y,w,h,h/2);c.fillStyle=track;c.fill();c.strokeStyle=edge;c.lineWidth=3;c.stroke();
    if(p>0){const innerW=(w-12)*p,innerH=h-12;c.beginPath();c.roundRect(x+6,y+6,innerW,innerH,Math.min(innerW/2,innerH/2));c.fillStyle=p<.23?warning:fill;c.fill();}
    c.restore();
  }
  const api={quizRoundState,quizTileLayout,quizTimerBar};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else Object.assign(root,api);
})(typeof globalThis!=='undefined'?globalThis:this);

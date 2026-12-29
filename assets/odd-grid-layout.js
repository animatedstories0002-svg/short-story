/* Reusable odd-character grid data/layout. Used for rapid-fire visual puzzles.
 * Returns cell centers and glyphs, with odd index tracked separately for reveal.
 * Coordinates in caller's logical canvas units; no dependencies.
 */
(function(root){
  function oddGridLayout({base,odd,columns,rows,oddIndex,x=0,y=0,width=810,height=625,maxRowHeight=172}){
    if(base===odd || !Number.isInteger(columns)||columns<1 || !Number.isInteger(rows)||rows<1 || !Number.isInteger(oddIndex)||oddIndex<0||oddIndex>=columns*rows)
      throw new RangeError('invalid odd grid parameters');
    const dx=width/columns,dy=Math.min(maxRowHeight,height/rows),startY=y+(height-dy*rows)/2;
    return Array.from({length:columns*rows},(_,i)=>({index:i,row:Math.floor(i/columns),column:i%columns,
      x:x+(i%columns+.5)*dx,y:startY+(Math.floor(i/columns)+.5)*dy,
      glyph:i===oddIndex?odd:base,isOdd:i===oddIndex,size:Math.min(102,dx*.78,dy*.76),revealRadius:Math.min(dx,dy)*.47}));
  }
  if(typeof module!=='undefined'&&module.exports)module.exports={oddGridLayout}; else root.oddGridLayout=oddGridLayout;
})(typeof globalThis!=='undefined'?globalThis:this);

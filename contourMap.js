const period=960;
const wave=2*Math.PI/period;
const step=16;
const interval=.69;

function elevation(x,y,phase){
 const a=x*wave,b=y*.009;
 return Math.sin(2*a+.78*Math.sin(b*1.6+phase))
  +.74*Math.cos(b*1.7+.94*Math.sin(3*a-phase))
  +.43*Math.sin(4*a+b*1.3)+.21*Math.cos(5*a-b*2.4);
}

export function contourMap(svg){
 const path=svg.querySelector('path'),strip=svg.querySelector('[data-contour-strip]');
 const cols=period/step;
 let height=0,rows=0,values,offset=0,phase=0;
 function renderPaths(){
  for(let y=0;y<=rows;y++){
   const row=y*(cols+1);
   for(let x=0;x<cols;x++)values[row+x]=elevation(x*step,y*step,phase);
   values[row+cols]=values[row];
  }
  const segments=[];
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
   const i=y*(cols+1)+x;
   const v=[values[i],values[i+1],values[i+cols+2],values[i+cols+1]];
   const min=Math.min(...v),max=Math.max(...v);
   for(let level=Math.ceil(min/interval)*interval;level<max;level+=interval){
    const cuts=[];
    for(let edge=0;edge<4;edge++){
     const next=(edge+1)%4;
     if((v[edge]<level)===(v[next]<level))continue;
     const t=(level-v[edge])/(v[next]-v[edge]);
     const u=edge===0?t:edge===1?1:edge===2?1-t:0;
     const w=edge===0?0:edge===1?t:edge===2?1:1-t;
     cuts.push(((x+u)*step).toFixed(2)+' '+((y+w)*step).toFixed(2));
    }
    // Keep saddle cells connected on the same side of the bilinear level set.
    if(cuts.length===4 && (v[0]-level)*(v[2]-level)<(v[1]-level)*(v[3]-level))cuts.push(cuts.shift());
    for(let j=0;j+1<cuts.length;j+=2)segments.push('M'+cuts[j]+'L'+cuts[j+1]);
   }
  }
  path.setAttribute('d',segments.join(''));
 }
 function resize(width,h){
  const next=Math.max(1,Math.ceil(h));
  const count=Math.ceil(width/period)+1;
  if(strip.childElementCount!==count){
   const copies=document.createDocumentFragment();
   for(let i=0;i<count;i++){
    const copy=document.createElementNS(svg.namespaceURI,'use');
    copy.setAttribute('href','#home-contour-path');
    copy.setAttribute('x',i*period);
    copies.appendChild(copy);
   }
   strip.replaceChildren(copies);
  }
  if(next===height)return;
  height=next;rows=Math.ceil(height/step);
  values=new Float64Array((cols+1)*(rows+1));
  renderPaths();
 }
 function draw(dt){
  if(!dt)return;
  offset=(offset+dt*19)%period;
  phase=(phase+dt*.065)%(2*Math.PI);
  strip.style.transform='translateX('+(-offset)+'px)';
  renderPaths();
 }
 function tangent(x,y){
  const u=x+offset;
  return Math.atan2(elevation(u+1,y,phase)-elevation(u-1,y,phase),elevation(u,y-1,phase)-elevation(u,y+1,phase));
 }
 return {resize,draw,tangent};
}

/** @jsx localizedElement */
import {localizedElement} from './locale.js';
import React,{useEffect,useRef} from 'react';

export default function ParticleHero(){
  const canvas=useRef(null);
  useEffect(()=>{
    const el=canvas.current, ctx=el.getContext('2d'), controller=new AbortController();
    let target=0,progress=0,frame=0,visible=false,prev=0,points=[];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const stage=el.parentElement;
    const images=stage.querySelectorAll('img');
    function schedule(){if(visible && !frame)frame=requestAnimationFrame(draw)}
    function setTarget(value){target=value;schedule()}
    function enter(e){if(e.pointerType!=='touch')setTarget(1)}
    function reset(e){if(e.pointerType!=='touch')setTarget(0)}
    function toggle(){setTarget(1-target)}
    function draw(time){
      frame=0;
      const w=el.clientWidth,h=el.clientHeight,dpr=Math.min(devicePixelRatio,2);
      if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){el.width=Math.round(w*dpr);el.height=Math.round(h*dpr)}
      ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
      const dt=Math.min(48,time-prev||16);prev=time;
      progress+=(target-progress)*(reduced.matches?1:1-Math.exp(-dt/165));
      if(Math.abs(target-progress)<.003)progress=target;
      const t=progress,size=Math.min(h*.88,w*.95),wave=Math.sin(t*Math.PI),dot=Math.max(1.1,size/270);
      images[0].style.opacity=Math.max(0,1-t*4);
      images[1].style.opacity=Math.max(0,t*4-3);
      el.style.opacity=Math.min(1,t*4,(1-t)*4);
      if(t>0 && t<1)for(const p of points){
        const x=w*.5+size*(p.x+(p.u-p.x)*t+p.scatterX*wave);
        const y=h*.5+size*(p.y+(p.v-p.y)*t+p.scatterY*wave);
        ctx.fillStyle=t<.5?p.color:p.endColor;ctx.fillRect(x,y,dot,dot);
      }
      if(progress!==target)schedule();
    }
    function color(view,i){
      const r=view.getUint8(i),g=view.getUint8(i+1),b=view.getUint8(i+2);
      if(r>g*1.35&&r>70)return 'rgb(255,140,65)';
      if(b-r>14&&g>140)return '#94f8ff';
      const v=Math.round(83+Math.min(165,g*.88));return 'rgb('+v+','+(v+4)+','+(v+7)+')';
    }
    const io=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)schedule()});
    io.observe(el);
    fetch('/media/aexs-points.bin',{signal:controller.signal}).then(r=>r.arrayBuffer()).then(buffer=>{
      const view=new DataView(buffer),half=buffer.byteLength/2;
      for(let i=0;i<half;i+=7){
        const get=j=>view.getInt16(j,true)/30000;
        points.push({x:get(i)*.8,y:get(i+2)*.8,u:get(i+half),v:get(i+half+2),color:color(view,i+4),endColor:color(view,i+half+4),scatterX:.06*Math.sin(i*.45),scatterY:.06*Math.cos(i*.79)});
      }
      schedule();
    }).catch(err=>{if(err.name!=='AbortError')el.classList.add('fallback')});
    stage.addEventListener('pointerenter',enter);
    stage.addEventListener('pointerleave',reset);
    stage.addEventListener('click',toggle);
    return ()=>{controller.abort();io.disconnect();cancelAnimationFrame(frame);stage.removeEventListener('pointerenter',enter);stage.removeEventListener('pointerleave',reset);stage.removeEventListener('click',toggle)};
  },[]);
  return <button type="button" className="aexsMorph" aria-label="组装与拆解，悬停预览或点击切换"><img src="/media/aexs-case/assembled.png" alt="AEXS 胸包整体效果"/><img src="/media/aexs-case/exploded-display.png" alt="AEXS 部件拆解"/><canvas ref={canvas} aria-hidden="true"/></button>;
}

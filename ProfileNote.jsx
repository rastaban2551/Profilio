/** @jsx localizedElement */
import {localizedElement} from './locale.js';
import React, {useEffect, useRef} from 'react';

export default function ProfileNote() {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const photo = canvas.parentElement;
    const page = photo.closest('#about');
    const heading = page.querySelector('article .heading');
    const ctx = canvas.getContext('2d');
    let active = false;
    let frame;

    function draw() {
      if (!active || video.readyState < 2) return;
      const p = photo.getBoundingClientRect();
      const h = heading.getBoundingClientRect();
      const stacked = h.top >= p.bottom - 2;
      const labelX = stacked ? Math.max(0,h.left-p.left) : h.left-p.left+4;
      const labelW = Math.min(150, Math.max(96,p.width*.29));
      const labelH = labelW * .39;
      const labelY = h.top-p.top-labelH-8;
      const width = Math.ceil(Math.max(p.width,labelX+labelW+4));
      const top = Math.min(0, Math.floor(labelY));
      const height = Math.ceil(Math.max(p.height,labelY+labelH)-top);
      const ratio = Math.min(window.devicePixelRatio || 1,2);
      if (canvas.width !== Math.round(width*ratio) || canvas.height !== Math.round(height*ratio)) {
        canvas.width=Math.round(width*ratio);
        canvas.height=Math.round(height*ratio);
      }
      canvas.style.width=width+'px';
      canvas.style.height=height+'px';
      canvas.style.top=top+'px';
      ctx.setTransform(ratio,0,0,ratio,0,-top*ratio);
      ctx.clearRect(0,top,width,height);
      // Coordinates in the cropped source, expressed at its reference width.
      const unit=video.videoWidth/(1440*500/2732);
      const tipX=p.width*.47, tipY=p.height*.46;
      const startX=stacked?p.width*.85:labelX-8;
      const startY=stacked?p.height*.16:labelY+labelH*.55;
      ctx.save();
      ctx.translate(tipX,tipY);
      ctx.rotate(Math.atan2(startY-tipY,startX-tipX)-Math.atan2(-133,115));
      const length=Math.hypot(startX-tipX,startY-tipY)/Math.hypot(115,133);
      ctx.scale(length,length);
      ctx.drawImage(video,0,0,150*unit,video.videoHeight,-10,-153,150,video.videoHeight/unit);
      ctx.restore();
      ctx.drawImage(video,150*unit,0,video.videoWidth-150*unit,43*unit,labelX,labelY,labelW,labelH);
    }

    function tick() {
      draw();
      if (active && !video.ended) frame=requestAnimationFrame(tick);
    }
    function enter(id) {
      if ((id==='about')===active) return;
      active=id==='about';
      cancelAnimationFrame(frame);
      canvas.hidden=!active;
      if (active) {
        video.currentTime=0;
        video.play().then(()=>{if(active){cancelAnimationFrame(frame);tick();}}).catch(()=>{});
      } else video.pause();
    }
    const change=e=>enter(e.detail);
    window.addEventListener('section-view',change);
    const observer=new ResizeObserver(draw);
    observer.observe(photo);
    observer.observe(heading);
    video.addEventListener('ended',draw);
    enter(document.documentElement.dataset.section || location.hash.slice(1));
    return ()=>{
      active=false;cancelAnimationFrame(frame);video.pause();
      observer.disconnect();video.removeEventListener('ended',draw);
      window.removeEventListener('section-view',change);
    };
  },[]);
  return <><video ref={videoRef} hidden muted playsInline preload="none" src="/media/profile-writing.webm"/><canvas ref={canvasRef} hidden role="img" aria-label="这是我！箭头指向合影左侧的赵天瑞" style={{position:'absolute',left:0,pointerEvents:'none',maxWidth:'none',zIndex:2}}/></>;
}

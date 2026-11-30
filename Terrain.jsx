/** @jsx localizedElement */
import {localizedElement, translate} from './locale.js';
import {contourMap} from './contourMap.js';
import React,{useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';

const specs=[[1,106],[.67,160],[.42,235]];
const xShape="M8 8L23 23M56 8L41 23M56 56L41 41M8 56L23 41";
const tau=2*Math.PI;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const mix=(a,b,t)=>a+(b-a)*t;

function impact(body,nx,ny,speed){
  body.compression=clamp(.12+speed/2400,.12,.36);
  body.impactAngle=Math.atan2(ny,nx)*180/Math.PI;
}

// An elastic normal impulse leaves tangential velocity unchanged. Mass follows icon area.
function collide(a,b){
  const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy),gap=a.r+b.r-d;
  if(gap<=0)return;
  const nx=d?dx/d:1,ny=d?dy/d:0,ia=1/a.mass,ib=1/b.mass;
  a.x-=nx*gap*ia/(ia+ib);a.y-=ny*gap*ia/(ia+ib);
  b.x+=nx*gap*ib/(ia+ib);b.y+=ny*gap*ib/(ia+ib);
  const approach=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;
  if(approach>=0)return;
  const impulse=-2*approach/(ia+ib);
  a.vx-=impulse*nx*ia;a.vy-=impulse*ny*ia;
  b.vx+=impulse*nx*ib;b.vy+=impulse*ny*ib;
  impact(a,nx,ny,-approach);impact(b,nx,ny,-approach);
  a.coast=b.coast=.48;
}

export default function Terrain(){
  const host=useRef(null),layer=useRef(null);
  const [mount]=useState(()=>document.createElement('div'));
  useEffect(()=>{
    const el=host.current,overlay=layer.current,marks=[...overlay.children];
    const hero=el.parentElement,title=hero.querySelector('.heroTitle'),nav=hero.querySelector('.homeNav');
    mount.className='xMount';
    function attach(){
      const onHero=(document.documentElement.dataset.section||'home')==='home';
      const parent=onHero?hero:document.body;
      if(mount.parentNode!==parent)parent.appendChild(mount);
    }
    attach();
    const map=contourMap(el.querySelector('svg')),pen=document.createElement('canvas').getContext('2d');
    const calm=matchMedia('(prefers-reduced-motion: reduce)');
    const bodies=specs.map(([ratio,speed],i)=>{
      const angle=Math.random()*tau;
      return {ratio,speed,x:NaN,y:0,vx:speed*Math.cos(angle),vy:speed*Math.sin(angle),angle:i*34,spin:20,spinTime:0,coast:0,compression:0,impactAngle:0,kickDelay:0};
    });
    // Separate cycle lengths keep the three pulses from rising and falling together.
    marks.forEach((mark,i)=>{
      const period=3.6+i*1.45+Math.random()*.55;
      mark.style.setProperty('--pulse-period',period+'s');
      mark.style.setProperty('--pulse-offset',-(i/3+Math.random()*.12)*period+'s');
    });
    let bounds,pointer,raf=0,last=0,away=false,trip=null,disposed=false,poses=[];
    const free=b=>({x:b.x,y:b.y,size:b.size,angle:b.angle,opacity:1});
    const getDocks=()=>[document.querySelector('.pageDial'),...document.querySelectorAll('.topSignal svg')].map((node,i)=>{
      const box=node.getBoundingClientRect(),width=i?node.clientWidth*(innerWidth<=700?.54:1):box.width;
      return {x:box.left+box.width/2,y:box.top+box.height/2,size:width,angle:0,opacity:i===2?.48:1};
    });
    function contain(b){
      const {w,h}=bounds,r=b.r;
      b.x=clamp(b.x,r,w-r);b.y=clamp(b.y,r,h-r);

    }
    function layout(){
      const rect=el.getBoundingClientRect(),t=title.getBoundingClientRect(),s=getComputedStyle(title);
      const fontSize=parseFloat(s.fontSize);pen.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;
      const width=Math.max(...['EMOTION.','TIANRUI',translate('概念设计/交互设计')].map(v=>pen.measureText(v).width));
      bounds={w:rect.width,h:rect.height,right:Math.max(t.left+width,...[...nav.children].map(a=>a.getBoundingClientRect().right))-rect.left+12,top:t.top-rect.top-2*fontSize-12};
      map.resize(bounds.w,bounds.h);
      const room=Math.min(bounds.w,bounds.h,Math.max(bounds.top,bounds.w-bounds.right));
      const largest=.5*Math.min(4*clamp(innerWidth*.052,42,94),Math.max(12,(room-24)/1.19));
      bodies.forEach((b,i)=>{
        b.size=largest*b.ratio;b.r=b.size*.595+2;b.mass=b.size*b.size;
        if(!Number.isFinite(b.x)){b.x=bounds.w*[.73,.39,.19][i];b.y=bounds.h*[.35,.22,.32][i]}
        contain(b);
      });
    }
    function steer(b,dt){
      b.compression*=Math.exp(-dt*10);
      b.kickDelay=Math.max(0,b.kickDelay-dt);
      if(pointer && b.kickDelay===0){
        const dx=b.x-pointer.x,dy=b.y-pointer.y,distance=Math.hypot(dx,dy);
        if(distance<b.r+42){
          const heading=distance>.01?Math.atan2(dy,dx):Math.atan2(b.vy,b.vx);
          const nx=Math.cos(heading),ny=Math.sin(heading);
          const launch=Math.min(1350,Math.min(bounds.w,bounds.h)*.85+b.speed*2);
          b.vx=nx*launch;b.vy=ny*launch;
          b.coast=.23;b.kickDelay=.48;
          impact(b,nx,ny,launch);
        }
      }
      const current=Math.atan2(b.vy,b.vx);let dir=current;
      if(b.coast<=0){
        dir=map.tangent(b.x,b.y);
        if(Math.cos(dir-current)<0)dir+=Math.PI;
        if(pointer){
          const dx=b.x-pointer.x,dy=b.y-pointer.y,d=Math.hypot(dx,dy),f=2.5*Math.max(0,1-d/(b.r+110))/Math.max(1,d);
          dir=Math.atan2(Math.sin(dir)+dy*f,Math.cos(dir)+dx*f);
        }
        const delta=Math.atan2(Math.sin(dir-current),Math.cos(dir-current));
        dir=current+delta*(1-Math.exp(-dt*4));
      }
      b.coast-=dt;
      const speed=mix(Math.hypot(b.vx,b.vy),b.speed,b.coast>0?0:1-Math.exp(-dt*3));
      b.vx=speed*Math.cos(dir);b.vy=speed*Math.sin(dir);
      b.x+=b.vx*dt;b.y+=b.vy*dt;
      b.spinTime-=dt;
      if(b.spinTime<=0){b.spin=(Math.random()<.5?-1:1)*(18+50*Math.random());b.spinTime=1+3*Math.random()}
      b.angle+=b.spin*dt;
    }
    function bounce(b){
      const x=b.x,y=b.y;contain(b);
      if(x===b.x&&y===b.y)return;
      const dx=b.x-x,dy=b.y-y,d=Math.hypot(dx,dy),nx=dx/d,ny=dy/d;
      const inward=b.vx*nx+b.vy*ny;
      if(inward<0){impact(b,nx,ny,-inward);b.vx-=2*inward*nx;b.vy-=2*inward*ny}
      const tx=bounds.w/2-b.x,ty=bounds.h/2-b.y,len=Math.hypot(tx,ty)||1;
      b.vx+=.4*b.speed*tx/len;b.vy+=.4*b.speed*ty/len;
      const dot=b.vx*nx+b.vy*ny;
      if(dot<.25*b.speed){b.vx+=(.25*b.speed-dot)*nx;b.vy+=(.25*b.speed-dot)*ny}
      b.coast=.65;
    }
    function paint(data){
      poses=data;
      data.forEach((p,i)=>{
        const m=marks[i];
        const onHome=mount.parentNode===hero,radius=p.size*.595;
        m.classList.toggle('subdued',onHome&&p.x-radius<bounds.right&&p.y+radius>bounds.top);
        m.style.width=p.size+'px';m.style.opacity=p.opacity;
        const body=bodies[i], squash=onHome&&!trip&&!calm.matches?body.compression:0;
        const axis=body.impactAngle;
        m.style.transform=`translate(${p.x}px,${p.y}px) translate(-50%,-50%) rotate(${axis}deg) scale(${1-squash},${1+squash*.65}) rotate(${p.angle-axis}deg)`;
      });
    }
    function request(){if(!raf&&!disposed)raf=requestAnimationFrame(draw)}
    function draw(now){
      raf=0;const dt=last?Math.min(.04,(now-last)/1000):0;last=now;
      if(!away)map.draw(calm.matches?0:dt);
      if(trip){
        const t=calm.matches?1:clamp((now-trip.start)/760,0,1),ease=t*t*(3-2*t);
        const dest=away?getDocks():bodies.map(free);
        paint(dest.map((p,i)=>{const from=trip.from[i];return {x:mix(from.x,p.x,ease),y:mix(from.y,p.y,ease),size:mix(from.size,p.size,ease),angle:from.angle+Math.atan2(Math.sin((p.angle-from.angle)*Math.PI/180),Math.cos((p.angle-from.angle)*Math.PI/180))*180/Math.PI*ease,opacity:mix(from.opacity,p.opacity,ease)}}));
        if(t===1){trip=null;overlay.hidden=away;document.documentElement.classList.remove('xInFlight')}
      }else if(!away){
        if(!calm.matches){
          bodies.forEach(b=>{steer(b,dt);bounce(b)});
          for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)collide(bodies[i],bodies[j]);
          bodies.forEach(bounce);
        }
        paint(bodies.map(free));
      }
      if(trip||(!away&&!calm.matches))request();
    }
    function switchPage(next){
      if(away===next)return;
      pointer=null;
      const from=trip?poses:(away?getDocks():bodies.map(free));
      el.classList.toggle('leavingHome',next);
      away=next;trip={from,start:performance.now()};
      overlay.hidden=false;document.documentElement.classList.add('xInFlight');request();
    }
    function page(e){attach();switchPage(e.detail!=='home')}
    function sweep(e){if(e.detail.destination)switchPage(e.detail.destination.id!=='home')}
    function refresh(){if(disposed)return;layout();request()}
    function move(e){const rect=el.getBoundingClientRect();pointer={x:e.clientX-rect.left,y:e.clientY-rect.top}}
    function leave(){pointer=null}
    layout();away=location.hash!=='#home' && document.getElementById(location.hash.slice(1))?.matches('main > section')===true;el.classList.toggle('leavingHome',away);overlay.hidden=away;paint(bodies.map(free));request();
    const ro=new ResizeObserver(refresh);[el,title,nav].forEach(n=>ro.observe(n));
    document.fonts.ready.then(refresh);calm.addEventListener('change',refresh);
    hero.addEventListener('pointermove',move);hero.addEventListener('pointerleave',leave);
    window.addEventListener('section-view',page);window.addEventListener('page-sweep',sweep);
    return ()=>{disposed=true;mount.remove();cancelAnimationFrame(raf);ro.disconnect();document.documentElement.classList.remove('xInFlight');calm.removeEventListener('change',refresh);hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerleave',leave);window.removeEventListener('section-view',page);window.removeEventListener('page-sweep',sweep)};
  },[]);
  return <><div className="heroMap" ref={host} aria-hidden="true"><svg className="contourSurface" width="100%" height="100%" focusable="false">
      <defs><path id="home-contour-path" fill="none" stroke="#96a1a8" strokeWidth="2" strokeLinecap="round"/></defs>
      <g data-contour-strip="" />
    </svg></div>{createPortal(<div className="movingXs" ref={layer} aria-hidden="true">{specs.map(([ratio])=><svg key={ratio} viewBox="0 0 64 64"><g fill="none" strokeWidth="8" strokeLinecap="round"><path d={xShape} stroke="#164049"/><g className="xLight"><path d={xShape} stroke="currentColor"/></g></g></svg>)}</div>,mount)}</>;
}

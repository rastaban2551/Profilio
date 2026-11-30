/** @jsx localizedElement */
import {localizedElement, translate} from './locale.js';
import React,{useEffect,useRef,useState} from 'react';
const targets=[['about','个人经历'],['works','精选项目'],['games','游戏理解'],['skills','能力优势']];
const arms=['M8 8L23 23','M56 8L41 23','M56 56L41 41','M8 56L23 41'];
function anchor(page){
 const el=page.querySelector('.liveCaret,.contactDot,.pageRail') || page.querySelector('.typeStage');
 if(!el)return null;
 const r=el.getBoundingClientRect(),rail=el.classList.contains('pageRail');
 const angle=rail?new DOMMatrix(getComputedStyle(el).transform==='none'?undefined:getComputedStyle(el).transform):null;
 const cx=r.left+r.width/2,cy=r.top+r.height/2;
 return {left:cx,top:cy,width:rail?el.offsetWidth:r.width,height:rail?el.offsetHeight:r.height,transform:'translate(-50%,-50%) rotate('+(angle?Math.atan2(angle.b,angle.a):0)+'rad)'};
}
function frameStyle(box){return {...box,left:box.left+'px',top:box.top+'px',width:box.width+'px',height:box.height+'px',opacity:1}}
export default function PageSignal({projectIndex}){
 const [visited,setVisited]=useState([]),[page,setPage]=useState('home');
 const beam=useRef(null),dial=useRef(null),hint=useRef(null);
 useEffect(()=>{
   let animation;
   function progress(e){const id=e.detail;setPage(id);setVisited(v=>id==='home'?[]:targets.some(([key])=>key===id)&&!v.includes(id)?[...v,id]:v)}
   function scan(e){
     if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
     const {section,entering}=e.detail,box=anchor(section);if(!box)return;
     const width=document.querySelector('.contactBtn').offsetWidth+12;
     const screen=x=>frameStyle({left:x,top:innerHeight/2,width,height:innerHeight,transform:'translate(-50%,-50%) rotate(0rad)'});
     animation?.cancel();
     const frames=entering?[screen(innerWidth*.5),screen(innerWidth-width/2),frameStyle(box)]:[frameStyle(box),screen(width/2),screen(innerWidth*.5)];
     animation=beam.current.animate(frames,{duration:entering?440:360,easing:'cubic-bezier(.42,0,.22,1)',fill:'forwards'});
     if(entering)animation.onfinish=()=>{animation.cancel();document.documentElement.classList.remove('scanning')};
     else document.documentElement.classList.add('scanning');
   }
   window.addEventListener('section-view',progress);window.addEventListener('page-sweep',scan);
   return ()=>{animation?.cancel();window.removeEventListener('section-view',progress);window.removeEventListener('page-sweep',scan);document.documentElement.classList.remove('scanning')};
 },[]);
 function showHint(e,title){
   const box=e.currentTarget.getBoundingClientRect(),el=hint.current;
   el.textContent=translate(title);el.classList.add('shown');
   el.style.left=Math.max(8,Math.min(innerWidth-el.offsetWidth-8,(e.clientX||box.left)+14))+'px';
   el.style.top=Math.max(8,Math.min(innerHeight-el.offsetHeight-8,(e.clientY||box.top)-el.offsetHeight-12))+'px';
 }
 function hintEvents(title){
   const show=e=>showHint(e,title);
   return {onPointerEnter:show,onPointerMove:show,onPointerLeave:hideHint,onFocus:show,onBlur:hideHint};
 }
 function hideHint(){hint.current?.classList.remove('shown')}
 function spin(){hideHint();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)dial.current.animate([{transform:'rotate(0)'},{transform:'rotate(360deg)'}],{duration:390,easing:'ease-out'})}
 return <>{!projectIndex&&<a className="signal topSignal" href="#home" aria-label="回到主页" {...hintEvents("回到主页")} onClick={hideHint}>{[0,1].map(i=><svg aria-hidden="true" key={i} viewBox="0 0 64 64"><path d={arms.join(' ')} fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/></svg>)}</a>}
 {!projectIndex&&<><div aria-hidden={page==='home'} inert={page==='home'?true:undefined} className={'pageDial '+(page==='contact'?'ending':'')}><svg ref={dial} viewBox="0 0 64 64" aria-label="章节导航">{targets.map(([id,title],i)=><a key={id} href={(projectIndex?'/':'')+'#'+id} aria-label={title} className={visited.includes(id)?'seen':''} onClick={spin} {...hintEvents(title)}><path d={arms[i]} stroke="transparent" strokeWidth="22"/><path className="litArm" d={arms[i]} strokeWidth="8" strokeLinecap="round"/></a>)}</svg></div><span className="cardHint dialHint" aria-hidden="true" ref={hint}/></>}<i className="sweepCaret" ref={beam} aria-hidden="true"/></>
}

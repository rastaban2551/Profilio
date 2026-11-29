import {useEffect} from 'react';

function animateSection(section, entering, animations) {
  if (!section) return;
  if(section.id==='home')return;
  const duration = entering ? 480 : 290;
  for (const image of section.querySelectorAll('.project,.photo,figure')) {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.min(innerWidth * .62, 940);
    const away = {translate: Math.cos(angle)*distance+'px '+Math.sin(angle)*distance+'px', opacity:0};
    const home = {translate:'0 0', opacity:1};
    animations.push(image.animate(entering ? [away,home] : [home,away], {
      duration, easing:entering?'cubic-bezier(.16,.8,.25,1)':'cubic-bezier(.55,.02,.8,.4)',fill:'both'
    }));
  }
  const walker = document.createTreeWalker(section,NodeFilter.SHOW_TEXT);
  const runs=[];
  while(walker.nextNode()){
    const text=walker.currentNode;
    if(text.length && text.textContent.trim())runs.push(text);
  }
  // Ranges preserve line breaks, accessible names and the original layout.
  if(!window.Highlight || !CSS.highlights)return;
  const ranges=runs.map(text=>{const range=new Range();range.selectNodeContents(text);return range});
  const highlight=new Highlight(...ranges);
  CSS.highlights.set('page-type',highlight);
  const start=performance.now();
  let frame;
  function step(now){
    const t=Math.max(0,Math.min(1,(now-start)/duration));
    runs.forEach((node,i)=>ranges[i].setStart(node, Math.round(node.length*(entering?t:1-t))));
    if(t<1)frame=requestAnimationFrame(step);
  }
  step(start);
  animations.push({cancel(){cancelAnimationFrame(frame);CSS.highlights.delete('page-type')}});
}

export default function usePageMotion(){
  useEffect(()=>{
    const pages=[...document.querySelectorAll('main > section')];
    const calm=matchMedia('(prefers-reduced-motion: reduce)');
    let current, busy=false, lockedUntil=0, lastWheel=-Infinity, timer, scrollFrame;
    const animations=[];
    const clear=()=>animations.splice(0).forEach(a=>a.cancel());
    function visiblePage(){
      const line=document.querySelector('header').offsetHeight+Math.min(150,innerHeight*.18);
      return pages.findLast(p=>p.getBoundingClientRect().top<=line)||pages[0];
    }
    function enter(page){
      clear();current=page;document.documentElement.dataset.section=page.id;window.dispatchEvent(new CustomEvent('section-view',{detail:page.id}));
      if(!calm.matches)animateSection(page,true,animations);
    }
    function go(page,hash){
      if(!page||page===current||busy)return;
      busy=true;clear();
      window.dispatchEvent(new CustomEvent('page-sweep',{detail:{section:current,destination:page,entering:false}}));
      if(!calm.matches)animateSection(current,false,animations);
      timer=setTimeout(()=>{
        if(hash)history.pushState(null,'','#'+page.id);
        page.scrollIntoView({behavior:'instant',block:'start'});
        enter(page);window.dispatchEvent(new CustomEvent('page-sweep',{detail:{section:page,entering:true}}));busy=false;lockedUntil=performance.now()+1000;
      },calm.matches?0:360);
    }
    function wheel(e){
      if(document.querySelector("dialog[open]")||e.ctrlKey||e.shiftKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
      const now=performance.now(),gap=now-lastWheel;lastWheel=now;
      const list=e.target.closest('.gameList');
      if(list && !busy){
        if(e.deltaY>0 ? list.scrollTop+list.clientHeight<list.scrollHeight-2 : list.scrollTop>2)return;
      }
      if(busy||now<lockedUntil){e.preventDefault();return}
      const page=visiblePage(),rect=page.getBoundingClientRect(),down=e.deltaY>0;
      const header=document.querySelector('header').offsetHeight;
      if(down?rect.bottom>innerHeight+5:rect.top<header-5&&scrollY>0)return;
      const dest=pages[pages.indexOf(page)+(down?1:-1)];
      if(!dest)return;
      e.preventDefault();
      if(gap>=110)go(dest,false);
    }
    function navigate(e){
      const anchor=e.target.closest('a[href^="#"]');
      if(!anchor||e.ctrlKey||e.metaKey||e.shiftKey)return;
      const page=pages.find(p=>'#'+p.id===anchor.getAttribute('href'));
      if(page&&page!==current){e.preventDefault();go(page,true)}
    }
    function scroll(){
      cancelAnimationFrame(scrollFrame);
      scrollFrame=requestAnimationFrame(()=>{
        const page=visiblePage();
        if(!busy&&page!==current)enter(page);
      });
    }
    function restoreFragment(){
      const page=pages.find(section=>'#'+section.id===location.hash);
      if(page)page.scrollIntoView({behavior:'instant',block:'start'});
      enter(page || visiblePage());
    }
    restoreFragment();
    window.addEventListener('hashchange',restoreFragment);
    document.addEventListener('click',navigate);
    window.addEventListener('wheel',wheel,{passive:false});
    window.addEventListener('scroll',scroll,{passive:true});
    return ()=>{delete document.documentElement.dataset.section;window.removeEventListener('hashchange',restoreFragment);clear();clearTimeout(timer);cancelAnimationFrame(scrollFrame);document.removeEventListener('click',navigate);window.removeEventListener('wheel',wheel);window.removeEventListener('scroll',scroll)};
  },[]);
}





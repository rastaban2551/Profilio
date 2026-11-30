/** @jsx localizedElement */
import {localizedElement, LanguageButton} from './locale.js';
import React,{useEffect,useRef,useState} from 'react';
import albums from './albums.json';
import './albums.css';

export const currentAlbum=albums.find(a=>'/albums/'+encodeURIComponent(a.name)===location.pathname.replace(/\/$/,'') || '/albums/'+a.name===decodeURI(location.pathname).replace(/\/$/,''));
const image=(a,p,size)=>'/media/albums/'+(a.assetFolder||encodeURIComponent(a.name))+'/'+p.id+'-'+size+'.jpg';
function press(event){
 if(event.pointerType==='touch')return;
 const card=event.currentTarget,box=card.getBoundingClientRect();
 card.style.setProperty('--rx',(.5-(event.clientY-box.top)/box.height)*16+'deg');
 card.style.setProperty('--ry',((event.clientX-box.left)/box.width-.5)*16+'deg');
}
const coverOrder=['音乐','模型','旅游&摄影','展会','课程'];
const slides=coverOrder.map(name=>albums.find(a=>a.name===name)).filter(Boolean);
export function AlbumCovers(){
 const [index,setIndex]=useState(0);
 const [playing,setPlaying]=useState(()=>!matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [visible,setVisible]=useState(false);
 const panel=useRef(null);
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
  observer.observe(panel.current);
  return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  if(!visible||!playing)return;
  const timer=setInterval(()=>setIndex(i=>(i+1)%slides.length),4500);
  return ()=>clearInterval(timer);
 },[visible,playing]);
 return <aside ref={panel} id="hobbies" className="interests"><h3>个人爱好</h3>
  <div className="photoWindow" onPointerMove={press} onPointerLeave={e=>e.currentTarget.removeAttribute('style')}><div className="photoTrack" style={{transform:'translateX(-'+index*100+'%)'}}>
   {slides.map((a,i)=>{
    const cover=a.photos.find(p=>p.name==='头图')||a.photos.find(p=>p.name.startsWith('头图'))||a.photos[0];
    return <a key={a.name} href={'/albums/'+encodeURIComponent(a.name)} tabIndex={i===index?0:-1} aria-hidden={i!==index}><img src={image(a,cover,480)} srcSet={image(a,cover,480)+" 480w, "+image(a,cover,1800)+" 1800w"} sizes="(max-width: 760px) 90vw, 36vw" decoding="async" loading="lazy" alt={'查看'+a.name+'相册'}/></a>
   })}
  </div></div>
  <div className="photoTools"><strong>{slides[index].name}</strong><button onClick={()=>setIndex((index+slides.length-1)%slides.length)}>上一张</button><button onClick={()=>setPlaying(!playing)}>{playing?'暂停':'播放'}</button><button onClick={()=>setIndex((index+1)%slides.length)}>下一张</button></div>
 </aside>
}
function selectPhotos(album){
 if(album.name!=='展会')return album.photos;
 const groups=new Map();
 for(const p of album.photos){
 const key=p.group||p.name;
 if(!groups.has(key))groups.set(key,[]);
 groups.get(key).push(p);
 }
 return Array.from(groups.values(),list=>list[Math.floor(Math.random()*list.length)]);
}
export function AlbumPage({album}){
 const [photos]=useState(()=>selectPhotos(album)),[selected,setSelected]=useState(null),dialog=useRef(null);
 const named=['展会','音乐'].includes(album.name);
 function label(p){return album.name === '展会' ? (p.group || album.name) : (p.caption ?? p.name)}
 return <main className="albumPage wrap"><nav className="albumNav"><LanguageButton/><a className="albumReturn" href="/#skills">返回能力优势</a></nav><h1>{album.name}</h1><div className="photoFloor" style={{"--columns": Math.min(5, Math.max(1, Math.ceil(photos.length / 2)))}}>{photos.map((p,i)=><button key={p.id} aria-label={'放大 '+(named?label(p):album.name+'照片 '+(i+1))} style={{'--angle':((i*17+3)%21-10)+'deg','--offset':((i*19)%28-10)+'px','--delay':Math.min(i*35,520)+'ms'}} onClick={()=>{setSelected(p);dialog.current.showModal()}}><img loading={i<5?"eager":"lazy"} decoding="async" src={image(album,p,480)} alt=""/>{named&&<span>{label(p)}</span>}</button>)}</div>
 <dialog ref={dialog} className="albumLightbox" aria-label="照片大图" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}><button autoFocus onClick={()=>dialog.current.close()}>关闭 ×</button>{selected&&<figure><img src={image(album,selected,1800)} alt={label(selected)}/>{named&&<figcaption>{label(selected)}</figcaption>}</figure>}</dialog></main>
}


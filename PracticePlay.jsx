/** @jsx localizedElement */
import {localizedElement} from './locale.js';
import {AlbumCovers} from './Albums.jsx';
import SceneArt from './SceneArt.jsx';
import React,{useEffect,useRef,useState} from 'react';

const strengths=[
 ['个人能力','我习惯把观察画成草图、分镜和操作步骤，让一个还说不清的想法变得可以讨论。'],
 ['概念落地能力','从比例草模到结构模型，我会把概念放回手里检查。AEXS 的佩戴位置、桌面助手的控件布局，都需要结合人的动作来推敲。'],
 ['团队协作能力','做团队项目时，我用访谈记录核对需求，用分镜对齐使用场景，再按分工推进模型与展示材料。'],
 ['逻辑思维能力','设计车站导航时，我把行程拆成站外、入口和站内三个阶段，逐一明确旅客要做的决定和需要的提示。'],
 ['信息收集能力','我结合访谈、现场照片和竞品资料看同一个问题。从救援者对低温操作的描述，到二手店货架前的观察，都能成为下一轮设计的依据。'],
 ['创新探索能力','我喜欢把跨领域的观察做成实验：用旋转与光影探索空间错觉，也尝试用稀有度提示改变逛二手店的体验。']
];
const tools=[
 ['Adobe Illustrator','矢量图形、包装刀版与版式'],['Adobe Photoshop','图像处理与视觉合成'],
 ['Adobe Premiere Pro','演示视频剪辑与分镜编排'],['Procreate','概念草图与手绘推演'],
 ['Blender','三维造型与场景搭建'],['Rhino','产品曲面与外观建模'],
 ['SOLIDWORKS','零件结构与装配关系'],['KeyShot','产品材质、灯光与渲染']
];
export function Strengths({Heading}){
 return <section id="skills" className="wrap" tabIndex={0} aria-label="能力优势"><div className="practiceSheet"><Heading en="Practice">能力优势</Heading><div className="practiceLayout"><div className="strengthNotes">{strengths.map(([name,text])=><article key={name}><h3>{name}</h3><p>{text}</p></article>)}</div><AlbumCovers/></div><h3 className="toolTitle"><i className="pageRail" aria-hidden="true"/>软件技能</h3><dl className="software">{tools.map(([name,text],index)=><div key={name}><dt><img loading="lazy" className="toolIcon" src={'/media/software-'+index+'.png'} alt=""/>{name}</dt><dd>{text}</dd></div>)}</dl></div></section>
}

const steamURL='https://steamcommunity.com/profiles/76561198899775338/';
const entries=[
 {genre:'策略塔防',title:'明日方舟——乌萨斯的平民',sub:'塔防游戏的里程碑——会乱跑的需保护友方目标',games:['明日方舟'],info:'2019 年 9 月注册 · LV 119 · 411 位干员',card:1},
 {genre:'即时战斗',title:'明日方舟：终末地——干员养成中不同界面的流畅衔接',sub:'保持了视觉统一性的同时塑造了干员形象，并使整个界面不单调乏味',games:['明日方舟：终末地'],info:'2026 年 1 月注册 · LV 60 · 33 位干员',card:0},
 {genre:'开放世界递送',title:'死亡搁浅——新美国的路',sub:'其实地上本没有路，走的人多了，也便成了路',games:['死亡搁浅导演剪辑版','死亡搁浅2'],full:[0],stats:'138.3 h · 成就 84/118'},
 {genre:'ARPG',title:'黑暗之魂3——不死聚落的电梯',sub:'与洋葱的第一次并肩作战',games:['艾尔登法环','只狼','黑暗之魂1','黑暗之魂2','黑暗之魂3'],full:[0],stats:'251.7 h · 成就 128/198'},
 {genre:'日式角色扮演',title:'女神异闻录5——伊邪那奇大神的数万真言',sub:'放弃交互也是一种交互',games:['女神异闻录3','女神异闻录5'],stats:'92.8 h · 成就 46/109'},
 {genre:'多人共斗',title:'怪物猎人崛起曙光——烈焰的红书蓝书',sub:'切书：让可玩性1+1>3的优秀设计',games:['怪物猎人XX','崛起','世界','荒野'],stats:'479.9 h · 成就 136/250',note:'XX 为非 Steam 版本，合计仅含后三作'},
 {genre:'视觉小说',title:'命运石之门——凶真的电话',sub:'沉浸感+功能性+真结局路线的多功能用途',games:['命运石之门','命运石之门0'],full:[0],stats:'85.2 h · 成就 47/70'},
 {genre:'类银河战士恶魔城',title:'神之亵渎2——忏悔者的雕刻画',sub:'让装备同时能够承担剧情功能',games:['神之亵渎1','神之亵渎2'],full:[0,1],stats:'145.6 h · 成就 105/105'},
 {genre:'多人战术射击',title:'彩虹六号：围攻——地图的可破坏墙面+地面',sub:'拓宽射击游戏以往2.5D的交战思路，实现全方位战术',games:['彩虹六号：围攻'],stats:'609.6 h · 成就 45/48'}
];

export function Games({Heading}){
 const list=useRef(null),dialog=useRef(null),hint=useRef(null);
 const [active,setActive]=useState(0),[card,setCard]=useState(entries[0]);

 function track(){
   const el=list.current,centerY=el.scrollTop+el.clientHeight/2;
   let nearest=0,distance=Infinity;
   Array.from(el.children).forEach((row,i)=>{
     const delta=Math.abs(row.offsetTop+row.offsetHeight/2-centerY);
     if(delta<distance){nearest=i;distance=delta}
   });
   setActive(nearest);
 }
 function openCard(entry){setCard(entry);dialog.current.showModal()}
 return <section id="games" className="wrap">
   <div className="gameHeading"><i className="pageRail" aria-hidden="true"/><Heading en="Game insights">游戏理解</Heading>
   <div className="gameStats">{[['13,555','累计小时'],['193','库中游戏'],['3,107','已获成就'],['17','全成就游戏']].map(([n,label])=><div key={label}><strong>{n}</strong><span>{label}</span></div>)}</div><small>蓝色为全成就游戏</small></div>
   <div className={"library gameGallery art-"+active}><SceneArt key={active} index={active}/><span ref={hint} aria-hidden="true" className="cardHint">查看名片</span>
   <div className="focusDeck"><div ref={list} className="gameList focusList" role="region" aria-label="游戏设计观察，上下滚动切换" tabIndex={0} onScroll={track}>
     {entries.map((entry,i)=><article key={entry.title} className={'focusEntry'+(active===i?' selected':'')}><div className="entryBody">
       <small className="scrollGenre">{entry.genre}</small><h3>{entry.card==null?entry.title:<button className="cardName" aria-label={entry.title+"，查看名片"} onPointerMove={e=>{hint.current.style.left=Math.min(innerWidth-100,e.clientX+16)+"px";hint.current.style.top=e.clientY+16+"px";hint.current.hidden=false;hint.current.classList.add("shown")}} onPointerLeave={()=>hint.current.classList.remove("shown")} onClick={()=>{hint.current.classList.remove("shown");openCard(entry)}}>{entry.title}</button>}</h3>{entry.sub&&<p className="observation">{entry.sub}</p>}
       <div className="entryMeta">{entry.games.map((g,j)=><React.Fragment key={g}>{j>0&&' + '}<span className={entry.full?.includes(j)?'achieved':''}>{g}</span></React.Fragment>)}<span className="entryStats">{entry.stats?'总时长 '+entry.stats:entry.info}</span></div>
       {entry.note&&<small>{entry.note}</small>}
     </div></article>)}
   </div><ArcControl active={active} count={entries.length} select={i=>{const el=list.current,row=el.children[i];el.scrollTo({top:row.offsetTop+(row.offsetHeight-el.clientHeight)/2,behavior:"instant"})}}/></div></div>
   <div className="gameSources"><a href={steamURL} target="_blank" rel="noreferrer">Steam 个人主页</a></div>
   <dialog className="nameCard" ref={dialog} aria-label={card.games[0]+'玩家名片'} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}><button className="close" onClick={()=>dialog.current.close()}>关闭 ×</button><img loading="lazy" src={'/media/game-card-'+card.card+'.webp'} alt={card.games[0]+'玩家名片'}/></dialog>
 </section>
}

function ArcControl({active,count,select}){
 const start=-.55, end=.69, radius=132;
 const point=t=>[40-radius+radius*Math.cos(t),100+radius*Math.sin(t)];
 const arc=(a,b)=>'M'+point(a).join(' ')+' A132 132 0 0 1 '+point(b).join(' ');
 const half=.125,center=start+half+(end-start-2*half)*active/(count-1);
 function drag(e){
   const svg=e.currentTarget,pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
   const angle=Math.atan2(pt.y-100,pt.x-40+radius);
   select(Math.max(0,Math.min(count-1,Math.round((angle-start-half)/(end-start-2*half)*(count-1)))));
 }
 return <svg className="arcControl" viewBox="0 0 48 200" aria-orientation="vertical" role="slider" tabIndex="0" aria-label="游戏条目" aria-valuemin={1} aria-valuemax={count} aria-valuenow={active+1} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag(e)}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))drag(e)}} onKeyDown={e=>{if(['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();select(Math.max(0,Math.min(count-1,active+(e.key==='ArrowDown'?1:-1))))}}}><rect width="48" height="200" fill="transparent"/><g fill="none" strokeLinecap="butt"><path d={arc(start,end)} stroke="#18414a" strokeWidth="7"/><path d={arc(center-half,center+half)} stroke="var(--a)" strokeWidth="11"/></g></svg>
}

/** @jsx localizedElement */
import {localizedElement, LanguageButton} from './locale.js';
import {emotions} from './emotions.js';
import {AlbumPage,currentAlbum} from './Albums.jsx';
import React from 'react';
import PageSignal from './PageSignal.jsx';
import {Strengths,Games} from './PracticePlay.jsx';
import ProjectPage from './ProjectPage.jsx';
import {createRoot} from 'react-dom/client';
import './style.css';
import usePageMotion from './usePageMotion.js';
import Terrain from './Terrain.jsx';
import ProfileNote from './ProfileNote.jsx';
import HeroTitle from './HeroTitle.jsx';
const media='/media/';
const projectCovers = { 'game-design': '/media/observer/armored-cover.webp', companion: '/media/itm/scene.webp', package: '/media/shuang/49.webp' };
const works=[
 ['aexs','AEXS','野外救援主动暴露系统','整合与创新设计','戴着手套，怎样在紧急情况下发出求救？','从救援访谈中梳理低温与紧张对精细操作的影响。胸前的触发位置、物理保险与反馈共同决定了使用者能否完成求救动作。','访谈研究 / 佩戴模型 / 触发反馈'],
 ['station','GUIDIAN','车站导航系统','系统设计','下一条提示，应该在哪一刻出现？','沿旅客从站外、进站到站台的路线安排信息。把每一次提示放回具体位置，观察旅客能否据此判断下一步。','现场观察 / 使用流程 / 情境分镜'],
 ['companion','ITM 3000','桌面智能助手套件','概念设计','主动接近怎样成为一种陪伴？','控制台与可移动助手共同构成桌面上的交互空间。通过实体控件、显示屏与移动部件，探索人如何察觉、理解和回应设备。','草图迭代 / 控件设计 / 模型制作'],
 ['package','人人爽','从外盒到内装的开启体验','包装设计','第一次拿到包装，手会先伸向哪里？','结合外盒版型与内包装，观察手接近、开启与取出产品的顺序。图形在不同盒面间展开，跟随动作逐步呈现。','开启顺序 / 版型设计 / 包装视觉'],
 ['game-design','个人游戏策划','观测者计划 · 单人机战 RPG','游戏策划']
];
const nav=[['about','个人经历'],['works','精选项目'],['games','游戏理解'],['skills','能力优势']];
function Heading({en,children}){return <div className="heading"><small>{en}</small><h2>{children}</h2></div>}
function App(){usePageMotion();return <>
<header><div className="bar"><nav>{nav.map(([id,n])=><a key={id} href={'#'+id}>{n}</a>)}</nav><LanguageButton/><a className="contactBtn" href="#contact">联系我</a></div></header>
<main><section id="home" className="hero"><Terrain/><HeroTitle/><nav className="homeNav" aria-label="首页导航">{[...nav,['contact','联系我']].map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}<LanguageButton/></nav></section>
<section id="about" className="wrap about"><i className="pageRail" aria-hidden="true"/><div className="photo"><img loading="lazy" decoding="async" src={media+'profile-duo.webp'} alt="合影，左侧为赵天瑞"/><ProfileNote/></div><article><Heading en="Profile">个人经历</Heading><h3>你好，这是赵天瑞，学习工业设计。</h3><p>我认为设计建立在共情之上，希望做有情绪的设计。</p><p>常在世界各地旅游、涉猎广泛，对艺术审美有独特见解，擅长调查研究，见微知著，能够将想法合理落地，推进团队高效协作，同时拥有较强的个人能力。</p><p>仍在努力尝试理解人类的感情。</p><p>生于5月1日，与《明日方舟》完美对轴。</p><dl><dt>2023 — 2027 预计</dt><dd>浙江工业大学 · 工业设计本科</dd><dt>2025.04 — 09</dt><dd>日本千叶大学 · 交换学习</dd></dl><div className="stats"><strong>15+ <em>设计项目</em></strong><strong>04 <em>精选案例</em></strong></div><a href="mailto:2312066041@qq.com">2312066041@qq.com</a>　<a href={media+'resume.pdf'}>查看简历</a></article></section>
<section id="works" className="wrap"><i className="pageRail" aria-hidden="true"/><Heading en="Selected work">精选项目</Heading><div className="works">{works.map((w,i)=><a key={w[0]} className={'project p'+i} href={'/projects/'+w[0]}><img loading="lazy" src={projectCovers[w[0]] ?? media+w[0]+'.webp'} alt={w[2]}/><div><small>{w[3]}</small><h3>{w[1]}</h3><p>{w[2]} · <span className="workEmotion">{emotions[w[0]].label}</span></p><p className="emotionPreview">{emotions[w[0]].preview}</p></div></a>)}</div></section>
<Games Heading={Heading}/><Strengths Heading={Heading}/>
<section id="contact" className="closing"><div className="wrap"><small>Contact</small><h2>{document.documentElement.lang==='en'?'Contact me':'联系我'}<span className="contactDot">.</span></h2><a className="email" href="mailto:2312066041@qq.com">2312066041@qq.com</a><p><a href="tel:19560487274">195 6048 7274</a></p><footer>赵天瑞 · 交互与概念设计<a href="#home">回到顶部</a></footer></div></section></main>
</>}
const project=works.find(w=>location.pathname.replace(/\/$/,'')==='/projects/'+w[0]);
if (currentAlbum || project) {
  function exitDetail(event) {
    if (event.key !== 'Escape' || event.repeat || event.defaultPrevented) return;
    if (document.querySelector('dialog[open]') || document.fullscreenElement) return;
    event.preventDefault();
    location.assign(currentAlbum ? '/#skills' : '/#works');
  }
  window.addEventListener('keydown', exitDetail);
  function connectFrame(event) {
    const frame = event.target;
    if (frame instanceof HTMLIFrameElement) {
      frame.contentDocument?.addEventListener('keydown', exitDetail);
    }
  }
  document.addEventListener('load', connectFrame, true);
  if (import.meta.hot) import.meta.hot.dispose(() => {
    window.removeEventListener('keydown', exitDetail);
    document.removeEventListener('load', connectFrame, true);
  });
}

createRoot(document.getElementById('root')).render(currentAlbum ? <AlbumPage album={currentAlbum}/> : <><PageSignal projectIndex={project?works.indexOf(project)+1:0} count={project?works.length:6}/>{project
  ? <ProjectPage work={project} next={works[(works.indexOf(project)+1)%works.length]}/>
  : <App/>}</>);








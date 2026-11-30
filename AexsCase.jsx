/** @jsx localizedElement */
import {localizedElement} from './locale.js';
import React,{useRef,useState} from 'react';
import ParticleHero from './ParticleHero.jsx';

const folder='/media/aexs-case/';
function Photo({file,caption}){
  const src=folder+(file.includes('.')?file:file+'.webp');
  const crops={'early-sketch':'0 0 1550 835','bag-sketch':'110 102 1339 1004'};
  return <figure>{crops[file]?<svg className="caseSketch" viewBox={crops[file]} role="img" aria-label={caption} overflow="hidden"><svg x={crops[file].split(' ')[0]} y={crops[file].split(' ')[1]} width={crops[file].split(' ')[2]} height={crops[file].split(' ')[3]} viewBox={crops[file]} overflow="hidden"><image href={src} width="1550" height="1162"/></svg></svg>:<img loading="lazy" src={src} alt={caption}/>}<figcaption>{caption}</figcaption></figure>;
}
function ScreenDemo(){
  const screen=useRef(null);
  const [ready,setReady]=useState(false);
  function press(key){
    const win=screen.current.contentWindow;
    win.focus();
    win.dispatchEvent(new win.KeyboardEvent('keydown',{key,bubbles:true}));
  }
  return <section className="aexsChapter" id="screen"><div className="aexsCopy"><div><small>交互原型</small><h2>操作胸包屏幕</h2></div><p>用 <strong>A、D 切换页面</strong>，<strong>E 确认</strong>，<strong>Q 返回</strong>。可以直接点下方按键，也可以点击屏幕后使用键盘。</p></div>
    <iframe onLoad={()=>setReady(true)} ref={screen} className="aexsScreen" src={folder+'screen/index.html'} loading="eager" title="AEXS 胸包屏幕交互原型"/>
    <div className="screenKeys">{[['a','上一项'],['d','下一项'],['e','确认'],['q','返回']].map(([key,label])=><button type="button" disabled={!ready} key={key} onClick={()=>press(key)}>{key.toUpperCase()} · {label}</button>)}</div>
  </section>;
}
const chapters=[
  {id:'research',name:'调研',title:'定位到了，怎样找到人？',text:<>团队线上采访了户外救援博主和校旅行协会会长，并到迪卡侬观察店员演示背包的分格、挂扣和取物方式。救援者讲述的一次<strong>失温案例</strong>，让我们把问题分成两段：遇险者还能否完成<strong>求救动作</strong>？救援者赶到坐标附近后，又靠什么<strong>辨认具体位置</strong>？</>,detail:<>与卫星通信终端、徒步导航和应急照明设备对照后，我们把<strong>胸前触达</strong>、<strong>戴手套可操作</strong>，以及<strong>近距离声光辨认</strong>列为设计要求。</>,images:[['fieldwork','门店调研中观察户外背包的开启与收纳方式'],['interview.jpeg','线上连麦采访户外救援博主']]},
  {id:'sketches',name:'草图',title:'把求救动作放到手够得到的位置',text:<>早期草图围绕独立信标推敲气球、灯光与壳体的位置。转向可穿戴方向后，草图开始同时画出肩带、胸前包体和手伸向拉环的方向。<strong>操作入口</strong>和<strong>携带方式</strong>由此成为同一个设计问题。</>,images:[['early-sketch','独立信标的早期概念草图'],['wearable-sketch','从佩戴位置推敲包体与肩带关系'],['bag-sketch','胸包外形与前部模块的草图推演']]},
  {id:'development',name:'过程',title:'让日常取物和紧急求救各有入口',text:<>方案从独立求救设备逐步整合为胸前模块。报告把需求分为三层：<strong>携带急救物资</strong>、<strong>发出求救信号</strong>、<strong>传递位置</strong>。近郊出行者可从物资包开始，进入更偏远的环境时再加装信标与通信模块。</>,detail:<>在求救情境里，<strong>物理保险</strong>负责防误触，<strong>大拉环</strong>便于戴手套抓握。方案把<strong>声光提示</strong>安排在触发之后，让用户可以听见或看见状态变化。</>,images:[['locator','整合为胸包之前的独立求救设备方案'],['module-parts.png','拆分前盖、求救模块与包体，推敲组合方式']]},
  {id:'model',name:'建模',title:'从手指勾住的拉环，到包体内的装配空间',text:<>建模阶段将拉环、盖板、外壳和连接件拆成独立零件，再放回整体装配中观察。拉环要在胸前留出<strong>抓握空间</strong>，前置模块需要和包体贴合，背面的肩带和扣件则决定佩戴姿态。</>,images:[['mechanism','拉环与圆柱端部的零件模型'],['assembly','包体、肩带与连接件的整体模型']]},
  {id:'prototype',name:'实物',title:'把模型穿到身上，再看动作是否清楚',text:<>报告记录了装置样件、胸前佩戴与暗光展示。把零件拿在手里，可以看清拉环的实际大小；把胸包穿上后，可以观察手靠近模块时的方向；在暗处，正面的 <strong>X 形灯光</strong>成为辨认信号。</>,images:[['prototype','装置样件与外露拉环'],['worn','胸前佩戴时手与模块的位置'],['lights','暗光环境中的胸前灯光展示'],['launch.gif','实物样机发射演示'],['panel-open.jpg','打开前盖后的屏幕与按键位置'],['separate-module.jpg','包体与取下的独立模块']]}
];
export default function AexsCase(){
  return <>
    <p className="aexsIntro">戴着厚手套，如何发出求救信号？AEXS 将应急物资、求救信标和通信模块<strong>集中到胸前</strong>，探索<strong>失温或行动受限</strong>时仍能完成的操作。</p>
    <ParticleHero/>
    <div className="aexsLinks"><small>悬停查看拆解，移开重新组装。也可点击或按回车切换。</small><a href={folder+'assembled.png'} target="_blank" rel="noreferrer">整体效果原图 ↗</a><a href={folder+'exploded-display.png'} target="_blank" rel="noreferrer">拆解原图 ↗</a></div>
    <nav className="aexsIndex" aria-label="胸包项目章节"><a href="#scenarios">使用场景</a>{chapters.map(c=><a key={c.id} href={'#'+c.id}>{c.name}</a>)}<a href="#screen">屏幕原型</a><a href="#film">展示视频</a></nav>
    <section className="aexsChapter" id="scenarios">
      <div className="aexsCopy"><div><small>效果图</small><h2>从徒步佩戴到发出求救</h2></div>
        <p>行进时，胸包固定在身前。遇险时，佩戴者可以伸手<strong>拉动下方拉环</strong>，<strong>释放系留气球</strong>，让救援人员从高处的标记找到地面位置。</p></div>
      <div className="scenarioOverview">
        <Photo file="trail-revised" caption="林间徒步时的佩戴位置 · 场景效果图"/>
        <Photo file="beacon" caption="信标展开后的系留气球"/>
      </div>
      <div className="scenarioPairs">
        <Photo file="pull" caption="主动求救 · 手指勾住拉环向下拉动"/>
        <Photo file="supine" caption="无法主动操作时的佩戴姿态"/>
      </div>
      <div className="aexsCopy rescueConcept"><div><small>概念设计</small><h2>如果遇险者无法拉动拉环</h2></div>
        <p>方案设想由传感器监测佩戴者的状态。<strong>解除保险</strong>后，如果传感器<strong>检测到猛烈撞击、坠落或温度过低等异常</strong>，并且设备随后<strong>长时间保持静止</strong>，胸包会自动呼叫救援。</p></div>
      <div className="scenarioPairs">
        <Photo file="controls" caption="翻开面板，通过屏幕两侧和上沿的实体键操作"/>
        <Photo file="receipt" caption="求救反馈界面 · 显示坐标接收状态和预计抵达时间"/>
      </div>
    </section>
    {chapters.map(c=><section className="aexsChapter" id={c.id} key={c.id}><div className="aexsCopy"><div><small>{c.name}</small><h2>{c.title}</h2></div><div><p>{c.text}</p>{c.detail&&<p>{c.detail}</p>}</div></div><div className={'aexsPhotos photos'+c.images.length}>{c.images.map(([file,caption])=><Photo key={file} file={file} caption={caption}/>)}</div></section>)}
    <ScreenDemo/>
    <h2 id="film">项目展示视频</h2><video controls playsInline preload="none" poster="/media/aexs.webp" src="/media/aexs-film.mp4" aria-label="AEXS 展示视频"/>
    <p className="methods">团队项目 · 金子博、赵天瑞 · 2026 年 4 月</p>
  </>;
}





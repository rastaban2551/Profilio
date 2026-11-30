/** @jsx localizedElement */
import {localizedElement, LanguageButton} from './locale.js';
import {emotions} from './emotions.js';
import GuidianCase from './GuidianCase.jsx';
import ObserverAtlas from './ObserverAtlas.jsx';
import PackageCase from './PackageCase.jsx';
import ItmCase from './ItmCase.jsx';
import React from 'react';
import AexsCase from './AexsCase.jsx';

const studies={
  aexs:['触发动作与模块关系','寒冷、紧张与厚手套都会增加精细操作的难度。方案把求救动作移到胸前，并把防误触、主动触发和触发后的确认作为连续步骤考虑。','exploded','胸包装配结构与分离部件'],
  station:['沿旅客的决策点安排提示','在站外确定目的地、在入口确认路径、进入站内后辨认下一处转向。将这些决策放进情境分镜，可以逐步检查信息出现的位置和时机。','station-study','车站导航情境分镜'],
  companion:['把主动接近变成可理解的动作','控制台留在桌面上，移动助手通过位置与显示内容表达状态。草图探索控制件、屏幕与机身的比例，也为使用者观察和回应设备留下空间。','companion-study','桌面助手造型草图'],
  store:['让线索保留发现的空间','实地观察从二手货架的密度与陈列方式入手。稀有度标签给逛店者一个停下来细看的理由，发现具体物件的过程仍由顾客完成。','store-study','二手零售空间现场调研'],
  package:['让盒面跟随开启动作展开','从整盒陈列到拿在手中，视线会从正面移动到侧面与开口。把外盒的各个面展开，可以检查这些图形在转动和打开包装时的衔接。','package-study','缙云爽面外盒展开设计']
};
export default function ProjectPage({work,next}){
  const [id,title,subtitle,type,question,summary,methods]=work;
  const [heading,body,image,alt]=studies[id] ?? [];
  return <><header><div className="bar"><a href="/#works">返回精选项目</a><LanguageButton/><a className="contactBtn" href="/#contact">联系我</a></div></header>
    <main className="casePage wrap"><small>{type}</small><h1 className={id==='station'?'guidianTitle':undefined}>{id==='station'&&<img src="/media/guidian/GUIDIAN.svg" alt=""/>}{id==='package'?<img className="shuangTitleLogo" src="/media/shuang/title.svg" alt={title}/>:title}</h1><h2 className="caseEmotion">{emotions[id].label}</h2><p className="emotionThought">{emotions[id].thought}</p><h2>{subtitle}</h2>
    {id==='game-design'?<>
      <p className="aexsIntro">机关用一座<strong>模拟城市</strong>预测未来，再依照预测干预现实。你扮演一名接入时失忆的观测师，借助观测锚点 R 驾驶城中的机体。每次存档，你都在<strong>向机关提交观测记录</strong>。当观测重新开始，角色已经忘记上一轮发生的事，你却仍能在键盘上<strong>敲出自己记住的隐藏指令</strong>。</p>
      <p className="aexsIntro">PC 单人机战 RPG · 前期策划 V0.1 · 暂定代号 PROJECT OBSERVER</p>
      <article><div><small>驾驶交互</small><h2>右手定方向，左手下指令</h2></div><div><p>拖动鼠标就像推操纵杆，偏转幅度决定推进喷口的朝向。锁定目标后，机体可以一边追踪目标，一边侧移。操纵杆回中时，机体仍会沿原方向滑行，玩家需要主动制动。</p><p>键盘指令按“系统、模式、执行”组合。以拟定的 <code>T 2 F</code> 为例，T 选中推进系统，2 指定高推力，F 执行。学会一个指令后，玩家可以推断同类指令的用法。</p></div></article>
      <article><div><small>操作取舍</small><h2>什么时候可以松开操纵杆？</h2></div><p>假设右侧推进器失效，机体开始偏航。玩家可以先用鼠标调整位置，启动姿态保持，再把右手移到键盘上。左手持续隔离故障单元，右手重新分配推力。这段时间里无法手动闪避，何时开始维修就成了战斗决策。</p></article>
      <article><div><small>关卡与多周目</small><h2>重启之后，玩家还记得什么？</h2></div><div><p>关卡借用计算机硬件的工作方式。临时记忆区的街区会随系统状态重组，永久存储区则保存被删除的档案和旧周目的痕迹。</p><p>再次接入时，玩家可以尝试上一轮学到的权限指令。驾驶经验让同一场故障有了新的处理办法，档案和 R 的线索则让玩家重新审视机关交付的任务。</p></div></article>
      <ObserverAtlas/>
    </>:id==='station'?<GuidianCase/>:id==='aexs'?<AexsCase/>:id==='companion'?<ItmCase/>:id==='package'?<PackageCase/>:<><img className="caseCover" src={'/media/'+id+'.webp'} alt={subtitle}/>
    <article><div><small>交互问题</small><h2>{question}</h2></div><div><p>{summary}</p><p className="methods">{methods}</p></div></article>
    <article><h2>{heading}</h2><p>{body}</p></article><figure><img loading="lazy" src={'/media/'+image+'.webp'} alt={alt}/><figcaption>{alt}</figcaption></figure>
    </>}
    <footer><a href="/#works">全部项目</a><a href={'/projects/'+next[0]}>下一个项目 · {next[1]}</a></footer></main></>;
}


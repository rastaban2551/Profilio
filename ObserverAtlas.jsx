/** @jsx localizedElement */
import {localizedElement} from './locale.js';
import React from 'react';
import './observer.css';

const media='/media/observer/';
const references=[
 ['armored','Armored Core VI','1888160','观察推进器的喷流与机身轮廓，研究第三人称镜头怎样让侧移和制动清晰可辨。'],
 ['highfleet','HighFleet','1434950','观察雷达、刻度和实体开关的分区，让驾驶者能从仪表读出机器状态。'],
 ['helldivers','Helldivers 2','553850','观察战斗中输入方向序列的时机，用来推敲故障维修时双手离开驾驶位置的代价。'],
 ['nier','NieR:Automata','524220','参考重复经历如何因视角变化而获得新的解释，以及菜单如何参与叙事。'],
 ['outer','Outer Wilds','753640','参考玩家记住的信息如何打开下一次探索路径，用于设计手册之外的隐藏指令。'],
 ['muv','Muv-Luv Alternative','802890','关注驾驶员与同伴的关系如何赋予机战以情感分量。观测师与 R 的信任变化，也应体现在预警、协助与拒绝执行等具体行为上。']
];
function Reference({item}){
 const [file,title,id,detail]=item;
 return <figure><a href={'https://store.steampowered.com/app/'+id+'/'} target="_blank" rel="noreferrer"><img loading="lazy" src={media+file+'.jpg'} alt={title+' 官方商店截图'}/></a><figcaption><b>{title}</b>{detail}</figcaption></figure>
}
export default function ObserverAtlas(){
 return <div className="observerAtlas">
 <section><small>世界设定</small><h2>一次输入，穿过三层世界</h2><div className="obsSplit"><img src={media+'world.svg'} alt="现实玩家通过键鼠连接表世界的观测师，再经观测锚点 R 驾驶里世界的机体"/><div><h3>机关为什么需要观测师？</h3><p>机关依靠超级计算机预测社会走向，却仍需要人进入系统，记录偏差、执行干预。观测师首次接入时因过载失忆，只能从机关的手册和 R 的反馈拼出任务全貌。</p><h3>把计算机硬件变成地形</h3><p>散热区的风道会干扰推进，驾驶者必须修正喷口。临时记忆区会重组街区，永久存储区却留有旧档案。两个区域对同一件事的记录可能不同。</p></div></div></section>
 <section><small>输入设计示意</small><h2>一次侧向推进如何发生</h2><div className="obsControls"><div><h3>左手 · 选择动作</h3><div><kbd>T</kbd> <kbd>2</kbd> <kbd>F</kbd></div><p>推进系统 → 高推力档 → 执行</p></div><div><h3>右手 · 给定方向</h3><div className="obsStick" aria-label="摇杆从中心向右上偏转">↗</div><p>拖动鼠标偏转喷口，按键锁定目标。</p></div><div><h3>机载系统 · 执行</h3><p>机身持续朝向锁定目标，推进器沿指定方向加速。操纵杆回中后仍有惯性，需要反向推力制动。</p></div></div></section>
 <section><small>美术风格示意</small><h2>机库的尺度，终端的密度</h2><div className="obsBoard">{references.slice(0,2).map(item=><Reference key={item[0]} item={item}/>)}</div><p>场景以重复的工业结构表现模拟城市的尺度；驾驶界面将系统状态置于左侧、喷口反馈置于右侧，底部保留指令行。上图为美术方向参考。</p></section>
 <section><small>多周目设置示意</small><h2>三次悲剧留下打开真结局的条件</h2><div className="obsRoutes">{[['O','首次观测','依照手册行动，接受机关的解释。'],['A','再次接入','对照旧记录，发现任务中的矛盾。'],['B','第三次观测','追查未公开指令，辨认机关的意图。']].map(([key,title,body])=><div key={key}><strong>{key}</strong><h3>{title}</h3><p>{body}</p></div>)}</div><div className="obsGate">↓　三线经历与信息汇合</div><div className="obsEnding"><b>X · 解决关键矛盾</b> → <b>C · 真结局</b></div><p>玩家可以记住上一周目的隐藏指令，提前尝试新的操作。进入真结局还需满足三线经历的验证条件。存档在故事内对应向机关提交记录，读档则是恢复历史观测状态。</p></section>
 <section><small>参考游戏</small><h2>从驾驶动作到玩家记忆</h2><p>《Steel Battalion（铁骑）》的专用控制台提供了操控起点：按键的位置与操作次序本身就能传达驾驶感。本案尝试将这种操作规程移到普通键鼠上。</p><div className="obsBoard">{references.slice(2).map(item=><Reference key={item[0]} item={item}/>)}</div><p>参考截图来自各游戏官方 Steam 商店，点击图片可查看出处。</p></section>
 </div>
}

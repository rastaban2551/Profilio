/** @jsx localizedElement */
import {localizedElement} from './locale.js';
import React,{useState} from 'react';

const folder='/media/guidian/';
const chapters=[['research','调研'],['sketch','草图'],['prototype','交互原型'],['scenes','使用场景'],['comic','SF 原型漫画']];
function Chapter({index,title,copy,children}){
 const [id,label]=chapters[index];
 return <section className="aexsChapter" id={id}><div className="aexsCopy"><div><small>{label}</small><h2>{title}</h2></div><div>{copy}</div></div>{children}</section>
}
function Gallery({images}){
 return <div className={'aexsPhotos photos'+(images.length===2?2:3)}>{images.map(([file,caption])=><figure key={file}><a href={folder+file} target="_blank" rel="noreferrer"><img loading="lazy" decoding="async" src={folder+file.replace(/\.[^.]+$/,'.webp')} alt={caption}/></a><figcaption>{caption}</figcaption></figure>)}</div>
}
export default function GuidianCase(){
 const [local,setLocal]=useState(false);
 return <><p className="aexsIntro">进了正确的车站，仍可能在换乘路口走错，或登上开往另一方向的车厢。GUIDIAN 将一次出行拆成<strong>站外、入站、站内</strong>三个阶段，把导航细化到<strong>下一个路口和目标车厢</strong>。</p>
 <img className="caseCover" fetchPriority="high" src={folder+'image26.webp'} alt="列车、候车乘客与站台的轴测场景"/>
 <nav className="aexsIndex">{chapters.map(([id,name])=><a key={id} href={'#'+id}>{name}</a>)}</nav>
 <Chapter index={0} title="地上有箭头，为什么还会走错？" copy={<><p>站内实拍记录了彩色地贴、检票设备和站台边缘的标线。旅客要把<strong>脚下的箭头</strong>与<strong>票面上的目的地</strong>对应起来，还要在人流中判断何时转向。</p><p>调研把困难归纳为读票、辨路和带行李换乘。第一次来访的人尤其需要知道，眼前的闸口是否通往自己的线路，以及进站后还要走多远。</p></>}>
 <Gallery images={[[ 'image7.jpeg','线路颜色和箭头集中在脚下'],['image8.jpeg','进站时面对的检票设备'],['image9.png','人流穿过地面导向带']]}/></Chapter>
 <Chapter index={1} title="从手中的导览卡，到车站里的定位节点" copy={<><p>早期草图尝试把<strong>电子墨水显示</strong>放进交通卡，旅客掏出卡片即可查看信息。大阪世博会的互动展项则提供了另一条思路：提示也可以随人的位置出现。</p><p>第二轮设计将范围扩展到整座车站。方案设想在入口、楼梯、路口与站台设置<strong>位置感知节点</strong>，由站内系统结合目的地更新下一步指引。</p></>}>
 <Gallery images={[[ 'image15.png','早期导览卡外形与信息显示草图'],['image16.png','面向外地旅客的导览卡构想']]}/></Chapter>
 <Chapter index={2} title="从选择目的地，到路口前的最后 12 米" copy={<p>首次进入原型时先设置<strong>乘车偏好</strong>，再从东京站首页选择目的地。导航将<strong>转向距离、站内位置与行进状态</strong>放在同一屏，让乘客边走边确认。选择列车目的地还可体验车厢引导。</p>}>
 <div className="guidianTabs">{['Figma 原型','本地交互版'].map((label,i)=><button key={label} aria-pressed={local===Boolean(i)} onClick={()=>setLocal(Boolean(i))}>{label}</button>)}</div>
 <iframe className="guidianFrame" title="GUIDIAN 东京站交互原型" loading="lazy" allowFullScreen src={local?folder+'demo.html':'https://embed.figma.com/proto/lOiOYXuiaaQl1PqB3lU9d6/GUIDIAN?node-id=11-2&starting-point-node-id=11%3A2&embed-host=share'}/>
 <div className="guidianPhones"><Gallery images={[[ 'device1.png','初次设置 · 确认乘车偏好'],['device0.png','东京站首页 · 输入目的地'],['device2.png','路口指引 · 12 米后左转']]}/></div></Chapter>
 <Chapter index={3} title="同一段行程，三个不同的判断" copy={<p><strong>站外</strong>需要从商业设施找到入口；<strong>入站</strong>时要核对检票方向；抵达<strong>站台</strong>后，还要沿候车区找到对应车厢。三幅 2.5D 场景把提示放回旅客实际经过的位置。</p>}>
 <Gallery images={[[ 'scene-outside.png','站外 · 穿过商业街区找到入口'],['scene-gates.png','入站 · 通过对应闸机'],['image26.png','站内 · 沿站台找到候车位置']]}/></Chapter>
 <Chapter index={4} title="如果车上有人倒下，谁能找到他？" copy={<p>这组<strong>SF原型</strong>把问题从日常找路推到紧急求助。漫画设想，当乘客突发不适，站内定位能否把<strong>出事的车厢</strong>告诉愿意响应的医护人员？以下选取原稿六页，按故事顺序阅读。</p>}>
 <Gallery images={[[ 'image27.png','01 · 人群中的乘客'],['image28.png','02 · 进入列车'],['image29.png','03 · 车厢内突发不适'],['image31.png','04 · 求助信息传出'],['image32.png','05 · 医护人员赶往现场'],['image34.png','06 · 在现场施救']]}/></Chapter></>
}

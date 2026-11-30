/** @jsx localizedElement */
import {localizedElement} from './locale.js';
import React from 'react';

const chapters = [
  ['research', '预调研', '从独居青年的电脑桌出发',
    '在小黑盒的桌面分享中，电脑桌既是工作区，也是玩家花时间布置的私人空间。预调研将使用场景收窄到家庭办公桌和游戏桌，关注一个具体问题：当人长时间独处时，桌上的设备怎样主动发起一次交流？',
    [['desk','小黑盒桌面分享之一'],['desk-5','小黑盒桌面分享之二'],['desk-6','小黑盒桌面分享之三']]],
  ['position', '产品定位', '让助手能走近使用者',
    '调研对照了 Google Nest Hub、Apple HomePod 和 Amazon Alexa。团队认为，语音回答与屏幕显示能传递信息，但很少让人感到设备主动靠近。因此方案把全屋设备与电源控制留给固定控制台，让移动助手通过桌面寻路、移动和表情显示发起互动。',
    [['nest','Google Nest Hub'],['homepod','Apple HomePod'],['alexa','Amazon Alexa']]],
  ['sketches', '草图', '同一个助手，两种复古造型',
    '磁带朋克方向以方正的 CRT 显示器、米色塑料和有段落感的按键为线索。原子朋克方向则尝试圆润外壳、镀铬表面和仪表。终稿采用前一种方向，把小屏幕做成移动助手的脸。',
    [['first-sketch','磁带朋克 · 草图'],['first-concept','磁带朋克 · 概念效果图'],['second-sketch','原子朋克 · 草图'],['second-concept','原子朋克 · 概念效果图'],['final-sketch','最终草图']]],
  ['development', '过程', '从草图里的按钮到手能触到的面板',
    '通过建模安排面板上的实体控件，再拆开模型查看各部件的装配位置。控制台选择镀铬合金控制元件，助手则围绕 CRT 风格显示屏和麦克纳姆轮展开设计。',
    [['cad','前期建模过程'],['parts','模型拆解']]],
  ['model', '模型', '把控制台与移动助手拆开看',
    '两组三视图分别交代控制台斜面和助手机身的轮廓。人机工程图补充了使用者与设备之间的位置关系。',
    [['console','控制台三视图'],['assistant','桌面助手三视图'],['ergonomics','人机工程图']]],
  ['render','渲染与功能模型','从整套外观到桌面样机',
    '渲染图展示控制台的实体按键和助手的绿色表情屏。两张样机实拍呈现了外壳下的支架、轮组和连接件。',
    [['render','ITM 3000 套件渲染'],['physical0','功能模型的结构与连接件'],['physical1','桌面上的功能模型']]],
  ['boards','设计版面','设计说明与使用指南','',
    [['design-board','设计说明与设计要点'],['guide-board','套件使用指南与草图迭代']]]
];

export default function ItmCase() {
  return <>
    <p className="aexsIntro">ITM 3000 为独居青年的电脑桌设计。<strong>固定控制台</strong>集中设备操作，<strong>移动助手</strong>通过位置和屏幕表情回应使用者。</p>
    <img className="caseCover" src="/media/itm/scene.webp" alt="ITM 3000 控制台和移动助手的桌面场景效果图"/>
    <nav className="aexsIndex" aria-label="ITM 3000 项目章节">{chapters.map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>
    {chapters.map(([id,label,title,body,photos])=><section className="aexsChapter itmChapter" id={id} key={id}>
      <div className="aexsCopy"><div><small>{label}</small><h2>{title}</h2></div>{body && <p>{body}</p>}</div>
      {id==='research' ? <div className="itmResearch">
        <figure><div className="itmDeskPhotos">{photos.map(([file,caption])=><img key={file} loading="lazy" src={'/media/itm/'+file+'.webp'} alt={caption}/>)}</div><figcaption>小黑盒用户分享的三组电脑桌面</figcaption></figure>
        <aside><h3>预调研结论</h3><dl>
          <dt>用户需求</dt><dd>独居青年的电脑桌兼具工作与娱乐用途。除了设备是否好用，调研还关注日常独处时的情感支持。</dd>
          <dt>竞品观察</dt><dd>Nest Hub、HomePod 和 Alexa 主要通过语音或屏幕回应指令。团队由此提出，设备能否主动走近使用者？</dd>
          <dt>设计方向</dt><dd>把家居和电源控制留在固定控制台，让小助手在桌面移动，用距离变化和屏幕表情发起交流。</dd>
        </dl></aside>
      </div> : <div className={'aexsPhotos photos'+photos.length}>{photos.map(([file,caption])=><figure key={file}>
        <img loading="lazy" src={'/media/itm/'+file+'.webp'} alt={caption}/><figcaption>{caption}</figcaption>
      </figure>)}</div>}
    </section>)}
  </>;
}

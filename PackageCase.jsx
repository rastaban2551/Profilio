/** @jsx localizedElement */
import {localizedElement} from './locale.js';
import React from 'react';

const sections = [
  ['research', '调研', '从一盒伴手礼，到一个人也愿意尝的爽面',
    <>调研中的缙云爽面多以手提礼盒、多层抽屉和大分量呈现。对照拉面说和空刻意面，我们发现，配齐面和浇头，就能把购买理由从送礼延伸到<strong>在家做一碗地方料理</strong>。因此我们提出小分量尝鲜装，并从产品名字里寻找能让初次购买者记住它的字。</>,
    [[9,'原有产品包装'],[18,'竞品研究 · 拉面说'],[21,'竞品研究 · 空刻意面']]],
  ['iteration','迭代过程','为什么是“爽”？',
    <>“爽”本来就在缙云爽面的名字里，读起来也是吃到爽滑面条时自然脱口而出的感叹。我们在它前面加上<strong>“人人”</strong>，把一个人的口感变成两个人对坐分享的画面。早期草图直接把面碗和汉字叠在一起；后续推演逐步简化字形，把笔画拉长、弯折、交织，让线条本身表现手工抻面的韧劲。定稿再抽出“爽”字里的<strong>交叉笔画</strong>，放大到盒面边缘。远看是橙白交织的纹样，近看能读出品牌名。</>,
    [[28,'从单个“爽”字起笔'],[26,'面条、面碗与字形的组合'],[38,'连续线条的字标推演'],[41,'橙色字标的比例比较']]],
  ['mockup','草模','先用白纸折出盒型',
    <>纸样把平面的刀线变成立体盒身。沿折线收起侧壁，再观察弧形盖片闭合时的搭接位置，为后续安排盒面图形提供参照。</>,
    [['mock','白模打样 · 弧形盖片与侧壁'],['mock-detail.png','白模打样 · 盖片搭接实拍']]],
  ['renders','效果图','让“爽”的笔画跨过包装边缘',
    <>外盒用<strong>活力橙和奶油白</strong>放大字标的交织纹理。内包装延续同一组线条，再用绿色、黄色和橙红色区分口味。大小不同的面包与料包摆在一起时，仍能辨认出同一个品牌。</>,
    [[49,'外盒组合陈列'],[50,'盒型与连续纹样'],[51,'不同口味的内包装'],[52,'分装后的系列组合']]],
  ['dielines','刀版图','把图形落到每一个印刷面',
    <>外包装展开后可以对照正反两面的印刷安排。五份内包装分别展示面和配料的版式，便于查看折叠前的文字方向与图案边界。</>,
    [[55,'外包装展开 · 正面'],[56,'外包装展开 · 反面'],[61,'内包装 · 酸菜笋丝'],[62,'内包装 · 黄花菜肉酱'],[63,'内包装 · 油焖小笋'],['mushroom-dieline.png','内包装 · 美味菌菇'],['noodle-horizontal','内包装 · 爽面'],['brand-variants.png','品牌字标 · 正色与反白']]],
  ['fold','包装使用示意','从展开纸板到成盒',
    <>跟随折叠顺序，观察盒壁如何立起、盖片如何扣合。</>,
    [['fold.gif','包装盒折叠演示']]],
  ['posters','推广海报','把“爽”带到包装之外',
    <>第一组海报放大橙白字形，把交织的面条线与口号排在一起。第二组把长面置于山水之间，用面条的尺度和垂坠感唤起对缙云的联想。</>,
    [[75,'字体海报 · 一'],[76,'字体海报 · 二'],[77,'山水海报 · 一'],[78,'山水海报 · 二']]]
];

function Gallery({photos, hero=false}) {
  return <div className={'shuangGallery'+(hero?' shuangHero':'')}>{photos.map(([file,caption])=>{
    const src='/media/shuang/'+file+(String(file).includes('.')?'':'.webp');
    return <figure key={file}><a href={src} target="_blank" rel="noreferrer"><img src={src} loading={hero?'eager':'lazy'} alt={caption}/></a><figcaption>{caption}</figcaption></figure>;
  })}</div>;
}

export default function PackageCase(){
  return <>
    <p className="aexsIntro">从一口面的爽滑，到货架上一眼可认的<strong>“爽”字</strong>。我们为缙云县臻浙食品有限公司设计了爽面与配料的系列包装。</p>
    <Gallery hero photos={[[46,'礼盒与配料套装'],[47,'礼盒系列陈列'],[48,'面与浇头的组合']]} />
    <nav className="aexsIndex" aria-label="人人爽项目章节">{sections.map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>
    {sections.map(([id,label,title,body,photos])=><section className="aexsChapter shuangSection" id={id} key={id}>
      <div className="aexsCopy"><div><small>{label}</small><h2>{title}</h2></div><p>{body}</p></div>
      <Gallery photos={photos}/>
    </section>)}
    <p className="methods">项目设计 · 赵天瑞、陈德望</p>
  </>;
}

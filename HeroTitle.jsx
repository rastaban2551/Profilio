/** @jsx localizedElement */
import {localizedElement, translate} from './locale.js';
import React, {useEffect, useRef} from 'react';

export default function HeroTitle() {
  const stage = useRef(null);
  const cursor = useRef(null);
  useEffect(() => {
    const root = stage.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let generation = 0;
    const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

    async function play() {
      const run = ++generation;
      const alive = () => run === generation;
      await document.fonts.load('700 100px Shuhei');
      if (!alive()) return;
      const pen = document.createElement('canvas').getContext('2d');
      pen.font = '700 100px Shuhei';
      const width = text => pen.measureText(text).width / 100;
      const caret = cursor.current;
      function mark(node) {
        const x = node ? Number(node.dataset.x) + width(node.textContent) : 0;
        const y = node ? Number(node.dataset.y) : 0;
        caret.style.transform = 'translate('+x+'em,'+y+'em)';
      }
      function place(node,x,y) {
        node.dataset.x = x;
        node.dataset.y = y;
        node.style.transform = 'translate('+x+'em,'+y+'em)';
      }
      function glyph(char,x,y) {
        const node = document.createElement('span');
        node.textContent = char;
        root.append(node);
        place(node,x,y);
        return node;
      }
      async function type(word,y) {
        const row = [];
        for(let i=0; i<word.length && alive(); i++) {
          const node = glyph(word[i],width(word.slice(0,i)),y);
          row.push(node);
          mark(node);
          if(!reduced.matches) await wait(100);
        }
        return row;
      }
      while(alive()) {
        root.replaceChildren();
        const top = await type('DESIGN',0);
        if(!alive()) return;
        top.forEach((node,i)=>place(node,width('DESIGN'.slice(0,i)),-1));
        mark(top.at(-1));
        if(!reduced.matches) await wait(480);
        if(!alive()) return;
        const bottom = await type('EMOTION.',0);
        if(!alive()) return;
        const copies = [];
        for(const [word,row,y] of [['DESIGN',top,-1],['EMOTION.',bottom,0]]) {
          for(const char of 'IN') {
            const i = word.indexOf(char);
            row[i].classList.add('ink');
            const node = glyph(char,width(word.slice(0,i)),y);
            node.classList.add('ink');
            copies.push(node);
          }
        }
        if(!reduced.matches) await wait(1000);
        if(!alive()) return;
        top.forEach((node,i)=>place(node,width('DESIGN'.slice(0,i)),-2));
        copies.forEach((node,i)=>place(node,i%2?width('I'):0,-1));
        if(!reduced.matches) await wait(560);
        if(!alive()) return;
        root.querySelectorAll('.ink').forEach(node=>node.classList.remove('ink'));
        copies.slice(2).forEach(node=>node.remove());
        if(reduced.matches) return;
        await wait(1500);
        const letters=[...top,...copies.slice(0,2),...bottom];
        while(letters.length && alive()) {
          letters.pop().remove();
          mark(letters.at(-1));
          await wait(55);
        }
        if(!alive()) return;
        const signature = [];
        for (const [row,line] of ['TIANRUI','ZHAO',translate('概念设计/交互设计')].entries()) {
          signature.push(...await type(line,row-2));
          if(!alive()) return;
        }
        await wait(1550);
        while(signature.length && alive()) {
          signature.pop().remove();
          mark(signature.at(-1));
          await wait(55);
        }
      }
    }
    play();
    reduced.addEventListener('change',play);
    return ()=>{generation++;reduced.removeEventListener('change',play)};
  },[]);
  return <h1 className="heroTitle" aria-label="DESIGN IN EMOTION. TIANRUI ZHAO 概念设计/交互设计"><span ref={stage} aria-hidden="true" className="typeStage"/><i className="liveCaret heroCaret" ref={cursor} aria-hidden="true"/></h1>;
}

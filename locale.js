import React from 'react';
import english from './english.json';
import japanese from './japanese.json';

let language='zh';
try { language=localStorage.getItem('portfolio-language') || 'zh'; } catch {}
const dictionary={en:english,ja:japanese}[language];
if (dictionary) {
  document.documentElement.lang=language;
  document.title=language==='ja'?'趙天瑞 インタラクションとコンセプトデザイン':'Tianrui Zhao · Interaction & Concept Design';
}
const phrases=Object.keys(dictionary || {}).sort((a,b)=>b.length-a.length);
const escapePattern=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const pattern=dictionary && new RegExp(phrases.map(escapePattern).join('|'),'g');
export function translate(value) {
  if (!dictionary || typeof value!=='string') return value;
  return dictionary[value] ?? value.replace(pattern,match=>dictionary[match]);
}

export function localizedElement(type, props, ...children) {
  if (dictionary && typeof type === 'string') {
    props = {...props};
    for (const key of ['alt','title','aria-label']) {
      if (key in props) props[key]=translate(props[key]);
    }
    children=children.map(translate);
  }
  return React.createElement(type,props,...children);
}

export function LanguageButton() {
  const menu=React.useRef(null);
  React.useEffect(()=>{
    const closeOutside=event=>{
      if (!menu.current.contains(event.target)) menu.current.open=false;
    };
    const escape=event=>{
      if (event.key==='Escape' && menu.current.open) {
        event.preventDefault();
        menu.current.open=false;
        menu.current.querySelector('summary').focus();
      }
    };
    document.addEventListener('pointerdown',closeOutside);
    document.addEventListener('keydown',escape,true);
    return ()=>{
      document.removeEventListener('pointerdown',closeOutside);
      document.removeEventListener('keydown',escape,true);
    };
  },[]);
  return React.createElement('details',{className:'languageControl',ref:menu,
    onBlur:event=>{if(!event.currentTarget.contains(event.relatedTarget)) menu.current.open=false;}},
    React.createElement('summary',null,'LANGUAGE'),
    React.createElement('div',{className:'languageOptions'},
      [['zh','中文'],['en','English'],['ja','日本語']].map(([code,name])=>
        React.createElement('button',{key:code,type:'button',lang:code,'aria-pressed':code===language,
          onClick:()=>{
            menu.current.open=false;
            if(code===language)return;
            localStorage.setItem('portfolio-language',code);
            location.reload();
          }
        },name)))
  );
}

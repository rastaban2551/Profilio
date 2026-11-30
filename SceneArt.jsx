/** @jsx localizedElement */
import {localizedElement} from './locale.js';
import React,{useEffect,useRef} from 'react';

// Focal regions are measured on the supplied screenshots, in image coordinates.
const regions=[
 [.19,.32,.33,.56],[.51,.53,.65,.52],[.48,.65,.34,.56],
 [.49,.59,.49,.46],[.67,.5,.58,.53],[.51,.53,.61,.60],
 [.82,.47,.24,.49],[.5,.50,.57,.62],[.58,.55,.59,.5]
];
export default function SceneArt({index}){
 const ref=useRef(null);
 useEffect(()=>{
   const canvas=ref.current,ctx=canvas.getContext('2d',{willReadFrequently:true});
   const img=new Image();let alive=true;
   img.onload=()=>{
     if(!alive)return;
     const w=960,h=Math.round(w*img.height/img.width);
     canvas.width=w;canvas.height=h;
     ctx.drawImage(img,0,0,w,h);
     const frame=ctx.getImageData(0,0,w,h),px=frame.data,light=new Float32Array(w*h);
     for(let n=0;n<light.length;n++)light[n]=(px[n*4]*.3+px[n*4+1]*.56+px[n*4+2]*.14)/255;
     const [cx,cy,rx,ry]=regions[index];
     for(let y=0;y<h;y++)for(let x=0;x<w;x++){
       const n=y*w+x,v=light[n];
       const edge=Math.abs(v-light[y*w+Math.max(0,x-2)])+Math.abs(v-light[Math.max(0,y-2)*w+x]);
       const focus=Math.exp(-1.2*(((x/w-cx)/rx)**2+((y/h-cy)/ry)**2));
       const tone=Math.min(1,edge*2.7+Math.floor(v*5)/5*.68)*(.16+.84*focus);
       px[n*4]=3+tone*42;px[n*4+1]=10+tone*206;px[n*4+2]=14+tone*229;
     }
     ctx.putImageData(frame,0,0);
     if(index===4 || index===1){
       // Fade from the actual picture edge, including when object-fit adds side margins.
       const fade=index===1 ? ctx.createLinearGradient(w,0,w*.68,0) : ctx.createLinearGradient(0,0,w*.35,0);
       fade.addColorStop(0,'transparent');
       fade.addColorStop(1,'black');
       ctx.globalCompositeOperation='destination-in';
       ctx.fillStyle=fade;
       ctx.fillRect(0,0,w,h);
       ctx.globalCompositeOperation='source-over';
     }
   };
   img.src='/media/game-scene-'+index+'.webp';
   return ()=>{alive=false};
 },[index]);
 return <canvas className="sceneArt" aria-hidden="true" ref={ref}/>;
}


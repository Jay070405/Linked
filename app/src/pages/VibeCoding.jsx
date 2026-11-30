import {useEffect, useRef, useState, useCallback} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import ShapeGrid from '../components/react-bits/ShapeGrid';
import ScrollReveal from '../components/react-bits/ScrollReveal';
import PixelSwap from '../components/react-bits/PixelSwap';
import TextType from '../components/react-bits/TextType';
import {createSphereGallery} from './sphereGallery';
import {transitionMark} from './projectTransitionProbe';
import './vibecoding.css';
gsap.registerPlugin(ScrollTrigger);
const cover='/assets/vibecoding/field01-poster.webp';
const preview='/assets/vibecoding/field01-exploded.webp';
const featured=[
 {title:'FIELD / 01',href:'/other-project/field01',cover,preview,description:{en:'A camera to turn, take apart, and explore.',zh:'旋转、拆解，用手势探索一台相机。'},alt:{en:'FIELD / 01 — interactive camera',zh:'FIELD / 01 相机交互项目'}},
 {title:'JAY LIN — Brand & Motion',href:'/other-project/jay-lin',cover:'/assets/other-project/jay-lin/identity.png',preview:'/assets/other-project/jay-lin/logo-poster.jpg',description:{en:'A personal identity, a logo in motion, and a portfolio film.',zh:'个人品牌、Logo 动效与作品集展示影片。'},alt:{en:'JAY LIN — brand identity and motion design',zh:'JAY LIN 个人品牌与动态设计'}},
 {title:'一拍一触 — Touch on Beat',href:'/other-project/touch-on-beat',cover:'/assets/other-project/touch-on-beat/cover.webp',preview:'/assets/other-project/touch-on-beat/preview.webp',description:{en:'A UI motion music video: every sung syllable, a touch.',zh:'UI 交互动态 MV：每个唱出的字，都是一次触碰。'},alt:{en:'Touch on Beat — UI motion music video',zh:'一拍一触 UI 交互动态 MV'}},
 {title:'Variables for agents — Launch film',href:'/other-project/variables-for-agents',cover:'/assets/other-project/variables-for-agents/cover.webp',preview:'/assets/other-project/variables-for-agents/preview.webp',description:{en:'A launch film shot almost in one take. How the camera path and the motion blur were built.',zh:'几乎一镜到底的发布短片，讲镜头路径和动态模糊是怎么做的。'},alt:{en:'Variables for agents — launch film',zh:'Variables for agents 宣传片'}},
 {title:'Last 100 Feet — Launch film',href:'/other-project/last-100-feet',cover:'/assets/other-project/last-100-feet/cover.webp',preview:'/assets/other-project/last-100-feet/preview.webp',description:{en:'A launch film whose first version stuttered. How I measured it and re-timed each shot.',zh:'一支发布短片，第一版画面卡顿。讲我怎么测出问题，又怎么逐个镜头重新定速。'},alt:{en:'Last 100 Feet — launch film',zh:'Last 100 Feet 宣传片'}},
 {title:'Common Ground — Launch film',href:'/other-project/common-ground',cover:'/assets/other-project/common-ground/cover.webp',preview:'/assets/other-project/common-ground/preview.webp',description:{en:'A launch film reviewed six times, from 58 to 87. What each review found and what I changed.',zh:'一支评审了六轮的发布短片，分数从 58 到 87。每轮发现了什么、改了什么。'},alt:{en:'Common Ground — launch film',zh:'Common Ground 宣传片'}},
 {title:'Hako — SaaS launch film',href:'/other-project/hako',cover:'/assets/other-project/hako/cover.webp',preview:'/assets/other-project/hako/preview.webp',description:{en:'A launch film cut to a song, with 82 recorded sounds. How the picture was fitted to the music.',zh:'按一首歌剪的发布短片，配了 82 个录音音效。讲画面怎么对上音乐。'},alt:{en:'Hako — SaaS launch film',zh:'Hako SaaS 发布短片'}},
 {title:'Data Hall',href:'/other-project/data-hall',cover:'/assets/other-project/data-hall/cover.webp',preview:'/assets/other-project/data-hall/preview.webp',description:{en:'An AI data hall builds itself from its floor plan as you scroll, then the camera goes down to one GPU die. Drawn live in the browser.',zh:'随着滚动，一间 AI 机房从平面图开始盖起来，镜头再一路深入到一颗 GPU 裸片。画面全部在浏览器里实时绘制。'},alt:{en:'Data Hall — 3D film of an AI data hall',zh:'Data Hall AI 机房 3D 影片'}},
 {title:'霜环 · 环冕 — First Ignition',href:'/other-project/frost-ring',cover:'/assets/other-project/frost-ring/cover.webp',preview:'/assets/other-project/frost-ring/preview.webp',description:{en:'A CG short made in Blender with Claude and Gemini: a ring world 60 km across fires its ark for the first time. Eight shots, 50 seconds.',zh:'和 Claude、Gemini 在 Blender 里合作的 CG 短片：一座 60 公里宽的环形世界，第一次为方舟点火。8 个镜头，50 秒。'},alt:{en:'霜环 · 环冕 (First Ignition) — CG short film',zh:'霜环 · 环冕 CG 短片'}},
 {title:'凝结井 — Condensation Well',href:'/other-project/condensation-well',cover:'/assets/other-project/condensation-well/cover.webp',preview:'/assets/other-project/condensation-well/preview.webp',description:{en:'A shaft built to make rain, then the same shots taken apart into wireframe, normals and clay. Blender, 38 seconds.',zh:'一口人工造雨的竖井，再把同样的镜头拆成线框、法线和白模。Blender，38 秒。'},alt:{en:'凝结井 (Condensation Well) — CG short film',zh:'凝结井 CG 短片'}},
];
const count=String(featured.length).padStart(2,'0');
const projects=Array.from({length:12},(_,i)=>({number:String(i+1).padStart(2,'0'),ready:i<featured.length,shape:['wide','brand','small','wide','square','portrait','wide','small','square','wide','portrait','square'][i],...featured[i]}));

export default function VibeCoding({lang,reduced,onNavigate,onOpenProject,onProjectIntent,isOpening}){
 const root=useRef(null),wall=useRef(null),openRef=useRef(null),gridScroll=useRef(0);
 const [webgl,setWebgl]=useState(null),[hovered,setHovered]=useState(null),[focused,setFocused]=useState(null);
 const en=lang==='en';
 const renderGrid=useCallback(state=>wall.current?.setGridState(state),[]);
 const openCard=useCallback(element=>{
  const href=element.getAttribute('href');
  if(!href)return;
  if(element.dataset.number!=='01'||reduced||!onOpenProject){onNavigate(href);return;}
  transitionMark('click');
  const rect=element.getBoundingClientRect();
  const capture=wall.current?.capture(element)||{image:cover,rect:{left:rect.left,top:rect.top,width:rect.width,height:rect.height}};
  transitionMark('capture');
  onOpenProject(capture);
 },[reduced,onOpenProject,onNavigate]);
 openRef.current=openCard;
 useEffect(()=>{
  if(hovered!=='01'&&focused!=='01')return;
  const timer=setTimeout(()=>onProjectIntent?.(),120);return()=>clearTimeout(timer);
 },[hovered,focused,onProjectIntent]);
 useEffect(()=>{
  if(reduced){setWebgl(false);return;}
  setWebgl(null);
  const element=root.current;
  wall.current=createSphereGallery(element,{onReady:setWebgl,onOpen:el=>openRef.current(el),scrollOffsetRef:gridScroll});
  if(!wall.current)setWebgl(false);
  const enter=e=>setHovered(e.detail.number);
  element.addEventListener('vibe:surface-hover',enter);
  return()=>{element.removeEventListener('vibe:surface-hover',enter);wall.current?.dispose();wall.current=null;};
 },[reduced,lang]);
 useEffect(()=>{wall.current?.setPaused(isOpening);},[isOpening,reduced,lang]);
 useEffect(()=>{
  if(reduced||webgl!==false)return;
  const context=gsap.context(()=>{
   const scroller=root.current.closest('.portfolio-page-viewport');
   gsap.set('.vc-project',{opacity:0,y:45});
   ScrollTrigger.batch(root.current.querySelectorAll('.vc-project'),{scroller,start:'top 98%',once:true,interval:.1,onEnter:batch=>gsap.to(batch,{opacity:1,y:0,duration:1.3,stagger:.12,ease:'elastic.out(1,.75)'})});
  },root);
  return()=>context.revert();
 },[reduced,webgl]);
 const click=event=>{
  if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();openCard(event.currentTarget);
 };
 return <div ref={root} className={'vc-gallery'+(reduced?' vc-still':'')} data-nav-tone="light">
  <div className="vc-shape-source" aria-hidden="true"><ShapeGrid direction="up" speed={.13} squareSize={76} borderColor="#1111110e" hoverFillColor="#88888820" hoverTrailAmount={5} eventSourceRef={root} scrollOffsetRef={gridScroll} externalRenderer={webgl?renderGrid:undefined} reduced={reduced}/></div>
  <header className="vc-heading">
   <div className="vc-kicker"><span>03 / OTHER PROJECT</span><span>IDEAS IN PLAY · 2026</span></div>
   <div className="vc-heading-line"><h1 aria-label="Other Project.">{reduced?'Other Project.':<TextType text="Other Project." as="span" typingSpeed={105} initialDelay={260} loop={false} cursorCharacter="_" cursorBlinkDuration={.7}/>}</h1>
    <ScrollReveal key={lang} reduced={reduced} containerClassName="vc-intro" as="p">{en?'Identity, motion, and things to play with.':'品牌、动效，以及可以玩的想法。'}</ScrollReveal></div>
   <div className="vc-gallery-index"><span>{en?`${count} PROJECTS / MORE TO COME`:`${count} 个作品 / 持续探索`}</span><span>{en?'SCROLL INTO THE PROJECTS':'滚动，探索作品'} <b>↓</b></span></div>
  </header>
  <section className="vc-grid" aria-label={en?'Other projects':'其他作品'}>
   {projects.map((project,index)=>{
    const Tag=project.ready?'a':'div',active=hovered===project.number||focused===project.number;
    const first=project.ready?<img src={project.cover} alt={project.alt[lang]} fetchPriority={index===0?'high':undefined}/>:<div className="vc-blank"><span>+</span></div>;
    const second=project.ready?<img src={project.preview} alt=""/>:<div className="vc-soon"><span>Coming soon</span><small>{en?'An idea is taking shape.':'下一个想法，正在发生。'}</small></div>;
    return <article className={`vc-project vc-${project.shape} vc-slot-${index}`} key={project.number}>
     <Tag className={'vc-paper'+(project.ready?' vc-live':' vc-empty')} data-number={project.number} data-note={en?'An idea is taking shape.':'下一个想法，正在发生。'}
      href={project.href} onClick={project.ready?click:undefined} tabIndex={project.ready?undefined:0}
      onPointerEnter={()=>{if(!webgl)setHovered(project.number);}} onPointerLeave={()=>{if(!webgl)setHovered(null);}}
      onFocus={()=>setFocused(project.number)} onBlur={()=>setFocused(null)}
      aria-label={project.ready?(en?'Open ':'打开 ')+project.alt[lang]:`Experiment ${project.number} — Coming soon`}
      data-cover={project.cover} data-preview={project.preview}>
      <PixelSwap firstContent={first} secondContent={second} active={active} trigger="manual" textureMode={webgl} reduced={reduced} pixelSize={48} pixelScale={.16} duration={1150} pixelDuration={460} pattern="diagonal" randomness={.7} aspectRatio="auto"/>
     </Tag>
     <div className="vc-caption-wrap"><div className="vc-caption"><h2><ScrollReveal reduced={reduced} as="span">{project.title||`Experiment ${project.number}`}</ScrollReveal></h2><span>{project.ready?'2026 · ↗':'—'}</span></div>
      {project.ready&&<ScrollReveal reduced={reduced} as="p" containerClassName="vc-description">{project.description[lang]}</ScrollReveal>}
     </div>
    </article>;
   })}
  </section>
  <footer className="vc-footer"><span>JAY LIN / OTHER PROJECT</span><ScrollReveal reduced={reduced} as="p">{en?'Always a work in progress.':'新的想法，还会继续。'}</ScrollReveal><span>01 — 12</span></footer>
 </div>;
}

import {useEffect,useRef,useState} from 'react';
import './brand-motion.css';
import './touch-on-beat.css';
import './cg-film.css';

// Blender CG shorts on Other Project, one page each, laid out like Touch on Beat: the film, its frames, notes.
// Both films are silent, so the site's music is left alone while they play.
const FILMS={
 'frost-ring':{
  title:'霜环 · 环冕',subtitle:['First','ignition.'],kicker:'CG FILM / BLENDER 5.3',accent:'#2fa7b8',
  media:'/assets/other-project/frost-ring',file:'frost-ring.mp4',ratio:'1920 / 804',duration:'00:50',spec:'1920 × 804 / 24 FPS',
  label:{en:'CG SHORT FILM',zh:'CG 短片'},
  making:{href:'https://github.com/Jay070405/blender-ai-director',label:{en:'How it was made',zh:'制作方法'}},
  intro:{en:'An ice giant, its ring of ice, and a ring world 60 km across parked at the ring’s outer edge. At sunrise a beam runs from the research tower into the fusion core, and the ark the world was built for fires for the first time. No dialogue.',zh:'一颗冰巨星和它的冰环，冰环外缘停着一座 60 公里宽的环形世界。清晨，一道光从研究院的塔尖射进聚变核，这座世界为之而建的方舟第一次点火。全片没有对白。'},
  heading:{en:'Eight shots, hard cuts',zh:'八个镜头，硬切'},
  lede:{en:'Arrival, life, ignition. It opens and closes on the same wide shot; the second time there is a beam in it, and one more star.',zh:'到达、生活、点火。首尾是同一个全景，第二次多了一道光和一颗星。'},
  stills:{
   title:{en:'Shots',zh:'镜头'},count:{en:'08 / SHOTS',zh:'08 / 镜头'},ratio:'1600 / 670',size:[1600,670],
   items:[
    {src:'shot-1.webp',name:{en:'01 Ice ring at dawn',zh:'01 冰环晨光'},meta:'50MM · 4 S'},
    {src:'shot-2.webp',name:{en:'02 The whole structure',zh:'02 环冕全景'},meta:'24MM · 8 S'},
    {src:'shot-3.webp',name:{en:'03 Morning in the ring',zh:'03 环内清晨'},meta:'20MM · 7 S'},
    {src:'shot-4.webp',name:{en:'04 The institute',zh:'04 研究院'},meta:'40MM · 6 S'},
    {src:'shot-5.webp',name:{en:'05 Light reaches the core',zh:'05 光到聚变核'},meta:'24MM · 6 S'},
    {src:'shot-6.webp',name:{en:'06 The ark in the ladder',zh:'06 环梯里的巨舰'},meta:'40MM · 8 S'},
    {src:'shot-7.webp',name:{en:'07 Looking up',zh:'07 仰视'},meta:'18MM · 5 S'},
    {src:'shot-8.webp',name:{en:'08 Back to the wide',zh:'08 回到全景'},meta:'24MM · 6 S'},
   ],
  },
  notes:{title:{en:'How it was made',zh:'怎么做的'},items:[
   {title:{en:'Three of us',zh:'分工'},body:{en:'Gemini modelled the detail: the ark, the two gyro rings, the halo ladder and the fusion core, about 3.7 million triangles. Claude built the scene, the lighting, the cameras, the render pipeline and the checks on every pass. I decided how it should look.',zh:'Gemini 做高精度建模：方舟、两个陀螺环、环梯和聚变核，约 370 万个三角面。Claude 负责场景架构、灯光、镜头、渲染管线和每一轮的质检。我负责审美把关。'}},
   {title:{en:'17.6 hours of render',zh:'渲染 17.6 小时'},body:{en:'Cycles, 1,200 frames at 1920 × 804, 96 samples each. The slowest shot was the low flight over the ring city, 83 seconds a frame.',zh:'Cycles，1200 帧，1920 × 804，每帧 96 采样。最慢的是贴着环城低飞的镜头 3，每帧 83 秒。'}},
   {title:{en:'One beam',zh:'一道光'},body:{en:'The beam passes the institute, the core, the ladder and the ark in that order. The sun stays off-frame top left; warm light comes only from the sun and windows, cyan only from energy.',zh:'这道光依次经过研究院、聚变核、环梯和方舟。太阳始终在左上方画外；暖光只来自太阳和窗灯，青光只来自能量。'}},
  ]},
  footer:{en:'One more beam, one more star.',zh:'多了一道光，和一颗星。'},
 },
 'condensation-well':{
  title:'凝结井',subtitle:['Condensation','well.'],kicker:'CG FILM / BREAKDOWN',accent:'#7b8a96',
  media:'/assets/other-project/condensation-well',file:'condensation-well.mp4',ratio:'16 / 9',duration:'00:38',spec:'1920 × 1080 / 24 FPS',
  label:{en:'CG SHORT FILM',zh:'CG 短片'},
  intro:{en:'A shaft built to make rain. A robot arm services the rain rig and a patrol cart runs the ring track; then the same shots come apart into wireframe, normals and clay. Blender 5.3.',zh:'一口人工造雨的竖井。机械臂在检修造雨装置，巡检小车沿环形轨道巡查；后半段把同样的镜头拆成线框、法线和白模。Blender 5.3。'},
  heading:{en:'Film, then breakdown',zh:'成片，再拆开'},
  lede:{en:'The second half shows each pass on its own, then all four side by side on one shot.',zh:'后半段先逐个展示每种画面，最后四种画面在同一个镜头里并排。'},
  stills:{
   title:{en:'Passes',zh:'画面'},count:{en:'04 / STILLS',zh:'04 / 静帧'},ratio:'16 / 9',size:[1280,720],
   items:[
    {src:'pass-wireframe.webp',name:{en:'Wireframe',zh:'线框'},meta:{en:'Structure',zh:'看结构'}},
    {src:'pass-normals.webp',name:{en:'Normals',zh:'法线'},meta:{en:'Colour shows which way each surface faces',zh:'用颜色表示表面朝向'}},
    {src:'pass-clay.webp',name:{en:'Clay',zh:'白模'},meta:{en:'No materials, only form and light',zh:'去掉材质，只看形体和光'}},
    {src:'pass-final.webp',name:{en:'Final',zh:'成片'},meta:{en:'The final render',zh:'最终渲染的画面'}},
   ],
  },
  footer:{en:'A shaft built to make rain.',zh:'一口人工造雨的竖井。'},
 },
};

const text=(value,lang)=>typeof value==='string'?value:value[lang];

export default function CgFilm({lang,onNavigate,slug}){
 const film=FILMS[slug],en=lang==='en',root=useRef(null),[failed,setFailed]=useState(false);
 const src=film.media+'/'+film.file;
 useEffect(()=>{
  const pauseWhenHidden=()=>{if(document.hidden)root.current?.querySelector('video')?.pause();};
  document.addEventListener('visibilitychange',pauseWhenHidden);
  return()=>document.removeEventListener('visibilitychange',pauseWhenHidden);
 },[]);
 return <article ref={root} className="brand-motion-page tob-page cg-page" data-nav-tone="light" style={{'--cg-accent':film.accent,'--cg-ratio':film.ratio,'--cg-still':film.stills.ratio}}>
  <header className="brand-motion-heading">
   <div className="brand-motion-kicker"><a href="/other-project" onClick={event=>{
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();onNavigate('/other-project');
   }}>← Other Project</a><span>{film.kicker}</span></div>
   <div className="brand-motion-title"><h1 lang="zh-CN">{film.title}</h1><p>{film.subtitle[0]} <i>{film.subtitle[1]}</i></p></div>
   <div className="brand-motion-intro"><span>{film.label[lang]}</span><p>{film.intro[lang]}</p></div>
  </header>
  <div className="brand-motion-films">
   <section className="brand-motion-film" aria-labelledby={'film-'+slug}>
    <header><span className="brand-motion-number">01 /</span><div><h2 id={'film-'+slug}>{film.heading[lang]}</h2><p>{film.lede[lang]}</p></div><span className="brand-motion-duration">{film.duration}</span></header>
    <video controls playsInline muted preload="metadata" poster={film.media+'/poster.webp'} aria-label={film.title+(en?' — CG short film':' CG 短片')} onError={()=>setFailed(true)}>
     <source src={src} type="video/mp4"/>
     <a href={src}>{en?'Open video':'打开视频'}</a>
    </video>
    {failed&&<p className="brand-motion-error" role="alert">{en?'The video could not load. Try opening it directly below.':'视频暂时未能加载，请通过下方链接直接打开。'}</p>}
    <div className="brand-motion-film-note"><span>{film.spec} / {en?'SILENT':'无声'}</span><span className="cg-film-links">
     {film.making&&<a href={film.making.href} target="_blank" rel="noopener noreferrer">{film.making.label[lang]} ↗</a>}
     <a href={src} target="_blank" rel="noopener noreferrer">{en?'Open video':'单独打开视频'} ↗</a>
    </span></div>
   </section>
  </div>
  <section className="tob-section" aria-labelledby={'cg-stills-'+slug}>
   <header className="tob-section-head"><h2 id={'cg-stills-'+slug}>{film.stills.title[lang]}</h2><span>{film.stills.count[lang]}</span></header>
   <div className="tob-stills cg-stills">{film.stills.items.map(still=><figure key={still.src}>
    <img src={film.media+'/'+still.src} width={film.stills.size[0]} height={film.stills.size[1]} loading="lazy" decoding="async" alt={film.title+(en?' still: ':'静帧：')+still.name[lang]}/>
    <figcaption><span>{still.name[lang]}</span><span>{text(still.meta,lang)}</span></figcaption>
   </figure>)}</div>
  </section>
  {film.notes&&<section className="tob-section" aria-labelledby={'cg-notes-'+slug}>
   <header className="tob-section-head"><h2 id={'cg-notes-'+slug}>{film.notes.title[lang]}</h2></header>
   <ol className="tob-notes">{film.notes.items.map((note,i)=><li key={i}><span>0{i+1}</span><h3>{note.title[lang]}</h3><p>{note.body[lang]}</p></li>)}</ol>
  </section>}
  <footer className="brand-motion-footer"><span>JAY LIN / {film.subtitle.join(' ').replace(/\.$/,'').toUpperCase()}</span><p>{film.footer[lang]}</p></footer>
 </article>;
}

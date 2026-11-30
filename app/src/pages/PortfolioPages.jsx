import {Component,Suspense,lazy,useEffect,useLayoutEffect,useRef,useCallback} from 'react';
import {preloadField01} from './preloadField01';
import WorkArchive from './WorkArchive';
import WorkDetail from './WorkDetail';
import {productTitle} from '../product/content';
import './portfolio-pages.css';
import {pageLoaders,loadedPages,PRODUCT_TYPES} from './preloadPortfolioPage';
const lazyPages=Object.fromEntries(Object.entries(pageLoaders).map(([type,load])=>[type,lazy(load)]));
const loadField01=pageLoaders.field01;
class PageBoundary extends Component {
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?<div className="portfolio-page-loading"><h1>{this.props.lang==='en'?'The page could not load.':'页面暂时未能加载。'}</h1><button onClick={()=>location.reload()}>{this.props.lang==='en'?'Try again':'重新加载'}</button></div>:this.props.children;}
}
export default function PortfolioPages({page,lang,reduced,onNavigate,onBack,pageScroll,archiveState}){
 const {desk:ArtDesk,systems:SystemsIndex,roco:RocoCase,league:LeagueCase,nexus:NexusCase,maoxianjia:MaoxianjiaCase,model:RocoModel,vibecoding:VibeCoding,'brand-motion':BrandMotion,'touch-on-beat':TouchOnBeat,'product-film':FilmCase,'cg-film':CgFilm,hako:HakoFilm,'data-hall':DataHall,field01:Field01,product:ProductRoute}={...lazyPages,...loadedPages};
 const viewport=useRef(null),cameraHost=useRef(null),en=lang==='en',path=location.pathname;
 const prepareProject=useCallback(()=>{loadField01();preloadField01();},[]);
 useEffect(()=>{
   document.body.classList.add('portfolio-route-open');
   window.dispatchEvent(new Event('journey:jump'));
   document.dispatchEvent(new Event('visibilitychange'));
   return()=>{document.body.classList.remove('portfolio-route-open');document.dispatchEvent(new Event('visibilitychange'));};
 },[]);
 useLayoutEffect(()=>{
   const el=viewport.current;
   el.scrollTop=pageScroll.current.get(path)||0;
   (page.type==='field01'?cameraHost.current:el)?.focus({preventScroll:true});
 },[path,pageScroll]);
 useEffect(()=>{
   const suffix=PRODUCT_TYPES.includes(page.type)?productTitle(page,lang):page.type==='vibecoding'?'Other Project':page.type==='brand-motion'?'Brand & Motion':page.type==='touch-on-beat'?(en?'Touch on Beat':'一拍一触'):page.type==='product-film'?page.name:page.type==='cg-film'?page.name[lang]:page.type==='hako'?'Hako':page.type==='data-hall'?'Data Hall':page.type==='field01'?'FIELD / 01':page.type==='desk'?'Visual Worlds':page.type==='systems'?(en?'Systems design':'系统策划'):page.type==='archive'?(en?'Work archive':'作品档案'):page.type==='art'?(en?page.item.titleEn:page.item.title):page.type==='model'?(en?'Roco · Model lab':'洛克 · 模型实验室'):page.item?.id==='nexus'?(en?'NEXUS · The Island':'NEXUS · 孤岛'):page.item?.id==='league-of-legends'?(en?'League of Legends · Live operations':'英雄联盟 · 长线运营'):page.item?.id==='maoxianjia'?(en?'Maoxianjia · Party game systems':'毛险家 · 派对游戏系统设计'):(en?'Roco Kingdom · Case study':'洛克王国：世界 · 系统策划');
   document.title='JAY LIN — '+suffix;
   return()=>{document.title='JAY LIN — Between rules & wonder · V16';};
 },[page,lang,en]);
 const props={lang,reduced,onNavigate,onBack,onProjectIntent:prepareProject,isOpening:false};
 const cameraActive=page.type==='field01';
 return <><main ref={viewport} className={'portfolio-page-viewport route-'+page.type} id="portfolio-page" tabIndex={-1} inert={cameraActive?true:undefined} aria-hidden={cameraActive?true:undefined} data-nav-tone={['desk','archive','systems'].includes(page.type)?'dark':'light'} aria-label={en?'Portfolio page':'作品集页面'} onScroll={event=>{pageScroll.current.set(path,event.currentTarget.scrollTop);}}>
   <PageBoundary key={path} lang={lang}><Suspense fallback={<div className="portfolio-page-loading" role="status"><span>JAY LIN / PORTFOLIO</span><p>{en?'Unfolding the work…':'正在展开作品…'}</p></div>}>
    {PRODUCT_TYPES.includes(page.type)?<ProductRoute page={page} reduced={reduced} onNavigate={onNavigate} lang={lang}/>:page.type==='vibecoding'?<VibeCoding {...props}/>:page.type==='brand-motion'?<BrandMotion {...props}/>:page.type==='touch-on-beat'?<TouchOnBeat {...props}/>:page.type==='product-film'?<FilmCase {...props} slug={page.slug}/>:page.type==='cg-film'?<CgFilm {...props} key={page.slug} slug={page.slug}/>:page.type==='hako'?<HakoFilm {...props}/>:page.type==='data-hall'?<DataHall {...props}/>:cameraActive?null:page.type==='desk'?<ArtDesk {...props}/>:page.type==='systems'?<SystemsIndex {...props}/>:page.type==='archive'?<WorkArchive {...props} archiveState={archiveState}/>:page.type==='art'?<WorkDetail {...props} item={page.item}/>:page.type==='model'?<RocoModel {...props}/>:page.item?.id==='nexus'?<NexusCase {...props} item={page.item}/>:page.item?.id==='league-of-legends'?<LeagueCase {...props}/>:page.item?.id==='maoxianjia'?<MaoxianjiaCase {...props}/>:<RocoCase {...props}/>}
   </Suspense></PageBoundary>
  </main>{cameraActive&&<div key="field01-host" ref={cameraHost} className="vc-project-host is-active" tabIndex={-1} role="main" aria-label="FIELD / 01">
   <div className="vc-project-content"><PageBoundary lang={lang}><Suspense fallback={null}><Field01 lang={lang} onBack={onBack}/></Suspense></PageBoundary></div>
  </div>}{!cameraActive&&<button className={'portfolio-return'+(['desk','archive','systems'].includes(page.type)?' is-dark':'')} onClick={onBack} aria-label={en?'Return to previous page':'返回上一页'}>← <span>{en?'Back':'返回'}</span></button>}</>;
}

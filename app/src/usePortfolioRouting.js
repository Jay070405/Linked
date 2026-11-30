import { useCallback, useEffect, useRef, useState } from 'react';
import { allWorks, systems } from './portfolioData';
import {flushSync} from 'react-dom';
import {preloadPortfolioPage} from './pages/preloadPortfolioPage';
import { resolveProductPath, productRouteFor, movedProductPath } from './product/content';

const HISTORY_KEY = '__jayPortfolioModal';
// Other Project's product launch films, one page each (they shared /other-project/product-films until 2026-10-30)
const FILMS = { 'variables-for-agents': 'Variables for agents', 'last-100-feet': 'Last 100 Feet', 'common-ground': 'Common Ground' };
// Blender CG shorts on Other Project (CgFilm.jsx), document titles per language
const CG_FILMS = { 'frost-ring': { zh: '霜环 · 环冕', en: 'First Ignition' }, 'condensation-well': { zh: '凝结井', en: 'Condensation Well' } };
const HOME = '/#home';
export function resolvePath(pathname) {
  const path = pathname.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  if (path === '/works') return { type: 'desk' };
  if (path === '/works/archive') return { type: 'archive' };
  if (path === '/systems') return { type: 'systems' };
  if (path === '/other-project' || path === '/vibecoding') return { type: 'vibecoding' };
  if (path === '/other-project/field01' || path === '/vibecoding/field01') return { type: 'field01' };
  if (path === '/other-project/jay-lin') return { type: 'brand-motion' };
  if (path === '/other-project/touch-on-beat') return { type: 'touch-on-beat' };
  if (path === '/other-project/hako') return { type: 'hako' };
  if (path === '/other-project/data-hall') return { type: 'data-hall' };
  if (path === '/other-project/product-films') return { type: 'vibecoding' };
  const film = path.match(/^\/other-project\/([a-z0-9-]+)$/)?.[1];
  if (Object.hasOwn(FILMS, film ?? '')) return { type: 'product-film', slug: film, name: FILMS[film] };
  if (Object.hasOwn(CG_FILMS, film ?? '')) return { type: 'cg-film', slug: film, name: CG_FILMS[film] };
  if (path === '/systems/roco/model') return { type: 'model' };
  // research cases that moved from /product to /systems open their Systems page
  const product = resolveProductPath(path);
  if (product) return product.type === 'moved' ? resolvePath(product.to) : product;
  const work = allWorks.find(item => item.href === path);
  if (work) return { type: 'art', item: work };
  const system = systems.find(item => item.status === 'available' && '/systems/' + item.slug === path);
  return system ? { type: 'system', item: system } : null;
}
export function routeFor(page) {
  if (typeof page === 'string') {
    const path = movedProductPath(page) || page;
    return path.startsWith('/') && !path.startsWith('//') && resolvePath(path) ? path : null;
  }
  if (page?.type === 'desk') return '/works';
  if (page?.type === 'archive') return '/works/archive';
  if (page?.type === 'systems') return '/systems';
  if (page?.type === 'vibecoding') return '/other-project';
  if (page?.type === 'field01') return '/other-project/field01';
  if (page?.type === 'brand-motion') return '/other-project/jay-lin';
  if (page?.type === 'touch-on-beat') return '/other-project/touch-on-beat';
  if (page?.type === 'product-film' && Object.hasOwn(FILMS, page.slug ?? '')) return '/other-project/' + page.slug;
  if (page?.type === 'cg-film' && Object.hasOwn(CG_FILMS, page.slug ?? '')) return '/other-project/' + page.slug;
  if (page?.type === 'hako') return '/other-project/hako';
  if (page?.type === 'data-hall') return '/other-project/data-hall';
  if (page?.type === 'model') return '/systems/roco/model';
  if (['product', 'product-case', 'for', 'about'].includes(page?.type)) return productRouteFor(page);
  if (page?.type === 'art') return allWorks.find(w => w.id === page.item?.id || w.slug === page.item?.slug)?.href || null;
  if (page?.type === 'system') {
    const item = systems.find(s => s.status === 'available' && (s.id === page.item?.id || s.slug === page.item?.slug));
    return item ? '/systems/' + item.slug : null;
  }
  return null;
}
function readMeta() {
  const value = history.state?.[HISTORY_KEY];
  return value && Number.isSafeInteger(value.depth) && value.depth >= 1 && typeof value.originURL === 'string' && value.originURL.startsWith('/') && !value.originURL.startsWith('//') ? value : null;
}
function historyState(meta) {
  const next = history.state && typeof history.state === 'object' ? { ...history.state } : {};
  if (meta) next[HISTORY_KEY] = meta; else delete next[HISTORY_KEY];
  return next;
}
function parentPath(page) {
  if (['field01', 'brand-motion', 'touch-on-beat', 'product-film', 'cg-film', 'hako', 'data-hall'].includes(page?.type)) return '/other-project';
  if (page?.type === 'art') return '/works/archive';
  if (page?.type === 'archive') return '/works';
  if (page?.type === 'system') return '/systems';
  if (page?.type === 'model') return '/systems/roco';
  if (page?.type === 'product-case') return '/product';
  return null;
}

/** Full viewport page routes retain the untouched Home scene and native history. */
export function usePortfolioRouting(transition) {
  const [modal, setModal] = useState(() => resolvePath(location.pathname));
  const pageRef = useRef(modal);
  const depth = useRef(modal ? readMeta()?.depth || 0 : 0);
  const origin = useRef(readMeta()?.originURL || HOME);
  const trigger = useRef(null);
  const pendingHome = useRef(null);
  const closing = useRef(false);
  const pageScroll = useRef(new Map());
  const archiveState = useRef({ filter: 'all' });
  const currentPath = useRef(location.pathname);
  const captureScroll = useCallback(() => {
    const viewport = document.querySelector('.portfolio-page-viewport');
    if (viewport) pageScroll.current.set(currentPath.current, viewport.scrollTop);
  }, []);
  const commit = useCallback(next => {
    pageRef.current = next; currentPath.current = location.pathname; flushSync(()=>setModal(next));
  }, []);
  const restoreHome = useCallback(() => {
    // flushSync(commit) has already removed the route and its layout effects.
    // Restore the destination before the View Transition captures it.
    const id = pendingHome.current; pendingHome.current = null;
    if (id) {
      document.getElementById(id)?.scrollIntoView({behavior:'instant'});
      history.replaceState(historyState(null), '', '/#' + id);
      window.dispatchEvent(new Event('journey:jump'));
      const section = document.getElementById(id);
      section?.setAttribute('tabindex','-1'); section?.focus({preventScroll:true});
    } else if (trigger.current?.isConnected) trigger.current.focus({preventScroll:true});
  }, []);
  useEffect(() => {
    const sync = () => {
      captureScroll();
      let next = resolvePath(location.pathname);
      const meta = next ? readMeta() : null;
      if (closing.current) {
        history.replaceState(historyState(null), '', origin.current || HOME);
        next = null;
      }
      depth.current = next ? meta?.depth || 0 : 0;
      if (meta) origin.current = meta.originURL;
      closing.current = false;
      const ready=preloadPortfolioPage(next);
      transition(async isCurrent=>{await ready;if(!isCurrent())return;commit(next);if(!next)restoreHome();});
    };
    window.addEventListener('popstate', sync);
    return () => { window.removeEventListener('popstate',sync); };
  }, [captureScroll,commit,restoreHome,transition]);
  const open = useCallback((next, options = {}) => {
    const path = routeFor(next);
    if (!path || closing.current) return;
    if (location.pathname + location.search + location.hash === path) return;
    const source=document.activeElement,ready=preloadPortfolioPage(resolvePath(path));
    transition(async isCurrent=>{
    await ready;
    if(closing.current||!isCurrent())return;
    captureScroll();
    if (resolvePath(path)?.type === 'archive' && pageRef.current?.type !== 'art') {
      archiveState.current.filter = 'all';
      pageScroll.current.delete('/works/archive');
    }
    if (!pageRef.current) {
      trigger.current = source;
      origin.current = location.pathname + location.search + location.hash;
      depth.current = 0;
      window.dispatchEvent(new Event('journey:jump'));
    }
    const nextDepth = options.replace ? depth.current : depth.current + 1;
    const meta = nextDepth ? { depth: nextDepth, originURL: origin.current } : null;
    history[options.replace ? 'replaceState' : 'pushState'](historyState(meta),'',path);
    depth.current = nextDepth;
    commit(resolvePath(path));
    });
  }, [captureScroll,commit,transition]);
  const close = useCallback((homeSection) => {
    if (!pageRef.current || closing.current) return;
    captureScroll(); pendingHome.current = typeof homeSection === 'string' ? homeSection : null;
    if (depth.current > 0) { closing.current = true; history.go(-depth.current); }
    else { transition(()=>{history.replaceState(historyState(null),'',HOME); depth.current = 0; commit(null); restoreHome();}); }
  }, [captureScroll,commit,restoreHome,transition]);
  const back = useCallback(() => {
    if (depth.current > 0) { captureScroll(); history.back(); return; }
    const parent = parentPath(pageRef.current);
    if (parent) open(parent,{replace:true}); else close();
  }, [captureScroll,open,close]);
  return { modal, open, close, back, pageScroll, archiveState };
}

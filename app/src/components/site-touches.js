// Two small things the whole site does, whichever page a visit starts on (both entries call this once).
import {author} from '../portfolioData';
import {JAY, INK} from '../jl01/sprite';

let done = false;
export default function siteTouches() {
  if (done || typeof document === 'undefined') return; done = true;
  // 1. While the tab is in the background its title says somebody is waiting. Back in front it is whatever the page says it is:
  //    the page's own title is put back only if nothing changed the title in the meantime.
  let kept = null, said = '';
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { kept = document.title; said = document.documentElement.lang.startsWith('en') ? 'Jay is waiting — JAY LIN' : 'Jay 在等你回来 — JAY LIN'; document.title = said; }
    else if (kept != null) { if (document.title === said) document.title = kept; kept = null; }
  });
  // 2. For whoever opens the console: Jay, drawn in blocks, and where to write
  try {
    const fmt = [], css = [], belly = '#cfd6e6'; // (his white belly, greyed a little: a light console would swallow it)
    JAY.forEach(row => { let run = '', cur = '';
      const flush = () => { if (run) { fmt.push('%c' + run); css.push(cur ? 'color:' + cur : ''); run = ''; } };
      for (const ch of row) { const c = ch === '.' ? '' : ch === 'O' ? belly : INK[ch]; if (c !== cur) { flush(); cur = c; } run += c ? '██' : '  '; }
      flush(); fmt.push('%c\n'); css.push(''); });
    console.log(fmt.join(''), ...css);
    console.log('%cJL-01 · Jay Lin%c\nReact + three.js, built with AI agents. 这台机器是和 AI agent 一起写的。\nHiring a game designer or a PM? 在招游戏策划或产品经理？\n→ ' + author.email,
      'font:700 14px ui-monospace,monospace', 'font:12px/1.7 ui-monospace,monospace');
  } catch { /* a console that cannot style: nothing to say */ }
}

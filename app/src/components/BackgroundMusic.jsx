import { createContext, useContext, useEffect, useRef } from 'react';
import useBackgroundMusic from './useBackgroundMusic';

const MusicContext = createContext(null);
export const useMusic = () => useContext(MusicContext);

export default function BackgroundMusic({ children }) {
  const audioRef = useRef(null);
  const music = useBackgroundMusic(audioRef), toggle = music.toggle;
  // M turns the music on and off from anywhere on the site (not while typing, and not with a modifier held)
  useEffect(() => {
    const key = e => { if ((e.key || '').toLowerCase() !== 'm' || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.target?.closest?.('input,textarea,select,[contenteditable]')) return; toggle(); };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [toggle]);
  return <MusicContext.Provider value={music}>
    <audio ref={audioRef} className="music-audio" src="/assets/audio/clear-day-melody.mp3" preload="none" loop aria-hidden="true" />
    {children}
  </MusicContext.Provider>;
}

import { createContext, useContext, useEffect, useRef } from 'react';
import useBackgroundMusic from './useBackgroundMusic';

const MusicContext = createContext(null);
export const useMusic = () => useContext(MusicContext);

export default function BackgroundMusic({ children }) {
  const audioRef = useRef(null);
  const music = useBackgroundMusic(audioRef), toggle = music.toggle;
  // M turns the music on and off from anywhere on the site (not while typing, nor with Ctrl, Alt or Cmd held). It listens on the way in,
  // before the player's own first-gesture unlock (useBackgroundMusic.js), or one press of M would start the music and stop it again
  useEffect(() => {
    const key = e => { if ((e.key || '').toLowerCase() !== 'm' || e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.target?.closest?.('input,textarea,select,[contenteditable]')) return; toggle(); };
    addEventListener('keydown', key, true); return () => removeEventListener('keydown', key, true);
  }, [toggle]);
  return <MusicContext.Provider value={music}>
    <audio ref={audioRef} className="music-audio" src="/assets/audio/clear-day-melody.mp3" preload="none" loop aria-hidden="true" />
    {children}
  </MusicContext.Provider>;
}

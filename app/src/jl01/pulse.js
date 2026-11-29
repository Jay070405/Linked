// What the background music is doing right now, without listening to it. The track was measured once (scripts/music-pulse.py)
// into three bytes for every 1/30 s: how loud it is, how much low end it has, and how hard a note lands on that frame. They are
// read back here at the audio element's own clock, so the page follows the sound on every browser and the player
// (components/useBackgroundMusic.js) is left exactly as it is. Nothing is fetched until the music is first heard.
const FPS = 30, SRC = '/assets/audio/clear-day-melody.pulse.bin', OFF = {on: 0, level: 0, bass: 0, hit: 0};
let data = null, asked = false;
const load = () => { if (asked) return; asked = true;
  fetch(SRC).then(r => (r.ok ? r.arrayBuffer() : null)).then(b => { if (b && b.byteLength >= 3 && b.byteLength % 3 === 0) data = new Uint8Array(b); }).catch(() => { /* the page is the same without it */ }); };

export function createPulse() {
  let el = null, est = 0, last = -1;
  // call once a frame with the frame's length -> {on, level, bass, hit}. on: the music is playing. hit: how hard a note has just landed (0: none)
  return dt => {
    if (!el || !el.isConnected) el = document.querySelector('audio.music-audio');
    if (!el || el.paused || el.ended || el.readyState < 3) { last = -1; return OFF; }
    load(); if (!data) return OFF;
    // the element's clock, kept between its own updates (some browsers only move currentTime a few times a second)
    est += dt; if (Math.abs(el.currentTime - est) > .12) est = el.currentTime;
    const n = data.length / 3, i = Math.min(n - 1, Math.max(0, Math.floor(est * FPS) % n));
    let hit = 0; // every frame of the track since the last one read: a slow page must not miss a note
    if (i !== last) { for (let k = last < 0 || i < last || i - last > 8 ? i : last + 1; k <= i; k++) hit = Math.max(hit, data[k * 3 + 2]); last = i; }
    return {on: 1, level: data[i * 3] / 255, bass: data[i * 3 + 1] / 255, hit: hit / 255};
  };
}

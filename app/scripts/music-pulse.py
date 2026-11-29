#!/usr/bin/env python3
"""What the home page's machine does with the background music.

The page never listens to the track (that would mean routing the audio through Web Audio, which the careful player in
src/components/useBackgroundMusic.js deliberately avoids). Instead the track is measured once, here, into three bytes for every
1/30 s: how loud it is, how much low end it has, and how hard a note lands on that frame (0 where none does). The page reads
them back at the audio element's own clock (src/jl01/pulse.js).

Run again whenever the track changes (macOS: afconvert ships with the system):
  afconvert -f WAVE -d LEI16@11025 -c 1 public/assets/audio/clear-day-melody.mp3 /tmp/track.wav
  python3 scripts/music-pulse.py /tmp/track.wav public/assets/audio/clear-day-melody.pulse.bin
"""
import array, math, sys, wave

FPS = 30
src, out = sys.argv[1], sys.argv[2]
w = wave.open(src); sr, n = w.getframerate(), w.getnframes()
assert w.getnchannels() == 1 and w.getsampwidth() == 2, 'expects 16-bit mono'
pcm = array.array('h'); pcm.frombytes(w.readframes(n))
hop = sr / FPS; frames = int(n / hop)
k = 1 - math.exp(-2 * math.pi * 160 / sr)  # one-pole low-pass at 160 Hz: the low end
low = 0.0; level = [0.0] * frames; bass = [0.0] * frames
for f in range(frames):
    a, b = int(f * hop), int((f + 1) * hop); e = lo = 0.0
    for i in range(a, b):
        x = pcm[i] / 32768; low += k * (x - low); e += x * x; lo += low * low
    level[f] = math.sqrt(e / (b - a)); bass[f] = math.sqrt(lo / (b - a))

def norm(v, gamma=.75):  # the loud parts of the track sit near the top of the scale, whatever it was mastered at
    top = sorted(v)[int(len(v) * .97)] or 1
    return [min(1, x / top) ** gamma for x in v]
level, bass = norm(level), norm(bass)

# a note lands where the loudness jumps: more than its neighbourhood, and more than the frames right beside it
flux = [0.0] + [max(0, level[f] - level[f - 1]) + .6 * max(0, bass[f] - bass[f - 1]) for f in range(1, frames)]
hit = [0.0] * frames; top = sorted(flux)[int(frames * .995)] or 1; last = -99
for f in range(frames):
    a, b = max(0, f - 15), min(frames, f + 16); mean = sum(flux[a:b]) / (b - a)
    if flux[f] > mean * 1.7 + .012 and flux[f] == max(flux[max(0, f - 3):f + 4]) and f - last >= 5:
        hit[f] = min(1, .25 + .75 * flux[f] / top); last = f

data = bytearray()
for f in range(frames): data += bytes((round(level[f] * 255), round(bass[f] * 255), round(hit[f] * 255)))
open(out, 'wb').write(data)
hits = sum(1 for h in hit if h); secs = frames / FPS
print(f'{secs:.1f} s, {frames} frames, {len(data)} bytes; {hits} notes ({hits / secs * 60:.0f} a minute); mean level {sum(level) / frames:.2f}, mean low end {sum(bass) / frames:.2f}')

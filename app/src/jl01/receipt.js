// The receipt at the end of the home, as a picture a visitor can keep. The paper on the page is live HTML (links, a button, a roll that
// unwinds), so a picture of it is drawn again here, line for line, onto a canvas: the paper, torn at both ends, on a card of the last
// room's colour. Nothing here touches three.js or React.
import {paintJay} from './sprite';

const PAPER = '#F4F0E6', INK = '26,24,20', MONO = 'ui-monospace,"SF Mono","JetBrains Mono",Menlo,monospace', SONG = '"Songti SC","JL Song","Noto Serif SC",serif';
const ink = (a = 1) => `rgba(${INK},${a})`;

/** -> a canvas. d: {ground, zh, head: [left, right], rows: [[label, value] or null for a rule], items: [{date, org, note}], tail: rows, lines: [text], stamp: text} */
export function drawReceipt(d) {
  const k = 2, W = 400, P = 28, M = 44, R = W - P; // k: canvas pixels per unit. W: the paper's width. P: its padding. M: the card round it. R: the right edge of a line
  // laid out twice with the same code: once with no canvas, to learn how long the paper is, and once to draw it
  const lay = g => {
    let y = 0;
    const text = (s, x, yy, font, fill, align = 'left', space = 0, max = 0) => { if (!g) return; g.font = font; g.fillStyle = fill; g.textAlign = align; g.textBaseline = 'alphabetic';
      try { g.letterSpacing = space + 'px'; } catch { /* older canvas */ }
      if (max && g.measureText(s).width > max) { g.save(); g.translate(x, yy); g.scale(max / g.measureText(s).width, 1); g.fillText(s, 0, 0); g.restore(); } else g.fillText(s, x, yy); };
    const rule = () => { if (g) { g.strokeStyle = ink(.34); g.lineWidth = 1; g.setLineDash([4, 3]); g.beginPath(); g.moveTo(P, y + 9.5); g.lineTo(R, y + 9.5); g.stroke(); g.setLineDash([]); } y += 19; };
    const row = ([a, b]) => { text(a, P, y + 16, d.zh ? `700 12px ${SONG}` : `500 11px ${MONO}`, ink(), 'left', d.zh ? 3.6 : 1.1); text(b, R, y + 16, `700 13px ${SONG}`, ink(), 'right', d.zh ? 1 : .3, 210); y += 24; };
    y = P + 4;
    if (g) { g.save(); g.translate(R - 51, y); paintJay(g, 3, 0, false); g.restore(); }
    text('JAY LIN', P - 1, y + 38, `900 40px "JL Dot",${MONO}`, ink(), 'left', .4); y += 52;
    text(d.head[0], P, y + 16, `500 11px ${MONO}`, ink(), 'left', 1.1); text(d.head[1], R, y + 16, `700 13px ${SONG}`, ink(), 'right', d.zh ? 1 : .3); y += 24; rule();
    d.rows.forEach(r => (r ? row(r) : rule()));
    d.items.forEach((it, i) => { if (i && g) { g.fillStyle = ink(.2); for (let x = P; x < R; x += 3) g.fillRect(x, y, 1, 1); }
      text(it.org, P, y + 19, `700 13px ${SONG}`, ink(), 'left', d.zh ? .8 : .2, 232); text(it.date, R, y + 18, `500 10px ${MONO}`, ink(.66), 'right', .6);
      text(it.note, P, y + 35, `500 11px ${SONG}`, ink(.7), 'left', .4, R - P); y += 44; });
    rule(); d.tail.forEach(row); rule();
    d.lines.forEach(s => { text(s, P, y + 15, `500 12px ${MONO}`, ink(), 'left', .7); y += 22; });
    y += 10; if (g) { g.fillStyle = ink(); let x = P; const bars = [2, 3, 1, 4, 3, 2]; for (let i = 0; x < R; i++) { const w = bars[i % bars.length]; if (i % 2 === 0) g.fillRect(x, y, Math.min(w, R - x), 34); x += w; } } y += 46;
    text(d.stamp, W / 2, y + 4, `500 10px ${MONO}`, ink(.6), 'center', 1.6); y += 14 + P;
    return y;
  };
  const H = Math.ceil(lay(null)), cv = document.createElement('canvas'), g = cv.getContext('2d'), T = 7; // T: how deep the torn ends are cut
  cv.width = (W + M * 2) * k; cv.height = (H + M * 2) * k; g.scale(k, k);
  g.fillStyle = d.ground; g.fillRect(0, 0, W + M * 2, H + M * 2);
  g.translate(M, M); g.save(); g.shadowColor = 'rgba(0,0,0,.28)'; g.shadowBlur = 26 * k; g.shadowOffsetY = 12 * k;
  g.beginPath(); g.moveTo(0, T); for (let x = 0; x < W; x += 10) { g.lineTo(x + 5, 0); g.lineTo(x + 10, T); } // torn off at the top
  g.lineTo(W, H - T); for (let x = W; x > 0; x -= 10) { g.lineTo(x - 5, H); g.lineTo(x - 10, H - T); } g.closePath(); // and at the bottom
  g.fillStyle = PAPER; g.fill(); g.restore();
  lay(g);
  return cv;
}

/** Hand the picture over: a phone gets its share sheet (from there it goes to Photos), a computer a download. -> whether it was handed over */
export function saveCanvas(cv, name) {
  return new Promise(done => cv.toBlob(async blob => {
    if (!blob) { done(false); return; }
    const file = typeof File === 'function' ? new File([blob], name, {type: 'image/png'}) : null;
    if (file && matchMedia('(hover: none)').matches && navigator.canShare?.({files: [file]})) {
      try { await navigator.share({files: [file]}); done(true); return; } catch (e) { if (e?.name === 'AbortError') { done(false); return; } /* anything else: fall through to a download */ } }
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); done(true);
  }, 'image/png'));
}

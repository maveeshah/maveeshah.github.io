// One thread: tangled in the hero, pulled straight as you scroll.
// `u` is how tangled it is, from 1 (knotted) to 0 (a straight line).
function threadPath(w, h, u, centre) {
  const n = 700;
  const r = Math.min(w * 0.17, h * 0.34);
  const y0 = h * 0.5;
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const s = i / n;
    const d = (s - 0.5) / 0.24;
    const e = Math.exp(-d * d * d * d) * u;
    const a = s * Math.PI * 2 * 12;
    const x = -20 + (centre * w + 20) * Math.min(1, s * 2) + (w + 20 - centre * w) * Math.max(0, s * 2 - 1);
    pts.push([
      x + e * r * (1.05 * Math.sin(a) + 0.5 * Math.sin(a * 0.43 + 1.1)),
      y0 + e * r * (0.85 * Math.cos(a * 1.27 + 0.6) + 0.42 * Math.sin(a * 0.61)),
    ]);
  }
  return 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
}

if (typeof document !== 'undefined') {
  const svg = document.querySelector('.thread');
  const path = svg.querySelector('path');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let queued = false;

  function draw() {
    queued = false;
    const w = svg.clientWidth;
    const h = svg.clientHeight;
    const box = svg.getBoundingClientRect();
    const top = box.top + scrollY;
    // Fully straight by the time the thread is about to leave the screen.
    const travelled = still.matches ? 0 : Math.min(1, Math.max(0, scrollY / (top + h * 0.35)));
    const u = 1 - travelled * travelled * (3 - 2 * travelled);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    path.setAttribute('d', threadPath(w, h, u, w < 700 ? 0.5 : 0.62));
  }
  function queue() {
    if (!queued) { queued = true; requestAnimationFrame(draw); }
  }
  draw();
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  still.addEventListener('change', queue);
} else {
  module.exports = { threadPath };
}

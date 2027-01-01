(function () {
  const cv = document.getElementById('fun'), box = cv.parentElement, tag = document.getElementById('dtag'), x = cv.getContext('2d'), still = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W, H, px, py, R, raf = 0, seen = true, tilt = 0, aim = 0;
  const N = 110, L = []; for (let i = 0; i < N; i++) L.push({ n: i >> 1, a: i / N * Math.PI * 2, r: i % 2 ? 1 : .62, hot: i % 22 === 5 });
  const ease = (u) => 1 - u * u * u * (u * (6 * u - 15) + 10);
  function size() { const b = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); W = b.width; H = b.height; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); px = W > 760 ? W * .6 : W - 29; py = H * .5; R = H * (W > 760 ? .47 : .46); tag.style.left = `${px + (W > 760 ? 30 : 20)}px`; tag.style.top = `${py}px`; const ex = document.getElementById('dex'); ex.style.left = W > 760 ? tag.style.left : ''; ex.style.top = W > 760 ? `${py + 14}px` : ''; }
  function frame(ms) {
    const t = ms / 1000; tilt += (aim - tilt) * .05; x.clearRect(0, 0, W, H); const M = 56;
    for (const l of L) {
      if (W <= 760 && !l.hot && l.n % 2) continue;
      const A = l.a + t * .07 + tilt, z = Math.sin(A); x.beginPath();
      for (let i = 0; i <= M; i++) { const u = i / M, e = ease(u), y = py + Math.cos(A + (1 - u) * 1.5) * R * l.r * e + Math.sin(u * 9 - t * .6 + l.a * 2) * 5 * e * (1 - e) * 4; if (i) x.lineTo(px * u, y); else x.moveTo(0, y); }
      x.strokeStyle = l.hot ? '#0E9466' : '#0F2F26'; x.globalAlpha = l.hot ? .95 : .2 + .34 * (1 - z) / 2; x.lineWidth = l.hot ? 1.5 : .8; x.stroke();
    }
    x.globalAlpha = 1; x.strokeStyle = x.fillStyle = '#0E9466'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(px, py); x.lineTo(W, py); x.stroke(); x.beginPath(); x.arc(px, py, W > 760 ? 13 : 8, 0, 6.2832); x.fill();
    raf = !still && seen ? requestAnimationFrame(frame) : 0;
  }
  size(); frame(4000); window.addEventListener('resize', () => { size(); if (!raf) frame(4000); });
  box.addEventListener('pointermove', (e) => { const b = box.getBoundingClientRect(); aim = ((e.clientY - b.top) / b.height - .5) * .9; }); box.addEventListener('pointerleave', () => { aim = 0; });
  if (!still && window.IntersectionObserver) new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(frame); }).observe(box);
})();

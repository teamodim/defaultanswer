(function () {
  const cv = document.getElementById('fun'), box = cv.parentElement, tag = document.getElementById('dtag'), ex = document.getElementById('dex'), x = cv.getContext('2d'), still = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W, H, px, py, R, big, n, ink, green, raf = 0, seen = true, tilt = 0, aim = 0;
  const fade = (c, a, b) => { const g = x.createLinearGradient(0, 0, px, 0); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(.55, `rgba(${c},${b})`); g.addColorStop(1, `rgba(${c},${b})`); return g; };
  const ease = (u) => 1 - u * u * u * (u * (6 * u - 15) + 10);
  function size() {
    const b = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); W = b.width; H = b.height; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0);
    big = W > 760; px = big ? W * .6 : W - 27; py = H * .5; R = H * .46; n = big ? 27 : 15; ink = fade('15,47,38', .12, .5); green = fade('14,148,102', .35, 1);
    tag.style.left = big ? `${px + 26}px` : ''; tag.style.top = big ? `${py}px` : ''; ex.style.left = big ? tag.style.left : ''; ex.style.top = big ? `${py + 14}px` : '';
  }
  function frame(ms) {
    const t = ms / 1000; tilt += (aim - tilt) * .05; x.clearRect(0, 0, W, H); x.lineCap = 'round';
    for (let k = 0; k < n; k++) {
      const s = k / (n - 1) * 2 - 1, hot = big ? k % 8 === 5 : k % 5 === 2; x.beginPath();
      for (let i = 0; i <= 60; i++) { const u = i / 60, e = ease(u), y = py + (s * R * .93 + (Math.sin(u * 5 - t * .5 + s * 1.2) * R * .07 + tilt * R * .12) * (1 - e * e * .2)) * e; if (i) x.lineTo(px * u, y); else x.moveTo(0, y); }
      x.strokeStyle = hot ? green : ink; x.lineWidth = hot ? 1.3 : .9; x.stroke();
    }
    x.strokeStyle = x.fillStyle = '#0E9466'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(px, py); x.lineTo(W, py); x.stroke(); x.beginPath(); x.arc(px, py, big ? 8 : 6.5, 0, 6.2832); x.fill();
    raf = !still && seen ? requestAnimationFrame(frame) : 0;
  }
  size(); frame(4000); window.addEventListener('resize', () => { size(); if (!raf) frame(4000); });
  box.addEventListener('pointermove', (e) => { const b = box.getBoundingClientRect(); aim = ((e.clientY - b.top) / b.height - .5) * .9; }); box.addEventListener('pointerleave', () => { aim = 0; });
  if (!still && window.IntersectionObserver) new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(frame); }).observe(box);
})();

// how it works: one step plays at a time and the dot moves along the line
(function () {
  const box = document.getElementById('hs'); if (!box) return;
  const S = [...box.querySelectorAll('.hp1')]; let i = 0, timer = 0;
  const go = (n) => { i = n; S.forEach((s, k) => { s.classList.toggle('on', k === n); s.classList.toggle('done', k < n); }); box.style.setProperty('--n', n); };
  const next = () => { go((i + 1) % S.length); timer = setTimeout(next, 3000); }, start = () => { clearTimeout(timer); timer = setTimeout(next, 3000); }, stop = () => clearTimeout(timer);
  if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) { box.classList.add('flat'); return; }
  go(0); S.forEach((s, k) => { s.addEventListener('pointerenter', () => { stop(); if (k !== i) go(k); }); s.addEventListener('pointerleave', start); });
  if (window.IntersectionObserver) new IntersectionObserver((e) => { if (e[0].isIntersecting) { go(0); start(); } else stop(); }, { threshold: .3 }).observe(box); else start();
})();

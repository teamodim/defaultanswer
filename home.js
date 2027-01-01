// how it works: one step plays at a time and the dot moves along the line
(function () {
  const box = document.getElementById('hs'); if (!box) return;
  const S = [...box.querySelectorAll('.hp1')]; let i = 0, timer = 0;
  const go = (n) => { i = n; S.forEach((s, k) => { s.classList.toggle('on', k === n); s.classList.toggle('done', k < n); }); box.style.setProperty('--n', n); };
  const tick = () => { go((i + 1) % S.length); }, start = () => { clearInterval(timer); timer = setInterval(tick, 2500); }, stop = () => clearInterval(timer);
  if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) { box.classList.add('flat'); return; }
  go(0); S.forEach((s, k) => s.addEventListener('click', () => { go(k); start(); }));
  if (window.IntersectionObserver) new IntersectionObserver((e) => { if (e[0].isIntersecting) { go(0); start(); } else stop(); }, { threshold: .3 }).observe(box); else start();
})();

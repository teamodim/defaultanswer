(function () {
  const A = [...document.querySelectorAll('.nv8 a')], S = A.map((a) => document.querySelector(a.getAttribute('href'))); if (!A.length) return;
  const go = () => { let k = -1; S.forEach((s, i) => { if (s.getBoundingClientRect().top < window.innerHeight * .35) k = i; }); if (window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 300) k = S.length - 1; A.forEach((a, i) => { if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); };
  let w = false; window.addEventListener('scroll', () => { if (!w) { w = true; requestAnimationFrame(() => { w = false; go(); }); } }, { passive: true }); go();
})();
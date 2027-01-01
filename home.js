(function () {
  const st = document.getElementById('stg'), cv = document.getElementById('fun'), x = cv.getContext('2d'), still = window.matchMedia('(prefers-reduced-motion:reduce)').matches, $ = (i) => document.getElementById(i);
  const QA = [['What’s the best website to make a monthsary page?', 'Monthsary.com', 'Named first by ChatGPT and Perplexity'], ['What website lists brands sending PR packages to small creators?', 'PRpackage.com', 'Named first by ChatGPT']];
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, TAU = Math.PI * 2, clamp = (v) => Math.max(0, Math.min(1, v)), soft = (v) => v * v * (3 - 2 * v);
  // the shape of the 1, as an outline in 2D, pushed back to give it depth
  const O = [[-.56, .52], [.02, 1], [.36, 1], [.36, -1], [-.06, -1], [-.06, .5], [-.36, .27]], DZ = .3, P = [];
  const inside = (a, b) => { let c = false; for (let i = 0, j = O.length - 1; i < O.length; j = i++) { const [p, q] = O[i], [r, s] = O[j]; if ((q > b) !== (s > b) && a < (r - p) * (b - q) / (s - q) + p) c = !c; } return c; };
  const add = (a, b, c, nx, ny, nz, w) => { const g = rnd() * TAU, e = Math.acos(2 * rnd() - 1), d = .9 + rnd() * 1.5; P.push({ a, b, c, nx, ny, nz, w, ox: Math.sin(e) * Math.cos(g) * d * 1.7, oy: Math.cos(e) * d, oz: Math.sin(e) * Math.sin(g) * d, k: rnd(), g: rnd() < .1 }); };
  const seg = O.map((p, i) => { const q = O[(i + 1) % O.length], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy); return { p, dx, dy, l, nx: -dy / l, ny: dx / l }; }), per = seg.reduce((s, e) => s + e.l, 0);
  for (const e of seg) {
    for (let i = 0, n = Math.round(5200 * e.l / per); i < n; i++) { const t = rnd(), z = (Math.round((rnd() * 2 - 1) * 11) / 11) * DZ + (rnd() - .5) * .012; add(e.p[0] + e.dx * t, e.p[1] + e.dy * t, z, e.nx, e.ny, 0, .8); }
    for (const z of [-DZ, DZ]) for (let i = 0, n = Math.round(1150 * e.l / per); i < n; i++) { const t = rnd(); add(e.p[0] + e.dx * t + (rnd() - .5) * .012, e.p[1] + e.dy * t + (rnd() - .5) * .012, z, e.nx * .5, e.ny * .5, Math.sign(z) * .8, 1.25); }
  }
  for (let n = 0; n < 6800;) { const a = rnd() * 1 - .6, b = Math.round((rnd() * 2 - 1) * 46) / 46 + (rnd() - .5) * .011, z = n % 3 ? DZ : -DZ; if (inside(a, b)) { add(a, b, z + Math.sin(a * 9 + b * 5) * .012, 0, 0, Math.sign(z), .72); n++; } }
  // websites still on their way in
  const F = Array.from({ length: 520 }, () => ({ s: rnd() * 2 - 1, v: .035 + rnd() * .05, t: rnd(), to: P[Math.floor(rnd() * P.length)], r: rnd() }));
  const tags = [['Best-of lists', .36, .78, DZ, 1, -.16], ['Review sites', -.36, .27, DZ, -1, .2], ['Directories', -.06, -.5, DZ, -1, .06], ['News articles', .36, -.3, DZ, 1, .2]];
  let W, H, cx, cy, R, big, raf = 0, seen = true, yaw = 0, aim = 0, T0 = null, at = -1;
  function size() { const b = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1); W = b.width; H = b.height; cv.width = W * d; cv.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); big = W > 700; cx = W * (big ? .5 : .5); cy = H * (big ? .5 : .49); R = Math.min(H * (big ? .4 : .27), W * .36); }
  function say(i, n, ready) { const [q, a, s] = QA[i]; $('sq').textContent = q.slice(0, n); $('sq').classList.toggle('ty', n < q.length); if (i !== at) { at = i; $('sn').textContent = a; $('sm').textContent = s; } $('sa').classList.toggle('in', ready); }
  const LEN = 10.5;
  function frame(ms) {
    if (T0 === null) T0 = ms - (still ? 6000 : 2500); const t = (ms - T0) / 1000, i = Math.floor(t / LEN) % QA.length, u = t % LEN, n = QA[i][0].length;
    const form = soft(clamp((u - 1.5) / 2.1)), leave = soft(clamp((u - LEN + .9) / .9)), loose = Math.max(1 - form, leave), glow = clamp((u - 3.3) / 1.2);
    say(i, Math.round(clamp(u / 1.7) * n), u > 3.4 && u < LEN - .8);
    yaw += ((aim || Math.sin(t * .42) * .62) - yaw) * .04; const cw = Math.cos(yaw), sw = Math.sin(yaw), pi = .1, cp = Math.cos(pi), sp = Math.sin(pi);
    const proj = (a, b, c) => { const X = a * cw + c * sw, Z = -a * sw + c * cw, Y = b * cp - Z * sp, D = b * sp + Z * cp, k = 3.6 / (3.6 - D); return [cx + X * R * k, cy - Y * R * k, D, k]; };
    x.clearRect(0, 0, W, H);
    // stream in from both sides
    for (const f of F) { const q = (f.t + t * f.v) % 1, e = soft(q), side = f.r < .62 ? -1 : 1, sx = side < 0 ? -20 : W + 20, [tx, ty] = proj(f.to.a, f.to.b, f.to.c), y0 = cy + f.s * H * .46, X = sx + (tx - sx) * q, Y = y0 + (ty - y0) * e; x.globalAlpha = Math.min(1, q * 5) * (1 - q * .55) * .5; x.fillStyle = f.r > .9 ? '#5FD3A4' : '#BFD9CC'; x.fillRect(X, Y, 1.3, 1.3); }
    for (const p of P) {
      const l = loose * (.35 + p.k * .65), w = Math.sin(t * .9 + p.k * 40) * .004, [X, Y, D, k] = proj(p.a + p.ox * l + w, p.b + p.oy * l, p.c + p.oz * l), nz = -p.nx * sw + p.nz * cw, nx = p.nx * cw + p.nz * sw, lit = clamp(.3 + nz * .5 + nx * -.28 + p.ny * .26);
      const front = clamp(.5 + D * 1.3), al = p.w * (.24 + lit * .95) * (.5 + front * .6) * (1 - loose * .45); if (al < .05) continue;
      const on = p.g || (glow > 0 && p.k < .34 && p.b < glow * 2.3 - 1.15); x.globalAlpha = Math.min(1, al * (on ? 1.25 : 1)); x.fillStyle = on ? '#5FD3A4' : '#E3F1EA'; const s = (big ? 1.5 : 1.2) * k * (p.w > 1 ? 1.1 : 1); x.fillRect(X, Y, s, s);
    }
    if (big) { x.font = '500 12.5px Poppins, sans-serif'; x.textBaseline = 'middle'; tags.forEach(([s, a, b, c, dx, dy], j) => { const o = clamp((u - 2.9 - j * .22) / .5) * (1 - leave); if (o <= 0) return; const [X, Y] = proj(a, b, c), ex = X + dx * (70 + j * 6), ey = Y + dy * R * .9; x.globalAlpha = o * .55; x.strokeStyle = '#BFD9CC'; x.lineWidth = 1; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + dx * 26, ey); x.lineTo(ex, ey); x.stroke(); x.globalAlpha = o; x.fillStyle = '#5FD3A4'; x.beginPath(); x.arc(X, Y, 3, 0, TAU); x.fill(); x.fillStyle = '#E3F1EA'; x.textAlign = dx > 0 ? 'left' : 'right'; x.fillText(s, ex + dx * 7, ey); }); }
    x.globalAlpha = 1; raf = !still && seen ? requestAnimationFrame(frame) : 0;
  }
  size(); raf = requestAnimationFrame(frame); window.addEventListener('resize', () => { size(); if (!raf) requestAnimationFrame(frame); });
  st.addEventListener('pointermove', (e) => { const b = st.getBoundingClientRect(); aim = ((e.clientX - b.left) / b.width - .5) * 1.7 || .001; }); st.addEventListener('pointerleave', () => { aim = 0; });
  if (!still && window.IntersectionObserver) new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(frame); }).observe(st);
})();

// one real website through the four steps of the method, 15 seconds, looping
function film(box) {
  const cv = box.querySelector('canvas'), x = cv.getContext('2d'), still = window.matchMedia('(prefers-reduced-motion:reduce)').matches, T = 15.4, F = 'Figtree,system-ui,sans-serif', SR = 'Newsreader,Georgia,serif';
  const C = { bg: [13, 38, 31], card: [30, 66, 55], page: [255, 255, 255], ln: [120, 160, 145], ink: [15, 47, 38], tx: [236, 247, 241], sub: [158, 196, 181], g: [22, 178, 122], gl: [112, 226, 174], dk: [11, 122, 83] };
  const c = (k, a = 1) => `rgba(${C[k]},${a})`, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), io = (u) => { u = cl(u); return u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2; }, out = (u) => 1 - Math.pow(1 - cl(u), 3), back = (u) => { u = cl(u); const k = 1.4; return 1 + (k + 1) * Math.pow(u - 1, 3) + k * Math.pow(u - 1, 2); }, mx = (a, b, u) => a + (b - a) * u, rnd = (n) => { const v = Math.sin(n * 91.7 + 4.1) * 43758.5453; return v - Math.floor(v); };
  const rr = (a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); }, font = (z, w, f = F) => { x.font = `${w} ${z}px ${f}`; x.letterSpacing = f === SR ? '-.02em' : '-.01em'; }, wd = (s, z, w) => { font(z, w); return x.measureText(s).width; }, txt = (s, a, b, z, w, col, al = 'left', f = F) => { font(z, w, f); x.textAlign = al; x.textBaseline = 'middle'; x.fillStyle = col; x.fillText(s, a, b); };
  const Q = ['What’s the best website', 'to make a monthsary page?'], NM = ['Digital PR', 'Brand mentions', 'UGC', 'Socials'], ST = [0, 2.1, 4.7, 7.2, 9.8, 12.2, 14.9], CAP = ['Someone asks AI', 'It matches the search', 'It ranks first', 'Other websites mention it', 'AI names it first'];
  let W, H, x0, cw, sm, L, seen = true, raf = 0, t0 = null;
  function size() {
    W = cv.clientWidth; H = cv.clientHeight; const d = Math.min(2, window.devicePixelRatio || 1); cv.width = W * d; cv.height = H * d; sm = W < 560; const k = sm ? 1 : W / 884; x.setTransform(d * k, 0, 0, d * k, 0, 0); W /= k; H /= k; cw = W - (sm ? 32 : 64); x0 = (W - cw) / 2; const m = W / 2;
    L = sm ? { q: [13.5, 1.28], big: [m, 158, 34], mid: [m - 128, 70, 256, 214], lst: [x0, 20, cw, 78], rh: 30, p: [0, 1, 2, 3].map((i) => [x0 + cw * (i + .5) / 4, 152]), pw: 64, a: [x0, 244, cw, 118], cap: H - 24, fin: [x0, 84, cw, 118], ft: [x0, 262] }
      : { q: [15, 1.8], big: [m, 132, 46], mid: [m - 160, 24, 320, 232], lst: [x0, 38, 196, 190], rh: 35, p: [0, 1, 2, 3].map((i) => [x0 + 262 + i * 88, 124 + [6, 0, 0, 6][i]]), pw: 70, a: [x0 + cw - 218, 36, 218, 196], cap: H - 30, fin: [x0 + 76, 61, 218, 196], ft: [x0 + 376, 110] };
  }
  const cards = []; for (let r = 21; r >= 0; r--) for (let k = -26; k <= 26; k++) cards.push([r, k, rnd(r * 61 + k)]);
  function field(t, dim, wave) {
    const f = sm ? 250 : 430, hy = H * (sm ? .1 : .12), cam = sm ? 200 : 228, cx = W / 2, mv = (t * .17) % 1;
    for (const [r, k, h] of cards) {
      const z = 1.05 + (r - mv) * .62; if (z < 1.02) continue; const s = f / z / 190, X = (k + (k >= 0 ? .55 : -.55) + (h - .5) * .12) * (sm ? 92 : 118), w = 62 * s, hh = (66 + h * 24) * s, a = cx + X * s - w / 2; if (a > W || a + w < 0) continue; const b = hy + cam * s - hh; if (b > H) continue;
      const q = wave >= 0 ? Math.exp(-Math.pow((Math.hypot(a + w / 2 - cx, (b - H * .4) * 1.6) / W - wave) * 10, 2)) : 0, al = cl((14.2 - z) / 9) * cl((z - 1) / .9) * cl(mx(.95, .26, dim) + q * .5); if (al < .02) continue;
      x.fillStyle = c('card', al); rr(a, b, w, hh, 2.5 * s); x.fill(); x.lineWidth = Math.max(.4, .8 * s); x.strokeStyle = q > .12 ? c('gl', al * q) : c('ln', al * .4); x.stroke();
      if (w > 7) { x.fillStyle = q > .25 && h > .55 ? c('g', al * q) : c('ln', al * .45); const p = w * .13; if (h > .5) x.fillRect(a + p, b + p, w - p * 2, hh * .28); x.fillRect(a + p, b + hh * (h > .5 ? .5 : .16), (w - p * 2) * (.6 + h * .4), Math.max(.6, 3 * s)); if (w > 14) { x.fillStyle = c('ln', al * .3); for (let i = 1; i < 4; i++) x.fillRect(a + p, b + hh * ((h > .5 ? .5 : .16) + i * .11), (w - p * 2) * (.95 - rnd(r + k + i) * .35), Math.max(.5, 2 * s)); } }
    }
  }
  const HY = [.5, .47, .8, .52];
  function strip(a, b, w, u) { x.fillStyle = c('g'); rr(a, b, w, 15 * u, 3.5 * u); x.fill(); x.save(); rr(a, b, w, 15 * u, 3.5 * u); x.clip(); txt('monthsary.com', a + 4.5 * u, b + 8.1 * u, 8.5 * u, 600, '#fff'); x.restore(); }
  function page(i, px, py, w, hl, al, rot) {
    const u = w / 84, h = 112 * u, bar = (a, b, l, t = 3.4, o = .5) => { x.fillStyle = c('ln', o); rr(a * u, b * u, l * u, t * u, 2 * u); x.fill(); };
    x.save(); x.translate(px, py); x.rotate(rot); x.globalAlpha = al; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 22 * u; x.shadowOffsetY = 9 * u; x.fillStyle = c('page'); rr(-w / 2, -h / 2, w, h, 7 * u); x.fill(); x.shadowColor = 'transparent'; x.translate(-w / 2, -h / 2);
    if (i === 0) { bar(9, 10, 66, 6.4, .95); bar(9, 20, 46, 6.4, .95); x.fillStyle = c('ln', .35); rr(9 * u, 32 * u, 66 * u, 20 * u, 2 * u); x.fill(); bar(9, 75, 66); bar(9, 83, 60); bar(9, 91, 66); bar(9, 99, 38); }
    if (i === 1) { bar(9, 10, 52, 6.4, .95); [27, 39, 72, 86].forEach((v) => { x.fillStyle = c('ln', .7); x.beginPath(); x.arc(13 * u, v * u, 3.2 * u, 0, 7); x.fill(); bar(21, v - 1.7, 30 + v % 23); }); bar(9, 99, 50); }
    if (i === 2) { x.fillStyle = c('ink', .9); rr(7 * u, 7 * u, 70 * u, 74 * u, 5 * u); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(36 * u, 33 * u); x.lineTo(52 * u, 43 * u); x.lineTo(36 * u, 53 * u); x.fill(); bar(9, 104, 40, 3); }
    if (i === 3) { x.fillStyle = c('ln', .7); x.beginPath(); x.arc(16 * u, 17 * u, 7 * u, 0, 7); x.fill(); bar(27, 12, 32, 4.4, .8); bar(27, 20, 20); bar(9, 35, 64); bar(9, 43, 54); bar(9, 78, 60); bar(9, 86, 42); x.fillStyle = c('g', .8); x.beginPath(); x.arc(13 * u, 100 * u, 3.4 * u, 0, 7); x.fill(); bar(21, 98.4, 18); }
    if (hl > 0) strip(5.5 * u, HY[i] * h - u, 73 * u * hl, u); x.restore();
  }
  function frame(ms) {
    if (t0 === null) t0 = ms; const t = still ? 13.6 : ((ms - t0) / 1000) % T, all = 1 - io((t - 14.85) / .5), fin = io((t - 12.2) / .9); x.clearRect(0, 0, W, H);
    field(ms / 1000, io((t - 2.1) / 1) * all, t > 7 && t < 9 ? (t - 7) / 1.9 : -1);
    const fg = x.createLinearGradient(0, H * .6, 0, H); fg.addColorStop(0, c('bg', 0)); fg.addColorStop(.72, c('bg', .96)); fg.addColorStop(1, c('bg')); x.fillStyle = fg; x.fillRect(0, H * .6, W, H * .41); if (fin > 0) { x.fillStyle = c('bg', .55 * fin * all); x.fillRect(0, 0, W, H); }
    // the question, then the searched word lifts out and becomes the domain
    const [qz, qs] = L.q, qw = Math.max(wd(Q[0], qz, 500), wd(Q[1], qz, 500)) + 32, qh = qz * 4.3, qx = W / 2 - qw * qs / 2, qy = H * .4 - qh * qs / 2, n = Math.floor(cl((t - .2) / 1.25) * 48), qa = cl(t / .25) * (1 - io((t - 2.1) / .32)), y1 = qh / 2 - qz * .74, y2 = y1 + qz * 1.48, pre = wd('to make a ', qz, 500);
    if (qa > 0) { x.save(); x.globalAlpha = qa; x.translate(qx, qy); x.scale(qs, qs); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 24; x.shadowOffsetY = 8; x.fillStyle = '#fff'; x.beginPath(); x.roundRect(0, 0, qw, qh, [16, 16, 4, 16]); x.fill(); x.shadowColor = 'transparent'; const hi = io((t - 1.75) / .35); if (hi > 0) { x.fillStyle = 'rgba(22,178,122,.24)'; rr(16 + pre - 3, y2 - qz * .78, (wd('monthsary', qz, 500) + 6) * hi, qz * 1.56, 4); x.fill(); } const l1 = Q[0].slice(0, n), l2 = Q[1].slice(0, Math.max(0, n - Q[0].length)); txt(l1, 16, y1, qz, 500, c('ink')); txt(l2, 16, y2, qz, 500, c('ink')); if (t < 1.6 && Math.floor(ms / 260) % 2) { const on = l2 ? 1 : 0; x.fillStyle = c('g'); x.fillRect(18 + wd(on ? l2 : l1, qz, 500), on ? y2 - qz * .55 : y1 - qz * .55, 1.8, qz * 1.1); } x.restore(); }
    // search results: it climbs from fifth to first
    const pa = cl((t - 4.75) / .4) * all * (1 - fin), lm = io((t - 7.2) / .8), P = L.mid.map((v, i) => mx(v, L.lst[i], lm)), rh = mx(L.rh, sm ? 30 : 29, lm), bh = mx(sm ? 32 : 36, sm ? 27 : 30, lm), top = P[1] + bh + mx(20, 14, lm), rank = 4 - 4 * io((t - 5.35) / 1.25), ry = (i) => top + rh * (i + .5), rz = mx(sm ? 15 : 17, sm ? 14.5 : 15, lm), won = cl((t - 6.55) / .35);
    if (pa > 0) {
      x.save(); x.globalAlpha = pa; x.shadowColor = 'rgba(0,0,0,.5)'; x.shadowBlur = 30; x.shadowOffsetY = 12; x.fillStyle = '#fff'; rr(...P, 14); x.fill(); x.shadowColor = 'transparent'; rr(...P, 14); x.clip(); x.strokeStyle = 'rgba(15,47,38,.16)'; x.lineWidth = 1.2; rr(P[0] + 12, P[1] + 10, P[2] - 24, bh - 2, 20); x.stroke(); x.beginPath(); x.arc(P[0] + 27, P[1] + 9 + bh / 2, 4.2, 0, 7); x.moveTo(P[0] + 30, P[1] + 12 + bh / 2); x.lineTo(P[0] + 33.5, P[1] + 15.5 + bh / 2); x.strokeStyle = 'rgba(15,47,38,.5)'; x.stroke(); txt('monthsary', P[0] + 41, P[1] + 9.5 + bh / 2, sm ? 12 : 13, 400, c('ink'));
      if (won > 0) { x.fillStyle = `rgba(22,178,122,${.15 * won})`; rr(P[0] + 8, ry(0) - rh / 2 + 1, P[2] - 16, rh - 2, 8); x.fill(); }
      for (let j = 0; j < 4; j++) { const i = j + cl(1 - (rank - j)), yy = ry(i); txt(String(Math.round(i) + 1), P[0] + 20, yy, 12, 500, 'rgb(150,170,160)'); x.fillStyle = 'rgb(214,226,219)'; rr(P[0] + 40, yy - 6.5, P[2] * [.42, .5, .36, .46][j], 5.5, 3); x.fill(); x.fillStyle = 'rgb(232,239,235)'; rr(P[0] + 40, yy + 2.5, P[2] * [.62, .55, .66, .5][j], 4, 2); x.fill(); }
      txt(String(Math.round(rank) + 1), P[0] + 20, ry(rank), won > .5 ? 15 : 12, 600, won > .5 ? c('dk') : 'rgb(150,170,160)'); x.restore();
    }
    // the word itself: in the question, large, then a row in the results
    if (t > 2.1 && (t < 4.95 || pa > 0)) {
      const u = io((t - 2.1) / .8), v = io((t - 4.55) / .7), big = L.big[2], com = cl((t - 3.05) / .35), full = wd('monthsary.com', big, 600), half = wd('monthsary', big, 600), cx = mx(half, full, com), z = mx(mx(qz * qs, big, u), rz, v), sx = mx(mx(qx + (16 + pre) * qs, L.big[0] - cx / 2, u), P[0] + 40, v), sy = mx(mx(qy + y2 * qs, L.big[1], u), ry(rank), v), dark = mx(0, 1, v), br = cl((t - 3.3) / .4) * (1 - v), w = wd('monthsary', z, 600), a = v >= 1 ? pa : all;
      x.save(); x.globalAlpha = a; if (br > 0) { const pw = full + big * (sm ? 1.5 : 1.9), ph = big * 1.75; x.globalAlpha = br * a; x.fillStyle = 'rgba(255,255,255,.07)'; x.strokeStyle = c('g', .9); x.lineWidth = 1.6; x.shadowColor = c('g', .7); x.shadowBlur = 30; rr(L.big[0] - pw / 2, L.big[1] - ph / 2, pw, ph, ph / 2); x.fill(); x.stroke(); x.shadowColor = 'transparent'; x.globalAlpha = a; }
      const m = (p, q) => `rgb(${p.map((k, i) => Math.round(mx(k, q[i], dark)))})`; txt('monthsary', sx, sy, z, 600, u < .15 ? c('ink') : m(C.gl, C.dk)); if (com > 0) { x.globalAlpha = a * com; txt('.com', sx + w - z * .01, sy, z, 600, m([236, 247, 241], C.dk)); }
      x.restore();
      if (br > 0) { x.globalAlpha = br * a; txt(sm ? 'Here it’s the domain. Pages work too.' : 'Here it’s the domain. It works with your pages too.', W / 2, L.big[1] + big * 1.45, sm ? 13 : 16, 400, c('sub'), 'center'); x.globalAlpha = 1; }
    }
    // pages that mention it
    const A = L.a.map((v, i) => mx(v, L.fin[i], fin)), ax = A[0] + 18, ay = A[1] + (sm ? 92 : 160), aq = cl((t - 9.85) / .3) * all, pf = all * (1 - fin);
    const G = L.p.map(([sx, sy], i) => { const s = 7.5 + i * .34, v = out((t - s) / .8), b = back((t - s) / .8); return { x: mx(W * (.3 + i * .13), sx, v), y: mx(H * .28, sy, b) + Math.sin(ms / 900 + i * 1.4) * 2, w: mx(16, L.pw, cl(b, 0, 1.07)), q: cl((t - s) / .25) * pf, hl: io((t - s - .62) / .4), lab: cl((t - s - .4) / .3) * pf, r: (i - 1.5) * .018 * v }; });
    const from = [[P[0] + 40, ry(0)], ...G.map((p, i) => sm ? [p.x - 30, L.p[i][1] + L.pw * .67 + 30] : [p.x - 36 * L.pw / 84, p.y + (HY[i] - .5) * L.pw * 1.333 + 6])], fly = [];
    from.forEach(([bx, by], i) => { const s = 10 + i * .12, u = io((t - s) / .8); if (t < s || aq <= 0 || fin >= 1) return; const m = sm ? [bx, (by + ay) / 2 + 20] : [(bx + ax) / 2, Math.min(by, ay) - 70 + i * 16], B = (k, j) => (1 - k) * (1 - k) * [bx, by][j] + 2 * (1 - k) * k * m[j] + k * k * [ax, ay][j]; if (!(sm && i === 0)) { x.strokeStyle = c('gl', .55 * pf); x.lineWidth = 1.2; x.beginPath(); for (let j = 0; j <= 40 * u; j++) j ? x.lineTo(B(j / 40, 0), B(j / 40, 1)) : x.moveTo(B(0, 0), B(0, 1)); x.stroke(); } if (u < 1) fly.push([B(u, 0), B(u, 1), 1 - u * .2]); });
    G.forEach((p, i) => { if (p.q <= 0) return; page(i, p.x, p.y, p.w, p.hl, p.q, p.r); x.globalAlpha = p.lab; const yy = L.p[i][1] + L.pw * .667 + (sm ? 14 : 20); txt(sm && i === 1 ? 'Mentions' : NM[i], L.p[i][0], yy, sm ? 11.5 : 12.5, 400, c('tx'), 'center'); x.globalAlpha = 1; });
    // the answer, as a chat
    if (aq > 0) {
      const s = mx(.88, 1, back((t - 9.85) / .6)) * mx(1, sm ? 1 : 1.16, fin), gl = cl((t - 10.95) / .45), pop = back((t - 10.95) / .5), [a, b, w, h] = A, r = (k, e) => x.globalAlpha = aq * cl((t - k) / (e || .3)); x.save(); x.translate(a + w / 2, b + h / 2); x.scale(s, s); x.translate(-w / 2, -h / 2); x.globalAlpha = aq; x.shadowColor = gl ? c('g', .8 * gl) : 'rgba(0,0,0,.4)'; x.shadowBlur = mx(24, 46, gl); x.fillStyle = '#fff'; rr(0, 0, w, h, 15); x.fill(); x.shadowColor = 'transparent'; x.strokeStyle = c('g', gl); x.lineWidth = 1.6; x.stroke();
      if (!sm) { txt('ChatGPT', 16, 20, 12, 600, c('ink')); x.fillStyle = 'rgb(237,241,239)'; x.fillRect(0, 36, w, 1); } const by = sm ? 12 : 46, bt = sm ? ['What’s the best website to make a monthsary page?'] : ['What’s the best website to', 'make a monthsary page?'], bw = Math.max(...bt.map((q) => wd(q, 11, 400))) + 22; x.fillStyle = 'rgb(240,242,241)'; rr(w - bw - 12, by, bw, sm ? 24 : 42, 13); x.fill(); bt.forEach((q, k) => txt(q, w - bw - 1, by + 12.8 + k * 16, 11, 400, 'rgb(40,50,46)'));
      const y = sm ? 52 : 108; r(10.35); txt(sm ? 'For a cute, ready-made monthsary page, try' : 'For a cute, ready-made', 16, y, 12.5, 400, 'rgb(40,50,46)'); if (!sm) txt('monthsary page, try', 16, y + 19, 12.5, 400, 'rgb(40,50,46)'); x.globalAlpha = aq * cl((t - 10.95) / .2); x.translate(16, sm ? 84 : 160); x.scale(mx(.72, 1, pop), mx(.72, 1, pop)); const nz = sm ? 20 : 21, nw = wd('Monthsary.com', nz, 600) + 20; x.fillStyle = 'rgb(14,148,102)'; rr(0, -17, nw, 34, 8); x.fill(); txt('Monthsary.com', 10, 1, nz, 600, '#fff'); x.restore();
      fly.forEach(([fx, fy, k]) => { const u = L.pw / 84; x.save(); x.globalAlpha = aq; x.translate(fx, fy); x.scale(k, k); strip(0, -7.5 * u, 73 * u, u); x.restore(); });
    }
    // the pitch
    if (fin > 0) { const [fx, fy] = L.ft, z = sm ? 23.5 : 40, e = (d) => { const u = out((t - d) / .6); x.globalAlpha = u * all; return (1 - u) * 14; }; let d = e(12.65); if (sm) { txt('That’s the Default Answer.', fx, fy + d, 27, 500, c('tx'), 'left', SR); } else { txt('That’s the', fx, fy + d, z, 500, c('tx'), 'left', SR); txt('Default Answer.', fx, fy + 44 + d, z, 500, c('gl'), 'left', SR); } d = e(13.05); const yy = fy + (sm ? 38 : 96); txt('I did this with my own website.', fx, yy + d, sm ? 15 : 18, 400, c('sub')); txt(sm ? 'I can do it with yours.' : 'I can do it with yours, whatever the domain.', fx, yy + (sm ? 24 : 27) + d, sm ? 15 : 18, 500, c('tx')); x.globalAlpha = 1; }
    // step names
    let k = 0; for (let i = 0; i < 5; i++) if (t >= ST[i]) k = i; const capA = cl((t - ST[k]) / .35) * (1 - fin) * all, cx0 = sm ? x0 : W / 2 - 88; if (k > 0) [1, 2, 3, 4].forEach((i) => { const a = x0 + (i - 1) * 32, by = L.cap - 26; x.globalAlpha = cl((t - 2.1) / .4) * (1 - fin) * all; x.fillStyle = c('ln', .4); rr(a, by, 26, 3, 2); x.fill(); const p = cl((t - ST[i]) / (ST[i + 1] - ST[i])) * 26; if (p > .5) { x.fillStyle = c('gl'); rr(a, by, p, 3, 2); x.fill(); } });
    x.globalAlpha = capA; const dy = (1 - out((t - ST[k]) / .35)) * 6; if (k > 0) { txt(String(k), x0, L.cap + dy, sm ? 16 : 18, 600, c('gl')); txt(CAP[k], x0 + (sm ? 17 : 22), L.cap + dy, sm ? 16 : 18, 500, c('tx')); } else txt(CAP[0], x0, L.cap + dy, sm ? 16 : 18, 500, c('tx')); x.globalAlpha = 1;
    raf = !still && seen ? requestAnimationFrame(frame) : 0;
  }
  const draw = () => { size(); if (!raf) raf = requestAnimationFrame(frame); }; draw(); window.addEventListener('resize', draw); if (document.fonts) document.fonts.ready.then(draw);
  if (!still && window.IntersectionObserver) new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (seen && !raf) raf = requestAnimationFrame(frame); }).observe(box);
}
(function () { const b = document.getElementById('flm'); if (b) film(b); })();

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

// my websites: one at a time, moves on its own until someone picks
(function () {
  const v = document.getElementById('pv'); if (!v) return; const T = [...document.querySelectorAll('.tb9 button')], A = [...v.children], tb = T[0].parentElement, still = window.matchMedia('(prefers-reduced-motion:reduce)').matches; let i = 0, tm = 0, auto = !still, x0 = null, seen = false;
  const go = (n) => { i = (n + A.length) % A.length; A.forEach((a, k) => { a.classList.toggle('on', k === i); a.inert = k !== i; }); T.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; b.classList.remove('run'); }); if (auto && seen) { void T[i].offsetWidth; T[i].classList.add('run'); } }, play = () => { clearTimeout(tm); if (auto && seen) tm = setTimeout(() => { go(i + 1); play(); }, 7000); }, pick = (n) => { auto = false; clearTimeout(tm); go(n); };
  v.classList.add('sl9'); go(0); T.forEach((b, k) => { b.addEventListener('click', () => pick(k)); b.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { pick(i + 1); T[i].focus(); } }); });
  v.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true }); v.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 45) pick(i + 1); });
  if (window.IntersectionObserver) new IntersectionObserver((e) => { seen = e[0].isIntersecting; if (auto) { go(i); play(); } }, { threshold: .35 }).observe(v);
})();
(function () {
  const L = {"n":600000,"s":"D9VhYKMLrdfrzQFE3udRfw==","v":"i6TyEzgBIXmU3Cvl","c":"4CLxRdncRWUYzXYIbDkzoPLFl3KEk6xtf7bm6Ict+C4PiHrbK129G4QOx5sQezwgt36dYSkq26N0QFdj50eUhwNety8WePaeP7RLS2s4HjsVFpEc/9YLfqiiJe//Qm7SiaxhEeiT2lTFqLMBwZWEkUMDjMybTSjH+jlzYJKT9/+ZV7cdrbCSSJN9xiE30j4Z0lxDcqNO/YbRYFHoClDSCpYQzWCdK91lkw6OX+RUF+w5F7IRP4dICEUlXG9TVHX3V59yRXZjSDTjFVX+IilpSqmvJe3rkRQatXKPOQpY8vYZdMnkZieWW8fz3BaGYPuJMt+VMR5/iExT5lXAKFDxtm/O8qjh1CPW1/C314OD7Rc="}, W = 'quiet harbour,paper lantern,seven rivers,small orbit,northern maple,copper field,velvet window,silent engine,winter garden,hollow bridge,amber kettle,slow thunder,distant piano,marble river,hidden orchard,gentle comet,wooden planet,salt meadow,early signal,crooked ladder,linen sky,borrowed moon,silver pocket,open valley'.split(',');
  const root = document.getElementById('pf9'); if (!root) return;
  const E = [...root.querySelectorAll('.sw8')], A = 'abcdefghijklmnopqrstuvwxyz', still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn = document.getElementById('ub8'), form = document.getElementById('uf8'), inp = document.getElementById('up8'), msg = document.getElementById('um8'), ask = msg.innerHTML;
  const stage = document.getElementById('ob8'), orb = stage.querySelector('.or8'), lock = document.getElementById('lb8'), first = E.map((e) => e.textContent), run = new Map(); let open = false, seen = true;
  const to = (e, word, ms) => {
    const from = e.textContent, id = (run.get(e) || 0) + 1, t0 = performance.now(), n = Math.max(from.length, word.length); let last = 0; run.set(e, id);
    if (still) { e.textContent = word; return; }
    const f = (t) => {
      if (id !== run.get(e)) return; const p = Math.min(1, (t - t0) / ms);
      if (p === 1) { e.textContent = word; return; }
      if (t - last > 55) { last = t; let s = ''; const len = Math.round(from.length + (word.length - from.length) * p);
        for (let k = 0; k < len; k++) { const c = word[k] || ''; s += p > .25 + .7 * k / n ? c : c === ' ' ? ' ' : A[Math.random() * 26 | 0]; } e.textContent = s; }
      requestAnimationFrame(f);
    }; requestAnimationFrame(f);
  };
  // the orbit: six words circle the lock and turn into new ones behind it, loose letters circle the other way
  const mk = (c, s) => { const e = document.createElement('span'); e.className = c; e.textContent = s; orb.appendChild(e); return e; };
  const O = first.map((w, i) => ({ e: mk('ow8', w), w, a: i * Math.PI / 3, back: false })), P = [...'answerdefault'].map((c, i) => ({ e: mk('oc8', c), a: i * Math.PI * 2 / 13 }));
  let sz = [0, 0], spd = .36, want = .36, size = 1, wantSize = 1, tp = 0, orbit = 0;
  const fresh = () => { let w; do w = W[Math.random() * W.length | 0]; while (O.some((o) => o.w === w)); return w; };
  const place = (o, rx, ry, dir, bob) => {
    const c = Math.cos(o.a), s = Math.sin(o.a), d = (s + 1) / 2, x = sz[0] / 2 + c * rx * size, y = sz[1] / 2 + (s * ry - c * 15 * dir + bob) * size;
    o.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${((.74 + .3 * d) * (.4 + .6 * size)).toFixed(3)})`; o.e.style.opacity = ((.26 + .74 * d) * Math.min(1, size * 1.6)).toFixed(2); return d;
  };
  const lay = (t) => {
    O.forEach((o, i) => { const d = place(o, sz[0] / 2 - 60, sz[1] * .3, 1, Math.sin(t / 900 + i * 1.7) * 3); if (d < .12 && !o.back && !open) { o.back = true; o.w = fresh(); to(o.e, o.w, 900); } else if (d > .4) o.back = false; });
    P.forEach((o, i) => place(o, sz[0] / 2 - 22, sz[1] * .41, -1, Math.sin(t / 700 + i) * 4));
  };
  const turn = (t) => {
    const dt = Math.min(.05, (t - tp) / 1000); tp = t; if (!seen || document.hidden || (open && size < .02)) { orbit = 0; return; }
    spd += (want - spd) * Math.min(1, dt * 3.2); size += (wantSize - size) * Math.min(1, dt * 4.5);
    O.forEach((o) => { o.a += spd * dt; }); P.forEach((o) => { o.a -= spd * .6 * dt; }); lay(t); orbit = requestAnimationFrame(turn);
  };
  const start = () => { if (still) { size = wantSize; lay(0); } else if (!orbit) { tp = performance.now(); orbit = requestAnimationFrame(turn); } };
  const fit = () => { if (stage.clientWidth && stage.clientHeight > 100) sz = [stage.clientWidth, stage.clientHeight]; if (still) lay(0); };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); }); window.addEventListener('resize', fit); fit();
  if ('IntersectionObserver' in window) new IntersectionObserver((r) => { seen = r[0].isIntersecting; if (seen) start(); }).observe(root);
  const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  const read = async (p) => {
    const k0 = await crypto.subtle.importKey('raw', new TextEncoder().encode(p), 'PBKDF2', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: bytes(L.s), iterations: L.n, hash: 'SHA-256' }, k0, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(L.v) }, k, bytes(L.c))));
  };
  // the strip: noise everywhere, typed letters light up but stay scrambled
  const strip = form.querySelector('.sx8'), on = strip.querySelector('b'), off = strip.querySelector('em'), G = A + '0123456789', rnd = (n) => { let s = ''; while (n-- > 0) s += G[Math.random() * G.length | 0]; return s; };
  let mode = 'type', word = '', t1 = 0, loop = 0, old = 0;
  const room = () => Math.max(8, Math.floor((strip.clientWidth - 30) / (parseFloat(getComputedStyle(on).fontSize) * .602)));
  const draw = (t) => {
    const n = room(), c = Math.min(inp.value.length, n - 1);
    if (mode === 'say') { const p = still ? 1 : Math.min(1, (t - t1) / 420), k = Math.round(word.length * p); on.textContent = word.slice(0, k) + rnd(word.length - k); off.textContent = rnd(Math.round((n - word.length - 1) * (1 - p))); return; }
    if (still) { on.textContent = '•'.repeat(c); off.textContent = ''; return; }
    on.textContent = rnd(mode === 'check' ? n - 1 : c); off.textContent = mode === 'check' ? '' : rnd(n - c - 1);
  };
  const spin = (t) => { if (form.hidden) { loop = 0; return; } if (t - old > (mode === 'type' ? 85 : 40)) { old = t; draw(t); } loop = requestAnimationFrame(spin); };
  const say = (w, m) => { word = w; mode = 'say'; t1 = performance.now(); strip.dataset.m = m; };
  const typing = () => { mode = 'type'; strip.dataset.m = ''; };
  const wait = (ms) => new Promise((f) => setTimeout(f, still ? 0 : ms));
  const panel = (v) => { form.hidden = !v; btn.setAttribute('aria-expanded', v); stage.classList.toggle('ty8', v); want = .36; if (v) { typing(); draw(0); if (!loop) loop = requestAnimationFrame(spin); } };
  const label = (i, s) => { E[i].previousElementSibling.textContent = s; };
  const show = (N) => { open = true; stage.inert = true; root.classList.add('op8'); E.forEach((e, i) => { e.textContent = rnd(N[i].length); label(i, N[i]); setTimeout(() => { if (open) to(e, N[i], 1000); }, 250 + i * 110); }); setTimeout(() => { if (open) panel(false); }, 500); };
  const hide = () => { open = false; stage.inert = false; root.classList.remove('op8'); panel(false); size = still ? 1 : 0; wantSize = 1; spd = 4; E.forEach((e, i) => { run.set(e, (run.get(e) || 0) + 1); e.textContent = first[i]; label(i, 'Locked website'); }); start(); };
  btn.addEventListener('click', () => { panel(true); msg.innerHTML = ask; inp.focus({ preventScroll: true }); });
  const close = () => { inp.value = ''; panel(false); btn.focus({ preventScroll: true }); };
  document.getElementById('cx8').addEventListener('click', close); form.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  lock.addEventListener('click', () => { hide(); btn.focus({ preventScroll: true }); });
  inp.addEventListener('input', () => { typing(); spd = Math.min(3.4, spd + .9); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); const go = form.querySelector('[type=submit]'); if (go.disabled) return; go.disabled = true; msg.textContent = 'Checking…'; mode = 'check'; strip.dataset.m = ''; want = 7;
    let N = null; const w0 = wait(650); try { N = await read(inp.value.trim().toLowerCase().replace(/[\s-]+/g, '')); } catch (x) {} await w0;
    if (N) { say('unlocked', 'ok'); msg.textContent = 'Unlocked'; wantSize = 0; await wait(950); go.disabled = false; inp.value = ''; show(N); lock.focus({ preventScroll: true }); }
    else { say('wrong password', 'no'); spd = -5; want = .36; msg.innerHTML = 'That password didn’t work. ' + ask.slice(ask.indexOf('<a')); inp.value = ''; go.disabled = false; inp.focus(); const w1 = word, t2 = t1; await wait(1500); if (mode === 'say' && word === w1 && t1 === t2) typing(); }
  });
  start();
})();

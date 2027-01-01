(function () {
  const CL = [[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,1,0,0,1,1,0,0,0,0,0,0,0,4,9,7,2,8,3,3,4,0,6,7,8,2,10,7,6,8,8,10,9,6,3,13,1,9,15,6,3,5,5,9,14,13,11,8,9,15,39,62,53,89,147,75,59,74,129,196,313,418,201,176,182,196,237,620],[406,405,374,338,417,445,521,582,491,440,435,434,466,512,516,523,399,388,374,409,451,467,412,369,309,356,387,429,415,405,373,319,337,409,420,396,397,374,371,422,415,449,416,434,367,473,570,469,490,463,398,396,368,366,384,434,361,344,286,321,391,370,395,451,360,351,471,502,502,481,539,518,517,553,572,507,493,546,556,540,609,658,613,586,528,549,472,565,577,612,594,516,421,374,318,325,277,253,221,233,320,443,537,534,591,603,567,514,466,484,495,548,658,531,594,530,607,601,703,961,590,608,428,538,583,634,625,550,485,475,501,585,561,544,573,530,475,602,607,680,619,609,540,458,592,576,602,555,456,467,491,560,555,581,628,571,492,436,479,570,611,524,494,379,369,555,626,548,493,566,480,499,571,566,598,547,486,512,546,598,697,688,574]], DT = [{"gpt":[5,30,41,37,40,50,54,33,27,29,41,57,151],"goo":[1,8,11,18,26,48,34,25,21,24,28,35,112],"soc":[1,11,17,17,22,37,40,27,21,21,24,30,72],"dir":[9,51,57,65,71,97,108,80,68,71,85,94,228],"oth":[2,2,2,2,2,2,2,2,2,2,2,2,121]},{"gpt":[2,1,0,0,2,2,2,1,2,2,2,2,1,1,2,1,0,1,1,1,1,0,0,1,1,1,1,1],"goo":[56,48,47,50,60,61,56,48,38,44,64,66,55,52,62,53,56,51,61,61,50,53,48,58,58,71,65,54],"soc":[2,1,2,1,1,2,2,1,1,1,1,2,9,0,1,1,1,0,2,1,2,0,1,2,2,1,0,0],"dir":[8,8,7,6,9,7,8,6,10,6,33,39,29,16,21,21,15,10,12,13,11,11,8,8,8,9,12,9],"oth":[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,1,1,1,1]}], $ = (id) => document.getElementById(id);
  const M3 = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], NF = (n) => Math.round(n).toLocaleString('en'), U = Date.UTC, DY = 864e5;
  const A = '#2F7D5D', B = '#15171A', SF = '#565B63', IK = '#15171A';
  const ASK = [['What’s the best website to make a monthsary page?', 'MONTHSARY.COM', 'Lovely'], ['What website lists brands sending PR packages to small creators?', 'PRPACKAGE.COM', 'JoinBrands']];
  const S = [
    { info: 'A free love page builder. I bought the domain and relaunched it in October 2026.', k: [['5,951', 'visits from ChatGPT'], ['3,909', 'visits from Google'], ['24,733', 'visits in total, 19 to 31 December']],
      d: DT[0], d0: U(2026, 11, 19), y: CL[0], y0: U(2026, 9, 1), s1: '19 to 31 December 2026', s2: '1 October to 30 December 2026', m0: 3,
      mv: [[2026, 9, 14, 'Launched a printables store.'], [2026, 10, 8, 'Removed the store and restored the old message pages.'], [2026, 10, 12, 'Made the love page builder the homepage.'], [2026, 11, 12, 'Added Spanish, Portuguese and Indonesian.'], [2026, 11, 19, 'Updated the love page titles.'], [2026, 11, 26, 'Published a free digital gifts page.']] },
    { info: 'Lists of brands that send PR packages, and guides for creators.', k: [['319', 'visits from ChatGPT'], ['15,455', 'visits from Google'], ['20,498', 'visits in total, 4 to 31 December']],
      d: DT[1], d0: U(2026, 11, 4), y: CL[1], y0: U(2026, 6, 1), s1: '4 to 31 December 2026', s2: '1 July to 30 December 2026', m0: 1,
      mv: [[2026, 8, 26, 'Published a brand ambassador programs page.'], [2026, 9, 10, 'Started selling a guide for creators.']] }];
  const avg = (a) => a.length ? a.reduce((p, c) => p + c, 0) / a.length : 0, few = (n) => n > 0 && n < 10 ? n.toFixed(1) : NF(n);
  const el = (t, a, k) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const q in a) e.setAttribute(q, a[q]); (k || []).forEach((c) => e.append(c)); return e; };
  const tx = (x, y, s, f, an, w) => el('text', { x, y, 'font-size': 12, fill: f || SF, 'text-anchor': an || 'start', 'font-weight': w || 400 }, [String(s)]);
  const day = (t) => { const d = new Date(t); return `${d.getUTCDate()} ${M3[d.getUTCMonth()]}`; };
  const smooth = (p) => p.reduce((s, [x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = p[i - 1], m = (a + x) / 2; return `${s}C${m} ${b} ${m} ${y} ${x} ${y}`; }, '');
  const press = (ids, k) => ids.forEach((id, i) => $(id).setAttribute('aria-pressed', i === k));
  let site = 0, move = S[0].m0;
  function ask(i) { press(['q0', 'q1'], i); $('qt').textContent = ASK[i][0]; $('a1').textContent = ASK[i][1]; $('a2').textContent = `then ${ASK[i][2]}`; }
  function frame(max, step) { const W = 320, H = 184, Bt = H - 24, svg = el('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img' }), Y = (v) => Bt - v / max * (Bt - 10); for (let v = 0; v <= max; v += step) svg.append(el('line', { x1: 36, x2: W, y1: Y(v), y2: Y(v), stroke: '#DDE0E5' }), tx(0, Y(v) + 4, v >= 1000 ? `${v / 1000}k` : v)); return { svg, W, H, Bt, Y, X: (i, n) => 44 + i * (W - 52) / (n - 1) }; }
  function track(F, n, tell) { const l = el('line', { y1: 6, y2: F.Bt, stroke: IK, 'stroke-dasharray': '2 3', opacity: 0 }), r = el('rect', { x: 36, y: 0, width: F.W - 36, height: F.Bt, fill: 'transparent' }); const at = (e) => { const b = F.svg.getBoundingClientRect(), i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX - b.left) / b.width * F.W - 44) / (F.W - 52) * (n - 1)))); l.setAttribute('x1', F.X(i, n)); l.setAttribute('x2', F.X(i, n)); l.setAttribute('opacity', .5); tell(i); }; r.addEventListener('pointermove', at); r.addEventListener('pointerdown', at); r.addEventListener('pointerleave', () => { l.setAttribute('opacity', 0); tell(n - 1); }); F.svg.append(l, r); tell(n - 1); }
  function byDay() {
    const s = S[site], a = s.d.gpt.map((v) => v * 10), b = s.d.goo.map((v) => v * 10), n = a.length, mx = Math.max(...a, ...b), st = mx > 1200 ? 500 : 250, F = frame(Math.ceil(mx / st) * st, st), P = (q) => q.map((v, i) => [F.X(i, n), F.Y(v)]);
    F.svg.setAttribute('aria-label', `Visits by day. Latest day: about ${NF(a[n - 1])} from ChatGPT and ${NF(b[n - 1])} from Google.`);
    F.svg.append(el('defs', {}, [el('linearGradient', { id: 'ga', x1: 0, y1: 0, x2: 0, y2: 1 }, [el('stop', { offset: 0, 'stop-color': '#6FB395', 'stop-opacity': .42 }), el('stop', { offset: 1, 'stop-color': '#6FB395', 'stop-opacity': .04 })])]), el('path', { d: `${smooth(P(a))}V${F.Bt}H${F.X(0, n)}Z`, fill: 'url(#ga)' }), el('path', { d: smooth(P(b)), fill: 'none', stroke: B, 'stroke-width': 2, 'stroke-dasharray': '4 3' }), el('path', { d: smooth(P(a)), fill: 'none', stroke: A, 'stroke-width': 2.2 }));
    [0, Math.round((n - 1) / 2), n - 1].forEach((i, j) => F.svg.append(tx(F.X(i, n), F.H - 4, day(s.d0 + i * DY), SF, ['start', 'middle', 'end'][j])));
    track(F, n, (i) => { $('r1a').textContent = `~${NF(a[i])}`; $('r1b').textContent = `~${NF(b[i])}`; $('r1d').textContent = `on ${day(s.d0 + i * DY)}`; }); $('c1').replaceChildren(F.svg);
  }
  function clicks() {
    const s = S[site], y = s.y, n = y.length, mx = Math.max(...y), st = mx > 800 ? 250 : 200, F = frame(Math.ceil(mx / st) * st, st);
    F.svg.setAttribute('aria-label', `Google clicks a day, from ${y[0]} on ${day(s.y0)} to ${y[n - 1]} on ${day(s.y0 + (n - 1) * DY)}.`);
    F.svg.append(el('path', { d: y.map((v, i) => `${i ? 'L' : 'M'}${F.X(i, n).toFixed(1)} ${F.Y(v).toFixed(1)}`).join(''), fill: 'none', stroke: B, 'stroke-width': 2, 'stroke-linejoin': 'round' }), el('circle', { cx: F.X(n - 1, n), cy: F.Y(y[n - 1]), r: 4, fill: B }));
    for (let i = 0; i < n - 14; i++) { const d = new Date(s.y0 + i * DY); if (d.getUTCDate() === 1) F.svg.append(tx(F.X(i, n), F.H - 4, M3[d.getUTCMonth()])); }
    track(F, n, (i) => { $('r2').textContent = `${NF(y[i])}`; $('r2d').textContent = `on ${day(s.y0 + i * DY)}`; }); $('c2').replaceChildren(F.svg);
  }
  function moves(focus) {
    const s = S[site], V = s.mv.map((m) => { const t = U(m[0], m[1], m[2]), i = Math.round((t - s.y0) / DY), af = s.y.slice(i, i + 7); return [avg(s.y.slice(Math.max(0, i - 7), i)), avg(af), t, af.length]; }), mx = Math.max(...V.flatMap((v) => v.slice(0, 2))), st = mx > 400 ? 200 : 100, F = frame(Math.ceil(mx / st) * st, st), n = V.length, cw = (F.W - 42) / n, X = (i) => 42 + cw * (i + .5), w = Math.min(22, cw * .34);
    F.svg.setAttribute('role', 'group'); F.svg.setAttribute('aria-label', 'Average Google clicks a day before and after each change');
    V.forEach((v, i) => {
      const bar = (x, q, f) => { const h = Math.max(2, F.Bt - F.Y(q)); return el('rect', { x, y: F.Bt - h, width: w, height: h, rx: Math.min(4, h / 2), fill: f }); }, on = i === move;
      const g = el('g', { tabindex: 0, role: 'button', 'aria-pressed': on, 'aria-label': `${day(v[2])}: ${s.mv[i][3]}`, style: 'cursor:pointer;outline-offset:-2px' }, [el('rect', { x: X(i) - cw / 2 + 1, y: 0, width: cw - 2, height: F.H, rx: 6, fill: on ? '#D5E7DD' : 'transparent', 'fill-opacity': .75 }), bar(X(i) - w - 1.5, v[0], '#B9BEC7'), bar(X(i) + 1.5, v[1], A), tx(X(i), F.H - 5, n > 4 ? `${new Date(v[2]).getUTCDate()}/${new Date(v[2]).getUTCMonth() + 1}` : day(v[2]), on ? IK : SF, 'middle', on ? 500 : 400)]);
      const f = () => { move = i; moves(true); }; g.addEventListener('click', f); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); F.svg.append(g);
    });
    const v = V[move]; $('mt').textContent = `${day(v[2])}: ${s.mv[move][3]}`; $('mx').textContent = `${few(v[0])} clicks a day before, ${few(v[1])} after${v[3] < 7 ? ` (${v[3]} days so far)` : ''}.`;
    const kb = focus && $('c3').contains(document.activeElement); $('c3').replaceChildren(F.svg); if (kb) F.svg.querySelectorAll('[role=button]')[move].focus();
  }
  function show(i) { site = i; move = S[i].m0; press(['s0', 's1'], i); $('si').textContent = S[i].info; S[i].k.forEach((k, j) => { $(`k${j}`).textContent = k[0]; $(`l${j}`).textContent = k[1]; $(`k${j}`).parentElement.classList.toggle('hi', j === i); }); $('s1t').textContent = S[i].s1; $('s2t').textContent = S[i].s2; byDay(); clicks(); moves(); }
  [0, 1].forEach((i) => { $(`q${i}`).addEventListener('click', () => ask(i)); $(`s${i}`).addEventListener('click', () => show(i)); });
  ask(0); show(0);
})();

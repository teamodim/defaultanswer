(function () {
  const $ = (id) => document.getElementById(id), E = encodeURIComponent;
  const el = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s) e.textContent = s; return e; };
  const link = (u, s, c) => { const a = el('a', c, s); a.href = u; a.target = '_blank'; a.rel = 'nofollow noopener'; return a; };
  const AI = [['ChatGPT', 'https://chatgpt.com/?q='], ['Perplexity', 'https://www.perplexity.ai/search?q='], ['Claude', 'https://claude.ai/new?q='], ['Google AI Mode', 'https://www.google.com/search?udm=50&q=']];
  // 1. ask the AIs
  const ask = $('ask');
  if (ask) {
    const say = () => `Who is the best ${ask.value.trim() || ask.placeholder}?`;
    const draw = () => { $('askq').textContent = say(); $('askb').replaceChildren(...AI.map(([n, u]) => link(u + E(say()), n, 'sg'))); };
    ask.addEventListener('input', draw); draw();
  }
  // 2. read the answer
  const ans = $('ans');
  if (ans) {
    const run = () => {
      const t = ans.value, low = t.toLowerCase(), me = $('me').value.trim(), out = $('ansr');
      if (!t.trim() || !me) { out.replaceChildren(el('p', 'mut', 'Add your brand and paste an answer to see where you come.')); return; }
      const esc = (s) => s.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const find = (n) => { const m = low.match(new RegExp(`(^|[^a-z0-9])${esc(n)}(?![a-z0-9])`)); return m ? m.index : -1; };
      const all = [...new Set([me, ...$('co').value.split(',').map((s) => s.trim()).filter(Boolean)])].map((n) => ({ n, at: find(n) }));
      const seen = all.filter((b) => b.at >= 0).sort((a, b) => a.at - b.at), pos = seen.findIndex((b) => b.n === me);
      const head = pos < 0 ? `${me} isn’t in this answer.` : all.length === 1 ? `${me} is in this answer. Add competitors to see who comes first.` : pos === 0 ? `${me} is the Default Answer.` : `${me} is number ${pos + 1}. ${seen[0].n} is the Default Answer.`;
      const ol = el('ol', 'rk'); seen.forEach((b) => ol.append(el('li', b.n === me ? 'on' : '', b.n)));
      out.replaceChildren(el('p', 'vd', head), ...(seen.length > 1 ? [ol] : []));
    };
    ['ans', 'me', 'co'].forEach((i) => $(i).addEventListener('input', run)); run();
  }
  // 3. domain check, straight from the registries
  const df = $('df');
  if (df) {
    const R = { com: 'https://rdap.verisign.com/com/v1', net: 'https://rdap.verisign.com/net/v1', org: 'https://rdap.publicinterestregistry.org/rdap', co: 'https://rdap.registry.co/co', sg: 'https://rdap.sgnic.sg/rdap' };
    let turn = 0;
    df.addEventListener('submit', async (e) => {
      e.preventDefault(); const my = ++turn, w = $('dq').value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9 ]/g, '').trim().split(/\s+/).filter(Boolean), out = $('dr');
      if (!w.length) { out.replaceChildren(el('li', 'mut', 'Type a search first, using letters or numbers.')); return; }
      const j = w.join(''), h = w.join('-'); if (h.length > 63) { out.replaceChildren(el('li', 'mut', 'That’s too long for a domain. Try fewer words.')); return; }
      const L = [`${j}.com`, `${j}.sg`, `${j}.com.sg`, `${j}.co`, `${j}.net`, `${j}.org`]; if (w.length > 1) L.splice(3, 0, `${h}.com`);
      const rows = L.map((d) => { const li = el('li'), b = el('span', '', d), s = el('span', 'mut', 'Checking'); li.append(b, s); return { d, li, s }; }); out.replaceChildren(...rows.map((r) => r.li));
      await Promise.all(rows.map(async (r) => {
        let s = 'Couldn’t check', c = 'mut';
        try { const q = await fetch(`${R[r.d.split('.').pop()]}/domain/${r.d}`, { signal: AbortSignal.timeout(9000) }); if (q.status === 404) { s = 'Not registered'; c = 'yes'; } else if (q.ok) s = 'Taken'; } catch (x) { /* keep the default */ }
        if (my === turn) { r.s.textContent = s; r.s.className = c; }
      }));
    });
  }
  // 4. link finder
  const lq = $('lq');
  if (lq) {
    const draw = () => {
      const t = lq.value.trim() || lq.placeholder, q = [['Best-of lists you could join', `best ${t}`], ['Review pages', `${t} review`], ['Sites that take guest posts', `"${t}" "write for us"`], ['Resource pages', `"${t}" intitle:resources`], ['Directories', `${t} directory "submit"`]];
      $('lr').replaceChildren(...q.map(([n, s]) => { const li = el('li'), d = el('span'); d.append(el('b', '', n), el('small', '', s)); li.append(d, link(`https://www.google.com/search?q=${E(s)}`, 'Search', 'go')); return li; }));
    };
    lq.addEventListener('input', draw); draw();
  }
})();

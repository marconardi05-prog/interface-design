/* segni.js: lo strato dei segni di revisione, condiviso dalle tre dashboard.
   La vetrina (index.html) manda messaggi; questo file disegna i segni a matita
   sugli elementi con [data-pin] e applica il test dello scambio del font.
   Messaggi in arrivo:
     { k: 'pins', on: true, items: [{ id: '1', sev: 'b' | 'r' | 'n' | 's' }], active: '1' }
     { k: 'swap', on: true }
   Messaggio in uscita, al clic su un segno: { k: 'pin', id: '1' } */
{
  const colori = { b: '#2f5bd3', r: '#d6343b', n: '#6b6f76', s: '#24a16a' };
  const css = `
.segni{position:absolute;left:0;top:0;width:0;height:0;z-index:2147483000;pointer-events:none}
.segni .box{position:absolute;border:2px solid var(--c);border-radius:8px;background:color-mix(in srgb,var(--c) 7%,transparent);transition:opacity .18s cubic-bezier(.23,1,.32,1)}
.segni .box.on{border-width:3px;background:color-mix(in srgb,var(--c) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 18%,transparent)}
.segni .box.off{opacity:.35}
.segni button{position:absolute;pointer-events:auto;width:28px;height:28px;margin:0;padding:0;border-radius:50%;border:2px solid var(--c);background:#fff;color:var(--c);font:700 13px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.18)}
.segni button.on{background:var(--c);color:#fff}
.segni button:focus-visible{outline:3px solid var(--c);outline-offset:2px}
html.swap,html.swap *{font-family:Inter,system-ui,sans-serif!important;letter-spacing:normal!important}
`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  const layer = document.createElement('div');
  layer.className = 'segni';
  let stato = { on: false, items: [], active: null };
  let interLoaded = false;

  const draw = () => {
    layer.textContent = '';
    if (!stato.on) return;
    if (!layer.isConnected) document.body.appendChild(layer);
    const sx = window.scrollX, sy = window.scrollY;
    for (const it of stato.items) {
      const els = [...document.querySelectorAll('[data-pin="' + it.id + '"]')]
        .map(el => el.getBoundingClientRect()).filter(r => r.width || r.height);
      if (!els.length) continue;
      const c = colori[it.sev] || colori.n;
      const on = stato.active === it.id;
      const dim = stato.active && !on;
      for (const q of els) {
        const box = document.createElement('div');
        box.className = 'box' + (on ? ' on' : '') + (dim ? ' off' : '');
        box.style.cssText = '--c:' + c + ';left:' + (q.left + sx - 4) + 'px;top:' + (q.top + sy - 4) + 'px;width:' + (q.width + 8) + 'px;height:' + (q.height + 8) + 'px';
        layer.append(box);
      }
      const r = els[0];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = on ? 'on' : '';
      b.textContent = it.id;
      b.setAttribute('aria-label', 'Segno ' + it.id);
      b.style.cssText = '--c:' + c + ';left:' + Math.max(2, r.left + sx - 14) + 'px;top:' + Math.max(2, r.top + sy - 14) + 'px';
      b.addEventListener('click', () => window.parent.postMessage({ k: 'pin', id: it.id }, '*'));
      layer.append(b);
    }
  };

  window.addEventListener('message', (e) => {
    const m = e.data || {};
    if (m.k === 'pins') {
      stato = { on: !!m.on, items: m.items || [], active: m.active || null };
      if (stato.active) {
        const el = document.querySelector('[data-pin="' + stato.active + '"]');
        if (el) el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
      requestAnimationFrame(draw);
    }
    if (m.k === 'swap') {
      if (m.on && !interLoaded) {
        const l = document.createElement('link');
        l.rel = 'stylesheet';
        l.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap';
        document.head.appendChild(l);
        interLoaded = true;
      }
      document.documentElement.classList.toggle('swap', !!m.on);
      setTimeout(draw, 60);
    }
  });

  const ro = new ResizeObserver(() => draw());
  ro.observe(document.documentElement);
  window.addEventListener('scroll', () => draw(), true);
  if (document.fonts) document.fonts.ready.then(draw);
  window.parent.postMessage({ k: 'pronto', pagina: location.pathname.split('/').pop() }, '*');
}

/* Cómo se navega por plandespegue.com (17-dic). Lo recoge y lo enseña la Torre (sistemas/torre/app/torre/web.py).
   publicar.sh lo mete en todas las páginas. Sin cookies ni nada guardado en el móvil: cada carga de página manda,
   cada 10 s y al irse, su ruta, de dónde llegó, el tiempo leyendo de verdad, hasta dónde baja, los segundos por sección
   y qué pulsa. La Torre junta las páginas de una misma visita y no cuenta a Alex ni a los robots.
   ?c=<código> (el código del negocio, el de su brújula) une la visita a ese negocio: se quita de la barra y viaja en
   los enlaces internos. En /p/ (MiniApps) la ruta lleva también #pieza-código. ?vista=alex: no cuenta. No mide la brújula (/b/, ya medida) ni lo que va dentro de un iframe. */
(() => {
  if (window.top !== window || /^\/(b|w)\//.test(location.pathname)) return;
  const U = window.PD_MEDIR || 'https://torre.plandespegue.com/torre/medir/web';
  if (/^(127\.|localhost)/.test(location.hostname) && !window.PD_MEDIR) return;   // la maqueta local no cuenta
  const q = new URLSearchParams(location.search);
  if (q.get('vista') === 'alex') return;
  let C = q.get('c');
  if (C && /^[a-z0-9-]{4,20}$/.test(C)) {
    q.delete('c');
    history.replaceState(history.state, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash);
  } else C = null;

  const T0 = Date.now();
  const S = (crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2) + T0.toString(36)).replace(/[^A-Za-z0-9]/g, '').slice(0, 32);
  let ref = '';
  try {
    if (document.referrer) {
      const r = new URL(document.referrer);
      ref = r.host === location.host ? r.pathname : r.host;
    }
  } catch (e) { /* sin referencia */ }

  let act = 0, p = 0, ult = Date.now(), cam = true, cs = null;
  const sec = {}, cl = [], R = [];
  const t = () => Math.round((Date.now() - T0) / 1000);
  const ev = (k, d) => { if (R.length < 200) { R.push(d === undefined ? [t(), k] : [t(), k, d]); cam = true; } };
  const mov = () => { ult = Date.now(); };
  ['scroll', 'touchstart', 'pointermove', 'keydown', 'wheel'].forEach((e) => addEventListener(e, mov, { passive: true }));
  const prof = () => { const h = document.documentElement, x = Math.max(h.scrollHeight, 1); return Math.min(100, Math.round((scrollY + innerHeight) / x * 100)); };
  const secs = () => [...document.querySelectorAll('section[id],[data-medir]')].map((s) => [s, (s.dataset.medir || s.id).slice(0, 40)]);
  let lista = secs();
  setTimeout(() => { lista = secs(); }, 2500);                     // lo que pinta el JS de la página, también
  const en = () => { const c = innerHeight / 2; for (const [e, k] of lista) { const r = e.getBoundingClientRect(); if (r.top <= c && r.bottom >= c) return k; } return null; };
  setInterval(() => {
    if (document.visibilityState !== 'visible' || Date.now() - ult > 30000) return;
    act++; cam = true; p = Math.max(p, prof());
    const k = en();
    if (k) { sec[k] = (sec[k] || 0) + 1; if (k !== cs) { cs = k; ev('s', k); } }
  }, 1000);

  // qué pulsa: lo que importa con su nombre (WhatsApp, Aplicar, Suscribirse…); el resto, su texto
  const nombre = (a) => {
    if (a.dataset && a.dataset.evento) return a.dataset.evento.slice(0, 50);   // MiniApps: el evento con su nombre (filtro:…, ficha:…)
    const h = a.getAttribute('href') || '';
    if (/wa\.me|whatsapp\.com/i.test(h)) return 'WhatsApp';
    if (/^tel:/i.test(h)) return 'Llamar';
    if (/^mailto:/i.test(h)) return 'Correo';
    if (/\/aplicar/.test(h)) return 'Aplicar';
    if (a.href && a.host && a.host !== location.host) return 'Sale a ' + a.host.replace(/^www\./, '');
    return ((a.getAttribute('aria-label') || a.textContent || '').replace(/\s+/g, ' ').trim() || a.id || '?').slice(0, 50);
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-evento],a,button,summary'); if (!a) return; mov();
    const n = nombre(a);
    if (!cl.includes(n) && cl.length < 30) cl.push(n);
    ev('c', n);
    // el código viaja en los enlaces internos: toda la navegación queda unida al negocio
    if (C && a.matches('a[href]') && a.host === location.host && !/^\/(b|w)\//.test(a.pathname) && !a.href.includes('c=')) {
      const u = new URL(a.href); u.searchParams.set('c', C); a.href = u.toString();
    }
  }, true);
  // MiniApps: lo que no es un clic (mover una barra…) se apunta con pdEvento('distancia:500 m')
  window.pdEvento = (n) => { n = String(n).slice(0, 50); mov(); if (!cl.includes(n) && cl.length < 30) cl.push(n); ev('c', n); };
  document.addEventListener('submit', (e) => {
    const n = e.target.closest('[data-nl]') || /correo|email/i.test(e.target.innerHTML) ? 'Suscribirse' : 'Envía un formulario';
    if (!cl.includes(n)) cl.push(n); ev('c', n);
  }, true);

  const env = (fin) => {
    if (!cam && !fin) return; cam = false;
    const b = JSON.stringify({ s: S, u: location.pathname + (/^\/p\//.test(location.pathname) ? location.hash.slice(0, 40) : ''), c: C, r: ref, a: act, p: Math.max(p, prof()), sec, k: cl, t: R, w: innerWidth + 'x' + innerHeight });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(U, new Blob([b], { type: 'text/plain' }))) return;
      fetch(U, { method: 'POST', body: b, keepalive: true, mode: 'no-cors', credentials: 'include' });
    } catch (e) { /* sin red: no pasa nada */ }
  };
  setTimeout(() => env(false), 1500);
  setInterval(() => env(false), 10000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { ev('o'); env(true); } else { ev('v'); mov(); } });
  addEventListener('pagehide', () => env(true));
})();

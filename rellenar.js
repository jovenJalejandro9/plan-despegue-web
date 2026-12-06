/* Maqueta: rellenar cada «dato por confirmar» en la propia web, escribiendo o con el micrófono.
   Usa almacen.js. No aparece con ?limpio ni en la web publicada (no hay lista de huecos). */
(() => {
  const A = window.PDAlmacen;
  const hash = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return 'h' + h.toString(36); };
  let datos = {}, listo = false;

  const css = document.createElement('style');
  css.textContent = `
.huecos[open]{left:12px;right:12px;max-width:640px}
.huecos ol{max-height:70vh;padding:12px 12px 12px 36px}
.huecos li{margin:0;padding:12px 0;border-bottom:1px solid #eceff3}
.huecos li:last-child{border-bottom:0}
.huecos .r-dato{display:block;margin-bottom:8px;font-weight:500}
.huecos li.r-ok .r-dato{color:#5f6b7a}
.huecos li.r-ok::marker{color:#0f9d58}
.huecos .r-fila{display:flex;gap:8px;align-items:flex-start}
.huecos textarea{flex:1;min-height:44px;resize:vertical;font:inherit;padding:10px 12px;border:1px solid #cfd6df;border-radius:12px;background:#fafbfc;color:#10223a}
.huecos textarea:focus{outline:2px solid #3A5BFF;outline-offset:1px;background:#fff}
.huecos .r-estado{display:block;min-height:16px;margin-top:4px;font-size:12px;color:#8a94a3}
.huecos .r-cabeza{margin:-4px 0 8px -24px;font-size:13px;color:#5f6b7a}
.huecos summary .r-cuenta{background:rgba(255,255,255,.22);border-radius:999px;padding:1px 8px}`;
  document.head.append(css);

  const cuenta = d => {
    const lis = [...d.querySelectorAll('li[data-k]')], ok = lis.filter(li => li.classList.contains('r-ok')).length;
    const s = d.querySelector('summary'); if (!s || !lis.length) return;
    let c = s.querySelector('.r-cuenta'); if (!c) { c = document.createElement('span'); c.className = 'r-cuenta'; s.append(' ', c); }
    c.textContent = `${ok}/${lis.length} rellenados`;
  };

  const mejora = () => {
    const d = document.getElementById('huecos'); if (!d || !listo) return;
    const ol = d.querySelector('ol'); if (!ol) return;
    if (ol.dataset.r) { if (!d.querySelector('.r-cuenta')) cuenta(d); return; }
    ol.dataset.r = '1';
    const cab = document.createElement('p'); cab.className = 'r-cabeza';
    cab.textContent = 'Escribe o dicta cada dato. Se guarda solo.' + (A.modo() === 'navegador' ? ' (Solo en este navegador.)' : '');
    ol.prepend(cab);
    ol.querySelectorAll('li').forEach(li => {
      const texto = li.textContent.trim(), k = hash(texto);
      li.dataset.k = k;
      const et = document.createElement('span'); et.className = 'r-dato'; et.innerHTML = li.innerHTML; li.textContent = '';
      const fila = document.createElement('div'); fila.className = 'r-fila';
      const ta = document.createElement('textarea'); ta.rows = 1; ta.placeholder = 'Tu respuesta…'; ta.setAttribute('aria-label', texto);
      ta.value = (datos[k] && datos[k].respuesta) || '';
      const est = document.createElement('small'); est.className = 'r-estado';
      const marca = () => li.classList.toggle('r-ok', !!ta.value.trim());
      let t, ultimo = ta.value.trim();
      const guarda = () => { clearTimeout(t); marca(); cuenta(d);
        t = setTimeout(async () => {
          const r = ta.value.trim(); if (r === ultimo) return; ultimo = r;
          est.textContent = 'Guardando…';
          const v = { respuesta: r, hueco: texto, pagina: A.pagina, fecha: new Date().toISOString() };
          datos[k] = v;
          try { await A.guarda('respuestas', k, v); est.textContent = 'Guardado'; } catch (e) { est.textContent = 'No se ha podido guardar'; }
        }, 600); };
      ta.addEventListener('input', guarda);
      fila.append(ta);
      if (A.hayMic()) fila.append(A.botonMic(ta, guarda));
      li.append(et, fila, est); marca();
    });
    cuenta(d);
  };

  A.lee('respuestas').then(o => { datos = o || {}; }).catch(() => {}).finally(() => {
    listo = true;
    new MutationObserver(mejora).observe(document.body, { childList: true, subtree: true });
    mejora();
  });
})();

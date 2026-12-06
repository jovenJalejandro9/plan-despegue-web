/* Maqueta: dónde se guarda lo que Alex escribe (datos por confirmar y notas) y el micrófono.
   claude.ai → base de datos del artifact + dictado · 127.0.0.1 → herramientas/servidor.py (plan/<colección>.json) · si no, este navegador. */
window.PDAlmacen = (() => {
  const LOCAL = /^(127\.0\.0\.1|localhost)$/.test(location.hostname);
  let modo = 'navegador', db = null, mic = null;
  const ls = c => JSON.parse(localStorage.getItem('pd-' + c) || '{}');
  const listo = (async () => {
    if (!window.claude && !LOCAL) await new Promise(r => setTimeout(r, 400));
    if (window.claude && window.claude.use) {
      try { db = await window.claude.use('db'); if (db) modo = 'claude'; } catch (e) {}
      try { const d = await window.claude.use('dictation'); if (d) mic = { tipo: 'claude', d }; } catch (e) {}
    }
    if (modo === 'navegador' && LOCAL) { try { if ((await fetch('/_datos/respuestas', { cache: 'no-store' })).ok) modo = 'local'; } catch (e) {} }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!mic && SR) mic = { tipo: 'web', SR };
    return modo;
  })();
  const lee = async c => {
    await listo;
    if (modo === 'claude') { const s = await db.collection(c).get(); const o = {}; s.docs.forEach(d => { o[d.id] = d.data(); }); return o; }
    if (modo === 'local') return (await fetch('/_datos/' + c, { cache: 'no-store' })).json();
    return ls(c);
  };
  const guarda = async (c, k, v) => {
    await listo;
    if (modo === 'claude') return db.doc(c + '/' + k).set(v);
    if (modo === 'local') { const r = await fetch('/_datos/' + c, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ k, v }) }); if (!r.ok) throw r.status; return; }
    const t = ls(c); t[k] = v; localStorage.setItem('pd-' + c, JSON.stringify(t));
  };
  const borra = async (c, k) => {
    await listo;
    if (modo === 'claude') return db.doc(c + '/' + k).delete();
    if (modo === 'local') { const r = await fetch('/_datos/' + c, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ k, borrar: true }) }); if (!r.ok) throw r.status; return; }
    const t = ls(c); delete t[k]; localStorage.setItem('pd-' + c, JSON.stringify(t));
  };

  /* Micrófono: añade lo dictado al final del cuadro de texto */
  let activo = null;
  const para = () => { if (activo) activo.parar(); };
  const dicta = (ta, boton, alCambiar) => {
    if (!mic) return;
    if (activo && activo.ta === ta) return para();
    para();
    let fijo = ta.value ? ta.value.replace(/\s*$/, ' ') : '';
    const pon = (txt, parcial) => { ta.value = fijo + txt; if (!parcial) { fijo = ta.value.replace(/\s*$/, ' '); alCambiar && alCambiar(); } };
    const fin = () => { boton.classList.remove('oye'); boton.setAttribute('aria-pressed', 'false'); ta.value = ta.value.trimEnd(); alCambiar && alCambiar(); activo = null; };
    boton.classList.add('oye'); boton.setAttribute('aria-pressed', 'true');
    if (mic.tipo === 'claude') {
      const d = mic.d, q = [];
      const quita = () => q.forEach(f => typeof f === 'function' && f());
      q.push(d.onPartial(({ text }) => pon(text, true)), d.onFinal(({ text }) => pon(text, false)),
        d.onState(({ state }) => { if (state === 'idle' && activo && activo.ta === ta) { quita(); fin(); } }));
      activo = { ta, parar: () => d.stop() };
      d.start().catch(e => { quita(); fin(); if (String(e && (e.code || e.message || e)).includes('not_granted')) mic = null; });
    } else {
      const r = new mic.SR(); r.lang = 'es-ES'; r.interimResults = true; r.continuous = true;
      r.onresult = ev => { for (let i = ev.resultIndex; i < ev.results.length; i++) pon(ev.results[i][0].transcript, !ev.results[i].isFinal); };
      r.onend = fin; r.onerror = fin;
      activo = { ta, parar: () => r.stop() };
      try { r.start(); } catch (e) { fin(); }
    }
  };
  const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  const botonMic = (ta, alCambiar) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'pd-mic'; b.innerHTML = MIC;
    b.setAttribute('aria-label', 'Dictar'); b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => { dicta(ta, b, alCambiar); ta.focus(); });
    return b;
  };
  const css = document.createElement('style');
  css.textContent = `.pd-mic{flex:0 0 44px;width:44px;height:44px;border-radius:50%;border:0;background:#eef1ff;color:#3A5BFF;cursor:pointer;display:grid;place-items:center;padding:0}
.pd-mic svg{width:20px;height:20px}.pd-mic.oye{background:#D3115F;color:#fff;animation:pdOye 1.2s ease-in-out infinite}
@keyframes pdOye{50%{box-shadow:0 0 0 8px rgba(211,17,95,.18)}}`;
  document.head.append(css);
  const pagina = (location.pathname.match(/\/(despegue-2026|propuesta|estudio|aplicar|apuntes)\//) || [, 'portada'])[1];
  return { listo, lee, guarda, borra, botonMic, hayMic: () => !!mic, modo: () => modo, pagina, para };
})();

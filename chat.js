/* Chat de Plan Despegue: el mismo asistente del WhatsApp, dentro de la web.
   Se añade con <script src="chat.js" defer></script> (desde subcarpetas: ../chat.js).
   No guarda nada en el navegador: la conversación vive en esta pestaña. Servidor: whatsapp/bot.py (/web/chat). */
(() => {
  const SERVIDOR = 'https://m-d52a2f48a6.agentsites.dev/whatsapp/web/chat';
  const RAIZ = (document.currentScript?.src || '').replace(/chat\.js(\?.*)?$/, '');
  const sesion = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => (b % 36).toString(36)).join('') + Date.now().toString(36);
  const SUGERENCIAS = ['¿Cuánto cuesta?', '¿Qué incluye cada plan?', '¿Cómo funciona?'];

  const css = `
.pdc-boton{position:fixed;right:16px;bottom:16px;z-index:60;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:10px 18px 10px 14px;border:0;border-radius:999px;background:var(--tinta,#10223A);color:#fff;font:500 15px/20px var(--f,system-ui,sans-serif);cursor:pointer;box-shadow:0 14px 30px -12px rgba(16,34,58,.55);transition:transform .35s var(--ease,ease),bottom .35s var(--ease,ease)}
.pdc-boton:hover{transform:translateY(-2px)}
.pdc-boton svg{width:22px;height:22px;flex:none}
.pdc-boton.pdc-alto{bottom:80px}
.pdc-caja{position:fixed;right:16px;bottom:16px;z-index:2147483000;width:min(380px,calc(100vw - 32px));height:min(600px,calc(100dvh - 32px));display:flex;flex-direction:column;background:#fff;border-radius:22px;box-shadow:0 2px 4px rgba(16,34,58,.08),0 30px 70px -20px rgba(16,34,58,.45);overflow:hidden;font:400 15px/22px var(--f,system-ui,sans-serif);color:var(--tinta,#10223A);opacity:0;transform:translateY(16px) scale(.98);transform-origin:bottom right;pointer-events:none;transition:opacity .25s var(--ease,ease),transform .35s var(--ease,ease)}
.pdc-caja.pdc-abierta{opacity:1;transform:none;pointer-events:auto}
@media (max-width:639px){.pdc-caja{right:0;bottom:0;width:100vw;height:100dvh;border-radius:0}}
.pdc-cab{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 18px;border-bottom:1px solid var(--linea,#E3E8EF);position:relative}
.pdc-cab:after{content:"";position:absolute;left:0;right:0;top:0;height:3px;background:var(--marca,linear-gradient(90deg,#31D2BE,#3A5BFF 45%,#FF2E88 80%,#FFC21A))}
.pdc-cab b{display:block;font-weight:500;font-size:16px}
.pdc-cab small{display:block;color:var(--suave,#556579);font-size:13px;line-height:18px}
.pdc-cerrar{margin-left:auto;width:40px;height:40px;border:0;border-radius:50%;background:transparent;color:var(--suave,#556579);font-size:24px;line-height:1;cursor:pointer}
.pdc-cerrar:hover{background:var(--gris,#F6F7F9)}
.pdc-msgs{flex:1;overflow-y:auto;padding:18px 16px 8px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.pdc-m{max-width:86%;padding:10px 14px;border-radius:18px;white-space:pre-wrap;overflow-wrap:anywhere}
.pdc-m a{color:var(--azul-o,#2440C9)}
.pdc-bot{align-self:flex-start;background:var(--gris,#F6F7F9);border-bottom-left-radius:6px}
.pdc-yo{align-self:flex-end;background:var(--azul,#3A5BFF);color:#fff;border-bottom-right-radius:6px}
.pdc-yo a{color:#fff}
.pdc-escribe{align-self:flex-start;display:flex;gap:4px;padding:14px 16px;background:var(--gris,#F6F7F9);border-radius:18px;border-bottom-left-radius:6px}
.pdc-escribe i{width:7px;height:7px;border-radius:50%;background:#9AA6B6;animation:pdc-p 1.2s infinite ease-in-out}
.pdc-escribe i:nth-child(2){animation-delay:.15s}.pdc-escribe i:nth-child(3){animation-delay:.3s}
@keyframes pdc-p{0%,60%,100%{opacity:.35;transform:none}30%{opacity:1;transform:translateY(-3px)}}
.pdc-sug{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 10px}
.pdc-sug button,.pdc-acc a{border:0;border-radius:999px;padding:8px 14px;font:500 14px/18px var(--f,system-ui,sans-serif);cursor:pointer;text-decoration:none}
.pdc-sug button{background:#fff;color:var(--azul-o,#2440C9);box-shadow:inset 0 0 0 1.5px #C9D3F7}
.pdc-sug button:hover{background:var(--azul-t,#EEF2FF)}
.pdc-acc{align-self:stretch;display:flex;flex-wrap:wrap;gap:8px}
.pdc-acc a{background:var(--azul,#3A5BFF);color:#fff}
.pdc-acc a.pdc-wa{background:#1F8F55}
.pdc-acc a.pdc-sec{background:#fff;color:var(--azul-o,#2440C9);box-shadow:inset 0 0 0 1.5px #C9D3F7}
.pdc-form{display:flex;gap:8px;align-items:flex-end;padding:10px 12px 6px;border-top:1px solid var(--linea,#E3E8EF)}
.pdc-form textarea{flex:1;resize:none;max-height:120px;min-height:44px;padding:11px 14px;border:1.5px solid var(--linea,#E3E8EF);border-radius:22px;font:400 16px/20px var(--f,system-ui,sans-serif);color:inherit;outline:none}
.pdc-form textarea:focus{border-color:var(--azul,#3A5BFF)}
.pdc-form button{width:44px;height:44px;flex:none;border:0;border-radius:50%;background:var(--azul,#3A5BFF);color:#fff;cursor:pointer;display:grid;place-items:center}
.pdc-form button:disabled{opacity:.4;cursor:default}
.pdc-pie{padding:0 16px 12px;font-size:12px;line-height:17px;color:var(--suave,#556579);text-align:center}
.pdc-pie a{color:inherit}
@media (prefers-reduced-motion:reduce){.pdc-boton,.pdc-caja,.pdc-escribe i{transition:none;animation:none}}
`;
  const icono = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A1.5 1.5 0 0 1 4 14.5z"/></svg>';
  const flecha = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';

  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const boton = document.createElement('button');
  boton.className = 'pdc-boton'; boton.type = 'button'; boton.setAttribute('aria-haspopup', 'dialog');
  boton.innerHTML = icono + '<span>Pregúntanos</span>';
  const caja = document.createElement('div');
  caja.className = 'pdc-caja'; caja.setAttribute('role', 'dialog'); caja.setAttribute('aria-label', 'Chat de Plan Despegue'); caja.hidden = true;
  caja.innerHTML = `
    <div class="pdc-cab"><div><b>Plan Despegue</b><small>Asistente automático · contesta al momento</small></div>
      <button class="pdc-cerrar" type="button" aria-label="Cerrar el chat">×</button></div>
    <div class="pdc-msgs" aria-live="polite"></div>
    <div class="pdc-sug"></div>
    <form class="pdc-form"><label class="sr" for="pdc-t">Tu pregunta</label>
      <textarea id="pdc-t" rows="1" maxlength="800" placeholder="Escribe tu pregunta"></textarea>
      <button type="submit" aria-label="Enviar">${flecha}</button></form>
    <p class="pdc-pie">Te contesta un asistente automático, no una persona. <a href="${RAIZ}legal/privacidad.html" target="_blank">Cómo usamos tus datos</a></p>`;
  document.body.append(boton, caja);

  const $ = s => caja.querySelector(s);
  const msgs = $('.pdc-msgs'), ta = $('textarea'), enviar = $('.pdc-form button'), sug = $('.pdc-sug');
  let ocupado = false, cerrado = false;

  const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const enlaces = t => esc(t)
    .replace(/https?:\/\/[^\s<]+[^\s<.,;:!?)»]/g, u => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`)
    .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/(^|\s)\*([^*\n]+)\*(?=[\s.,;:!?]|$)/g, '$1<b>$2</b>');
  const abajo = () => { msgs.scrollTop = msgs.scrollHeight; };
  const burbuja = (quien, texto) => {
    const d = document.createElement('div'); d.className = 'pdc-m pdc-' + quien; d.innerHTML = enlaces(texto); msgs.appendChild(d); abajo(); return d;
  };
  const acciones = c => {
    const d = document.createElement('div'); d.className = 'pdc-acc';
    const txt = encodeURIComponent('Hola, vengo del chat de la web de Plan Despegue.');
    let h = '';
    if (c.whatsapp) h += `<a class="pdc-wa" href="https://wa.me/${c.whatsapp}?text=${txt}" target="_blank" rel="noopener"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.9L3.5 20.5l4.2-1.1A8.5 8.5 0 1 0 12 3.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8.6c.3-.6.6-.6.9-.6h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .4-.1.6l-.5.6c.4.9 1.3 1.8 2.3 2.3l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5v.4c0 .4-.2.8-.6 1-1.5.7-4.4-.6-6-2.9-.9-1.3-1.1-2.7-.6-3.8z" fill="currentColor"/></svg>Escribir por WhatsApp</a>`;
    if (c.correo) h += `<a class="${c.whatsapp ? 'pdc-sec' : ''}" href="mailto:${c.correo}">Escribir por correo</a>`;
    d.innerHTML = h; msgs.appendChild(d); abajo();
  };
  const pintaSug = () => {
    sug.innerHTML = SUGERENCIAS.map(s => `<button type="button">${esc(s)}</button>`).join('');
    sug.querySelectorAll('button').forEach(b => b.onclick = () => preguntar(b.textContent));
  };
  const crece = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 120) + 'px'; };
  const estadoEnviar = () => { enviar.disabled = ocupado || cerrado || !ta.value.trim(); ta.disabled = cerrado; };

  async function preguntar(texto) {
    texto = texto.trim(); if (!texto || ocupado || cerrado) return;
    sug.innerHTML = ''; burbuja('yo', texto); ta.value = ''; crece();
    ocupado = true; estadoEnviar();
    const esc3 = document.createElement('div'); esc3.className = 'pdc-escribe'; esc3.innerHTML = '<i></i><i></i><i></i>'; esc3.setAttribute('aria-label', 'Escribiendo');
    msgs.appendChild(esc3); abajo();
    let r;
    try {
      const res = await fetch(SERVIDOR, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ s: sesion, t: texto }) });
      r = await res.json();
    } catch (e) {
      r = { texto: 'No he podido conectar. Prueba otra vez en un momento.' };
    }
    esc3.remove(); ocupado = false;
    if (r.texto) burbuja('bot', r.texto);
    if (r.alex && r.contacto) { acciones(r.contacto); cerrado = true; ta.placeholder = 'Sigue con Alex con los botones'; }
    if (r.fin) cerrado = true;
    estadoEnviar(); if (!cerrado) ta.focus();
  }

  let primera = true;
  const abrir = () => {
    caja.hidden = false; requestAnimationFrame(() => caja.classList.add('pdc-abierta')); boton.style.visibility = 'hidden'; boton.setAttribute('aria-expanded', 'true');
    if (primera) { primera = false; burbuja('bot', 'Hola. Soy el asistente automático de Plan Despegue. Pregúntame lo que quieras sobre los planes, los precios o cómo trabajamos.'); pintaSug(); }
    setTimeout(() => ta.focus(), 150);
  };
  const cerrar = () => {
    caja.classList.remove('pdc-abierta'); boton.style.visibility = ''; boton.setAttribute('aria-expanded', 'false'); boton.focus();
    setTimeout(() => { if (!caja.classList.contains('pdc-abierta')) caja.hidden = true; }, 350);
  };
  boton.onclick = abrir;
  $('.pdc-cerrar').onclick = cerrar;
  caja.addEventListener('keydown', e => { if (e.key === 'Escape') cerrar(); });
  $('.pdc-form').onsubmit = e => { e.preventDefault(); preguntar(ta.value); };
  ta.addEventListener('input', () => { crece(); estadoEnviar(); });
  ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); preguntar(ta.value); } });
  estadoEnviar();

  /* En el móvil la web tiene un botón fijo abajo («Ver precios»): cuando se ve, el del chat sube */
  const fijos = document.querySelectorAll('.fijo');
  const recoloca = () => boton.classList.toggle('pdc-alto', [...fijos].some(f => f.classList.contains('ver') && getComputedStyle(f).display !== 'none'));
  fijos.forEach(f => new MutationObserver(recoloca).observe(f, { attributes: true, attributeFilter: ['class'] }));
  addEventListener('resize', recoloca); recoloca();
})();

/* WhatsApp de Plan Despegue, visible en toda la web.
   - Botón flotante abajo a la derecha que abre un panel: eliges el motivo, completas un dato y sale el mensaje escrito.
   - «Hablar con nosotros» (todo enlace a #contacto) y cualquier [data-wa] abren el mismo panel.
   - Donde haya [data-wa-en-pagina] (Negocio Local) se pinta el mismo formulario dentro de la página.
   Lo carga letras.js en todas las páginas públicas. Al otro lado contesta el bot (whatsapp/prompt.md conoce estos mensajes). */
(function () {
  if (window.__wa) return; window.__wa = true;
  var NUM = '34747004805', CORREO = 'equipo@plandespegue.com';
  /* El municipio abierto sale de mapa-pruebas/comun/base.js (MP.ABIERTO) donde está cargado; si no, este. Cambiarlo a la vez. */
  var MUNI = (window.MP && MP.ABIERTO && MP.ABIERTO.m) || 'Tres Cantos';
  var enNL = /\/negocio-local(\/|$)/.test(location.pathname);

  var ICONO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.9.99 6.68 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.44-9.45 9.44m8.04-17.48A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.3l5.69-1.49a11.34 11.34 0 0 0 5.43 1.38h.01c6.26 0 11.36-5.1 11.36-11.37 0-3.03-1.18-5.89-3.33-8.03"/></svg>';
  var CRUZ = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

  /* Motivos. msg(v) arma el mensaje con lo que escriba en el campo (puede venir vacío). */
  var PARTICIPAR = { id: 'participar', et: 'Tengo un negocio en ' + MUNI + ' y quiero participar', campo: { et: 'Nombre de tu negocio', ph: 'Floristería Lirio' },
    msg: function (v) { return v ? 'Hola, soy de ' + v + ', un negocio de ' + MUNI + ', y me gustaría participar en Despegue Negocio Local.' : 'Hola, tengo un negocio en ' + MUNI + ' y me gustaría participar en Despegue Negocio Local.'; } };
  var AYTO = { id: 'ayuntamiento', et: 'Escribo desde un ayuntamiento', campo: { et: 'Municipio', ph: 'Colmenar Viejo' },
    msg: function (v) { var pre = v.match(/^(?:excm[oa]\.?\s+)?(?:ayuntamiento|ayto\.?)\s+(?:(del?)\s+)?/i), m = (pre ? v.slice(pre[0].length) : '') || v;
      return 'Hola, escribo desde el Ayuntamiento ' + (pre && /^del$/i.test(pre[1] || '') ? 'del ' : 'de ') + (m || '…') + ' y nos gustaría que el próximo Despegue Negocio Local fuera en nuestro municipio.'; } };
  var COMO = { id: 'como', et: 'Quiero saber cómo funciona',
    msg: function () { return 'Hola, me gustaría saber cómo funciona Despegue Negocio Local.'; } };
  var PLAN = { id: 'plan', et: 'Quiero saber qué plan encaja con mi negocio', campo: { et: 'Tu negocio y dónde está', ph: 'Peluquería en Alcobendas' },
    msg: function (v) { return 'Hola, ' + (v ? 'tengo ' + v + ' y ' : '') + 'me gustaría saber qué plan encaja con mi negocio.'; } };
  var MITAD = { id: 'mitad', et: 'Quiero pedir Despegue 50 %', campo: { et: 'Tu negocio y dónde está', ph: 'Peluquería en Alcobendas' },
    msg: function (v) { return 'Hola, ' + (v ? 'tengo ' + v + ' y ' : '') + 'me gustaría pedir Despegue 50 %.'; } };
  var DUDA = { id: 'duda', et: 'Tengo otra duda',
    msg: function () { return 'Hola, tengo una duda sobre Plan Despegue.'; } };
  var MOTIVOS = enNL ? [PARTICIPAR, AYTO, COMO] : [PLAN, MITAD, DUDA];   /* en Plan Despegue nada de Negocio Local ni de un municipio (Alex, 14-dic) */

  var n = 0;
  function formulario(pre) {
    var id = 'wa' + (++n), el = document.createElement('div'), elegido = null, tocado = false;
    el.className = 'wa-cuerpo';
    el.innerHTML = '<p class="wa-preg" id="' + id + '-p">¿Sobre qué nos escribes?</p>' +
      '<ul class="wa-ops" role="radiogroup" aria-labelledby="' + id + '-p">' + MOTIVOS.map(function (m, i) {
        return '<li><button class="wa-op" type="button" role="radio" aria-checked="false" tabindex="' + (i ? -1 : 0) + '" data-m="' + m.id + '"><i aria-hidden="true"></i>' + m.et + '</button></li>'; }).join('') + '</ul>' +
      '<div class="wa-mas"><div>' +
        '<label class="wa-campo" hidden><span></span><input type="text" autocomplete="off" maxlength="80"></label>' +
        '<div class="wa-chat"><span id="' + id + '-m">Tu mensaje (puedes cambiarlo)</span><textarea class="wa-msg" rows="3" aria-labelledby="' + id + '-m"></textarea></div>' +
      '</div></div>' +
      '<div class="wa-pie"><a class="wa-ir" href="https://wa.me/' + NUM + '" target="_blank" rel="noopener" aria-disabled="true">' + ICONO + 'Enviar por WhatsApp</a>' +
      '<p class="wa-alt">o escríbenos a <a href="mailto:' + CORREO + '">' + CORREO + '</a></p></div>';
    var ops = [].slice.call(el.querySelectorAll('.wa-op')), mas = el.querySelector('.wa-mas'), campo = el.querySelector('.wa-campo'),
      inp = campo.querySelector('input'), msg = el.querySelector('.wa-msg'), ir = el.querySelector('.wa-ir');
    function enlace() { var t = msg.value.trim() || (elegido ? elegido.msg(inp.value.trim()) : ''); ir.href = 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(t); }   /* mensaje vaciado: va el del motivo, que el bot sepa a qué viene */
    /* el mensaje crece al escribir (field-sizing): que su última línea no quede bajo el botón verde fijo */
    function verMsg() { if (el.closest('.wa-panel')) requestAnimationFrame(function () { el.querySelector('.wa-chat').scrollIntoView({ block: 'nearest' }); }); }
    function escribe() { if (!tocado && elegido) msg.value = elegido.msg(inp.value.trim()); enlace(); verMsg(); }
    function elige(b, foco) {
      ops.forEach(function (o) { var si = o === b; o.setAttribute('aria-checked', si); o.tabIndex = si ? 0 : -1; });
      elegido = MOTIVOS.filter(function (m) { return m.id === b.dataset.m; })[0]; tocado = false;
      campo.hidden = !elegido.campo;
      if (elegido.campo) { campo.querySelector('span').textContent = elegido.campo.et; inp.placeholder = elegido.campo.ph; inp.value = ''; }
      mas.classList.add('ver'); ir.removeAttribute('aria-disabled'); escribe();
      if (foco) b.focus();
      /* en el panel del móvil, que se vea el mensaje que se va a mandar (si no, queda bajo el botón verde) */
      if (el.closest('.wa-panel')) setTimeout(function () { el.querySelector('.wa-chat').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 280);
    }
    ops.forEach(function (b, i) {
      b.addEventListener('click', function () { elige(b); if (elegido.campo && matchMedia('(pointer:fine)').matches) setTimeout(function () { inp.focus(); }, 60); });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); elige(ops[(i + d + ops.length) % ops.length], true); }
      });
    });
    inp.addEventListener('input', escribe);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); ir.click(); } });
    msg.addEventListener('input', function () { tocado = true; enlace(); verMsg(); });
    ir.addEventListener('click', function (e) { if (!elegido) e.preventDefault(); });
    if (pre) elige(ops[0]);   /* el primer motivo ya elegido: el mensaje y el botón se ven listos, sin botón gris apagado */
    return el;
  }

  var raiz, lanza, panel, velo, ultimoFoco;
  function abre(e) {
    if (e) e.preventDefault();
    if (panel) return;
    ultimoFoco = document.activeElement;
    velo = document.createElement('div'); velo.className = 'wa-velo'; velo.addEventListener('click', cierra);
    panel = document.createElement('div'); panel.className = 'wa-panel'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'Escribir a Plan Despegue por WhatsApp');
    panel.innerHTML = '<div class="wa-cab"><span class="wa-ava">' + ICONO + '</span><span class="wa-quien"><b>Plan Despegue</b><small><i aria-hidden="true"></i>Escríbenos por WhatsApp</small></span>' +
      '<button class="wa-cerrar" type="button" aria-label="Cerrar">' + CRUZ + '</button></div>';
    panel.appendChild(formulario(!enNL));
    panel.querySelector('.wa-cerrar').addEventListener('click', cierra);
    raiz.append(velo, panel);
    lanza.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () { requestAnimationFrame(function () { velo.classList.add('ver'); panel.classList.add('ver'); }); });
    setTimeout(function () { var o = panel && panel.querySelector('.wa-op'); if (o) o.focus({ preventScroll: true }); }, 30);
    document.addEventListener('keydown', teclas);
  }
  function cierra() {
    if (!panel) return;
    var p = panel, v = velo; panel = velo = null;
    p.classList.remove('ver'); v.classList.remove('ver');
    setTimeout(function () { p.remove(); v.remove(); }, 260);
    lanza.setAttribute('aria-expanded', 'false');
    document.removeEventListener('keydown', teclas);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus({ preventScroll: true });
  }
  function teclas(e) {
    if (e.key === 'Escape') return cierra();
    if (e.key !== 'Tab' || !panel) return;   // el foco no sale del panel
    var f = [].slice.call(panel.querySelectorAll('button,a[href],input,textarea')).filter(function (x) { return x.offsetParent && x.tabIndex >= 0 && !x.hasAttribute('aria-disabled'); });
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  }

  function monta() {
    raiz = document.createElement('div'); raiz.className = 'wa-raiz';
    lanza = document.createElement('button'); lanza.type = 'button'; lanza.className = 'wa-lanza entra';
    lanza.setAttribute('aria-haspopup', 'dialog'); lanza.setAttribute('aria-expanded', 'false'); lanza.setAttribute('aria-label', 'Escribir a Plan Despegue por WhatsApp');
    lanza.innerHTML = ICONO + '<span>WhatsApp</span>';
    lanza.addEventListener('click', abre);
    raiz.appendChild(lanza); document.body.appendChild(raiz);
    /* En el móvil, si la cabecera ya enseña «Hablar con nosotros», el botón flotante espera a que se baje:
       en la primera pantalla tapaba texto (requisitos de /aplicar/, «En pocas palabras» de los legales). */
    var cabBtn = document.querySelector('header a.btn[href$="#contacto"]');
    if (matchMedia('(max-width:639px)').matches && cabBtn && cabBtn.getBoundingClientRect().width > 0 && (window.scrollY || 0) < 60) {
      lanza.classList.remove('entra'); lanza.classList.add('dormido');
      var despierta = function () {
        if ((window.scrollY || 0) < 60) return;
        window.removeEventListener('scroll', despierta);
        lanza.classList.remove('dormido'); lanza.classList.add('entra');
      };
      window.addEventListener('scroll', despierta, { passive: true });
    }
    /* «Hablar con nosotros» y cualquier [data-wa] abren el panel */
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href$="#contacto"], [data-wa]');
      if (a) abre(e);   // el menú móvil ya se cierra solo al pulsar un enlace (app.js / base.js)
    });
    /* el botón de la cabecera lleva el icono: se ve de un vistazo que es WhatsApp */
    [].forEach.call(document.querySelectorAll('header a.btn[href$="#contacto"]'), function (b) { b.classList.add('wa-cab-btn'); b.insertAdjacentHTML('afterbegin', ICONO); });
    /* Gancho entre el mapa y el contador: un campo opcional y el botón; el enlace ya va escrito en el HTML (funciona sin JS) */
    [].forEach.call(document.querySelectorAll('[data-wa-gancho]'), function (f) {
      var i = f.querySelector('input'), a = f.querySelector('a');
      var arma = function () { var v = i.value.trim(); a.href = 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(v
        ? 'Hola, soy de ' + v + ', un negocio de ' + MUNI + ', y me gustaría saber si Despegue Negocio Local es para mí.'
        : 'Hola, tengo un negocio en ' + MUNI + ' y me gustaría saber si Despegue Negocio Local es para mí.'); };
      i.addEventListener('input', arma); arma();
      f.addEventListener('submit', function (e) { e.preventDefault(); a.click(); });
    });
    [].forEach.call(document.querySelectorAll('[data-wa-en-pagina]'), function (c) { c.classList.add('wa-raiz'); c.appendChild(formulario()); });
  }

  /* ===== Correo que nunca se queda muerto =====
     Un mailto: no abre nada si el ordenador no tiene app de correo (muchos Mac, Windows sin Outlook, dentro de WhatsApp o Instagram).
     Por eso cada enlace de correo de la web abre una tarjeta pequeña con la dirección y tres salidas: copiarla, Gmail o la app de correo. */
  var tarjeta = null, ultimoFoco = null;
  function cierraCorreo() {
    if (!tarjeta) return;
    var t = tarjeta; tarjeta = null; t.classList.remove('ver');
    document.removeEventListener('keydown', escCorreo, true);
    setTimeout(function () { t.remove(); }, 200);
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  function escCorreo(e) { if (e.key === 'Escape') { e.preventDefault(); cierraCorreo(); } }
  function abreCorreo(a) {
    cierraCorreo();
    var url = a.getAttribute('href'), m = url.replace(/^mailto:/i, '').split('?'), para = decodeURIComponent(m[0]) || CORREO;
    var q = new URLSearchParams(m[1] || ''), asunto = q.get('subject') || '', cuerpo = q.get('body') || '';
    var gmail = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(para) + (asunto ? '&su=' + encodeURIComponent(asunto) : '') + (cuerpo ? '&body=' + encodeURIComponent(cuerpo) : '');
    var t = document.createElement('div'); t.className = 'wa-raiz co-tarjeta'; t.setAttribute('role', 'dialog'); t.setAttribute('aria-label', 'Escribirnos por correo');
    t.innerHTML = '<button class="co-cerrar" type="button" aria-label="Cerrar">' + CRUZ + '</button>' +
      '<p class="co-et">Escríbenos a</p><p class="co-dir">' + para + '</p>' +
      '<div class="co-ops"><button class="co-op co-copiar" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" fill="none" stroke="currentColor" stroke-width="2"/></svg><span>Copiar la dirección</span></button>' +
      '<a class="co-op" href="' + gmail + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7.5 12 13l9-5.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/></svg><span>Abrir en Gmail</span></a>' +
      '<a class="co-op" data-correo-directo href="' + url.replace(/"/g, '&quot;') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h12M12 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Abrir mi app de correo</span></a></div>';
    document.body.appendChild(t); tarjeta = t; ultimoFoco = a;
    /* junto al botón si cabe; en móvil, como hoja desde abajo */
    if (!matchMedia('(max-width:639px)').matches) {
      var r = a.getBoundingClientRect(), w = t.offsetWidth, h = t.offsetHeight;
      var x = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)), y = r.bottom + 10 + h < innerHeight - 12 ? r.bottom + 10 : Math.max(12, r.top - 10 - h);
      t.style.left = x + 'px'; t.style.top = y + 'px';
    }
    requestAnimationFrame(function () { t.classList.add('ver'); });
    t.querySelector('.co-cerrar').addEventListener('click', cierraCorreo);
    var cop = t.querySelector('.co-copiar');
    cop.addEventListener('click', function () {
      var hecho = function () { cop.classList.add('ok'); cop.querySelector('span').textContent = 'Copiada'; setTimeout(function () { if (cop.isConnected) { cop.classList.remove('ok'); cop.querySelector('span').textContent = 'Copiar la dirección'; } }, 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(para).then(hecho, function () { selecciona(); });
      else selecciona();
      function selecciona() { var r = document.createRange(); r.selectNodeContents(t.querySelector('.co-dir')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { if (document.execCommand('copy')) hecho(); } catch (e) {} }
    });
    [].forEach.call(t.querySelectorAll('a.co-op'), function (o) { o.addEventListener('click', function () { setTimeout(cierraCorreo, 150); }); });
    document.addEventListener('keydown', escCorreo, true);
    setTimeout(function () { cop.focus({ preventScroll: true }); }, 30);
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="mailto:"]');
    if (tarjeta && !e.target.closest('.co-tarjeta') && (!a || a.hasAttribute('data-correo-directo'))) { cierraCorreo(); }
    if (!a || a.hasAttribute('data-correo-directo') || a.closest('.co-tarjeta')) return;
    e.preventDefault(); abreCorreo(a);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', monta); else monta();
})();

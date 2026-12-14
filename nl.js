/* Alta en la newsletter: manda el correo al servidor de altas y explica qué pasa después */
(function () {
  var URL_ALTA = 'https://m-d52a2f48a6.agentsites.dev/pd/alta';
  /* Si el servidor no responde (caída, red que lo bloquea…), que se pueda apuntar igualmente por correo */
  function planB(msg, email) {
    msg.className = 'nl-msg mal'; msg.textContent = 'No hemos podido apuntarte desde aquí. ';
    var a = document.createElement('a');
    /* WhatsApp primero: dentro de WhatsApp o Instagram, o sin app de correo, el mailto no abre nada */
    var w = document.createElement('a');
    w.href = 'https://wa.me/34747004805?text=' + encodeURIComponent('Hola, quiero recibir los Apuntes del Plan en ' + email + '.'); w.target = '_blank'; w.rel = 'noopener';
    w.textContent = 'Pídelo por WhatsApp';
    a.href = 'mailto:equipo@plandespegue.com?subject=' + encodeURIComponent('Apuntarme a los Apuntes del Plan') + '&body=' + encodeURIComponent('Quiero recibir los Apuntes del Plan en ' + email + '.');
    a.textContent = 'por correo';
    msg.append(w, ' o ', a, ' y lo hacemos nosotros.');
  }
  document.querySelectorAll('[data-nl]').forEach(function (f) {
    var msg = f.parentNode.querySelector('.nl-msg'), btn = f.querySelector('button');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = f.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) { msg.className = 'nl-msg mal'; msg.textContent = 'Revisa el correo: parece que le falta algo.'; f.email.focus(); return; }
      btn.disabled = true; msg.className = 'nl-msg'; msg.textContent = 'Enviando…';
      var ac = 'AbortController' in window ? new AbortController() : null, to = setTimeout(function () { if (ac) ac.abort(); }, 15000);
      fetch(URL_ALTA, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify({ email: email, web: f.web.value, origen: f.dataset.nl }), signal: ac ? ac.signal : undefined })
        .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
        .then(function (r) {
          if (r.j.ok && r.j.ya) { msg.className = 'nl-msg ok'; msg.textContent = 'Ya estabas apuntado. Te llega cada mes.'; f.reset(); }
          else if (r.j.ok) { msg.className = 'nl-msg ok'; msg.textContent = 'Te hemos enviado un correo. Pulsa «Confirmar mi correo» y listo.'; f.reset(); }
          else if (r.s === 429) { msg.className = 'nl-msg mal'; msg.textContent = 'Demasiados intentos. Prueba dentro de un rato.'; }
          else if (r.s === 400) { msg.className = 'nl-msg mal'; msg.textContent = 'Revisa el correo: parece que le falta algo.'; }
          else throw new Error('servidor');
        })
        .catch(function () { planB(msg, email); })
        .then(function () { clearTimeout(to); btn.disabled = false; });
    });
  });
})();

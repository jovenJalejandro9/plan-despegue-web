/* Alta en la newsletter: manda el correo al servidor de altas y explica qué pasa después */
(function () {
  var URL_ALTA = 'https://m-d52a2f48a6.agentsites.dev/pd/alta';
  document.querySelectorAll('[data-nl]').forEach(function (f) {
    var msg = f.parentNode.querySelector('.nl-msg'), btn = f.querySelector('button');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = f.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email)) { msg.className = 'nl-msg mal'; msg.textContent = 'Revisa el correo: parece que le falta algo.'; f.email.focus(); return; }
      btn.disabled = true; msg.className = 'nl-msg'; msg.textContent = 'Enviando…';
      fetch(URL_ALTA, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email, web: f.web.value, origen: f.dataset.nl }) })
        .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }); })
        .then(function (r) {
          if (r.j.ok && r.j.ya) { msg.className = 'nl-msg ok'; msg.textContent = 'Ya estabas apuntado. Te llega cada mes.'; f.reset(); }
          else if (r.j.ok) { msg.className = 'nl-msg ok'; msg.textContent = 'Te hemos enviado un correo. Pulsa «Confirmar mi correo» y listo.'; f.reset(); }
          else if (r.s === 429) { msg.className = 'nl-msg mal'; msg.textContent = 'Demasiados intentos. Prueba dentro de un rato.'; }
          else { msg.className = 'nl-msg mal'; msg.textContent = 'Revisa el correo: parece que le falta algo.'; }
        })
        .catch(function () { msg.className = 'nl-msg mal'; msg.textContent = 'No hemos podido apuntarte. Prueba otra vez en un momento.'; })
        .then(function () { btn.disabled = false; });
    });
  });
})();

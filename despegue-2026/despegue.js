/* Despegue 2026 · sello, contador al cierre y «Volver a mi web» */
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const C = ['#31D2BE', '#FF2E88', '#FFC21A', '#3A5BFF'];
  const CUT = [[93, 122], [22, 47.5], [47.5, 70], [70, 93]];

  /* La D de colores en el sello y en el cierre (LETRAS.icon, el mismo que la portada) */
  if (window.LETRAS && LETRAS.icon) {
    const svg = LETRAS.icon(C, CUT);
    const g = $('#d-icono');
    if (g) g.innerHTML = svg.replace(/^<svg[^>]*>|<\/svg>$/g, '');
    const fin = $('#d-fin-d');
    if (fin) fin.innerHTML = svg;
  }

  /* Volver a su propuesta: si viene de ella, a ella; si no, atrás en el historial */
  const ref = document.referrer && /\/propuesta\//.test(document.referrer) ? document.referrer : '';
  $$('[data-volver]').forEach(a => {
    if (ref) a.href = ref;
    a.addEventListener('click', e => { if (!ref) { e.preventDefault(); if (history.length > 1) history.back(); } });
  });

  /* Contador: cierre 31-ene-2027 23:59:59 en Madrid (CET, UTC+1). ?cerrado simula el final */
  const FIN = Date.UTC(2027, 0, 31, 22, 59, 59);
  const cerradoYa = new URLSearchParams(location.search).has('cerrado');
  const reloj = $('#reloj'), finReloj = $('#fin-reloj');
  const celdas = { d: $('[data-u=d]'), h: $('[data-u=h]'), m: $('[data-u=m]'), s: $('[data-u=s]') };
  const dos = n => String(n).padStart(2, '0');
  let t;
  const pinta = () => {
    const ms = cerradoYa ? 0 : FIN - Date.now();
    if (ms <= 0) {
      clearInterval(t);
      reloj.classList.add('cerrado');
      reloj.querySelector('.d-cerrado').hidden = false;
      finReloj.textContent = 'Despegue 2026 ha cerrado.';
      $$('[data-volver]').forEach(a => a.hidden = true);
      $('#h-fin').textContent = 'Gracias por mirarla.';
      return;
    }
    const s = Math.floor(ms / 1000);
    const d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), x = s % 60;
    celdas.d.textContent = d; celdas.h.textContent = dos(h); celdas.m.textContent = dos(m); celdas.s.textContent = dos(x);
    reloj.querySelector('.d-celdas').setAttribute('aria-label', `Quedan ${d} días, ${h} horas y ${m} minutos`);
    finReloj.innerHTML = d >= 1 ? `Quedan <b>${d}</b> ${d === 1 ? 'día' : 'días'} para el cierre.` : `Cierra <b>hoy</b> a las 23:59.`;
  };
  pinta();
  t = setInterval(pinta, 1000);
})();

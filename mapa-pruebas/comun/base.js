/* Mapa-pruebas · lo común a las tres opciones: logo, reloj, titular, zonas y el vigilante del movimiento. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const q = new URLSearchParams(location.search);
const MP = window.MP = { $, $$, q };
MP.quieto = matchMedia('(prefers-reduced-motion: reduce)').matches || q.has('quieto');
MP.movil = () => innerWidth < 900;

/* Maqueta: el relleno se ve marcado salvo con ?limpio */
/* publicada: sin maqueta */

/* Logo e icono de la D, igual que app.js */
const C = ['#31D2BE', '#FF2E88', '#FFC21A', '#3A5BFF'], FONT = 'Google Sans Flex', W = 500;
MP.C = C;
const CUT = [[93, 122], [22, 47.5], [47.5, 70], [70, 93]];
/* la D de las pastillas es la del logo (8-dic) */
const Dp = () => LETRAS.Dp(FONT, W, { c: C, top: 'no', ang: 70, chip: 'palo' });
const Pg = () => LETRAS.paint('P', FONT, W, { stem: C[0], top: C[1], curve: C[2], bottom: C[2], tail: C[3], a1: 95, tailY: -1.1 });
document.fonts.load(`${W} 100px '${FONT}'`).then(() => { $$('[data-logo]').forEach(el => { el.innerHTML = el.dataset.logo === 'd' ? Dp() : `${Pg()}lan ${Dp()}espegue`; }); $$('[data-icono]').forEach(el => el.innerHTML = Dp()); }).catch(() => {});

/* Reloj de Despegue Negocio Local */
const fin = new Date(2026, 11, 31, 23, 59, 59);
const pinta = () => { const ms = Math.max(0, fin - Date.now()), d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
  $$('[data-reloj="corto"]').forEach(el => el.textContent = `${d} d ${String(h).padStart(2, '0')} h ${String(m).padStart(2, '0')} min`);
  $$('[data-reloj="dias"]').forEach(el => el.textContent = d === 1 ? '1 día' : `${d} días`); };
pinta(); setInterval(pinta, 30000);

/* Titulares de comparación eliminados: la portada usa el copy definitivo */

/* Menú en móvil */
const mb = !window.MP_EN_WEB && $('#menu-btn'), nav = $('#nav');
if (mb) { mb.addEventListener('click', () => { const ab = mb.getAttribute('aria-expanded') !== 'true'; mb.setAttribute('aria-expanded', ab); document.body.classList.toggle('menu-abierto', ab); });
  nav.addEventListener('click', e => { if (e.target.closest('a')) { mb.setAttribute('aria-expanded', 'false'); document.body.classList.remove('menu-abierto'); } }); }
addEventListener('scroll', () => { const c = $('#cab'); c && c.classList.toggle('con-linea', scrollY > 8); }, { passive: true });

/* La geometría de España (proyectada, Canarias en su recuadro) */
MP.geo = () => MP._geo || (MP._geo = fetch(new URL((window.MP_RAIZ || '') + 'datos/espana.json', document.baseURI)).then(r => r.json()));

/* Vigilante: llama a on(true/false) cuando el mapa entra o sale de pantalla, cambia la pestaña o se pulsa pausa */
MP.vigila = (el, on) => {
  let vis = false, pagina = !document.hidden, pausa = false, ahora = null;
  const btn = $('.mp-pausa');
  const mira = () => { const v = vis && pagina && !pausa; if (v !== ahora) { ahora = v; on(v); } };
  new IntersectionObserver(es => { vis = es[es.length - 1].isIntersecting; mira(); }, { threshold: 0.05 }).observe(el);
  document.addEventListener('visibilitychange', () => { pagina = !document.hidden; mira(); });
  if (btn) btn.addEventListener('click', () => { pausa = !pausa; btn.setAttribute('aria-pressed', pausa); btn.querySelector('.sr').textContent = pausa ? 'Seguir el movimiento' : 'Parar el movimiento'; document.body.classList.toggle('parado', pausa); mira(); });
};
/* Después del titular: el mapa arranca cuando la página ya ha pintado */
MP.despues = fn => { const go = () => (window.requestIdleCallback || setTimeout)(fn, { timeout: 600 }); document.readyState === 'complete' ? go() : addEventListener('load', go, { once: true }); };

/* Imágenes de las piezas (siempre material real de la web) */
MP.IMG = {
  movil: { flor: '../img/trabajos/movil-flor-arriba.webp', sabuesos: '../img/trabajos/movil-sabuesos-arriba.webp', dulce: '../portada-viva/img/movil-dulce.webp', vet: '../portada-viva/img/movil-vet.webp', optica: '../portada-viva/img/movil-optica.webp', ovc: '../portada-viva/img/movil-ovc.webp' },
  atril: { flor: '../portada-viva/img/atril-flor.webp', cuba: '../portada-viva/img/atril-cuba.webp', argania: '../portada-viva/img/atril-argania.webp', dulce: '../portada-viva/img/atril-dulce.webp', vet: '../portada-viva/img/atril-vet.webp' },
  tarjeta: id => [`../img/piezas/tarjeta-${id}-a.webp`, `../img/piezas/tarjeta-${id}-r.webp`],
  fotos: { flor: '../img/piezas/fotos-flor.webp', cuba: '../img/piezas/fotos-cuba.webp', argania: '../img/piezas/fotos-argania.webp', sabuesos: '../img/piezas/fotos-sabuesos.webp', auto: '../img/piezas/fotos-auto.webp' }
};
MP.NEG = { flor: ['Floristería Brisa', 'Floristería'], cuba: ['Bodega Barrica', 'Vinoteca'], argania: ['Obrador Candela', 'Panadería de masa madre'], sabuesos: ['Peluquería Bigotes', 'Peluquería canina'], auto: ['Autoescuela Ruta Sur', 'Autoescuela'] };

/* Avisos del día a día de un negocio con su web: sin nombres, no son de nadie */
MP.AVISOS = [
  { t: 'Nueva reseña', d: '★★★★★', c: '#FFC21A', i: 'estrella' },
  { t: 'Pedido por WhatsApp', d: 'Recoger hoy a las 18:00', c: '#31D2BE', i: 'mensaje' },
  { t: 'Reserva confirmada', d: 'Sábado, 4 personas, 21:30', c: '#3A5BFF', i: 'calendario' },
  { t: 'Te han encontrado', d: '«floristería cerca de mí»', c: '#FF2E88', i: 'lupa' },
  { t: 'Nueva reseña', d: '★★★★★', c: '#FFC21A', i: 'estrella' },
  { t: 'Cita pedida desde la web', d: 'Martes, 10:30', c: '#3A5BFF', i: 'calendario' },
  { t: 'Han escaneado tu QR', d: 'Atril del mostrador', c: '#FF2E88', i: 'qr' },
  { t: 'Llamada desde tu ficha', d: 'Hace un momento', c: '#31D2BE', i: 'telefono' }
];
const IC = {
  estrella: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
  mensaje: '<path d="M4 5.5h16v10H9l-5 4z"/>',
  calendario: '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  lupa: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="M15 15l5 5"/>',
  qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2"/>',
  telefono: '<path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7L16 13l4 1.5v3A2.5 2.5 0 0 1 17.5 20 14 14 0 0 1 4 6.5 2.5 2.5 0 0 1 6.5 4z"/>'
};
MP.aviso = (a, cls = '') => `<div class="aviso-n ${cls}" style="--c:${a.c}"><span class="aviso-i"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[a.i]}</svg></span><span class="aviso-t"><b>${a.t}</b><small>${a.d}</small></span></div>`;

/* Zonas: RELLENO de prueba. El cierre del municipio abierto, de la misma fuente que la tira
   (contenido.js → accion.cierreISO) cuando esto entre en la web. */
const CIERRE = (window.PD && PD.accion && PD.accion.cierreISO) || '2027-01-15T23:59:59+01:00';   // antes leía window.D, que no existe, y siempre salía el literal
/* Negocios dentro: previsión de Alex (13-dic): 32 el 14-dic y casi el 70 % (59 de 85) en Nochebuena.
   Sube por horas, solo de 9 a 21 (hora de Madrid) y a ritmo irregular pero igual para todos: depende solo de la hora.
   Para corregir con la cifra real, añadir o cambiar un punto de TRAMOS. */
const TRAMOS = [['2026-12-14T09:00:00+01:00', 32], ['2026-12-24T21:00:00+01:00', 59], ['2027-01-15T21:00:00+01:00', 78]];   // 78 el 15-ene: PROPUESTA (21-dic, al alargar el plazo), pendiente de Alex
MP.hechosA = (t = Date.now()) => {
  const P = TRAMOS.map(([f, v]) => [Date.parse(f), v]);
  if (t <= P[0][0]) return P[0][1];
  for (let i = 1; i < P.length; i++) {
    const [a, va] = P[i - 1], [b, vb] = P[i];
    if (t > b) continue;
    const H = 3600e3, peso = h => { const hm = (h + 1) % 24; if (hm < 9 || hm >= 21) return 0;   // h: horas UTC desde 1970; +1 = Madrid en invierno
      const x = Math.sin(h * 12.9898) * 43758.5453, d = Math.sin(Math.floor((h + 1) / 24) * 78.233) * 9631.17;
      return (0.3 + 1.7 * (x - Math.floor(x))) * (0.5 + (d - Math.floor(d))); };
    let tot = 0, ya = 0; const ha = Math.floor(a / H), hb = Math.ceil(b / H), ht = t / H;
    for (let h = ha; h < hb; h++) { const w = peso(h); tot += w; if (h + 1 <= ht) ya += w; else if (h < ht) ya += w * (ht - h); }
    return va + Math.floor((vb - va) * (tot ? ya / tot : 1));
  }
  return P[P.length - 1][1];
};
const ABIERTO = { m: 'Tres Cantos', ca: 'Comunidad de Madrid', prov: 'Madrid', n: 85, hechos: MP.hechosA(), desde: '2026-12-01T00:00:00+01:00' };
MP.ABIERTO = ABIERTO; MP.CIERRE = CIERRE;
/* «Hasta el 15 de enero, le toca a…»: el día sale de la misma fecha de cierre (el HTML ya trae el actual) */
document.querySelectorAll('[data-hasta]').forEach(e => { const v = new Date(CIERRE).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', timeZone: 'Europe/Madrid' }); if (e.textContent !== v) e.textContent = v; });
/* Bloque de Despegue Negocio Local en la web general (index, #despegue.nl): mes, municipio y cifras del dato.
   El HTML ya trae los actuales: si no cambian, no se toca nada (CLS 0) */
{ const nl = $('.nl, #despegue'); if (nl) {
  const pon = (sel, v) => $$(sel, nl).forEach(e => { if (e.textContent !== String(v)) e.textContent = v; });
  pon('[data-mes]', new Date(ABIERTO.desde).toLocaleDateString('es-ES', { month: 'long', timeZone: 'Europe/Madrid' }).toLowerCase());
  pon('[data-municipio]', ABIERTO.m); pon('[data-prov]', ABIERTO.prov); pon('[data-hechos]', ABIERTO.hechos); pon('[data-total]', ABIERTO.n); pon('[data-restan]', Math.max(0, ABIERTO.n - ABIERTO.hechos));
  const b = $('.nl-barra', nl); if (b) { b.setAttribute('aria-label', `${ABIERTO.hechos} de ${ABIERTO.n} negocios elegidos ya están dentro`); b.firstElementChild.style.setProperty('--v', (ABIERTO.hechos / ABIERTO.n).toFixed(4)); }
} }
/* contador que sube hasta su cifra cuando se ve (una sola vez) */
/* quedan + total: «Quedan» baja a la vez, para que la cuenta cuadre en cada fotograma (16 de 85 · Quedan 69) */
MP.cuenta = (el, hasta, ms = 1600, quedan = null, total = 0) => {
  if (!el) return;
  const pinta = v => { el.textContent = v; if (quedan) quedan.textContent = Math.max(0, total - v); };
  if (MP.quieto) { pinta(hasta); return; }
  pinta(0);
  const go = () => { const t0 = performance.now(); const f = t => { const k = Math.max(0, Math.min(1, (t - t0) / ms)), e = 1 - Math.pow(1 - k, 3); pinta(Math.round(hasta * e)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); go(); } }); io.observe(el);
};
/* el orden: dos municipios por mes (municipio, provincia) */
const RUTA = [
  ['Febrero 2027', 'rosa', [['Triana', 'Sevilla'], ['Ruzafa', 'Valencia']]],   // todo un mes más tarde: Tres Cantos sigue hasta el 15 de enero (Alex, 21-dic)
  ['Marzo 2027', 'amar', [['Getxo', 'Bizkaia'], ['Granollers', 'Barcelona']]],
  ['Abril 2027', 'agua', [['Vegueta', 'Las Palmas'], ['Ciudad Vieja', 'A Coruña']]],
  ['Mayo 2027', 'azul', [['Alcobendas', 'Madrid'], ['Dos Hermanas', 'Sevilla']]],
  ['Junio 2027', 'rosa', [['Pozuelo de Alarcón', 'Madrid'], ['Marbella', 'Málaga']]],
  ['Julio 2027', 'amar', [['Sant Cugat', 'Barcelona'], ['Torrevieja', 'Alicante']]]
];
const DESPUES = ['Aragón', 'Castilla y León', 'Región de Murcia', 'Asturias', 'Islas Baleares'];
const FECHA = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long' });
/* formulario para ayuntamientos: ruta calculada desde este script (vale en /negocio-local/ y en /mapa-pruebas/) */
const AYTO = document.currentScript ? new URL('../../negocio-local/ayuntamientos/', document.currentScript.src).pathname : '/negocio-local/ayuntamientos/';
MP.zonas = el => {
  if (!el) return;
  const fin = new Date(CIERRE), ini = new Date(ABIERTO.desde), hoy = new Date();
  const dias = Math.max(0, Math.floor((fin - hoy) / 864e5));
  const pasado = Math.min(1, Math.max(0, (hoy - ini) / (fin - ini)));
  el.className = 'zonas zn';
  el.innerHTML = `<div class="env">
  <p class="antetitulo">Municipios</p>
  <h2 id="h-zonas">Dónde estamos ahora</h2>
  <p class="zn-sub">Un municipio nuevo cada mes.</p>
  <div>
  <article class="zn-ahora">
    <div class="zn-ahora-t">
      <span class="zn-vivo"><i></i>Abierto ahora</span>
      <h3>${ABIERTO.m}</h3>
      <p>${ABIERTO.ca}</p>
    </div>
    <dl class="zn-datos zn-datos-1">
      <div><dt>de ${ABIERTO.n} negocios seleccionados ya están dentro</dt><dd><b class="zn-num">${ABIERTO.hechos}</b></dd><span class="zn-barra" role="img" aria-label="${ABIERTO.hechos} de ${ABIERTO.n}"><i style="--v:${(ABIERTO.hechos / ABIERTO.n * 100).toFixed(1)}%"></i></span></div>
    </dl>
  </article>
  <h3 class="zn-h">El orden que seguimos</h3>
  <ol class="zn-ruta">
    <li class="zn-p zn-p-ya" style="--c:var(--azul)"><em>Ahora</em><span class="zn-pt"></span><ul class="zn-m"><li><b>${ABIERTO.m}</b><span>Madrid</span></li></ul></li>
    ${RUTA.map(r => `<li class="zn-p" style="--c:var(--${r[1]})"><em>${r[0]}</em><span class="zn-pt"></span><ul class="zn-m">${r[2].map(m => `<li><b>${m[0]}</b><span>${m[1]}</span></li>`).join('')}</ul></li>`).join('')}
  </ol>
  <p class="zn-despues"><span>Después, en estudio:</span> ${DESPUES.map(d => `<span class="zn-chip">${d}</span>`).join('')}</p>
  </div>
</div>`;
  if (!MP.quieto) el.querySelectorAll('.zn-barra i').forEach(b => { b.style.width = '0'; const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); setTimeout(() => b.style.width = '', 60); } }); io.observe(b); });
};
MP.zonas($('#zonas'));
})();
/* en la versión quieta no hay nada que parar */
if (MP.quieto) document.querySelectorAll('.mp-pausa').forEach(b => b.hidden = true);

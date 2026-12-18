/* Hero de /negocio-local/ · arranca el plano de Tres Cantos (plano.js) dentro del hero de la web.
   - Carga los datos después del texto (MP.despues: con la página ya pintada) y sin bloquear.
   - Espera a que salga la entrada del logo (n.js avisa con «pd-intro-sale»); sin entrada, empieza ya.
   - El botón de pausa, la pestaña oculta y el hero fuera de pantalla paran el recorrido (MP.vigila).
   - Con prefers-reduced-motion (MP.quieto): una imagen quieta del plano con calles pintadas. */
(() => {
const yo = document.currentScript, sec = document.querySelector('.r4.n-plano');
if (!sec || !window.Plano || !window.MP) return;
const $ = s => sec.querySelector(s), body = document.body;
const txt = $('.mp-txt'), abajo = $('.pt-abajo'), est = $('.pt-est'), tarjeta = $('.pt-tarjeta'), lienzo = $('.pt-lienzo');
const fmt = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const caja = el => { const a = el.getBoundingClientRect(), p = sec.getBoundingClientRect(); return { x: a.left - p.left, y: a.top - p.top, w: a.width, h: a.height, r: a.right - p.left, b: a.bottom - p.top }; };

/* la entrada: hasta que sale, el plano espera debajo (y si n.js no avisara, a los 9 s se enseña igual) */
const ya = () => sec.classList.add('pt-ya');
const espera = body.classList.contains('n-hecho') ? (ya(), null)
  : new Promise(r => { document.addEventListener('pd-intro-sale', r, { once: true }); setTimeout(r, 9000); }).then(ya);

/* huecos: dónde ocurre la acción (zona) y dónde cabe el pueblo entero (todo), según dónde quedan el texto y la tarjeta */
let Z = { x: 0, y: 0, w: 1, h: 1 }, T = Z;
function medir() {
  const W = sec.clientWidth, H = sec.clientHeight, t = caja(txt), a = caja(abajo);
  if (W < 900) { const top = t.b - 40, h = a.y - 48 - top; Z = { x: 0, y: top, w: W, h }; T = { x: 6, y: top - 6, w: W - 12, h: h + 26 }; }
  else { const x = Math.min(t.r + 70, W * .56), b = a.y - 52; Z = { x, y: 20, w: W - x - 20, h: b - 20 }; T = { x: x - 70, y: 20, w: W - x + 50, h: b - 20 }; }
  Z.h = Math.max(120, Z.h); T.h = Math.max(120, T.h);
}
medir(); addEventListener('resize', medir);
if (window.ResizeObserver) new ResizeObserver(medir).observe(txt);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(medir);

const dest = { x: 0, y: 0 }; let tPum = 0;
const eCalle = $('.pt-calle'), eN = $('[data-pt-n]'), eR = $('[data-pt-r]'), eProg = $('.pt-prog');
const datos = yo.src.replace(/inicio\.js(\?.*)?$/, 'plano-tc.json$1');

MP.despues(() => Plano({
  datos, lienzo, estrellas: $('.pt-estrellas'), quieto: MP.quieto, espera, trafico: !MP.q.has('sintrafico'),   // ?sintrafico: para medir la fluidez sin coches ni peatones
  zona: () => Z, zonaTodo: () => T,
  maxCarteles: () => innerWidth < 900 ? 2 : 3,
  destino: () => { const a = est.getBoundingClientRect(), h = lienzo.getBoundingClientRect(); dest.x = a.left - h.left + a.width / 2; dest.y = a.top - h.top + a.height / 2; return dest; },
  alEstado: e => {
    const c = e.modo === 'calle';
    tarjeta.classList.toggle('pt-ciudad', !c);
    eCalle.textContent = c ? e.nombre : e.nombre + ', Madrid';
    eN.textContent = fmt(e.n); eR.textContent = fmt(e.res);
    eProg.textContent = c ? 'calle ' + Math.min(e.hechas + 1, e.total) + ' de ' + e.total : e.hechas ? e.hechas + ' de ' + e.total + ' calles' : '';
    if (!c) sec.querySelectorAll('[data-pt-sr]').forEach(s => { s.textContent = fmt(s.dataset.ptSr === 'n' ? e.n : e.res); });   // el texto descriptivo dice las cifras del fichero
  },
  alEstrella: () => { const t = performance.now(); if (t - tPum < 280) return; tPum = t; est.classList.remove('pum'); void est.offsetWidth; est.classList.add('pum'); }
}).then(plano => {
  MP.plano = plano;
  if (MP.quieto) return;
  MP.vigila($('#mapa'), v => plano.corre(v));   // fuera de pantalla, pestaña oculta o pausa: el recorrido se para
}).catch(e => console.error('plano-tc', e)));
})();

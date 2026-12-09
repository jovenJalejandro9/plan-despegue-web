/* Proceso de un municipio: carrusel de tarjetas, paso a paso.
   Se monta solo antes de #zonas (o en #proceso si ya existe). Sin librerías. */
(() => {
const BASE = new URL('.', document.currentScript && document.currentScript.src || location.href).href;
const ALT = {
  municipio: 'Mapa de España con municipios candidatos en gris y uno destacado con un marcador rosa y una ficha de población, renta y comercio',
  negocios: 'Calle de seis tiendas de barrio en la que tres se iluminan marcadas como elegidas',
  paquete: 'Caja abierta de la que salen un móvil con su web, una tarjeta, un cartel con QR, una publicación, su ficha en el mapa y su paleta de marca',
  presentar: 'El dueño de una tienda, en la puerta, enseña en su móvil su web ya terminada',
  plazo: 'Calendario con dos semanas marcadas junto a un despertador y un reloj de arena',
  siguiente: 'Mapa con un pueblo terminado y un camino de colores que lleva al siguiente municipio'
};
const P = [
  { i: 'municipio', c: 'azul', t: 'Elegimos el municipio',
    x: 'Seleccionamos el siguiente municipio según cuatro criterios:',
    l: ['Más de 40.000 habitantes', 'Población y economía en crecimiento', 'Comercio de barrio activo', 'Negocios con poca presencia online'] },
  { i: 'negocios', c: 'agua', t: 'Elegimos 85 negocios',
    x: 'Solo entran negocios locales con buenas reseñas cuya web no esté a su altura.' },
  { i: 'plazo', c: 'amar', t: 'Abrimos el plazo',
    x: 'Dura entre 2 y 3 semanas, con fecha cerrada de inicio y fin.' },
  { i: 'paquete', c: 'rosa', t: 'Lo preparamos todo',
    x: 'Diseñamos su presencia digital a medida, sin reuniones ni deberes.' },
  { i: 'presentar', c: 'azul', t: 'Se lo enseñamos hecho',
    x: 'Tiene 7 días para probarlo y decidir. Si no le encaja, lo retiramos al momento.' },
  { i: 'siguiente', c: 'marca', t: 'Cerramos y seguimos',
    x: 'Al llegar la fecha de cierre, pasamos al siguiente municipio.' }
];
const IMG = { municipio: 1, negocios: 2, paquete: 3, presentar: 4, plazo: 5, siguiente: 6 };
const fig = (k) => { const n = IMG[k]; return `<figure class="proc-fig"><img src="${BASE}img/paso-${n}.webp" srcset="${BASE}img/paso-${n}.webp 1x, ${BASE}img/paso-${n}@2x.webp 2x" width="360" height="212" alt="${ALT[k]}" loading="lazy" decoding="async"></figure>`; };

let s = document.getElementById('proceso');
if (!s) {
  const z = document.getElementById('zonas');
  if (!z) return;
  s = document.createElement('section');
  s.id = 'proceso';
  z.before(s);
}
s.className = 'proc';
s.setAttribute('aria-labelledby', 'h-proc');
s.innerHTML = `<div class="proc-pin"><div class="env">
  <div class="proc-cab">
    <div>
      <p class="antetitulo">Paso a paso</p>
      <h2 id="h-proc">Cómo funciona Despegue Negocio Local</h2>
    </div>
    <div class="proc-nav">
      <button type="button" class="proc-b" data-d="-1" aria-label="Paso anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 6-6 6 6 6"/></svg></button>
      <button type="button" class="proc-b" data-d="1" aria-label="Paso siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 6 6 6-6 6"/></svg></button>
    </div>
  </div>
</div>
<ol class="proc-pista" role="list" tabindex="0" aria-label="Los seis pasos, de uno en uno">
  ${P.map((p, n) => `<li class="proc-t" style="--c:var(--${p.c === 'marca' ? 'azul' : p.c});--ct:var(--${p.c === 'marca' ? 'azul' : p.c}-t);--co:var(--${p.c === 'marca' ? 'azul' : p.c}-o)"${p.c === 'marca' ? ' data-marca' : ''}>
    ${fig(p.i)}
    <span class="proc-n">Paso ${n + 1}</span>
    <h3>${p.t}</h3>
    <p>${p.x}</p>
    ${p.l ? `<ul class="proc-l">${p.l.map(v => `<li>${v}</li>`).join('')}</ul>` : ''}
  </li>`).join('')}
</ol>
<div class="env"><div class="proc-prog" aria-hidden="true"><i></i></div></div></div>`;

const pista = s.querySelector('.proc-pista');
const tarjetas = [...pista.children];
const barra = s.querySelector('.proc-prog i');
const [ant, sig] = s.querySelectorAll('.proc-b');
const paso = () => tarjetas[0].getBoundingClientRect().width + parseFloat(getComputedStyle(pista).columnGap || 0);
const pinta = () => {
  const max = pista.scrollWidth - pista.clientWidth;
  const f = max > 0 ? pista.scrollLeft / max : 1;
  const vis = pista.clientWidth / pista.scrollWidth;
  barra.style.width = (vis * 100) + '%';
  barra.style.transform = `translateX(${f * (1 / vis - 1) * 100}%)`;
  ant.disabled = pista.scrollLeft < 4;
  sig.disabled = pista.scrollLeft > max - 4;
};
/* Fijo: al bajar, la sección se queda en pantalla y las tarjetas avanzan con el scroll. */
const reducido = matchMedia('(prefers-reduced-motion:reduce)').matches;
const pin = s.querySelector('.proc-pin');
let fijo = false, recorrido = 0;
const RITMO = 1.15; /* px de scroll vertical por px de avance */
const mide = () => {
  s.classList.remove('proc-fijo'); s.style.height = '';
  const max = pista.scrollWidth - pista.clientWidth;
  s.classList.add('proc-fijo'); pin.style.height = 'auto';
  fijo = !reducido && max > 8 && pin.offsetHeight + 8 < innerHeight;
  pin.style.height = ''; s.classList.remove('proc-fijo');
  if (!fijo) return;
  s.classList.add('proc-fijo');
  recorrido = (pista.scrollWidth - pista.clientWidth) * RITMO;
  s.style.height = (innerHeight + recorrido) + 'px';
  sigue();
};
const sigue = () => {
  if (!fijo) return;
  const r = s.getBoundingClientRect();
  const f = Math.min(1, Math.max(0, -r.top / recorrido));
  pista.scrollLeft = f * (pista.scrollWidth - pista.clientWidth);
};
addEventListener('scroll', () => requestAnimationFrame(sigue), { passive: true });
addEventListener('resize', () => requestAnimationFrame(mide));
addEventListener('load', mide);
mide();
s.querySelectorAll('.proc-b').forEach(b => b.addEventListener('click', () => {
  const d = paso() * +b.dataset.d;
  if (fijo) scrollBy({ top: d * RITMO, behavior: reducido ? 'auto' : 'smooth' });
  else pista.scrollBy({ left: d, behavior: reducido ? 'auto' : 'smooth' });
}));
pista.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); s.querySelector(`.proc-b[data-d="${e.key === 'ArrowRight' ? 1 : -1}"]`).click(); }
});
pista.addEventListener('scroll', () => requestAnimationFrame(pinta), { passive: true });
addEventListener('resize', pinta);
pinta();

/* entrada: las tarjetas suben en cascada la primera vez que se ven */
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
  s.classList.add('proc-espera');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { s.classList.add('proc-dentro'); io.disconnect(); }
  }), { threshold: .25 });
  io.observe(pista);
}
})();

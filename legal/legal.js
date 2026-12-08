/* Datos y condiciones: marca en el índice el apartado que se está leyendo y cierra el índice plegable al elegir uno. Sin animaciones. */
(() => {
  const hs = [...document.querySelectorAll('.lg-cuerpo h2[id]')];
  const enlaces = id => document.querySelectorAll(`.lg-indice a[href="#${id}"]`);
  let actual = null;
  const marca = id => {
    if (id === actual) return;
    document.querySelectorAll('.lg-indice a.activo').forEach(a => { a.classList.remove('activo'); a.removeAttribute('aria-current'); });
    enlaces(id).forEach(a => { a.classList.add('activo'); a.setAttribute('aria-current', 'true'); });
    actual = id;
  };
  const mira = () => {
    const linea = innerHeight * 0.3;
    let id = hs[0] && hs[0].id;
    for (const h of hs) { if (h.getBoundingClientRect().top <= linea) id = h.id; else break; }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && hs.length) id = hs[hs.length - 1].id;
    if (id) marca(id);
  };
  let pend = false;
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; mira(); }); } }, { passive: true });
  mira();
  document.querySelectorAll('.lg-indice-m a').forEach(a => a.addEventListener('click', () => a.closest('details').open = false));
})();
/* En el móvil, la pestaña de la página actual se ve sin tener que deslizar */
(() => {
  const a = document.querySelector('.lg-paginas a[aria-current=page]'), ul = a && a.closest('ul');
  if (ul && ul.scrollWidth > ul.clientWidth) ul.scrollLeft += a.getBoundingClientRect().left - ul.getBoundingClientRect().left - (ul.clientWidth - a.offsetWidth) / 2;
})();

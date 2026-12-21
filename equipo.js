/* 7 · Las caras del equipo: una sola plantilla para la portada (app.js) y Negocio Local. Datos: PD.equipo en contenido.js.
   raiz = ruta hasta web/ desde la página ('' en la portada, '../' en negocio-local/) */
window.pintaEquipo = (E, raiz) => `<figure class="detras-equipo"><ul>${E.personas.map(n => {
  const f = n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return `<li><span class="cara"><img src="${raiz}img/equipo/${f}.jpg" width="640" height="800" alt="${n}, del equipo de Plan Despegue" loading="lazy" decoding="async"></span><span class="nombre">${n}</span></li>`;
}).join('')}</ul>${E.personasNota ? `<figcaption>${E.personasNota}</figcaption>` : ''}</figure>`;
window.pintaDetras = (E, raiz) => `<div class="detras-txt"><p class="antetitulo">Quién hay detrás</p><h2 id="h-detras">Un equipo de agencia, para negocios de barrio.</h2>${E.texto ? `
  <p class="detras-p">${E.texto}</p>` : ''}</div>${pintaEquipo(E, raiz)}`;

/* «Qué recibes» (Negocio Local): los 4 trabajos que hay detrás de su web, con el material de Peine de Olivo, animados al verse.
   Textos e imágenes en contenido.js → recibes; la web es la misma pieza con vídeos de la portada (piezasImg.web) */
window.pintaRecibes = (R, raiz, D) => {
  const web = (D.piezasImg.web || '').replace(/(src|poster)="(?!https?:|\.\.\/)/g, `$1="${raiz}`);
  const fig = i => i.vivo ? `<figure class="rc-fig rc-estudio">${pintaEstudio(D, raiz)}</figure>` : i.web ? `<figure class="rc-fig rc-web">${web}</figure>`
    : `<figure class="rc-fig rc-${i.id}">${i.img.map(([src, alt], k) => `<img class="rc-i${k + 1}" src="${raiz}${src}" alt="${alt}" loading="lazy" decoding="async">`).join('')}${i.id === 'material' ? '<i class="rc-raya" aria-hidden="true"></i>' : ''}</figure>`;
  return `<div class="env"><div class="rc-cab"><h2 class="h2-izq" id="h-recibes">${R.titulo}</h2>${R.texto ? `<p>${R.texto}</p>` : ''}</div>
  <ul class="rc-l" role="list">${R.items.map(i => `<li style="--ct:var(--${i.c}-t)">${fig(i)}<h3>${i.t}</h3></li>`).join('')}</ul></div>`;
};
/* Se animan solo mientras se ven (y nada con reduced-motion): clase .rc-dentro en cada figura; los vídeos de la web, play/pause */
window.animaRecibes = raiz => {
  const vs = raiz.querySelectorAll('video'), figs = raiz.querySelectorAll('.rc-fig');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { vs.forEach(v => v.remove()); return; }
  if (!('IntersectionObserver' in window)) { figs.forEach(f => f.classList.add('rc-dentro')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => {
    e.target.classList.toggle('rc-dentro', e.isIntersecting);
    e.target.querySelectorAll('video').forEach(v => e.isIntersecting ? v.play().catch(() => {}) : v.pause());
  }), { threshold: .35 });
  figs.forEach(f => io.observe(f));
  if (window.animaEstudio) animaEstudio(raiz.querySelector('[data-em]'));
};

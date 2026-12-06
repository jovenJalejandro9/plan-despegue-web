/* Páginas secundarias (Apuntes, Aplicar): solo pinta el logo con la P y la D de colores */
(() => {
  const C = ['#31D2BE', '#FF2E88', '#FFC21A', '#3A5BFF'], FONT = 'Google Sans Flex', W = 500;
  const Dp = () => LETRAS.Dp(FONT, W, { c: C, top: 'no', ang: 70, chip: 'palo' });
  const Pg = () => LETRAS.paint('P', FONT, W, { stem: C[0], top: C[1], curve: C[2], bottom: C[2], tail: C[3], a1: 95, tailY: -1.1 });
  const pinta = () => document.querySelectorAll('[data-logo]').forEach(el => { el.innerHTML = el.dataset.logo === 'd' ? Dp() : `${Pg()}lan ${Dp()}espegue`; });
  document.fonts.load(`${W} 100px '${FONT}'`).then(pinta).catch(() => {});
})();

/* Huecos de la maqueta: mismos números rosa y lista que en la portada */
(() => {
  const $$ = s => [...document.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const numera = () => {
    const hs = $$('[data-hueco],[data-relleno]');
    if (!hs.length) return;
    document.body.classList.add('maqueta');
    hs.forEach((el, i) => el.setAttribute('data-n', i + 1));
    let d = document.getElementById('huecos');
    if (!d) { d = document.createElement('details'); d.className = 'huecos'; d.id = 'huecos'; document.body.appendChild(d); }
    d.innerHTML = `<summary>Maqueta · ${hs.length} datos por confirmar</summary><ol>${hs.map(el => `<li>${el.dataset.relleno ? '<small>Relleno</small> ' + esc(el.dataset.relleno) : esc(el.dataset.hueco)}</li>`).join('')}</ol>`;
  };
  window.numeraHuecos = numera;
  numera();
})();

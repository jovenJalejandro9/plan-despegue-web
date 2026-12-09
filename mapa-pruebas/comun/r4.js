/* Mapa-pruebas · ronda 4: la portada mide justo la pantalla (descontando tira y cabecera)
   y el indicador «Desplazar hacia abajo» se va en cuanto el usuario baja. */
(() => {
const raiz = document.documentElement;
const mide = () => { const t = [...document.querySelectorAll('.tira')].find(e => e.offsetHeight) || document.getElementById('tira'), c = document.getElementById('cab');   // la tira visible (en la web general, el invitado ve otra)
  raiz.style.setProperty('--arriba', ((t ? t.offsetHeight : 0) + (c ? c.offsetHeight : 0)) + 'px'); };
mide(); addEventListener('resize', mide); document.fonts && document.fonts.ready.then(mide);
const b = document.querySelector('.r4-baja');
if (b) { const m = () => b.classList.toggle('ido', scrollY > 40); addEventListener('scroll', m, { passive: true }); m(); }
})();

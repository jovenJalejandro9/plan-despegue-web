/* Opción F · carga la escena 3D cuando la página ya ha pintado el titular; sin WebGL, las piezas igual */
MP.despues(() => import('./escena.js').catch(e => {
  console.warn('F sin 3D', e);
  const escena = MP.$('.f-escena'); escena.classList.add('f-sin');
  const D = ESC.director({ escena, evita: [MP.$('.mp-txt')], compas: 3200 });
  D.monta(); if (!MP.quieto) MP.vigila(MP.$('#mapa'), v => D.corre(v));
}));

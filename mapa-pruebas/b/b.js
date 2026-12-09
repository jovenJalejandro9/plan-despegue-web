/* Opción B · carga la escena 3D cuando la página ya ha pintado el titular */
MP.despues(() => import('./escena.js').catch(() => document.body.classList.add('b-sinwebgl')));

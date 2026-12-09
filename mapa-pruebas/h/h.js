/* Opción H · Vuelo: la escena 3D se carga cuando la página ya ha pintado el titular */
MP.despues(() => import('./escena.js').catch(e => { console.warn(e); document.body.classList.add('h-sinwebgl'); }));

(() => {
  const cab = document.querySelector('.cab');
  const secciones = [
    ['portada', 'Inicio'],
    ['despegue', 'Despegue Negocio Local'],
    ['proceso', 'Tú no haces nada.'],
    ['plan', 'Qué incluye'],
    ['precios', 'Precios'],
    ['detras', 'Quién hay detrás'],
    ['apuntes', 'Apuntes del Plan'],
    ['preguntas', 'Preguntas']
  ];
  const guia = document.createElement('nav');
  guia.className = 'pd-guia';
  guia.setAttribute('aria-label', 'Secciones de la portada');
  const tramos = secciones.map(([id, titulo]) => {
    const enlace = document.createElement('a');
    enlace.href = id === 'portada' ? '#contenido' : '#' + id;
    const nombre = document.createElement('span');
    nombre.textContent = titulo;
    enlace.append(nombre);
    guia.append(enlace);
    return {elemento: document.getElementById(id), enlace};
  });
  cab.after(guia);
  const linea = document.createElement('i');
  linea.className = 'pd-progreso';
  linea.setAttribute('aria-hidden', 'true');
  cab.append(linea);

  const lamina = document.querySelector('.bc-lamina');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)');
  const acota = valor => Math.min(1, Math.max(0, valor));
  let actual = -1;
  let pendiente = false;
  function pinta() {
    pendiente = false;
    const margen = cab.offsetHeight + Math.min(innerHeight * .15, 100);
    const inicios = tramos.map(({elemento}) => elemento.getBoundingClientRect().top + scrollY - margen);
    inicios[0] = 0;
    const ultimo = document.documentElement.scrollHeight - innerHeight;
    const indice = scrollY >= ultimo - 1 ? tramos.length - 1 : Math.max(0, inicios.findLastIndex(y => y <= scrollY));
    if (actual !== indice) {
      tramos[actual]?.enlace.removeAttribute('aria-current');
      tramos[indice].enlace.setAttribute('aria-current', 'location');
      actual = indice;
    }
    const largo = (inicios[indice + 1] ?? ultimo) - inicios[indice];
    const parte = acota((scrollY - inicios[indice]) / Math.max(1, largo));
    linea.style.setProperty('--avance', (indice + parte) / tramos.length);

    // La lámina responde solo al desplazamiento normal de la página.
    const marco = lamina.parentElement.getBoundingClientRect();
    const recorrido = Math.max(0, lamina.offsetHeight + 24 - marco.height);
    const avance = acota((innerHeight * .6 - marco.top) / (innerHeight * .48));
    lamina.style.setProperty('--recorrido', (quieto.matches ? 0 : -avance * recorrido) + 'px');
  }
  function alMover() {
    if (!pendiente) requestAnimationFrame(pinta);
    pendiente = true;
  }
  addEventListener('scroll', alMover, {passive:true});
  addEventListener('resize', alMover);
  quieto.addEventListener('change', alMover);
  new ResizeObserver(alMover).observe(document.querySelector('main'));
  pinta();

  const foto = document.querySelector('.tz_i3');
  const control = document.createElement('input');
  control.type = 'range';
  control.className = 'pd-comparar';
  control.setAttribute('aria-label', 'Antes y después');
  control.value = '100';
  foto.append(control);
  function compara() {
    foto.style.setProperty('--manual', control.valueAsNumber / 100);
  }
  control.addEventListener('input', compara);
  // Solo el gesto horizontal pertenece al comparador. El vertical avanza por el proceso.
  let origen;
  control.addEventListener('touchstart', e => { origen = e.touches[0]; }, {passive:true});
  control.addEventListener('touchmove', e => {
    const dedo = e.touches[0];
    if (Math.abs(dedo.clientX - origen.clientX) > Math.abs(dedo.clientY - origen.clientY)) e.stopPropagation();
  }, {passive:true});
  const paso = foto.closest('.tz-it');
  function activaFoto() {
    control.disabled = !paso.classList.contains('tz_act');
    if (control.disabled) {
      control.value = '100';
      foto.style.removeProperty('--manual');
    }
  }
  new MutationObserver(activaFoto).observe(paso, {attributes:true, attributeFilter:['class']});
  activaFoto();

  const tabla = document.querySelector('#tabla-env table');
  let elegida = 0;
  function resalta(columna, fila) {
    for (const tr of tabla.rows) {
      tr.classList.toggle('pd-fila', tr === fila && tr.cells.length > 1);
      [...tr.cells].forEach((celda, i) => celda.classList.toggle('pd-columna', columna > 0 && i === columna));
    }
  }
  for (const celda of [...tabla.tHead.rows[0].cells].slice(1)) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = celda.textContent;
    boton.setAttribute('aria-pressed', 'false');
    celda.replaceChildren(boton);
    boton.addEventListener('click', () => {
      elegida = elegida === celda.cellIndex ? 0 : celda.cellIndex;
      tabla.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.parentNode.cellIndex === elegida));
      resalta(elegida);
    });
  }
  tabla.addEventListener('pointerover', e => {
    const celda = e.target.closest('td,th');
    if (celda && e.pointerType === 'mouse') resalta(elegida || celda.cellIndex, celda.closest('tbody tr'));
  });
  tabla.addEventListener('pointerleave', () => resalta(elegida));

})();

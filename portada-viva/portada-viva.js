/* Portada viva · los cuatro frentes, negocio tras negocio.
   El HTML ya trae el primer negocio pintado (LCP y sin JS); esto solo cambia de negocio.
   Cada cambio es una ola: la web, la ficha, el atril y la tarjeta, por ese orden.
   Mientras se ve un negocio, su web baja despacio y su tarjeta se da la vuelta. */
(() => {
  const raiz = document.querySelector('.pv');
  if (!raiz) return;
  const BASE = raiz.dataset.base, SITIO = raiz.dataset.sitio;
  const CICLO = 4800;
  const EASE = 'cubic-bezier(.23,1,.32,1)', EASE_IO = 'cubic-bezier(.65,0,.35,1)';
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ya: piezas que la web ya usa más abajo (comparten caché); el resto son de esta carpeta
  const N = [
    { id: 'flor', n: 'Floristería Verde', s: 'Floristería', tinte: '#E2EAE1', ya: 1 },
    { id: 'argania', n: 'Horno Argania', s: 'Panadería', tinte: '#EFE6D8', ya: 1 },
    { id: 'cuba', n: 'La Cuba 3C', s: 'Vinoteca', tinte: '#F1E1E5', ya: 1 },
    { id: 'sabuesos', n: 'Socias y Sabuesos', s: 'Peluquería canina', tinte: '#DDEDF7', ya: 1 },
    { id: 'ovc', n: 'OVC Bikes', s: 'Taller de bicis', tinte: '#F4EAC6' },
    { id: 'optica', n: 'Centro Óptico Chacel', s: 'Óptica', tinte: '#DDEDEA' },
    { id: 'dulce', n: 'Dulce Carolina', s: 'Pastelería', tinte: '#F5E1EC' },
    { id: 'agua', n: 'Agua y Gas', s: 'Fontanería', tinte: '#E0EAF5', ya: 1 },
    { id: 'vet', n: 'Clínica Veterinaria 2000', s: 'Veterinaria', tinte: '#F5E3E1' },
    { id: 'auto', n: 'Autoescuela Tres Cantos', s: 'Autoescuela', tinte: '#E3EFD8', ya: 1 },
  ];
  const src = (b, t) => t === 'atril' ? `${BASE}atril-${b.id}.webp`
    : t === 'movil' ? (b.ya ? `${SITIO}trabajos/movil-${b.id}.webp` : `${BASE}movil-${b.id}.webp`)
    : b.ya ? `${SITIO}piezas/${t}-${b.id}.webp` : `${BASE}${t}-${b.id}.webp`;
  const cargadas = new Map();
  const carga = b => {
    if (!cargadas.has(b.id)) cargadas.set(b.id, Promise.all(['movil', 'fotos', 'atril', 'tarjeta'].map(t => {
      const i = new Image(); i.decoding = 'async'; i.src = src(b, t); return i.decode().catch(() => {});
    })));
    return cargadas.get(b.id);
  };

  const $ = s => raiz.querySelector(s);
  const esc = $('.pv-esc'), lista = $('.pv-lista'), carril = $('.pv-carril'), pausa = $('.pausa');

  // Carril: tres vueltas de la lista para que nunca se vea el final
  const vueltas = 3;
  lista.innerHTML = Array.from({ length: vueltas }, (_, v) => N.map((b, i) =>
    `<li><button type="button" data-i="${i}"${v !== 1 ? ' tabindex="-1" aria-hidden="true"' : ''} aria-label="${b.s}: ${b.n}">${b.s}<i></i></button></li>`).join('')).join('');
  const botones = [...lista.querySelectorAll('button')];
  let pos = N.length; // posición en el carril (vuelta del medio)
  const ponCarril = (anima) => {
    const b = botones[pos];
    if (!anima) lista.style.transition = 'none';
    lista.style.transform = `translateX(${-b.offsetLeft}px)`;
    if (!anima) { lista.offsetWidth; lista.style.transition = ''; }
  };

  let actual = 0, parado = false, reloj = null, enVista = true, encima = false;
  const marca = () => {
    botones.forEach((b, k) => b.setAttribute('aria-current', k === pos ? 'true' : 'false'));
  };

  // Sustituye una «cara» por otra. Pantallas (web y ficha): la nueva se despliega encima de la vieja,
  // sin fundidos, para que nunca se lean dos textos a la vez. Piezas impresas: la vieja se retira y la nueva se posa.
  const cambia = (vieja, rellena, entra, sale, retraso, despliega) => {
    const nueva = vieja.cloneNode(true);
    rellena(nueva);
    vieja.after(nueva);
    if (quieto) { vieja.remove(); return nueva; }
    if (despliega) {
      nueva.animate([{ clipPath: 'inset(0 0 100% 0 round 0)' }, { clipPath: 'inset(0 0 0% 0 round 0)' }], { duration: 760, delay: retraso, easing: EASE_IO, fill: 'backwards' })
        .finished.then(() => vieja.remove()).catch(() => vieja.remove());
      return nueva;
    }
    nueva.animate(entra, { duration: 620, delay: retraso + 170, easing: EASE, fill: 'backwards' });
    vieja.animate(sale, { duration: 220, delay: retraso, easing: 'ease-in', fill: 'forwards' }).finished.then(() => vieja.remove()).catch(() => vieja.remove());
    return nueva;
  };

  const baja = img => {
    if (quieto) return;
    const pant = img.parentElement, d = img.getBoundingClientRect().height - pant.getBoundingClientRect().height;
    if (d <= 0) return;
    img.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-Math.min(d, pant.offsetHeight * .42)}px)` }],
      { duration: 3000, delay: 900, easing: EASE_IO, fill: 'both' });
  };
  const gira = gir => {
    if (quieto) return;
    gir.animate([{ transform: 'rotateY(0)' }, { transform: 'rotateY(-180deg)' }], { duration: 900, delay: 2100, easing: EASE_IO, fill: 'both' });
  };

  const muestra = (i, anima = true) => {
    const b = N[i];
    esc.style.setProperty('--tinte', b.tinte);
    const sube = (y) => [{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }];
    const baja2 = (y) => [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `translateY(${y}px)` }];
    // 1 · la web (lidera): solo cambia la pantalla, el móvil se queda
    const img = cambia(esc.querySelector('.pv-pant .pv-cara:last-child'), n => { n.src = src(b, 'movil'); n.alt = `La web de ${b.n} en un móvil`; n.removeAttribute('fetchpriority'); n.getAnimations().forEach(a => a.cancel()); n.style.transform = ''; },
      null, null, 0, true);
    img.decode().catch(() => {}).then(() => baja(img));
    // 2 · la ficha
    cambia(esc.querySelector('.pv-ficha .pv-cara:last-child'), n => {
      const f = n.querySelector('img'); f.src = src(b, 'fotos'); f.alt = `Fotos de ${b.n}`;
      n.querySelector('b').textContent = b.n; n.querySelector('span').textContent = `${b.s} · Tres Cantos`;
    }, null, null, 110, true);
    // 3 · el atril
    cambia(esc.querySelector('.pv-atril .pv-cara:last-child'), n => { n.querySelector('img').src = src(b, 'atril'); n.querySelector('img').alt = `Atril con QR para pedir reseñas de ${b.n}`; },
      sube(16), baja2(10), 170);
    // 4 · la tarjeta: se deja encima, girada, y luego se da la vuelta
    const t = cambia(esc.querySelector('.pv-tarjeta .pv-cara:last-child'), n => {
      n.querySelectorAll('img').forEach(x => x.src = src(b, 'tarjeta'));
      n.querySelector('.pv-a img').alt = `Tarjeta de ${b.n}, anverso`; n.querySelector('.pv-b img').alt = `Tarjeta de ${b.n}, reverso`;
      const g = n.querySelector('.pv-gira'); g.getAnimations().forEach(a => a.cancel());
    }, [{ opacity: 0, transform: 'translate(-6px,18px) rotate(-11deg)' }, { opacity: 1, transform: 'rotate(-5deg)' }], [{ opacity: 1, transform: 'rotate(-5deg)' }, { opacity: 0, transform: 'translate(8px,10px) rotate(-2deg)' }], 230);
    gira(t.querySelector('.pv-gira'));
  };

  // La barra del carril es el reloj: cuando se llena, toca el siguiente
  const arranca = () => {
    if (quieto) return;
    const barra = botones[pos].querySelector('i');
    lista.querySelectorAll('i').forEach(x => x.getAnimations().forEach(a => a.cancel()));
    reloj = barra.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: CICLO, easing: 'linear', fill: 'forwards' });
    reloj.finished.then(() => siguiente()).catch(() => {});
    aplicaPausa();
  };
  const ir = (i, nuevaPos) => {
    actual = i; pos = nuevaPos;
    muestra(i);
    marca(); ponCarril(true);
    // si nos salimos de la vuelta del medio, volvemos a ella sin que se note
    if (pos >= 2 * N.length || pos < N.length) setTimeout(() => { pos = N.length + actual; marca(); ponCarril(false); arranca(); }, 720);
    else arranca();
    carga(N[(i + 1) % N.length]);
  };
  const siguiente = () => carga(N[(actual + 1) % N.length]).then(() => ir((actual + 1) % N.length, pos + 1));

  const aplicaPausa = () => {
    const p = parado || !enVista || encima || document.hidden;
    raiz.getAnimations({ subtree: true }).forEach(a => { if (p && a.playState === 'running') a.pause(); else if (!p && a.playState === 'paused') a.play(); });
  };

  botones.forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i; if (i === actual) return;
    carga(N[i]).then(() => ir(i, N.length + i));
  }));
  if (pausa) pausa.addEventListener('click', () => {
    parado = !parado; pausa.setAttribute('aria-pressed', parado);
    document.body.classList.toggle('parado', parado); // como el botón de antes: para también el resto de la página
    pausa.querySelector('.sr').textContent = parado ? 'Seguir con el movimiento' : 'Parar el movimiento';
    aplicaPausa();
  });
  esc.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { encima = true; aplicaPausa(); } });
  esc.addEventListener('pointerleave', () => { encima = false; aplicaPausa(); });
  document.addEventListener('visibilitychange', aplicaPausa);
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { enVista = es[0].isIntersecting; aplicaPausa(); }).observe(esc);

  if (quieto) raiz.classList.add('pv-quieto');
  marca(); ponCarril(false);
  addEventListener('resize', () => ponCarril(false));
  if (document.fonts) document.fonts.ready.then(() => ponCarril(false));

  // Arranca cuando la página ya ha cargado: la primera imagen manda en el LCP
  const empieza = () => {
    if (quieto) return;
    const b = N[0], img = esc.querySelector('.pv-pant .pv-cara');
    // la captura corta de la floristería se cambia por la larga antes de que baje
    const larga = new Image(); larga.decoding = 'async'; larga.src = src(b, 'movil');
    larga.decode().then(() => { img.src = larga.src; baja(img); }).catch(() => {});
    gira(esc.querySelector('.pv-gira'));
    arranca();
    carga(N[1]);
  };
  if (document.readyState === 'complete') empieza(); else addEventListener('load', empieza, { once: true });
})();

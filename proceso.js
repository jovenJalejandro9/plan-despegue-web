/* Bloque «Tú no haces nada»: la tira lateral, sus paradas y la animación de cada paso */
/* regalo: cada pieza sabe dónde está la boca de la caja (en px de la nube) y su turno para salir */
document.querySelectorAll('.tz-regalo .tz_nube').forEach(function (nb) {
  var bx = nb.offsetWidth / 2, by = nb.offsetHeight / 2;
  var salidas = [1.34, 1.41, 1.22, 1.54, 1.62];
  nb.querySelectorAll('.tz_p').forEach(function (p, i) {
    p.style.setProperty('--fx', (bx - p.offsetLeft - p.offsetWidth / 2) + 'px');
    p.style.setProperty('--fy', (by - p.offsetTop - p.offsetHeight / 2) + 'px');
    p.style.setProperty('--salida', salidas[i] + 's');
    var etiqueta = p.nextElementSibling;
    if (etiqueta) etiqueta.style.setProperty('--dl', ((salidas[i] - salidas[2]) / 2).toFixed(2) + 's');
  });
});
/* etiquetas: crecen desde el centro de su pieza, para ir con ella */
document.querySelectorAll('.tz_nube .tz_p').forEach(function (p) {
  var e = p.nextElementSibling; if (!e || !e.classList.contains('tz_et')) return;
  e.style.transformOrigin = (p.offsetLeft + p.offsetWidth / 2 - e.offsetLeft) + 'px ' + (p.offsetTop + p.offsetHeight / 2 - e.offsetTop) + 'px';
});

(function () {
  var sec = document.getElementById('tz'), ri = document.getElementById('tz-ri'), lin = document.getElementById('tz-l'),
      ven = ri.parentNode,
      its = [].slice.call(ri.querySelectorAll('.tz-it')), quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var k = 1, paradas = [], rec = 1, cab = 0, lead = 0, bajo = 0, yVa2 = 0;   /* bajo: lo que baja la tira en los pasos con tarjeta, para que no la tape la cabecera */
  var cl = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; }, suave = function (v) { return v * v * v * (v * (v * 6 - 15) + 10); };
  var llamaT = 0, act = -1, xVa = null, tween = null, anis = {};
  function ease(v) { return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }
  /* Las ramas llegan al centro de cada tarjeta, aunque el texto cambie de línea en móvil. */
  var fin = ri.querySelector('.tz-fin');
  function mideRamas() {
    fin.querySelectorAll('.tz_ram path').forEach(function (rama) {
      var clase = rama.getAttribute('class');
      var tarjeta = fin.querySelector('.tz_sal.' + clase);
      var x = tarjeta.offsetLeft, y = tarjeta.offsetTop + tarjeta.offsetHeight / 2;
      var codo = x - 122 < 100 ? x - 4 : (122 + x) / 2;
      var curva = 'M122 340 C' + codo + ' 340 ' + codo + ' ' + y + ' ' + x + ' ' + y;
      rama.setAttribute('d', curva);
      fin.querySelector('.tz_gota.' + clase).style.offsetPath = 'path("' + curva + '")';
      fin.style.setProperty('--len-' + clase, rama.getTotalLength().toFixed(1));
    });
  }

  var tit = document.getElementById('tz-tit'), ult = its.length - 1, paso = 1, duracionPaso = 850;
  /* la altura de scroll en la que cada paso queda centrado (con la tira ya fija bajo la cabecera) */
  function anclaY(i) { return sec.getBoundingClientRect().top + scrollY - cab + i * paso; }

  function mide() {
    // Al plegarse la barra del navegador cambia la altura de cada paso.
    // Conservamos el que estaba centrado sin mover al lector si ya salió.
    var centrada = !viaje && gesto && gesto.destino === act && Math.abs(scrollY - gesto.y) < 2;
    var cabEl = document.querySelector('.cab'); cab = cabEl ? cabEl.offsetHeight : 0;   /* la cabecera fija de la web: la tira empieza debajo */
    sec.parentNode.style.setProperty('--tz-cab', cab + 'px');
    /* Reservamos el hueco real del aviso y del pie más largo, también cuando ocupa dos líneas. */
    var hueco = document.getElementById('tz-baja').offsetTop - 18;
    var gap = innerHeight < 600 ? 12 : innerWidth < 900 ? 28 : 38;
    var th = tit.offsetHeight;
    var altoPie = Math.max.apply(null, [].map.call(ri.querySelectorAll('figcaption'), function (pie) {
      return pie.offsetTop + pie.offsetHeight;
    }));
    var borde = 340 - 300 * 1.55 / 2;  /* parte superior de la nube en el lienzo */
    var libre = hueco - th - gap;
    k = Math.max(.32, Math.min(1.25, innerWidth / 540, (libre - 20) / (altoPie - borde), (hueco - 16) / 520));
    var titTop = Math.max(8, (libre - (altoPie - borde) * k) / 2);
    var mt = titTop + th + gap - borde * k;
    ven.style.height = (680 * k) + 'px';
    ven.style.marginTop = mt.toFixed(1) + 'px';
    tit.style.top = titTop.toFixed(1) + 'px';
    sec.style.marginTop = -Math.min(titTop, parseFloat(getComputedStyle(sec.parentNode).paddingTop)) + 'px';
    /* Al retirarse el título, centramos el conjunto de ilustración, número y texto. */
    bajo = hueco / 2 - 285 * k - mt;
    var pad = innerWidth / k / 2;   /* margen para que la primera y la última pieza puedan quedar centradas */
    ri.style.paddingLeft = (pad - its[0].offsetWidth / 2) + 'px';
    ri.style.paddingRight = (pad - its[its.length - 1].offsetWidth / 2) + 'px';
    paradas = its.map(function (el) { return (el.offsetLeft + el.offsetWidth / 2) * k - innerWidth / 2; });
    /* la última pieza (la bifurcación) */
    mideRamas();
    var z0 = its[its.length - 1], der = 0;
    z0.querySelectorAll('.tz_sal').forEach(function (s) { der = Math.max(der, s.offsetLeft + s.offsetWidth); });
    var xc = paradas[paradas.length - 1], xi = z0.offsetLeft * k - 12, xd = (z0.offsetLeft + der + 14) * k - innerWidth;
    paradas[paradas.length - 1] = Math.max(xd, Math.min(xc, xi));   /* centrada si cabe; si no, que se vea desde el nudo hasta las salidas */
    var a = its[0], z = its[its.length - 1], ini = a.offsetLeft + a.offsetWidth / 2;
    lin.style.left = ini + 'px';
    lin.style.width = (z.offsetLeft + 122 - ini) + 'px';   /* la línea acaba en el nudo de «Tú decides»; de ahí salen las ramas */
    rec = innerHeight * .6 * (paradas.length - 1);   /* cada paso, algo más de media pantalla de scroll */
    lead = 0; paso = rec / ult;
    sec.style.height = (innerHeight + rec + innerHeight * .15) + 'px';
    if (act >= 0) {
      if (tween) {
        cancelAnimationFrame(tween);
        tween = null;
        its[act].classList.add('tz_act', 'tz_on');
        if (act === 0) tit.classList.remove('tz_ido');
        arranca(its[act]);
      }
      coloca(paradas[act], posicionY(act));
      if (centrada) {
        gesto.y = anclaY(act);
        if (Math.abs(scrollY - gesto.y) > 1) scrollTo({ top: gesto.y, behavior: 'instant' });
      }
    }
    pide();
  }

  function posicionY(i) {
    if (i === 0) return 0;
    /* El regalo y la bifurcación llegan más abajo que las tarjetas numeradas. */
    if (i === ult) return bajo - 55 * k;
    return i === 5 ? bajo - 88 * k : bajo;
  }

  /* el scroll solo elige en qué paso estás; la tira viaja hasta él con su propio tiempo (suave, sin tirones) */
  function pide() {
    var y = cl((cab - sec.getBoundingClientRect().top - lead) / rec) * (paradas.length - 1);
    /* histéresis: para cambiar de paso hay que pasar la mitad con holgura; en la frontera no parpadea */
    var i = act < 0 || Math.abs(y - act) > .62 ? Math.round(y) : act;
    if (i !== act) ve(i);
  }
  function coloca(x, dy) {
    xVa = x; if (dy !== undefined) yVa2 = dy;
    ri.style.transform = 'translate3d(' + (-x).toFixed(2) + 'px,0,0) scale(' + k + ')';
    ven.style.transform = 'translate3d(0,' + yVa2.toFixed(2) + 'px,0)';
    tit.style.translate = (paradas[0] - x).toFixed(2) + 'px 0';   /* el título va pegado a su nube: viaja con la tira mientras se apaga */
    var centro = (x + innerWidth / 2) / k;
    lin.style.setProperty('--p', cl((centro - parseFloat(lin.style.left)) / lin.offsetWidth).toFixed(4));
  }
  function ve(i) {
    var antes = act; act = i;
    if (i > 0) tit.classList.add('tz_ido');   /* el título se va a la vez que la nube de «Lo que hay en internet» (y vuelve con ella, abajo) */
    its.forEach(function (el, j) { el.classList.toggle('tz_va', j === i); });   /* el nudo de una isla se aparta en cuanto vas hacia ella */   /* el título se va a la vez que la nube de «Lo que hay en internet» */
    clearTimeout(llamaT); its.forEach(function (el) { el.classList.remove('tz_sig'); });
    if (i < ult) llamaT = setTimeout(function () { its[i + 1].classList.add('tz_sig'); }, 1800);   /* y el siguiente número te llama, muy suave */
    its.forEach(function (el, j) { if (j !== i) { el.classList.remove('tz_act'); el.classList.toggle('tz_on', j < i); para(el); } });   /* los pasos ya hechos se quedan encendidos */
    var de = xVa === null ? paradas[i] : xVa, a = paradas[i], t0 = performance.now(), dyDe = yVa2, dyA = posicionY(i),
        dur = quieto ? 0 : Math.min(1500, duracionPaso + 220 * (Math.abs(i - (antes < 0 ? i : antes)) - 1));
    if (tween) cancelAnimationFrame(tween);
    (function paso(ahora) {
      var f = dur ? cl((ahora - t0) / dur) : 1;
      coloca(de + (a - de) * ease(f), dyDe + (dyA - dyDe) * ease(f));
      if (f > .35) { its[i].classList.add('tz_act', 'tz_on'); if (i === 0) tit.classList.remove('tz_ido'); arranca(its[i]); }
      if (f < 1) tween = requestAnimationFrame(paso); else tween = null;
    })(t0);
  }

  /* Paso 2. El resultado de la búsqueda y la llegada se leen de la misma chincheta. */
  var gente = (function () {
    var LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
    var PUNTO = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
    /* Una fila por figura, de izquierda a derecha en clientes.webp. */
    var GUION = [
      { x: 395, y: 228, local: 0, q: 'peluquería cerca de mí', color: 'var(--azul)' },
      { x: 74, y: 226, local: 2, q: 'me quiero cortar la barba', color: 'var(--rosa)' },
      { x: 402, y: 230, local: 1, q: 'peluquería linares', color: '#009C8D' },
      { x: 70, y: 225, local: 0, q: 'mechas balayage', color: '#E79D00' },
      { x: 60, y: 226, local: 2, q: 'corte de pelo hombre', color: 'var(--azul)' },
      { x: 390, y: 229, local: 1, q: 'peluquería sin cita', color: 'var(--rosa)' }
    ];
    var caja, turnos = new Set(), siguiente = 0;
    var locales = ri.querySelectorAll('.tz_pin[data-local]');
    locales.forEach(function (pin) {
      pin.insertAdjacentHTML('beforeend', '<i class="tz_moneda" aria-hidden="true">€</i>');
    });
    function luego(ms, tarea) {
      var id = setTimeout(function () { turnos.delete(id); tarea(); }, ms);
      turnos.add(id);
    }
    /* Una sola curva, con la aceleración aplicada al recorrido completo.
       La figura conserva el tamaño mientras se acerca y se recoge en el último tramo. */
    function visita(p, dx, dy) {
      var cuadros = [], curva = Math.abs(dx) < 90 ? 22 * Math.sign(dx) : 0;
      for (var j = 0; j <= 30; j++) {
        var t = j / 30;
        var x = dx * t + curva * 4 * t * (1 - t);
        var y = dy * t + (curva ? 6 : 14) * 4 * t * (1 - t);
        var s = 1 - .24 * t - .62 * Math.pow(t, 5);
        cuadros.push({
          transform: 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + s + ')',
          opacity: cl((1 - t) / .16)
        });
      }
      return p.animate(cuadros, { duration: 840, easing: 'cubic-bezier(.36,0,.58,.94)', fill: 'forwards' });
    }

    function busca(i) {
      var g = GUION[i], destino = locales[g.local];
      var nombre = destino.querySelector('em').firstChild.textContent.replace(/^Tú/, destino.dataset.local).trim();
      var escena = document.createElement('div');
      escena.className = 'tz_busqueda';
      escena.style.setProperty('--h', g.color);
      escena.innerHTML =
        '<div class="tz_per' + (g.x < caja.offsetWidth / 2 ? ' tz_izquierda' : '') + '">' +
          '<i class="tz_retrato"></i>' +
          '<span class="tz_bo">' +
            '<span class="tz_q">' + LUPA + '<span class="tz_txt"></span></span>' +
            '<span class="tz_r">' + PUNTO + nombre + ' <em>★</em></span>' +
          '</span>' +
        '</div>';
      var p = escena.querySelector('.tz_per');
      p.style.left = g.x + 'px';
      p.style.top = g.y + 'px';
      p.querySelector('.tz_retrato').style.backgroundPosition = (i % 3 * 50) + '% ' + (i < 3 ? 0 : 100) + '%';
      var txt = p.querySelector('.tz_txt');
      txt.textContent = g.q;
      caja.appendChild(escena);
      if (quieto) return;

      luego(1220, function () { escena.classList.add('tz_res'); });
      luego(2020, function () { escena.classList.add('tz_camino'); });
      luego(2150, function () {
        var movimiento = visita(p, destino.offsetLeft - g.x, destino.offsetTop - g.y);
        movimiento.onfinish = function () {
          if (!escena.isConnected) return;
          siguiente = (i + 1) % GUION.length;
          destino.style.setProperty('--m', g.color);
          destino.classList.add('tz_llega');
          escena.remove();
          luego(1060, function () { destino.classList.remove('tz_llega'); });
          busca(siguiente);
        };
      });
    }
    return {
      empieza: function (el) {
        caja = el.querySelector('.tz_gente');
        if (quieto) busca(0);
        else luego(300, function () { busca(siguiente); });
      },
      para: function () {
        turnos.forEach(clearTimeout);
        turnos.clear();
        if (!caja) return;
        caja.replaceChildren();
        locales.forEach(function (pin) { pin.classList.remove('tz_llega'); });
        caja = null;
      }
    };
  })();

  /* La animación de cada paso corre al llegar y vuelve a empezar si vuelves. */
  function arranca(el) {
    var n = +el.dataset.paso; if (!n || anis[n]) return;
    if (n === 2) gente.empieza(el);
    clearTimeout(limpia[n]);
    var t0 = performance.now(), D = quieto ? 0 : (n === 4 ? 2200 : n === 5 ? 3200 : 1800);
    (function cuadro(ahora) {
      var t = D ? cl((ahora - t0) / D) : 1;
      anima(el, n, .18 + t * .82); el.style.setProperty('--t', t.toFixed(3));
      anis[n] = t < 1 ? requestAnimationFrame(cuadro) : 'tz_hecho';
    })(t0);
  }
  /* al irte, el paso se desvanece tal como ha quedado; solo vuelve a su inicio cuando ya no se ve */
  var limpia = {};
  function para(el) {
    var n = +el.dataset.paso; if (n === 2) gente.para();
    if (!n || !(n in anis)) return;
    if (typeof anis[n] === 'number') cancelAnimationFrame(anis[n]);
    delete anis[n];
    clearTimeout(limpia[n]);
    limpia[n] = setTimeout(function () { if (!el.classList.contains('tz_act')) { anima(el, n, 0); el.style.setProperty('--t', 0); } }, 700);
  }

  /* cada ilustración se mueve con t: 0 entrando por la derecha, 1 en el centro */
  function anima(el, n, t) {
    if (n === 1) {
      var q = el.querySelector('.tz_i1-q'), s = q.dataset.q, c = Math.round(cl((t - .1) / .45) * s.length);
      if (q.textContent.length !== c) q.textContent = s.slice(0, c);
      el.querySelectorAll('.tz_i1-res li').forEach(function (li, j) { li.classList.toggle('tz_ve', t > .58 + j * .1); li.classList.toggle('tz_ok', t > .74 + j * .1); });
    } else if (n === 2) {
      el.querySelectorAll('.tz_pin:not(.tz_tu)').forEach(function (p, j) { p.classList.toggle('tz_ve', t > .3 + j * .075); });
      el.querySelector('.tz_i2-chip').classList.toggle('tz_ve', t > .9);
    } else if (n === 3) {
      el.style.setProperty('--w', suave(cl((t - .3) / .65)).toFixed(4));
    } else if (n === 4) {
      /* el rótulo viejo se ve medio segundo (lo justo para reconocerlo) y el barrido lo cambia en 0,6 s */
      el.style.setProperty('--w', suave(cl((t - .32) / .28)).toFixed(4));
      el.querySelectorAll('.tz_pal span').forEach(function (s, j) { s.classList.toggle('tz_ve', t > .5 + j * .045); });
      el.querySelectorAll('.tz_let span').forEach(function (s, j) { s.classList.toggle('tz_ve', t > .68 + j * .05); });
    } else if (n === 5) {
      var cj = el.querySelector('.tz_caja'), nb = el.querySelector('.tz_nube');
      /* Una sola señal pone en marcha la tapa, las dos caras de la caja y las piezas. */
      cj.classList.toggle('tz_vista', t > 0);
      nb.classList.toggle('tz_sale', t > 0);
      nb.classList.toggle('tz_etiq', t > .81);
      var vi = el.querySelector('.tz_vive');   /* cuando las piezas ya han subido, la web del móvil empieza a recorrerse */
      if (vi && !quieto) {
        if (t > .77 && vi.paused && !vi.dataset.va) { vi.dataset.va = 1; vi.preload = 'auto'; vi.onplaying = function () { vi.classList.add('tz_ve'); }; var pr = vi.play(); if (pr) pr.catch(function () {}); }
        if (t < .77 && vi.dataset.va) { delete vi.dataset.va; vi.pause(); vi.currentTime = 0; vi.classList.remove('tz_ve'); }
      }
    } else if (n === 6) {
      el.style.setProperty('--b', suave(cl((t - .2) / .3)).toFixed(4));          /* las ramas se dibujan */
      el.querySelector('.tz_sal.tz_si').classList.toggle('tz_ve', t > .46);               /* llega «Te lo quedas»… */
      el.querySelector('.tz_sal.tz_no').classList.toggle('tz_ve', t > .52);               /* …y «Lo borramos» */
      el.querySelector('.tz_sello').classList.toggle('tz_ve', t > .7);                 /* cae el sello */
      el.querySelector('.tz_sal.tz_no').style.setProperty('--d', suave(cl((t - .68) / .3)).toFixed(4));   /* y la otra se borra */
    }
  }

  /* Al saltar por el menú, ninguna parada intermedia puede capturar el gesto. */
  document.addEventListener('click', function (e) {
    var enlace = e.target.closest('a[href^="#"]');
    if (!enlace || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var destino = enlace.hash.length > 1 && document.getElementById(enlace.hash.slice(1));
    if (!destino) return;
    var mt = parseFloat(getComputedStyle(destino).scrollMarginTop) || 0;
    var sp = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    var y1 = Math.max(0, Math.min(document.documentElement.scrollHeight - innerHeight, destino.getBoundingClientRect().top + scrollY - Math.max(mt, sp)));
    var y0 = scrollY;
    if (Math.max(y0, y1) < anclaY(0) || Math.min(y0, y1) > anclaY(ult)) return;   /* no cruza la tira: lo hace el navegador */
    e.preventDefault();
    if (location.hash !== enlace.hash) history.pushState(null, '', enlace.hash);
    gesto = null; disponible = 0;
    /* viaje propio y siempre suave (Alex, 15-dic: el menú nunca salta) */
    var dist = y1 - y0, dur = quieto ? 0 : Math.min(1100, 520 + Math.abs(dist) * .06), t0 = performance.now(), mio = ++viaje;
    if (!dur) { scrollTo({ top: y1, behavior: 'instant' }); viaje = 0; return; }
    document.documentElement.classList.add('tz_directo');
    (function paso(ahora) {
      if (mio !== viaje) return;
      var k = Math.min(1, (ahora - t0) / dur), e2 = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      scrollTo({ top: y0 + dist * e2, behavior: 'instant' });
      if (k < 1) requestAnimationFrame(paso); else { viaje = 0; document.documentElement.classList.remove('tz_directo'); }
    })(t0);
  });
  var viaje = 0;
  function corta() { if (viaje) { viaje = 0; document.documentElement.classList.remove('tz_directo'); } }
  ['wheel', 'touchstart', 'keydown'].forEach(function (t) { addEventListener(t, corta, { capture: true, passive: true }); });

  /* Un gesto elige una única parada. Ni la inercia ni un segundo impulso
     durante el viaje pueden sustituir el destino antes de verlo centrado. */
  var gesto = null, disponible = 0, pausaRueda = 260;
  function dentro() { return scrollY >= anclaY(0) - 2 && scrollY <= anclaY(ult) + 2; }
  function empieza(tipo, dir) {
    // En móvil el dedo puede haber cruzado el borde antes de recibir «scroll».
    var borde = scrollY < anclaY(0) - 2 ? 0 : scrollY > anclaY(ult) + 2 ? ult : null;
    gesto = { tipo: tipo, dir: dir, t: performance.now(), borde: borde, suma: 0, destino: null, libre: false };
  }
  function irA(j, directo) {
    j = Math.max(0, Math.min(ult, j));
    var y = anclaY(j);
    if (directo) {
      gesto = null;
      if (!dentro()) { scrollTo({ top: y, behavior: quieto ? 'instant' : 'smooth' }); return; }
    } else {
      gesto.destino = j;
      gesto.y = y;
    }
    scrollTo({ top: y, behavior: 'instant' });
    if (j !== act) {
      disponible = performance.now() + (quieto ? 350 : duracionPaso + 160);
      ve(j);
    }
  }
  function consume(e, dir, distancia, umbral) {
    if (gesto.libre) return;
    if (gesto.destino !== null) {
      if (e.cancelable) e.preventDefault();
      return;
    }
    if (!dentro()) return;
    if (gesto.borde !== null) {
      if (e.cancelable) e.preventDefault();
      irA(gesto.borde);
      return;
    }
    var siguiente = act + dir;
    var enViaje = performance.now() < disponible;
    if (!enViaje && (siguiente < 0 || siguiente > ult)) {
      gesto.libre = true;   /* al salir por un extremo vuelve el scroll normal */
      return;
    }
    if (e.cancelable) e.preventDefault();
    if (enViaje) irA(act);
    else if (distancia >= umbral) irA(siguiente);
  }
  addEventListener('wheel', function (e) {
    if (e.ctrlKey || e.defaultPrevented || !e.deltaY) return;
    var dy = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1);
    var ahora = performance.now(), dir = Math.sign(dy);
    // Un pico de velocidad dentro de la misma ráfaga sigue siendo el mismo gesto.
    if (!gesto || gesto.tipo !== 'rueda' || ahora - gesto.t > pausaRueda ||
        (dir !== gesto.dir && (gesto.destino === null || ahora >= disponible) && Math.abs(dy) >= 8)) empieza('rueda', dir);
    gesto.t = ahora;
    if (!dentro()) {
      // Si una muesca grande cruza la entrada, detenerla antes del salto nativo.
      var borde = dir > 0 ? 0 : ult;
      var hasta = (anclaY(borde) - scrollY) * dir;
      if (hasta > 0 && Math.abs(dy) >= hasta && e.cancelable) {
        e.preventDefault();
        irA(borde);
      }
      return;
    }
    gesto.suma += Math.abs(dy);
    consume(e, dir, gesto.suma, 24);
  }, { passive: false });

  addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) { gesto = null; return; }
    empieza('dedo', 0);
    gesto.y0 = e.touches[0].clientY;
    gesto.pulsado = true;
  }, { passive: true });
  addEventListener('touchmove', function (e) {
    if (!gesto || gesto.tipo !== 'dedo' || e.touches.length !== 1) return;
    var d = gesto.y0 - e.touches[0].clientY;
    if (d) consume(e, Math.sign(d), Math.abs(d), 34);
  }, { passive: false });
  function suelta() {
    if (!gesto || gesto.tipo !== 'dedo') return;
    gesto.pulsado = false;
    gesto.t = performance.now();
  }
  addEventListener('touchend', suelta, { passive: true });
  addEventListener('touchcancel', suelta, { passive: true });

  addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return;
    var k = e.key, dir = k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey) ? 1 : k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey) ? -1 : 0;
    if (!dir || (k === ' ' && e.target.closest('button,[role="button"]'))) { gesto = null; return; }
    if (!e.repeat || !gesto || gesto.tipo !== 'tecla' || gesto.dir !== dir) empieza('tecla', dir);
    gesto.t = performance.now();
    consume(e, dir, 1, 1);
  });

  /* El movimiento nativo puede continuar después de levantar el dedo o de
     un evento que el navegador no deja cancelar. Se conserva el mismo destino. */
  function alScroll() {
    var y = scrollY;
    if (!viaje && gesto && !gesto.libre && (gesto.pulsado ||
        performance.now() - gesto.t < (gesto.tipo === 'dedo' ? 1200 : gesto.tipo === 'tecla' ? 500 : pausaRueda))) {
      if (gesto.destino === null) {
        if (gesto.borde === 0 && y >= anclaY(0) - 2) irA(0);
        else if (gesto.borde === ult && y <= anclaY(ult) + 2) irA(ult);
      } else {
        var meta = anclaY(gesto.destino);
        if (Math.abs(y - meta) > 1) scrollTo({ top: meta, behavior: 'instant' });
      }
    }
    pide();
  }
  /* Si sueltas a medio camino arrastrando la barra, se asienta en el paso. */
  addEventListener('scrollend', function () {
    if (viaje || act < 0 || !dentro() || (gesto && gesto.pulsado)) return;
    var y = anclaY(act);
    if (Math.abs(scrollY - y) > 2) scrollTo({ top: y, behavior: 'instant' });
  });

  /* los números se pueden pulsar: llevan a su paso */
  its.forEach(function (el, j) {
    var n = el.querySelector('.tz-n'); if (!n) return;
    n.setAttribute('role', 'button'); n.tabIndex = 0;
    n.setAttribute('aria-label', 'Ir al paso: ' + (el.querySelector('.tz-txt b, figcaption') || el).textContent.trim().split('\n')[0]);
    n.addEventListener('click', function () { irA(j, true); });
    n.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); irA(j, true); } });
  });

  addEventListener('scroll', alScroll, { passive: true }); addEventListener('resize', mide);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(mide); mide();
})();

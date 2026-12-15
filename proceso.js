/* Bloque «Tú no haces nada»: la tira lateral, sus paradas y la animación de cada paso */
/* regalo: cada pieza sabe dónde está la boca de la caja (en px de la nube) y su turno para salir */
document.querySelectorAll('.tz-regalo .tz_nube').forEach(function (nb) {
  var bx = nb.offsetWidth / 2, by = nb.offsetHeight / 2 - 30 / 1.55, ps = [].slice.call(nb.querySelectorAll('.tz_p')), orden = [2, 0, 1, 3, 4];
  ps.forEach(function (p, i) {
    p.style.setProperty('--fx', (bx - p.offsetLeft - p.offsetWidth / 2).toFixed(0) + 'px');
    p.style.setProperty('--fy', (by - p.offsetTop - p.offsetHeight / 2).toFixed(0) + 'px');
    var d = (orden.indexOf(i) * .09).toFixed(2) + 's'; p.style.setProperty('--dl', d);
    var e = p.nextElementSibling; if (e && e.classList.contains('tz_et')) e.style.setProperty('--dl', d);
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
  /* ramas del final: su largo real, para dibujarlas poco a poco */
  var fin = ri.querySelector('.tz-fin');
  ri.querySelectorAll('.tz_ram path').forEach(function (p) { fin.style.setProperty('--len-' + p.getAttribute('class'), p.getTotalLength().toFixed(1)); });

  var tit = document.getElementById('tz-tit'), ult = its.length - 1, paso = 1;
  /* la altura de scroll en la que cada paso queda centrado (con la tira ya fija bajo la cabecera) */
  function anclaY(i) { return sec.getBoundingClientRect().top + scrollY - cab + i * paso; }

  function mide() {
    var cabEl = document.querySelector('.cab'); cab = cabEl ? cabEl.offsetHeight : 0;   /* la cabecera fija de la web: la tira empieza debajo */
    sec.parentNode.style.setProperty('--tz-cab', cab + 'px');
    var alto = innerHeight - cab - 130;   /* deja sitio abajo para el aviso de «Sigue bajando» */
    k = Math.max(.45, Math.min(1.25, alto / 680, innerWidth / 580));
    ven.style.height = (680 * k) + 'px';
    /* la tira va siempre centrada en el hueco bajo la cabecera (sin saltos al pasar de paso);
       el título se acerca subiendo el bloque, para quedar a la misma distancia de la nube que en el resto de la web (52 px; 28 en móvil) */
    /* lo que se ve de cada paso ocupa del 27 al ~510 del lienzo (el pie del regalo baja algo más) (no el lienzo entero): eso es lo que se centra, dejando abajo sitio para «Sigue bajando» */
    var mt = Math.max(16 - 27 * k, (innerHeight - cab - 80) / 2 - 268 * k);
    /* el título va dentro de la parte fija, encima de la nube y a la distancia de siempre (52 px; 28 en móvil):
       se queda quieto con ella y se va con ella al pasar al paso 1 */
    var gap = innerWidth < 900 ? 28 : 52, th = tit.offsetHeight, nubeTop = mt + (340 - 465 / 2) * k;
    if (nubeTop < th + gap + 12) { mt += th + gap + 12 - nubeTop; nubeTop = th + gap + 12; }
    ven.style.marginTop = mt.toFixed(1) + 'px';
    var titTop = nubeTop - gap - th;
    tit.style.top = titTop.toFixed(1) + 'px';
    sec.style.marginTop = (-titTop).toFixed(1) + 'px';   /* el título empieza donde empezaría en el flujo normal */
    bajo = 0;
    var pad = innerWidth / k / 2;   /* margen para que la primera y la última pieza puedan quedar centradas */
    ri.style.paddingLeft = (pad - its[0].offsetWidth / 2) + 'px';
    ri.style.paddingRight = (pad - its[its.length - 1].offsetWidth / 2) + 'px';
    paradas = its.map(function (el) { return (el.offsetLeft + el.offsetWidth / 2) * k - innerWidth / 2; });
    /* la última pieza (la bifurcación) */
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
    if (act >= 0) coloca(paradas[act], act === 0 ? 0 : bajo); pide();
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
    document.getElementById('tz-baja').classList.toggle('tz_fuera', i >= its.length - 2);
    its.forEach(function (el, j) { if (j !== i) { el.classList.remove('tz_act'); el.classList.toggle('tz_on', j < i); para(el); } });   /* los pasos ya hechos se quedan encendidos */
    var de = xVa === null ? paradas[i] : xVa, a = paradas[i], t0 = performance.now(), dyDe = yVa2, dyA = i === 0 ? 0 : bajo,
        dur = quieto ? 0 : Math.min(1500, 850 + 220 * (Math.abs(i - (antes < 0 ? i : antes)) - 1));
    if (tween) cancelAnimationFrame(tween);
    (function paso(ahora) {
      var f = dur ? cl((ahora - t0) / dur) : 1;
      coloca(de + (a - de) * ease(f), dyDe + (dyA - dyDe) * ease(f));
      if (f > .35) { its[i].classList.add('tz_act', 'tz_on'); if (i === 0) tit.classList.remove('tz_ido'); arranca(its[i]); }
      if (f < 1) tween = requestAnimationFrame(paso); else tween = null;
    })(t0);
  }

  /* ===== paso 2 · tus clientes y tu competencia =====
     Cada persona aparece con el móvil y teclea lo que busca (búsquedas reales del estudio de Peine de Olivo,
     más una dicha como la diría alguien). El bocadillo se convierte en la peluquería que encuentra y camina hasta ella
     dejando huellas: unas veces eres tú y otras la competencia. Donde se busca queda un brillo (dónde está la demanda).
     Como mucho, dos personas a la vez. */
  var gente = (function () {
    var ROPA = { rosa: '#FF2E88', azul: '#3A5BFF', agua: '#1FB5A4', amar: '#F2B100', oliva: '#2E3820' };
    var LUPA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
    var PUNTO = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
    /* a qué peluquería llega cada una: 0 = tú, 1 = San Marcos, 2 = Linarejos (las que tienen nombre en el mapa) */
    var SITIO = [{ n: 'Peine de Olivo', e: '4,8' }, { n: 'San Marcos', e: '4,9' }, { n: 'Linarejos', e: '4,8' }];
    var GUION = [
      { x: 86, y: 54, q: 'peluquería cerca de mí', va: 1, ropa: 'rosa', piel: 0, pelo: 0, largo: 1 },
      { x: 60, y: 88, q: 'me quiero cortar la barba', va: 0, ropa: 'azul', piel: 2, pelo: 2, barba: 1 },
      { x: 34, y: 50, q: 'peluquería linares', va: 2, ropa: 'agua', piel: 1, pelo: 1 },
      { x: 88, y: 84, q: 'mechas balayage', va: 0, ropa: 'amar', piel: 3, pelo: 3, largo: 1 },
      { x: 8, y: 26, q: 'corte de pelo hombre', va: 2, ropa: 'azul', piel: 1, pelo: 0, abajo: 1 },
      { x: 74, y: 74, q: 'peluquería sin cita', va: 1, ropa: 'rosa', piel: 2, pelo: 1, largo: 1 }
    ];
    var caja, pins, tm = [], rafs = [], i = 0, vivo = false;
    function luego(f, ms) { tm.push(setTimeout(f, ms)); }
    function bez(a, c, b, t) { var u = 1 - t; return u * u * a + 2 * u * t * c + t * t * b; }
    function una(g) {
      var w = caja.offsetWidth, h = caja.offsetHeight, pin = pins[g.va], color = ROPA[g.ropa];
      var sx = g.x / 100 * w, sy = g.y / 100 * h, tx = parseFloat(pin.style.left) / 100 * w, ty = parseFloat(pin.style.top) / 100 * h - (g.va ? 10 : 18);   /* llega a la cabeza de la chincheta */
      /* donde se busca, queda un brillo que se apaga despacio */
      var br = document.createElement('i'); br.className = 'tz_brillo'; br.style.setProperty('--h', color); br.style.left = sx + 'px'; br.style.top = sy + 'px';
      caja.appendChild(br);
      br.animate([{ opacity: 0, scale: .4 }, { opacity: 1, scale: 1, offset: .12 }, { opacity: 1, scale: 1, offset: .5 }, { opacity: 0, scale: 1.1 }], { duration: 7000, easing: 'ease-out', fill: 'forwards' }).onfinish = function () { br.remove(); };
      var p = document.createElement('div'); p.className = 'tz_per tz_busca'; p.style.left = sx + 'px'; p.style.top = sy + 'px'; p.style.setProperty('--h', color);
      p.innerHTML = '<i class="tz_halo"></i><i class="tz_cono"></i><i class="tz_punto"></i>';
      var b = document.createElement('span'); b.className = 'tz_bo' + (g.abajo ? ' tz_abajo' : '');
      var sitio = SITIO[g.va];
      b.innerHTML = '<span class="tz_q">' + LUPA + '<span class="tz_txt"></span><i class="tz_car"></i></span>' +
        '<span class="tz_r' + (g.va ? '' : ' tz_tuyo') + '">' + PUNTO + sitio.n + ' · ' + sitio.e + ' <em>★</em></span>';
      b.querySelector('.tz_txt').textContent = g.q;   /* mide con el texto entero; luego se teclea */
      p.appendChild(b); caja.appendChild(p);
      /* el bocadillo no se sale de la tarjeta: se desplaza y la cola sigue apuntando a la persona */
      var bw = b.offsetWidth, izq = Math.max(8 - sx, Math.min(w - 8 - sx - bw, -bw / 2));
      b.style.setProperty('--bx', izq.toFixed(1) + 'px'); b.style.setProperty('--cola', (-izq).toFixed(1) + 'px');
      var txt = b.querySelector('.tz_txt'); txt.textContent = '';
      p.querySelector('.tz_punto').animate([{ opacity: 0, scale: .2 }, { opacity: 1, scale: 1 }], { duration: 440, easing: 'cubic-bezier(.34,1.56,.64,1)', fill: 'both' });
      b.animate([{ opacity: 0, scale: .6 }, { opacity: 1, scale: 1 }], { duration: 280, delay: 240, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'both' });
      /* teclea */
      var k = 0; luego(function teclea() { if (!vivo) return; txt.textContent = g.q.slice(0, ++k); if (k < g.q.length) luego(teclea, 38 + Math.random() * 30); }, 520);
      var tEsc = 520 + g.q.length * 53 + 380;
      luego(function () { b.classList.add('tz_res'); p.classList.remove('tz_busca'); }, tEsc);   /* encuentra su peluquería */
      luego(function () {   /* y va hacia ella */
        b.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: .85 }], { duration: 200, easing: 'ease-in', fill: 'both' });
        p.classList.add('tz_anda');
        var dx = tx - sx, dy = ty - sy, L = Math.hypot(dx, dy), lado = (g.x > 50 ? 1 : -1) * (dy > 0 ? 1 : -1);
        var cx = (sx + tx) / 2 - dy * .28 * lado, cy = (sy + ty) / 2 + dx * .28 * lado;
        var D = Math.max(1100, Math.min(1900, L * 6.5)), t0 = performance.now(), ult = { x: sx, y: sy };
        (function camina(ahora) {
          if (!p.isConnected) return;
          var f = Math.min(1, (ahora - t0) / D), e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
          var x = bez(sx, cx, tx, e), y = bez(sy, cy, ty, e);
          var dxe = 2 * (1 - e) * (cx - sx) + 2 * e * (tx - cx), dye = 2 * (1 - e) * (cy - sy) + 2 * e * (ty - cy);   /* hacia dónde mira: la tangente del camino */
          p.style.setProperty('--rumbo', (Math.atan2(dye, dxe) * 180 / Math.PI + 90).toFixed(1) + 'deg');
          p.style.left = x.toFixed(1) + 'px'; p.style.top = y.toFixed(1) + 'px';
          if (Math.hypot(x - ult.x, y - ult.y) > 9 && f < .92) {   /* huellas que se borran solas */
            var hu = document.createElement('i'); hu.className = 'tz_huella'; hu.style.setProperty('--h', color);
            hu.style.left = x.toFixed(1) + 'px'; hu.style.top = y.toFixed(1) + 'px'; caja.insertBefore(hu, caja.firstChild);
            hu.animate([{ opacity: .75 }, { opacity: .75, offset: .4 }, { opacity: 0 }], { duration: 2200, fill: 'forwards' }).onfinish = function () { hu.remove(); };
            ult = { x: x, y: y };
          }
          if (f < 1) { rafs.push(requestAnimationFrame(camina)); return; }
          /* llega: entra en la peluquería, la chincheta da un bote y sube un +1 de su color */
          p.classList.remove('tz_anda');
          p.animate([{ opacity: 1, scale: 1 }, { opacity: 0, scale: .3 }], { duration: 260, easing: 'ease-in', fill: 'forwards' }).onfinish = function () { p.remove(); };
          pin.style.setProperty('--m', color); pin.classList.remove('tz_llega'); void pin.offsetWidth; pin.classList.add('tz_llega');
          var m = document.createElement('b'); m.className = 'tz_mas'; m.textContent = '+1'; m.style.setProperty('--m', color);
          m.style.left = tx + 'px'; m.style.top = (ty - (g.va ? 16 : 24)) + 'px'; caja.appendChild(m);
          m.animate([{ opacity: 0, translate: '-50% -60%' }, { opacity: 1, translate: '-50% -100%', offset: .25 }, { opacity: 0, translate: '-50% -190%' }], { duration: 1100, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'forwards' }).onfinish = function () { m.remove(); };
        })(t0);
      }, tEsc + 900);
    }
    function sigue() { if (!vivo) return; una(GUION[i++ % GUION.length]); luego(sigue, 2900); }
    return {
      empieza: function (el) {
        if (vivo) return;
        caja = el.querySelector('.tz_gente'); pins = [el.querySelector('.tz_tu')].concat([].slice.call(el.querySelectorAll('.tz_pin:not(.tz_tu)')));
        if (quieto) return;
        vivo = true; i = 0;
        luego(sigue, 1000);   /* primero caen las chinchetas; luego llega la gente */
      },
      para: function () {
        vivo = false; tm.forEach(clearTimeout); tm = []; rafs.forEach(cancelAnimationFrame); rafs = [];
        if (caja) [].slice.call(caja.children).forEach(function (p) { p.getAnimations().forEach(function (a) { a.pause(); }); p.animate([{ opacity: getComputedStyle(p).opacity }, { opacity: 0 }], { duration: 350, fill: 'forwards' }).onfinish = function () { p.remove(); }; });
      }
    };
  })();

  /* la animación de cada paso corre sola al llegar (1,8 s) y vuelve a empezar si vuelves */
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
      cj.classList.toggle('tz_vista', t > .19);      /* llega la caja */
      cj.classList.toggle('tz_asoma', t > .36);      /* la tapa se despega y asoma la luz */
      cj.classList.toggle('tz_abre', t > .46);       /* se va la tapa */
      nb.classList.toggle('tz_sale', t > .52);       /* suben las piezas */
      cj.classList.toggle('tz_baja', t > .64);       /* la caja se retira */
      nb.classList.toggle('tz_etiq', t > .86);
      var vi = el.querySelector('.tz_vive');   /* cuando las piezas ya han subido, la web del móvil empieza a recorrerse */
      if (vi && !quieto) {
        if (t > .6 && vi.paused && !vi.dataset.va) { vi.dataset.va = 1; vi.preload = 'auto'; vi.onplaying = function () { vi.classList.add('tz_ve'); }; var pr = vi.play(); if (pr) pr.catch(function () {}); }
        if (t < .6 && vi.dataset.va) { delete vi.dataset.va; vi.pause(); vi.currentTime = 0; vi.classList.remove('tz_ve'); }
      }
    } else if (n === 6) {
      el.style.setProperty('--b', suave(cl((t - .2) / .3)).toFixed(4));          /* las ramas se dibujan */
      el.querySelector('.tz_sal.tz_si').classList.toggle('tz_ve', t > .46);               /* llega «Te lo quedas»… */
      el.querySelector('.tz_sal.tz_no').classList.toggle('tz_ve', t > .52);               /* …y «Lo borramos» */
      el.querySelector('.tz_sello').classList.toggle('tz_ve', t > .7);                 /* cae el sello */
      el.querySelector('.tz_sal.tz_no').style.setProperty('--d', suave(cl((t - .68) / .3)).toFixed(4));   /* y la otra se borra */
    }
  }

  /* ===== el scroll dentro del bloque: un gesto = un paso =====
     Rueda, trackpad, dedo y teclado mueven exactamente un paso; la inercia del mismo gesto no cuenta.
     En el primer paso hacia arriba y en el último hacia abajo, el gesto nuevo sigue con la página. */
  function dentro() { var y = scrollY; return y >= anclaY(0) - 2 && y <= anclaY(ult) + 2; }
  var tPide = 0;
  function irA(j, suave) {
    j = Math.max(0, Math.min(ult, j));
    var y = anclaY(j);
    if (suave && !dentro()) { scrollTo({ top: y, behavior: 'smooth' }); return; }
    scrollTo({ top: y, behavior: 'instant' });   /* la tira está fija: el salto no se ve; lo suave lo pone su viaje */
    if (j !== act) ve(j);
  }
  var g = { t: -1e9, mag: 0, acc: 0, dir: 0, hecho: false, nativo: false, tc: 0 };
  addEventListener('wheel', function (e) {
    if (e.ctrlKey) return;   /* pellizco para ampliar */
    var dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
    if (!dy || Math.abs(e.deltaX) > Math.abs(dy)) return;
    var ahora = performance.now(), mag = Math.abs(dy), dir = dy > 0 ? 1 : -1;
    /* gesto nuevo: tras una pausa, al cambiar de sentido o si el empujón crece en plena inercia */
    var nuevo = ahora - g.t > 200 || dir !== g.dir || (g.hecho && ahora - g.tc > 380 && mag > g.mag * 2 && mag > 20);
    g.t = ahora; g.mag = mag;
    if (nuevo) { g.acc = 0; g.hecho = false; g.nativo = false; g.dir = dir; }
    if (!dentro()) return;
    if (g.nativo) return;
    if (g.hecho) { e.preventDefault(); return; }   /* la cola de inercia del gesto que ya cambió de paso */
    var obj = act + dir;
    if (obj < 0 || obj > ult) { if (g.acc === 0) { g.nativo = true; return; } e.preventDefault(); return; }
    e.preventDefault(); g.acc += mag;
    if (g.acc >= 24) { g.hecho = true; g.tc = ahora; irA(obj); }
  }, { passive: false });

  var tq = { y0: 0, dec: null, hecho: false, on: false, fin: -1e9 };
  addEventListener('touchstart', function (e) { tq.on = true; tq.y0 = e.touches[0].clientY; tq.dec = null; tq.hecho = false; }, { passive: true });
  addEventListener('touchmove', function (e) {
    if (!dentro() || e.touches.length > 1) return;
    var d = tq.y0 - e.touches[0].clientY;
    if (tq.dec === null) {
      if (!d) { e.preventDefault(); return; }
      var o = act + (d > 0 ? 1 : -1);
      tq.dec = o < 0 || o > ult ? 'nativo' : 'paso';
    }
    if (tq.dec === 'nativo') return;
    e.preventDefault();
    if (!tq.hecho && Math.abs(d) > 34) { tq.hecho = true; irA(act + (d > 0 ? 1 : -1)); }
  }, { passive: false });
  addEventListener('touchend', function () { tq.on = false; tq.fin = performance.now(); }, { passive: true });

  addEventListener('keydown', function (e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable || !dentro()) return;
    var k = e.key, dir = k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey) ? 1 : k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey) ? -1 : 0;
    if (!dir || act + dir < 0 || act + dir > ult) return;
    e.preventDefault(); irA(act + dir);
  });

  /* al entrar con impulso (rueda o dedo), la página se para en el primer paso (o en el último, si vienes de abajo) */
  var yAntes = scrollY;
  function alScroll() {
    var y = scrollY, a0 = anclaY(0), aN = anclaY(ult), ahora = performance.now();
    var usuario = ahora - g.t < 140 || tq.on || ahora - tq.fin < 1500;
    if (usuario && !g.nativo && !(tq.dec === 'nativo')) {
      if (yAntes < a0 - 1 && y > a0 + 1 && y < aN) { scrollTo({ top: a0, behavior: 'instant' }); g.hecho = true; g.tc = ahora; y = a0; }
      else if (yAntes > aN + 1 && y < aN - 1 && y > a0) { scrollTo({ top: aN, behavior: 'instant' }); g.hecho = true; g.tc = ahora; y = aN; }
    }
    yAntes = y; pide();
  }
  /* si sueltas a medio camino (arrastrando la barra), se asienta en el paso */
  addEventListener('scrollend', function () {
    if (act < 0 || !dentro() || tq.on || performance.now() - g.t < 200) return;
    var y = anclaY(act); if (Math.abs(scrollY - y) > 2) scrollTo({ top: y, behavior: 'instant' });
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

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
  var act = -1, xVa = null, tween = null, anis = {};
  function ease(v) { return v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2; }
  /* ramas del final: su largo real, para dibujarlas poco a poco */
  var fin = ri.querySelector('.tz-fin');
  ri.querySelectorAll('.tz_ram path').forEach(function (p) { fin.style.setProperty('--len-' + p.getAttribute('class'), p.getTotalLength().toFixed(1)); });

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
    ven.style.marginTop = mt.toFixed(1) + 'px';
    sec.style.marginTop = ((innerWidth < 900 ? 28 : 52) - mt - (340 - 465 / 2) * k).toFixed(1) + 'px';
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
    /* el primer paso no cambia hasta que el título se ha ido por arriba: así el título sube solo y la nube se queda */
    var tit = document.getElementById('tz-tit');
    lead = Math.max(0, tit.getBoundingClientRect().bottom - sec.getBoundingClientRect().top) + 40;
    sec.style.height = (innerHeight + lead + rec + innerHeight * .15) + 'px';
    if (act >= 0) coloca(paradas[act], act === 0 ? 0 : bajo); pide();
  }

  /* el scroll solo elige en qué paso estás; la tira viaja hasta él con su propio tiempo (suave, sin tirones) */
  function pide() {
    var y = cl((cab - sec.getBoundingClientRect().top - lead) / rec) * (paradas.length - 1);
    var i = Math.round(y);
    if (i !== act) ve(i);
  }
  function coloca(x, dy) {
    xVa = x; if (dy !== undefined) yVa2 = dy;
    ri.style.transform = 'translate3d(' + (-x).toFixed(2) + 'px,0,0) scale(' + k + ')';
    ven.style.transform = 'translate3d(0,' + yVa2.toFixed(2) + 'px,0)';
    var centro = (x + innerWidth / 2) / k;
    lin.style.setProperty('--p', cl((centro - parseFloat(lin.style.left)) / lin.offsetWidth).toFixed(4));
  }
  function ve(i) {
    var antes = act; act = i;
    document.getElementById('tz-baja').classList.toggle('tz_fuera', i >= its.length - 2);
    its.forEach(function (el, j) { if (j !== i) { el.classList.remove('tz_act'); el.classList.toggle('tz_on', j < i); para(el); } });   /* los pasos ya hechos se quedan encendidos */
    var de = xVa === null ? paradas[i] : xVa, a = paradas[i], t0 = performance.now(), dyDe = yVa2, dyA = i === 0 ? 0 : bajo,
        dur = quieto ? 0 : Math.min(1500, 850 + 220 * (Math.abs(i - (antes < 0 ? i : antes)) - 1));
    if (tween) cancelAnimationFrame(tween);
    (function paso(ahora) {
      var f = dur ? cl((ahora - t0) / dur) : 1;
      coloca(de + (a - de) * ease(f), dyDe + (dyA - dyDe) * ease(f));
      if (f > .55) { its[i].classList.add('tz_act', 'tz_on'); arranca(its[i]); }
      if (f < 1) tween = requestAnimationFrame(paso); else tween = null;
    })(t0);
  }
  /* la animación de cada paso corre sola al llegar (1,8 s) y vuelve a empezar si vuelves */
  function arranca(el) {
    var n = +el.dataset.paso; if (!n || anis[n]) return;
    clearTimeout(limpia[n]);
    var t0 = performance.now(), D = quieto ? 0 : (n === 4 ? 2800 : n === 5 ? 3600 : 1800);
    (function cuadro(ahora) {
      var t = D ? cl((ahora - t0) / D) : 1;
      anima(el, n, .18 + t * .82); el.style.setProperty('--t', t.toFixed(3));
      anis[n] = t < 1 ? requestAnimationFrame(cuadro) : 'tz_hecho';
    })(t0);
  }
  /* al irte, el paso se desvanece tal como ha quedado; solo vuelve a su inicio cuando ya no se ve */
  var limpia = {};
  function para(el) {
    var n = +el.dataset.paso; if (!n || !(n in anis)) return;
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
      el.style.setProperty('--w', suave(cl((t - .42) / .3)).toFixed(4));   /* primero se ve el rótulo viejo; luego lo barre */
      el.querySelectorAll('.tz_pal span').forEach(function (s, j) { s.classList.toggle('tz_ve', t > .7 + j * .05); });
      el.querySelectorAll('.tz_let span').forEach(function (s, j) { s.classList.toggle('tz_ve', t > .9 + j * .04); });
    } else if (n === 5) {
      var cj = el.querySelector('.tz_caja'), nb = el.querySelector('.tz_nube');
      cj.classList.toggle('tz_vista', t > .19);      /* llega la caja */
      cj.classList.toggle('tz_asoma', t > .36);      /* la tapa se despega y asoma la luz */
      cj.classList.toggle('tz_abre', t > .46);       /* se va la tapa */
      nb.classList.toggle('tz_sale', t > .52);       /* suben las piezas */
      cj.classList.toggle('tz_baja', t > .64);       /* la caja se retira */
      nb.classList.toggle('tz_etiq', t > .86);
    } else if (n === 6) {
      el.style.setProperty('--b', suave(cl((t - .2) / .3)).toFixed(4));          /* las ramas se dibujan */
      el.querySelector('.tz_sal.tz_si').classList.toggle('tz_ve', t > .46);               /* llega «Te lo quedas»… */
      el.querySelector('.tz_sal.tz_no').classList.toggle('tz_ve', t > .52);               /* …y «Lo borramos» */
      el.querySelector('.tz_sello').classList.toggle('tz_ve', t > .7);                 /* cae el sello */
      el.querySelector('.tz_sal.tz_no').style.setProperty('--d', suave(cl((t - .68) / .3)).toFixed(4));   /* y la otra se borra */
    }
  }

  addEventListener('scroll', pide, { passive: true }); addEventListener('resize', mide);
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(mide); mide();
})();

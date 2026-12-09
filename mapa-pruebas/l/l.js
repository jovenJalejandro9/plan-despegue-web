/* Opción L · «Mapa a pantalla entera + panel».
   España ocupa toda la portada; el texto va en un panel de vidrio a la izquierda; a la derecha un mazo de piezas.
   Las estelas salen de puntos de España y llegan a la pieza de delante (clientes llegando): brilla y salta su aviso.
   Al bajar, el mapa se tumba hacia atrás en perspectiva, se aleja y se funde con la sección de zonas. */
(() => {
const { $, quieto } = MP;
const sec = $('#portada'), esc = $('.l-escena'), mundo = $('.l-mundo'), pila = $('.l-pila'), mazo = $('.l-mazo'),
  capaAv = $('.l-avisos'), anillo = $('.l-onda'), panel = $('.mp-txt');
const movil = () => innerWidth < 900;
const C = ['#3A5BFF', '#31D2BE', '#FFC21A', '#FF2E88'];
const FRC = { web: '#3A5BFF', google: '#31D2BE', redes: '#FFC21A', local: '#FF2E88', marca: '#3A5BFF' };
const rel = el => { const e = esc.getBoundingClientRect(), r = el.getBoundingClientRect(); return { l: r.left - e.left, t: r.top - e.top, r: r.right - e.left, b: r.bottom - e.top, w: r.width, h: r.height }; };

/* El mazo: la marca de Floristería Verde abre; después alternan piezas y atriles con usos distintos */
const ORDEN = ['marca:flor', 'atril:flor-navidad', 'movil:flor', 'ficha:flor', 'atril:cuba-carta', 'post:flor', 'atril:flor-resena',
  'tarjeta:flor', 'movil:dulce', 'atril:argania-whatsapp', 'ficha:sabuesos', 'atril:sabuesos-cita', 'movil:optica', 'atril:dulce-encargo', 'ficha:argania', 'movil:vet'];
/* avisos del día a día para las piezas que no los traen */
const VIDA = {
  marca: [['Te han etiquetado en Instagram', 'Con tu bolsa de Floristería Verde', 'foto', 'redes'], ['Nueva reseña ★★★★★', '«Qué ramos tan bonitos»', 'estrella', 'google']],
  tarjeta: [['Han escaneado tu tarjeta', 'Desde el QR del reverso', 'qr', 'local'], ['Llamada desde tu tarjeta', 'Hace un momento', 'telefono', 'local']]
};

/* Geometría: España centrada y llenando la altura; Canarias en su recuadro abajo a la izquierda */
const PB = [54, 6, 750, 552], CB = [16, 587, 351, 706];
let G0 = null;  // datos de la colocación actual (para el mazo y la intro)
const MZ = W => W - 195;  // centro del mazo (escritorio)
const coloca = (W, H) => {
  const m = W < 900;
  let s, ox, oy, cx0, cy0;
  if (m) {
    // móvil: península centrada; Canarias abajo a la izquierda (hueco del Atlántico)
    s = Math.min(W * .94 / 700, H * .95 / 614); ox = W * .5 - 400 * s; oy = H * .5 - 313 * s;
    cx0 = ox + 120 * s; cy0 = oy + 562 * s;
  } else {
    // escritorio: el panel solo pisa el borde de Galicia; España llena la altura; Canarias al suroeste,
    // ya fuera del panel; el mazo apoya en el mar, frente a Levante
    const pr = rel(panel).r, iz = pr - 34;
    s = Math.min(H * .92 / 620, (W - 70 - iz) / 652);
    ox = iz - 54 * s; oy = H * .5 - 313 * s;
    cx0 = ox + 70 * s; cy0 = oy + 562 * s;
  }
  const kc = s * .5;
  G0 = { s, ox, oy, W, H, m, iz: ox + 54 * s, de: ox + 706 * s, canT: cy0 };
  return { paso: +((m ? 5.6 : 6.6) / s).toFixed(2), radio: m ? 1.55 : 2.1, alto: m ? 8 : 12,
    f: (x, y, c) => c ? [cx0 + (x - CB[0]) * kc, cy0 + (y - CB[1]) * kc, .9] : [ox + x * s, oy + y * s, 1] };
};

/* Origen de la intro: la D del panel */
let orig = [60, 60], dmax = 1000;
const mideOrigen = () => { const d = $('.ante-d'); if (!d) return; const r = rel(d); orig = [r.l + r.w / 2, r.t + r.h / 2];
  const W = esc.clientWidth, H = esc.clientHeight; dmax = Math.max(...[[0, 0], [W, 0], [0, H], [W, H]].map(([x, y]) => Math.hypot(x - orig[0], y - orig[1]))) * .82; };

MP.despues(() => MP.geo().then(G => {
  mideOrigen();
  /* la onda de marca que sale de la D: anillo con el degradado, al ritmo de los puntos */
  function intro() {
    if (quieto) return;
    const D = $('.ante-d'); D && D.classList.add('l-pop');
    const R = dmax / .9 * 1.02; Object.assign(anillo.style, { left: orig[0] - R + 'px', top: orig[1] - R + 'px', width: 2 * R + 'px', height: 2 * R + 'px' });
    anillo.animate([{ transform: 'scale(.02)', opacity: 1 }, { opacity: 1, offset: .55 }, { transform: 'scale(1)', opacity: 0 }], { duration: ENT, easing: 'linear', fill: 'both' });
  }

  /* versión quieta completa: la ola congelada, dos piezas en el mazo, tres estelas a medio camino y un aviso */
  function preQuieto() {
    sitio(); pone('atril:flor-navidad'); const nd = pone('marca:flor');
    const p = objeto(nd), W = esc.clientWidth, H = esc.clientHeight, t = rel(panel), mx = movil() ? W * .4 : (t.r + p.l) / 2;
    return { nd, p, mx, H, olas: [{ x: mx, y: H * .5, r: movil() ? 50 : 110, A: .45, color: '#3A5BFF', ancho: movil() ? 7 : 11 }, { x: mx + 30, y: H * .28, r: movil() ? 22 : 40, A: .4, color: '#FF2E88', ancho: movil() ? 7 : 10 }] };
  }
  /* ---------- el mazo ---------- */
  let n = 0, k = 0, frente = null, atras = null, vivo = null;
  const sitio = () => {  // dónde va el mazo
    const W = esc.clientWidth, H = esc.clientHeight;
    if (movil()) { mazo.style.left = (W * .76) + 'px'; mazo.style.top = (H * .5) + 'px'; return; }
    const g = G0 || { canT: H * .8 };
    mazo.style.left = MZ(W) + 'px'; mazo.style.top = (H * .6) + 'px';
  };
  sitio();
  function pone(spec) {
    if (vivo) { const v = vivo; v.classList.add('va'); setTimeout(() => v.remove(), 320); vivo = null; }
    const habia = !!frente;
    const sal = atras || (movil() ? frente : null);
    if (sal) { sal.classList.add('l-fuera'); sal.classList.remove('l-atras', 'l-aparta'); setTimeout(() => sal.remove(), 420); }
    if (frente && !movil()) { frente.classList.add('l-aparta'); frente.classList.remove('l-frente'); atras = frente; } else atras = null;
    const ap = atras;
    const nodo = ESC.pieza(spec, n++); nodo.dataset.entra = spec.startsWith('tarjeta') ? 'despliega' : 'gira'; nodo.classList.add('l-frente');
    const v = VIDA[nodo._tipo]; nodo._vida = (nodo._t.vida && nodo._t.vida.length ? nodo._t.vida : v) || [];
    mazo.appendChild(nodo); frente = nodo;
    if (quieto) { nodo.classList.add('ve'); if (ap) { ap.classList.add('l-atras'); ap.classList.remove('l-aparta'); } return nodo; }
    const img = nodo.querySelector('img'), ya = () => setTimeout(() => requestAnimationFrame(() => { nodo.classList.add('ve'); if (ap && ap.isConnected) { ap.classList.add('l-atras'); ap.classList.remove('l-aparta'); } }), habia ? 480 : 60);
    img && !img.complete ? (img.addEventListener('load', ya, { once: true }), img.addEventListener('error', ya, { once: true })) : ya();
    return nodo;
  }
  const objeto = nodo => rel(nodo.querySelector('.pz-obj') || nodo);

  /* ---------- un aviso a la vez, montado sobre el borde de la pieza ---------- */
  function aviso(datos, f, y0) {
    if (vivo) { const v = vivo; v.classList.add('va'); setTimeout(() => v.remove(), 320); vivo = null; }
    if (!frente) return;
    const el = document.createElement('div'); el.className = 'av'; el.innerHTML = ESC.avisoHTML(datos, f); capaAv.appendChild(el);
    const W = esc.clientWidth, H = esc.clientHeight, aw = el.offsetWidth, ah = el.offsetHeight, p = objeto(frente), t = rel(panel);
    let x, y, ox = '100%', oy = '50%';
    if (movil()) { x = Math.min(W - aw - 10, p.r - aw + 6); y = p.t - ah - 8; ox = '85%'; oy = '100%'; if (y < 6) { y = 6; } }
    else {
      x = p.l - aw + 26; y = (y0 ?? p.t + p.h * .3) - ah / 2;
      if (x < t.r + 16) { x = Math.max(t.r + 16, (p.l + p.r) / 2 - aw / 2); y = p.t - ah - 10; ox = '50%'; oy = '100%'; }
    }
    x = Math.max(8, Math.min(W - aw - 8, x)); y = Math.max(8, Math.min(H - ah - 8, y));
    el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.setProperty('--ox', ox); el.style.setProperty('--oy', oy);
    vivo = el;
    if (quieto) { el.classList.add('ve'); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('ve')));
    const nd = frente; nd.classList.add('brilla'); setTimeout(() => nd.classList.remove('brilla'), 900);
    const yo = el; setTimeout(() => { if (vivo === yo) { yo.classList.add('va'); setTimeout(() => yo.remove(), 320); vivo = null; } }, 2900);
  }

  const ENT = 1300;
  let E, arrancado = false, Q = null;
  coloca(esc.clientWidth, esc.clientHeight);
  if (quieto) Q = preQuieto();
  const P = OLAS.crea({ canvas: $('.l-puntos'), geo: G, coloca, quieto, entrada: ENT, introAlto: 1.15,
    base: '#C3CCDB', tinte: .2, halo: .5, olvido: 8000,
    oleaje: { A: .14, l: 95, v: .0006 },
    ambiente: { cada: 3800, R: 220, A: .45, deja: 0, ancho: 12 },
    retraso: (gx, gy, sx, sy) => Math.min(1, Math.hypot(sx - orig[0], sy - orig[1]) / dmax) * .9,
    colorIntro: (gx, gy, sx, sy) => OLAS.grad(Math.min(1, Math.hypot(sx - orig[0], sy - orig[1]) / dmax)),
    quietas: Q ? Q.olas : [],
    cada: now => { if (!arrancado) { arrancado = true; intro(); } E && E.paso(now); } });
  if (!P) return;
  E = ESTELAS.crea({ canvas: $('.l-estelas') });

  /* ---------- estelas ---------- */
  const libre = (x, y) => { const t = rel(panel), W = esc.clientWidth, H = esc.clientHeight;
    if (movil()) { const p = frente ? objeto(frente) : null; return y > 10 && y < H - 10 && !(p && x > p.l - 20 && y > p.t - 20); }
    const m = frente ? objeto(frente) : { l: W }; return x > t.r + 24 && x < m.l - 60; };
  // un cliente llega a la pieza de delante
  function llega(datos, f) {
    if (!frente || scrollY > 60) { aviso(datos, f); return; }
    const p = objeto(frente), W = esc.clientWidth, tx = p.l + 4, ty = p.t + p.h * (.3 + Math.random() * .25);
    const [x, y] = P.puntoAlAzar((x, y) => libre(x, y) && Math.hypot(x - tx, y - ty) > (movil() ? 120 : 260));
    const c = FRC[f] || C[0]; P.golpe(x, y, .8, 34);
    E.lanza({ de: [x, y], a: [tx, ty], color: c, dur: movil() ? 1100 : 1350, curva: .28, ancho: movil() ? 3 : 4.2, cola: .5, sube: 1, R: 40,
      alLlegar: (ax, ay) => { aviso(datos, f, ay); const [qx, qy] = P.cerca(p.l - 30, ay); P.onda(qx, qy, c, { R: movil() ? 120 : 260, A: .75, deja: .06, ancho: movil() ? 9 : 13 }); P.golpe(qx, qy, .9, 60); } });
  }
  // viajes sueltos entre puntos del mapa: ventas que van y vienen
  function suelta() {
    const a = P.puntoAlAzar(libre), b = P.puntoAlAzar((x, y) => libre(x, y) && Math.hypot(x - a[0], y - a[1]) > 140), c = C[Math.random() * 4 | 0];
    E.lanza({ de: a, a: b, color: c, dur: 1500 + Math.random() * 500, curva: .32, ancho: movil() ? 2 : 2.8, cola: .42, R: 30,
      alLlegar: (x, y) => { P.onda(x, y, c, { R: movil() ? 90 : 160, A: .6, deja: .03, ancho: movil() ? 8 : 11 }); P.golpe(x, y, .7, 36); } });
  }

  /* ---------- el guion ---------- */
  let guion = [], tm = 0, ts = 0, corre = false;
  const siguiente = () => {
    if (!guion.length) {
      const spec = ORDEN[k++ % ORDEN.length];
      guion.push(() => { const nd = pone(spec); setTimeout(() => { if (frente === nd) { aviso(nd._t.hecho, nd._t.f); const p = objeto(nd); const [qx, qy] = P.cerca(p.l - 30, p.t + p.h / 2); P.onda(qx, qy, FRC[nd._t.f], { R: movil() ? 130 : 260, A: .7, deja: .04, ancho: movil() ? 9 : 13 }); } }, 1250); });
      const vida = (VIDA[spec.split(':')[0]] && !ESC.pieza(spec)._t.vida.length) ? VIDA[spec.split(':')[0]] : null;
      const lista = vida || ESC.pieza(spec)._t.vida;
      lista.slice(0, 2).forEach(d => guion.push(() => llega(d, d[3])));
    }
    guion.shift()();
  };
  const bucle = () => { siguiente(); tm = setTimeout(bucle, 3300); };
  const sueltas = () => { if (scrollY < innerHeight) suelta(); ts = setTimeout(sueltas, 1500 + Math.random() * 900); };

  P.monta(); sitio(); mideOrigen();
  if (quieto) {
    const { nd, p, mx, H } = Q, now = performance.now();
    const sa = [[mx - (movil() ? 60 : 120), H * .62, '#31D2BE', .7], [mx + 20, H * .24, '#FFC21A', .6], [mx, H * .45, '#3A5BFF', .82]];
    sa.forEach(([x, y, c, f]) => E.lanza({ de: [x, y], a: [p.l + 4, p.t + p.h * .4], color: c, dur: 1000, t0: now - 1000 * f, curva: .28, ancho: 3, cola: .45, salida: false }));
    const dibuja = () => { E.monta(); E.paso(now); }; dibuja(); setTimeout(dibuja, 400); setTimeout(dibuja, 1200);
    aviso(nd._t.hecho, nd._t.f);
    return;
  }
  MP.vigila($('#mapa'), v => { P.corre(v); if (v === corre) return; corre = v; clearTimeout(tm); clearTimeout(ts);
    if (v) { tm = setTimeout(bucle, frente ? 1200 : 700); ts = setTimeout(sueltas, frente ? 600 : 1500); } });
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { sitio(); mideOrigen(); }, 260); });
  let rz;
}));

/* ---------- scroll: el mapa se tumba hacia atrás, se aleja y se funde ---------- */
if (!quieto) {
  let p = -1, pend = false, midiendo = false;
  const aplica = () => { pend = false; if (midiendo) return;
    const r = sec.getBoundingClientRect(), np = Math.min(1, Math.max(0, -r.top / (r.height * .85)));
    if (np === p) return; p = np;
    const e = p * p * (3 - 2 * p);
    mundo.style.transform = p ? `translate3d(0,${(-r.top * .5).toFixed(1)}px,0) perspective(1300px) rotateX(${(e * 58).toFixed(2)}deg) scale(${(1 - e * .32).toFixed(4)})` : '';
    mundo.style.opacity = (1 - e * .75).toFixed(3);
    pila.style.transform = p ? `translate3d(0,${(-r.top * .25 - e * 40).toFixed(1)}px,0) scale(${(1 - e * .12).toFixed(4)})` : '';
    pila.style.opacity = Math.max(0, 1 - e * 1.8).toFixed(3); capaAv.style.opacity = pila.style.opacity;
    sec.style.setProperty('--funde', e.toFixed(3));
  };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(aplica); } }, { passive: true });
  // los lienzos se miden con getBoundingClientRect: al cambiar el tamaño, se miden sin la transformación
  let rt; addEventListener('resize', () => { midiendo = true; mundo.style.transform = ''; clearTimeout(rt); rt = setTimeout(() => { midiendo = false; p = -1; aplica(); }, 420); });
  aplica();
}
})();

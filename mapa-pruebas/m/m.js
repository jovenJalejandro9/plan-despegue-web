/* Versión M · «Rutas que encienden España».
   Las estelas corren rasantes sobre los puntos: a su paso se levantan en una ola (golpe + ondas pequeñas)
   y se quedan encendidos en su color, un camino de luz que se apaga despacio. En el destino de cada ruta
   cae una pieza desde arriba y, al tocar el mapa, impacto: anillo, onda y golpe.
   Intro de marca: un cometa con el degradado (agua→azul→rosa→amarillo) recorre la costa y la dibuja;
   los puntos brotan a su paso en el color del degradado. */
(() => {
const { $, quieto } = MP;
const PIEZAS = ['marca:flor', 'movil:flor', 'atril:flor-resena', 'post:flor', 'ficha:flor', 'atril:flor-navidad', 'tarjeta:flor',
  'atril:cuba-carta', 'movil:dulce', 'atril:argania-whatsapp', 'ficha:cuba', 'atril:sabuesos-cita', 'movil:sabuesos',
  'atril:dulce-encargo', 'ficha:argania', 'movil:optica', 'post:flor', 'movil:vet', 'ficha:sabuesos'];
/* avisos pequeños entre piezas, en el punto de llegada de una ruta */
const SUELTOS = [
  [['Nueva reseña ★★★★★', '«Rápidos y muy amables»', 'estrella'], 'google'],
  [['Nuevo post en Instagram', 'Con tu marca, listo para publicar', 'foto'], 'redes'],
  [['Pedido por WhatsApp', '«Dos hogazas para mañana»', 'mensaje'], 'web'],
  [['Llamada desde Google', 'Hace un momento', 'telefono'], 'google'],
  [['Han abierto tu carta', 'Mesa 4, hace un momento', 'qr'], 'local'],
  [['Cita reservada', 'Martes, 10:30', 'calendario'], 'web'],
  [['Te han encontrado', 'Buscaban «cerca de mí»', 'lupa'], 'google'],
  [['Tu web, publicada', 'Lista en el móvil y en el ordenador', 'check'], 'web'],
  [['Han escaneado tu QR', 'Cartel del escaparate', 'qr'], 'local'],
  [['Te han escrito por Instagram', '«¿Hacéis envíos a casa?»', 'mensaje'], 'redes']
];
const COL = { web: '#3A5BFF', google: '#31D2BE', redes: '#FFC21A', local: '#FF2E88', marca: '#FF2E88' };
const eio = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const eo = t => 1 - (1 - t) ** 3;
const choca = (a, b, m = 0) => a.l < b.r + m && a.r > b.l - m && a.t < b.b + m && a.b > b.t - m;
const rgbS = (c, a) => `rgba(${Math.round(c[0] * 255)},${Math.round(c[1] * 255)},${Math.round(c[2] * 255)},${a})`;
const hexA = (h, a) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`; };

MP.despues(() => MP.geo().then(G => {
  const escena = $('.m-escena'), capa = $('.m-capa'), capaAv = $('.m-avisos'), fx = $('.m-fx'), X = fx.getContext('2d');
  const txt = $('.mp-txt'), baja = $('.r4-baja');
  const rel = el => { const e = escena.getBoundingClientRect(), r = el.getBoundingClientRect(); return { l: r.left - e.left, t: r.top - e.top, r: r.right - e.left, b: r.bottom - e.top }; };

  /* la costa: el anillo grande de la península, empezando por Galicia (esquina noroeste) */
  const anillos = G.esp.map(r => ({ p: r.p, can: r.can }));
  const prin = anillos.reduce((a, b) => b.p.length > a.p.length ? b : a);
  let k0 = 0; prin.p.forEach(([x, y], i) => { if (x + y < prin.p[k0][0] + prin.p[k0][1]) k0 = i; });
  const costa = prin.p.slice(k0).concat(prin.p.slice(0, k0 + 1));
  const lc = [0]; for (let i = 1; i < costa.length; i++) lc.push(lc[i - 1] + Math.hypot(costa[i][0] - costa[i - 1][0], costa[i][1] - costa[i - 1][1]));
  const LT = lc[lc.length - 1]; const uc = lc.map(v => v / LT);
  const cercaCosta = (x, y) => { let b = 0, bd = Infinity; for (let i = 0; i < costa.length; i += 2) { const d = (costa[i][0] - x) ** 2 + (costa[i][1] - y) ** 2; if (d < bd) { bd = d; b = i; } } return [uc[b], Math.sqrt(bd)]; };
  // islas: se dibujan cuando el cometa pasa cerca (Baleares) o al final (Canarias)
  const islas = anillos.filter(a => a !== prin).map(a => { const cx = a.p.reduce((s, p) => s + p[0], 0) / a.p.length, cy = a.p.reduce((s, p) => s + p[1], 0) / a.p.length;
    return { ...a, u: a.can ? .9 + Math.random() * .06 : Math.min(.94, cercaCosta(cx, cy)[0] + .02) }; });
  const TC = 1250, ENT = 1400;   // el cometa da la vuelta en 1,25 s; los puntos terminan de brotar antes de 1,5 s
  const uPunto = (gx, gy, can) => can ? [.92 + Math.random() * .05, 10] : cercaCosta(gx, gy);

  /* dónde va España: a la derecha del titular en escritorio, ocupando el hueco en móvil */
  const PB = [54, 6, 750, 552], CB = [16, 587];
  const coloca = (W, H) => {
    const m = W < 900; let izq = 0;
    if (!m) { const t = rel(txt); izq = Math.max(0, t.r + 8); }
    const disp = W - izq - (m ? 0 : 28);
    const Hu = m ? H - 58 : H;   // en móvil, el indicador de bajar va debajo de España
    const s = m ? Math.min(W * .94 / 700, Hu * .92 / 560) : Math.min(H * .86 / 560, disp / 704);
    const cx = m ? W * .5 : izq + disp * .5, cy = m ? Hu * .5 + 4 : H * .49;
    const ox = cx - 402 * s, oy = cy - 283 * s, kc = s * .5;
    return { paso: +((m ? 5.6 : 7.2) / s).toFixed(2), radio: m ? 1.65 : 2.2, alto: m ? 10 : 15, s, ox, oy,
      f: (x, y, c) => c ? [ox + (34 + (x - CB[0]) * .5) * s, oy + (498 + (y - CB[1]) * .5) * s, .92] : [ox + x * s, oy + y * s, 1] };
  };

  let E, L = null, T = 0, cola = [], intro = null, rutas = [], golpes = [], vivo = null, pieza = null, sigP = 0, sigS = 0, ultimo = null;
  const en = (ms, fn) => cola.push({ at: T + ms, fn });
  const opts = { canvas: $('.m-puntos'), geo: G, coloca, quieto, entrada: ENT, base: '#C6CFDD', tinte: .2, halo: .55, olvido: 8000, introAlto: 1.1,
    oleaje: { A: .12, l: 70, v: .0008 }, ambiente: { cada: 3400, R: 190, A: .5, deja: 0 },
    retraso: (gx, gy, sx, sy, can) => { const [u, d] = uPunto(gx, gy, can); return Math.min(1.45, (u * TC * .96 + Math.min(d, 220) * 1.1) / ENT); },
    colorIntro: (gx, gy, sx, sy) => { const can = gy > 570; return OLAS.grad(uPunto(gx, gy, can)[0]); },
    cada: (now, dt) => paso(now, dt), alCambiar: () => cambia() };
  const P = OLAS.crea(opts);
  if (!P) return;
  E = ESTELAS.crea({ canvas: $('.m-estelas') });

  function montaFx() { const r = fx.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); fx.width = Math.round(r.width * dpr); fx.height = Math.round(r.height * dpr); X.setTransform(dpr, 0, 0, dpr, 0, 0); }
  montaFx();

  /* ===== zona libre: dentro de la escena, lejos del titular y del indicador de bajar ===== */
  function prohibidas() {
    const W = escena.clientWidth, H = escena.clientHeight, out = [];
    const t = rel(txt); if (t.b > 0 && t.t < H && t.r > 0) out.push({ l: t.l - 20, t: t.t - 20, r: t.r + 24, b: t.b + 20 });
    if (baja) { const b = rel(baja); out.push({ l: b.l - 10, t: b.t - 10, r: b.r + 10, b: b.b + 10 }); }
    return out;
  }
  const dentro = (r, W, H, m = 10) => r.l >= m && r.t >= m && r.r <= W - m && r.b <= H - m;

  /* ===== avisos: uno a la vez ===== */
  function aviso(datos, f, cerca, dura, evitaPz) {
    if (vivo) { const v = vivo; v.classList.add('va'); v.classList.remove('ve'); setTimeout(() => v.remove(), 320); vivo = null; }
    const el = document.createElement('div'); el.className = 'av m-av'; el.innerHTML = ESC.avisoHTML(datos, f); capaAv.appendChild(el);
    const W = escena.clientWidth, H = escena.clientHeight, aw = el.offsetWidth, ah = el.offsetHeight;
    const ev = prohibidas(); if (evitaPz) ev.push(evitaPz);
    const C = cerca.rect ? (p => { const cx = (p.l + p.r) / 2; return [
      [p.r - 26, p.t + (p.b - p.t) * .14, '0%', '50%'], [p.l - aw + 26, p.t + (p.b - p.t) * .14, '100%', '50%'],
      [cx - aw / 2, p.t - ah + 14, '50%', '100%'], [p.r - 26, p.b - ah - 30, '0%', '50%'], [p.l - aw + 26, p.b - ah - 30, '100%', '50%'], [cx - aw / 2, p.b + 4, '50%', '0%']]; })(cerca.rect)
      : [[cerca.x - aw / 2, cerca.y - ah - 22, '50%', '100%'], [cerca.x - aw / 2, cerca.y + 22, '50%', '0%'], [cerca.x + 22, cerca.y - ah / 2, '0%', '50%'], [cerca.x - aw - 22, cerca.y - ah / 2, '100%', '50%'],
        [cerca.x - aw * .15, cerca.y - ah - 22, '15%', '100%'], [cerca.x - aw * .85, cerca.y - ah - 22, '85%', '100%']];
    let mejor = null, malo = Infinity;
    for (const [x0, y0, ox, oy] of C) {
      const x = Math.max(10, Math.min(W - aw - 10, x0)), y = Math.max(10, Math.min(H - ah - 10, y0)), r = { l: x, t: y, r: x + aw, b: y + ah };
      let coste = Math.abs(x - x0) + Math.abs(y - y0); for (const e of ev) if (choca(r, e, 6)) coste += 5000;
      if (coste < malo) { malo = coste; mejor = [x, y, ox, oy]; } if (!coste) break;
    }
    el.style.left = mejor[0] + 'px'; el.style.top = mejor[1] + 'px'; el.style.setProperty('--ox', mejor[2]); el.style.setProperty('--oy', mejor[3]);
    vivo = el;
    if (quieto) { el.classList.add('ve'); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('ve')));
    en(dura, () => { if (vivo === el) { el.classList.add('va'); el.classList.remove('ve'); setTimeout(() => el.remove(), 320); vivo = null; } });
  }

  /* ===== la pieza: se mide antes de elegir dónde aterriza ===== */
  function nuevaPieza(spec) {
    const slot = document.createElement('div'); slot.className = 'pz-slot m-slot'; capa.insertBefore(slot, capaAv);
    const par = document.createElement('div'); par.className = 'pz-par'; slot.appendChild(par);
    const nodo = ESC.pieza(spec, sigP); nodo.dataset.entra = 'cae'; par.appendChild(nodo);
    const W = escena.clientWidth, H = escena.clientHeight, m = W < 900;
    const w0 = nodo.offsetWidth, h0 = nodo.offsetHeight;
    const maxH = m ? H * .44 : Math.min(H * .5, 360), maxW = m ? W * .46 : 330;
    const k = Math.min(1, maxH / h0, maxW / w0); slot.style.setProperty('--k', k.toFixed(3));
    return { slot, nodo, w: w0 * k, h: h0 * k, spec };
  }
  function rectEn(pz, x, y) { return { l: x - pz.w / 2, r: x + pz.w / 2, t: y - pz.h, b: y + 12 }; }
  function aterrizaje(pz, de, fijo) {
    const W = escena.clientWidth, H = escena.clientHeight, ev = prohibidas();
    const arriba = W < 900 ? 46 : 12;   // en móvil deja sitio al aviso encima de la pieza
    const vale = (x, y) => { const r = rectEn(pz, x, y); return dentro(r, W, H, 12) && r.t >= arriba && !ev.some(e => choca(r, e)); };
    if (fijo) { // versión quieta: el punto que mejor cumple, cerca de un objetivo fijo
      let b = null, bd = Infinity; for (let i = 0; i < P.N; i++) { const [x, y] = P.punto(i); if (!vale(x, y)) continue; const d = Math.hypot(x - fijo[0], y - fijo[1]); if (d < bd) { bd = d; b = [x, y]; } } return b;
    }
    let mejor = null, bs = -Infinity;
    for (let k = 0; k < 70; k++) {
      const [x, y] = P.puntoAlAzar(vale); if (!vale(x, y)) continue;
      const lejos = de ? Math.hypot(x - de[0], y - de[1]) : 300;
      const sc = Math.min(lejos, L.s * 420) + Math.random() * 60 - (ultimo && Math.hypot(x - ultimo[0], y - ultimo[1]) < 90 ? 400 : 0);
      if (sc > bs) { bs = sc; mejor = [x, y]; }
    }
    return mejor;
  }

  /* ===== rutas rasantes: el cometa + la ola que lo sigue + el camino encendido ===== */
  function ruta(de, a, color, { dur, alLlegar, ancho, R } = {}) {
    const d = Math.hypot(a[0] - de[0], a[1] - de[1]), m = escena.clientWidth < 900;
    dur = dur || Math.max(1200, Math.min(2300, d / (m ? .2 : .34)));
    const sube = Math.random() < .5 ? 1 : -1, curva = .14 + Math.random() * .08, t0 = performance.now();
    E.lanza({ de, a, color, dur, curva, sube, ancho: ancho || (m ? 2.4 : 3.2), cola: .32, t0, R: R || 30, alLlegar });
    // el mismo arco que dibuja ESTELAS, para seguir la cabeza
    const dx = a[0] - de[0], dy = a[1] - de[1]; let nx = -dy / (d || 1), ny = dx / (d || 1); if (ny * sube > 0) { nx = -nx; ny = -ny; }
    rutas.push({ x0: de[0], y0: de[1], x1: a[0], y1: a[1], cx: (de[0] + a[0]) / 2 + nx * d * curva, cy: (de[1] + a[1]) / 2 + ny * d * curva, t0, dur, color, ug: null, uo: null, m });
    return dur;
  }
  function sigueRutas(now) {
    for (let k = rutas.length - 1; k >= 0; k--) {
      const r = rutas[k], p = (now - r.t0) / r.dur; if (p < 0) continue; if (p > 1) { rutas.splice(k, 1); continue; }
      const t = eio(p), u = 1 - t, hx = u * u * r.x0 + 2 * u * t * r.cx + t * t * r.x1, hy = u * u * r.y0 + 2 * u * t * r.cy + t * t * r.y1;
      if (!r.ug || Math.hypot(hx - r.ug[0], hy - r.ug[1]) > (r.m ? 6 : 8)) { r.ug = [hx, hy]; P.golpe(hx, hy, r.m ? .26 : .3, r.m ? 16 : 22); }
      if (!r.uo || Math.hypot(hx - r.uo[0], hy - r.uo[1]) > (r.m ? 10 : 13)) { r.uo = [hx, hy]; P.onda(hx, hy, r.color, { R: r.m ? 16 : 22, A: .5, vel: .06, ancho: r.m ? 5 : 7, deja: 1 }); }
    }
  }

  /* impacto fuerte al tocar el mapa: anillos propios (en el lienzo de efectos), onda y golpe */
  function impacto(x, y, color, f = 1) {
    const m = escena.clientWidth < 900;
    P.golpe(x, y, 1.1 * f, (m ? 46 : 70) * f); P.onda(x, y, color, { R: (m ? 200 : 320) * f, A: 1.05 * f, vel: .34, deja: .08, ancho: m ? 12 : 18 });
    golpes.push({ x, y, c: color, t: performance.now(), R: (m ? 70 : 110) * f }, { x, y, c: color, t: performance.now() + 140, R: (m ? 44 : 66) * f });
  }

  /* ===== el guion ===== */
  function ciclo(de) {
    const spec = PIEZAS[sigP++ % PIEZAS.length], pz = nuevaPieza(spec), t = pz.nodo._t, color = COL[t.f] || '#3A5BFF';
    const a = aterrizaje(pz, de); if (!a) { pz.slot.remove(); en(1500, () => ciclo(de)); return; }
    pz.slot.style.left = a[0] + 'px'; pz.slot.style.top = a[1] + 'px'; pz.x = a[0]; pz.y = a[1];
    // la anterior despega a la vez que sale la estela desde su base
    if (pieza) { const v = pieza; v.nodo.classList.add('m-despega'); v.nodo.classList.remove('ve'); setTimeout(() => v.slot.remove(), 700); }
    pieza = pz; ultimo = a;
    const D = ruta(de, a, color, { R: 26 });
    const CAE = 345;  // la pieza toca el mapa al 30 % de su caída (m.css)
    en(Math.max(0, D - CAE), () => { pz.nodo.classList.add('ve'); });
    en(D, () => { impacto(a[0], a[1], color, 1); });
    en(D + 760, () => P.golpe(a[0], a[1], .5, 60));   // segundo bote, más pequeño
    en(D + 620, () => aviso(t.hecho, t.f, { rect: rectEn(pz, a[0], a[1]) }, 2500));
    // entre piezas: una venta que sale del negocio (solo camino) y otra que llega a algún sitio con su aviso
    en(D + 1500, () => { const b = otroPunto(a, pz); if (b) ruta(a, b, OLAS_COL(), { R: 22 }); });
    en(D + 2150, () => {
      const vida = t.vida && t.vida.length && sigS % 2 === 0 ? [t.vida[0].slice(0, 3), t.vida[0][3]] : SUELTOS[sigS % SUELTOS.length]; sigS++;
      let b = otroPunto(null, pz, true), cerca = null;
      if (!b) { b = [a[0], a[1]]; cerca = { rect: rectEn(pz, a[0], a[1]) }; }   // no cabe fuera: la venta llega al propio negocio
      const o = otroPunto(b, pz); if (!o) return;
      const c = COL[vida[1]];
      const d2 = ruta(o, b, c, { R: 34 });
      en(d2, () => { P.onda(b[0], b[1], c, { R: 150, A: .8, vel: .26, deja: .05 }); P.golpe(b[0], b[1], .55, 30); aviso(vida[0], vida[1], cerca || { x: b[0], y: b[1] }, 2300, cerca ? null : rectEn(pz, a[0], a[1])); });
    });
    en(D + 5700, () => ciclo(a));
  }
  let ic = 0; const OLAS_COL = () => ['#31D2BE', '#3A5BFF', '#FFC21A', '#FF2E88'][ic++ % 4];
  let avT = null;
  const tamAviso = () => { if (avT) return avT; const el = document.createElement('div'); el.className = 'av m-av'; el.innerHTML = ESC.avisoHTML(['Te han escrito por Instagram', 'Lista en el móvil y en el ordenador', 'check'], 'web'); capaAv.appendChild(el); avT = [el.offsetWidth, el.offsetHeight]; el.remove(); return avT; };
  /* ¿cabe un aviso junto a este punto sin tapar la pieza ni el titular? */
  function avisoLibre(x, y, ev, W, H) { const [aw, ah] = tamAviso();
    return [[x - aw / 2, y - ah - 22], [x - aw / 2, y + 22], [x + 22, y - ah / 2], [x - aw - 22, y - ah / 2]].some(([l, t]) => { const r = { l, t, r: l + aw, b: t + ah }; return dentro(r, W, H, 10) && !ev.some(e => choca(r, e, 6)); }); }
  function otroPunto(de, pz, conAviso) {
    const W = escena.clientWidth, H = escena.clientHeight, ev = prohibidas(), zona = pz ? rectEn(pz, pz.x, pz.y) : null, ev2 = zona ? ev.concat([zona]) : ev;
    const vale = (x, y) => !ev.some(e => x > e.l - 30 && x < e.r + 30 && y > e.t - 30 && y < e.b + 30) && !(zona && x > zona.l - 20 && x < zona.r + 20 && y > zona.t - 20 && y < zona.b + 20) && (!conAviso || avisoLibre(x, y, ev2, W, H));
    let mejor = null, bs = -1;
    for (let k = 0; k < 30; k++) { const [x, y] = P.puntoAlAzar(vale); if (!vale(x, y)) continue; const d = de ? Math.hypot(x - de[0], y - de[1]) : Math.random() * 100; const sc = Math.min(d, W * .3) + Math.random() * 40; if (sc > bs) { bs = sc; mejor = [x, y]; } }
    return mejor;
  }

  /* ===== intro: el cometa de marca dibuja la costa ===== */
  function pintaIntro(now) {
    if (!intro) return;
    const tt = now - intro.t0, pr = Math.min(1, tt / TC), sal = tt > TC ? Math.min(1, (tt - TC) / 900) : 0;
    if (sal >= 1) { intro = null; return; }
    const m = escena.clientWidth < 900, lw = m ? 1.8 : 2.4, al = (1 - eo(sal)) * .9;
    X.lineCap = 'round'; X.lineJoin = 'round';
    let i = 0; let [px, py] = L.f(costa[0][0], costa[0][1], 0);
    for (; i < costa.length && uc[i] <= pr; i++) {
      const [qx, qy] = L.f(costa[i][0], costa[i][1], 0);
      if (i) { const c = OLAS.grad(uc[i]); X.strokeStyle = rgbS(c, al * (.35 + .65 * Math.min(1, 1 - (pr - uc[i]) * 2.2 + sal))); X.lineWidth = lw; X.beginPath(); X.moveTo(px, py); X.lineTo(qx, qy); X.stroke(); }
      px = qx; py = qy;
    }
    for (const is of islas) {
      const q = Math.min(1, Math.max(0, (pr - is.u) / .08)); if (!q) continue; const c = OLAS.grad(is.u), n = Math.ceil(is.p.length * q);
      X.strokeStyle = rgbS(c, al * .9); X.lineWidth = lw * .8; X.beginPath();
      for (let j = 0; j <= n && j <= is.p.length; j++) { const [x, y] = L.f(...is.p[j % is.p.length], is.can); j ? X.lineTo(x, y) : X.moveTo(x, y); } X.stroke();
    }
    if (pr < 1) { // la cabeza del cometa
      const c = OLAS.grad(pr), R = m ? 16 : 24, g = X.createRadialGradient(px, py, 0, px, py, R);
      g.addColorStop(0, rgbS(c, .7)); g.addColorStop(1, rgbS(c, 0)); X.fillStyle = g; X.beginPath(); X.arc(px, py, R, 0, 7); X.fill();
      X.fillStyle = '#fff'; X.beginPath(); X.arc(px, py, lw * 1.5, 0, 7); X.fill(); X.strokeStyle = rgbS(c, 1); X.lineWidth = 1.6; X.stroke();
    }
  }
  function pintaGolpes(now) {
    for (let k = golpes.length - 1; k >= 0; k--) {
      const g = golpes[k], p = (now - g.t) / 900; if (p < 0) continue; if (p >= 1) { golpes.splice(k, 1); continue; }
      X.strokeStyle = hexA(g.c, (.85 * (1 - p) ** 1.5).toFixed(3)); X.lineWidth = 3.4 * (1 - p) + .6;
      X.beginPath(); X.ellipse(g.x, g.y, g.R * eo(p), g.R * eo(p) * .62, 0, 0, 7); X.stroke();
    }
  }

  let arrancado = false;
  function paso(now, dt) {
    L = P.L; T += dt || 0;
    if (!arrancado) { arrancado = true; intro = { t0: now }; en(TC + 60, () => { const [x, y] = L.f(costa[0][0], costa[0][1], 0); ciclo([x, y]); }); }
    for (let k = 0; k < cola.length; k++) if (cola[k].at <= T) { const f = cola[k].fn; cola.splice(k--, 1); f(); }
    sigueRutas(now); E.paso(now);
    X.setTransform(Math.min(2, devicePixelRatio || 1), 0, 0, Math.min(2, devicePixelRatio || 1), 0, 0); X.clearRect(0, 0, fx.width, fx.height);
    pintaIntro(now); pintaGolpes(now);
  }
  /* al cambiar de tamaño: fuera lo que está colocado en píxeles; el guion sigue */
  function cambia() {
    const v = L; montaFx(); L = P.L;
    if (quieto) return pintaQuieto();
    // durante la intro, o si España no se ha movido, el guion sigue tal cual
    if (!arrancado || intro || (v && Math.abs(v.ox - L.ox) < 3 && Math.abs(v.oy - L.oy) < 3 && Math.abs(v.s - L.s) < .004)) return;
    cola = []; golpes = []; rutas = []; E.vacia(); if (vivo) { vivo.remove(); vivo = null; }
    if (pieza) { pieza.slot.remove(); pieza = null; }
    const [x, y] = P.puntoAlAzar(); en(400, () => ciclo([x, y]));
  }

  /* ===== versión quieta: una pieza posada, su ola congelada, tres caminos encendidos y un aviso ===== */
  function pintaQuieto() {
    capa.querySelectorAll('.m-slot').forEach(s => s.remove()); capaAv.innerHTML = ''; vivo = null;
    X.setTransform(Math.min(2, devicePixelRatio || 1), 0, 0, Math.min(2, devicePixelRatio || 1), 0, 0); X.clearRect(0, 0, fx.width, fx.height);
    const W = escena.clientWidth, H = escena.clientHeight;
    const pz = nuevaPieza('marca:flor'); const tgt = [L.ox + 470 * L.s, L.oy + 470 * L.s];
    const a = aterrizaje(pz, null, tgt); if (!a) return;
    pz.slot.style.left = a[0] + 'px'; pz.slot.style.top = a[1] + 'px'; pz.nodo.classList.add('ve');
    const q = (x, y) => [L.ox + x * L.s, L.oy + y * L.s];
    const cam = [[q(130, 100), q(330, 250), '#31D2BE'], [q(640, 150), q(470, 210), '#3A5BFF'], [q(260, 440), q(600, 380), '#FFC21A']];
    const qa = [{ x: a[0], y: a[1], r: 70 * Math.min(1, L.s), A: 1.2, color: '#FF2E88', ancho: 18 }];
    opts.quietas = qa;
    P.monta();
    const rad = L.radio * 1.25;
    for (const [de, b, c] of cam) {
      const dx = b[0] - de[0], dy = b[1] - de[1], d = Math.hypot(dx, dy), cx = (de[0] + b[0]) / 2 + dy / d * d * .14, cy = (de[1] + b[1]) / 2 - dx / d * d * .14;
      const S = []; for (let j = 0; j <= 90; j++) { const t = j / 90; S.push([(1 - t) ** 2 * de[0] + 2 * (1 - t) * t * cx + t * t * b[0], (1 - t) ** 2 * de[1] + 2 * (1 - t) * t * cy + t * t * b[1], t]); }
      for (let i = 0; i < P.N; i++) { const [x, y] = P.punto(i); let bd = 1e9, bt = 0; for (const q of S) { const e = (q[0] - x) ** 2 + (q[1] - y) ** 2; if (e < bd) { bd = e; bt = q[2]; } }
        const dd = Math.sqrt(bd), lim = W < 900 ? 7 : 10; if (dd > lim) continue;
        X.fillStyle = hexA(c, ((.25 + .7 * bt) * (1 - dd / lim * .6)).toFixed(3)); X.beginPath(); X.arc(x, y, rad, 0, 7); X.fill(); }
      const [hx, hy] = S[S.length - 1]; const g = X.createRadialGradient(hx, hy, 0, hx, hy, 18); g.addColorStop(0, hexA(c, .5)); g.addColorStop(1, hexA(c, 0)); X.fillStyle = g; X.beginPath(); X.arc(hx, hy, 18, 0, 7); X.fill();
      X.fillStyle = '#fff'; X.beginPath(); X.arc(hx, hy, 3.4, 0, 7); X.fill(); X.strokeStyle = c; X.lineWidth = 1.6; X.stroke();
    }
    aviso(pz.nodo._t.hecho, pz.nodo._t.f, { rect: rectEn(pz, a[0], a[1]) }, 0);
  }

  P.monta(); L = P.L;
  if (quieto) { pintaQuieto(); return; }
  MP.vigila($('#mapa'), v => { P.corre(v); escena.classList.toggle('pz-fuera', !v); });
}));
})();

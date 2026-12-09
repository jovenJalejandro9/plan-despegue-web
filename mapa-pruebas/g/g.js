/* Opción G · Te encuentran (de C, la red).
   De noche, solo el hero. España como red de puntos. En bucle, uno a la vez:
   1) en un punto al azar alguien busca algo (un buscador nuestro), 2) un arco de luz viaja hasta otro punto,
   3) aterriza (punto sólido + anillo que crece), 4) allí surge el negocio con su pieza y su aviso.
   Cada conexión deja rastro: la red se va encendiendo. Ningún punto señala una zona real: origen y destino al azar. */
(() => {
const { $, quieto } = MP;
const escena = $('.g-escena'), cv = $('.g-lienzo'), ctx = cv.getContext('2d'), capa = $('.g-capa'), etCan = $('.g-can'), texto = $('.mp-txt');
const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

/* Lo que se busca y lo que pasa al encontrarlo: [búsqueda, pieza, aviso [título, detalle, icono], frente] */
const GUION = [
  ['floristería cerca de mí', 'ficha:flor', ['Te han encontrado', 'Buscaban «floristería cerca de mí»', 'lupa'], 'google'],
  ['tarta de cumpleaños para el sábado', 'movil:dulce', ['Pedido desde tu web', 'Tarta para el sábado, a las 12:00', 'bolsa'], 'web'],
  ['ramos de novia', 'post:flor', ['Te han escrito por Instagram', '«¿Hacéis ramos de novia?»', 'mensaje'], 'redes'],
  ['peluquería canina abierta hoy', 'ficha:sabuesos', ['Llamada desde Google', 'Hace un momento', 'telefono'], 'google'],
  ['pan de masa madre', 'tarjeta:argania', ['Han escaneado tu tarjeta', 'Abren tu web desde el QR', 'qr'], 'local'],
  ['graduarme la vista', 'movil:optica', ['Cita pedida desde la web', 'Martes, 10:30', 'calendario'], 'web'],
  ['vinoteca con catas', 'atril:cuba', ['Nueva reseña ★★★★★', 'Desde el atril del mostrador', 'estrella'], 'local'],
  ['floristería bonita', 'marca:flor', ['Te reconocen a la primera', 'Tu marca, en todo lo que haces', 'pincel'], 'marca']
];
const COLF = { web: '#5B78FF', google: '#31D2BE', redes: '#FFC21A', local: '#FF4F9C', marca: '#A77BFF' };
const ICL = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="M15.2 15.2l5 5"/></svg>';

let franja = 0, recCan = null, G, W = 0, H = 0, dpr = 1, m = false, s = 1, ox = 0, oy = 0, kc = 1, cx0 = 0, cy0 = 0;
let NX, NY, NC, NCAN, brillo, suelo, NB, base, rastros = [], arco = null, anillos = [], raf = 0, ultimo = 0, reloj = 0, corre = false, esperas = [];
const STOPS = [[0, [49, 210, 190]], [.42, [58, 91, 255]], [.76, [255, 46, 136]], [1, [255, 194, 26]]];
const grad = t => { t = Math.max(0, Math.min(1, t)); let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
  const [t0, a] = STOPS[i], [t1, b] = STOPS[i + 1], k = (t - t0) / (t1 - t0); return a.map((v, j) => v + (b[j] - v) * k); };

// Península + Baleares: x 54..750, y 6..552 · Canarias: x 16..351, y 587..706 (unidades del mapa)
const PB = [54, 6, 750, 552], CB = [16, 587, 351, 706];
const esCan = (x, y) => y > CB[1] - 6 && x < CB[2] + 6;
const proy = (x, y) => esCan(x, y) ? [cx0 + (x - CB[0]) * kc, cy0 + (y - CB[1]) * kc] : [ox + x * s, oy + y * s];

function monta() {
  const r = cv.getBoundingClientRect(); if (!r.width) return false;
  dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; m = W < 900;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  s = m ? (W * .97) / (PB[2] - PB[0]) : Math.min((H * .97) / (PB[3] - PB[1]), (W * .7) / (PB[2] - PB[0]));
  const cx = m ? W * .5 : W * .63, cy = m ? 14 + (PB[3] - PB[1]) / 2 * s : H * .5;
  ox = cx - (PB[0] + PB[2]) / 2 * s; oy = cy - (PB[1] + PB[3]) / 2 * s;
  kc = s * (m ? .62 : .56);
  const cw = (CB[2] - CB[0]) * kc, ch = (CB[3] - CB[1]) * kc;
  cx0 = m ? 22 : W - cw - 110; cy0 = m ? oy + PB[3] * s + 30 : H - ch - 34;
  franja = m ? cy0 + ch + 18 : 0; // en móvil, la pieza surge en la franja de debajo de la red
  etCan.style.left = cx0 + 'px'; etCan.style.top = cy0 + 'px';
  recCan = { l: cx0 - 20, t: cy0 - 34, r: cx0 + cw + 20, b: cy0 + ch + 20 }; // recuadro + etiqueta
  const P = G.malla.p, n = P.length;
  NX = new Float32Array(n); NY = new Float32Array(n); NC = []; NCAN = new Uint8Array(n);
  if (!brillo) { brillo = new Float32Array(n); suelo = new Float32Array(n); }
  P.forEach(([x, y], i) => { const [sx, sy] = proy(x, y); NX[i] = sx; NY[i] = sy; NCAN[i] = esCan(x, y) ? 1 : 0; NC[i] = grad((x - PB[0]) / (PB[2] - PB[0]) * .92 + .04 + (y / 700) * -.08); });
  // capa fija: puntos finos de tierra + la red apagada + la costa, apenas
  base = document.createElement('canvas'); base.width = cv.width; base.height = cv.height;
  const b = base.getContext('2d'); b.setTransform(dpr, 0, 0, dpr, 0, 0);
  const paso = (m ? 5.6 : 7.4);
  const probe = document.createElement('canvas').getContext('2d');
  b.fillStyle = 'rgba(160,178,222,.28)';
  for (const ring of G.esp) {
    const can = ring.can, k = can ? kc : s;
    const path = new Path2D(); ring.p.forEach(([x, y], i) => { const [sx, sy] = proy(x, y); i ? path.lineTo(sx, sy) : path.moveTo(sx, sy); }); path.closePath();
    const xs = ring.p.map(p => proy(...p)[0]), ys = ring.p.map(p => proy(...p)[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const st = can ? paso * .85 : paso;
    for (let j = Math.floor(y0 / (st * .866)); j * st * .866 <= y1; j++) { const y = j * st * .866, off = (j & 1) * st / 2;
      for (let x = Math.floor(x0 / st) * st + off; x <= x1; x += st) if (probe.isPointInPath(path, x, y)) { b.beginPath(); b.arc(x, y, m ? 1 : 1.15, 0, 6.283); b.fill(); } }
  }
  b.lineWidth = .8; b.strokeStyle = 'rgba(160,182,235,.25)'; b.beginPath();
  for (const [p, q] of G.malla.e) { b.moveTo(NX[p], NY[p]); b.lineTo(NX[q], NY[q]); } b.stroke();
  b.fillStyle = 'rgba(215,225,246,.62)';
  for (let i = 0; i < n; i++) { b.beginPath(); b.arc(NX[i], NY[i], m ? 1.2 : 1.5, 0, 6.283); b.fill(); }
  // recuadro de Canarias: cuatro esquinas
  const L = 14, cw2 = cw + 14, ch2 = ch + 14, X0 = cx0 - 7, Y0 = cy0 - 7;
  b.strokeStyle = 'rgba(190,204,232,.32)'; b.lineWidth = 1.2; b.beginPath();
  for (const [x, y, sx, sy] of [[X0, Y0, 1, 1], [X0 + cw2, Y0, -1, 1], [X0, Y0 + ch2, 1, -1], [X0 + cw2, Y0 + ch2, -1, -1]]) { b.moveTo(x + sx * L, y); b.lineTo(x, y); b.lineTo(x, y + sy * L); }
  b.stroke();
  return true;
}

/* ---------- Dibujo ---------- */
const bez = (a, c, b, u) => { const v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; };
function trazo(A, C, B, u0, u1, col, ancho, alfa, degrade) {
  const N = 40; let prev = bez(A, C, B, u0);
  for (let k = 1; k <= N; k++) {
    const u = u0 + (u1 - u0) * k / N, p = bez(A, C, B, u), f = degrade ? k / N : 1;
    ctx.strokeStyle = rgba(col, alfa * (degrade ? f * f : 1)); ctx.lineWidth = ancho * (degrade ? .35 + .65 * f : 1);
    ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(p[0], p[1]); ctx.stroke(); prev = p;
  }
}
function dibuja() {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height); ctx.drawImage(base, 0, 0);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.lineCap = 'round';
  // la red encendida
  ctx.lineWidth = 1.2;
  for (const [p, q] of G.malla.e) { const k = Math.max(brillo[p], brillo[q]); if (k < .05) continue; const c = NC[brillo[p] > brillo[q] ? p : q];
    ctx.strokeStyle = rgba(c, Math.min(.85, k * .8)); ctx.beginPath(); ctx.moveTo(NX[p], NY[p]); ctx.lineTo(NX[q], NY[q]); ctx.stroke(); }
  for (let i = 0; i < NX.length; i++) { const k = brillo[i]; if (k < .05) continue;
    if (k > .5) { ctx.fillStyle = rgba(NC[i], (k - .5) * .22); ctx.beginPath(); ctx.arc(NX[i], NY[i], 6 * k, 0, 6.283); ctx.fill(); }
    ctx.fillStyle = rgba(NC[i], .5 + k * .5); ctx.beginPath(); ctx.arc(NX[i], NY[i], 1.5 + k * 1.1, 0, 6.283); ctx.fill(); }
  // rastros de las conexiones anteriores
  for (const r of rastros) { const a = r.a * Math.max(0, 1 - (reloj - r.t) / 120000); if (a > .01) trazo(r.A, r.C, r.B, 0, 1, r.col, 1, a, false); }
  // el arco en curso: estela que se disuelve y cabeza brillante
  if (arco) {
    const k = (reloj - arco.t) / arco.dur, cab = Math.min(1, Math.max(0, k)), e = cab * cab * (3 - 2 * cab);
    const cola = Math.max(0, Math.min(1, (k - .35) / .9)), c0 = cola * cola * (3 - 2 * cola);
    if (c0 < 1) {
      ctx.globalCompositeOperation = 'lighter';
      trazo(arco.A, arco.C, arco.B, c0, e, arco.col, 12, .12, true);
      trazo(arco.A, arco.C, arco.B, c0, e, arco.col, 5, .3, true);
      trazo(arco.A, arco.C, arco.B, c0, e, arco.col, 2.4, 1, true);
      trazo(arco.A, arco.C, arco.B, Math.max(c0, e - .08), e, [255, 255, 255], 1.6, .9, true);
      if (k < 1.02) { const h = bez(arco.A, arco.C, arco.B, e); const g = ctx.createRadialGradient(h[0], h[1], 0, h[0], h[1], 16);
        g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(.25, rgba(arco.col, .8)); g.addColorStop(1, rgba(arco.col, 0));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(h[0], h[1], 16, 0, 6.283); ctx.fill(); }
      ctx.globalCompositeOperation = 'source-over';
    }
  }
  // anillos: el que nace en la búsqueda y el que crece al aterrizar
  for (const a of anillos) { const k = (reloj - a.t) / a.dur; if (k < 0 || k > 1) continue; const e = 1 - Math.pow(1 - k, 3);
    ctx.strokeStyle = rgba(a.col, (1 - k) * .9); ctx.lineWidth = 2 * (1 - k) + .6; ctx.beginPath(); ctx.arc(a.x, a.y, 4 + a.R * e, 0, 6.283); ctx.stroke(); }
  for (const a of anillos) if (a.punto && reloj >= a.t) { const k = (reloj - a.t) / a.vive; if (k >= 1) continue; const g = ctx.createRadialGradient(a.x, a.y, 0, a.x, a.y, 22); g.addColorStop(0, `rgba(255,255,255,${(1 - k) * .9})`); g.addColorStop(.3, rgba(a.col, (1 - k) * .6)); g.addColorStop(1, rgba(a.col, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(a.x, a.y, 22, 0, 6.283); ctx.fill(); }
  if (false) for (const a of anillos) if (a.punto && reloj >= a.t) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(a.x, a.y, 4, 0, 6.283); ctx.fill(); ctx.strokeStyle = rgba(a.col, .9); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(a.x, a.y, 6.5, 0, 6.283); ctx.stroke(); }
}

/* ---------- Tiempo que se para con la pausa ---------- */
const espera = ms => quieto ? Promise.resolve() : new Promise(res => esperas.push({ t: reloj + ms, res }));
function paso(now) {
  raf = requestAnimationFrame(paso);
  const dt = Math.min(64, now - (ultimo || now)); ultimo = now; reloj += dt;
  for (let i = esperas.length - 1; i >= 0; i--) if (reloj >= esperas[i].t) { esperas[i].res(); esperas.splice(i, 1); }
  const dec = Math.exp(-dt / 6000);
  for (let i = 0; i < brillo.length; i++) brillo[i] = suelo[i] + (brillo[i] - suelo[i]) * dec;
  anillos = anillos.filter(a => reloj - a.t < (a.punto ? a.vive : a.dur));
  dibuja();
}

/* ---------- Colocar sin tapar el texto ---------- */
const relTexto = () => { if (m || !texto) return null; const e = escena.getBoundingClientRect(), r = texto.getBoundingClientRect(); return { l: r.left - e.left - 24, t: r.top - e.top - 10, r: r.right - e.left + 28, b: r.bottom - e.top + 10 }; };
const choca = (a, b) => b && a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
const dentro = (r, mg = 12) => r.l >= mg && r.t >= mg && r.r <= W - mg && r.b <= H - mg;
const libres = () => { const ix = []; for (let i = 0; i < NX.length; i++) if (!NCAN[i] && G.malla.p[i][1] < 560) ix.push(i); return ix; };

function medir(el) { const w0 = document.createElement('div'); w0.className = 'g-neg'; w0.style.visibility = 'hidden'; w0.appendChild(el); capa.appendChild(w0); const o = el.querySelector('.pz-obj') || el; const w = o.offsetWidth, h = o.offsetHeight; w0.remove(); return [w, h]; }

/* elige destino (con sitio para pieza + aviso) y origen (con sitio para la búsqueda, lejos del destino) */
function planea(spec, busW, busH, avW, avH) {
  const T = relTexto(), ids = libres(), CAN = recCan;
  const pz = ESC.pieza(spec, 0); const [pw, ph] = medir(pz);
  const tallo = m ? 26 : 34;
  let mejor = null;
  if (m) { // móvil: el aviso arriba de la franja, la pieza debajo; el tallo baja desde el punto hasta la pieza
    for (let k = 0; k < 80 && !mejor; k++) {
      const d = ids[Math.floor(Math.random() * ids.length)], x = NX[d], y = NY[d];
      const ax = Math.max(12, Math.min(W - avW - 12, x - avW / 2)), A = { l: ax, t: franja, r: ax + avW, b: franja + avH };
      const cxp = Math.max(pw / 2 + 12, Math.min(W - pw / 2 - 12, x)), top = franja + avH - 12;
      const R = { l: cxp - pw / 2, t: top, r: cxp + pw / 2, b: top + ph };
      if (R.b > H - 8 || x < R.l + 10 || x > R.r - 10 || (recCan && x < recCan.r + 10)) continue; // el tallo no cruza Canarias
      mejor = { d, x, y, arriba: false, R, A, pz, tallo: top - y };
    }
  }
  for (let k = 0; k < 160 && !mejor && !m; k++) {
    const d = ids[Math.floor(Math.random() * ids.length)], x = NX[d], y = NY[d];
    for (const arriba of [true, false]) {
      const top = arriba ? y - tallo - ph : y + tallo;
      const R = { l: x - pw / 2, t: top, r: x + pw / 2, b: top + ph };
      if (!dentro(R) || choca(R, T) || choca(R, CAN)) continue;
      // el aviso, montado sobre el borde de la pieza (arriba si la pieza está arriba del punto, abajo si no)
      const ay = arriba ? R.t - avH + 12 : R.b - 12, ax = Math.max(12, Math.min(W - avW - 12, x - avW / 2));
      const A = { l: ax, t: ay, r: ax + avW, b: ay + avH };
      if (!dentro(A, 8) || choca(A, T) || choca(A, CAN)) continue;
      mejor = { d, x, y, arriba, R, A, pz, tallo }; break;
    }
  }
  if (!mejor) return null;
  let org = null, md = 0;
  for (let k = 0; k < 120; k++) {
    const o = ids[Math.floor(Math.random() * ids.length)], x = NX[o], y = NY[o];
    const dist = Math.hypot(x - mejor.x, y - mejor.y); if (dist < (m ? W * .3 : W * .2)) continue;
    const bx = Math.max(12, Math.min(W - busW - 12, x - busW / 2)), by = y - busH - 18;
    const B = { l: bx, t: by, r: bx + busW, b: by + busH };
    if (!dentro(B, 8) || choca(B, T) || choca(B, CAN) || (m && B.b > franja - 6)) continue;
    const sc = dist + (choca(B, mejor.R) ? -2000 : 0);
    if (sc > md) { md = sc; org = { o, x, y, B }; }
  }
  if (!org) return null;
  return { ...mejor, org };
}

/* ---------- Una vuelta del guion ---------- */
let n = 0;
async function vuelta() {
  const [q, spec, av, f] = GUION[n++ % GUION.length];
  const col = hex(COLF[f]);
  // la búsqueda (medida antes de colocarla)
  const bus = document.createElement('div'); bus.className = 'g-bus'; bus.innerHTML = `${ICL}<span class="g-q">${q}</span>`;
  bus.style.visibility = 'hidden'; capa.appendChild(bus); const busW = bus.offsetWidth, busH = bus.offsetHeight;
  const avEl = document.createElement('div'); avEl.className = 'av'; avEl.innerHTML = ESC.avisoHTML(av, f); avEl.style.visibility = 'hidden'; capa.appendChild(avEl);
  const avW = avEl.offsetWidth, avH = avEl.offsetHeight;
  const plan = planea(spec, busW, busH, avW, avH);
  if (!plan) { bus.remove(); avEl.remove(); await espera(400); return; }
  const { org } = plan;
  escena.dataset.fase = 'busca'; bus.style.width = busW + 'px'; bus.style.left = org.B.l + 'px'; bus.style.top = org.B.t + 'px'; bus.style.setProperty('--px', (org.x - org.B.l) + 'px'); bus.style.visibility = '';
  const qEl = bus.querySelector('.g-q');
  if (!quieto) qEl.textContent = '';
  anillos.push({ x: org.x, y: org.y, R: 26, dur: 1100, t: reloj, col: [255, 255, 255] });
  brillo[org.o] = .8; for (const j of NB[org.o]) brillo[j] = Math.max(brillo[j], .5);
  requestAnimationFrame(() => bus.classList.add('ve'));
  if (!quieto) for (let i = 1; i <= q.length; i++) { await espera(i === 1 ? 260 : 34); qEl.textContent = q.slice(0, i); }
  bus.classList.add('g-fin');
  await espera(quieto ? 0 : 420);
  // el arco
  const A = [org.x, org.y], B = [plan.x, plan.y], dist = Math.hypot(B[0] - A[0], B[1] - A[1]);
  const C = [(A[0] + B[0]) / 2, Math.max(20, Math.min(A[1], B[1]) - dist * .34)];
  arco = { A, B, C, col, t: reloj, dur: 2200 }; escena.dataset.fase = 'arco';
  await espera(quieto ? 0 : 2200);
  // aterriza: punto + anillo; la búsqueda se recoge; la red se enciende alrededor
  if (!quieto) { bus.classList.add('va'); setTimeout(() => bus.remove(), 320); }
  anillos.push({ x: B[0], y: B[1], R: 64, dur: 1200, t: reloj, col }, { x: B[0], y: B[1], R: 34, dur: 900, t: reloj + 180, col }, { x: B[0], y: B[1], punto: 1, vive: 1100, t: reloj, col });
  brillo[plan.d] = 1; suelo[plan.d] = Math.max(suelo[plan.d], .5);
  for (const j of NB[plan.d]) { brillo[j] = Math.max(brillo[j], .9); suelo[j] = Math.max(suelo[j], .44); for (const k of NB[j]) { brillo[k] = Math.max(brillo[k], .62); suelo[k] = Math.max(suelo[k], .28); for (const q of NB[k]) { brillo[q] = Math.max(brillo[q], .35); suelo[q] = Math.max(suelo[q], .14); } } }
  suelo[org.o] = Math.max(suelo[org.o], .35);
  rastros.push({ A, B, C, col, t: reloj, a: quieto ? .85 : .4 }); if (rastros.length > 12) rastros.shift();
  // el negocio: tallo de luz + pieza + aviso
  const neg = document.createElement('div'); neg.className = 'g-neg';
  const pz = plan.pz; pz.style.setProperty('--fc', COLF[f]);
  const tallo = document.createElement('i'); tallo.className = 'g-tallo'; tallo.style.setProperty('--fc', COLF[f]);
  if (plan.arriba) { tallo.style.left = B[0] + 'px'; tallo.style.top = (B[1] - plan.tallo) + 'px'; tallo.style.height = plan.tallo + 'px'; }
  else { tallo.style.left = B[0] + 'px'; tallo.style.top = B[1] + 'px'; tallo.style.height = plan.tallo + 'px'; tallo.style.transform = quieto ? 'none' : 'scaleY(0)'; tallo.style.transformOrigin = '50% 0'; tallo.style.background = `linear-gradient(to bottom,${COLF[f]},transparent)`; }
  pz.style.left = (plan.R.l + plan.R.r) / 2 + 'px'; pz.style.top = (plan.R.t + plan.R.b) / 2 + 'px';
  neg.append(tallo, pz); capa.insertBefore(neg, avEl);
  avEl.style.left = plan.A.l + 'px'; avEl.style.top = plan.A.t + 'px'; avEl.style.setProperty('--oy', plan.arriba ? '100%' : '0%'); avEl.style.visibility = '';
  const listo = () => requestAnimationFrame(() => { tallo.classList.add('ve'); if (!plan.arriba) tallo.style.transform = 'none'; });
  listo();
  await espera(quieto ? 0 : 160);
  pz.classList.add('ve');
  await espera(quieto ? 0 : 420);
  avEl.classList.add('ve'); escena.dataset.fase = 'negocio';
  if (quieto) return;
  await espera(3300);
  avEl.classList.add('va');
  await espera(160);
  pz.classList.add('sale'); pz.classList.remove('ve'); tallo.classList.add('va'); if (!plan.arriba) tallo.style.transform = 'scaleY(0)';
  await espera(420);
  neg.remove(); avEl.remove(); escena.dataset.fase = 'nada';
}
async function bucle() { await espera(500); for (;;) await vuelta(); }

/* ---------- Arranque ---------- */
MP.despues(() => MP.geo().then(g => {
  G = g;
  const N = g.malla.p.length; NB = Array.from({ length: N }, () => []); for (const [a, b] of g.malla.e) { NB[a].push(b); NB[b].push(a); }
  requestAnimationFrame(async () => {
    monta(); escena.classList.add('g-listo');
    if (quieto) {
      // versión quieta completa: red medio encendida, rastros de varias conexiones, una búsqueda y un negocio con su aviso
      for (let i = 0; i < N; i++) if (Math.random() < .35) { suelo[i] = brillo[i] = .25 + Math.random() * .5; }
      const ids = libres();
      for (let k = 0; k < 6; k++) { const a = ids[Math.floor(Math.random() * ids.length)], b = ids[Math.floor(Math.random() * ids.length)];
        const A = [NX[a], NY[a]], B = [NX[b], NY[b]], d = Math.hypot(B[0] - A[0], B[1] - A[1]); if (d < W * .15) continue;
        rastros.push({ A, B, C: [(A[0] + B[0]) / 2, Math.min(A[1], B[1]) - d * .38], col: hex(Object.values(COLF)[k % 5]), t: 0, a: .35 }); }
      reloj = 1;
      await vuelta(); arco = null; dibuja();
      return;
    }
    dibuja();
    MP.vigila($('#mapa'), v => { corre = v; escena.classList.toggle('pz-fuera', !v); cancelAnimationFrame(raf); if (v) { ultimo = 0; raf = requestAnimationFrame(paso); } });
    bucle();
  });
  let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { const w = cv.getBoundingClientRect().width; if (Math.abs(w - W) < 2) return; monta(); rastros = []; arco = null; anillos = []; if (quieto) dibuja(); }, 150); }).observe(cv);
}));
})();

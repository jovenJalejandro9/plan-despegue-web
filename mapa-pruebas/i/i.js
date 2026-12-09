/* Opción I · «Ventas en directo» (ronda 4).
   La red de Shopify BFCM, en blanco y con la marca: España grande a sangre a la derecha; estelas que viajan
   sin parar en ráfagas y calmas; cada llegada levanta una ola, deja color que se olvida despacio y suelta un aviso.
   Cada 3–4 llegadas, una pieza grande se despliega desde el punto de impacto. Un feed «En directo» apila los avisos.
   Intro: las 4 franjas de la marca barren los puntos de oeste a este como un escáner. */
(() => {
const { $, quieto } = MP;
const R = (a, b) => a + Math.random() * (b - a);
const MARCA = ['#31D2BE', '#3A5BFF', '#FF2E88', '#FFC21A'];
const ENT = 1150;               // intro de marca (ms)
const CX0 = 40, KC = .4, CY0 = 522;  // Canarias: recuadro bajo el Algarve, a escala .4

/* Avisos del día a día [título, detalle, icono], frente */
const AV = [
  [['Nueva reseña ★★★★★', '«Rápidos y muy amables»', 'estrella'], 'google'],
  [['Pedido por WhatsApp', '«Dos hogazas para mañana»', 'mensaje'], 'web'],
  [['Nuevo post en Instagram', 'Publicado con tu marca', 'foto'], 'redes'],
  [['Llamada desde Google', 'Hace un momento', 'telefono'], 'google'],
  [['Han abierto tu carta', 'Mesa 4, desde el QR', 'qr'], 'local'],
  [['Cita reservada', 'Martes, 10:30', 'calendario'], 'web'],
  [['Te han encontrado', 'Buscaban «cerca de mí»', 'lupa'], 'google'],
  [['Te han escrito por Instagram', '«¿Hacéis envíos a casa?»', 'mensaje'], 'redes'],
  [['Pedido desde tu web', 'Recoger hoy a las 18:00', 'bolsa'], 'web'],
  [['Han visto tus ofertas de Navidad', 'Desde el QR del escaparate', 'qr'], 'local'],
  [['Nueva reseña ★★★★★', '«El ramo, precioso»', 'estrella'], 'google'],
  [['Tarta encargada', 'Para el sábado, 12 personas', 'bolsa'], 'web']
];
/* Piezas grandes, en este orden (la marca de Floristería Verde abre) */
const SEQ = ['marca:flor', 'movil:flor', 'atril:flor-resena', 'ficha:flor', 'post:flor', 'atril:cuba-carta', 'movil:dulce',
  'atril:flor-navidad', 'tarjeta:flor', 'atril:argania-whatsapp', 'ficha:sabuesos', 'atril:sabuesos-cita', 'movil:optica', 'atril:dulce-encargo', 'marca:flor', 'ficha:cuba', 'movil:sabuesos'];

MP.despues(() => MP.geo().then(G => {
  const esc = $('.i-escena'), capaP = $('.i-piezas'), capaA = $('.i-avisos'), feed = $('.i-feed'), lista = $('.i-feed-l'), cuenta = $('.i-cuenta b');
  const cvE = $('.i-estelas');
  const movil = () => innerWidth < 900;
  const rel = el => { const e = esc.getBoundingClientRect(), r = el.getBoundingClientRect(); return { l: r.left - e.left, t: r.top - e.top, r: r.right - e.left, b: r.bottom - e.top, w: r.width, h: r.height }; };
  const choca = (a, b, m = 0) => a.l < b.r + m && a.r > b.l - m && a.t < b.b + m && a.b > b.t - m;
  const dentro = (x, y, r, m = 0) => r && x > r.l - m && x < r.r + m && y > r.t - m && y < r.b + m;
  const banda = (gy, can) => can ? 3 : Math.max(0, Math.min(3, Math.floor((gy - 6) / 136.5)));
  const zonaL = () => movil() ? 8 : rel($('.mp-txt')).r + 18;
  const feedR = () => movil() || !feed.getClientRects().length ? null : rel(feed);
  const suelo = H => movil() ? Math.min(H - 8, rel($('.r4-baja')).t - 10) : H - 60;   // en móvil, nada baja de la línea del indicador
  const textoR = () => movil() ? null : rel($('.mp-txt'));

  /* Encaje: España a sangre a la derecha, debajo del feed (que va sobre Francia); Canarias bajo el Algarve */
  let LL = null;
  function coloca(W, H) {
    const m = W < 900; let s, ox, oy;
    if (m) { s = Math.min(W * .95 / 710, (H - 66) / 566); ox = (W - 710 * s) / 2 - CX0 * s; oy = (H - 56 - 566 * s) / 2 - 2 * s + 4; }
    else {
      const tr = rel($('.mp-txt')).r + 14, sangre = Math.min(14, W * .01);
      s = Math.min((W + sangre - tr) / 710, (H - 24) / 566); ox = W + sangre - 750 * s;
      const fb = feedR() ? feedR().b : 0;
      oy = Math.min(H - 570 * s - 8, Math.max((H - 566 * s) / 2, fb + 12 - 46 * s));
    }
    LL = { s, ox, oy, x0: ox + CX0 * s, x1: ox + 750 * s,
      paso: +((m ? 5.4 : 7) / s).toFixed(2), radio: m ? 1.55 : 2.2, alto: m ? 8 : 13,
      f: (x, y, c) => c ? [ox + (CX0 + (x - 16) * KC) * s, oy + (CY0 + (y - 587) * KC) * s, .8] : [ox + x * s, oy + y * s, 1] };
    return LL;
  }

  let E = null, T = 0, ev = [], inicio = 0;
  const en = (dt, fn) => ev.push({ t: T + dt, fn });
  const P = OLAS.crea({ canvas: $('.i-puntos'), geo: G, coloca, quieto, entrada: ENT, tinte: .2, introAlto: 1.05, olvido: 22000, halo: .4,
    retraso: (gx, gy, sx, sy, can) => Math.max(0, Math.min(.99, .06 * banda(gy, can) + .8 * (sx - LL.x0) / (LL.x1 - LL.x0))),
    colorIntro: (gx, gy, sx) => { const can = gy > 580; return OLAS.hex(MARCA[banda(gy, can)]); },
    oleaje: { A: .12, l: 90, v: .0008 }, ambiente: null, lleno: .1,
    get quietas() { return LL ? [{ x: LL.ox + 300 * LL.s, y: LL.oy + 430 * LL.s, r: 95 * LL.s, A: 1.25, color: '#3A5BFF' }, { x: LL.ox + 250 * LL.s, y: LL.oy + 170 * LL.s, r: 45 * LL.s, A: 1, color: '#FF2E88', ancho: 16 }] : []; },
    cada: (now, dt) => {
      if (!inicio) inicio = now; T += dt;
      ev.sort((a, b) => a.t - b.t); while (ev.length && ev[0].t <= T) ev.shift().fn();
      E.paso(now); escaner(now - inicio);
    } });
  if (!P) return;
  E = ESTELAS.crea({ canvas: cvE });
  const cx = cvE.getContext('2d');

  /* Intro de marca: 4 franjas (agua, azul, rosa, amarillo) barren de oeste a este, cada una su banda de latitud */
  function escaner(ms) {
    if (ms > ENT * 1.35 || !LL) return;
    const te = ms / ENT, s = LL.s;
    for (let k = 0; k < 4; k++) {
      const p = (te - .06 * k) / .8; if (p < -.02 || p > 1.1) continue;
      const a = p > 1 ? Math.max(0, 1 - (p - 1) / .1) : Math.min(1, (p + .02) / .08);
      const x = LL.x0 + p * (LL.x1 - LL.x0), yt = LL.oy + (6 + k * 136.5) * s, h = (k === 3 ? 160 : 136.5) * s;
      const [r, g, b] = OLAS.hex(MARCA[k]).map(v => v * 255 | 0);
      const gr = cx.createLinearGradient(x - 120 * s, 0, x, 0);
      gr.addColorStop(0, `rgba(${r},${g},${b},0)`); gr.addColorStop(1, `rgba(${r},${g},${b},${.2 * a})`);
      cx.fillStyle = gr; cx.fillRect(x - 120 * s, yt + 2, 120 * s, h - 4);
      cx.fillStyle = `rgba(${r},${g},${b},${a})`; cx.beginPath(); cx.roundRect(x - 2, yt + 3, 4, h - 6, 2); cx.fill();
      cx.fillStyle = `rgba(255,255,255,${.85 * a})`; cx.fillRect(x - .5, yt + 8, 1, h - 16);
    }
  }

  /* ---------- Avisos: uno a la vez, junto a su punto ---------- */
  let vivo = null, libreEn = 0;
  /* el aviso, leído, vuela y se encoge hasta el feed y se convierte en su primera línea; el feed solo crece entonces */
  function quitaAviso() {
    if (!vivo) return 0; const v = vivo; vivo = null;
    const fl = feedR();
    if (!fl || quieto) { v.classList.add('va'); v.classList.remove('ve'); setTimeout(() => v.remove(), 340); return 360; }
    const a = rel(v), tl = rel(lista), k = Math.min(1, 34 / a.h);
    v.style.transformOrigin = '0 0';
    v.style.transition = 'transform .62s cubic-bezier(.55,0,.2,1), opacity .2s ease .44s';
    v.style.transform = `translate(${(tl.l - a.l).toFixed(1)}px,${(tl.b - 36 - a.t).toFixed(1)}px) scale(${k.toFixed(3)})`;
    v.style.opacity = '0';
    setTimeout(() => { v.remove(); alFeed(v._d, v._f, true); }, 640);
    return 700;
  }
  function aviso(datos, f, cands, propia) {
    const espera = quitaAviso();
    if (espera && !quieto) { setTimeout(() => aviso(datos, f, cands, propia), espera); return; }   // el saliente desaparece del todo antes
    const el = document.createElement('div'); el.className = 'av'; el.innerHTML = ESC.avisoHTML(datos, f); capaA.appendChild(el);
    el._d = datos; el._f = f;
    const W = esc.clientWidth, H = esc.clientHeight, aw = el.offsetWidth, ah = el.offsetHeight;
    const ev2 = [textoR(), feedR(), pieza && pieza !== propia ? pieza.r : null, propia ? { l: propia.r.l + 26, t: propia.r.t + 26, r: propia.r.r - 26, b: propia.r.b - 26 } : null].filter(Boolean);
    const bajo = suelo(H);
    let mejor = null, malo = Infinity;
    for (const [x0, y0, ox, oy] of cands(aw, ah)) {
      const x = Math.max(10, Math.min(W - aw - 10, x0)), y = Math.max(10, Math.min(bajo - ah, y0)), r = { l: x, t: y, r: x + aw, b: y + ah };
      let c = Math.abs(x - x0) + Math.abs(y - y0); for (const e of ev2) if (choca(r, e, 10)) c += 4000;
      if (c < malo) { malo = c; mejor = [x, y, ox, oy]; } if (!c) break;
    }
    if (malo >= 4000 && !propia && !quieto) { el.remove(); suma(1); return; }   // sin hueco limpio: no se dice (nunca encima de otra cosa)
    el.style.left = mejor[0] + 'px'; el.style.top = mejor[1] + 'px'; el.style.setProperty('--ox', mejor[2]); el.style.setProperty('--oy', mejor[3]);
    vivo = el;
    if (quieto) { el.classList.add('ve'); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('ve')));
    const yo = el; en(2900, () => { if (vivo === yo) quitaAviso(); });
  }
  const junto = (ix, iy) => (aw, ah) => [[ix + 18, iy - ah - 12, '0%', '100%'], [ix - aw - 18, iy - ah - 12, '100%', '100%'], [ix + 18, iy + 14, '0%', '0%'], [ix - aw - 18, iy + 14, '100%', '0%']];
  const bordeDe = p => (aw, ah) => { const r = p.r, c = (r.l + r.r) / 2, so = 22; return [[c - aw / 2, r.t - ah + so, '50%', '100%'], [c - aw / 2, r.b - so, '50%', '0%'], [r.r - 34, r.t + r.h * .2, '0%', '50%'], [r.l - aw + 34, r.t + r.h * .2, '100%', '50%'], [r.l - 10, r.t - ah + so, '15%', '100%'], [r.r - aw + 10, r.b - so, '85%', '0%']]; };

  /* ---------- Feed en directo: lo último abajo, lo anterior sube y se apaga (pila de notificaciones) ---------- */
  let filas = [], n = 1284;
  const fmt = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  function alFeed([t, d, i], f, llega) {
    const li = document.createElement('li'); li.className = `f-${f}` + (llega ? ' llega' : '');
    if (llega) setTimeout(() => li.classList.remove('llega'), 1100);
    li.innerHTML = `<span class="i-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${ESC.IC[i]}</svg></span><span class="i-tx"><b>${t}</b><small>${d}</small></span><time>ahora</time>`;
    li.style.setProperty('--i', -1); lista.appendChild(li); filas.unshift(li);
    requestAnimationFrame(() => requestAnimationFrame(() => filas.forEach((el, k) => { el.style.setProperty('--i', k); el.classList.toggle('viejo', k > 0); if (k) el.querySelector('time').textContent = `hace ${k * 3 + (k > 1 ? 2 : 0)} s`; })));
    if (filas.length > 3) { const v = filas.pop(); v.classList.add('fuera'); setTimeout(() => v.remove(), 600); }
    suma(1);
  }
  function suma(k) { n += k; cuenta.textContent = fmt(n); if (!quieto) { cuenta.classList.remove('late'); void cuenta.offsetWidth; cuenta.classList.add('late'); } }

  /* ---------- Piezas grandes: se despliegan desde el punto de impacto ---------- */
  let pieza = null, iP = 0, nP = 0, sigPieza = 1;
  function creaPieza(spec) {
    const slot = document.createElement('div'); slot.className = 'pz-slot i-slot k-' + spec.split(':')[0];
    const nodo = ESC.pieza(spec, iP); nodo.dataset.entra = 'despliega';
    slot.appendChild(nodo); capaP.appendChild(slot);
    return { slot, nodo, spec, w: nodo.offsetWidth, h: nodo.offsetHeight };
  }
  function encaja(pz, ix, iy) {
    const W = esc.clientWidth, H = esc.clientHeight, g = movil() ? 14 : 24, { w, h } = pz;
    const Z = { l: zonaL(), t: 10, r: W - 12, b: suelo(H) - (movil() ? 0 : 2) }, fr = feedR();
    const C = [[ix + g, iy - h * .72], [ix - w - g, iy - h * .72], [ix + g, iy - h * .28], [ix - w - g, iy - h * .28], [ix - w / 2, iy - h - g], [ix - w / 2, iy + g]];
    let mejor = null, malo = Infinity;
    for (const [x0, y0] of C) {
      const x = Math.max(Z.l, Math.min(Z.r - w, x0)), y = Math.max(Z.t, Math.min(Z.b - h, y0)), r = { l: x, t: y, r: x + w, b: y + h, w, h };
      let c = (Math.abs(x - x0) + Math.abs(y - y0)) * 2; if (fr && choca(r, fr, 12)) c += 3000;
      if (dentro(ix, iy, r, -6)) c += 400;   // el impacto en el borde, no debajo de la pieza
      if (c < malo) { malo = c; mejor = r; }
    }
    return [malo, mejor];
  }
  function planPieza() {
    const pz = creaPieza(SEQ[iP++ % SEQ.length]);
    const W = esc.clientWidth, zl = zonaL(), fr = feedR();
    let best = null;
    for (let k = 0; k < 40; k++) {
      const [x, y] = P.puntoAlAzar((x, y) => x > zl + 20 && !dentro(x, y, fr, 20));
      const [c, r] = encaja(pz, x, y); const cc = c + Math.abs(x - (zl + W) / 2) * .15;
      if (!best || cc < best.c) best = { c: cc, x, y, r };
    }
    const { x, y, r } = best;
    pz.slot.style.left = (r.l + r.w / 2) + 'px'; pz.slot.style.top = (r.t + r.h / 2) + 'px';
    pz.nodo.style.setProperty('--ox', ((x - r.l) / r.w * 100).toFixed(1) + '%'); pz.nodo.style.setProperty('--oy', ((y - r.t) / r.h * 100).toFixed(1) + '%');
    Object.assign(pz, { r, ix: x, iy: y });
    return pz;
  }
  function despliega(pz) {
    pieza = pz; pz.t = T;
    if (quieto) { pz.nodo.classList.add('ve'); aviso(pz.nodo._t.hecho, pz.nodo._t.f, bordeDe(pz), pz); return; }
    requestAnimationFrame(() => pz.nodo.classList.add('ve'));
    en(620, () => { if (pieza === pz) { aviso(pz.nodo._t.hecho, pz.nodo._t.f, bordeDe(pz), pz); brilla(pz); } });
    en(7600, () => retira(pz));
  }
  function retira(pz) {
    if (pieza === pz) { pieza = null; if (vivo && vivo._de === pz) quitaAviso(); }
    pz.nodo.classList.add('sale'); pz.nodo.classList.remove('ve'); setTimeout(() => pz.slot.remove(), 420);
    sigPieza = nP + 3 + (Math.random() < .5 ? 1 : 0);
  }
  const brilla = pz => { pz.nodo.classList.add('brilla'); setTimeout(() => pz.nodo.classList.remove('brilla'), 900); };

  /* ---------- Estelas: ráfagas y calma ---------- */
  const libre = (x, y) => x > zonaL() + 14 && !dentro(x, y, feedR(), 16) && !dentro(x, y, pieza && pieza.r, 10);
  function origen(a) {
    const largo = Math.random() < .5;
    for (let k = 0; k < 30; k++) { const [x, y] = P.puntoAlAzar(libre), d = Math.hypot(x - a[0], y - a[1]), s = LL.s;
      if (largo ? d > 300 * s : d > 70 * s && d < 220 * s) return [x, y]; }
    return P.puntoAlAzar(libre);
  }
  const colorDe = f => f === 'marca' ? MARCA[2] : ESC.FR[f][1];
  function chispa() {
    const a = P.puntoAlAzar(libre), de = origen(a), c = MARCA[Math.random() * 4 | 0];
    E.lanza({ de, a, color: c, dur: R(1500, 2300), curva: R(.15, .35), ancho: movil() ? 1.8 : 2.4, cola: .5, R: 30,
      alLlegar: (x, y) => { P.onda(x, y, c, { R: R(110, 170) * LL.s, A: .5, deja: .05, ancho: 9 * LL.s }); P.golpe(x, y, .35, 26 * LL.s); suma(1); } });
  }
  let iAv = 0;
  function principal() {
    nP++;
    let a, datos, f, pz = null, vida = false;
    if (!pieza && nP >= sigPieza) { pz = planPieza(); a = [pz.ix, pz.iy]; f = pz.nodo._t.f; }
    else if (pieza && !pieza.vida && pieza.nodo._t.vida.length && T - pieza.t > 2400) {
      const v = pieza.nodo._t.vida[0]; pieza.vida = 1; vida = pieza; a = [pieza.ix, pieza.iy]; datos = v.slice(0, 3); f = v[3];
    } else { [datos, f] = AV[iAv++ % AV.length]; a = P.puntoAlAzar(libre); }
    const c = colorDe(f), de = origen(a);
    E.lanza({ de, a, color: c, dur: R(1900, 2600) * (movil() ? .85 : 1), curva: R(.2, .38), ancho: movil() ? 3 : 4.2, cola: .6, R: 56 * LL.s,
      alLlegar: (x, y) => {
        P.onda(x, y, c, { R: (pz ? 340 : 270) * LL.s, A: pz ? 1.1 : .9, deja: .12, ancho: 13 * LL.s }); P.golpe(x, y, pz ? .9 : .65, 38 * LL.s);
        if (pz) despliega(pz);
        else if (vida) { if (pieza === vida) { brilla(vida); aviso(datos, f, bordeDe(vida), vida); } else aviso(datos, f, junto(x, y)); }
        else aviso(datos, f, junto(x, y));
      } });
  }
  let ciclo = 0;
  function respira() {
    ciclo++;
    const n = ciclo % 4 === 0 ? 1 : 2 + (Math.random() * 3 | 0);          // ráfaga de 2–4 chispas (o calma)
    let t = 0; for (let k = 0; k < n; k++) { t += R(160, 460); en(t, chispa); }
    en(R(60, 380), principal);                                             // y una principal con su aviso
    en(ciclo % 4 === 0 ? R(3600, 4300) : R(2600, 3300), respira);
  }

  [[AV[5][0], AV[5][1]], [AV[2][0], AV[2][1]]].forEach(([d, f]) => { alFeed(d, f); n--; }); cuenta.textContent = fmt(n);
  P.monta();
  if (quieto) {
    const pz = planPieza(); despliega(pz);
    alFeed(...AV[0]);
    const fijas = () => { const now = performance.now(); E.vacia();
      for (let k = 0; k < 4; k++) { const a = P.puntoAlAzar(libre), de = origen(a); E.lanza({ de, a, color: MARCA[k], dur: 1000, t0: now - 1000 * (.55 + k * .1), ancho: k ? 2.4 : 3.6, cola: .75, salida: false }); }
      E.paso(now); };
    setTimeout(fijas, 250); let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(fijas, 400); });
    return;
  }
  en(ENT + 150, respira);
  MP.vigila($('#mapa'), v => { P.corre(v); esc.classList.toggle('pz-fuera', !v); });
}));
})();

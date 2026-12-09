/* Opción C · Red.
   España como una red (triangulación de puntos repartidos por todo el territorio), inclinada en
   perspectiva. Por la red viajan arcos de luz con el degradado de la marca entre puntos lejanos:
   el trabajo conecta zonas de toda España. Donde aterriza un arco, la red se enciende y surge una
   pieza real (web en móvil, tarjeta que gira, atril con QR, ficha) o un aviso de la vida del negocio. */
(() => {
const { $, quieto, IMG, NEG, AVISOS } = MP;
const caja = $('#mapa'), cv = $('.c-lienzo'), ctx = cv.getContext('2d'), capa = $('.c-piezas'), etCan = $('.c-can');
const STOPS = [[0, [49, 210, 190]], [.42, [58, 91, 255]], [.76, [255, 46, 136]], [1, [255, 194, 26]]];
const grad = t => { t = Math.max(0, Math.min(1, t)); let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
  const [t0, a] = STOPS[i], [t1, b] = STOPS[i + 1], k = (t - t0) / (t1 - t0); return a.map((v, j) => Math.round(v + (b[j] - v) * k)); };
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

let pendiente = false, G, W = 0, H = 0, dpr = 1, P, E, SX, SY, SZ, NB, brillo, arcos = [], surgen = [], raf = 0, t0 = 0, ultimo = 0, sigArco = 0, sigPieza = 0, nPieza = 0, yaw = 0, yawObj = 0, escala = 1, cx0 = 0, cy0 = 0;
const TILT = 0.72; const zc = [0, 0]; // inclinación del plano (rad)

/* proyección: el plano del mapa inclinado hacia atrás, con perspectiva suave */
function proyecta() {
  const n = P.length, cy = Math.cos(yaw), sy = Math.sin(yaw), ct = Math.cos(TILT), st = Math.sin(TILT), f = 2000;
  for (let i = 0; i < n; i++) {
    const x = P[i][0] - G.w / 2, z = P[i][1] - G.h / 2;
    const xr = x * cy - z * sy, zr = x * sy + z * cy;
    const yv = zr * ct, zv = -zr * st; // el norte se aleja
    const k = f / (f + zv);
    SX[i] = cx0 + xr * k * escala; SY[i] = cy0 + yv * k * escala; SZ[i] = k;
  }
  let mn = 9, mx = 0; for (let i = 0; i < n; i++) { mn = Math.min(mn, SZ[i]); mx = Math.max(mx, SZ[i]); } zc[0] = mn + (mx - mn) / 3; zc[1] = mn + (mx - mn) * 2 / 3;
}
const pt = (x, y) => { // un punto cualquiera del mapa a pantalla
  const cy = Math.cos(yaw), sy = Math.sin(yaw), ct = Math.cos(TILT), st = Math.sin(TILT), f = 2000;
  const X = x - G.w / 2, Z = y - G.h / 2, xr = X * cy - Z * sy, zr = X * sy + Z * cy;
  const yv = zr * ct, zv = -zr * st; const k = f / (f + zv);
  return [cx0 + xr * k * escala, cy0 + yv * k * escala, k];
};

function monta() {
  const r = caja.getBoundingClientRect(); if (!r.width) return;
  dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  const movil = innerWidth < 900;
  escala = Math.min(W * (movil ? .9 : .84) / G.w, H * (movil ? .96 : .9) / (G.h * Math.cos(TILT)));
  cx0 = W * (movil ? .5 : .56); cy0 = H * (movil ? .5 : .5);
  proyecta();
}

function dibuja(now) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  proyecta();
  // red base
  // red base: más tenue al fondo, como si se alejara
  ctx.lineWidth = .8;
  for (let b = 0; b < 3; b++) { ctx.strokeStyle = `rgba(170,190,230,${[.07, .12, .19][b]})`; ctx.beginPath();
    for (const [a, c] of E) { const z = (SZ[a] + SZ[c]) / 2, banda = z < zc[0] ? 0 : z < zc[1] ? 1 : 2; if (banda !== b) continue; ctx.moveTo(SX[a], SY[a]); ctx.lineTo(SX[c], SY[c]); }
    ctx.stroke(); }
  // red encendida donde ha llegado un arco
  ctx.lineWidth = 1.3;
  for (const [a, b] of E) { const k = Math.max(brillo[a], brillo[b]); if (k < .04) continue; ctx.strokeStyle = rgb(P[a].c, k * .75); ctx.beginPath(); ctx.moveTo(SX[a], SY[a]); ctx.lineTo(SX[b], SY[b]); ctx.stroke(); }
  // nodos
  for (let i = 0; i < P.length; i++) { const k = brillo[i], r = (1.1 + k * 2.2) * SZ[i];
    ctx.fillStyle = k > .05 ? rgb(P[i].c, .45 + k * .55) : `rgba(205,215,235,${.18 + (SZ[i] - zc[0] + .04) * 3})`; ctx.beginPath(); ctx.arc(SX[i], SY[i], r, 0, 6.283); ctx.fill(); }
  // costa: el contorno, apenas
  ctx.strokeStyle = 'rgba(200,212,235,.32)'; ctx.lineWidth = 1; ctx.beginPath();
  for (const ring of G.esp) { ring.p.forEach(([x, y], i) => { const [sx, sy] = pt(x, y); i ? ctx.lineTo(sx, sy) : ctx.moveTo(sx, sy); }); ctx.closePath(); }
  ctx.stroke();
  // recuadro de Canarias
  { const [x0, y0, x1, y1] = G.can, L = 16; ctx.strokeStyle = 'rgba(200,212,235,.35)'; ctx.beginPath();
    for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { const a = pt(x + sx * L, y), b = pt(x, y), c = pt(x, y + sy * L); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); }
    ctx.stroke(); const e = pt(x0 + 6, y0 - 4); etCan.style.left = e[0] + 'px'; etCan.style.top = e[1] + 'px'; }
  // arcos
  ctx.lineCap = 'round';
  for (const a of arcos) {
    const k = (now - a.t) / a.dur; if (k < 0) continue;
    const cabeza = Math.min(1, k), cola = Math.max(0, Math.min(1, (k - .25) / .9));
    if (cola >= 1) continue;
    const N = 28; let px, py;
    for (let s = 0; s <= N; s++) {
      const u = cola + (cabeza - cola) * s / N;
      const x = a.x0 + (a.x1 - a.x0) * u, y = a.y0 + (a.y1 - a.y0) * u, h = Math.sin(Math.PI * u) * a.alto;
      const [sx, sy] = pt(x, y); const yy = sy - h * escala;
      if (s) { const c = grad(a.g0 + (a.g1 - a.g0) * u); ctx.strokeStyle = rgb(c, (s / N)); ctx.lineWidth = .8 + 2.6 * (s / N); ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(sx, yy); ctx.stroke(); }
      px = sx; py = yy;
    }
    if (k < 1) { const c = grad(a.g0 + (a.g1 - a.g0) * cabeza); ctx.fillStyle = rgb(c, .95); ctx.beginPath(); ctx.arc(px, py, 2.6, 0, 6.283); ctx.fill(); ctx.fillStyle = rgb(c, .18); ctx.beginPath(); ctx.arc(px, py, 9, 0, 6.283); ctx.fill(); }
  }
  // anillos al aterrizar
  for (const a of arcos) { const k = (now - a.t - a.dur) / 1100; if (k < 0 || k > 1) continue; const [sx, sy, z] = pt(a.x1, a.y1); const c = grad(a.g1);
    ctx.strokeStyle = rgb(c, (1 - k) * .8); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(sx, sy, (6 + 46 * k) * z, (6 + 46 * k) * z * Math.cos(TILT) * .9, 0, 0, 6.283); ctx.stroke(); }
}

function lanzaArco(now, i1) {
  const n = P.length; let i0, d, intentos = 0;
  i1 = i1 ?? Math.floor(Math.random() * n);
  do { i0 = Math.floor(Math.random() * n); d = Math.hypot(P[i0][0] - P[i1][0], P[i0][1] - P[i1][1]); } while ((d < 160 || d > 520) && ++intentos < 40);
  const a = { x0: P[i0][0], y0: P[i0][1], x1: P[i1][0], y1: P[i1][1], i1, t: now, dur: 900 + d * 1.6, alto: 40 + d * .3, g0: P[i0][0] / G.w, g1: P[i1][0] / G.w };
  arcos.push(a); return a;
}

/* ---- piezas que surgen ---- */
const TJ = ['flor', 'cuba', 'argania', 'sabuesos', 'dulce', 'vet', 'optica', 'ovc', 'motor', 'bluebird', 'arco', 'auto', 'agua'];
const MV = Object.keys(IMG.movil), AT = Object.keys(IMG.atril), FI = Object.keys(IMG.fotos);
const pick = a => a[Math.floor(Math.random() * a.length)];
function pieza(k) {
  const tipo = ['aviso', 'mvl', 'aviso', 'tjt', 'aviso', 'fic', 'aviso', 'atr'][k % 8];
  if (tipo === 'aviso') return ['', MP.aviso(AVISOS[(pieza.n = ((pieza.n ?? -1) + 1) % AVISOS.length)])];
  if (tipo === 'mvl') return ['mvl', `<div class="mv"><div class="mv-p"><img src="${IMG.movil[pick(MV)]}" alt="" decoding="async"></div></div>`];
  if (tipo === 'tjt') { const [a, r] = IMG.tarjeta(pick(TJ)); return ['tjt gira', `<div class="tj"><div class="tj-g"><span class="tj-c"><img src="${a}" alt="" decoding="async"></span><span class="tj-c tj-r"><img src="${r}" alt="" decoding="async"></span></div></div>`]; }
  if (tipo === 'fic') { const id = pick(FI); return ['fic', `<div class="fi"><img src="${IMG.fotos[id]}" alt="" decoding="async"><div class="fi-t"><b>${NEG[id][0]}</b><span>${NEG[id][1]} · Tres Cantos</span><ul><li>Llamar</li><li>Cómo llegar</li><li>Web</li></ul></div></div>`]; }
  return ['atr', `<div class="at"><img src="${IMG.atril[pick(AT)]}" alt="" decoding="async"></div>`];
}
const cabe = (i, cls) => {
  const movil = innerWidth < 900, sx = SX[i], sy = SY[i], dcha = Math.min(W, innerWidth - caja.getBoundingClientRect().left - 8);
  const k = movil ? .78 : 1, alto = ({ '': 60, mvl: 215, 'tjt gira': 100, fic: 175, atr: 95 }[cls] + 80) * k, medio = ({ '': 105, mvl: 50, 'tjt gira': 76, fic: 86, atr: 36 }[cls]) * k + 12;
  if (sx < medio || sx > dcha - medio || sy < alto) return null;
  for (const s of surgen) if (!s.va && Math.abs(s.x - sx) < s.medio + medio + 16 && sy > s.y - s.alto - 10 && sy - alto < s.y + 10) return null;
  return { alto, medio };
};
const TIPOS = ['', 'mvl', '', 'tjt gira', '', 'fic', '', 'atr'];
function surge(i, now, fijo) {
  const movil = innerWidth < 900;
  if (surgen.filter(s => !s.va).length >= (movil ? 1 : 3)) return false;
  const [sx, sy] = [SX[i], SY[i]];
  const [cls, html] = pieza(nPieza);
  const sitio = cabe(i, cls); if (!sitio) return false; const { alto, medio } = sitio;
  nPieza++;
  const el = document.createElement('div'); el.className = 'c-s';
  el.style.setProperty('--c', rgb(P[i].c)); el.style.setProperty('--h', (cls ? 54 : 38) + Math.random() * 26 + 'px');
  el.innerHTML = `<span class="c-tallo"></span><span class="c-base"></span><div class="c-pz ${cls}">${html}</div>`;
  capa.appendChild(el);
  const s = { el, i, x: sx, y: sy, alto, medio, fin: fijo ? Infinity : now + (cls ? 6200 : 4400) };
  surgen.push(s); coloca(s);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('ve')));
  return true;
}
const coloca = s => { s.x = SX[s.i]; s.y = SY[s.i]; s.el.style.transform = `translate(${s.x}px,${s.y}px)`; };

function paso(now) {
  raf = requestAnimationFrame(paso);
  const dt = Math.min(64, now - (ultimo || now)); ultimo = now;
  const t = now - t0;
  yaw += (yawObj + Math.sin(t / 9000) * .05 - yaw) * .03;
  if (now > sigArco) { lanzaArco(now); sigArco = now + 260 + Math.random() * 380; }
  // la siguiente pieza: un arco que va a un punto donde cabe
  if (!pendiente && now > sigPieza && surgen.filter(s => !s.va).length < (innerWidth < 900 ? 1 : 3)) {
    const cls = TIPOS[nPieza % TIPOS.length].split(' ')[0] === 'tjt' ? 'tjt gira' : TIPOS[nPieza % TIPOS.length];
    const ok = [...Array(P.length).keys()].filter(i => cabe(i, cls));
    if (ok.length) { const a = lanzaArco(now, ok[Math.floor(Math.random() * ok.length)]); a.pieza = true; pendiente = true; } else { nPieza++; sigPieza = now + 400; } }
  const dec = Math.exp(-dt / 1300);
  for (let i = 0; i < P.length; i++) brillo[i] *= dec;
  for (let k = arcos.length - 1; k >= 0; k--) { const a = arcos[k];
    if (!a.llego && now - a.t > a.dur) { a.llego = 1; brillo[a.i1] = 1; for (const j of NB[a.i1]) { brillo[j] = Math.max(brillo[j], .7); for (const m of NB[j]) brillo[m] = Math.max(brillo[m], .35); }
      if (a.pieza) { pendiente = false; if (surge(a.i1, now)) sigPieza = now + 900; else sigPieza = now; } }
    if (now - a.t > a.dur * 1.6 + 1100) arcos.splice(k, 1); }
  for (let k = surgen.length - 1; k >= 0; k--) { const s = surgen[k]; coloca(s);
    if (now > s.fin && !s.va) { s.va = 1; s.el.classList.add('va'); setTimeout(() => { s.el.remove(); surgen.splice(surgen.indexOf(s), 1); }, 600); } }
  dibuja(now);
}

caja.closest('.mp').addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = caja.getBoundingClientRect(); yawObj = ((e.clientX - r.left) / r.width - .5) * .12; }, { passive: true });
const arranca = v => { document.body.classList.toggle('c-fuera', !v); if (v) { ultimo = 0; if (!t0) t0 = performance.now(); raf = requestAnimationFrame(paso); } else cancelAnimationFrame(raf); };

MP.despues(() => MP.geo().then(g => {
  G = g; P = g.malla.p.map(([x, y]) => Object.assign([x, y], { c: grad(x / g.w * .92 + .04) })); E = g.malla.e;
  const n = P.length; SX = new Float32Array(n); SY = new Float32Array(n); SZ = new Float32Array(n); brillo = new Float32Array(n);
  NB = Array.from({ length: n }, () => []); for (const [a, b] of E) { NB[a].push(b); NB[b].push(a); }
  monta();
  if (quieto) {
    // versión quieta: tres arcos completos, la red encendida en sus llegadas y dos piezas fijas
    const now = 0; for (let k = 0; k < 4; k++) { const a = lanzaArco(now); a.t = -a.dur * .62; brillo[a.i1] = 1; for (const j of NB[a.i1]) brillo[j] = .7; }
    dibuja(0);
    const cand = [...Array(n).keys()].sort((a, b) => SY[a] - SY[b]);
    let puestas = 0; for (const i of cand.filter((_, k) => k % 7 === 3)) { if (surge(i, 0, true)) puestas++; if (puestas >= (innerWidth < 900 ? 1 : 2)) break; }
    surgen.forEach(s => s.el.classList.add('ve'));
    new ResizeObserver(() => { monta(); dibuja(0); surgen.forEach(coloca); }).observe(caja);
    return;
  }
  // las imágenes de las piezas, precargadas sin prisa
  setTimeout(() => [...Object.values(IMG.movil), ...Object.values(IMG.atril), ...Object.values(IMG.fotos), ...TJ.flatMap(IMG.tarjeta)].forEach(src => { const i = new Image(); i.decoding = 'async'; i.src = src; }), 1200);
  // entrada: la red aparece de golpe y salen tres arcos casi a la vez
  t0 = performance.now(); for (let k = 0; k < 3; k++) { const a = lanzaArco(t0 + k * 160); }
  sigArco = t0 + 900; sigPieza = t0 + 600;
  let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { monta(); if (document.body.classList.contains('c-fuera') || document.body.classList.contains('parado')) dibuja(performance.now()); }, 100); }).observe(caja);
  MP.vigila(caja, arranca);
}));
})();

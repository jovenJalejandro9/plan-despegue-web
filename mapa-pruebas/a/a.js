/* Opción A · Se enciende.
   España en puntos (rejilla hexagonal). Cada cierto tiempo un punto cualquiera lanza una onda:
   los puntos que toca destellan y se quedan teñidos con el degradado de la marca, y allí aparece
   un aviso de la vida de un negocio. El mapa se va llenando de color: crece, sin marcar dónde. */
(() => {
const { $, quieto } = MP;
const caja = $('.a-caja'), cv = $('.a-lienzo'), ctx = cv.getContext('2d'), capaAv = $('.a-avisos');
const BASE = [203, 212, 225];
const STOPS = [[0, [49, 210, 190]], [.42, [58, 91, 255]], [.76, [255, 46, 136]], [1, [255, 194, 26]]];
const grad = t => { t = Math.max(0, Math.min(1, t)); let i = 0; while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
  const [t0, a] = STOPS[i], [t1, b] = STOPS[i + 1], k = (t - t0) / (t1 - t0); return a.map((v, j) => v + (b[j] - v) * k); };

let G, W = 0, H = 0, dpr = 1, esc = 1, dots = [], N = 0, X, Y, R, F, FT, E, COL, ondas = [], t0 = 0, raf = 0, corre = false, ultimo = 0, sigOnda = 0, nAv = 0;

const dentro = (path, x, y) => ctx.isPointInPath(path, x, y);
function monta() {
  const r = caja.getBoundingClientRect(); if (!r.width) return;
  dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  esc = W / G.w;
  // los anillos como Path2D en coordenadas de la caja
  const path = new Path2D();
  for (const ring of G.esp) { ring.p.forEach(([x, y], i) => i ? path.lineTo(x * esc, y * esc) : path.moveTo(x * esc, y * esc)); path.closePath(); }
  const s = Math.max(5.2, W / (innerWidth < 900 ? 72 : 96)); // paso de la rejilla
  const pts = [];
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (let j = 0, y = s / 2; y < H; j++, y += s * .866) for (let x = (j % 2) * s / 2 + s / 4; x < W; x += s) if (dentro(path, x, y)) pts.push([x, y]);
  // las islas pequeñas también tienen su punto
  for (const ring of G.esp) { const xs = ring.p.map(p => p[0] * esc), ys = ring.p.map(p => p[1] * esc);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    if (!pts.some(([x, y]) => Math.abs(x - cx) < s * .9 && Math.abs(y - cy) < s * .9)) pts.push([cx, cy]); }
  const viejoF = F, viejoN = N;
  N = pts.length; X = new Float32Array(N); Y = new Float32Array(N); F = new Float32Array(N); FT = new Float32Array(N); E = new Float32Array(N); COL = new Array(N);
  R = s * .3;
  const ang = -.42; // el degradado cruza España de suroeste a noreste
  const ca = Math.cos(ang), sa = Math.sin(ang);
  let mn = Infinity, mx = -Infinity; const pr = pts.map(([x, y]) => x * ca + y * sa); pr.forEach(v => { mn = Math.min(mn, v); mx = Math.max(mx, v); });
  pts.forEach(([x, y], i) => { X[i] = x; Y[i] = y; COL[i] = grad((pr[i] - mn) / (mx - mn)); if (viejoF && viejoN) { F[i] = FT[i] = viejoF[Math.floor(i / N * viejoN)] || 0; } });
  // el recuadro de Canarias
  const [bx0, by0, bx1, by1] = G.can; caja._can = [bx0 * esc, by0 * esc, (bx1 - bx0) * esc, (by1 - by0) * esc];
  if (quieto) { for (let i = 0; i < N; i++) F[i] = FT[i] = .55 + .45 * Math.random(); }
  pinta(0);
}

function pinta(t) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
  // recuadro de Canarias: solo dos esquinas, como un encuadre
  const [cx, cy, cw, ch] = caja._can, L = 12;
  ctx.strokeStyle = 'rgba(16,34,58,.22)'; ctx.lineWidth = 1.2; ctx.beginPath();
  for (const [x, y, sx, sy] of [[cx, cy, 1, 1], [cx + cw, cy, -1, 1], [cx, cy + ch, 1, -1], [cx + cw, cy + ch, -1, -1]]) { ctx.moveTo(x + sx * L, y); ctx.lineTo(x, y); ctx.lineTo(x, y + sy * L); }
  ctx.stroke();
  const rev = Math.min(1, t / 900); // entrada: los puntos aparecen de oeste a este
  for (let i = 0; i < N; i++) {
    const a = quieto ? 1 : Math.max(0, Math.min(1, rev * 1.6 - X[i] / W * .6));
    if (a <= 0) continue;
    const f = F[i], e = E[i], c = COL[i];
    const r = R * (0.82 + f * .3 + e * .9) * (0.6 + a * .4);
    if (e > .04) { ctx.globalAlpha = e * .22; ctx.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`; ctx.beginPath(); ctx.arc(X[i], Y[i], r * 2.4, 0, 6.283); ctx.fill(); }
    const k = Math.min(1, f + e * .6);
    ctx.globalAlpha = a;
    ctx.fillStyle = `rgb(${(BASE[0] + (c[0] - BASE[0]) * k) | 0},${(BASE[1] + (c[1] - BASE[1]) * k) | 0},${(BASE[2] + (c[2] - BASE[2]) * k) | 0})`;
    ctx.beginPath(); ctx.arc(X[i], Y[i], r, 0, 6.283); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function onda(now) {
  // un punto cualquiera: el mapa no señala zonas reales
  const i = Math.floor(Math.random() * N);
  const llenas = F.reduce((s, v) => s + (v > .5), 0) / N;
  const Rmax = (innerWidth < 900 ? 55 : 80) + Math.random() * (innerWidth < 900 ? 60 : 110);
  ondas.push({ x: X[i], y: Y[i], t: now, R: Rmax, deja: llenas < .82, v: new Uint8Array(N) });
  if (nAv++ % 2 === 0 || innerWidth >= 900) aviso(X[i], Y[i]);
}

function aviso(x, y, fijo) {
  const vivos = capaAv.querySelectorAll('.a-av:not(.va)');
  if (vivos.length >= (innerWidth < 900 ? 1 : 2)) return;
  // que no caiga encima de otra pieza ni se salga
  const m = 110; x = Math.max(m, Math.min(W - m, x)); y = Math.max(70, y);
  for (const v of vivos) if (Math.abs(parseFloat(v.style.left) - x) < 200 && Math.abs(parseFloat(v.style.top) - y) < 70) return;
  // ni encima de las piezas (caja aproximada del aviso: 220 × 56 sobre el punto)
  const cr = caja.getBoundingClientRect(), av = { l: cr.left + x - 115, r: cr.left + x + 115, t: cr.top + y - 76, b: cr.top + y - 10 };
  for (const p of caja.querySelectorAll('.a-p')) { const r = p.getBoundingClientRect(); if (!r.width) continue; if (av.l < r.right && av.r > r.left && av.t < r.bottom && av.b > r.top) return; }
  const a = MP.AVISOS[(aviso.n = ((aviso.n ?? -1) + 1) % MP.AVISOS.length)];
  const el = document.createElement('div'); el.className = 'a-av'; el.style.left = x + 'px'; el.style.top = y + 'px';
  el.innerHTML = MP.aviso(a); capaAv.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('ve')));
  if (!fijo) setTimeout(() => { el.classList.add('va'); setTimeout(() => el.remove(), 400); }, 3200);
}

function paso(now) {
  raf = requestAnimationFrame(paso);
  const dt = Math.min(64, now - (ultimo || now)); ultimo = now;
  const t = now - t0;
  if (t > 900 && now > sigOnda) { onda(now); sigOnda = now + 1500 + Math.random() * 900; }
  const dec = Math.exp(-dt / 520);
  for (let i = 0; i < N; i++) { E[i] *= dec; if (F[i] < FT[i]) F[i] += Math.min(FT[i] - F[i], dt / 900); }
  for (let k = ondas.length - 1; k >= 0; k--) {
    const o = ondas[k], rr = (now - o.t) * .24, ancho = 16;
    if (rr > o.R + ancho) { ondas.splice(k, 1); continue; }
    for (let i = 0; i < N; i++) { const d = Math.hypot(X[i] - o.x, Y[i] - o.y); if (!o.v[i] && Math.abs(d - rr) < ancho * .5 && d < o.R) { o.v[i] = 1;
      const fuerza = 1 - d / o.R; E[i] = Math.max(E[i], .35 + .65 * fuerza);
      if (o.deja && Math.random() < .05 + fuerza * .22) FT[i] = Math.max(FT[i], .45 + .55 * fuerza); } }
  }
  pinta(t);
}

const arranca = v => { corre = v; caja.classList.toggle('a-fuera', !v); if (v && !quieto) { ultimo = 0; if (!t0) t0 = performance.now(); raf = requestAnimationFrame(paso); } else cancelAnimationFrame(raf); };

MP.despues(() => MP.geo().then(g => {
  G = g; caja.style.setProperty('--ar', (g.w / g.h).toFixed(4));
  requestAnimationFrame(() => {
    monta(); caja.classList.add('a-listo');
    if (quieto) { aviso(W * .42, H * .38, 1); if (innerWidth >= 900) aviso(W * .6, H * .62, 1); capaAv.querySelectorAll('.a-av').forEach(e => e.classList.add('ve')); return; }
    MP.vigila($('#mapa'), arranca);
  });
  let rt; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(() => { monta(); }, 120); }).observe(caja);
}));
})();

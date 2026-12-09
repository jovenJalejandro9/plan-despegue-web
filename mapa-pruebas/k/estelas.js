/* Opción K: copia de comun/estelas.js con arcos altos (e.alto: el control sube sobre el punto más alto) y o.debajo(ctx) para pintar el suelo.
   Mapa-pruebas · ronda 4: estelas que viajan de un sitio a otro (ventas, clientes, movimiento).
   Cometa sobre un arco: cabeza con brillo y cola que se afina y se apaga; al llegar, anillo de impacto.
   Canvas 2D encima del mapa (mismo tamaño). Sin bucle propio: la opción llama a E.paso(now) en cada fotograma.

   const E = ESTELAS.crea({ canvas })
   E.lanza({ de: [x, y], a: [x, y], color: '#3A5BFF', dur: 1400, curva: .3, ancho: 2.6, cola: .4,
             alLlegar(x, y), anillo: true, sube: 1 })   // sube: 1 el arco se curva hacia arriba, -1 hacia abajo
   E.paso(now)  ·  E.monta()  ·  E.vacia()  ·  E.activas() */
(() => {
const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const eio = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const eo = t => 1 - (1 - t) ** 3;

function crea(o) {
  const cv = o.canvas, x = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, vivas = [], anillos = [];
  function monta() { const r = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  monta(); new ResizeObserver(monta).observe(cv);

  const lanza = e => {
    const [x0, y0] = e.de, [x1, y1] = e.a, dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1;
    let nx = -dy / d, ny = dx / d; if (ny * (e.sube ?? 1) > 0) { nx = -nx; ny = -ny; }
    const k = d * (e.curva ?? .3);
    const ccx = e.alto != null ? (x0 + x1) / 2 : (x0 + x1) / 2 + nx * k, ccy = e.alto != null ? Math.min(y0, y1) - e.alto : (y0 + y1) / 2 + ny * k;
    vivas.push({ ...e, x0, y0, x1, y1, cx: ccx, cy: ccy, t: e.t0 || performance.now(), dur: e.dur || 1400, c: rgb(e.color || '#3A5BFF'), llego: false });
    if (e.salida !== false) anillos.push({ x: x0, y: y0, c: rgb(e.color || '#3A5BFF'), t: performance.now(), R: 14, dur: 520, a: .5 });
  };
  const B = (s, t) => { const u = 1 - t; return [u * u * s.x0 + 2 * u * t * s.cx + t * t * s.x1, u * u * s.y0 + 2 * u * t * s.cy + t * t * s.y1]; };

  function paso(now) {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
    x.lineCap = 'round'; o.debajo && o.debajo(x, W, H, now);
    for (let k = vivas.length - 1; k >= 0; k--) {
      const s = vivas[k], p = (now - s.t) / s.dur;
      if (p < 0) continue;
      const th = eio(Math.min(1, p)), cola = s.cola ?? .4;
      const tr = p > 1 ? Math.min(1, (p - 1) * s.dur / 360) : 0;  // la cola se recoge al llegar
      const tc = Math.max(0, th - cola * (1 - eo(tr)));
      if (p >= 1 && !s.llego) { s.llego = true; if (s.anillo !== false) anillos.push({ x: s.x1, y: s.y1, c: s.c, t: now, R: s.R || 46, dur: 820, a: .8 }); s.alLlegar && s.alLlegar(s.x1, s.y1); }
      if (tr >= 1) { vivas.splice(k, 1); continue; }
      const n = 30, aw = s.ancho || 2.6, [r, g, b] = s.c;
      let [px, py] = B(s, tc);
      for (let j = 1; j <= n; j++) {
        const t = tc + (th - tc) * j / n, [qx, qy] = B(s, t), f = j / n;
        x.strokeStyle = `rgba(${r},${g},${b},${(f ** 1.5 * .95).toFixed(3)})`; x.lineWidth = aw * (.25 + .75 * f);
        x.beginPath(); x.moveTo(px, py); x.lineTo(qx, qy); x.stroke(); px = qx; py = qy;
      }
      if (!tr) {
        const [hx, hy] = B(s, th), gr = x.createRadialGradient(hx, hy, 0, hx, hy, aw * 7);
        gr.addColorStop(0, `rgba(${r},${g},${b},.55)`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
        x.fillStyle = gr; x.beginPath(); x.arc(hx, hy, aw * 7, 0, 7); x.fill();
        x.fillStyle = '#fff'; x.beginPath(); x.arc(hx, hy, aw * 1.15, 0, 7); x.fill();
        x.strokeStyle = `rgb(${r},${g},${b})`; x.lineWidth = 1.4; x.stroke();
      }
    }
    for (let k = anillos.length - 1; k >= 0; k--) {
      const a = anillos[k], p = Math.max(0, (now - a.t) / a.dur); if (p >= 1) { anillos.splice(k, 1); continue; }
      const [r, g, b] = a.c;
      x.strokeStyle = `rgba(${r},${g},${b},${(a.a * (1 - p) ** 1.6).toFixed(3)})`; x.lineWidth = 2.2 * (1 - p) + .6;
      x.beginPath(); x.ellipse(a.x, a.y, a.R * eo(p), a.R * eo(p) * (o.aplasta ?? 1), 0, 0, 7); x.stroke();
    }
  }
  return { lanza, paso, monta, vacia: () => { vivas = []; anillos = []; x.clearRect(0, 0, cv.width, cv.height); }, activas: () => vivas.length };
}
window.KEST = { crea };
})();

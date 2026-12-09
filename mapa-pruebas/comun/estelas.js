/* Mapa-pruebas · ronda 4: estelas que viajan de un sitio a otro (ventas, clientes, movimiento).
   Cometa sobre un arco: cabeza con brillo y cola que se afina y se apaga; al llegar, anillo de impacto.
   Canvas 2D encima del mapa (mismo tamaño). Sin bucle propio: la opción llama a E.paso(now) en cada fotograma.

   const E = ESTELAS.crea({ canvas })
   E.lanza({ de: [x, y], a: [x, y], color: '#3A5BFF', dur: 1400, curva: .3, ancho: 2.6, cola: .4,
             alLlegar(x, y), anillo: true, sube: 1 })   // sube: 1 el arco se curva hacia arriba, -1 hacia abajo
   Opcionales (no cambian nada si no se pasan): suave: true (sin cabeza brillante: un punto pequeño y tenue, cola que se
   desvanece más suave y se recoge despacio), alfa: 0..1 (opacidad de la estela), recoge: ms que tarda la cola en recogerse al llegar, perfil: exponente del desvanecido de la cola con suave (2.4).
   En crea(): dprMax (2 por defecto) limita la densidad del lienzo; ctx y dpr() dejan pintar encima (tras paso) en el mismo lienzo
   E.paso(now)  ·  E.monta()  ·  E.vacia()  ·  E.activas() */
(() => {
const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const eio = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const eo = t => 1 - (1 - t) ** 3;

function crea(o) {
  const cv = o.canvas, x = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, vivas = [], anillos = [], brillos = [];
  function monta() { const r = cv.getBoundingClientRect(); dpr = Math.min(o.dprMax || 2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  monta(); new ResizeObserver(monta).observe(cv);

  const lanza = e => {
    const [x0, y0] = e.de, [x1, y1] = e.a, dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy) || 1;
    let nx = -dy / d, ny = dx / d; if (ny * (e.sube ?? 1) > 0) { nx = -nx; ny = -ny; }
    const k = d * (e.curva ?? .3);
    vivas.push({ ...e, x0, y0, x1, y1, cx: (x0 + x1) / 2 + nx * k, cy: (y0 + y1) / 2 + ny * k, t: e.t0 || performance.now(), dur: e.dur || 1400, c: rgb(e.color || '#3A5BFF'), llego: false });
    if (e.salida !== false) anillos.push({ x: x0, y: y0, c: rgb(e.color || '#3A5BFF'), t: performance.now(), R: 14, dur: 520, a: .5 });
  };
  const B = (s, t) => { const u = 1 - t; return [u * u * s.x0 + 2 * u * t * s.cx + t * t * s.x1, u * u * s.y0 + 2 * u * t * s.cy + t * t * s.y1]; };

  function paso(now) {
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
    x.lineCap = 'round';
    for (let k = vivas.length - 1; k >= 0; k--) {
      const s = vivas[k], p = (now - s.t) / s.dur;
      if (p < 0) continue;
      const th = eio(Math.min(1, p)), cola = s.cola ?? .4;
      const tr = p > 1 ? Math.min(1, (p - 1) * s.dur / (s.recoge || (s.suave ? 900 : 360))) : 0;  // la cola se recoge al llegar
      const tc = Math.max(0, th - cola * (1 - eo(tr)));
      if (p >= 1 && !s.llego) { s.llego = true; if (s.anillo !== false) anillos.push({ x: s.x1, y: s.y1, c: s.c, t: now, R: s.R || 46, dur: 820, a: .8 }); s.alLlegar && s.alLlegar(s.x1, s.y1); }
      if (tr >= 1) { vivas.splice(k, 1); continue; }
      const n = 30, aw = s.ancho || 2.6, [r, g, b] = s.c;
      let [px, py] = B(s, tc);
      for (let j = 1; j <= n; j++) {
        const t = tc + (th - tc) * j / n, [qx, qy] = B(s, t), f = j / n;
        x.strokeStyle = `rgba(${r},${g},${b},${((s.suave ? f ** (s.perfil ?? 2.4) : f ** 1.5) * .95 * (s.alfa ?? 1) * (s.suave ? 1 - tr : 1)).toFixed(3)})`; x.lineWidth = aw * (.25 + .75 * f);
        x.beginPath(); x.moveTo(px, py); x.lineTo(qx, qy); x.stroke(); px = qx; py = qy;
      }
      if (!tr && s.suave) {
        const [hx, hy] = B(s, th); x.fillStyle = `rgba(${r},${g},${b},${(.45 * (s.alfa ?? 1)).toFixed(3)})`; x.beginPath(); x.arc(hx, hy, aw * .9, 0, 7); x.fill();
      } else if (!tr) {
        const [hx, hy] = B(s, th), gr = x.createRadialGradient(hx, hy, 0, hx, hy, aw * 7);
        gr.addColorStop(0, `rgba(${r},${g},${b},.55)`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
        x.fillStyle = gr; x.beginPath(); x.arc(hx, hy, aw * 7, 0, 7); x.fill();
        x.fillStyle = '#fff'; x.beginPath(); x.arc(hx, hy, aw * 1.15, 0, 7); x.fill();
        x.strokeStyle = `rgb(${r},${g},${b})`; x.lineWidth = 1.4; x.stroke();
      }
    }
    for (let k = brillos.length - 1; k >= 0; k--) {   // brillo tenue (opcional, solo si alguien llama a brillo())
      const g = brillos[k], p = Math.max(0, (now - g.t) / g.dur); if (p >= 1) { brillos.splice(k, 1); continue; }
      const a = g.a * Math.sin(Math.PI * Math.min(1, p * 1.6)) ** .7 * (1 - p), R = g.R * (.7 + .3 * eo(p)), gr = x.createRadialGradient(g.x, g.y, 0, g.x, g.y, R);
      gr.addColorStop(0, `rgba(255,255,255,${a.toFixed(3)})`); gr.addColorStop(.35, `rgba(${g.c},${(a * .6).toFixed(3)})`); gr.addColorStop(1, `rgba(${g.c},0)`);
      x.fillStyle = gr; x.beginPath(); x.arc(g.x, g.y, R, 0, 7); x.fill();
    }
    for (let k = anillos.length - 1; k >= 0; k--) {
      const a = anillos[k], p = Math.max(0, (now - a.t) / a.dur); if (p >= 1) { anillos.splice(k, 1); continue; }
      const [r, g, b] = a.c;
      x.strokeStyle = `rgba(${r},${g},${b},${(a.a * (1 - p) ** 1.6).toFixed(3)})`; x.lineWidth = 2.2 * (1 - p) + .6;
      x.beginPath(); x.ellipse(a.x, a.y, a.R * eo(p), a.R * eo(p) * (o.aplasta ?? 1), 0, 0, 7); x.stroke();
    }
  }
  const brillo = (bx, by, op = {}) => brillos.push({ x: bx, y: by, t: performance.now(), dur: op.dur || 760, R: op.R || 16, a: op.a ?? .55, c: rgb(op.color || '#AAB4C8').join(',') });
  return { lanza, paso, monta, brillo, ctx: x, dpr: () => dpr, vacia: () => { vivas = []; anillos = []; brillos = []; x.clearRect(0, 0, cv.width, cv.height); }, activas: () => vivas.length + brillos.length };
}
window.ESTELAS = { crea };
})();

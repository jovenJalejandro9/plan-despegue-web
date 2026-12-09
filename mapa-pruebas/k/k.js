/* Opción K · «España suena» (ecualizador vivo).
   España tumbada como un suelo visto desde una cámara baja que respira. Cada punto es una columna de su color:
   la altura se lee como un ecualizador en 3D sobre el país. Un pulso suave recorre España al compás.
   Las estelas vuelan en arcos altos; al aterrizar, las columnas de alrededor saltan como un pico de volumen
   y sube desde el suelo una pieza (máscara de abajo arriba) con su aviso. Después llega otra estela de un
   cliente a esa pieza y salta su aviso del día a día. Un solo aviso a la vez.
   Intro de marca: las 4 franjas del logo (agua, azul, rosa, amarillo) se levantan de oeste a este. */
(() => {
const { $, quieto } = MP;
const escena = $('.k-escena'), capa = $('.k-piezas'), capaAv = $('.k-avisos'), txt = $('.mp-txt');
const RAD = Math.PI / 180;

MP.despues(() => MP.geo().then(G => {
  const u0 = 402, v0 = 279;
  /* Canarias: en su recuadro, en el mismo suelo, delante a la izquierda (al suroeste) */
  // escritorio: bajo el oeste de Andalucía; móvil: bajo Murcia (a la izquierda va el indicador de desplazar)
  let cx0 = 110, kc = .6, CAJA = [];
  const CX = x => cx0 + (x - 16) * kc, CY = y => 600 + (y - 587) * kc;
  let tilt = 0, giro = 0, geo = {};
  const coloca = (W, H) => {
    const m = W < 900;
    const s = m ? Math.min(W * .94, H * 1.45) / 696 : Math.min(W * .56, H * 1.25, 980) / 696;
    const th0 = (m ? 40 : 54) * RAD, f = m ? 1100 : 1500;
    const cx = m ? W * .5 : W * .69, cy = m ? H * .47 : H * .42;
    cx0 = m ? 470 : 110; kc = m ? .5 : .6; CAJA = [cx0 - 16, 586, cx0 + 335 * kc + 16, 600 + 119 * kc + 12];
    const pr = (u, v) => { const th = th0 + tilt, ct = Math.cos(th), st = Math.sin(th), cg = Math.cos(giro), sg = Math.sin(giro);
      const a = u * cg - v * sg, b = u * sg + v * cg, p = f / (f - b * st); return [cx + a * p, cy + b * ct * p, p]; };
    geo = { m, s, pr, W, H };
    return { paso: +((m ? 5.4 : 7.2) / s).toFixed(2), radio: m ? 1.3 : 1.85, alto: m ? 14 : 24,
      f: (x, y, c) => c ? pr((CX(x) - u0) * s, (CY(y) - v0) * s) : pr((x - u0) * s, (y - v0) * s) };
  };
  const banda = gx => Math.max(0, Math.min(3, Math.floor((gx - 54) / 696 * 4)));
  const ecuQuieto = (gx, gy) => { const w = .5 + .5 * Math.sin(gx * .045 + 1.2 * Math.sin(gy * .02)); return .55 * w * w * w; };

  let E = null;
  const P = KOLAS.crea({ canvas: $('.k-puntos'), geo: G, coloca, quieto, vivo: true, entrada: 1300,
    base: '#C3CCDA', tinte: .38, halo: .55, olvido: 9000, introAlto: 2.5, sombra: [.62, .3],
    retraso: (gx, gy, sx, sy, can) => can ? .02 + (gx - 16) / 335 * .12 : .06 + (gx - 54) / 696 * .8 + Math.random() * .05,
    colorIntro: (gx, gy, sx, sy, can) => KOLAS.MARCA[can ? 0 : banda(gx)],
    pulso: { ms: 700, A: 1.05, l: 190, v: .0011 },
    ambiente: { cada: 3400, R: 150, A: .55, deja: .05 },
    quietoAlto: ecuQuieto,
    antes: now => { tilt = 2.6 * RAD * Math.sin(now / 5200); giro = 1.4 * RAD * Math.sin(now / 8300 + 1); },
    cada: now => E && E.paso(now) });
  if (!P) return;

  /* el recuadro de Canarias, dibujado en el suelo (tumbado con el mapa) */
  const suelo = x => {
    if (!geo.pr) return; const s = geo.s, c = [[CAJA[0], CAJA[1]], [CAJA[2], CAJA[1]], [CAJA[2], CAJA[3]], [CAJA[0], CAJA[3]]].map(([a, b]) => geo.pr((a - u0) * s, (b - v0) * s));
    x.save(); x.beginPath(); c.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath();
    x.fillStyle = 'rgba(16,34,58,.025)'; x.fill(); x.strokeStyle = 'rgba(16,34,58,.16)'; x.lineWidth = 1; x.setLineDash([3, 4]); x.stroke(); x.restore();
  };
  E = KEST.crea({ canvas: $('.k-estelas'), aplasta: .42, debajo: suelo });
  P.monta();

  /* ===== Piezas ===== */
  const ORDEN = ['marca:flor', 'movil:flor', 'atril:flor-resena', 'post:flor', 'ficha:flor', 'atril:cuba-carta', 'movil:dulce', 'atril:argania-whatsapp',
    'tarjeta:flor', 'atril:sabuesos-cita', 'ficha:argania', 'atril:flor-navidad', 'movil:sabuesos', 'atril:dulce-encargo', 'ficha:cuba', 'movil:optica', 'post:flor', 'movil:vet', 'ficha:sabuesos'];
  // ancho base (escritorio, móvil), escala y alto/ancho de cada tipo
  const DIM = { movil: [224, 150, .8, .6, 2.1], atril: [196, 150, .96, .64, 1.52], post: [268, 200, .92, .6, 1.34], ficha: [304, 228, 1, .66, .96], marca: [352, 256, 1, .7, .76], tarjeta: [312, 238, .95, .64, .72] };
  const VIDA_EXTRA = { marca: ['Nuevo post con tu marca', 'Colores y letra de Floristería Verde', 'foto', 'redes'], tarjeta: ['Han escaneado tu tarjeta', 'El QR del reverso', 'qr', 'local'] };
  const rel = el => { const e = escena.getBoundingClientRect(), r = el.getBoundingClientRect(); return { l: r.left - e.left, t: r.top - e.top, r: r.right - e.left, b: r.bottom - e.top }; };
  const choca = (a, b, m = 0) => a.l < b.r + m && a.r > b.l - m && a.t < b.b + m && a.b > b.t - m;
  const medidas = spec => { const t = spec.split(':')[0], d = DIM[t], m = geo.m, w = (m ? d[1] : d[0]) * (m ? d[3] : d[2]); return { t, k: m ? d[3] : d[2], w, h: w * d[4] + (t === 'atril' ? 14 : 0) }; };

  let ultimo = null;
  /* dónde aterriza la estela y se planta la pieza: delante, a la derecha del texto, sin cortarse */
  function elige(d, fijo) {
    const W = P.W, H = P.H, m = geo.m, T = m ? null : rel(txt);
    // la pieza sube delante de la costa sur, a la derecha del recuadro de Canarias (escritorio) o a su izquierda (móvil)
    const cj = cajaPantalla();
    const x0 = m ? d.w / 2 + 12 : Math.max(T.r + d.w / 2 + 28, cj.r + d.w / 2 + 16), x1 = m ? Math.min(W - d.w / 2 - 12, cj.l - d.w / 2 + 40) : W - d.w / 2 - 50;
    const yMax = H - (m ? 48 : 26);
    // aterriza en la costa sur a esa altura de la pantalla; la pieza sube del suelo, delante
    const prueba = fx => { const x = x0 + (x1 - x0) * fx, c = P.costa(x, 10) || P.cerca(x, H * .6); const ay = yMax - (m ? 0 : Math.random() * 24); return ay - d.h < 10 ? null : [c[0], c[1], c[2], ay, x]; };
    if (fijo != null) return prueba(fijo) || prueba(.5);
    for (let k = 0; k < 30; k++) { const r = prueba(Math.random()); if (r && (!ultimo || Math.abs(r[0] - ultimo[0]) > Math.min(200, (x1 - x0) * .45))) return r; }
    return prueba(.5) || [W * .7, H * .7, 0, H * .9];
  }
  const cajaPantalla = () => { const s = geo.s, c = [[CAJA[0], CAJA[1]], [CAJA[2], CAJA[1]], [CAJA[2], CAJA[3]], [CAJA[0], CAJA[3]]].map(([a, b]) => geo.pr((a - u0) * s, (b - v0) * s));
    return { l: Math.min(...c.map(v => v[0])), r: Math.max(...c.map(v => v[0])), t: Math.min(...c.map(v => v[1])), b: Math.max(...c.map(v => v[1])) }; };
  function planta(spec, x, y, d, n) {
    const slot = document.createElement('div'); slot.className = 'k-slot'; slot.style.left = x + 'px'; slot.style.top = y + 'px'; slot.style.setProperty('--k', d.k);
    const nodo = ESC.pieza(spec, n); nodo.dataset.entra = 'mascara';
    slot.appendChild(nodo); capa.appendChild(slot); nodo._slot = slot;
    if (quieto) nodo.classList.add('ve'); else requestAnimationFrame(() => requestAnimationFrame(() => nodo.classList.add('ve')));
    return nodo;
  }
  function quita(nodo) { if (!nodo) return; nodo.classList.remove('ve'); nodo.classList.add('sale'); setTimeout(() => nodo._slot.remove(), 380); }

  let vivo = null;
  function aviso(nodo, datos, f, dura = 2500) {
    if (vivo) { const v = vivo; v.classList.add('va'); setTimeout(() => v.remove(), 320); vivo = null; }
    const el = document.createElement('div'); el.className = 'av'; el.innerHTML = ESC.avisoHTML(datos.slice(0, 3), f); capaAv.appendChild(el);
    const W = escena.clientWidth, H = escena.clientHeight, aw = el.offsetWidth, ah = el.offsetHeight, p = rel(nodo.querySelector('.pz-obj') || nodo);
    const T = geo.m ? null : rel(txt);
    const C = geo.m ? [[(W - aw) / 2, 8, '50%', '100%']] : [[p.r - 26, p.t + 18, '0%', '50%'], [p.l - aw + 26, p.t + 18, '100%', '50%'], [(p.l + p.r) / 2 - aw / 2, p.t - ah - 10, '50%', '100%'],
      [p.r - 26, p.t - ah * .4, '0%', '100%'], [(p.l + p.r) / 2 - aw / 2, p.t + 10, '50%', '0%']];
    let mejor = null, malo = Infinity;
    for (const [a, b, ox, oy] of C) {
      const x = Math.max(10, Math.min(W - aw - 10, a)), y = Math.max(10, Math.min(H - ah - 10, b)), r = { l: x, t: y, r: x + aw, b: y + ah };
      let coste = Math.abs(x - a) + Math.abs(y - b); if (T && choca(r, T, 16)) coste += 5000;
      if (coste < malo) { malo = coste; mejor = [x, y, ox, oy]; } if (!coste) break;
    }
    el.style.left = mejor[0] + 'px'; el.style.top = mejor[1] + 'px'; el.style.setProperty('--ox', mejor[2]); el.style.setProperty('--oy', mejor[3]);
    vivo = el;
    if (quieto) { el.classList.add('ve'); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('ve')));
    nodo.classList.add('brilla'); setTimeout(() => nodo.classList.remove('brilla'), 900);
    const yo = el; setTimeout(() => { if (vivo === yo) { yo.classList.add('va'); setTimeout(() => yo.remove(), 320); vivo = null; } }, dura);
  }

  /* estelas: arcos altos de un sitio a otro, desde lo alto de una columna */
  const C4 = ['#31D2BE', '#3A5BFF', '#FF2E88', '#FFC21A'];
  const origen = (x, y, lejos = 200) => { const r = P.puntoAlAzar((a, b) => Math.hypot(a - x, b - y) > lejos); return P.punto(r[2]); };
  const vuela = (de, a, color, dur, alLlegar, extra = {}) => { const d = Math.hypot(a[0] - de[0], a[1] - de[1]);
    E.lanza({ de, a, color, dur, alto: (geo.m ? 70 : 130) + d * .5, ancho: geo.m ? 2.2 : 3, cola: .45, R: geo.m ? 30 : 48, alLlegar, ...extra }); };
  /* el pico de volumen: las columnas de alrededor saltan y una onda de su color recorre el suelo */
  const pico = (x, y, color, fuerza = 1) => { const m = geo.m;
    P.golpe(x, y, 2.4 * fuerza, (m ? 46 : 84) * fuerza, color);
    P.onda(x, y, color, { R: (m ? 170 : 330) * fuerza, A: 1.5 * fuerza, vel: m ? .26 : .36, deja: .2 });
    setTimeout(() => P.onda(x, y, color, { R: (m ? 110 : 200) * fuerza, A: .9, vel: m ? .2 : .28, deja: .05 }), 220); };

  if (quieto) {
    const d = medidas('marca:flor'), [x, ly, , y, px] = elige(d, .45);
    P.quietas([{ x, y: ly, r: geo.m ? 26 : 48, A: .7, ancho: geo.m ? 8 : 13, color: '#3A5BFF' }, { x, y: ly, r: geo.m ? 60 : 120, A: .35, ancho: geo.m ? 8 : 13, color: '#FF2E88' }]);
    const nodo = planta('marca:flor', px, y, d, 0);
    const pintaArcos = () => { const cv = $('.k-estelas'), c = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, cv.width, cv.height); suelo(c); c.lineCap = 'round';
      [[.18, .25, C4[0]], [.35, .12, C4[2]], [.08, .62, C4[1]]].forEach(([fx, fy, col]) => { const [ax, ay] = P.cerca(P.W * (geo.m ? fx + .1 : .45 + fx * .5), P.H * (fy + .15)); const k = Math.min(ay, ly) - ((geo.m ? 70 : 130) + Math.hypot(x - ax, ly - ay) * .5);
        const g = c.createLinearGradient(ax, ay, x, ly); g.addColorStop(0, col + '00'); g.addColorStop(1, col);
        c.strokeStyle = g; c.lineWidth = geo.m ? 2 : 2.6; c.beginPath(); c.moveTo(ax, ay); c.quadraticCurveTo((ax + x) / 2, k, x, ly); c.stroke(); }); };
    setTimeout(() => { pintaArcos(); aviso(nodo, nodo._t.hecho, nodo._t.f); }, 80);
    return;
  }

  /* ===== El guion: estela → pico → pieza + aviso → un cliente llega → aviso del día a día → sale ===== */
  let n = 0, tms = [], corre = false, actual = null, sigAmb = 0, ambT = 0;
  const T = (fn, ms) => tms.push(setTimeout(fn, ms));
  function ciclo() {
    tms = [];
    const spec = ORDEN[n % ORDEN.length], d = medidas(spec), [x, y, , ay, px] = elige(d); n++;
    ultimo = [x, y];
    const probe = ESC.pieza(spec, n), f = probe._t.f, col = f === 'marca' ? '#3A5BFF' : ESC.FR[f][1];
    const llega = () => { pico(x, y, col, d.t === 'marca' ? 1.25 : 1);
      setTimeout(() => { actual = planta(spec, px, ay, d, n); T(() => aviso(actual, actual._t.hecho, actual._t.f), 620); }, 90); };
    if (d.t === 'marca') { // la marca llega con las cuatro franjas a la vez
      C4.forEach((c, k) => T(() => vuela(origen(x, y, 240), [x, y], c, 1250 - k * 60, k === 3 ? llega : null, { anillo: k === 3 }), k * 110));
    } else vuela(origen(x, y), [x, y], col, 1300, llega);
    // un cliente llega a la pieza: aviso del día a día
    T(() => { if (!actual) return; const v = actual._t.vida.length ? actual._t.vida[n % actual._t.vida.length] : VIDA_EXTRA[d.t]; if (!v) return;
      const c2 = ESC.FR[v[3]][1], nodo = actual;
      vuela(origen(x, y, 260), [x, y], c2, 1150, () => { if (actual !== nodo) return; P.golpe(x, y, 1.5, geo.m ? 34 : 56, c2); P.onda(x, y, c2, { R: geo.m ? 120 : 210, A: 1, vel: .3 }); aviso(nodo, v, v[3]); }); }, 4500);
    T(() => { quita(actual); actual = null; }, 8800);
    T(ciclo, 9150);
  }
  /* estelas de ambiente, sin texto: el país en movimiento */
  function ambiente() {
    const a = P.puntoAlAzar(), b = P.puntoAlAzar((x, y) => Math.hypot(x - a[0], y - a[1]) > 160 && (!actual || !choca({ l: x, t: y, r: x, b: y }, rel(actual.querySelector('.pz-obj')), 30)));
    const c = C4[Math.random() * 4 | 0];
    vuela(P.punto(a[2]), [b[0], b[1]], c, 1100 + Math.random() * 500, () => { P.golpe(b[0], b[1], 1.1, geo.m ? 26 : 40, c); P.onda(b[0], b[1], c, { R: geo.m ? 80 : 130, A: .8, deja: .1 }); }, { ancho: geo.m ? 1.6 : 2, anillo: true, R: geo.m ? 20 : 30 });
    ambT = setTimeout(ambiente, 1500 + Math.random() * 1300);
  }
  MP.vigila($('#mapa'), v => {
    P.corre(v); if (v === corre) return; corre = v;
    tms.forEach(clearTimeout); clearTimeout(ambT); escena.classList.toggle('pz-fuera', !v);
    if (v) { quita(actual); actual = null; tms = [setTimeout(ciclo, n ? 500 : 1150)]; ambT = setTimeout(ambiente, n ? 900 : 2600); }
  });
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (!corre) return; tms.forEach(clearTimeout); quita(actual); actual = null; if (vivo) { vivo.remove(); vivo = null; } E.vacia(); tms = [setTimeout(ciclo, 400)]; }, 250); });
}));
})();

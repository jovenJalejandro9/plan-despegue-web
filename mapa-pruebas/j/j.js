/* Versión J · «La D despega Floristería Verde».
   1. Intro de marca (≤1,5 s): los puntos nacen formando la D del favicon (4 zonas de color) y vuelan cada uno a su sitio
      en España con trayectoria curva y un muelle al llegar; una ola los asienta en relieve.
   2. La lámina de marca de Floristería Verde entra sobre España con un muelle.
   3. De la lámina salen estelas; en cada llegada se despliega una pieza de la misma marca (constelación).
   4. Avisos de vida: una estela desde cualquier punto del mapa llega a la pieza (clientes que llegan) + ola + aviso.
   5. Todo se recoge en orden inverso hacia la lámina y vuelve a empezar con otro reparto. */
(() => {
const { $, quieto } = MP;
const FC = { web: '#3A5BFF', google: '#31D2BE', redes: '#FFC21A', local: '#FF2E88', marca: '#3A5BFF' };
const MARCA = ['#31D2BE', '#3A5BFF', '#FF2E88', '#FFC21A'];
const movil = () => innerWidth < 900;
const espera = ms => new Promise(r => setTimeout(r, ms));
const baraja = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* Piezas de Floristería Verde: forma (para el reparto), ancho que queremos en pantalla, efecto de entrada y avisos de vida */
const PZ = {
  movil: { spec: 'movil:flor', forma: 'alta', w: 108, m: 90, entra: 'despliega',
    vida: [['Pedido por WhatsApp', '«¿Me preparas un ramo para hoy?»', 'mensaje', 'web'], ['Pedido desde tu web', 'Recoger hoy a las 18:00', 'bolsa', 'web']] },
  ficha: { spec: 'ficha:flor', forma: 'ancha', w: 170, m: 166, entra: 'mascara',
    vida: [['Nueva reseña ★★★★★', '«Ramos preciosos y a su hora»', 'estrella', 'google'], ['Llamada desde Google', 'Hace un momento', 'telefono', 'google']] },
  post: { spec: 'post:flor', forma: 'post', w: 128, m: 122, entra: 'rebote',
    vida: [['Nuevo post en Instagram', 'Ramos de Navidad, desde 40 €', 'foto', 'redes'], ['Te han escrito por Instagram', '«¿Hacéis envíos a casa?»', 'mensaje', 'redes']] },
  tarjeta: { spec: 'tarjeta:flor', forma: 'ancha', w: 156, m: 168, entra: 'despliega', vida: [] },
  resena: { spec: 'atril:flor-resena', forma: 'alta', w: 136, m: 122, entra: 'cae',
    vida: [['Nueva reseña ★★★★★', 'Desde el QR del mostrador', 'estrella', 'google']] },
  navidad: { spec: 'atril:flor-navidad', forma: 'alta', w: 136, m: 122, entra: 'despliega',
    vida: [['Han visto tus ofertas de Navidad', 'Desde el QR del escaparate', 'qr', 'local']] }
};
/* ancho base de cada pieza en grande.css (escritorio / móvil): escalamos el slot para no romper sus textos */
const BASE = { movil: [224, 150], atril: [196, 150], post: [268, 200], tarjeta: [312, 238], ficha: [304, 228], marca: [352, 256] };

/* Escritorio: huecos alrededor de la lámina, en px de una escena de referencia 1280×700 (relativos a la lámina) */
const HUECOS = {
  alta: [[-245, 40], [-75, 250], [95, 250]],
  ancha: [[-40, -205], [244, -60], [250, 170]],
  post: [[244, -60], [250, 170]]
};

MP.despues(() => MP.geo().then(G => {
  const escena = $('.j-escena'), capa = $('.j-capa'), txt = $('.mp-txt');
  const PB = [54, 6, 750, 552], CB = [16, 587, 351, 706];

  /* ===== La D del favicon (caja 64×64) ===== */
  const dentroD = (x, y) => {
    const fuera = (x >= 12 && x <= 34 && y >= 8 && y <= 56) || (x > 34 && (x - 34) ** 2 + (y - 32) ** 2 <= 576);
    const hueco = (x >= 22 && x <= 34 && y >= 18 && y <= 46) || (x > 34 && (x - 34) ** 2 + (y - 32) ** 2 <= 196);
    return fuera && !hueco;
  };
  const colorD = (x, y) => {
    if (x < 22 && y >= 30) return 0;                         // agua abajo-izquierda
    if (x >= 22 && x < 32 && y >= 46) return 1;              // azul abajo
    if ((x <= 34 && y < 32) || (x > 34 && y < 32 - (x - 34) * 13.7 / 37.6)) return 2;  // rosa arriba
    return 3;                                                // amarillo en el arco
  };
  const muestraD = n => {  // n puntos en rejilla hexagonal dentro de la D
    let lo = .2, hi = 3, pts = [];
    const gen = d => { const o = []; for (let j = 0, y = 8 + d / 2; y < 56; j++, y += d * .866) for (let x = 12 + (j & 1) * d / 2 + d / 4; x < 58; x += d) if (dentroD(x, y)) o.push([x, y]); return o; };
    for (let k = 0; k < 26; k++) { const m = (lo + hi) / 2, p = gen(m); if (p.length >= n) { lo = m; pts = p; } else hi = m; }
    if (pts.length < n) pts = gen(lo);
    while (pts.length > n) pts.splice(Math.random() * pts.length | 0, 1);
    return pts;
  };

  /* ===== La rejilla de España (la misma que hace OLAS) para asignar a cada punto su sitio en la D ===== */
  const cx2 = document.createElement('canvas').getContext('2d');
  const anillos = G.esp.map(r => { const p = new Path2D(); r.p.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); p.closePath(); return { p, can: r.can, pts: r.p }; });
  const rejilla = paso => { const out = [];
    for (const A of anillos) { const xs = A.pts.map(p => p[0]), ys = A.pts.map(p => p[1]);
      const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); let n = 0;
      const j0 = Math.floor(y0 / (paso * .866)), j1 = Math.ceil(y1 / (paso * .866));
      for (let j = j0; j <= j1; j++) { const y = j * paso * .866, off = (j & 1) * paso / 2;
        for (let x = Math.floor(x0 / paso) * paso + off; x <= x1; x += paso) if (cx2.isPointInPath(A.p, x, y)) { out.push([x, y, A.can ? 1 : 0]); n++; } }
      if (!n) out.push([(x0 + x1) / 2, (y0 + y1) / 2, A.can ? 1 : 0]); }
    return out; };
  const clave = (x, y, c) => Math.round(Math.fround(x) * 8) + '|' + Math.round(Math.fround(y) * 8) + '|' + (c ? 1 : 0);

  /* ===== Intro: reloj y curva de vuelo ===== */
  let tIntro = 0, introHecha = quieto, M = null;  // M: mapa clave -> vuelo
  const HOLD = 380, VUELO = 820, RET = 260;
  const sale = t => { const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; };  // easeOutBack: muelle al llegar

  const coloca = (W, H) => {
    const m = W < 900;
    const s = m ? Math.min(W * .92 / 696, H * .74 / 546) : Math.min(H * .86 / 546, W * .52 / 696);
    const cx = m ? W * .5 : W * .715, cy = m ? H * .45 : H * .48;
    const ox = cx - 402 * s, oy = cy - 279 * s, kc = s * .5;
    const cxc = ox + (m ? 20 : 54) * s - CB[0] * kc, cyc = oy + 552 * s + (m ? 6 : 12) * s;   // Canarias abajo a la izquierda, bajo Portugal
    const fin = (x, y, c) => c ? [cxc + x * kc, cyc + (y - CB[1]) * kc, .9] : [ox + x * s, oy + y * s, 1];
    const paso = +((m ? 6.2 : 7.6) / s).toFixed(2);
    const L = { paso, radio: m ? 1.75 : 2.3, alto: m ? 9 : 13, s, cx, cy, ox, oy, m };
    if (quieto) { L.f = fin; return L; }
    /* la D: tan alta como España, en su centro */
    const pts = rejilla(paso).map(([x, y, c]) => { const [sx, sy] = fin(x, y, c); return { x, y, c, sx, sy }; });
    const Dh = 546 * s * (m ? .9 : .94), kD = Dh / 48, dcx = cx - 35 * kD + (m ? 0 : 10), dcy = cy - 32 * kD;
    const dp = muestraD(pts.length).map(([x, y]) => ({ x: dcx + x * kD, y: dcy + y * kD, col: colorD(x, y), ry: y }));
    /* emparejar por filas: arriba de la D → arriba de España, y dentro de cada fila de izquierda a derecha */
    const A = pts.slice().sort((a, b) => a.sy - b.sy), B = dp.slice().sort((a, b) => a.y - b.y);
    const fila = Math.max(8, Math.round(Math.sqrt(A.length) * .9));
    M = new Map();
    for (let k = 0; k < A.length; k += fila) {
      const a = A.slice(k, k + fila).sort((p, q) => p.sx - q.sx), b = B.slice(k, k + fila).sort((p, q) => p.x - q.x);
      a.forEach((p, j) => { const d = b[j] || b[b.length - 1];
        const mx = (d.x + p.sx) / 2, my = (d.y + p.sy) / 2, dx = p.sx - d.x, dy = p.sy - d.y, dist = Math.hypot(dx, dy) || 1;
        const curva = .32 + Math.random() * .18;   // todas giran hacia el mismo lado: un remolino, no confeti
        M.set(clave(p.x, p.y, p.c), { x0: d.x, y0: d.y, cx: mx - dy / dist * dist * curva, cy: my + dx / dist * dist * curva,
          x1: p.sx, y1: p.sy, dl: HOLD + (d.ry - 8) / 48 * RET * .75 + Math.random() * RET * .25, col: OLAS.hex(MARCA[d.col]) }); });
    }
    L.f = (x, y, c) => {
      if (introHecha) return fin(x, y, c);
      const v = M.get(clave(x, y, c)); if (!v) return fin(x, y, c);
      const t = tIntro ? performance.now() - tIntro : 0, u = Math.max(0, Math.min(1, (t - v.dl) / VUELO));
      if (u <= 0) return [v.x0, v.y0, 1];
      const e = sale(u);
      if (e <= 1) { const w = 1 - e; return [w * w * v.x0 + 2 * w * e * v.cx + e * e * v.x1, w * w * v.y0 + 2 * w * e * v.cy + e * e * v.y1, 1]; }
      const k = (e - 1) * 2; return [v.x1 + (v.x1 - v.cx) * k, v.y1 + (v.y1 - v.cy) * k, 1];  // se pasa un poco y vuelve
    };
    return L;
  };

  let E = null;
  const opc = {
    canvas: $('.j-puntos'), geo: G, coloca, quieto, vivo: !quieto, entrada: 1500, introAlto: .25, tinte: .34, olvido: 26000,
    retraso: () => 0,
    colorIntro: (gx, gy, sx, sy) => { const v = M && M.get(clave(gx, gy, 0)) || M && M.get(clave(gx, gy, 1)); return v ? v.col : OLAS.hex('#3A5BFF'); },
    oleaje: { A: .12, l: 90, v: .0008 },
    ambiente: { cada: 3400, R: 190, A: .65, deja: .08 },
    quietas: [], halo: .55,
    cada: now => {
      if (!tIntro) tIntro = now;
      if (!introHecha && now - tIntro > HOLD + RET + VUELO + 40) { introHecha = true; opc.vivo = false; }
      E && E.paso(now);
    }
  };
  /* versión quieta: una ola congelada alrededor de la lámina */
  const P = OLAS.crea(opc);
  if (!P) return;
  E = ESTELAS.crea({ canvas: $('.j-estelas') });

  /* ===== Geometría de la escena ===== */
  const rel = el => { const e = escena.getBoundingClientRect(), r = el.getBoundingClientRect(); return { l: r.left - e.left, t: r.top - e.top, r: r.right - e.left, b: r.bottom - e.top, w: r.width, h: r.height }; };
  const choca = (a, b, m = 0) => a.l < b.r + m && a.r > b.l - m && a.t < b.b + m && a.b > b.t - m;
  const lay = () => {
    const W = escena.clientWidth, H = escena.clientHeight, m = movil();
    if (m) {
      const u = Math.min(W / 390, H / 430);
      return { m, W, H, u, lam: [W * .29, H * .24], lamW: Math.min(176, W * .44), hueco: [W * .74, H * .5], alto: H * .5 };
    }
    const u = Math.min(W / 1280, H / 700), L = P.L || {};
    const lx = (L.cx || W * .715) + 8 * u, ly = H * .43;
    return { m, W, H, u, lam: [lx, ly], lamW: 300 * u };
  };

  /* ===== Nodos ===== */
  let nN = 0;
  const slot = (x, y, k) => { const s = document.createElement('div'); s.className = 'j-slot'; s.style.left = x + 'px'; s.style.top = y + 'px'; s.style.setProperty('--j', k); capa.appendChild(s); return s; };
  const kDe = (tipo, ancho, m) => ancho / BASE[tipo][m ? 1 : 0];
  const nodo = (spec, x, y, ancho, ef) => {
    const el = ESC.pieza(spec, nN++), m = movil(), s = slot(x, y, kDe(el._tipo, ancho, m));
    if (ef) el.dataset.entra = ef;
    s.appendChild(el); s._pz = el; return s;
  };
  const muestra = s => new Promise(ok => { const el = s._pz, img = el.querySelector('img');
    const va = () => requestAnimationFrame(() => { el.classList.add('ve'); ok(); });
    if (quieto) { el.classList.add('ve'); return ok(); }
    img && !img.complete ? (img.addEventListener('load', va, { once: true }), img.addEventListener('error', va, { once: true })) : va(); });

  /* ===== Avisos: uno a la vez, montado sobre el borde de su pieza ===== */
  const capaAv = document.createElement('div'); capaAv.className = 'av-capa'; escena.appendChild(capaAv);
  let vivo = null;
  const quitaAviso = () => { if (vivo) { const v = vivo; v.classList.add('va'); setTimeout(() => v.remove(), 320); vivo = null; } };
  const aviso = (s, datos, f, dura = 2300) => {
    quitaAviso();
    const el = document.createElement('div'); el.className = 'av'; el.innerHTML = ESC.avisoHTML(datos, f); capaAv.appendChild(el);
    const { W, H } = lay(), aw = el.offsetWidth, ah = el.offsetHeight, p = rel(s._pz.querySelector('.pz-obj') || s._pz);
    const t = txt && !movil() ? rel(txt) : null, cx = (p.l + p.r) / 2;
    const otros = [...capa.querySelectorAll('.j-slot')].filter(x => x !== s && x._pz.classList.contains('ve')).map(x => rel(x._pz.querySelector('.pz-obj') || x._pz));
    const C = movil() ? [[W / 2 - aw / 2, H - ah - 56, '50%', '100%'], [cx - aw / 2, p.b - 14, '50%', '0%']] : [
      [cx - aw / 2, p.t - ah + 16, '50%', '100%'], [cx - aw / 2, p.b - 16, '50%', '0%'],
      [p.r - 34, p.t + p.h * .2, '0%', '50%'], [p.l - aw + 34, p.t + p.h * .2, '100%', '50%'],
      [p.r - aw * .4, p.t - ah * .5, '20%', '100%'], [p.l - aw * .6, p.b - ah * .5, '80%', '0%']];
    let mejor = null, malo = Infinity;
    for (const [x0, y0, ox, oy] of C) {
      const x = Math.max(12, Math.min(W - aw - 12, x0)), y = Math.max(10, Math.min(H - ah - 12, y0)), r = { l: x, t: y, r: x + aw, b: y + ah };
      let coste = Math.abs(x - x0) + Math.abs(y - y0);
      if (t && choca(r, t, 16)) coste += 5000;
      for (const o of otros) if (choca(r, o, 2)) coste += 260;
      if (coste < malo) { malo = coste; mejor = [x, y, ox, oy]; }
    }
    el.style.left = mejor[0] + 'px'; el.style.top = mejor[1] + 'px'; el.style.setProperty('--ox', mejor[2]); el.style.setProperty('--oy', mejor[3]);
    vivo = el;
    if (quieto) { el.classList.add('ve'); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('ve')));
    s._pz.classList.add('brilla'); setTimeout(() => s._pz.classList.remove('brilla'), 900);
    const yo = el; setTimeout(() => { if (vivo === yo) quitaAviso(); }, dura);
  };

  /* punto del borde de un rectángulo en dirección a (x, y) */
  const borde = (r, x, y) => { const cx = (r.l + r.r) / 2, cy = (r.t + r.b) / 2, dx = x - cx, dy = y - cy;
    const k = Math.min(Math.abs(r.w / 2 / (dx || 1e-6)), Math.abs(r.h / 2 / (dy || 1e-6))) * .92; return [cx + dx * k, cy + dy * k]; };
  const impacto = (x, y, c, A = 1.1) => { P.onda(x, y, c, { R: movil() ? 150 : 250, A, deja: .3 }); P.golpe(x, y, 1, movil() ? 34 : 52); };

  /* ===== El guion ===== */
  let lam = null, piezas = [], ciclo = 0, corre = false, gen = 0;
  const vale = g => g === gen && corre;   // si se pausa, el guion en curso se abandona
  const pausa = async (ms, g) => { await espera(ms); while (!corre && g === gen) await espera(200); return g === gen; };

  async function entraLamina(g) {
    const l = lay();
    lam = nodo('marca:flor', l.lam[0], l.lam[1], l.lamW, 'lamina'); lam.classList.add('j-lam');
    const aro = document.createElement('i'); aro.className = 'j-aro'; lam.prepend(aro);
    await muestra(lam);
    impacto(l.lam[0], l.lam[1], '#FF2E88', 1.3);
    setTimeout(() => P.onda(l.lam[0], l.lam[1], '#31D2BE', { R: l.m ? 240 : 420, A: .9, vel: .42, deja: .12 }), 160);
    if (!await pausa(620, g)) return false;
    aviso(lam, ESC.TIPOS.marca.hecho, 'marca', 2100);
    return pausa(2000, g);
  }

  /* reparto: piezas altas en huecos altos, anchas en anchos; el post nunca arriba */
  function reparto() {
    const l = lay(), u = l.u, orden = baraja(Object.keys(PZ));
    const altas = baraja(HUECOS.alta), anchas = baraja([0, 1, 2]);
    // el post solo cabe en los huecos anchos 1 y 2
    const iPost = orden.indexOf('post');
    const sitio = {};
    const libres = anchas.filter(i => i !== 0); const hPost = libres[0]; sitio.post = HUECOS.ancha[hPost];
    const resto = anchas.filter(i => i !== hPost);
    ['ficha', 'tarjeta'].forEach((k, j) => sitio[k] = HUECOS.ancha[resto[j]]);
    ['movil', 'resena', 'navidad'].forEach((k, j) => sitio[k] = altas[j]);
    void iPost;
    return orden.map(k => ({ k, x: l.lam[0] + sitio[k][0] * u, y: l.lam[1] + sitio[k][1] * u, w: PZ[k].w * u }));
  }

  async function lanzaPieza(r, g, x, y, ancho) {
    const def = PZ[r.k], f = ESC.TIPOS[def.spec.split(':')[0]].f, c = FC[f];
    const lr = rel(lam._pz.querySelector('.pz-obj')), [sx, sy] = borde(lr, x, y);
    const s = nodo(def.spec, x, y, ancho, def.entra);
    // el despliegue nace del lado por el que llega la estela
    const dx = sx - x, dy = sy - y, d = Math.hypot(dx, dy) || 1;
    s._pz.style.setProperty('--ox', (50 + dx / d * 50).toFixed(0) + '%'); s._pz.style.setProperty('--oy', (50 + dy / d * 50).toFixed(0) + '%');
    s._k = r.k;
    await new Promise(ok => E.lanza({ de: [sx, sy], a: [x, y], color: c, dur: 820, curva: .28, ancho: 3, cola: .5, R: 40,
      alLlegar: (ax, ay) => { impacto(ax, ay, c); ok(); } }));
    if (g !== gen) { s.remove(); return null; }
    await muestra(s);
    const t = s._pz._t; setTimeout(() => g === gen && aviso(s, t.hecho, t.f), 380);
    return s;
  }

  async function vida(s, d, g) {
    const c = FC[d[3]], p = rel(s._pz.querySelector('.pz-obj'));
    const tx = (p.l + p.r) / 2, ty = (p.t + p.b) / 2;
    const a = P.puntoAlAzar((x, y) => Math.hypot(x - tx, y - ty) > (movil() ? 120 : 260));
    const [ex, ey] = borde(p, a[0], a[1]);
    P.golpe(a[0], a[1], .8, 30);
    await new Promise(ok => E.lanza({ de: [a[0], a[1]], a: [ex, ey], color: c, dur: 1000, curva: .32, ancho: 2.6, cola: .45, R: 34,
      alLlegar: (x, y) => { impacto(x, y, c, .9); ok(); } }));
    if (g !== gen) return;
    aviso(s, d, d[3], 2400);
  }

  async function recoge(s, g) {
    const lr = rel(lam._pz.querySelector('.pz-obj')), p = rel(s._pz.querySelector('.pz-obj') || s._pz);
    const cx = (p.l + p.r) / 2, cy = (p.t + p.b) / 2, k = +s.style.getPropertyValue('--j') || 1;
    const dx = ((lr.l + lr.r) / 2 - cx) / k, dy = ((lr.t + lr.b) / 2 - cy) / k;
    const c = FC[s._pz._t.f];
    E.lanza({ de: [cx, cy], a: borde(lr, cx, cy), color: c, dur: 560, curva: .2, ancho: 2.2, cola: .6, anillo: false, salida: false });
    const an = s._pz.animate([{ transform: 'none', opacity: 1, filter: 'none' }, { transform: `translate(${dx * .7}px,${dy * .7}px) scale(.18)`, opacity: 0, filter: 'blur(3px)' }],
      { duration: 520, easing: 'cubic-bezier(.55,0,.75,.2)', fill: 'forwards' });
    await an.finished.catch(() => {});
    s.remove();
  }

  async function cicloEscritorio(g) {
    if (!lam && !await entraLamina(g)) return;
    const rs = reparto();
    piezas = [];
    for (const r of rs) {
      const s = await lanzaPieza(r, g, r.x, r.y, r.w); if (!s) return;
      piezas.push(s);
      if (!await pausa(1900, g)) return;
    }
    // la vida del negocio: clientes que llegan desde cualquier punto de España
    const lista = baraja(piezas.filter(s => PZ[s._k].vida.length)).slice(0, 5);
    for (let i = 0; i < lista.length; i++) {
      const s = lista[i], v = PZ[s._k].vida, d = v[(ciclo + i) % v.length];
      await vida(s, d, g); if (g !== gen) return;
      if (!await pausa(2500, g)) return;
    }
    quitaAviso();
    await cierra(g);
  }

  async function cicloMovil(g) {
    if (!lam && !await entraLamina(g)) return;
    const l = lay(), orden = baraja(Object.keys(PZ));
    for (const k of orden) {
      const r = { k };
      const ancho = PZ[k].m * l.u;
      const s = await lanzaPieza(r, g, l.hueco[0], l.hueco[1], ancho); if (!s) return;
      piezas = [s];
      if (!await pausa(2400, g)) return;
      const v = PZ[k].vida;
      if (v.length) { await vida(s, v[ciclo % v.length], g); if (g !== gen) return; if (!await pausa(2500, g)) return; }
      quitaAviso();
      await recoge(s, g); piezas = [];
      if (!await pausa(240, g)) return;
    }
    await cierra(g);
  }

  async function cierra(g) {
    for (const s of piezas.slice().reverse()) { recoge(s, g); await espera(170); }
    await espera(560); piezas = [];
    if (g !== gen) return;
    // la lámina se pliega y deja una ola con los colores de la marca
    const lr = rel(lam._pz.querySelector('.pz-obj')), cx = (lr.l + lr.r) / 2, cy = (lr.t + lr.b) / 2;
    const an = lam._pz.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(.3) rotate(6deg)', opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.55,0,.75,.2)', fill: 'forwards' });
    await an.finished.catch(() => {});
    lam.remove(); lam = null;
    MARCA.forEach((c, i) => setTimeout(() => P.onda(cx, cy, c, { R: movil() ? 260 : 520, A: 1, vel: .5, deja: .1 }), i * 150));
    ciclo++;
    await pausa(1300, g);
  }

  async function bucle(g) {
    while (g === gen) {
      if (!corre) { await espera(200); continue; }
      await (movil() ? cicloMovil(g) : cicloEscritorio(g));
    }
  }
  const limpia = () => { capa.querySelectorAll('.j-slot').forEach(s => s.remove()); quitaAviso(); lam = null; piezas = []; E.vacia(); };

  /* ===== Versión quieta: España asentada, la lámina y su constelación, un aviso ===== */
  function quieta() {
    P.monta();
    const l = lay();
    lam = nodo('marca:flor', l.lam[0], l.lam[1], l.lamW); lam.classList.add('j-lam'); muestra(lam);
    if (l.m) { const s = nodo(PZ.resena.spec, l.hueco[0], l.hueco[1], PZ.resena.m * l.u); s._k = 'resena'; muestra(s); setTimeout(() => aviso(s, PZ.resena.vida[0], 'google'), 80); }
    else { const rs = reparto(); let primera = null; rs.forEach(r => { const s = nodo(PZ[r.k].spec, r.x, r.y, r.w); s._k = r.k; muestra(s); if (r.k === 'post') primera = s; });
      setTimeout(() => aviso(primera, PZ.post.vida[0], 'redes'), 80); }
    opc.quietas = [{ x: l.lam[0], y: l.lam[1], r: l.m ? 115 : 250, A: .7, color: '#FF2E88', ancho: 13 }, { x: l.lam[0], y: l.lam[1], r: l.m ? 175 : 345, A: .45, color: '#31D2BE', ancho: 12 }];
    P.monta();
  }

  /* ===== Arranque ===== */
  if (quieto) { requestAnimationFrame(quieta); return; }
  P.monta();
  let ancho = innerWidth < 900;
  addEventListener('resize', () => { const m = innerWidth < 900; if (m !== ancho) { ancho = m; gen++; limpia(); if (corre) setTimeout(() => bucle(gen), 300); } });
  let arrancado = false;
  MP.vigila($('#mapa'), v => {
    corre = v; P.corre(v); escena.classList.toggle('pz-fuera', !v);
    if (v && !arrancado) { arrancado = true; setTimeout(() => bucle(gen), HOLD + RET + VUELO + 80); }
  });
}));
})();

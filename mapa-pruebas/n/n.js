/* Versión N · «El camino de un cliente».
   Intro: sobre España grande y en calma aparecen la P y la D de colores; entre ellas se despliegan «lan» y «espegue»
   hasta leer «Plan Despegue», y debajo el lema. Luego, una sola coreografía: el mapa se desliza y encoge a su sitio,
   el logo vuela a la cabecera y entra el titular (que ya estaba pintado debajo: es el LCP).
   Después: el mapa es monocromo y España se va encendiendo: cada negocio tiene UN punto fijo en tierra (península, Baleares y
   Canarias), marcado con un pin que se eleva; encima, su pieza con sombra de contacto (sin líneas) y su aviso; una onda pequeña
   de color en cada llegada. Tres ritmos con ?r=: 1 Constelación (goteo irregular, 2–4 a la vez), 2 Recorrido (una estela
   de negocio en negocio) y 3 Oleada (ráfagas que pueblan el mapa y se despejan).
   Disposiciones del banner: ?d=1 (texto a la izquierda), 2 (texto arriba, mapa debajo), 3 (mapa a la izquierda), 4 (texto abajo, estilo Apple).
   Todo se coloca dentro de la escena con márgenes de seguridad: nada se corta. */
(() => {
const { $, quieto } = MP;
const RAIZ = window.MP_RAIZ || '';
const body = document.body;
const C = { agua: '#31D2BE', azul: '#3A5BFF', rosa: '#FF2E88', amar: '#FFC21A' };
const FC = { ficha: C.agua, movil: C.azul, web: C.azul, atril: C.rosa, marca: C.azul };
const CB = [16, 587, 351, 706];
const sec = $('#portada') || $('.r4');
const esc = $('.n-escena'), capa = $('.n-capa'), capaAv = $('.n-avisos'), cvH = $('.n-hilos');
let xh = null;   // los pins se pintan en el lienzo de las estelas (un lienzo menos)
if (cvH) cvH.style.display = 'none';
/* negocio-local (18-dic): su hero es el plano de Tres Cantos (mapa-pruebas/plano-tc/). España en puntos solo sale en la entrada
   del logo: la escena lleva data-n-solo-intro y vive en una capa .n-solo que se quita al acabar. Sin entrada (o sin .n-escena)
   no se monta nada del mapa y sigue todo lo demás: titular, cifras vivas y cuenta atrás. */
const SOLO = !!(esc && esc.hasAttribute('data-n-solo-intro')), capaSolo = SOLO ? esc.closest('.n-solo') || esc : null;
const TC = [331, 242];   // Tres Cantos en la rejilla de España: en la salida, el mapa se acerca a ese punto y deja paso al plano
const movil = () => esc.clientWidth < 900;
const M = 16;   // margen de seguridad con los bordes de la escena

/* La portada usa la trama fina. Las demás páginas mantienen su estilo. */
const portada = sec.classList.contains('portada-mapa');
const _qm = MP.q.get('m');
const ESTILO = _qm !== null && !isNaN(+_qm) ? Math.max(0, Math.min(4, +_qm)) : (portada ? 4 : 1);

/* ===== Disposición del banner ===== */
// una página que fija la suya (data-n-disp, negocio-local) queda en esa disposición y en el ritmo 2, sin selector; la maqueta n.html elige con ?d y ?r
const FIJA = !!(sec && sec.dataset.nDisp);
const DISP = FIJA ? Math.max(1, Math.min(4, parseInt(sec.dataset.nDisp, 10) || 2)) : Math.max(1, Math.min(4, parseInt(MP.q.get('d'), 10) || 1));
const RITMO = FIJA ? 2 : Math.max(1, Math.min(3, parseInt(MP.q.get('r'), 10) || 2));
body.classList.add('n-d' + DISP, 'n-r' + RITMO);
if (body.classList.contains('maqueta') && !FIJA) {   // selectores pequeños, solo en maqueta: disposición y ritmo
  const nav = document.createElement('nav'); nav.className = 'n-disp'; nav.setAttribute('aria-label', 'Disposición y ritmo del banner (maqueta)');
  const grupo = (clave, nom, titulos, actual) => `<span>${nom}</span>` + titulos.map((t, i) => { const q = new URLSearchParams(location.search); q.set(clave, i + 1);
    return `<a href="?${q}" title="${t}"${i + 1 === actual ? ' aria-current="true"' : ''}>${i + 1}</a>`; }).join('');
  nav.innerHTML = grupo('d', 'Disposición', ['Texto a la izquierda', 'Texto arriba', 'Mapa a la izquierda', 'Texto abajo'], DISP) + '<i></i>' +
    grupo('r', 'Ritmo', ['Constelación', 'Recorrido', 'Oleada'], RITMO);
  body.appendChild(nav);
}

/* ===== ¿Intro? Una vez por sesión; ?intro la fuerza; quieto, nunca ===== */
let vista = false; try { vista = sessionStorage.getItem('pd-intro-n') === '1'; } catch (e) {}
const SIN_INTRO = !!(sec && sec.dataset.nIntro === 'no');   // la web general (index) lleva el mapa sin la entrada del logo
const conIntro = !quieto && !SIN_INTRO && (MP.q.has('intro') || !vista);
if (!conIntro) body.classList.add('n-hecho'); else try { sessionStorage.setItem('pd-intro-n', '1'); } catch (e) {}
const SIN_MAPA = !esc || (SOLO && !conIntro);
if (SIN_MAPA && capaSolo) capaSolo.remove();

/* ===== Reloj propio: solo avanza cuando el mapa corre (la pausa lo para todo a la vez) ===== */
let vt = 0; const cola = [];
const TM = new Set(), tm = (fn, ms) => { const id = setTimeout(() => { TM.delete(id); fn(); }, ms); TM.add(id); return id; };   // temporizadores de la intro (se anulan al repetirla)
const luego = (ms, fn) => cola.push({ at: vt + ms, fn });
function tic(dt) { vt += dt; for (let i = cola.length - 1; i >= 0; i--) if (cola[i].at <= vt) { const f = cola[i].fn; cola.splice(i, 1); f(); } }

/* ===== Medidas: texto, zona libre para piezas y recuadro del mapa (con offset*, sin transformaciones; se cachea) ===== */
let ZC = null;
function zona() {
  if (ZC) return ZC;
  const W = esc.clientWidth, H = esc.clientHeight, t = $('.mp-txt', sec), m = W < 900;
  const T = t ? { l: t.offsetLeft, t: t.offsetTop, r: t.offsetLeft + t.offsetWidth, b: t.offsetTop + t.offsetHeight } : { l: 0, t: 0, r: W * .45, b: H * .4 };
  let Z, R;
  if (m) {
    if (DISP === 4) { Z = { x0: 12, x1: W - 12, y0: 10, y1: T.t - 12 }; R = { x0: 12, x1: W - 12, y0: (T.t - 10) * .36, y1: T.t - 14 }; }
    else if (DISP === 2) { Z = { x0: 10, x1: W - 10, y0: T.b + 8, y1: H - 40 }; R = { x0: 10, x1: W - 10, y0: T.b + 22, y1: H - 30, arriba: 1 }; }   // el hero es más alto que la pantalla: mapa a todo lo ancho
    else { Z = { x0: 12, x1: W - 12, y0: T.b + 8, y1: H - 50 }; R = { x0: 12, x1: W - 12, y0: T.b + (H - T.b) * .36, y1: H - 34 }; }
  } else if (DISP === 2) { Z = { x0: 24, x1: W - 24, y0: T.b + 10, y1: H - 50 }; R = { x0: W * .04, x1: W * .96, y0: T.b + (H - T.b) * .3, y1: H - 16 }; }
  else if (DISP === 3) { Z = { x0: 24, x1: T.l - 28, y0: 20, y1: H - 50 }; R = { x0: 22, x1: T.l - 22, y0: H * .3, y1: H - 22 }; }
  else if (DISP === 4) { Z = { x0: 24, x1: W - 24, y0: 20, y1: T.t - 18 }; if (Z.y1 - Z.y0 < 300) Z = { x0: T.r + 28, x1: W - 24, y0: 20, y1: H - 50 }; R = { x0: W * .2, x1: W - 24, y0: H * .1, y1: H - 22 }; }
  else { Z = { x0: Math.max(W * .4, T.r + 28), x1: W - 24, y0: 20, y1: H - 50 }; R = { x0: T.r - 10, x1: W - 22, y0: H * .3, y1: H - 22 }; }
  return (ZC = { W, H, m, T, ...Z, R });
}

/* ===== Cámara y encaje del mapa: dos encuadres (intro y final) y un tránsito entre ellos ===== */
const cam = { th: .9, yaw: 0, mx: 0, my: 0, tmx: 0, tmy: 0 };
let TOP1 = 0, LY = null, L0 = null, L1 = null, tau = conIntro ? 0 : 1, PTS = [];
const mundo = (gx, gy, can) => can ? (zona().m ? [150 + (gx - CB[0]) * .5, 560 + (gy - CB[1]) * .5] : [150 + (gx - CB[0]) * .5, 572 + (gy - CB[1]) * .5]) : [gx, gy];
function proy(wx, wy) {
  const X = wx - LY.c0x, Z = wy - LY.c0y, cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
  const Xr = X * cy - Z * sy, Zr = X * sy + Z * cy;
  const p = LY.D / (LY.D - Zr * Math.sin(cam.th));
  return [LY.cx + Xr * LY.s * p, LY.cy + Zr * Math.cos(cam.th) * LY.s * p, p];
}
function encaja(base, R) {   // encaja el mapa en R con sitio para la ola, la respiración de la cámara y el paralaje
  const L = { ...base, s: 1, cx: 0, cy: 0 }, viejo = LY, th = cam.th, yaw = cam.yaw;
  LY = L; cam.th = base.th0; cam.yaw = 0;
  let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
  for (const [x, y, can] of PTS) { const [wx, wy] = mundo(x, y, can), [sx, sy] = proy(wx, wy); if (sx < a) a = sx; if (sx > b) b = sx; if (sy < c) c = sy; if (sy > d) d = sy; }
  L.s = Math.min((R.x1 - R.x0) / (b - a), (R.y1 - R.y0) / (d - c)) * .93; L.alto = (d - c) * L.s;
  L.cx = (R.x0 + R.x1) / 2 - (a + b) / 2 * L.s; L.cy = R.arriba ? R.y0 + 4 - c * L.s : (R.y0 + R.y1) / 2 - (c + d) / 2 * L.s;   // arriba: pegado al borde de arriba de R (sin hueco bajo el texto)
  LY = viejo; cam.th = th; cam.yaw = yaw;
  return L;
}
const mezcla = (a, b, t) => { const o = {}; for (const k in b) o[k] = typeof b[k] === 'number' ? a[k] + (b[k] - a[k]) * t : b[k]; return o; };
const ease = t => t < .18 ? 2.2 * t * t / .36 * .18 : 1 - (1 - t) ** 3 * (1 - .099) / (1 - .18) ** 3;   // arranca suave y llega pronto a su sitio
function aplicaCam() { LY = tau >= 1 ? L1 : tau <= 0 ? L0 : mezcla(L0, L1, ease(tau)); }
const altoVisible = () => Math.max(400, innerHeight - (sec.getBoundingClientRect().top + scrollY));
function coloca(W, H) {
  ZC = null; const Z = zona(), m = Z.m, hv = Math.min(H, altoVisible());
  const th1 = m ? (DISP === 4 ? .95 : DISP === 2 ? .55 : .9) : DISP === 2 ? .5 : DISP === 4 ? .98 : .9;
  const base1 = { c0x: 400, c0y: 310, D: m ? 1200 : 1000, th0: th1 };
  if (DISP === 2 && !m) {
    // vista casi cenital y grande, a lo ancho, bajo el texto; el alto del hero lo fija el CSS (más que una pantalla: el mapa sigue con el scroll)
    const w = Math.min(W * .9, 1100), y0 = Z.T.b + 44;
    Z.R = { x0: (W - w) / 2, x1: (W + w) / 2, y0, y1: H - 30, arriba: 1 };
    Z.y1 = H - 40;
  }
  L1 = encaja(base1, Z.R);
  L0 = encaja({ c0x: 400, c0y: 310, D: 1100, th0: m ? .6 : DISP === 2 ? .75 : 1.06 }, m ? { x0: 10, x1: W - 10, y0: H * .14, y1: H - 24 } : { x0: W * .03, x1: W * .97, y0: hv * .02, y1: hv - 10 });
  { const v = LY, th = cam.th; LY = L1; cam.th = L1.th0; TOP1 = 1e9; for (const [x, y, c2] of PTS) if (!c2) TOP1 = Math.min(TOP1, proy(...mundo(x, y, c2))[1]); LY = v; cam.th = th; }
  let sRef = L1.s;   // escala de referencia: de ella salen la separación y el tamaño de los puntos
  if (SOLO) {   // solo entrada: España se ve como en la entrada de siempre y, al salir, la cámara se acerca a Tres Cantos
    sRef = L0.s * (m ? 1 : .7);
    L1 = { ...L0, s: L0.s * (m ? 3 : 2.6), cx: 0, cy: 0 };
    const v = LY, th = cam.th, yaw = cam.yaw; LY = L1; cam.th = L1.th0; cam.yaw = 0; const [px, py] = proy(TC[0], TC[1]); LY = v; cam.th = th; cam.yaw = yaw;
    L1.cx = (m ? W / 2 : (Math.min(Z.T.r + 70, W * .56) + W) / 2) - px; L1.cy = (m ? (Z.T.b + hv) / 2 - 20 : hv * .48) - py;   // el punto acaba donde va a estar el plano
  }
  aplicaCam(); cam.th = LY.th0;
  return { paso: +((m ? (DISP === 2 || SOLO ? 7.6 : 6.4) : 7.4) / sRef).toFixed(2),   // d2 en móvil: mapa a todo lo ancho, puntos algo más separados (menos trabajo)
    radio: ESTILO === 4 ? (m ? 1.5 : 1.75) : (m ? 1.75 : 2.3), alto: m ? 10 : 15,
    f: (x, y, c2) => { const [wx, wy] = mundo(x, y, c2); const [sx, sy, p] = proy(wx, wy); return [sx, sy, p * (LY.s / sRef) ** .85 * (c2 ? .92 : 1)]; } };
}

/* ===== Negocios: cada uno con UN punto fijo en tierra, repartidos por la península, Baleares y Canarias =====
   Los puntos se calculan del contorno: rejilla del interior lejos de la costa y muestreo del más lejano (determinista). */
/* SELECCIÓN de Alex: copia de mapa-pruebas/catalogo/seleccion.json (2026-12-08). El mapa usa SOLO estas piezas y estos avisos. */
const SEL = {
  piezas: ['movil:dulce', 'movil:vet', 'ficha:flor', 'ficha:argania', 'atril:cuba-carta', 'atril:argania-whatsapp', 'atril:dulce-encargo',
    'tarjeta:argania', 'tarjeta:flor', 'tarjeta:sabuesos', 'tarjeta:arco', 'post:flor', 'marca:flor', 'web:sabuesos', 'web:auto', 'web:motor', 'web:agua', 'web:ovc'],
  avisos: {
    encontrado: ['Te han encontrado', 'Buscaban «floristería cerca de mí»', 'lupa', 'google'],
    resena: ['Nueva reseña ★★★★★', '«El mejor pan del barrio»', 'estrella', 'google'],
    publicada: ['Tu web, publicada', 'Lista en el móvil y en el ordenador', 'check', 'web'],
    visitada: ['Han visitado tu web', 'Desde tu ficha de Google', 'web', 'web'],
    pedidoWeb: ['Pedido desde tu web', 'Recoger hoy a las 18:00', 'bolsa', 'web'],
    cita: ['Cita reservada', 'Martes, 10:30, desde tu web', 'calendario', 'web'],
    whatsapp: ['Te han escrito por WhatsApp', '«¿Me lo preparas para hoy?»', 'mensaje', 'web'],
    hogazas: ['Pedido por WhatsApp', '«Dos hogazas para mañana»', 'mensaje', 'web'],
    tarta: ['Tarta encargada', 'Para el sábado, 12 personas', 'bolsa', 'web'],
    tarjetaQR: ['Han escaneado tu tarjeta', 'El QR lleva a tu web', 'qr', 'web'],
    qr: ['Han escaneado tu QR', 'Desde el escaparate', 'qr', 'local'],
    navidad: ['Han visto tus ofertas de Navidad', 'Desde el QR del escaparate', 'qr', 'local'],
    carta: ['Han abierto tu carta', 'Mesa 4, hace un momento', 'qr', 'local'],
    tarjetas: ['Tus tarjetas, listas', 'Con tu marca, listas para imprimir', 'tarjeta', 'local'],
    instagram: ['Te han escrito por Instagram', '«¿Hacéis envíos?»', 'mensaje', 'redes'],
    marca: ['Tu marca, lista', 'Logo, colores y letras para todo', 'pincel', 'marca']
  }
};
const A = SEL.avisos;
const MATERIAL = [   // cada negocio con sus piezas elegidas y los avisos que le cuadran
  { id: 'flor', piezas: ['ficha:flor', 'tarjeta:flor', 'post:flor', 'marca:flor'], av: { ficha: [A.encontrado], tarjeta: [A.tarjetas, A.tarjetaQR], post: [A.instagram], marca: [A.marca] } },
  { id: 'argania', piezas: ['ficha:argania', 'atril:argania-whatsapp', 'tarjeta:argania'], av: { ficha: [A.resena], atril: [A.hogazas], tarjeta: [A.tarjetas, A.tarjetaQR] } },
  { id: 'dulce', piezas: ['movil:dulce', 'atril:dulce-encargo'], av: { movil: [A.pedidoWeb, A.whatsapp], atril: [A.tarta] } },
  { id: 'vet', piezas: ['movil:vet'], av: { movil: [A.cita, A.visitada] } },
  { id: 'cuba', piezas: ['atril:cuba-carta'], av: { atril: [A.carta] } },
  { id: 'sabuesos', piezas: ['web:sabuesos', 'tarjeta:sabuesos'], av: { web: [A.cita, A.visitada], tarjeta: [A.tarjetas, A.tarjetaQR] } },
  { id: 'auto', piezas: ['web:auto'], av: { web: [A.publicada, A.visitada] } },
  { id: 'motor', piezas: ['web:motor'], av: { web: [A.visitada, A.publicada] } },
  { id: 'agua', piezas: ['web:agua'], av: { web: [A.publicada, A.visitada] } },
  { id: 'ovc', piezas: ['web:ovc'], av: { web: [A.visitada, A.publicada] } },
  { id: 'arco', piezas: ['tarjeta:arco'], av: { tarjeta: [A.tarjetas, A.tarjetaQR] } }
];
// Solo en la portada general. En la campaña se conserva la selección original.
if (portada) {
  MATERIAL.push({ id: 'optica', piezas: ['web:optica'], av: { web: [A.cita, A.publicada] } });
  ESC.NEG.argania.movil = RAIZ + '../portada-viva/img/movil-obrador.webp?v=f6';
  const obrador = MATERIAL.find(n => n.id === 'argania');
  obrador.piezas.push('movil:argania');
  obrador.av.movil = [A.hogazas, A.pedidoWeb];
}
const ANON = [A.publicada, A.visitada, A.pedidoWeb, A.cita, A.whatsapp, A.tarjetaQR, A.qr, A.navidad, A.tarjetas, A.marca, A.instagram];   // los puntos que solo se encienden
const avisoDe = (n, spec) => { if (!spec) return n.av0; const v = n.av && (n.av[spec] || n.av[spec.split(':')[0]]); return v ? v[(Math.random() * v.length) | 0] : n.av0; };
const AV = { tarjeta: A.tarjetas };
const FCOL = { google: C.agua, web: C.azul, local: C.rosa, marca: C.azul, redes: C.amar };
let NEGOCIOS = [];
/* precalculado (el cálculo de abajo da siempre lo mismo y en móvil lento tardaba ~200 ms): si cambia el contorno, se regenera con MP.nTierra() */
const PUNTOS_TIERRA = [[679.4, 258.8, 0], [134.6, 649.2, 1], [295.0, 678.6, 1], [330, 250, 0], [112, 72, 0], [229, 488, 0], [502, 111, 0], [437, 410, 0], [294, 72, 0], [190, 332, 0], [476, 267, 0], [203, 202, 0], [307, 384, 0], [385, 150, 0], [203, 98, 0], [398, 319, 0], [593, 124, 0], [294, 163, 0], [177, 423, 0], [359, 449, 0], [411, 72, 0], [268, 306, 0], [463, 189, 0], [476, 345, 0], [398, 228, 0], [528, 176, 0], [242, 397, 0], [268, 228, 0], [203, 267, 0], [333, 319, 0]];
function puntosDeTierra(G) {
  if (PUNTOS_TIERRA && PUNTOS_TIERRA.length === 30) { reparte(PUNTOS_TIERRA.map(q => q.slice())); return; }
  const regs = G.esp.map(r => r), pen = regs.reduce((a, r) => r.p.length > a.p.length ? r : a);
  const dentro = (x, y, p) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const cand = [], borde = pen.p.filter((q, i) => i % 2 === 0);
  for (let y = 20; y < 540; y += 13) for (let x = 60; x < 670; x += 13) if (dentro(x, y, borde)) {
    let d = 1e9; for (const [px, py] of borde) { const e = (px - x) ** 2 + (py - y) ** 2; if (e < d) d = e; }
    if (d > 30 * 30) cand.push([x, y, 0]);
  }
  const centro = r => { let x = 0, y = 0; r.p.forEach(q => { x += q[0]; y += q[1]; }); return [x / r.p.length, y / r.p.length, r.can ? 1 : 0]; };
  const islas = regs.filter(r => r !== pen && r.p.length >= 28).sort((a, b) => b.p.length - a.p.length).slice(0, 4).map(centro);   // Mallorca, Tenerife, Fuerteventura, Gran Canaria…
  const sel = [...islas.slice(0, 3), [330, 250, 0]];
  const dmin = cand.map(c => Math.min(...sel.map(s => s[2] ? 1e9 : (s[0] - c[0]) ** 2 + (s[1] - c[1]) ** 2)));
  while (sel.length < 30) {   // muestreo del más lejano: bien repartidos, siempre los mismos
    let k = 0; for (let i = 1; i < cand.length; i++) if (dmin[i] > dmin[k]) k = i;
    const c = cand[k]; sel.push(c); for (let i = 0; i < cand.length; i++) dmin[i] = Math.min(dmin[i], (cand[i][0] - c[0]) ** 2 + (cand[i][1] - c[1]) ** 2);
  }
  reparte(sel);
}
function reparte(sel) {
  // la floristería en el centro, los demás negocios con material repartidos; el resto, negocios sin material
  const orden = [3, portada ? 18 : 0, 4, 1, 5, 6, 2, 7, 8, 9, 10, 15];
  NEGOCIOS = sel.map((g, i) => ({ id: 'n' + i, g, anon: true }));
  MATERIAL.forEach((m, j) => Object.assign(NEGOCIOS[orden[j]], m, { anon: false }));
  NEGOCIOS.forEach((n, i) => { n.av0 = n.anon ? ANON[i % ANON.length] : avisoDe(n, n.piezas[0]); });
}
const pinDe = n => proy(...mundo(n.g[0], n.g[1], n.g[2]));

/* ===== Escena viva: cada «sitio» es un negocio encendido (su pin) con, a veces, una pieza y un aviso ===== */
const SIT = [], PZ = [], AVS = [];
const sale3 = t => t >= 1 ? 1 : t <= 0 ? 0 : 1 - (1 - t) ** 3;
const PIN = 24;
const rel = el => { const e = esc.getBoundingClientRect(), r = el.getBoundingClientRect(); return { l: r.left - e.left, t: r.top - e.top, r: r.right - e.left, b: r.bottom - e.top, w: r.width, h: r.height }; };
const choca = (a, b, m) => a.l < b.r + m && a.r > b.l - m && a.t < b.b + m && a.b > b.t - m;
let BLOQ = null;   // lo que nunca se tapa: el texto, el indicador y el botón de pausa
function bloqueos() {
  if (BLOQ) return BLOQ;
  BLOQ = ['.mp-txt', '.r4-baja', '.mp-pausa', '.n-otra'].map(s => $(s, sec)).filter(Boolean).map(rel).filter(r => r.w > 0);
  return BLOQ;
}
addEventListener('resize', () => { BLOQ = null; });
function ocupados(yo) {   // cajas vivas: piezas, avisos y pins encendidos (menos las del propio negocio)
  const L = [];
  PZ.forEach(p => { if (p.sitio !== yo && !p.baja) L.push(p.caja); });
  AVS.forEach(a => { if (a.sitio !== yo && !a.va) L.push(a.caja); });
  SIT.forEach(s => { if (s !== yo && !s.fin) { const [x, y] = pinDe(s.neg); L.push({ l: x - 10, t: y - PIN - 10, r: x + 10, b: y + 4, pin: 1 }); } });
  return L;
}
const libre = (b, yo, m = 10) => {
  const W = esc.clientWidth, H = esc.clientHeight;
  if (b.l < M || b.t < M || b.r > W - M || b.b > H - M) return false;
  for (const e of bloqueos()) if (choca(b, e, 18)) return false;
  for (const e of ocupados(yo)) if (choca(b, e, e.pin ? 4 : m)) return false;
  return true;
};
/* tamaños: grande (protagonista y legible), normal y mini */
const ANCHO = { d: { marca: 360, web: 400, ficha: 270, movil: 140, atril: 170, tarjeta: 290, post: 230 }, m: { marca: 190, web: 220, ficha: 170, movil: 92, atril: 108, tarjeta: 180, post: 140 } };
const TAM = { grande: 1, normal: .74, mini: .5 };
let florista = true;
function pieza(sitio, spec, talla, retenida) {   // retenida: ocupa su sitio ya, pero no se ve hasta p.ya()
  const neg = sitio.neg, tipo = spec.split(':')[0], m = movil();
  const w = document.createElement('div'); w.className = 'n-ancla';
  const nodo = tipo === 'web' ? nodoWeb(spec.split(':')[1]) : ESC.pieza(spec, PZ.length);
  if (portada && spec === 'post:flor' && florista) nodo.querySelector('.ig-f img').src = RAIZ + 'img/post-florista.webp';
  nodo.dataset.entra = { atril: 'rebote', web: 'mascara' }[tipo] || 'despliega';
  nodo.style.setProperty('--ox', '50%'); nodo.style.setProperty('--oy', '100%');
  if (talla === 'mini') nodo.classList.add('n-mini');
  w.appendChild(nodo); capa.appendChild(w);
  const bw = nodo.offsetWidth || 200, bh = nodo.offsetHeight || 200;
  const [ax, ay] = pinDe(neg), H = esc.clientHeight;
  const k = m ? 1 : Math.max(.9, Math.min(1.3, esc.clientWidth / 1440));   // en pantallas grandes, piezas algo mayores
  let sc = ANCHO[m ? 'm' : 'd'][tipo] * TAM[talla] * k / bw;
  const hmax = (m ? 230 : 300) * TAM[talla] * k; if (bh * sc > hmax) sc = hmax / bh;
  // justo encima de su pin; si no cabe, se desliza un poco a un lado (nunca lejos de su punto)
  const bot = ay - PIN - 6, sc0 = sc;
  for (const f of [1, .84, .7]) for (const dx of [0, -.3, .3, -.45, .45]) {   // si no cabe, prueba algo más pequeña antes de rendirse
    const sc = sc0 * f, pw = bw * sc, ph = bh * sc;
    const cx = ax + dx * pw, b = { l: cx - pw / 2, t: bot - ph, r: cx + pw / 2, b: bot };
    if (b.t < M && talla !== 'mini') continue;
    if (libre(b, sitio)) {
      const p = { w, nodo, tipo, spec, sitio, bw, bh, sc, off: [cx - ax, bot - ay], caja: b, t: 1e12, up: 0, baja: 0, tb: 0, salto: 0, vs: 0, vid: null };
      PZ.push(p); sitio.pz = p;
      if (spec === 'post:flor') florista = !florista;
      if (quieto) { p.t = -1e9; p.up = 1; nodo.classList.add('ve'); p.ya = cb => cb && cb(); return p; }
      preparaVid(p);   // empieza a precargar el clip (~35–100 KB) mientras vuela la estela, sin frenar la entrada
      p.ya = cb => {   // se muestra cuando su imagen ya está; entonces (y no antes) se enciende su pin
        const ya = () => requestAnimationFrame(() => { if (p.baja) return; p.t = vt; nodo.classList.add('ve'); fx(p); cb && cb(); });
        // no se enseña hasta que TODAS sus imágenes están decodificadas (nada de pintarla a medias o borrosa)
        Promise.all([...nodo.querySelectorAll('img')].map(im => im.decode ? im.decode().catch(() => {}) : (im.complete ? 0 : new Promise(ok => { im.onload = im.onerror = ok; })))).then(ya);
      };
      if (!retenida) p.ya();
      return p;
    }
  }
  w.remove(); return null;
}
/* ===== Micro-efectos reales de las piezas: 1 transición real y suave grabada de cada web demo =====
   Clips H.264 ultraligeros (n/img/fx/<id>.mp4, 34–102 KB, 30 fps) capturados desde cada web real:
   elevador de Rueda Viva, sala de espera de Vet Norte, casita de Clima & Agua, mesa de Bigotes,
   pie de tarta de Atelier Almendra y bocadillo de Roda Bikes. Carga diferida solo cuando sale la pieza,
   pausa al salir de pantalla/ocultar pestaña, liberación inmediata del decodificador al retirarse
   y desactivado con reduced-motion o modo ahorro de datos. */
const FX = {
  'web:motor':    { id: 'motor',    dur: 3250 },
  'movil:vet':    { id: 'vet',      dur: 1180 },
  'web:agua':     { id: 'agua',     dur: 1150 },
  'web:sabuesos': { id: 'sabuesos', dur: 1100 },
  'movil:dulce':  { id: 'dulce',    dur: 1150 },
  'web:ovc':      { id: 'ovc',      dur: 520 },
  'post:flor':    'like'
};
const AHORRO_DATOS = !!(navigator.connection && navigator.connection.saveData);
let mapaCorre = true;
const FX_ESPERA = 480;
function liberaVid(p) {
  if (!p || !p.vid) return;
  try { p.vid.pause(); p.vid.removeAttribute('src'); p.vid.load(); } catch (e) {}
  p.vid.remove(); p.vid = null;
}
function preparaVid(p) {
  const d = FX[p.spec];
  if (quieto || AHORRO_DATOS || !d || d === 'like') return;
  if (p.bw * p.sc < ({ movil: 64, web: 120 }[p.tipo] || 100)) return;
  const caja = p.tipo === 'movil' ? p.nodo.querySelector('.mv-p') : p.nodo.querySelector('.pz-obj');
  if (!caja) return;
  const v = document.createElement('video');
  v.className = 'fx-vid'; v.muted = true; v.playsInline = true; v.preload = 'auto';
  v.disablePictureInPicture = true; v.setAttribute('aria-hidden', 'true');
  v.src = `${RAIZ}n/img/fx/${d.id}.mp4?v=f4`;
  caja.appendChild(v);
  p.vid = v; p.vidListo = false;
  v.addEventListener('playing', () => { if (!p.baja) v.classList.add('fx-on'); }, { once: true });
}
function fx(p) {
  const d = FX[p.spec];
  if (quieto || !d) return;
  if (d === 'like') {
    const f = p.nodo.querySelector('.ig-f'); if (!f) return;
    const el = document.createElement('i'); el.className = 'fx-like'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
    f.appendChild(el);
    luego(550, () => { if (p.baja || !el.isConnected) { el.remove(); return; } el.classList.add('fx-on'); p.fxHasta = vt + 1250; });
    return;
  }
  const v = p.vid; if (!v) return;
  p.fxHasta = vt + FX_ESPERA + d.dur + 1100;   // asegura ver la transición entera y un respiro sobre el estado final
  luego(FX_ESPERA, () => {
    if (p.baja || !v.isConnected) { liberaVid(p); return; }
    p.vidEmpezo = true;
    const arranca = () => {
      if (p.baja || !v.isConnected) return;
      if (mapaCorre) v.play().catch(() => {});
      (MP.nFx || (MP.nFx = [])).push([p.spec, Math.round(vt)]);
    };
    if (v.readyState >= 2) arranca();
    else v.addEventListener('canplay', arranca, { once: true });
  });
}
function nodoWeb(id = 'flor') {
  const el = document.createElement('figure'); el.className = 'pz pz-web'; el.style.setProperty('--fc', C.azul);
  el.innerHTML = `<div class="pz-obj"><img src="${RAIZ}n/img/pantalla-${id}.webp?v=f5" alt="" width="902" height="558" decoding="async"></div>`;   // la web sola: web-<id> sin la barra del navegador (recortada en pantalla-<id>)
  return el;
}
function sueltaPieza(p) { if (!p || p.baja) return; p.baja = 1; p.tb = vt; if (p.vid) try { p.vid.pause(); } catch (e) {} p.nodo.classList.add('sale'); p.nodo.classList.remove('ve'); luego(620, () => { liberaVid(p); p.w.remove(); const i = PZ.indexOf(p); if (i >= 0) PZ.splice(i, 1); }); }
/* aviso pequeño junto a su pieza (o a su pin), sin pisar nada */
function aviso(sitio, datos, peq, retenido) {
  const [t, d, i, f] = datos;
  const el = document.createElement('div'); el.className = 'av' + (peq ? ' n-peq' : ''); el.innerHTML = ESC.avisoHTML([t, d, i], f); capaAv.appendChild(el);
  const aw = el.offsetWidth, ah = el.offsetHeight;
  const [ax, ay] = pinDe(sitio.neg), r = sitio.pz ? sitio.pz.caja : { l: ax - 12, t: ay - PIN - 12, r: ax + 12, b: ay + 6 };
  const cy = (r.t + r.b) / 2 - ah / 2;
  const cand = [[r.r - 18, cy], [r.l - aw + 18, cy], [(r.l + r.r) / 2 - aw / 2, r.t - ah - 6], [(r.l + r.r) / 2 - aw / 2, ay + 10], [r.r - 18, r.t - ah * .4], [r.l - aw + 18, r.t - ah * .4], [r.r + 4, ay - ah / 2], [r.l - aw - 4, ay - ah / 2]];
  for (const [x, y] of cand) {
    const b = { l: x, t: y, r: x + aw, b: y + ah };
    const otros = ocupados(sitio);   // puede montar un poco sobre su propia pieza, nunca sobre lo demás
    const W = esc.clientWidth, H = esc.clientHeight;
    if (b.l < M || b.t < M || b.r > W - M || b.b > H - M) continue;
    if (bloqueos().some(e => choca(b, e, 16)) || otros.some(e => choca(b, e, 6))) continue;
    if (choca(b, { l: ax - 9, t: ay - PIN - 9, r: ax + 9, b: ay + 4 }, 3)) continue;
    if (sitio.pz) { const pc = sitio.pz.caja, ins = { l: pc.l + 30, t: pc.t + 30, r: pc.r - 30, b: pc.b - 30 }; if (choca(b, ins, 0)) continue; }
    Object.assign(el.style, { left: x + 'px', top: y + 'px' });
    el.style.setProperty('--ox', x > ax ? '0%' : '100%'); el.style.setProperty('--oy', '50%');
    const a = { el, caja: b, sitio, va: 0 }; AVS.push(a); sitio.av = a;
    a.muestra = () => { if (a.va) return; a.pide = 1; if (quieto) el.classList.add('ve'); else requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('ve'))); };
    if (!retenido) a.muestra();
    return a;
  }
  el.remove(); return null;
}
function quitaAviso(a) { if (!a || a.va) return; a.va = 1; a.vaT = performance.now(); a.el.classList.add('va'); setTimeout(() => { a.el.remove(); const i = AVS.indexOf(a); if (i >= 0) AVS.splice(i, 1); }, 340); }
/* encender un negocio: pin que sube, onda pequeña de color, y su pieza y aviso si toca */
/* Nunca un pin solo: reserva() coloca de antemano su pieza y/o su aviso (ocultos, pero ya ocupan su sitio);
   si no cabe nada, devuelve null y no se enciende. activa() lo muestra todo a la vez cuando llega su estela. */
function reserva(neg, o = {}) {
  const s = { neg, t: quieto ? -1e9 : Infinity, fin: 0, tf: 0, pz: null, av: null, o };
  SIT.push(s);
  let color = C.azul, datos = null;
  if (o.pieza) {
    const p = pieza(s, o.pieza, o.talla || 'mini', true);
    if (!p && o.avisoSiFalla) o.aviso = 1;
    if (p) datos = avisoDe(neg, o.pieza);
  }
  if (o.datos && (s.pz || !o.pieza)) datos = o.datos;
  if (!datos && o.aviso) datos = neg.anon ? neg.av0 : avisoDe(neg, null);
  if (datos && o.aviso) aviso(s, datos, o.peq, true);
  if (!s.pz && !s.av && (o.aviso || o.avisoSiFalla)) aviso(s, datos || avisoDe(neg, null), 1, true);   // sin pieza ni aviso: prueba con el aviso pequeño
  if (!s.pz && !s.av) { const i = SIT.indexOf(s); if (i >= 0) SIT.splice(i, 1); return null; }
  if (datos) color = FCOL[datos[3]] || C.azul;
  if (o.color) color = o.color;   // el mismo color con el que llegó su estela
  s.color = color;
  return s;
}
function anula(s) {   // suelta una reserva que no llegó a verse
  if (!s) return;
  if (s.pz) { s.pz.baja = 1; liberaVid(s.pz); s.pz.w.remove(); const i = PZ.indexOf(s.pz); if (i >= 0) PZ.splice(i, 1); }
  if (s.av) { s.av.va = 1; s.av.el.remove(); const i = AVS.indexOf(s.av); if (i >= 0) AVS.splice(i, 1); }
  const i = SIT.indexOf(s); if (i >= 0) SIT.splice(i, 1);
}
function activa(s) {
  if (!s || s.fin) return s;
  const o = s.o, arranca = () => {
    if (s.fin) return;
    if (!quieto && !s.pz && s.av && !s.av.pide && !s.alAviso) { s.alAviso = arranca; muestraAviso(s); return; }   // solo aviso: el pin se enciende cuando el aviso entra
    s.t = quieto ? -1e9 : vt;
    if (s.pz) (MP.nVistos || (MP.nVistos = [])).push(o.pieza);   // registro para la comprobación (solo lectura)
    if (!quieto) {
      const [ax, ay] = pinDe(s.neg);
      if (ESTILO > 0) { P.foco && P.foco(ax, ay, s.color, { R: 58, e: .78, deja: .28 }); }
      else { P.golpe(ax, ay, .8, 30); P.onda(ax, ay, s.color, { R: 66, A: .42, vel: .18, ancho: 10, deja: .85, nivel: .26 }); }
    }
    if (s.av && !s.av.pide) { if (quieto) s.av.muestra(); else luego(650, () => muestraAviso(s)); }
    if (o.vida && !quieto) {   // tope de seguridad; pero nunca deja el mapa sin nada: si es lo único que se ve, espera a que haya otra cosa
      const caduca = () => { if (s.fin) return; const otro = PZ.some(p => p.sitio !== s && !p.baja && p.up > .5) || AVS.some(a => a.sitio !== s && !a.va && a.el.classList.contains('ve')); otro ? apaga(s) : luego(400, caduca); };
      luego(o.vida, caduca);
    }
  };
  s.pz ? s.pz.ya(arranca) : arranca();
  return s;
}
const enciende = (neg, o = {}) => activa(reserva(neg, o));
/* un solo aviso a la vez: el siguiente no entra hasta que el anterior ha salido del todo (también entre las dos ramas) */
function muestraAviso(s) {
  if (!s || !s.av || s.fin || s.av.va) return;
  const otros = AVS.filter(a => a !== s.av && !a.va && (a.pide || a.el.classList.contains('ve')));
  // el relevo deja un instante sin aviso: si en ese instante no quedaría ninguna pieza a la vista (ni la propia), espera a que la haya (máx. 2,5 s)
  const hayPieza = PZ.some(p => !p.baja && p.up > .5);
  if (otros.length && !hayPieza && !s.av.espera0) s.av.espera0 = vt;
  if (otros.length && !hayPieza && vt - s.av.espera0 < 2500) { luego(60, () => muestraAviso(s)); return; }
  otros.forEach(a => { if (a.sitio.pz && !a.sitio.fin) quitaAviso(a); else apaga(a.sitio); });   // si su negocio se queda sin nada, se apaga entero (nunca un pin solo)
  if (otros.length || AVS.some(a => a !== s.av && a.va && a.el.isConnected && performance.now() - a.vaT < 280)) { luego(40, () => muestraAviso(s)); return; }   // .va funde en 250 ms: a los 280 ya no se ve
  s.av.muestra(); s.alAviso && s.alAviso();
}
function apaga(s) {
  if (!s || s.fin) return;
  if (s.pz && s.pz.fxHasta > vt) { const h = s.pz.fxHasta; luego(h - vt, () => apaga(s)); s.pz.fxHasta = 0; return; }   // su micro-efecto acaba de cambiarla: se deja ver un instante
  s.fin = 1; s.tf = vt; quitaAviso(s.av); sueltaPieza(s.pz);
  luego(520, () => { const i = SIT.indexOf(s); if (i >= 0) SIT.splice(i, 1); });
}
const vivos = () => SIT.filter(s => !s.fin);

/* ===== Elegir negocio: lejos de los últimos, sin tapar el texto y con sitio para lo que trae ===== */
let ultimos = [];
function elige(f = () => true, lejos = .22) {
  const act = new Set(SIT.map(s => s.neg));
  const ok = NEGOCIOS.filter(n => {
    if (act.has(n) || !f(n)) return false;
    const [x, y] = pinDe(n), pb = { l: x - 14, t: y - PIN - 14, r: x + 14, b: y + 8 };
    if (bloqueos().some(e => choca(pb, e, 24))) return false;
    if (x < M + 10 || x > esc.clientWidth - M - 10) return false;
    return ultimos.every(u => { const [ux, uy] = pinDe(u); return Math.hypot(ux - x, uy - y) > lejos * esc.clientWidth; });
  });
  if (!ok.length) return null;
  const n = ok[(Math.random() * ok.length) | 0];
  ultimos.push(n); if (ultimos.length > 2) ultimos.shift();
  return n;
}
const azar = a => a[(Math.random() * a.length) | 0];
let webCuenta = 0;
const piezaDe = (n, grande) => {   // la web de escritorio solo es de la floristería: con moderación (1 de cada 3 veces que toca)
  let L = n.piezas || [];
  if (!grande) L = L.filter(s => !s.startsWith('web') && s !== 'marca:flor');
  if (grande && L.some(s => !s.startsWith('tarjeta'))) L = L.filter(s => !s.startsWith('tarjeta'));   // la protagonista, con algo que contar
  return L.length ? azar(L) : null;
};
let protas = [];
const eligeRico = (lejos = .22, f = () => true) => {   // protagonistas que rotan: nunca el mismo negocio dos veces seguidas
  const rico = n => !n.anon && n.piezas.some(s => !s.startsWith('tarjeta')) && !protas.includes(n);
  const n = elige(n => rico(n) && f(n), lejos) || elige(rico, lejos * .5) || elige(n => !n.anon && !protas.includes(n), lejos * .5);
  if (n) { protas.push(n); if (protas.length > 4) protas.shift(); }
  return n;
};

/* ===== Ritmos ===== */
const RITMOS = {
  /* r1 · Constelación: goteo irregular por toda España, 2–4 a la vez, vida corta; de vez en cuando, una protagonista */
  1: () => {
    let k = 0;
    const max = movil() ? 2 : 4;
    const paso = () => {
      const n0 = vivos().length;
      luego(n0 < 2 ? 260 + Math.random() * 260 : movil() ? 900 + Math.random() * 700 : 520 + Math.random() * 700, paso);
      if (vivos().length >= max) return;
      k++;
      if (k % 5 === 2) {   // protagonista (la primera, pronto)
        const n = eligeRico(); if (!n) return;
        enciende(n, { pieza: piezaDe(n, true), talla: 'grande', aviso: 1, vida: 4200 });
        return;
      }
      const n = (Math.random() < .7 && elige(n => !n.anon)) || elige(); if (!n) return;
      const sp = !n.anon && Math.random() < .8 ? piezaDe(n) : null;
      enciende(n, { pieza: sp, talla: 'mini', aviso: Math.random() < (sp ? .55 : 1), avisoSiFalla: 1, peq: 1, vida: 2000 + Math.random() * 2000 });
    };
    luego(200, paso);
  },
  /* r2 · Recorrido: una estela viaja de negocio en negocio (norte, sur, islas); en cada parada, pieza y aviso rápidos */
  2: () => {
    /* una estela (a veces dos) viaja de negocio en negocio; tiempos, curvas y alturas nunca iguales */
    let k = 0;
    const rnd = (a, b) => a + Math.random() * (b - a);
    /* reparto: una baraja de tipos de pieza que se va sacando, para que en ~20 s salgan casi todos (webs de varios negocios) */
    // Separar los dos retratos y espaciarlos entre trabajos distintos.
    const retratos = portada ? ['web:optica', 'movil:argania'] : [];
    let baraja = [], turno = 0, intervalo = 0;
    const TIPOS = ['web', 'tarjeta', 'movil', 'post', 'atril', 'web', 'ficha', 'marca', 'tarjeta', 'web', 'atril', 'movil', null, null];
    const saca = () => { if (!baraja.length) { baraja = TIPOS.slice().sort(() => Math.random() - .5); } return baraja.shift(); };
    let usados = [];
    const destino = (desde, evita) => {
      for (let i = 0; i < 4; i++) {
        const t = saca();
        if (t === null) { const n = elige(n => n.anon && n !== evita, .2); if (n) return [n, null]; continue; }
        const deTipo = s => s.startsWith(t + ':') && !retratos.includes(s);
        const conT = n => n !== evita && !n.anon && n.piezas.some(deTipo)
          && !(turno === 1 && n.id === 'argania');
        const n = elige(n => conT(n) && !usados.includes(n), .22) || elige(conT, .12); if (!n) continue;
        const ops = n.piezas.filter(deTipo), sp = ops[(Math.random() * ops.length) | 0];
        usados.push(n); if (usados.length > 5) usados.shift();
        return [n, sp];
      }
      const n = elige(n => n !== evita, .12); return n ? [n, null] : null;
    };
    const plan = (n, sp) => {   // qué trae el negocio y de qué color se pinta (la estela llega ya de ese color)
      const tipo = sp && sp.split(':')[0], grande = tipo === 'web' || tipo === 'marca' || sp === 'movil:argania' || (!movil() && Math.random() < .2);
      const datos = avisoDe(n, sp), talla = grande && tipo !== 'tarjeta' ? 'grande' : 'normal', color = FCOL[datos[3]] || C.azul;
      // se reserva ANTES de lanzar la estela: si no cabe ni su pieza ni su aviso, no se va a ese negocio
      const st = reserva(n, { pieza: sp, talla, color, datos, aviso: Math.random() < .85, avisoSiFalla: 1, peq: movil() ? 1 : 0, vida: 9000 });   // tope de seguridad: se retira al llegar la siguiente
      // dos paradas seguidas solo con aviso no: el relevo de avisos dejaría el mapa sin nada un instante
      if (st && !st.pz && !vigentes.some(v => v.s.pz && !v.s.fin)) { apaga(st); return null; }
      return st && { sp, datos, talla, color: st.color, st, g: gid };
    };
    const viaja = (desde, n, pl, retraso, alLlegar) => {
      if (!desde || quieto) { luego(retraso, alLlegar); return; }
      const [a, b] = pinDe(desde), [c, d] = pinDe(n), dist = Math.hypot(c - a, d - b);
      luego(retraso, () => E.lanza({ de: [a, b - PIN * .4], a: [c, d - PIN * .4], color: pl.color, dur: Math.min(1300, 500 + dist * rnd(.9, 1.5)),
        curva: rnd(.12, .42), sube: Math.random() < .75 ? 1 : -1, ancho: rnd(1.4, 2.0), cola: rnd(.6, .85), alfa: rnd(.42, .56), suave: true, anillo: false, salida: false, alLlegar }));
    };
    let gid = 0, vigentes = [];
    const llega = (n, pl) => {
      k++;
      activa(pl.st);
      // nunca el mapa vacío: lo anterior se retira cuando lo nuevo ya está (y no antes)
      const viejos = vigentes.filter(v => v.g < pl.g); vigentes = vigentes.filter(v => v.g >= pl.g); vigentes.push({ s: pl.st, g: pl.g });
      const retira = () => { if (pl.st.t === Infinity && !pl.st.fin) { luego(60, retira); return; } viejos.forEach(v => luego(450, () => apaga(v.s))); };   // solo cuando lo nuevo ya se ve
      retira();
    };
    let bifDebe = false, desdeBif = 0;   // un salto de cada tres se divide (si no hay pareja que quepa, en el siguiente)
    const segundo = (desde, n) => {   // otro destino en la misma dirección general (las ramas se abren en abanico, no hacia atrás)
      const [a, b] = pinDe(desde), [c, d] = pinDe(n), u = Math.atan2(d - b, c - a);
      for (let i = 0; i < 8; i++) {
        const o = destino(desde, n); if (!o || o[0] === desde) continue;
        const [e, f] = pinDe(o[0]), v = Math.atan2(f - b, e - a), dif = Math.abs(((v - u + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
        const l1 = Math.hypot(c - a, d - b), l2 = Math.hypot(e - a, f - b), sep = Math.hypot(e - c, f - d);
        const k_ = movil() ? .55 : 1;
        if (dif > .22 && dif < 1.35 && l1 > 90 * k_ && l2 > 90 * k_ && sep > 80 * k_) { const pm = plan(o[0], o[1]); if (pm) return [o[0], pm]; }
      }
      return null;
    };
    const mezclaHex = (h1, h2) => { const p = rgbDe(h1), q = rgbDe(h2), g = '#8E99B0', r = rgbDe(g); return '#' + p.map((x, i) => Math.round((x + q[i] + 2 * r[i]) / 4).toString(16).padStart(2, '0')).join(''); };
    const bifurca = (desde, n, pn, m, pm, sigue) => {
      bifDebe = false; desdeBif = 0;
      MP.nBifurca = (MP.nBifurca || 0) + 1;   // registro para la comprobación
      const [a, b] = pinDe(desde), [c, d] = pinDe(n), [e, f] = pinDe(m), y0 = PIN * .4;
      const t = rnd(.4, .52), sx = a + ((c + e) / 2 - a) * t, sy = b + ((d + f) / 2 - b) * t - y0;   // punto de división, en el camino hacia los dos
      const tronco = Math.hypot(sx - a, sy - b + y0);
      E.lanza({ de: [a, b - y0], a: [sx, sy], color: mezclaHex(pn.color, pm.color), dur: Math.min(900, 340 + tronco * 1.1), curva: rnd(.05, .14), sube: 1,
        ancho: 2.6, cola: 1, alfa: .7, recoge: 1900, perfil: .5, suave: true, anillo: false, salida: false, alLlegar: () => {   // el tronco se queda mientras crecen las ramas: se lee la Y
          if (ESTILO > 0) P.foco && P.foco(sx, sy + y0 * .5, '#3A5BFF', { R: 28, e: .65, deja: .2 });
          else P.onda(sx, sy + y0 * .5, '#AAB4C8', { R: 30, A: .24, vel: .2, ancho: 8, deja: .5 });
          E.brillo && E.brillo(sx, sy, { R: 18, a: .5 });   // brillo tenue donde nace la división
          const rama = (x, yy, col, sube, fin) => E.lanza({ de: [sx, sy], a: [x, yy - y0], color: col, dur: Math.min(1300, 480 + Math.hypot(x - sx, yy - sy) * 1.3),
            curva: rnd(.05, .13), sube, ancho: 2.6, cola: 1, alfa: .85, recoge: 1100, perfil: .7, suave: true, anillo: false, salida: false, alLlegar: fin });
          const lado = Math.sign((c - a) * (f - b) - (d - b) * (e - a)) || 1;   // cada rama se curva hacia su lado
          rama(c, d, pn.color, -lado, () => { llega(n, pn); sigue(); });
          rama(e, f, pm.color, lado, () => llega(m, pm));
        } });
    };
    const pausaDe = pl => {   // pausa antes del siguiente salto según la atención que pide la pieza
      if (!pl || !pl.st || !pl.st.pz) return rnd(600, 1050);   // avisos sencillos: ágiles
      const sp = pl.sp || '', d = FX[sp];
      if (d && d !== 'like') {
        const extra = d.dur > 2000 ? rnd(350, 650) : d.dur < 700 ? rnd(850, 1150) : rnd(600, 950);
        return FX_ESPERA + d.dur + extra;   // webs con transición real: se ven enteras antes de desviar la mirada
      }
      const tipo = sp.split(':')[0];
      if (tipo === 'web' || tipo === 'marca' || tipo === 'post') return rnd(1400, 1950);
      return rnd(1100, 1650);   // atriles, fichas y tarjetas: +0,5 s más pausados
    };
    const parada = desde => {
      gid++;
      // Un retrato solo cuenta si cabe la foto. Si no, el recorrido continúa
      // con otra pieza y vuelve a probar cuando la zona se ha despejado.
      let n, pn;
      if (retratos.length && !intervalo) {
        const sp = retratos[turno % retratos.length];
        n = NEGOCIOS.find(b => b.piezas?.includes(sp));
        if (n !== desde && !SIT.some(s => s.neg === n)) {
          pn = plan(n, sp);
          if (pn && !pn.st.pz) { anula(pn.st); pn = null; }
          if (pn) { turno++; intervalo = turno === 1 ? 1 : 4; }
        }
      }
      if (!pn) {
        const d1 = destino(desde);
        if (!d1) { luego(500, () => parada(desde)); return; }
        n = d1[0]; pn = plan(n, d1[1]);
        if (!pn) { luego(120, () => parada(desde)); return; }
        if (intervalo) intervalo--;
      }
      // 1 de cada 3 saltos la estela se BIFURCA: tramo común neutro, un brillo tenue en el punto de división y dos ramas, cada una del color de su destino
      const otro = desde && !quieto && k > 0 && (bifDebe = bifDebe || ++desdeBif >= 2) && segundo(desde, n);   // si toca y no hay pareja, en el salto siguiente
      if (otro) { bifurca(desde, n, pn, otro[0], otro[1], () => luego(Math.max(pausaDe(pn), pausaDe(otro[1])), () => parada(n))); return; }
      viaja(desde, n, pn, 0, () => { llega(n, pn); luego(pausaDe(pn), () => parada(n)); });
    };
    luego(200, () => parada(null));
  },
  /* r3 · Oleada: en pocos segundos el mapa se llena de pins y mini-piezas; se despeja y llega otra en otra zona */
  3: () => {
    let ola = 0;
    const rafaga = () => {
      ola++;
      const W = esc.clientWidth, H = esc.clientHeight, ang = ola * 2.4, cx = W * (.5 + .3 * Math.cos(ang)), cy = H * (.55 + .25 * Math.sin(ang));
      const cerca = n => { const [x, y] = pinDe(n); return Math.hypot(x - cx, y - cy) < Math.max(W, H) * .55; };
      const tot = movil() ? 5 : 10, grandes = movil() ? 1 : 2, sits = [];
      ultimos = [];
      for (let i = 0; i < tot; i++) luego(i * (170 + Math.random() * 160), () => {
        const n = i < grandes ? eligeRico(.08, cerca) : elige(cerca, .08) || elige(() => true, .06); if (!n) return;
        if (i < grandes) sits.push(enciende(n, { pieza: piezaDe(n, true), talla: i === 0 ? 'grande' : 'normal', aviso: 1 }));
        else if (!n.anon && i % 2) sits.push(enciende(n, { pieza: piezaDe(n), talla: 'mini' }));
        else sits.push(enciende(n, { aviso: i % 4 === 3, peq: 1 }));
      });
      const dura = tot * 250 + 3600;
      luego(dura, () => sits.forEach((s, i) => luego(i * 70, () => apaga(s))));
      luego(dura + 1500, rafaga);
    };
    luego(200, rafaga);
  }
};
function arrancaRuta() { if (ruedaRuta || !listoMapa || fase !== 'fin') return; if (!NEGOCIOS.length) { setTimeout(arrancaRuta, 150); return; } ruedaRuta = true; RITMOS[RITMO](); }

/* ===== Pins y sombras de contacto (canvas entre los puntos y las piezas) ===== */
let sucio = true, eraE = false;
function mideH() { sucio = true; }
function sombra(x, y, rx, ry, a) {
  const g = xh.createRadialGradient(x, y, 0, x, y, rx);
  g.addColorStop(0, `rgba(16,34,58,${a.toFixed(3)})`); g.addColorStop(.55, `rgba(16,34,58,${(a * .45).toFixed(3)})`); g.addColorStop(1, 'rgba(16,34,58,0)');
  xh.save(); xh.translate(x, y); xh.scale(1, ry / rx); xh.translate(-x, -y); xh.fillStyle = g; xh.beginPath(); xh.arc(x, y, rx, 0, 7); xh.fill(); xh.restore();
}
function pin(x, y, u, col) {   // una columna de luz fina del color del negocio, con un anillo en el suelo y una gota arriba
  const hy = y - PIN * u, [r, g, b] = col;
  xh.strokeStyle = `rgba(${r},${g},${b},${(.55 * u).toFixed(3)})`; xh.lineWidth = 1.2;
  xh.beginPath(); xh.ellipse(x, y, 4 + 7 * u, (4 + 7 * u) * .42, 0, 0, 7); xh.stroke();
  const gr = xh.createLinearGradient(x, y, x, hy);
  gr.addColorStop(0, `rgba(${r},${g},${b},${(.9 * u).toFixed(3)})`); gr.addColorStop(1, `rgba(${r},${g},${b},${(.15 * u).toFixed(3)})`);
  xh.strokeStyle = gr; xh.lineWidth = 2; xh.lineCap = 'round'; xh.beginPath(); xh.moveTo(x, y); xh.lineTo(x, hy + 3); xh.stroke();
  const gl = xh.createRadialGradient(x, hy, 0, x, hy, 9);
  gl.addColorStop(0, `rgba(${r},${g},${b},${(.45 * u).toFixed(3)})`); gl.addColorStop(1, `rgba(${r},${g},${b},0)`);
  xh.fillStyle = gl; xh.beginPath(); xh.arc(x, hy, 9, 0, 7); xh.fill();
  xh.fillStyle = `rgba(${r},${g},${b},${u.toFixed(3)})`; xh.beginPath(); xh.arc(x, hy, 2.8 * u, 0, 7); xh.fill();
  xh.fillStyle = `rgba(255,255,255,${(.85 * u).toFixed(3)})`; xh.beginPath(); xh.arc(x - .7, hy - .7, 1 * u, 0, 7); xh.fill();
}
const rgbDe = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
function dibuja(dt) {
  if (!LY) return;
  if (!SIT.length && !PZ.length && !sucio) return;
  sucio = SIT.length + PZ.length > 0;   // el lienzo ya lo ha limpiado E.paso (estelas debajo, pins encima)
  xh.setTransform(E.dpr(), 0, 0, E.dpr(), 0, 0);
  PZ.forEach((p, i) => {
    if (!quieto && p.t < 1e11) p.up = sale3((vt - p.t) / 700);
    let u = p.up; if (p.baja) { const e = Math.min(1, (vt - p.tb) / 560); u *= 1 - e * e * (3 - 2 * e); }
    const [ax, ay] = pinDe(p.sitio.neg), tx = ax + p.off[0] + cam.mx * 6 * p.sc, ty = ay + p.off[1] + cam.my * 4 * p.sc;
    // entrada nítida: la escala NO cambia (se rasteriza una vez a su tamaño final); solo sube un poco y funde (opacidad en CSS)
    const cx = tx, bot = ty + (1 - u) * 14, sc = p.sc;
    p.w.style.transform = `translate3d(${cx.toFixed(1)}px,${bot.toFixed(1)}px,0) scale(${sc.toFixed(4)})`;
    p.w.style.zIndex = 10 + i;
    if (u > .01) { const w = p.bw * sc; sombra(cx, ay + 2, w * .42, Math.max(4, w * .06), .18 * u); }
  });
  SIT.forEach(s => {
    let u = quieto ? 1 : sale3((vt - s.t) / 420); if (s.fin) u *= Math.max(0, 1 - (vt - s.tf) / 420);
    if (u > .01) { const [ax, ay] = pinDe(s.neg); pin(ax, ay, u, s.rgb || (s.rgb = rgbDe(s.color || C.azul))); }
  });
}

/* ===== INTRO: P y D de colores; entre ellas se despliegan «lan» y «espegue» ===== */
const CL = ['#31D2BE', '#FF2E88', '#FFC21A', '#3A5BFF'], FONT = 'Google Sans Flex';
let quitaSalta = null, repetida = false;
let NI = null, t0i = 0, fase = conIntro ? 'intro' : 'fin', listoMapa = false, ruedaRuta = false, logoListo = false, finLogo = 0;
function montaIntro() {
  NI = document.createElement('div'); NI.className = 'ni'; NI.setAttribute('aria-hidden', 'true');
  // Lema (Alex, 17-dic): «Diciembre: es el turno de Tres Cantos.» → desde el 21-dic, con el plazo alargado: «Hasta el 15 de enero, es el turno de Tres Cantos.»
  // La fecha sale de MP.CIERRE (contenido.js → accion.cierreISO) y el municipio de MP.ABIERTO
  const lemaHasta = new Date(MP.CIERRE || '2027-01-15T23:59:59+01:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', timeZone: 'Europe/Madrid' });
  const lemaA = `Hasta el ${lemaHasta}, es el turno de`.split(' '), lemaB = `${(MP.ABIERTO && MP.ABIERTO.m) || 'Tres Cantos'}.`.split(' ');
  NI.innerHTML = `<div class="ni-c"><div class="ni-logo"></div><p class="ni-lema">${lemaA.map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ')} <b>${lemaB.map((w, i) => `<span style="--i:${i + lemaA.length}">${w}</span>`).join(' ')}</b></p></div>`;
  sec.appendChild(NI);
  t0i = performance.now();
  // la fuente tiene que estar cargada antes de pintar la P y la D (si no, salen deformes): como mucho 2,5 s
  const fuente = document.fonts ? Promise.race([Promise.all([document.fonts.load(`500 100px "${FONT}"`), document.fonts.ready]), new Promise(r => setTimeout(r, 2500))]) : Promise.resolve();
  fuente.then(despliega, despliega);
  const salta = () => { if (fase === 'intro') sale(true); }, EVS = ['wheel', 'touchstart', 'pointerdown', 'keydown', 'scroll'];
  tm(() => { EVS.forEach(ev => addEventListener(ev, salta, { passive: true, once: true })); quitaSalta = () => EVS.forEach(ev => removeEventListener(ev, salta)); }, repetida ? 400 : 0);
  tm(() => { if (fase === 'intro') sale(); }, 6500);   // si algo tarda, la intro no espera más
}
function despliega() {
  if (!NI || logoListo) return; logoListo = true;
  NI.classList.add('lista');   // hasta tener la fuente, la intro no enseña nada (así no se mueve al cambiar de letra)
  const Pg = LETRAS.paint('P', FONT, 500, { stem: CL[0], top: CL[1], curve: CL[2], bottom: CL[2], tail: CL[3], a1: 95, tailY: -1.1 });
  const Dp = LETRAS.Dp(FONT, 500, { c: CL, top: 'no', ang: 70, chip: 'palo' });
  const lg = NI.querySelector('.ni-logo');
  lg.innerHTML = `<span class="ni-p">${Pg}</span><span class="ni-lan">lan&nbsp;</span><span class="ni-dd">${Dp}</span><span class="ni-esp">espegue</span>`;
  const [eP, eL, eD, eE] = ['.ni-p', '.ni-lan', '.ni-dd', '.ni-esp'].map(s => lg.querySelector(s));
  const b = lg.getBoundingClientRect(), r = el => { const x = el.getBoundingClientRect(); return { l: x.left - b.left, w: x.width }; };
  const P_ = r(eP), D_ = r(eD), pega = b.height * .015;
  // «PD» centrado: la P y la D juntas; al abrirse, cada una vuelve a su sitio y entre ellas aparece el resto
  const x0P = b.width / 2 - (P_.w + pega + D_.w) / 2, x0D = x0P + P_.w + pega;
  const dP = x0P - P_.l, dD = x0D - D_.l;
  const T = 1250, ret = 750, e = 'cubic-bezier(.7,0,.16,1)', op = { duration: T, delay: ret, easing: e, fill: 'both' };
  // apertura: todo con la misma curva, así «lan» nace pegado a la P y «espegue» a la D
  eP.animate([{ transform: `translateX(${dP}px)` }, { transform: 'none' }], op);
  eD.animate([{ transform: `translateX(${dD}px)` }, { transform: 'none' }], op);
  eL.animate([{ transform: `translateX(${dP}px)`, clipPath: 'inset(-25% 100% -35% 0)' }, { transform: 'none', clipPath: 'inset(-25% 0% -35% 0)' }], op);
  eE.animate([{ transform: `translateX(${dD}px)`, clipPath: 'inset(-25% 100% -35% 0)' }, { transform: 'none', clipPath: 'inset(-25% 0% -35% 0)' }], op);
  [eL, eE].forEach(el => el.animate([{ opacity: 0, filter: 'blur(3px)' }, { opacity: .7, offset: .2 }, { opacity: 1, filter: 'blur(0px)' }], { ...op, easing: 'ease-out' }));
  // entrada de la P y la D (propiedades sueltas, que se suman a la apertura)
  [eP, eD].forEach((el, i) => el.animate([{ opacity: 0, translate: '0 .16em', scale: '.94', filter: 'blur(10px)' }, { opacity: 1, translate: '0 0', scale: '1', filter: 'blur(0px)' }],
    { duration: 720, delay: i * 70, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
  lg.classList.add('ok');
  finLogo = ret + T;
  requestAnimationFrame(() => NI && NI.classList.add('va'));
  tm(() => { if (P && listoMapa) ondaIntro(); }, ret + T * .5);
  tm(() => { if (listoMapa) sale(); }, finLogo + 1500);
}
function ondaIntro() {   // relieve, sin color: el mapa respira al leerse el nombre
  const lg = NI && NI.querySelector('.ni-logo');   // si la intro ya salió (scroll rápido), el logo voló a la cabecera
  if (!P || !esc || !lg) return;
  const e = esc.getBoundingClientRect(), r = lg.getBoundingClientRect();
  P.onda(r.left + r.width / 2 - e.left, r.top + r.height / 2 - e.top, '#C6CFDD', { R: Math.max(e.width, e.height) * .8, A: .55, vel: .7, ancho: 60, deja: 0 });
}
let tauIni = 0, tauDur = 1300;
/* cifras vivas (negocio-local): salen de MP.ABIERTO; cada tarjeta se anima al entrar en pantalla */
const VIVOS = [...document.querySelectorAll('.n-vivo')];
if (VIVOS.length && MP.ABIERTO) {
  const A0 = MP.ABIERTO;
  VIVOS.forEach(v => {
    const tot = $('.n-tot', v), num = $('.n-num', v), res = $('.n-restan', v), bar = $('.n-barra', v);
    if (tot) tot.textContent = A0.n; if (num) num.textContent = A0.hechos; if (res) res.textContent = Math.max(0, A0.n - A0.hechos);
    if (bar) { bar.setAttribute('aria-label', `${A0.hechos} de ${A0.n} negocios de ${A0.m} ya dentro`); bar.firstElementChild.style.setProperty('--v', (A0.hechos / A0.n).toFixed(4)); }
  });
}
if (quieto) body.classList.add('n-quieto');
if (MP.ABIERTO) {   // el titular lleva el mes y el municipio del dato (el HTML ya trae los actuales: si no cambian, no se toca nada)
  const mes = new Date(MP.ABIERTO.desde).toLocaleDateString('es-ES', { month: 'long' }).toLowerCase();
  sec.querySelectorAll('[data-mes]').forEach(e => { if (e.textContent !== mes) e.textContent = mes; });
  sec.querySelectorAll('[data-municipio]').forEach(e => { if (e.textContent !== MP.ABIERTO.m) e.textContent = MP.ABIERTO.m; });
  const queda = sec.querySelector('[data-n-queda]'), dias = queda && queda.parentElement.querySelector('[data-reloj="dias"]');
  if (dias) { const pon = () => { const v = /^1 /.test(dias.textContent.trim()) ? 'queda' : 'quedan'; if (queda.textContent !== v) queda.textContent = v; }; pon(); new MutationObserver(pon).observe(dias, { childList: true, characterData: true, subtree: true }); }   // «queda 1 día»
  const PL = document.querySelector('.n-plazo');
  if (PL) {   // cuenta atrás en su propia sección, bajo el hero: fecha de MP.CIERRE (base.js); el literal, solo de respaldo
    const fin = new Date(MP.CIERRE || '2027-01-15T23:59:59+01:00').getTime();
    PL.querySelectorAll('[data-municipio]').forEach(e => { if (e.textContent !== MP.ABIERTO.m) e.textContent = MP.ABIERTO.m; });
    const fe = PL.querySelector('[data-cd="fecha"]'); if (fe) fe.textContent = new Date(fin).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', timeZone: 'Europe/Madrid' });
    const cel = k => PL.querySelector(`[data-cd="${k}"]`), dd = cel('d'), hh = cel('h'), mm = cel('m'), ss = cel('s'), sr = cel('sr'), p2 = n => String(n).padStart(2, '0');
    const pon = () => { const t = Math.max(0, fin - Date.now()), s_ = Math.floor(t / 1000), d = Math.floor(s_ / 86400);
      const v = [p2(d), p2(Math.floor(s_ / 3600) % 24), p2(Math.floor(s_ / 60) % 60), p2(s_ % 60)];
      [dd, hh, mm, ss].forEach((e, i) => { if (e && e.textContent !== v[i]) e.textContent = v[i]; });
      const txt = t ? (d === 1 ? 'Queda 1 día.' : `Quedan ${d} días.`) : 'El plazo ha cerrado.';
      if (sr && sr.textContent !== txt) sr.textContent = txt; };
    pon(); setInterval(pon, 1000);
  }
  sec.querySelectorAll('[data-total]').forEach(e => { if (e.textContent !== String(MP.ABIERTO.n)) e.textContent = MP.ABIERTO.n; });
}
function animaVivo(v) {
  if (!v || v._animado || !MP.cuenta || !MP.ABIERTO) return;
  v._animado = true;
  v.classList.add('n-cero'); v.offsetWidth;
  MP.cuenta($('.n-num', v), MP.ABIERTO.hechos, 1600, $('.n-restan', v), MP.ABIERTO.n);
  requestAnimationFrame(() => v.classList.remove('n-cero'));
}
function cuentaVivo() {
  VIVOS.forEach(v => { if (sec && sec.contains(v)) animaVivo(v); });
}
if (VIVOS.length && !quieto) {
  VIVOS.forEach(v => {
    if (sec && sec.contains(v)) { if (conIntro) v.classList.add('n-cero'); }
    else {
      v.classList.add('n-cero');
      const ioV = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { ioV.disconnect(); animaVivo(v); } }, { threshold: .25 });
      ioV.observe(v);
    }
  });
}
function sale(rapido) {
  if (fase !== 'intro') return;
  fase = 'sale'; tauIni = performance.now(); tauDur = rapido ? 800 : 1300;
  sec.style.setProperty('--n-dur', tauDur + 'ms');
  body.classList.add('n-sale');
  document.dispatchEvent(new CustomEvent('pd-intro-sale'));   // el plano de Tres Cantos empieza aquí
  if (SOLO && P && LY && listoMapa) { const [x, y] = proy(TC[0], TC[1]); P.onda(x, y, C.azul, { R: Math.max(esc.clientWidth, esc.clientHeight) * .5, A: .8, vel: .55, deja: .5 }); }
  /* Coreografía: el logo sube primero; el texto (pastilla, H1, entrada, contador, botones) entra escalonado
     solo cuando el logo ya está por ENCIMA del bloque de texto. Nunca coinciden en el espacio. */
  const TX = [...sec.querySelectorAll('.mp-txt>*')];
  const yaTxt = TX.length ? Math.min(...TX.map(e => e.getBoundingClientRect().top)) : 0;
  TX.forEach(e => e.style.opacity = 0); body.classList.add('n-coreo');
  let entro = false;
  const entraTexto = () => {
    if (entro || fase === 'intro') return; entro = true;
    cuentaVivo();   // el número arranca cuando el bloque de texto empieza a entrar
    const ms = rapido ? 520 : 700, paso = rapido ? 55 : 80;
    const ans = TX.map((e, i) => {
      const a = e.animate([{ opacity: 0, transform: 'translateY(22px)' }, { opacity: 1, transform: 'none' }], { duration: ms, delay: i * paso, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
      e.style.opacity = ''; return a.finished;
    });
    Promise.all(ans).then(acaba, acaba);
  };
  if (NI) {
    NI.classList.add('fuera');
    const lg = NI.querySelector('.ni-logo'), hd = $('.cab .logo');
    if (lg && hd && logoListo) {
      lg.getAnimations({ subtree: true }).forEach(a => a.finish());
      lg.style.transformOrigin = '0 0';
      // el logo de la intro ES el de la cabecera: vuela a su hueco (vacío hasta ahora), encaja al píxel y se cambia por él sin fundido.
      // Vuela en una capa fija propia, por ENCIMA de la cabecera (z 60 > 50), fuera del hero (que recorta)
      const a = lg.getBoundingClientRect();
      const capa = document.createElement('div'); capa.className = 'ni-vuelo'; capa.setAttribute('aria-hidden', 'true');
      Object.assign(capa.style, { position: 'fixed', left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px', zIndex: 60, pointerEvents: 'none', margin: 0 });
      const hueco = document.createElement('div'); hueco.setAttribute('aria-hidden', 'true'); Object.assign(hueco.style, { width: a.width + 'px', height: a.height + 'px', flex: 'none' });
      lg.parentNode.insertBefore(hueco, lg);   // guarda su sitio: que la intro no se recoloque al sacar el logo (CLS)
      lg.style.width = a.width + 'px'; capa.appendChild(lg); document.body.appendChild(capa);
      hd.style.visibility = 'hidden';   // el real, oculto (sin mover nada) hasta el mismo fotograma del cambio
      const b = hd.getBoundingClientRect(), k = b.width / a.width;
      const pa = (lg.querySelector('.ni-p>span') || lg).getBoundingClientRect(), pb = (hd.firstElementChild || hd).getBoundingClientRect();   // se alinea por la P
      const tx = pb.left - a.left - (pa.left - a.left) * k, ty = pb.top - a.top - (pa.top - a.top) * k;
      const vuelo = lg.animate([{ transform: 'none' }, { transform: `translate(${tx}px,${ty}px) scale(${k})` }],
        { duration: tauDur, easing: 'cubic-bezier(.5,0,.15,1)', fill: 'forwards' });
      const cambia = () => { body.classList.add('n-logo'); hd.style.visibility = ''; capa.remove(); };   // mismo fotograma: aparece el de la cabecera y se va el que vuela
      vuelo.finished.then(cambia, cambia);
      const mira = () => { if (entro || fase !== 'sale') return; if (!capa.isConnected || lg.getBoundingClientRect().bottom < yaTxt - 6) entraTexto(); else requestAnimationFrame(mira); };
      requestAnimationFrame(mira); vuelo.finished.then(entraTexto, entraTexto);
    } else { if (lg) lg.style.opacity = 0; body.classList.add('n-logo'); entraTexto(); }
  } else entraTexto();
  tm(() => { tau = 1; aplicaCam(); }, tauDur + 40);
  tm(acaba, tauDur + 3000);   // respaldo: acaba() llega antes, cuando el texto ha terminado de entrar
}
/* Maqueta: «Ver la entrada otra vez». Deja la escena limpia y vuelve a la carga inicial completa, sin recargar ni sessionStorage */
function repite() {
  if (!P || !E) return;
  TM.forEach(clearTimeout); TM.clear(); quitaSalta && quitaSalta(); quitaSalta = null;
  cola.length = 0; E.vacia(); P.limpia && P.limpia(); P.cursor && P.cursor(null);
  PZ.splice(0).forEach(p => { liberaVid(p); p.w.remove(); }); AVS.splice(0).forEach(a => a.el.remove()); SIT.length = 0; sucio = true;
  if (NI) { NI.getAnimations({ subtree: true }).forEach(a => a.cancel()); NI.remove(); NI = null; }
  document.querySelectorAll('.ni-vuelo').forEach(e => { e.getAnimations({ subtree: true }).forEach(a => a.cancel()); e.remove(); });
  { const hd = $('.cab .logo'); if (hd) hd.style.visibility = ''; }
  body.classList.remove('n-hecho', 'n-logo', 'n-sale', 'n-coreo');
  sec.querySelectorAll('.mp-txt>*').forEach(e => { e.getAnimations().forEach(a => a.cancel()); e.style.opacity = ''; });
  if (VIVO) { VIVO.classList.add('n-cero'); const n = $('.n-num', VIVO); if (n) n.textContent = 0; }
  fase = 'intro'; tau = 0; aplicaCam(); logoListo = false; finLogo = 0; ruedaRuta = false; repetida = true;
  if (scrollY > 0) scrollTo({ top: 0 });
  P.reinicia && P.reinicia();
  montaIntro();
}
if (body.classList.contains('maqueta') && !quieto && !SIN_INTRO && !SOLO) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'n-otra'; b.setAttribute('aria-label', 'Ver la entrada otra vez'); b.title = 'Ver la entrada otra vez';
  b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M4 3.8v4.4h4.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  b.addEventListener('click', repite);
  sec.appendChild(b);
}
function acaba() {
  if (fase === 'fin') return;
  fase = 'fin'; tau = 1; aplicaCam();
  body.classList.add('n-hecho', 'n-logo'); body.classList.remove('n-sale', 'n-coreo');
  sec.querySelectorAll('.mp-txt>*').forEach(e => e.style.opacity = '');
  NI && NI.remove(); NI = null;
  if (SOLO) { P && P.corre(false); capaSolo.remove(); return; }   // España ya ha dado paso al plano
  arrancaRuta();
}
if (conIntro) montaIntro();

/* ===== Montaje del mapa ===== */
let P, E;
const retraso = (gx, gy, sx, sy, can) => { const [wx, wy] = mundo(gx, gy, can); return Math.min(1, Math.hypot(wx - 400, wy - 300) / 420) * .9 + Math.random() * .06; };
function limpia() { SIT.slice().forEach(apaga); }
function composicionQuieta() {   // versión estática: tres negocios en tres puntos de España, dos avisos
  SIT.splice(0).forEach(() => {}); PZ.splice(0).forEach(p => p.w.remove()); AVS.splice(0).forEach(a => a.el.remove()); BLOQ = null;
  const por = id => NEGOCIOS.find(n => n.id === id);
  if (portada) {
    enciende(por('argania'), { pieza: 'movil:argania', talla: 'normal' });
    enciende(por('optica'), { pieza: 'web:optica', talla: 'grande', aviso: 1, peq: movil() });
  } else {
    enciende(por('sabuesos'), { pieza: 'web:sabuesos', talla: 'grande', aviso: 1 });
    enciende(por('dulce'), { pieza: 'movil:dulce', talla: 'mini' });
  }
  enciende(por('cuba'), { pieza: 'atril:cuba-carta', talla: 'mini', aviso: 1, peq: 1 });
  NEGOCIOS.filter(n => n.anon).slice(0, movil() ? 2 : 5).forEach(n => enciende(n, {}));
  dibuja(0);
}
// La portada puede arrancar al medirse el titular, sin esperar al vídeo del regalo.
const alMedir = portada ? fn => {
  const listo = () => requestAnimationFrame(fn);
  document.fonts.load('500 40px "Google Sans Flex"').then(listo, listo);
} : MP.despues;
if (!SIN_MAPA) alMedir(() => MP.geo().then(G => {
  if (SOLO && fase !== 'intro') return;   // la entrada ya pasó (alguien bajó enseguida): España no hace falta
  G.esp.forEach(r => r.p.forEach(([x, y], i) => { if (i % 2 === 0) PTS.push([x, y, r.can ? 1 : 0]); }));

  /* ===== 3 versiones sutiles partiendo del mapa original (sin olas, color con otro formato) ===== */
  const COL4 = ['#31D2BE', '#3A5BFF', '#FF2E88', '#FFC21A'].map(OLAS.hex);
  const BASE_GRIS = OLAS.hex('#C6CFDD'), BASE_CALIDO = OLAS.hex('#E5E3DE');
  const mezcla = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const basePara = u => u > .66 ? mezcla(BASE_GRIS, BASE_CALIDO, ((u - .66) / .34) * .72) : BASE_GRIS;   // evita tono oliva al mezclar amarillo con gris azulado
  const grad4 = u => {   // degradado lineal de los 4 colores (0..1), sin pasar nunca por verde lima
    u = Math.max(0, Math.min(1, u)) * 3;
    const i = Math.min(2, Math.floor(u)), k = u - i;
    return mezcla(COL4[i], COL4[i + 1], k);
  };
  /* Segmentos de costa para calcular distancia al borde en versión 2 (Contorno) */
  const SEGS = { 0: [], 1: [] };
  G.esp.forEach(r => {
    const k = r.can ? 1 : 0, ps = r.p;
    for (let i = 0; i < ps.length; i++) {
      const a = ps[i], b = ps[(i + 1) % ps.length];
      SEGS[k].push([a[0], a[1], b[0], b[1]]);
    }
  });
  const distBorde = (px, py, can) => {
    const arr = SEGS[can ? 1 : 0];
    let best = 1e9;
    for (let i = 0; i < arr.length; i++) {
      const [x1, y1, x2, y2] = arr[i];
      if (Math.min(x1, x2) - px > 58 || px - Math.max(x1, x2) > 58 || Math.min(y1, y2) - py > 58 || py - Math.max(y1, y2) > 58) continue;
      const dx = x2 - x1, dy = y2 - y1, l2 = dx * dx + dy * dy || 1;
      const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / l2));
      const d = Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
      if (d < best) best = d;
    }
    return best;
  };
  const diagU = (gx, gy, can) => can
    ? Math.max(0, Math.min(1, (gx - 22) / 315))
    : Math.max(0, Math.min(1, ((gx - 85) / 480) * .84 + ((gy - 65) / 490) * .26));

  const cfgEstilo = m => {
    if (m === 4) {   // Trama plana. El color más intenso se reserva para el negocio que se enciende.
      const papel = OLAS.hex('#d7dfec');
      return {
        forma: 1, halo: .22, cimas: 0, introAlto: .12, oleaje: { A: 0 }, efecto: 'brisa',
        colorBase: (gx, gy, sx, sy, can) => {
          const u = diagU(gx, gy, can), marca = grad4(u);
          return [...mezcla(papel, marca, .14), 1, u, mezcla(papel, marca, .44)];
        }
      };
    }
    if (m === 1) {   // 1 · Brisa: misma base fina, tinte pastel equilibrado de los 4 colores (30 %) + barrido suave de luz, cero olas
      return {
        forma: 0, halo: .42, cimas: 0, introAlto: .35, oleaje: { A: 0 }, efecto: 'brisa',
        colorBase: (gx, gy, sx, sy, can) => {
          const u = diagU(gx, gy, can), g = grad4(u);
          const c = mezcla(basePara(u), g, .30);
          return [c[0], c[1], c[2], 1, u, g];
        }
      };
    }
    if (m === 2) {   // 2 · Contorno: interior sereno en gris base + aura de los 4 colores abrazando la costa y el borde, cero olas
      return {
        forma: 0, halo: .45, cimas: 0, introAlto: .35, oleaje: { A: 0 }, efecto: 'borde',
        colorBase: (gx, gy, sx, sy, can) => {
          const db = distBorde(gx, gy, can);
          const k0 = Math.max(0, 1 - db / 48);
          const k = Math.pow(can ? k0 * .78 : k0, 1.25);
          const u = diagU(gx, gy, can), g = grad4(u);
          const c = mezcla(mezcla(BASE_GRIS, basePara(u), k), g, .08 + .44 * k);
          return [c[0], c[1], c[2], 1, k, g];
        }
      };
    }
    if (m === 3) {   // 3 · Chispas: base original calmada + puntos sueltos individuales que respiran en los 4 colores, cero olas ni manchas
      return {
        forma: 0, halo: .52, cimas: 0, introAlto: .35, oleaje: { A: 0 }, efecto: 'chispas',
        colorBase: (gx, gy, sx, sy, can, i) => {
          const u = diagU(gx, gy, can), g = grad4(u);
          const c = mezcla(basePara(u), g, .15);
          const h = ((i * 2654435761) >>> 0);
          const esChispa = (h % 100) < 10;
          const colChispa = COL4[(h >>> 8) % 4];
          return [c[0], c[1], c[2], 1, esChispa ? 1 : 0, esChispa ? colChispa : g];
        }
      };
    }
    return { forma: 0, halo: .5, base: '#C6CFDD', tinte: .1, cimas: .16, introAlto: .8, oleaje: { A: .17, l: 85, v: .0007 }, efecto: '', colorBase: null };
  };

  const o = { canvas: $('.n-puntos'), dprMax: 1.5, geo: G, coloca, quieto, vivo: true, entrada: conIntro ? 1100 : 900,
    olvido: 18000, retraso, sombra: [.45, 1], ...cfgEstilo(ESTILO),
    alCambiar: () => { if (SOLO && fase === 'fin') return; mideH(); E && E.monta(); BLOQ = null; if (quieto) requestAnimationFrame(composicionQuieta); else limpia(); dibuja(0); },
    cada: (now, dt) => {
      if (fase === 'sale') { tau = Math.min(1, (now - tauIni) / tauDur); aplicaCam(); }
      { const k = Math.min(1, dt / 1000); cam.vx = (cam.vx || 0) + ((cam.tmx - cam.mx) * 18 - (cam.vx || 0) * 7.5) * k; cam.vy = (cam.vy || 0) + ((cam.tmy - cam.my) * 18 - (cam.vy || 0) * 7.5) * k; cam.mx += cam.vx * k; cam.my += cam.vy * k; }   // muelle suave
      const brisa = tau;   // la cámara solo respira con el mapa en su sitio
      cam.th = LY.th0 + (.012 * Math.sin(now / 7400) + cam.my * .045) * brisa;
      cam.yaw = (.014 * Math.sin(now / 10200) + cam.mx * .055) * brisa;
      tic(dt);
      const hayE = E.activas() > 0;
      if (hayE || eraE || SIT.length || PZ.length || sucio) { E.paso(now); dibuja(dt); }   // el lienzo 2D solo se pinta cuando algo cambia
      eraE = hayE;
    } };
  P = OLAS.crea(o);

  /* comprobación por código: nada fuera de la escena, nada sobre el texto, nada solapado (lo usan las pruebas) */
  MP.nTierra = () => NEGOCIOS.map(n => n.g);   // para regenerar PUNTOS_TIERRA
  MP.nPines = () => SIT.map(s => {   // comprobación: cada pin visible y si su negocio enseña algo (pieza o aviso, entrando o saliendo)
    const vis = isFinite(s.t) && (!s.fin || vt - s.tf < 420), pz = !!(s.pz && s.pz.w.isConnected && (s.pz.nodo.classList.contains('ve') || s.pz.baja)), av = !!(s.av && s.av.el.isConnected && (s.av.el.classList.contains('ve') || s.av.va));
    return { id: s.neg.id, vis, algo: pz || av, edad: vt - s.t, fin: s.fin };
  });
  MP.nComprueba = () => {
    const W = esc.clientWidth, H = esc.clientHeight, out = [], sol = [];
    let a = 1e9, b = -1e9, c = 1e9, d = -1e9;
    for (let i = 0; i < P.N; i++) { const [x, y] = P.punto(i); a = Math.min(a, x); b = Math.max(b, x); c = Math.min(c, y); d = Math.max(d, y); }
    const fuera = (n, r) => { if (r.l < 2 || r.t < 2 || r.r > W - 2 || r.b > H - 2) out.push([n, Math.round(r.l), Math.round(r.t), Math.round(r.r), Math.round(r.b)]); };
    fuera('mapa', { l: a - 3, t: c - 3, r: b + 3, b: d + 3 });
    const cajas = [];
    PZ.filter(p => !p.baja && p.up > .95).forEach(p => { const r = rel(p.nodo.querySelector('.pz-obj') || p.nodo); fuera(p.tipo, r); cajas.push([p.spec, r, p.sitio]); });
    AVS.filter(x => !x.va).forEach(x => { const r = rel(x.el.firstElementChild || x.el); fuera('aviso', r); cajas.push(['aviso', r, x.sitio]); });
    for (let i = 0; i < cajas.length; i++) for (let j = i + 1; j < cajas.length; j++) if (cajas[i][2] !== cajas[j][2] && choca(cajas[i][1], cajas[j][1], -2)) sol.push([cajas[i][0], cajas[j][0]]);
    const ta = rel($('.mp-txt', sec));
    const tapa = cajas.filter(x => choca(x[1], ta, 0)).map(x => x[0]);
    return { W, H, mapa: [a, b, c, d].map(Math.round), fuera: out, tapaTexto: tapa, solapes: sol, vivos: vivos().length, piezas: PZ.length, avisos: AVS.length,
      pins: vivos().map(s => pinDe(s.neg).slice(0, 2).map(Math.round)), anclas: NEGOCIOS.map(n => [n.id, ...pinDe(n).slice(0, 2).map(Math.round)]), fase, N: P.N };
  };
  E = ESTELAS.crea({ canvas: $('.n-estelas'), aplasta: .45, dprMax: 1.5 }); xh = E.ctx;
  mideH();
  const resto = () => {   // montar los puntos en otra tarea: el arranque no se queda en un solo bloque largo
  if (SOLO) {   // solo entrada: corre hasta que acaba() la quita; ni negocios, ni ruta, ni pausa
    if (fase === 'fin') return;
    P.monta(); addEventListener('resize', () => { ZC = null; });
    P.corre(true); listoMapa = true;
    if (fase === 'intro' && logoListo && performance.now() - t0i > finLogo + 1500) tm(() => sale(), 700);
    return;
  }
  P.monta();
  addEventListener('resize', () => { ZC = null; BLOQ = null; });
  // los puntos de los negocios se calculan cuando el navegador está libre (la escena viva no empieza antes de 1 s)
  if (quieto) { puntosDeTierra(G); requestAnimationFrame(composicionQuieta); return; }
  puntosDeTierra(G);   // precalculados: no cuesta nada
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {   // ratón: paralaje suave y un relieve que se levanta bajo el puntero
    sec.addEventListener('pointermove', e => {
      const r = esc.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      cam.tmx = x / r.width - .5; cam.tmy = y / r.height - .5;
      const fuera = fase !== 'fin' || (e.target.closest && e.target.closest('.mp-txt, a, button, .pz, .mapa-sel'));
      P.cursor && (fuera ? P.cursor(null) : P.cursor(x, y, ESTILO > 0 ? { R: movil() ? 90 : 150, A: 0, luz: .4 } : { R: movil() ? 120 : 210, A: .55, luz: 0 }));
    });
    sec.addEventListener('pointerleave', () => P.cursor && P.cursor(null));
  }
  let empezo = false;
  MP.vigila($('#mapa'), v => {
    mapaCorre = v;
    P.corre(v);
    PZ.forEach(p => {
      if (!p.vid || p.baja || !p.vidEmpezo) return;
      if (v) { if (!p.vid.ended) p.vid.play().catch(() => {}); }
      else p.vid.pause();
    });
    if (v && !empezo) {
      empezo = true; listoMapa = true;
      if (fase === 'intro') { if (logoListo && performance.now() - t0i > finLogo + 1500) tm(() => sale(), 700); }
      else arrancaRuta();
    }
  });
  };
  quieto ? resto() : setTimeout(resto, 0);
}));
})();

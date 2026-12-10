/* Mapa-pruebas · ronda 2: las piezas reales que hacemos, sus avisos y el director que las releva.
   Regla de ritmo: un solo aviso en pantalla a la vez y tiempo para leerlo. */
(() => {
const { $, $$, quieto } = MP;
const R = (window.MP_RAIZ || '') + '../img/', RV = (window.MP_RAIZ || '') + '../portada-viva/img/', RM = (window.MP_RAIZ || '') + 'img/';

/* Frentes: nombre visible y color de la marca */
const FR = { web: ['Web', '#3A5BFF'], google: ['Google', '#31D2BE'], redes: ['Redes', '#FFC21A'], local: ['Local', '#FF2E88'], marca: ['Marca', '#3A5BFF'] };

const IC = {
  web: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  estrella: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
  mensaje: '<path d="M4 5.5h16v10H9l-5 4z"/>',
  telefono: '<path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7L16 13l4 1.5v3A2.5 2.5 0 0 1 17.5 20 14 14 0 0 1 4 6.5 2.5 2.5 0 0 1 6.5 4z"/>',
  lupa: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="M15 15l5 5"/>',
  qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2"/>',
  foto: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6"/>',
  tarjeta: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M6.5 10.5h6M6.5 13.5h4"/>',
  pincel: '<path d="M14.5 4.5l5 5-8 8-5-5z"/><path d="M6.5 12.5c-2 .5-3 2-3 4.5v3h3c2.5 0 4-1 4.5-3"/>',
  bolsa: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  calendario: '<rect x="4" y="5.5" width="16" height="14" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>'
};

/* Negocios de muestra (marcas ficticias de ejemplo) */
const V = '?v=f4';
const NEG = {
  flor: { n: 'Floristería Brisa', a: 'Floristería', c: 'Segovia', movil: R + 'trabajos/movil-flor-arriba.webp' + V, foto: R + 'piezas/fotos-flor.webp' + V, atril: RM + 'atril-flor.webp' + V },
  cuba: { n: 'Bodega Barrica', a: 'Vinoteca', c: 'Haro', foto: R + 'piezas/fotos-cuba.webp' + V, atril: RV + 'atril-cuba.webp' + V },
  argania: { n: 'Obrador Candela', a: 'Panadería de masa madre', c: 'Aranda de Duero', foto: R + 'piezas/fotos-argania.webp' + V, atril: RV + 'atril-argania.webp' + V },
  sabuesos: { n: 'Peluquería Bigotes', a: 'Peluquería canina', c: 'Gandía', movil: R + 'trabajos/movil-sabuesos-arriba.webp' + V, foto: R + 'piezas/fotos-sabuesos.webp' + V },
  dulce: { n: 'Atelier Almendra', a: 'Pastelería artesanal', c: 'Alcalá de Henares', movil: RV + 'movil-dulce.webp' + V, foto: RV + 'fotos-dulce.webp' + V, atril: RV + 'atril-dulce.webp' + V },
  optica: { n: 'Óptica Mirada', a: 'Óptica', c: 'Ávila', movil: RV + 'movil-optica.webp' + V, foto: RV + 'fotos-optica.webp' + V },
  vet: { n: 'Clínica Vet Norte', a: 'Clínica veterinaria', c: 'Palencia', movil: RV + 'movil-vet.webp' + V, foto: RV + 'fotos-vet.webp' + V },
  auto: { n: 'Autoescuela Ruta Sur', a: 'Autoescuela', c: 'Alcoy', foto: R + 'piezas/fotos-auto.webp' + V }
};

/* Cada pieza: su frente, el aviso de cuando la entregamos y los avisos de su día a día */
const TIPOS = {
  movil: { f: 'web', hecho: ['Tu web, publicada', 'Lista en el móvil y en el ordenador', 'check'],
    vida: [['Pedido desde tu web', 'Recoger hoy a las 18:00', 'bolsa', 'web'], ['Te han escrito por WhatsApp', '«¿Me lo preparas para hoy?»', 'mensaje', 'web']] },
  ficha: { f: 'google', hecho: ['Ficha de Google actualizada', 'Horario, fotos y teléfono al día', 'check'],
    vida: [['Nueva reseña ★★★★★', '«Rápidos y muy amables»', 'estrella', 'google'], ['Llamada desde Google', 'Hace un momento', 'telefono', 'google'], ['Te han encontrado', 'Buscaban «cerca de mí»', 'lupa', 'google']] },
  post: { f: 'redes', hecho: ['Nuevo post en Instagram', 'Con tu marca, listo para publicar', 'foto'],
    vida: [['Te han escrito por Instagram', '«¿Hacéis envíos a casa?»', 'mensaje', 'redes']] },
  tarjeta: { f: 'local', hecho: ['Tus tarjetas, listas', 'Con tu marca, listas para imprimir', 'tarjeta'], vida: [] },
  atril: { f: 'local', hecho: ['Tu atril con QR, listo', 'Para el mostrador del local', 'qr'],
    vida: [['Han escaneado tu QR', 'Atril del mostrador', 'qr', 'local']] },
  marca: { f: 'marca', hecho: ['Tu marca, lista', 'Logo, colores y letras para todo', 'pincel'], vida: [] }
};
/* Atriles con QR para usos distintos (ronda 4): «atril:flor-navidad» usa img/atriles/flor-navidad.webp */
const USOS = {
  resena: { hecho: ['Tu atril de reseñas, listo', 'En el mostrador, junto a la caja', 'qr'], vida: [['Nueva reseña ★★★★★', 'Desde el QR del mostrador', 'estrella', 'google']] },
  navidad: { hecho: ['Tu cartel de Navidad, listo', 'Con el QR a tus ofertas', 'qr'], vida: [['Han visto tus ofertas de Navidad', 'Desde el QR del escaparate', 'qr', 'local']] },
  carta: { hecho: ['Tu carta con QR, lista', 'Un atril en cada mesa', 'qr'], vida: [['Han abierto tu carta', 'Mesa 4, hace un momento', 'qr', 'local']] },
  whatsapp: { hecho: ['Tu atril de pedidos, listo', 'Del QR a tu WhatsApp', 'qr'], vida: [['Pedido por WhatsApp', '«Dos hogazas para mañana»', 'mensaje', 'web']] },
  cita: { hecho: ['Tu atril de citas, listo', 'Del QR a tu agenda', 'qr'], vida: [['Cita reservada', 'Martes, 10:30', 'calendario', 'web']] },
  encargo: { hecho: ['Tu atril de encargos, listo', 'Del QR a tu web', 'qr'], vida: [['Tarta encargada', 'Para el sábado, 12 personas', 'bolsa', 'web']] }
};

const ig = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg><svg viewBox="0 0 24 24"><path d="M4 5.5h16v10H9l-5 4z"/></svg><svg viewBox="0 0 24 24"><path d="M20 4L3 11l7 2 2 7z"/></svg>';
const HTML = {
  movil: n => `<div class="pz-obj"><div class="mv-p"><img src="${n.movil}" alt="" width="560" height="1212" decoding="async"></div><i class="mv-isla"></i></div>`,
  ficha: n => `<div class="pz-obj fx"><img src="${n.foto}" alt="" width="720" height="400" decoding="async"><div class="fx-t"><b>${n.n}</b><span><span class="fx-e">★★★★★</span> · ${n.a}</span><span>${n.c || 'Segovia'}</span><ul><li>Llamar</li><li>Cómo llegar</li><li>Web</li></ul></div></div>`,
  post: () => `<div class="pz-obj"><div class="ig-c"><img src="${RM}avatar-flor.webp${V}" alt="" width="160" height="160"><b>brisafloristeria</b><i>···</i></div><div class="ig-f"><img src="${RM}post-flor.webp${V}" alt="" width="900" height="900" decoding="async"></div><div class="ig-a">${ig}</div><p class="ig-p"><b>brisafloristeria</b> Desde 40 €. Los recoges aquí o te los llevamos.</p></div>`,
  // regla de Alex: en el mapa solo la cara del logo, sin girar ni enseñar el reverso con datos
  tarjeta: (n, id) => `<div class="pz-obj"><div class="tj"><div class="tj-g"><span class="tj-c"><img src="${R}piezas/tarjeta-${id}-a.webp${V}" alt="" width="880" height="570" decoding="async"></span></div></div></div>`,
  atril: n => `<div class="pz-obj"><div class="atr-c"><img src="${n.atril}" alt="" width="417" height="592" decoding="async"></div><div class="atr-p"></div></div>`,
  marca: () => `<div class="pz-obj"><img src="${R}marca/marca-flor-ancha.webp${V}" alt="" width="1120" height="808" decoding="async"></div>`
};

const avisoHTML = ([t, d, i], f) => `<div class="av-n f-${f}"><span class="av-i"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[i]}</svg></span><span class="av-t"><em>${FR[f][0]}</em><b>${t}</b><small>${d}</small></span></div>`;

/* crea el nodo de una pieza «tipo:negocio» */
function pieza(spec, i) {
  const [tipo, id = 'flor'] = spec.split(':');
  const [nid, uso] = id.split('-');
  const el = document.createElement('figure');
  el.className = `pz pz-${tipo}`;
  el.style.setProperty('--fc', FR[TIPOS[tipo].f][1]);
  el.style.setProperty('--fd', `${-(i * 2.7) % 8}s`);
  const neg = NEG[nid] || NEG.flor;
  el.innerHTML = HTML[tipo](uso && tipo === 'atril' ? { ...neg, atril: RM + 'atriles/' + id + '.webp' + V } : neg, nid);
  el._tipo = tipo;
  el._t = uso && USOS[uso] ? { f: 'local', ...USOS[uso] } : TIPOS[tipo];
  return el;
}

const choca = (a, b, m = 0) => a.l < b.r + m && a.r > b.l - m && a.t < b.b + m && a.b > b.t - m;

/* Director.
   o.escena: el contenedor de las piezas (posicionado); o.slots: [{el}] con data-piezas="movil:flor,atril:flor";
   o.evita: elementos que nunca se tapan (el texto); o.pulso(x, y, color, fuerte): avisa al mapa (coordenadas de la escena);
   o.compas: ms entre golpes; o.posAviso(rectPieza, ancho, alto, W, H) opcional para colocar el aviso a mano. */
function director(o) {
  const escena = o.escena, capaAv = document.createElement('div'); capaAv.className = 'av-capa'; escena.appendChild(capaAv);
  const S = $$('.pz-slot', escena).map(el => {
    const par = document.createElement('div'); par.className = 'pz-par'; el.appendChild(par);
    const specs = el.dataset.piezas.split(',').map(s => s.trim());
    return { el, par, specs, i: -1, nodo: null, z: +(el.dataset.z || 1) };
  });
  let n = 0;
  const visibles = () => S.filter(s => s.el.offsetParent !== null || getComputedStyle(s.el).display !== 'none' && s.el.getClientRects().length);
  const pon = (s, tarde = 0) => {
    s.i = (s.i + 1) % s.specs.length;
    const viejo = s.nodo, nuevo = pieza(s.specs[s.i], n++);
    s.par.appendChild(nuevo); s.nodo = nuevo;
    // ronda 4: efecto de entrada propio (data-entra del slot u o.entra) y aviso a la opción
    const ef = s.el.dataset.entra || (typeof o.entra === 'function' ? o.entra(nuevo, s) : o.entra); if (ef) nuevo.dataset.entra = ef;
    // la saliente se va del todo antes de que entre la nueva: nunca una pieza dentro del fantasma de otra
    if (viejo) { viejo.classList.add('sale'); viejo.classList.remove('ve'); setTimeout(() => viejo.remove(), 360); tarde = Math.max(tarde, 340); }
    if (quieto) { nuevo.classList.add('ve'); return nuevo; }
    const img = nuevo.querySelector('img');
    const entra = () => setTimeout(() => requestAnimationFrame(() => { nuevo.classList.add('ve'); o.alPoner && o.alPoner(nuevo, s); }), tarde);
    img && !img.complete ? (img.addEventListener('load', entra, { once: true }), img.addEventListener('error', entra, { once: true })) : entra();
    return nuevo;
  };
  const rel = el => { const e = escena.getBoundingClientRect(), r = el.getBoundingClientRect(); return { l: r.left - e.left, t: r.top - e.top, r: r.right - e.left, b: r.bottom - e.top, w: r.width, h: r.height }; };

  let vivo = null;
  function aviso(s, datos, f, dura = 2900) {
    if (vivo) { const v = vivo; v.classList.add('va'); setTimeout(() => v.remove(), 320); vivo = null; }
    const el = document.createElement('div'); el.className = 'av'; el.innerHTML = avisoHTML(datos, f); capaAv.appendChild(el);
    const W = escena.clientWidth, H = escena.clientHeight, aw = el.offsetWidth, ah = el.offsetHeight;
    const p = rel(s.nodo.querySelector('.pz-obj') || s.nodo);
    const ev = (o.evita || []).filter(Boolean).map(rel);
    const otros = S.filter(x => x !== s && x.nodo && x.el.getClientRects().length).map(x => rel(x.nodo.querySelector('.pz-obj') || x.nodo));
    // candidatos: saliendo por arriba de la pieza, por abajo, por los lados (siempre montado sobre su borde)
    const cx = (p.l + p.r) / 2, solape = Math.min(26, p.h * .12);
    const C = (o.posAviso && o.posAviso(p, aw, ah, W, H)) || [
      [cx - aw / 2, p.t - ah + solape, '50%', '100%'],
      [cx - aw / 2, p.b - solape, '50%', '0%'],
      [p.l - 8, p.t - ah + solape, '15%', '100%'],
      [p.r - aw + 8, p.t - ah + solape, '85%', '100%'],
      [p.r - 30, p.t + p.h * .18, '0%', '50%'],
      [p.l - aw + 30, p.t + p.h * .18, '100%', '50%'],
      [p.r - aw * .35, p.t - ah * .45, '20%', '100%'],
      [p.l - aw * .65, p.t - ah * .45, '80%', '100%']
    ];
    let mejor = null, malo = Infinity;
    for (const [x0, y0, ox, oy] of C) {
      const x = Math.max(10, Math.min(W - aw - 10, x0)), y = Math.max(10, Math.min(H - ah - 10, y0));
      const r = { l: x, t: y, r: x + aw, b: y + ah };
      let coste = Math.abs(x - x0) + Math.abs(y - y0);
      for (const e of ev) if (choca(r, e, 14)) coste += 5000;
      for (const e of otros) if (choca(r, e, 4)) coste += 900;
      if (coste < malo) { malo = coste; mejor = [x, y, ox, oy]; }
      if (coste === 0) break;
    }
    el.style.left = mejor[0] + 'px'; el.style.top = mejor[1] + 'px'; el.style.setProperty('--ox', mejor[2]); el.style.setProperty('--oy', mejor[3]);
    vivo = el;
    if (quieto) { el.classList.add('ve'); return el; }
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('ve')));
    s.nodo.classList.add('brilla'); const nodo = s.nodo; setTimeout(() => nodo.classList.remove('brilla'), 900);
    o.pulso && o.pulso(cx, (p.t + p.b) / 2, FR[f][1], s);
    const yo = el; setTimeout(() => { if (vivo === yo) { yo.classList.add('va'); setTimeout(() => yo.remove(), 320); vivo = null; } }, dura);
    return el;
  }

  /* El guion: entrega (cambia una pieza y dice qué se ha entregado) y vida (le pasa algo a una pieza que ya está) */
  let golpe = 0, tm = 0, corre = false, sigSlot = 0, sigVida = 0;
  function paso() {
    const vs = visibles(); if (!vs.length) return;
    if (golpe % 3 !== 2) {  // dos entregas y un aviso del día a día
      const s = vs[sigSlot++ % vs.length];
      const nuevo = !(s.nodo && !s.nodo._dicho);   // la primera vuelta anuncia lo que ya está
      const nodo = nuevo ? pon(s) : s.nodo; nodo._dicho = 1;
      setTimeout(() => { if (s.nodo === nodo) { const t = nodo._t; aviso(s, t.hecho, t.f); } }, nuevo ? 560 : 0);
    } else {
      const con = vs.filter(s => s.nodo && s.nodo._t.vida.length);
      if (con.length) { const s = con[sigVida++ % con.length], v = s.nodo._t.vida; const d = v[(sigVida >> 1) % v.length]; aviso(s, d, d[3]); }
    }
    golpe++;
  }
  const bucle = () => { paso(); tm = setTimeout(bucle, golpe === 1 ? 2600 : (o.compas || 3600)); };

  /* Entrada: cada slot con su primera pieza; la protagonista primero (retrasos que no son iguales) */
  function monta() {
    const vs = visibles(); const D = [0, 140, 320, 420, 500];
    // al empezar solo está la protagonista; las demás entran con su aviso en los primeros segundos
    vs.forEach((s, k) => { if (!s.nodo && (quieto || k === 0)) pon(s, quieto ? 0 : D[k] || 0); });
    if (quieto) { const s = vs[0]; if (s) setTimeout(() => { const t = s.nodo._t; s.nodo._dicho = 1; aviso(s, t.hecho, t.f); }, 60); }
  }
  /* Profundidad: los slots se mueven un poco con el ratón, más los de delante */
  if (!quieto && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    let mx = 0, my = 0, ax = 0, ay = 0, raf = 0;
    const anima = () => { ax += (mx - ax) * .08; ay += (my - ay) * .08; S.forEach(s => s.par.style.translate = `${(ax * 16 * s.z).toFixed(2)}px ${(ay * 10 * s.z).toFixed(2)}px`); o.paralaje && o.paralaje(ax, ay); raf = Math.abs(mx - ax) + Math.abs(my - ay) > .002 ? requestAnimationFrame(anima) : 0; };
    escena.closest('.mp').addEventListener('pointermove', e => { const r = escena.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; if (!raf) raf = requestAnimationFrame(anima); });
    S.forEach(s => s.par.style.transition = 'none');
  }
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { const vs = visibles(); vs.forEach(s => { if (!s.nodo) pon(s); }); }, 200); });

  return {
    monta,
    corre(v) { if (v === corre) return; corre = v; escena.classList.toggle('pz-fuera', !v); clearTimeout(tm); if (v && !quieto) tm = setTimeout(bucle, golpe ? 1200 : 900); },
    aviso, pon, slots: S, TIPOS, FR
  };
}

if (quieto) document.body.classList.add('quieto');
window.ESC = { director, TIPOS, USOS, FR, NEG, IC, pieza, avisoHTML };
})();

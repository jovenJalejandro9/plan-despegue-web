/* Opción E · Un frente cada vez (de A).
   España tumbada como un suelo de puntos en perspectiva (el horizonte se funde en blanco, como el mapa de la red de Vercel).
   Delante, una sola pieza grande cada vez, la de un frente: web, Google, redes, local y marca. Cada pieza dice lo que se
   ha entregado y lo que pasa después; al llegar, una onda de su color recorre España desde sus pies. Las pestañas se pulsan. */
(() => {
const { $, quieto, movil } = MP;
const escena = $('.e-escena'), cv = $('.e-lienzo'), pie = $('.e-pie'), capaAv = $('.e-capa-av'), luz = $('.e-luz');

/* El guion: un frente = sus piezas + dos avisos (entregado y su día a día) */
const F = [
  { f: 'web', p: ['movil:flor'], av: [['Tu web, publicada', 'Lista en el móvil y en el ordenador', 'check'], ['Pedido desde tu web', 'Recoger hoy a las 18:00', 'bolsa']] },
  { f: 'google', p: ['ficha:flor'], av: [['Ficha de Google actualizada', 'Horario, fotos y teléfono al día', 'check'], ['Nueva reseña ★★★★★', '«Rápidos y muy amables»', 'estrella']] },
  { f: 'redes', p: ['post:flor'], av: [['Nuevo post en Instagram', 'Con tu marca, listo para publicar', 'foto'], ['Te han escrito por Instagram', '«¿Hacéis envíos a casa?»', 'mensaje']] },
  { f: 'local', p: ['tarjeta:flor', 'atril:flor'], av: [['Tus tarjetas, listas para imprimir', 'Anverso y reverso, con tu QR', 'tarjeta'], ['Han escaneado tu QR', 'Atril del mostrador', 'qr']] },
  { f: 'marca', p: ['marca:flor'], av: [['Tu marca, lista', 'Logo, colores y letras para todo', 'pincel'], ['Te han llamado por teléfono', 'Desde tu tarjeta', 'telefono']] }
];
const DUR = 6400;

/* Pestañas de los frentes */
const nav = document.createElement('div'); nav.className = 'e-frentes'; nav.setAttribute('role', 'group'); nav.setAttribute('aria-label', 'Qué preparamos');
nav.innerHTML = F.map((x, i) => `<button type="button" data-f="${x.f}" class="f-${x.f}" style="--c:${ESC.FR[x.f][1]}" aria-pressed="false">${ESC.FR[x.f][0]}<i></i></button>`).join('');
nav.style.setProperty('--dur', DUR + 'ms');
$('#mapa').appendChild(nav); // fuera de la capa aria-hidden: se puede usar con teclado

MP.despues(() => MP.geo().then(G => {
  /* España tumbada: plano girado en X y proyectado en perspectiva. Norte al fondo. */
  const PB = [54, 6, 750, 552], CB = [16, 587, 351, 706];
  let geom = null;
  const coloca = (W, H) => {
    const m = W < 900;
    const th = (m ? 42 : 56) * Math.PI / 180, ct = Math.cos(th), st = Math.sin(th);
    const s = m ? W * .86 / (PB[2] - PB[0]) : Math.min(W * .7, 980) / (PB[2] - PB[0]);
    const f = (m ? 1700 : 1500);
    const cx = m ? W * .5 : W * .61, cy = m ? 84 + (PB[3] - PB[1]) * s * .38 : H * .56;
    const u0 = (PB[0] + PB[2]) / 2, v0 = (PB[1] + PB[3]) / 2 + 30;
    const pr = (u, v) => { const z = -v * st, p = f / (f + z); return [cx + u * p, cy + v * ct * p, p]; };
    geom = { pr, s, cx, cy, can: [0, 0] };
    return { paso: +((m ? 5 : 6.2) / s).toFixed(2), radio: m ? 1.25 : 1.75,
      f: (x, y, c) => {
        if (c) { // Canarias en su recuadro, abajo a la derecha, plano y un poco tumbado como el suelo
          const kc = s * (m ? .52 : .36), cw = (CB[2] - CB[0]) * kc, ch = (CB[3] - CB[1]) * kc * ct;
          const ax = m ? W - cw - 14 : W - cw - 30, ay = m ? cy + (PB[3] - PB[1]) * s * .5 * ct * 1.1 - ch : H - ch - 92;
          geom.can = [ax + cw / 2, ay + ch + 6];
          return [ax + (x - CB[0]) * kc, ay + (y - CB[1]) * kc * ct, .9];
        }
        return pr((x - u0) * s, (y - v0) * s);
      } };
  };
  const P = PUNTOS.crea({ canvas: cv, geo: G, coloca, quieto, lleno: .4, base: '#C3CCDA', halo: .6, entrada: 1700, olvido: 60000,
    ambiente: { cada: 3200, R: 120, deja: .2 }, velocidad: .42, angulo: -.6 });

  /* dónde se planta la pieza: delante, al sur del mapa, sin señalar ningún sitio */
  const situa = () => {
    const W = escena.clientWidth, H = escena.clientHeight, m = W < 900;
    const px = m ? W * .5 : W * .735, py = m ? H * .97 : H * .9;
    pie.style.left = px + 'px'; pie.style.top = py + 'px';
    luz.style.setProperty('--lx', px + 'px'); luz.style.setProperty('--ly', (py - (m ? 150 : 230)) + 'px');
  };

  let i = -1, grupo = null, tm = [], corre = false, vivo = null, primera = true;
  const limpia = () => { tm.forEach(clearTimeout); tm = []; };
  function aviso(d, f, n) {
    if (vivo) { const v = vivo; v.classList.add('va'); setTimeout(() => v.remove(), 300); }
    const el = document.createElement('div'); el.className = 'av'; el.innerHTML = ESC.avisoHTML(d, f); capaAv.appendChild(el);
    const W = escena.clientWidth, H = escena.clientHeight, aw = el.offsetWidth, ah = el.offsetHeight, m = W < 900;
    const e = escena.getBoundingClientRect(), objs = [...grupo.querySelectorAll('.pz-obj')].map(o => o.getBoundingClientRect());
    const r = { l: Math.min(...objs.map(o => o.left)) - e.left, r: Math.max(...objs.map(o => o.right)) - e.left, t: Math.min(...objs.map(o => o.top)) - e.top, b: Math.max(...objs.map(o => o.bottom)) - e.top };
    let x, y, ox;
    if (m) { x = (W - aw) / 2; y = r.t - ah + 12; ox = '50%'; } // en móvil, en la franja entre España y la pieza
    else {
      // a la derecha de la pieza si cabe; si no, encima, montado sobre su borde
      const der = r.r - 26 + aw < W - 16;
      const txtR = $('.mp-txt').getBoundingClientRect().right - e.left + 20, izq = r.l + 26 - aw > txtR;
      if (der) { x = r.r - 26; ox = '0%'; y = r.t + (r.b - r.t) * (n ? .56 : .14); }
      else if (izq) { x = r.l + 26 - aw; ox = '100%'; y = r.t + (r.b - r.t) * (n ? .58 : .16); }
      else { x = (r.l + r.r) / 2 - aw / 2 + (n ? 70 : -40); ox = '50%'; y = n ? r.b - ah * .6 : r.t - ah + 22; }
    }
    x = Math.max(10, Math.min(W - aw - 10, x)); y = Math.max(70, Math.min(H - ah - 10, y));
    el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.setProperty('--ox', ox); el.style.setProperty('--oy', '50%');
    vivo = el;
    if (quieto) { el.classList.add('ve'); return; }
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('ve')));
    grupo.querySelectorAll('.pz').forEach(p => { p.classList.add('brilla'); setTimeout(() => p.classList.remove('brilla'), 900); });
  }
  function muestra(k, desdeUsuario) {
    limpia(); i = (k + F.length) % F.length; const x = F[i], col = ESC.FR[x.f][1];
    nav.querySelectorAll('button').forEach((b, j) => { b.setAttribute('aria-pressed', j === i); const bar = b.querySelector('i'); bar.style.animation = 'none'; bar.offsetWidth; bar.style.animation = ''; });
    luz.style.setProperty('--fc', col);
    if (vivo) { const v = vivo; v.classList.add('va'); setTimeout(() => v.remove(), 300); vivo = null; }
    const grupoViejo = !!grupo; // la saliente se va del todo antes de que entre la nueva
    if (grupo) { const g = grupo; g.querySelectorAll('.pz').forEach(p => { p.classList.add('sale'); p.classList.remove('ve'); }); setTimeout(() => g.remove(), 340); }
    grupo = document.createElement('div'); grupo.className = 'e-grupo';
    x.p.forEach((s, j) => grupo.appendChild(ESC.pieza(s, j)));
    pie.appendChild(grupo);
    const pzs = [...grupo.querySelectorAll('.pz')];
    if (quieto) { pzs.forEach(p => p.classList.add('ve')); aviso(x.av[0], x.f, 0); return; }
    // la protagonista primero; la segunda pieza (si la hay) un poco después
    pzs.forEach((p, j) => tm.push(setTimeout(() => p.classList.add('ve'), (grupoViejo ? 360 : 160) + j * 170)));
    const W = escena.clientWidth, H = escena.clientHeight;
    tm.push(setTimeout(() => { const pp = pie.getBoundingClientRect(), e = escena.getBoundingClientRect(); P && P.onda(pp.left - e.left, pp.top - e.top - 10, col, Math.max(W, H) * 1.1, .5, 1); }, 380));
    tm.push(setTimeout(() => aviso(x.av[0], x.f, 0), 700));
    tm.push(setTimeout(() => aviso(x.av[1], x.f, 1), 3600));
    tm.push(setTimeout(() => { if (vivo) { vivo.classList.add('va'); const v = vivo; setTimeout(() => v.remove(), 300); vivo = null; } }, DUR - 500));
    if (corre) tm.push(setTimeout(() => muestra(i + 1), DUR));
  }
  nav.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; muestra([...nav.children].indexOf(b), true); });

  requestAnimationFrame(() => {
    const etiqueta = () => { if (!geom) return; const c = $('.e-can'); c.style.left = geom.can[0] + 'px'; c.style.top = geom.can[1] + 'px'; };
    P && P.monta(); situa(); etiqueta(); escena.classList.add('e-listo');
    new ResizeObserver(() => { situa(); setTimeout(etiqueta, 200); }).observe(escena);
    if (quieto) { muestra(0); return; }
    muestra(0);
    MP.vigila($('#mapa'), v => { P && P.corre(v); escena.classList.toggle('e-fuera', !v);
      if (v === corre) return; corre = v;
      if (v && primera) { primera = false; tm.push(setTimeout(() => muestra(i + 1), DUR)); }
      else if (v) muestra(i); else limpia(); });
  });
}));
})();
